#!/usr/bin/env python3
"""
Fetch latest stock prices from Yahoo Finance and update stocks/*.ts files.
No external dependencies — uses only Python standard library.

Usage:
    python3 update_prices.py              # dry run (show changes + rating check)
    python3 update_prices.py --apply      # write changes to stock files
    python3 update_prices.py --apply --push  # write changes, commit, and push to git
    python3 update_prices.py --ratings    # show current model ratings without updating
    python3 update_prices.py --history    # show price history & flag big movers
    python3 update_prices.py --weekly     # weekly review (auto-runs on Fridays)

Maintains a price history log in price_history.json to track changes over time.
Every Friday (or via --weekly), compares current prices against the previous
Friday and flags stocks that swung >15% over the week for review.

After every --apply run, rating changes are automatically reported: stocks that
crossed a rating threshold (STRONG BUY / BUY / HOLD / OVERVALUED) due to price
action are flagged. Use --push to commit and push those changes to git.

The same run also refreshes the home-page Pattern Break Watchlist
(data/patternWatchlist.ts): every entry's `price` / `priceDate` is updated,
confirmed setups whose target was touched are flipped to stage "target",
pending setups that closed past a limit are flipped to "update" (needs a new
setup), and every status change is posted to the News feed (data/newsFeed.ts).
See pattern_watchlist.py.
"""

import argparse
import glob
import json
import os
import re
import subprocess
import sys
import urllib.request
import urllib.error
import urllib.parse
from datetime import datetime, timedelta

import pattern_detect
import pattern_lines
import pattern_watchlist
import price_profile

STOCKS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "stocks")
HISTORY_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "price_history.json")

# Stocks moving more than this % in a week are flagged
WEEKLY_THRESHOLD = 15

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
}


# ── Model Rating Constants (mirrors projectionService.ts) ──

_RF_RATE = 0.0425
_ERP = 0.055
_HORIZON = 5
# Mirrors services/projectionService.ts. Keep the two in step: this file decides what the
# nightly run reports, that file decides what the site shows, and they were not the same.
_SB_CAGR = 0.16           # >16%/yr -> STRONG BUY
_SB_SOFT_CAGR = 0.13      # 13-16%/yr -> STRONG BUY with a quality signal
_BUY_CAGR = 0.10          # >10%/yr -> BUY
_BUY_SOFT_CAGR = 0.08     # 8-10%/yr -> BUY with a quality signal
_OVERVALUED_CAGR = 0.03   # <3%/yr -> OVERVALUED, or HOLD if quality-boosted
_RS_QUALITY = 80
_RS_OVERVALUED = 30       # RS below this disqualifies the boost entirely


def _boosted(rs, ai):
    """The quality boost, including the RS floor the Python side was missing."""
    if rs is not None and rs < _RS_OVERVALUED:
        return False
    return (rs is not None and rs >= _RS_QUALITY) or ai == 'TAILWIND'

# Base-case driver template defaults (scenario index 1 in defineStock.ts)
# Mirrors DRIVER_TEMPLATES in stocks/defineStock.ts, where bear and BASE carry no
# hidden premium and only the bull case does. These used to be [0.01]*5 and
# [0.005, 0.005, 0.01, 0.01, 0.01] — the exact values that file's own comment records
# removing in Oct 2026 for "silently adding +1pt revenue growth and +0.5-1pt FCF margin,
# inflating every DCF base target". The TS was fixed then and this was not, so this file
# kept inflating every DCF base target for another month.
_BASE_REV_PREM  = [0.0, 0.0, 0.0, 0.0, 0.0]
_BASE_FCF_UPLIFT = [0.0, 0.0, 0.0, 0.0, 0.0]
_BASE_BB_RATE    = 0.015
_BASE_EBITDA     = 0.22
_BASE_TERM_GROWTH = 0.025
_BASE_EXIT_MULT  = 15


# ── TypeScript file parsers ──

def _strip_comments(text):
    """Remove // line comments so stray numbers/commas in comments don't
    corrupt numeric array parsing. Skips '//' that is part of a URL inside a
    string (e.g. https://) by only stripping when not preceded by a ':'."""
    return re.sub(r'(?<!:)//[^\n]*', '', text)


def _num(text, key, default=None):
    m = re.search(rf'{key}:\s*(-?[\d.]+)', text)
    return float(m.group(1)) if m else default


def _str(text, key, default=None):
    m = re.search(rf"{key}:\s*'([^']+)'", text)
    return m.group(1) if m else default


def _flat_trio(text, key):
    """Parse 'key: [a, b, c]' → [a, b, c] as floats. Returns None if not found.
    Handles negative values (e.g. epsCagr: [-40, 5, 18], waccAdj: [..., -0.005])."""
    m = re.search(rf'{key}:\s*\[([-\d.,\s]+)\]', text)
    if not m:
        return None
    return [float(x.strip()) for x in m.group(1).split(',') if x.strip()]


def _array_trio(text, key):
    """Parse 'key: [[...],[...],[...]]' → list of float lists (bracket-counting).
    Returns None if the structure isn't a 2D array."""
    idx = text.find(f'{key}:')
    if idx == -1:
        return None
    start = text.find('[', idx)
    if start == -1:
        return None

    depth = 0
    arrays = []
    cur_start = None

    for i in range(start, min(len(text), start + 3000)):
        ch = text[i]
        if ch == '[':
            depth += 1
            if depth == 2:
                cur_start = i + 1
        elif ch == ']':
            depth -= 1
            if depth == 1 and cur_start is not None:
                arr_str = text[cur_start:i]
                try:
                    vals = [float(x.strip()) for x in arr_str.split(',') if x.strip()]
                    arrays.append(vals)
                except ValueError:
                    pass
                cur_start = None
            elif depth == 0:
                break

    return arrays if len(arrays) >= 3 else None


def _mixed_trio_base(text, key):
    """Parse a Trio<number | number[]> field (e.g. fcfMargin) and return the
    base-case (index 1) element expanded to a 5-element list.

    Each of the three top-level entries may independently be a scalar
    (flat 5yr, e.g. `0.32`) or an array (`[0.40, 0.40, 0.40, 0.41, 0.41]`),
    mirroring expandMargin() in defineStock.ts. Returns None if not found."""
    idx = re.search(rf'\b{key}:', text)
    if not idx:
        return None
    start = text.find('[', idx.end())
    if start == -1:
        return None

    # Walk the outer array, splitting top-level elements on depth-1 commas.
    depth = 0
    elements = []
    cur = ''
    for i in range(start, min(len(text), start + 4000)):
        ch = text[i]
        if ch == '[':
            depth += 1
            if depth == 1:
                cur = ''
                continue
        elif ch == ']':
            depth -= 1
            if depth == 0:
                if cur.strip():
                    elements.append(cur)
                break
        if depth == 1 and ch == ',':
            elements.append(cur)
            cur = ''
        else:
            cur += ch

    if len(elements) < 2:
        return None

    base_el = elements[1].strip()
    nums = [float(x.strip()) for x in re.findall(r'-?[\d.]+', base_el)]
    if not nums:
        return None
    return nums if len(nums) >= 5 else [nums[0]] * 5


def _driver_overrides(text, scenario_idx):
    """Extract driverOverrides for the given scenario index. Returns dict."""
    overrides = {}
    idx = text.find('driverOverrides:')
    if idx == -1:
        return overrides

    bracket_start = text.find('[', idx)
    if bracket_start == -1:
        return overrides

    # Extract the outer [...] block
    depth = 0
    end = bracket_start
    for i in range(bracket_start, min(len(text), bracket_start + 5000)):
        if text[i] in '[{':
            depth += 1
        elif text[i] in ']}':
            depth -= 1
            if depth == 0:
                end = i
                break

    array_content = text[bracket_start + 1:end]

    # Find each {object} at depth 1 within the array content
    objects = []
    obj_depth = 0
    obj_start = None
    for i, ch in enumerate(array_content):
        if ch == '{':
            obj_depth += 1
            if obj_depth == 1:
                obj_start = i
        elif ch == '}':
            obj_depth -= 1
            if obj_depth == 0 and obj_start is not None:
                objects.append(array_content[obj_start:i + 1])
                obj_start = None

    if len(objects) <= scenario_idx:
        return overrides

    obj_text = objects[scenario_idx]
    # Array-valued overrides
    for key in ('revPrem', 'fcfUplift'):
        m = re.search(rf'{key}:\s*\[([-\d.,\s]+)\]', obj_text)
        if m:
            overrides[key] = [float(x.strip()) for x in m.group(1).split(',') if x.strip()]
    # Scalar-valued overrides (take precedence over top-level trios, mirroring
    # Object.assign(base, driverOverrides[i]) in defineStock.ts)
    for key in ('bbRate', 'ebitdaProxy', 'maOptVal'):
        m = re.search(rf'{key}:\s*(-?[\d.]+)', obj_text)
        if m:
            overrides[key] = float(m.group(1))

    return overrides


def get_stock_params(path):
    """Extract all model parameters from a stocks/*.ts file."""
    with open(path) as f:
        content = f.read()

    # Comment-stripped copy for numeric parsing (so stray numbers/commas in
    # // comments don't corrupt array parsing). String fields use raw content.
    nc = _strip_comments(content)

    p = {}
    p['currentPrice'] = _num(nc, 'currentPrice')
    p['shares0']      = _num(nc, 'shares0', 100)
    p['rev25']        = _num(nc, 'rev25', 0)
    p['fcfMargin25']  = _num(nc, 'fcfMargin25', 0.10)
    p['taxRate']      = _num(nc, 'taxRate', 0.25)
    p['cash']         = _num(nc, 'cash', 0)
    p['debt']         = _num(nc, 'debt', 0)
    p['beta']         = _num(nc, 'beta', 1.1)
    p['costDebt']     = _num(nc, 'costDebt', 0.05)
    p['baseEps']      = _num(nc, 'baseEps')
    p['rsRating']     = _num(nc, 'rsRating', 50)
    p['modelType']    = _str(content, 'modelType') or 'DCF_ADVANCED'
    p['aiImpact']     = _str(content, 'aiImpact')
    p['ratingOverride'] = _str(content, 'ratingOverride')

    # Flat trio fields — extract base-case value (index 1)
    for key, default in [
        ('epsCagr',      20.0),
        ('exitPE',       25.0),
        ('termGrowth',   None),
        ('exitMultiple', None),
        ('ebitdaProxy',  None),
        ('bbRate',       None),
        ('waccAdj',      0.0),
    ]:
        trio = _flat_trio(nc, key)
        if trio and len(trio) >= 2:
            p[f'{key}_base'] = trio[1]
        elif trio:
            p[f'{key}_base'] = trio[0]
        else:
            p[f'{key}_base'] = default

    if p['waccAdj_base'] is None:
        p['waccAdj_base'] = 0.0

    # 2D array fields — extract base-case row (index 1)
    rg = _array_trio(nc, 'revGrowth')
    p['revGrowth_base'] = rg[1] if (rg and len(rg) >= 2) else [0.05] * 5

    # fcfMargin is Trio<number | number[]> — each scenario may be a scalar
    # (flat 5yr) or a 5-element array. _mixed_trio_base handles both.
    fm_base = _mixed_trio_base(nc, 'fcfMargin')
    p['fcfMargin_base'] = fm_base if fm_base else [p['fcfMargin25']] * 5

    # Driver overrides for base scenario (index 1). In defineStock.ts these are
    # merged on top of the standard template / top-level trios via Object.assign,
    # so an override value takes precedence over anything parsed above.
    dov = _driver_overrides(nc, 1)
    p['revPrem_base']   = dov.get('revPrem',   _BASE_REV_PREM)
    p['fcfUplift_base'] = dov.get('fcfUplift', _BASE_FCF_UPLIFT)
    if 'bbRate' in dov:
        p['bbRate_base'] = dov['bbRate']
    if 'ebitdaProxy' in dov:
        p['ebitdaProxy_base'] = dov['ebitdaProxy']
    # Base-case M&A optionality (rare — usually bull-only, but a stock can put
    # maOptVal in driverOverrides[1], e.g. THM). Added to DCF equity value.
    p['maOptVal_base'] = dov.get('maOptVal', 0.0)

    return p


# ── Rating Computation (mirrors projectionService.ts) ──

def _wacc(p, price):
    beta = p.get('beta', 1.1)
    ke = _RF_RATE + beta * _ERP
    mkt_cap = price * (p.get('shares0') or 1)
    total_debt = p.get('debt', 0) or 0
    eq_w = mkt_cap / (mkt_cap + total_debt) if (mkt_cap + total_debt) > 0 else 1.0
    kd = (p.get('costDebt', 0.05) or 0.05) * (1 - (p.get('taxRate', 0.25) or 0.25))
    wacc_adj = p.get('waccAdj_base', 0.0) or 0.0
    return (eq_w * ke) + ((1 - eq_w) * kd) + wacc_adj


def _pick(p, key, default):
    """Return p[key] when present and non-None, else default.
    Unlike `x or default`, this respects legitimate zero values (e.g. a
    stock with bbRate [0,0,0] must keep 0, not silently get the default)."""
    v = p.get(key)
    return v if v is not None else default


def _base_target(p, price):
    """Compute base-case 5-year target price. Returns None on failure."""
    try:
        if p.get('modelType') == 'EPS_PE':
            base_eps = p.get('baseEps')
            if not base_eps:
                return None
            cagr = _pick(p, 'epsCagr_base', 20.0) / 100
            exit_pe = _pick(p, 'exitPE_base', 25.0)
            return base_eps * (1 + cagr) ** _HORIZON * exit_pe

        # DCF_ADVANCED
        w = _wacc(p, price)
        rev_growth  = p.get('revGrowth_base',  [0.05] * 5)
        fcf_margin  = p.get('fcfMargin_base',  [0.10] * 5)
        rev_prem    = p.get('revPrem_base',    _BASE_REV_PREM)
        fcf_uplift  = p.get('fcfUplift_base',  _BASE_FCF_UPLIFT)
        bb_rate     = _pick(p, 'bbRate_base',      _BASE_BB_RATE)
        ebitda_prx  = _pick(p, 'ebitdaProxy_base', _BASE_EBITDA)
        exit_mult   = _pick(p, 'exitMultiple_base', _BASE_EXIT_MULT)
        term_growth = _pick(p, 'termGrowth_base',  _BASE_TERM_GROWTH)

        if w <= term_growth:
            return None

        rev = p.get('rev25', 0) or 0
        shares = p.get('shares0', 1) or 1
        revs, fcfs, pv_fcfs, share_hist = [], [], [], []

        for i in range(5):
            rev *= (1 + rev_growth[i] + rev_prem[i])
            fcf = rev * (fcf_margin[i] + fcf_uplift[i])
            revs.append(rev)
            fcfs.append(fcf)
            pv_fcfs.append(fcf / (1 + w) ** (i + 1))
            if bb_rate > 0:
                shares *= (1 - bb_rate)
            share_hist.append(shares)

        tv_perp = (fcfs[-1] * (1 + term_growth)) / (w - term_growth)
        tv_exit = (revs[-1] * ebitda_prx) * exit_mult
        pv_tv = ((tv_perp + tv_exit) / 2) / (1 + w) ** 5
        net_debt = (p.get('debt', 0) or 0) - (p.get('cash', 0) or 0)
        ma_opt = p.get('maOptVal_base', 0.0) or 0.0
        equity = sum(pv_fcfs) + pv_tv - net_debt + ma_opt
        # Mirror services/projectionService.ts exactly, both lines deliberately:
        #  - divide by shares0, NOT the buyback-shrunk count. The TS comment explains
        #    why: the cash funding the buyback is already inside equity value, so
        #    shrinking the share count too would count it twice.
        #  - compound the per-share present value forward HORIZON years at the WACC.
        #    `pricePerShare` in the TS is a 5-year-forward price, not a present value,
        #    and the rating thresholds annualize it on that assumption.
        present = max(0.0, equity / (p.get('shares0', 1) or 1))
        return present * (1 + w) ** _HORIZON

    except (ZeroDivisionError, TypeError, ValueError):
        return None


def _rating_label(target, price, rs, ai):
    """Model rating label — does NOT apply ratingOverride."""
    if not target or not price or price == 0:
        return 'UNKNOWN'
    # Rate on the ANNUALIZED return, which is what services/projectionService.ts does and
    # what the site renders. This used to compare total upside against 30/25/15/12% and so
    # disagreed with the site on 33 of 95 stocks -- a 30% gain over five years is 5.4% a
    # year, which the site calls HOLD and this called STRONG BUY. The nightly rating report
    # and check_rating_changes both read this, so the run was reporting ratings the app
    # never showed.
    cagr = (target / price) ** (1 / _HORIZON) - 1
    boosted = _boosted(rs, ai)
    if cagr > _SB_CAGR:                               return 'STRONG BUY'
    if boosted and cagr > _SB_SOFT_CAGR:              return 'STRONG BUY'
    if cagr > _BUY_CAGR:                              return 'BUY'
    if boosted and cagr > _BUY_SOFT_CAGR:             return 'BUY'
    if cagr < _OVERVALUED_CAGR:
        return 'HOLD' if boosted else 'OVERVALUED'
    return 'HOLD'


def _eff_rating(target, price, rs, ai, override):
    """Effective rating as shown in the app (override takes precedence)."""
    return override if override else _rating_label(target, price, rs, ai)


# ── Rating Check ──

def compute_ratings(tickers, price_map):
    """Compute (symbol, model_rating, effective_rating, upside_pct, override) for every stock."""
    rows = []
    for symbol, info in sorted(tickers.items()):
        price = price_map.get(symbol, info['old_price'])
        p = get_stock_params(info['path'])
        target = _base_target(p, price)
        rs = p.get('rsRating', 50)
        ai = p.get('aiImpact')
        override = p.get('ratingOverride')
        model = _rating_label(target, price, rs, ai)
        eff   = _eff_rating(target, price, rs, ai, override)
        upside_pct = ((target - price) / price * 100) if (target and price) else float('nan')
        rows.append({
            'symbol':   symbol,
            'price':    price,
            'target':   target,
            'model':    model,
            'eff':      eff,
            'upside':   upside_pct,
            'override': override,
        })
    return rows


def check_rating_changes(tickers, new_prices):
    """Compare ratings at old prices vs new prices. Returns (all_new, changed).

    A stock is flagged if its EFFECTIVE rating changed, OR if its MODEL rating
    changed (the latter catches stocks pinned by a ratingOverride whose model
    has drifted — a signal that the manual override may need revisiting)."""
    old_price_map = {sym: info['old_price'] for sym, info in tickers.items()}
    old_rows = {r['symbol']: r for r in compute_ratings(tickers, old_price_map)}
    new_rows = compute_ratings(tickers, new_prices)

    changed = []
    for r in new_rows:
        old = old_rows.get(r['symbol'])
        if not old:
            continue
        eff_changed = old['eff'] != r['eff']
        model_changed = old['model'] != r['model']
        if eff_changed or model_changed:
            r['old_eff'] = old['eff']
            r['old_model'] = old['model']
            r['eff_changed'] = eff_changed
            r['model_changed'] = model_changed
            changed.append(r)

    return new_rows, changed


def print_rating_report(all_rows, changed):
    """Print the rating check table and highlight changes."""
    RATING_ORDER = {'STRONG BUY': 0, 'BUY': 1, 'HOLD': 2, 'OVERVALUED': 3, 'UNKNOWN': 4}

    print(f"\n{'='*72}")
    print("MODEL RATING CHECK  (base-case, with enhancements)\n")
    print(f"{'Symbol':<8} {'Price':>8} {'Target':>8} {'Upside':>7}  {'Effective':>12}  {'Model':>12}  Note")
    print('-' * 72)

    for r in sorted(all_rows, key=lambda x: RATING_ORDER.get(x['eff'], 99)):
        changed_flag = '  <<' if any(c['symbol'] == r['symbol'] for c in changed) else ''
        ovr_note = f"[override: {r['override']}]" if r['override'] else ''
        target_str = f"${r['target']:,.0f}" if r['target'] else '  N/A'
        upside_str = f"{r['upside']:+.1f}%" if r['upside'] == r['upside'] else ' N/A'
        print(
            f"{r['symbol']:<8} ${r['price']:>7,.2f} {target_str:>8} {upside_str:>7}"
            f"  {r['eff']:>12}  {r['model']:>12}{changed_flag}  {ovr_note}"
        )

    if changed:
        print(f"\n{'='*72}")
        print(f"  {len(changed)} RATING CHANGE(S) due to price action:\n")
        for r in changed:
            price_str = f"${r['price']:,.2f}"
            if r.get('eff_changed'):
                arrow = f"{r['old_eff']}  →  {r['eff']}"
                print(f"    {r['symbol']:<8}  {arrow:<30}  upside {r['upside']:+.1f}%  @{price_str}")
            else:
                # Effective pinned by override, but model drifted — revisit override
                arrow = f"model {r['old_model']} → {r['model']}"
                note = f"(pinned {r['override']})" if r.get('override') else ''
                print(f"    {r['symbol']:<8}  {arrow:<30}  upside {r['upside']:+.1f}%  @{price_str}  {note}")
        print()
    else:
        print("\n  No rating changes.\n")


# ── Git Operations ──

def git_commit_push(changed_files, changes, rating_changes, wl_result=None):
    """Stage price-changed files, commit with a rating-aware message, and push."""
    if not changed_files:
        print("\nNothing to commit.")
        return

    # Stage only the changed stock files
    result = subprocess.run(['git', 'add'] + changed_files, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"\nGit add failed:\n{result.stderr.strip()}")
        return

    # Build commit message
    symbols = [sym for sym, _, _ in changes]
    msg_parts = [f"Update prices: {', '.join(symbols)}" if symbols else "Update pattern watchlist prices"]

    if wl_result and wl_result['news']:
        msg_parts.append("")
        msg_parts.append("Watchlist status changes:")
        for it in wl_result['news']:
            msg_parts.append(f"  {it['title']}")

    if rating_changes:
        msg_parts.append("")
        msg_parts.append("Rating changes due to price action:")
        for r in rating_changes:
            if r.get('eff_changed'):
                msg_parts.append(f"  {r['symbol']}: {r['old_eff']} → {r['eff']} (upside {r['upside']:+.1f}%)")
            else:
                msg_parts.append(f"  {r['symbol']}: model {r['old_model']} → {r['model']}, "
                                 f"pinned {r.get('override')} (upside {r['upside']:+.1f}%)")

    commit_msg = "\n".join(msg_parts)
    result = subprocess.run(['git', 'commit', '-m', commit_msg], capture_output=True, text=True)
    if result.returncode != 0:
        print(f"\nGit commit failed:\n{result.stderr.strip()}")
        return
    print(f"\nCommitted: {msg_parts[0]}")

    # Detect current branch
    branch_result = subprocess.run(
        ['git', 'rev-parse', '--abbrev-ref', 'HEAD'], capture_output=True, text=True
    )
    branch = branch_result.stdout.strip() if branch_result.returncode == 0 else 'HEAD'

    # Push with retry (exponential backoff: 2s, 4s, 8s, 16s)
    import time
    for attempt, wait in enumerate([0, 2, 4, 8, 16]):
        if wait:
            print(f"Push failed, retrying in {wait}s...")
            time.sleep(wait)
        result = subprocess.run(
            ['git', 'push', '-u', 'origin', branch], capture_output=True, text=True
        )
        if result.returncode == 0:
            print(f"Pushed to origin/{branch}")
            return
    print(f"\nPush failed after retries:\n{result.stderr.strip()}")


# ── Price Fetching ──

def get_tickers():
    """Extract tickers and current prices from stocks/*.ts files."""
    tickers = {}
    for path in sorted(glob.glob(os.path.join(STOCKS_DIR, "*.ts"))):
        basename = os.path.basename(path)
        if basename == "defineStock.ts":
            continue
        with open(path) as f:
            content = f.read()
        match = re.search(r"currentPrice:\s*([\d.]+)", content)
        if match:
            ticker = basename.replace(".ts", "")
            tickers[ticker] = {"path": path, "old_price": float(match.group(1))}
    return tickers


def format_price(price):
    """Format price to 2 decimal places, stripping unnecessary trailing zeros."""
    formatted = f"{price:.2f}"
    # 348.00 -> 348, 348.40 -> 348.4, 348.47 -> 348.47
    if "." in formatted:
        formatted = formatted.rstrip("0").rstrip(".")
    return formatted


def get_yahoo_session():
    """(opener, crumb) for Yahoo's quote endpoint, or (None, None).

    fc.yahoo.com answers 404 and sets the cookie anyway, so that error is expected. Treating
    it as a failure leaves every quote call without a crumb, and Yahoo answers those 401.
    The crumb comes back URL-quoted.
    """
    opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor())
    for host in ("https://fc.yahoo.com/", "https://finance.yahoo.com/"):
        try:
            opener.open(urllib.request.Request(host, headers=HEADERS), timeout=10)
        except urllib.error.HTTPError:
            pass
        except OSError as e:
            print(f"  Yahoo cookie request failed ({e})")
            continue
        try:
            crumb = opener.open(urllib.request.Request(
                "https://query2.finance.yahoo.com/v1/test/getcrumb", headers=HEADERS),
                timeout=10).read().decode()
        except OSError as e:
            print(f"  Yahoo crumb request failed via {host} ({e})")
            continue
        if crumb and "<" not in crumb:
            return opener, urllib.parse.quote(crumb)
    return None, None


def fetch_prices(tickers):
    """Fetch latest prices using Yahoo Finance API."""
    symbols = list(tickers.keys())
    print(f"Fetching prices for {len(symbols)} stocks from Yahoo Finance...\n")

    prices = {}

    # Obtain session cookie + crumb (required since Yahoo Finance added auth)
    opener, crumb = get_yahoo_session()

    # Batch request — all symbols in one call
    symbols_str = ",".join(symbols)
    if crumb:
        url = f"https://query2.finance.yahoo.com/v7/finance/quote?symbols={symbols_str}&crumb={crumb}"
    else:
        url = f"https://query2.finance.yahoo.com/v7/finance/quote?symbols={symbols_str}"

    try:
        req = urllib.request.Request(url, headers=HEADERS)
        fetch = opener.open(req, timeout=20) if opener else urllib.request.urlopen(req, timeout=20)
        data = json.loads(fetch.read().decode())
        for quote in data.get("quoteResponse", {}).get("result", []):
            sym = quote.get("symbol", "")
            price = quote.get("regularMarketPrice")
            if sym and price:
                prices[sym] = float(price)
        if prices:
            print(f"  Batch request succeeded: got {len(prices)}/{len(symbols)} prices\n")
    except (urllib.error.HTTPError, urllib.error.URLError) as e:
        print(f"  Batch request failed ({e}), falling back to individual requests...\n")

    # Fallback: fetch missing symbols individually
    missing = [s for s in symbols if s not in prices]
    for sym in missing:
        try:
            url = f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range=1d&interval=1d"
            req = urllib.request.Request(url, headers=HEADERS)
            fetch = opener.open(req, timeout=10) if opener else urllib.request.urlopen(req, timeout=10)
            data = json.loads(fetch.read().decode())
            meta = data["chart"]["result"][0]["meta"]
            price = meta.get("regularMarketPrice", 0)
            if price > 0:
                prices[sym] = float(price)
                print(f"  {sym}: ${price:.2f}")
            else:
                print(f"  {sym}: no price data")
        except Exception as e:
            print(f"  {sym}: FAILED ({e})")

    return prices


# ── Price History ──

def load_history():
    """Load price history from JSON file."""
    if os.path.exists(HISTORY_FILE):
        with open(HISTORY_FILE) as f:
            return json.load(f)
    return {}


def save_history(history):
    """Save price history to JSON file."""
    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=2, sort_keys=True)


def record_prices(tickers, prices):
    """Record today's prices into history."""
    history = load_history()
    today = datetime.now().strftime("%Y-%m-%d")

    for symbol in sorted(tickers.keys()):
        price = prices.get(symbol)
        if price is None:
            continue

        if symbol not in history:
            history[symbol] = {"entries": []}

        entries = history[symbol]["entries"]
        if not entries or entries[-1]["date"] != today:
            entries.append({"date": today, "price": round(price, 2)})

        # Keep last 90 entries max
        history[symbol]["entries"] = entries[-90:]

    save_history(history)


def get_price_on_or_before(entries, target_date):
    """Find the closest price entry on or before target_date."""
    target = target_date.strftime("%Y-%m-%d")
    best = None
    for entry in entries:
        if entry["date"] <= target:
            best = entry
    return best


def weekly_review(threshold):
    """Compare this Friday vs last Friday prices and flag big movers."""
    history = load_history()
    if not history:
        print("No price history yet. Run with --apply first to start tracking.")
        return

    today = datetime.now()
    # Find last Friday (7 days ago from current week's Friday)
    days_since_friday = (today.weekday() - 4) % 7
    this_friday = today - timedelta(days=days_since_friday)
    last_friday = this_friday - timedelta(days=7)

    print(f"Weekly review: comparing {last_friday.strftime('%Y-%m-%d')} → {this_friday.strftime('%Y-%m-%d')}")
    print(f"Flag threshold: >{threshold}% swing\n")

    flagged = []
    all_stocks = []

    for symbol in sorted(history.keys()):
        entries = history[symbol]["entries"]
        prev = get_price_on_or_before(entries, last_friday)
        curr = get_price_on_or_before(entries, this_friday)

        if not prev or not curr or prev["date"] == curr["date"]:
            continue

        pct = ((curr["price"] - prev["price"]) / prev["price"]) * 100
        all_stocks.append((symbol, prev["price"], prev["date"], curr["price"], curr["date"], pct))

        if abs(pct) >= threshold:
            flagged.append((symbol, prev["price"], prev["date"], curr["price"], curr["date"], pct))

    if all_stocks:
        print(f"{'Symbol':<8} {'Last Fri':>10} {'This Fri':>10} {'Week Chg':>9}")
        print("-" * 42)
        for sym, prev_p, prev_d, curr_p, curr_d, pct in all_stocks:
            marker = " <<" if abs(pct) >= threshold else ""
            print(f"{sym:<8} {prev_p:>10.2f} {curr_p:>10.2f} {pct:>+8.1f}%{marker}")

    if flagged:
        print(f"\n{'='*54}")
        print(f"  {len(flagged)} stock(s) swung >{threshold}% this week:\n")
        for sym, prev_p, prev_d, curr_p, curr_d, pct in flagged:
            print(f"  {sym:<8} ${prev_p:.2f} → ${curr_p:.2f}  ({pct:+.1f}%)")
        print(f"\n  These may need review: fairPriceRange, revenue estimates,")
        print(f"  rsRating, rsTrend, or ratingOverride.")
    else:
        print(f"\nNo stocks swung >{threshold}% this week. All good!")


def show_history(threshold):
    """Display full price history with cumulative change from first entry."""
    history = load_history()
    if not history:
        print("No price history yet. Run with --apply first to start tracking.")
        return

    flagged = []
    print(f"{'Symbol':<8} {'First':>10} {'Since':>12} {'Current':>10} {'Total Chg':>10}")
    print("-" * 56)

    for symbol in sorted(history.keys()):
        data = history[symbol]
        entries = data["entries"]
        if len(entries) < 2:
            continue
        first = entries[0]
        current = entries[-1]
        pct = ((current["price"] - first["price"]) / first["price"]) * 100 if first["price"] else 0

        flag = " <<" if abs(pct) >= threshold else ""
        print(f"{symbol:<8} {first['price']:>10.2f} {first['date']:>12} {current['price']:>10.2f} {pct:>+9.1f}%{flag}")

        if abs(pct) >= threshold:
            flagged.append(symbol)

    if flagged:
        print(f"\n  {len(flagged)} stock(s) moved >{threshold}% since first tracked:")
        print(f"   {', '.join(flagged)}")


# ── File Updates ──

def update_files(tickers, prices, apply=False):
    """Update currentPrice and updatedOn in each stock file."""
    changes = []
    errors = []
    today_tag = datetime.now().strftime("%m/%d")

    for symbol, info in sorted(tickers.items()):
        if symbol not in prices:
            errors.append(symbol)
            continue

        new_price = format_price(prices[symbol])

        with open(info["path"]) as f:
            content = f.read()

        old_match = re.search(r"(currentPrice:\s*)([\d.]+)", content)
        if not old_match:
            errors.append(symbol)
            continue

        old_val = old_match.group(2)
        if old_val == new_price:
            continue  # no change

        changes.append((symbol, old_val, new_price))

        if apply:
            new_content = content[:old_match.start(2)] + new_price + content[old_match.end(2):]
            # Update updatedOn tag to today's date
            new_content = re.sub(
                r"updatedOn:\s*'[^']*'",
                f"updatedOn: '{today_tag}'",
                new_content,
            )
            with open(info["path"], "w") as f:
                f.write(new_content)

    return changes, errors


# ── Main ──

def feature_drift(verbose=True):
    """Compare the stored landing-page shortlist against what today's ledger would pick.

    Returns (changed, lines). `changed` is True when either side's membership differs --
    not when only the order or the scores moved, since a shortlist that names the same
    six setups is not stale, and a daily "the numbers moved" would train the reader to
    ignore this. Reads only; rebuilding is `python3 weekly_feature.py --apply`.
    """
    import re
    import weekly_feature as wf

    with open(pattern_watchlist.WATCHLIST_FILE) as fh:
        text = fh.read()
    fresh = wf.hot_setups(text)
    now = {'up': [], 'down': []}
    for s in fresh:
        now[s['direction']].append(s)

    try:
        with open(wf.FEATURE_FILE) as fh:
            stored_src = fh.read()
    except FileNotFoundError:
        return False, []
    # The file also carries the earnings cards, so read only the `hot` array -- and walk
    # its braces rather than matching indentation, which a reformat would silently break
    # (the first version keyed off `setups:` and an indent, found nothing, and reported
    # every setup as new while reporting none as dropped -- a diff with no left-hand side).
    stored = []
    at = stored_src.find('hot: [')
    if at != -1:
        i, depth, start = stored_src.index('[', at), 0, None
        while i < len(stored_src):
            ch = stored_src[i]
            if ch == '[' and depth == 0:
                depth = 1
            elif ch == '{':
                if depth == 1:
                    start = i
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 1 and start is not None:
                    item = stored_src[start:i]
                    g = lambda k: (re.search(k + r':\s*"([^"]*)"', item) or [None, ''])[1]
                    stored.append({'ticker': g('ticker'), 'direction': g('direction'),
                                   'pattern': g('pattern'), 'timeframe': g('timeframe')})
                    start = None
            elif ch == ']' and depth == 1:
                break
            i += 1
    if not stored:
        return False, []

    key = lambda s: (s['ticker'], s['pattern'], s['timeframe'])
    lines, changed = [], False
    for side, label in (('up', 'Bullish'), ('down', 'Bearish')):
        was = [s for s in stored if s['direction'] == side]
        isnow = now[side]
        if {key(s) for s in was} == {key(s) for s in isnow}:
            lines.append(f"  {label}: unchanged ({', '.join(s['ticker'] for s in isnow)})")
            continue
        changed = True
        gone = [s for s in was if key(s) not in {key(x) for x in isnow}]
        new_ = [s for s in isnow if key(s) not in {key(x) for x in was}]
        lines.append(f"  {label}: now {', '.join(s['ticker'] for s in isnow)}")
        for s in gone:
            lines.append(f"    OUT  {s['ticker']:6} {s['timeframe']:8}{s['pattern']}")
        for s in new_:
            lines.append(f"    IN   {s['ticker']:6} {s['timeframe']:8}{s['pattern']}"
                         f"  score {s.get('score', 0):.1f}")
    if verbose:
        print(f"\n{'='*72}")
        print("HOTTEST SETUPS vs the stored landing page" + ("  — CHANGED" if changed else ""))
        print('\n'.join(lines))
        if changed:
            print("\n  Rebuild with: python3 weekly_feature.py --apply")
    return changed, lines



def main():
    parser = argparse.ArgumentParser(description="Update stock prices from Yahoo Finance")
    parser.add_argument("--apply",   action="store_true", help="Write changes to files (default is dry run)")
    parser.add_argument("--push",    action="store_true", help="Commit and push changes after --apply")
    parser.add_argument("--ratings", action="store_true", help="Show model ratings without updating prices")
    parser.add_argument("--history", action="store_true", help="Show full price history")
    parser.add_argument("--weekly",  action="store_true", help="Run weekly review (this Friday vs last Friday)")
    parser.add_argument("--threshold", type=float, default=WEEKLY_THRESHOLD,
                        help=f"Flag threshold %% (default: {WEEKLY_THRESHOLD})")
    args = parser.parse_args()

    threshold = args.threshold

    if args.push and not args.apply:
        print("--push requires --apply. Exiting.")
        sys.exit(1)

    # Handle --history
    if args.history:
        show_history(threshold)
        return

    # Handle --weekly
    if args.weekly:
        weekly_review(threshold)
        return

    # Normal price update flow
    tickers = get_tickers()
    print(f"Found {len(tickers)} stocks in {STOCKS_DIR}\n")

    # Handle --ratings (no price fetch — use current file prices)
    if args.ratings:
        price_map = {sym: info['old_price'] for sym, info in tickers.items()}
        all_rows = compute_ratings(tickers, price_map)
        print_rating_report(all_rows, [])
        return

    # Watchlist-only symbols (e.g. SPY, TSLA) are fetched alongside the stock files.
    wl_symbols = pattern_watchlist.get_watchlist_tickers()
    fetch_list = dict(tickers)
    for sym in wl_symbols:
        fetch_list.setdefault(sym, None)
    prices = fetch_prices(fetch_list)
    print(f"Got prices for {len([s for s in tickers if s in prices])}/{len(tickers)} stocks\n")

    # Compute rating changes BEFORE writing files (uses old prices vs new prices)
    all_rows, rating_changes = check_rating_changes(tickers, prices)

    changes, errors = update_files(tickers, prices, apply=args.apply)

    if changes:
        mode = "UPDATED" if args.apply else "WOULD UPDATE"
        print(f"{'Symbol':<8} {'Old':>10} {'New':>10}  {'Change':>8}")
        print("-" * 42)
        for symbol, old, new in changes:
            old_f = float(old)
            new_f = float(new)
            pct = ((new_f - old_f) / old_f) * 100 if old_f else 0
            print(f"{symbol:<8} {old:>10} {new:>10}  {pct:>+7.1f}%")
        print(f"\n{mode} {len(changes)} stock(s).")
    else:
        print("All prices are up to date.")

    if errors:
        print(f"\nFailed to fetch: {', '.join(errors)}")

    if not args.apply and changes:
        print("\nRun with --apply to write changes to files.")

    # Always show rating check results
    print_rating_report(all_rows, rating_changes)

    # Pattern watchlist: refresh `price` / `priceDate`, flip confirmed setups that hit target.
    wl_result = None
    if wl_symbols:
        print(f"\nFetching daily bars for {len(wl_symbols)} watchlist symbols...")
        quotes = pattern_watchlist.fetch_daily_bars(wl_symbols, HEADERS)
        today = datetime.now().strftime("%Y-%m-%d")
        for sym in wl_symbols:
            if sym in prices:  # keep the watchlist on the same quote as the stock files
                quotes.setdefault(sym, {"date": today, "bars": []})["price"] = prices[sym]
        wl_result = pattern_watchlist.update_watchlist(quotes, apply=args.apply)
        wl_missing = [s for s in wl_symbols if s not in quotes]
        pattern_watchlist.print_watchlist_report(wl_result, wl_missing, args.apply)

    if args.apply:
        record_prices(tickers, prices)

        # Candles for the watchlist's expanded-row charts (public/bars/).
        if wl_symbols:
            bars_ok, bars_bad = pattern_watchlist.write_chart_bars(HEADERS)
            print(f"\nWrote {len(bars_ok)} chart candle file(s)." + (f" Failed: {', '.join(bars_bad)}" if bars_bad else ""))
            # Trendlines for setups that don't have them yet (e.g. newly posted ones).
            new_lines, _ = pattern_lines.run(apply=True, verbose=False)
            if new_lines:
                print(f"Fitted trendlines for: {', '.join(n for n, _, _ in new_lines)}")
            # A sloped invalidation is its line's value at the latest candle, so re-read it
            # now the candles and any new lines are in. Levels the rule can't claim are
            # listed for a human instead.
            releveled, left = pattern_lines.relevel(apply=True, verbose=False)
            if releveled:
                print(f"Re-read {len(releveled)} invalidation(s) off their lines"
                      + (f"; {len(left)} left for review" if left else ""))
            # An either-direction channel's breakUp / breakDown are its lines read the same
            # way, and the stage check below reads them every run — so a stale pair turns an
            # ordinary close into a "needs updating". Re-read them before that check runs.
            rebroke, brk_left = pattern_lines.relevel_breaks(apply=True, verbose=False)
            if rebroke:
                print(f"Re-read {len(rebroke)} break level pair(s) off their lines"
                      + (f"; {len(brk_left)} left for review" if brk_left else ""))
            # ...and record where the invalidation stood at the break, before it walks any
            # further. Write-once: the live level says where a setup dies today, this says
            # what being wrong would have cost on entry.
            frozen, _ = pattern_lines.freeze_stops(apply=True, verbose=False)
            if frozen:
                print(f"Recorded {len(frozen)} break level(s).")
            # Drop setups that are done (target reached / failed); each gets a News post.
            pruned, _ = pattern_watchlist.prune_finished(apply=True)
            if pruned:
                print("Closed setups:\n  " + "\n  ".join(pruned))
            # A setup takes time to develop, so midweek the detector only fills stocks whose
            # setup has just finished -- prune_finished above leaves those a placeholder, and
            # a plain run() picks up nothing else. Friday is the re-evaluation: every
            # machine-drawn setup is redrawn on the week's closed candles, the entries
            # (--redo-auto, a superset of the placeholder scan) and the setups stored on
            # hand-posted stocks alike. Neither path touches anything written by hand.
            # New York, like every other date in the watchlist: the Action runs at 21:47
            # UTC where the two agree, but a hand-run from a machine east of UTC would
            # otherwise re-evaluate on Thursday evening or miss Friday entirely.
            friday = pattern_watchlist._now_et().weekday() == 4
            new_setups = pattern_detect.run(apply=True, verbose=False, redo_auto=friday)
            if friday:
                n = pattern_detect.redo_stored(apply=True, verbose=False)
                print(f"Friday re-evaluation: {len(new_setups)} entries and {n} stored setups redrawn.")
            # Shelve readings the chart has stopped agreeing with, wake any whose break
            # has re-formed, then hold every stock to SETUP_CAP. The cap runs last so it
            # counts what is actually left, and it exports completed calls before cutting
            # them -- those are the reproduce harness's labels.
            shelved, woken = pattern_watchlist.shelve_dormant(apply=True)
            if shelved or woken:
                print(f"Shelved {len(shelved)} setup(s), woke {len(woken)}.")
            # A newer break the other way on the same chart, with price back past the older
            # break's confirm, overtakes it (NVO, Nov 29: a daily channel confirmed down beside
            # one confirmed back up). The detector draws both, and Friday's redraw puts the
            # old one back, so this has to run every night, after the redraw and before the
            # stops, dedupe and reslot rank what is left. Machine drawings only; a setup
            # posted by hand or on a checked row is listed, never cut.
            gone, look = pattern_watchlist.drop_contradicted(apply=True)
            if gone:
                print(f"Dropped {len(gone)} overtaken setup(s):\n  " + "\n  ".join(gone))
            if look:
                print("Overtaken but posted by hand or checked (left alone):\n  " + "\n  ".join(look))
            # Record the profile stop on every confirmed setup that has none. It was a manual
            # step, and the Friday redraw drops it like any field the detector does not
            # write, so it existed only on setups older than the last hand run: on Nov 28,
            # 372 confirmed setups had none. slot_score, stop_fault and the 💀 report all
            # read it, so a stock was judged on its stop or not depending on when its setup
            # was drawn. Write-once and 0.3s; placed before the dedupe and reslot that rank
            # on it, and after the redraw so a Friday's new setups get theirs the same night.
            stops, _ = price_profile.write_stops(apply=True, verbose=False)
            if stops:
                print(f"Recorded {len(stops)} profile stop(s).")
            swapped, dupes = pattern_watchlist.dedupe_setups(apply=True)
            # Then hand the two visible slots to the best setups on each stock. After the
            # dedupe, so it is choosing between distinct readings rather than copies.
            moved = pattern_watchlist.reslot_setups(apply=True)
            if moved:
                print(f"Reslotted {len(moved)} stock(s) to their best two setups.")
            if swapped or dupes:
                print(f"Dedupe: {len(swapped)} alt slot(s) swapped, {len(dupes)} repeat(s) dropped.")
            capped, exported = pattern_watchlist.cap_setups(apply=True)
            if capped:
                print(f"Capped {len(capped)} stock(s) to {pattern_watchlist.SETUP_CAP} readings"
                      + (f"; exported {len(exported)} completed call(s) first." if exported else "."))

            # Refresh the "N agree" summaries on the shown setups.
            with open(pattern_watchlist.WATCHLIST_FILE) as fh:
                wl_text = fh.read()
            annotated = pattern_watchlist.annotate_agreement(wl_text)
            if annotated != wl_text:
                with open(pattern_watchlist.WATCHLIST_FILE, 'w') as fh:
                    fh.write(annotated)
            if new_setups:
                print("Auto-detected (red dot, check by hand):\n  " + "\n  ".join(f"{t}: {d}" for t, d in new_setups))

            # The landing page's shortlist is rebuilt WEEKLY (Mondays, by
            # .github/workflows/weekly-feature.yml) while every input to it -- price,
            # rsi, trend, stage, the levels -- moves on this run. So the cards can go
            # stale midweek without anything saying so, which is how EME and ANET stayed
            # featured after their stages moved. This does not rebuild the file (that
            # would make a weekly list a daily one); it recomputes the ranking on the
            # ledger as it now stands and prints the difference, so the choice to
            # refresh is a human's and is at least an informed one.
            # Stocks where something happened today get looked at for readings the row does
            # not carry. The detector's own scan never revisits a hand-posted stock, so this
            # is the only thing that would ever find one. It reports and writes nothing --
            # see pattern_detect.discover for the measurement behind that choice.
            try:
                movers = {s for s, o, n in (wl_result or {}).get('price_changes', [])
                          if o and n and abs(float(n) - float(o)) / float(o) >= pattern_detect.DISCOVER_MOVE}
                churned = {r[0] for key in ('needs_update', 'at_risk', 'target_hits', 'failing')
                           for r in ((wl_result or {}).get(key) or []) if r}
                # A failed setup can only be taken off the row here: prune_finished closes
                # what its own rule can close, and that rule almost never fires.
                pattern_watchlist.retire_failed(apply=True)

                # Stale readings go before the report: `update` is the ledger's own word for
                # "post a new setup" and 106 had piled up because nobody ever did. Only
                # `update` is replaced -- a working break, a live signal, a forming drawing
                # that price has not overtaken are none of them stale.
                pattern_detect.refresh_stale(apply=True, trigger=movers | churned, verbose=True)
                # Scanned once, here, and deliberately after the two passes that rewrite the
                # ledger: `discover` reports readings a row does not carry, so running it
                # before `retire_failed` and `refresh_stale` asks that question of setups
                # about to be removed or replaced. It used to run in both places and the
                # first result was overwritten unread -- 44s of a 13-minute job, for nothing.
                with open(pattern_watchlist.WATCHLIST_FILE) as fh:
                    found = pattern_detect.discover(fh.read(), movers, churned,
                                                    pattern_watchlist._now_et())
                if found:
                    print(f"\n{'='*72}")
                    print(f"NEW READINGS on stocks that moved or churned today "
                          f"({len(movers)} moved, {len(churned)} churned) — nothing written:")
                    for tk, px, s in found:
                        print(f"  {tk:<6} {s['pattern']:<20}{s['timeframe']:<8}{s['direction']:<5}"
                              f"{s['stage']:<10} ${px} → {s.get('target')}  confirm {s.get('confirm')}")
                    print("  Post the ones worth posting; none of this is on a row.")

                with open(pattern_watchlist.WATCHLIST_FILE) as fh:
                    faults = pattern_watchlist.confirm_faults(fh.read())
                if faults:
                    print(f"\n⚠ `confirm` does not match any candle on its own timeframe ({len(faults)}):")
                    for tk, lb, pat, tf, d, c, other in faults:
                        where = f" — matches {other}" if other else " — matches nothing"
                        print(f"  {tk:<6}{pat[:20]:<21}{tf:<8}{d:<5}confirm {c}{where}")
            except Exception as exc:
                print(f"\nCould not scan for new readings: {exc}")

            try:
                feature_drift(verbose=True)
            except Exception as exc:                       # never fail a price run on a report
                print(f"\nCould not check the featured shortlist: {exc}")

        # Push to git if requested
        wl_changed = bool(wl_result and (wl_result['price_changes'] or wl_result['news']))
        if args.push and (changes or wl_changed):
            changed_paths = [tickers[sym]['path'] for sym, _, _ in changes if sym in tickers]
            if wl_changed:
                changed_paths += [pattern_watchlist.WATCHLIST_FILE, pattern_watchlist.NEWS_FILE,
                                  pattern_watchlist.SNAPSHOT_FILE, pattern_watchlist.BARS_DIR]
            git_commit_push(changed_paths, changes, rating_changes, wl_result)

        # Auto-run weekly review on Fridays
        if datetime.now().weekday() == 4:  # Friday
            print(f"\n{'='*72}")
            print("FRIDAY WEEKLY REVIEW\n")
            weekly_review(threshold)


if __name__ == "__main__":
    main()
