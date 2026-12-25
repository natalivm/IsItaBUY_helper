"""
Price refresh + target check for the Pattern Break Watchlist (data/patternWatchlist.ts).
Used by update_prices.py — no external dependencies.

For every watchlist entry it:
  1. updates `price` / `priceDate` to the latest daily close, and
  2. checks whether a *confirmed* setup has reached its target. A target counts
     as reached when any daily bar since the last check touched it (low <= target
     for a downward break, high >= target for an upward one), matching how the
     watchlist marks targets by touch rather than by close. A hit flips
     `stage: "confirmed"` → `"target"` and sets `stageDate` to the bar's date.
     The same check runs on the entry's `alt` setup (second timeframe).

Pending setups (forming / signal, including either-direction ones) are checked
against their price limits using the latest *close*. Each has a limit on either
side, and which one the close crossed decides what happened:
  forming:  invalidation behind, the signal level (or confirm, if there is no
            signal level) ahead
  signal:   the signal level behind (a close back past it cancels the signal;
            invalidation if there is no signal level), the confirm level ahead
  both:     breakUp / breakDown
A close past the limit *ahead* is the setup working, so it moves the setup on:
to `signal` on a close past the signal level, to `confirmed` on a close past
confirm -- `confirm` is the signal candle's low/high (PATTERN_RULES.md), so "a
later close beyond confirm" and "beyond the signal candle's low" are one test,
and confirmation needs a later bar than the one that signalled. `stageDate`
moves to the closing date.
A close past the limit *behind* is the setup coming apart, and only that flips
it to `stage: "update"` ("Needs updating": a new setup has to be posted),
recording `prevStage`, `updateDate` + `updateNote` (`stageDate` is left as it
was). An either-direction setup that breaks is flagged the same way: it carries
no signal, confirm or target, so a directional setup has to be drawn by hand.
Only a close on the setup's own timeframe counts: daily setups are checked every
run, weekly ones on the week's last session, monthly ones on the month's last weekday. In between
they are only listed for review.

Only regular-session (9:30-16:00 ET) prices are used, never pre/post-market: Yahoo's
`regularMarketPrice` and daily bars with includePrePost=false. Close-based checks
(needs updating, invalidation) are skipped while that day's session is still open,
so a run before 16:00 ET never judges a setup on an intraday price. Target touches
are checked against regular-session highs/lows, which count as soon as they happen.
Confirmed setups that close beyond invalidation are only reported (failure needs
a follow-through close, which the bot can't judge).

Every status change is posted to the News feed (data/newsFeed.ts). Changes are
found by diffing against data/watchlistStatus.json, so hand edits (a new setup,
a setup marked failed, ...) get posted too, not just the bot's own changes.
Run `python3 pattern_watchlist.py --apply` after editing statuses by hand; the
daily price run does the same automatically.
"""

import argparse
import json
import os
import re
import urllib.request
from datetime import date as _date, datetime, timedelta, timezone

_DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
WATCHLIST_FILE = os.path.join(_DATA_DIR, "patternWatchlist.ts")
NEWS_FILE = os.path.join(_DATA_DIR, "newsFeed.ts")
SNAPSHOT_FILE = os.path.join(_DATA_DIR, "watchlistStatus.json")

# Pause the News feed while setups are being reworked by hand, so a session of edits does
# not post a post per change. Stage changes still happen and the snapshot is still written,
# so nothing floods the feed when this goes back to False -- the changes made while paused
# simply never get a News item. Every run says loudly that it is paused. `--no-news` does
# the same for a single run without touching this.
NEWS_PAUSED = True
# Candle files for the expanded-row charts, served with the site (public/ → dist/).
BARS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public", "bars")
# timeframe → (Yahoo interval, history range)
CHART_RANGES = {'daily': ('1d', '1y'), 'weekly': ('1wk', '5y'), 'monthly': ('1mo', '10y')}

_KEY_RE = re.compile(r'(?<![\w$])(\w+):\s*')
_VAL_RE = re.compile(r'"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?|true\b|false\b')


# ── Minimal TS-literal reader (positions are kept so edits are surgical) ──

def _mask_strings(text):
    """Replace string contents with spaces so braces/keys inside notes are ignored."""
    out, i, n = list(text), 0, len(text)
    while i < n:
        if text[i] == '"':
            j = i + 1
            while j < n and text[j] != '"':
                if text[j] == '\\':
                    out[j] = ' '
                    j += 1
                out[j] = ' '
                j += 1
            i = j + 1
        elif text.startswith('//', i):
            j = text.find('\n', i)
            j = n if j == -1 else j
            for k in range(i, j):
                out[k] = ' '
            i = j
        else:
            i += 1
    return ''.join(out)


def _depths(masked):
    """depth[i] = bracket depth at position i (before applying masked[i])."""
    depth, d = [0] * (len(masked) + 1), 0
    for i, ch in enumerate(masked):
        depth[i] = d
        if ch in '{[':
            d += 1
        elif ch in '}]':
            d -= 1
    depth[len(masked)] = d
    return depth


def _close(masked, open_pos):
    d = 0
    for i in range(open_pos, len(masked)):
        if masked[i] in '{[':
            d += 1
        elif masked[i] in '}]':
            d -= 1
            if d == 0:
                return i
    raise ValueError("unbalanced brackets in watchlist file")


def _fields(text, masked, depth, start, end, level):
    """Keys at bracket depth `level` inside [start, end) → {key: (val_start, val_end, value)}."""
    out = {}
    for m in _KEY_RE.finditer(masked, start, end):
        if depth[m.start()] != level:
            continue
        vs = m.end()
        if masked[vs] in '{[':
            out[m.group(1)] = (vs, _close(masked, vs) + 1, None)
            continue
        vm = _VAL_RE.match(text, vs)
        if not vm:
            continue
        raw = vm.group(0)
        val = json.loads(raw) if raw[0] in '"tf' else float(raw)
        out[m.group(1)] = (vm.start(), vm.end(), val)
    return out


def parse_watchlist(text):
    """Return a list of entries: {'fields': {...}, 'alt': {...} | None} with value positions."""
    masked = _mask_strings(text)
    depth = _depths(masked)
    arr = masked.index('PATTERN_STOCKS')
    arr = masked.index('[', masked.index('=', arr))
    arr_end = _close(masked, arr)
    entries = []
    i = arr + 1
    while i < arr_end:
        if masked[i] == '{' and depth[i] == 1:
            end = _close(masked, i)
            f = _fields(text, masked, depth, i + 1, end, 2)
            alt = None
            if 'alt' in f:
                a0, a1, _ = f['alt']
                alt = _fields(text, masked, depth, a0 + 1, a1 - 1, 3)
            more = []
            if 'more' in f:  # any number of extra setups: more: [{...}, {...}]
                m0, m1, _ = f['more']
                j = m0 + 1
                while j < m1 - 1:
                    if masked[j] == '{' and depth[j] == 3:
                        je = _close(masked, j)
                        item = _fields(text, masked, depth, j + 1, je, 4)
                        item['_span'] = (j, je, None)
                        more.append(item)
                        j = je
                    j += 1
            entries.append({'fields': f, 'alt': alt, 'more': more, 'span': (i, end)})
            i = end
        i += 1
    return entries


def get_watchlist_tickers(path=None):
    path = path or WATCHLIST_FILE
    if not os.path.exists(path):
        return []
    with open(path) as fh:
        entries = parse_watchlist(fh.read())
    return [e['fields']['ticker'][2] for e in entries if 'ticker' in e['fields']]


# ── Daily bars (needed for intraday target touches) ──

def fetch_daily_bars(symbols, headers, opener=None):
    """{sym: {'price', 'date', 'bars': [(YYYY-MM-DD, high, low, close)]}} from Yahoo's chart API."""
    out = {}
    for sym in symbols:
        # 3mo, not 1mo: these bars feed the trend read below as well as target touches.
        url = f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?range=3mo&interval=1d&includePrePost=false"
        try:
            req = urllib.request.Request(url, headers=headers)
            resp = opener.open(req, timeout=10) if opener else urllib.request.urlopen(req, timeout=10)
            res = json.loads(resp.read().decode())["chart"]["result"][0]
            q = res["indicators"]["quote"][0]
            bars = []
            for ts, h, l, c in zip(res.get("timestamp", []), q["high"], q["low"], q["close"]):
                if None in (h, l, c):
                    continue
                d = datetime.fromtimestamp(ts, tz=timezone.utc).strftime("%Y-%m-%d")
                bars.append((d, float(h), float(l), float(c)))
            meta = res["meta"]
            price = meta.get("regularMarketPrice") or (bars[-1][3] if bars else None)
            mtime = meta.get("regularMarketTime")
            date = (datetime.fromtimestamp(mtime, tz=timezone.utc).strftime("%Y-%m-%d")
                    if mtime else (bars[-1][0] if bars else None))
            if price and date:
                out[sym] = {"price": float(price), "date": date, "bars": bars}
        except Exception as e:
            print(f"  {sym}: daily bars FAILED ({e})")
    return out


# ── Chart candles ──

# Every stock needs these two whatever its setups are drawn on: `_closing_in` reads the
# daily chart for every setup on every timeframe, and `pattern_detect._entry_tfs` scans
# weekly + daily on every entry. See `chart_timeframes`.
ALWAYS_CHARTED = ('daily', 'weekly')


def chart_timeframes(path=None):
    """{ticker: {timeframes}} every reader needs — not just the ones a stock has setups on.

    The expanded-row charts need the timeframes the stock's own setups are drawn on, and
    that is all this used to return. Everything else reading `public/bars/` needs the
    discovery pair for EVERY stock, whatever it carries: `_closing_in` reads the daily
    chart for a setup of any timeframe, and `pattern_detect._entry_tfs` scans weekly and
    daily on every entry, so `refresh_stale` and `discover` do too.

    Asking only for the setups' own timeframes left **22 stocks with no daily request and
    30 with no weekly**, and a timeframe nobody asks for cannot fail: CRWV and NET had no
    daily file at all, and 11 more held one that simply stopped being refreshed on the day
    their last daily setup was reslotted away — 2026-10-23 for six of them at once. That
    is the cause of the stale charts the 🕯 report lists, and of NOW's bullish reading on a
    chart four sessions behind the week that took a third off the stock. Not a fetch that
    failed: a fetch that was never asked for.

    It also put CRWV on the 💀 list. `_closing_in` loads the daily bars to ask whether
    price is still travelling toward the target; with no file it returns False, so the
    filter fails open and a setup 92% of the way to its target was reported as one that
    had failed.

    The cost is 52 more symbol-timeframe fetches a night, 302 → 354.
    """
    with open(path or WATCHLIST_FILE) as fh:
        entries = parse_watchlist(fh.read())
    out = {}
    for e in entries:
        main = {k: v[2] for k, v in e['fields'].items()}
        tfs = out.setdefault(main['ticker'], set(ALWAYS_CHARTED))
        for _, s, _ in _setups(e):
            tfs.add(s.get('timeframe') or main.get('timeframe') or 'daily')
    return out


def fetch_chart_bars(sym, timeframe, headers, opener=None):
    """Regular-session candles as [(YYYY-MM-DD, o, h, l, c, v)], oldest first, v the share volume.

    Volume was dropped here until Dec 8, which left price_profile.py counting time at price where
    it wanted volume. A symbol Yahoo sends no volume for (an index) reads 0."""
    interval, rng = CHART_RANGES.get(timeframe, CHART_RANGES['daily'])
    url = (f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}"
           f"?range={rng}&interval={interval}&includePrePost=false")
    req = urllib.request.Request(url, headers=headers)
    resp = opener.open(req, timeout=15) if opener else urllib.request.urlopen(req, timeout=15)
    res = json.loads(resp.read().decode())["chart"]["result"][0]
    q = res["indicators"]["quote"][0]
    stamps = res.get("timestamp", [])
    vols = q.get("volume") or [0] * len(stamps)
    bars = {}
    for ts, o, h, l, c, v in zip(stamps, q["open"], q["high"], q["low"], q["close"], vols):
        if None in (o, h, l, c):
            continue
        v = int(v or 0)
        day = datetime.fromtimestamp(ts, tz=timezone.utc).date()
        # Yahoo sends the live week/month as an extra bar dated today: fold it into its period.
        # Its volume is the latest session's alone, not the period's so far (checked Dec 8: SNDK's
        # December bar held 563.1M through the 4th and the live bar 116.7M, the 7th's volume), so
        # the two add.
        if timeframe == 'weekly':
            key = day - timedelta(days=day.weekday())
        elif timeframe == 'monthly':
            key = day.replace(day=1)
        else:
            key = day
        if key in bars:
            d0, o0, h0, l0, _, v0 = bars[key]
            bars[key] = (d0, o0, max(h0, h), min(l0, l), c, v0 + v)
        else:
            bars[key] = (day.isoformat(), o, h, l, c, v)
    return [bars[k] for k in sorted(bars)]


def bars_json(bars):
    """A candle file's contents: t, then o/h/l/c to the cent, then v, the volume in whole shares.
    Every reader picks the keys it uses, so v sits beside the prices without disturbing them."""
    r = lambda x: round(x, 2)
    return {"t": [b[0] for b in bars], "o": [r(b[1]) for b in bars], "h": [r(b[2]) for b in bars],
            "l": [r(b[3]) for b in bars], "c": [r(b[4]) for b in bars], "v": [int(b[5]) for b in bars]}


def keep_newer_bars(new, fpath):
    """`new` plus any candles the stored file has past its last one.

    Yahoo can answer with a null for a session it already served: the Dec 24 evening run lost
    that day's candle on all 246 daily charts an hour after another run had written it, and the
    RSI, trend and slots were then worked out a day behind. A stored candle is kept only when
    the two files agree on the last session they share, so a split does not mix price scales."""
    try:
        with open(fpath) as fh:
            old = json.load(fh)
        i = old['t'].index(new['t'][-1])
    except (OSError, ValueError, KeyError):
        return new
    tail = len(old['t']) - i - 1
    if not tail or abs(old['c'][i] / new['c'][-1] - 1) > 0.005:
        return new
    return {k: new[k] + (old[k][-tail:] if k in old else [0] * tail) for k in new}


def write_chart_bars(headers, path=None, bars_dir=BARS_DIR, opener=None):
    """Write public/bars/TICKER_timeframe.json for every watchlist chart. Returns (written, failed)."""
    os.makedirs(bars_dir, exist_ok=True)
    written, failed = [], []
    for sym, tfs in sorted(chart_timeframes(path or WATCHLIST_FILE).items()):
        for tf in sorted(tfs):
            try:
                bars = fetch_chart_bars(sym, tf, headers, opener)
            except Exception as e:
                failed.append(f"{sym} {tf} ({e})")
                continue
            if not bars:
                failed.append(f"{sym} {tf} (no data)")
                continue
            fpath = os.path.join(bars_dir, f"{sym}_{tf}.json")
            new = keep_newer_bars(bars_json(bars), fpath)
            with open(fpath, 'w') as fh:
                json.dump(new, fh, separators=(',', ':'))
            written.append(f"{sym}_{tf}")
    return written, failed


# ── Update + checks ──

STAGE_LABEL = {
    'forming': 'Waiting for a break', 'signal': 'Break pending', 'confirmed': 'Break confirmed',
    'retest': 'Retest in progress', 'atRisk': 'At risk',
    'target': 'Target reached', 'failed': 'Pattern failed', 'update': 'Needs updating',
}


def _fmt_price(p):
    s = f"{p:.2f}"
    return s.rstrip("0").rstrip(".") if "." in s else s


def _setups(entry):
    """[(label, values, positions)] for the main setup, the optional alt setup and any `more` setups."""
    f = entry['fields']
    main = {k: v[2] for k, v in f.items()}
    out = [('main', main, f)]
    if entry['alt']:
        a = {k: v[2] for k, v in entry['alt'].items()}
        out.append((f"{a.get('timeframe', 'alt')} alt", a, entry['alt']))
    used = {lb for lb, _, _ in out}
    for item in entry.get('more', []):
        m = {k: v[2] for k, v in item.items() if k != '_span'}
        label = f"{m.get('timeframe') or main.get('timeframe') or 'daily'} {m.get('pattern') or main.get('pattern')}"
        n = 2
        while label in used:
            label = f"{label.split(' #')[0]} #{n}"
            n += 1
        used.add(label)
        out.append((label, m, item))
    return out


AGREE = 0.05   # targets within 5% of each other agree


def annotate_agreement(text):
    """Set `agree` on the two shown setups (main + second): how many stored setups in the same
    direction, on any timeframe, point to a target within 5%, their range, and which they are.
    Only these summaries reach the site; the stored extras are stripped from the build."""
    edits = []
    for e in parse_watchlist(text):
        setups = _setups(e)
        main = setups[0][1]
        live = []
        for lb, sv, pos in setups:
            v = dict(sv)
            if v.get('stage') == 'update':
                v['stage'] = v.get('prevStage') or 'forming'
            v.setdefault('timeframe', main.get('timeframe') or 'daily')
            v['pattern'] = v.get('pattern') or main.get('pattern')
            live.append((lb, v, pos))
        for lb, v, pos in live:
            if lb != 'main' and not lb.endswith(' alt'):
                continue
            t = v.get('target')
            others = [] if t is None or v.get('direction') not in ('up', 'down') else [
                o for olb, o, _ in live if olb != lb and o.get('direction') == v['direction'] and o.get('target')
                and o.get('stage') not in ('target', 'failed') and abs(o['target'] - t) <= AGREE * t]
            new = None
            if others:
                ts = [t] + [o['target'] for o in others]
                new = json.dumps({'n': len(others) + 1, 'lo': _r2(min(ts)), 'hi': _r2(max(ts)),
                                  'with': [f"{o['timeframe'].capitalize()} {o['pattern'].lower()}" for o in others]})
            if 'agree' in pos:
                v0, v1, _ = pos['agree']
                if new:
                    edits.append((v0, v1, new))
                else:  # drop the line
                    a = text.rfind('\n', 0, v0)
                    b = v1 + (1 if text[v1:v1 + 1] == ',' else 0)
                    edits.append((a, b, ''))
            elif new:
                s0, s1, _ = pos['stage']
                line_start = text.rfind('\n', 0, s0) + 1
                indent = re.match(r'[ \t]*', text[line_start:]).group(0)
                edits.append((s1, s1, f",\n{indent}agree: {new}"))
    for a, b, v in sorted(edits, key=lambda x: (x[0], x[1]), reverse=True):
        text = text[:a] + v + text[b:]
    return text


def _r2(v):
    return round(v, 2)


# Trend read (see _trend). Direction comes from the moving average and the swing
# structure; ADX only gates whether there is a trend at all, per the usual
# convention that ADX measures strength and the DI/price side measures direction.
RETEST_BAND = 0.015      # within 1.5% of the broken boundary counts as sitting on it
# Price this far back past the confirm level is a break that has come apart. Used by
# `stranded_setups` (with STRANDED_STOP) and by the retest clear, which needs it defined
# up here: the same number means the same thing in both places, and it is the ledger's
# existing definition rather than one fitted to the retests it cuts.
STRANDED_UNDONE = 0.10
TREND_MIN_BARS = 30      # fewer daily bars than this and the window is too short to call
TREND_WINDOW = 63        # ~3 months of sessions, when reading trend off the stored candles
TREND_SLOPE_BARS = 10    # lookback for "is the average sloping?"
TREND_ADX_PERIOD = 14
TREND_ADX_MIN = 20       # below this the market is ranging, so report flat


def _adx(bars, period=TREND_ADX_PERIOD):
    """Wilder's ADX. Strength only -- it says nothing about which way."""
    if len(bars) < period * 2 + 1:
        return None
    tr, pdm, ndm = [], [], []
    for i in range(1, len(bars)):
        _, h, l, c = bars[i]
        _, ph, pl, pc = bars[i - 1]
        tr.append(max(h - l, abs(h - pc), abs(l - pc)))
        up, dn = h - ph, pl - l
        pdm.append(up if up > dn and up > 0 else 0.0)
        ndm.append(dn if dn > up and dn > 0 else 0.0)

    def smooth(xs):
        out = [sum(xs[:period])]
        for x in xs[period:]:
            out.append(out[-1] - out[-1] / period + x)
        return out

    str_, sp, sn = smooth(tr), smooth(pdm), smooth(ndm)
    dx = []
    for a, b, c in zip(str_, sp, sn):
        if a <= 0:
            continue
        pdi, ndi = 100 * b / a, 100 * c / a
        if pdi + ndi:
            dx.append(100 * abs(pdi - ndi) / (pdi + ndi))
    if len(dx) < period:
        return None
    adx = sum(dx[:period]) / period
    for x in dx[period:]:
        adx = (adx * (period - 1) + x) / period
    return adx


def _structure(bars):
    """+1 for higher highs and higher lows, -1 for lower highs and lower lows, else 0.

    Uses the same swing definition as the patterns themselves (PATTERN_RULES.md
    section 1: one candle each side), so the trend read and the setups agree on
    what a swing is.
    """
    highs = [b[1] for b in bars]
    lows = [b[2] for b in bars]
    H = [i for i in range(1, len(bars) - 1) if highs[i] > highs[i - 1] and highs[i] > highs[i + 1]]
    L = [i for i in range(1, len(bars) - 1) if lows[i] < lows[i - 1] and lows[i] < lows[i + 1]]
    if len(H) < 2 or len(L) < 2:
        return 0
    hh, hl = highs[H[-1]] > highs[H[-2]], lows[L[-1]] > lows[L[-2]]
    lh, ll = highs[H[-1]] < highs[H[-2]], lows[L[-1]] < lows[L[-2]]
    if hh and hl:
        return 1
    if lh and ll:
        return -1
    return 0


# RSI (see _rsi). 14 is Wilder's own period and the default on most charts.
# The 60/40 pair is the Cardwell regime convention -- an uptrend tends to hold
# RSI between 40 and 80, a downtrend between 20 and 60 -- so clearing 60 is a
# bullish-regime signal and losing 40 a bearish one. They are conventions, not
# tested edges: RSI confirms a setup's direction, it never sets it.
RSI_PERIOD = 14
RSI_BULL = 60
RSI_BEAR = 40


def _rsi(bars, period=RSI_PERIOD):
    """Wilder's RSI on closes, or None if there is not enough history.

    Wilder smoothing (seed = simple mean of the first `period` changes, then
    recursive), not the simple-moving-average variant -- the two drift apart
    after a volatile stretch, and charts show Wilder's.
    """
    closes = [b[3] for b in bars if b[3] is not None]
    if len(closes) < period + 1:
        return None
    gains = losses = 0.0
    for i in range(1, period + 1):
        d = closes[i] - closes[i - 1]
        gains += max(d, 0.0)
        losses += max(-d, 0.0)
    avg_gain, avg_loss = gains / period, losses / period
    for i in range(period + 1, len(closes)):
        d = closes[i] - closes[i - 1]
        avg_gain = (avg_gain * (period - 1) + max(d, 0.0)) / period
        avg_loss = (avg_loss * (period - 1) + max(-d, 0.0)) / period
    if avg_loss == 0:
        return 100.0 if avg_gain > 0 else 50.0
    rs = avg_gain / avg_loss
    return 100 - 100 / (1 + rs)


def _momentum(rsi, direction):
    """Does momentum back this setup's direction? 'with' / 'against' / 'neutral'.

    Deliberately symmetric: RSI over 60 confirms an upward setup but argues
    against a downward one, and under 40 the reverse. An either-direction setup
    has no side to confirm.
    """
    if rsi is None or direction not in ('up', 'down'):
        return 'neutral'
    if rsi >= RSI_BULL:
        return 'with' if direction == 'up' else 'against'
    if rsi <= RSI_BEAR:
        return 'with' if direction == 'down' else 'against'
    return 'neutral'


def _stored_daily(sym):
    """Daily bars from public/bars/, as fetch_daily_bars shapes them.

    The no-network path (`--apply` with no quotes) still needs enough history to
    read a trend, and the chart candles are already on disk.
    """
    path = os.path.join(BARS_DIR, f"{sym}_daily.json")
    if not os.path.exists(path):
        return []
    try:
        with open(path) as fh:
            b = json.load(fh)
        return list(zip(b['t'], b['h'], b['l'], b['c']))[-TREND_WINDOW:]
    except (ValueError, KeyError, OSError):
        return []


def _trend(bars):
    """'up' / 'down' / 'flat' from ~3 months of daily bars, or None if too few.

    Follows the usual construction rather than a home-made one: a moving average
    for direction (its slope, and which side price sits on), swing structure to
    confirm, and ADX purely as a strength gate -- a market that is going nowhere
    reports flat however the other two lean. Direction is a majority of the
    three; requiring no dissent at all was too strict, since one disagreeing
    vote is normal (CRWD, +42% over the window with its last two swings lower,
    read flat under that rule).

    The UI puts setups pointing the same way as the trend at the top of a
    stock's setup list; flat leaves that list in its stored order.
    """
    bars = [b for b in bars if b[1] is not None and b[2] is not None and b[3] is not None]
    if len(bars) < TREND_MIN_BARS:
        return None
    closes = [b[3] for b in bars]
    n = 50 if len(closes) >= 50 + TREND_SLOPE_BARS else 20
    if len(closes) < n + TREND_SLOPE_BARS:
        return None
    sma = lambda k: sum(closes[k - n:k]) / n
    now, before = sma(len(closes)), sma(len(closes) - TREND_SLOPE_BARS)

    votes = [
        1 if now > before else -1 if now < before else 0,      # is the average sloping?
        1 if closes[-1] > now else -1 if closes[-1] < now else 0,  # which side is price on?
        _structure(bars),                                       # higher highs / lower lows
    ]
    adx = _adx(bars)
    if adx is not None and adx < TREND_ADX_MIN:
        return 'flat'                                           # ranging: strength gate fails
    if votes.count(1) >= 2:
        return 'up'
    if votes.count(-1) >= 2:
        return 'down'
    return 'flat'


# Entry-level fields: they belong to the stock, not to whichever setup is on top, so
# `_setup_text` must not emit them and `rebuild_entry` has to re-emit them itself.
# `checkedOn` was missing from both, so promoting a different setup into the main slot
# dropped the stock's hand-check date and leaked it into the alt -- which `tsc` caught,
# `checkedOn` not being a field PatternAltSetup has.
HEADER_KEYS = ('ticker', 'name', 'auto', 'checkedOn', 'trend', 'rsi', 'price', 'priceDate')
SKIP_KEYS = HEADER_KEYS + ('alt', 'more', 'history', 'keyLevel', '_span')


# The parser records array fields (`lines`, `history`) as spans in the source text rather
# than values, so a setup's trendlines have to be read back out of it.
_LINE_RE = re.compile(r'\{\s*from:\s*\["([\d-]+)",\s*(-?[\d.]+)\],\s*to:\s*\["([\d-]+)",\s*(-?[\d.]+)\]\s*\}')


def stored_lines(text, pos):
    """The setup's trendlines as [((date, value), (date, value)), ...], or None."""
    if 'lines' not in pos:
        return None
    found = _LINE_RE.findall(text[pos['lines'][0]:pos['lines'][1]])
    return [((d0, float(v0)), (d1, float(v1))) for d0, v0, d1, v1 in found] or None


def line_value(line, t, i):
    """A stored line's value at bar i, extended at its own slope per bar."""
    (d0, v0), (d1, v1) = line
    idx = lambda d: max([k for k, x in enumerate(t) if x <= d] or [0])
    i0, i1 = idx(d0), idx(d1)
    per = (v1 - v0) / (i1 - i0) if i1 > i0 else 0.0
    return v0 + per * (i - i0)


def _reindent(value, indent):
    """Re-indent a multi-line value (e.g. a lines array) to sit under `indent`."""
    rows = value.split('\n')
    if len(rows) == 1:
        return value
    rest = [r for r in rows[1:] if r.strip()]
    cut = min(len(r) - len(r.lstrip()) for r in rest) if rest else 0
    return '\n'.join([rows[0]] + [indent + r[cut:] if r.strip() else r for r in rows[1:]])


def _setup_text(text, pos, indent, inherit=None):
    """Field lines for one setup object, copied from its source positions."""
    out = []
    keys = [k for k in pos if k not in SKIP_KEYS]
    if inherit and 'pattern' not in pos:
        out.append(f"{indent}pattern: {json.dumps(inherit)},")
    for k in sorted(keys, key=lambda k: pos[k][0]):
        v0, v1, _ = pos[k]
        out.append(f"{indent}{k}: {_reindent(text[v0:v1], indent)},")
    return out


def history_entry(sv, main, finish_date, kind, indent='      '):
    """A finished setup written as a `history` row, so a call that played out stays on the page.

    The watchlist drops setups once they are done; without this, a target you posted and hit
    leaves no trace. Only directional setups with the levels a history row needs qualify.
    """
    direction, pattern = sv.get('direction'), sv.get('pattern') or main.get('pattern')
    tf = sv.get('timeframe') or main.get('timeframe') or 'daily'
    confirm, inv, target = sv.get('confirm'), sv.get('invalidation'), sv.get('target')
    if direction not in ('up', 'down') or not pattern or None in (confirm, inv, target):
        return None
    note = sv.get('note')
    head = (f"{indent}{{ pattern: {json.dumps(pattern)}, timeframe: {json.dumps(tf)}, "
            f"direction: {json.dumps(direction)}, stage: {json.dumps(kind)}, "
            f"stageDate: {json.dumps(sv.get('stageDate') or finish_date)},")
    body = (f"{indent}  confirm: {_fmt_price(confirm)}, invalidation: {_fmt_price(inv)}, "
            f"target: {_fmt_price(target)}" + (',' if note else ' }'))
    rows = [head, body]
    if note:
        rows.append(f"{indent}  note: {json.dumps(note, ensure_ascii=False)} }}")
    return '\n'.join(rows)


def _own_auto(pos):
    """The `auto: true` written on this setup itself (on the entry's fields, the stock's flag)."""
    return bool(pos is not None and pos.get('auto', (0, 0, None))[2])


def rebuild_entry(text, e, main_pos, alt_pos=None, stored=(), main_auto=False, alt_auto=False, history=()):
    """Entry text with the given main setup, optional second setup and stored setups.

    The `auto` flags are worked out here as well as by the caller, because the callers
    were losing them: 158 rows went from machine-drawn to "posted by hand" between Oct 20
    and Nov 26, every one of them by the bot. Three rules, each closing one way it leaked:

    - On a machine-drawn row (`auto: true` on the entry) every setup is detector output --
      `_ts_entry` used to flag only the entry -- so the flag goes wherever its setups go.
      Before this, `reslot` and `dedupe` promoting one of them to main read the flag off
      the setup, found none, and wrote the stock back as hand-posted.
    - A second setup keeps its own flag. `refresh_stale` and `retire_failed` passed
      `alt_auto=False` and dropped it from an alt they never meant to touch.
    - The entry flag never covers a hand-written setup. On an auto entry an unflagged
      setup reads as detector output and Friday's `--redo-auto` rewrites the whole entry
      from scratch, so flipping a hand-posted row to auto because a machine drawing won
      the main slot puts every hand-written setup left on it up for deletion. If one is
      still live, it takes the main slot instead and the machine drawing keeps its own
      flag one slot down.
    """
    f = e['fields']
    entry_auto = _own_auto(f)
    stored = list(stored)
    forced = set()                                 # stored setups whose flag came from a slot
    if entry_auto:
        main_auto, alt_auto = True, alt_pos is not None
    else:
        main_auto = main_auto or (main_pos is not f and _own_auto(main_pos))
        if main_auto:
            others = [p for p in ([alt_pos] if alt_pos is not None else []) + stored
                      if p is not main_pos and not _own_auto(p)]
            hand = next((p for p in others if not p.get('dormant', (0, 0, None))[2]), None)
            if hand is None and others:
                # Only shelved hand-written setups are left. One cannot hold the main slot,
                # and the entry flag would expose it to the rewrite, so the row stays
                # hand-posted and the machine drawing loses its flag: a missing red dot is
                # recoverable, a deleted hand-written setup is not.
                main_auto = False
            elif hand is not None:
                demoted, main_pos, main_auto = main_pos, hand, False
                if hand is alt_pos:
                    alt_pos, alt_auto = demoted, True
                else:
                    stored = [demoted if p is hand else p for p in stored]
                    forced.add(id(demoted))
        alt_auto = alt_auto or _own_auto(alt_pos)
    main_pattern = f['pattern'][2] if 'pattern' in f else None
    rows = ["{"]
    for k in ('ticker', 'name'):
        if k in f:
            rows.append(f"    {k}: {text[f[k][0]:f[k][1]]},")
    if main_auto:
        rows.append("    auto: true,")
    for k in ('checkedOn', 'trend', 'rsi', 'price', 'priceDate'):
        if k in f:
            rows.append(f"    {k}: {text[f[k][0]:f[k][1]]},")
    rows += _setup_text(text, main_pos, '    ', inherit=main_pattern)
    # The key level and the history belong to the stock, not to whichever setup is on top,
    # so they survive a setup being replaced.
    if 'keyLevel' in f:
        rows.append(f"    keyLevel: {_reindent(text[f['keyLevel'][0]:f['keyLevel'][1]], '    ')},")
    if 'history' in f or history:
        if 'history' in f:
            arr = _reindent(text[f['history'][0]:f['history'][1]], '    ')
            if history:   # newest first, like the News feed
                cut = arr.index('[') + 1
                arr = arr[:cut] + '\n' + ',\n'.join(history) + ',' + arr[cut:]
            rows.append(f"    history: {arr},")
        else:
            rows.append("    history: [")
            rows.append(',\n'.join(history))
            rows.append("    ],")
    if alt_pos is not None:
        rows.append("    alt: {")
        if alt_auto:
            rows.append("      auto: true,")
        rows += _setup_text(text, alt_pos, '      ', inherit=main_pattern)
        rows.append("    },")
    if stored:
        rows.append("    more: [")
        for pos in stored:
            rows.append("      {")
            if entry_auto or _own_auto(pos) or id(pos) in forced:
                rows.append("        auto: true,")
            rows += _setup_text(text, pos, '        ', inherit=main_pattern)
            rows.append("      },")
        rows.append("    ],")
    rows.append("  }")
    return '\n'.join(rows)


def _describe(s, main):
    return f"{s.get('pattern') or main.get('pattern') or 'Setup'} ({s.get('timeframe') or main.get('timeframe') or 'daily'})"


TARGET_TOL = 0.005   # within this much of the target counts as reaching it
# Confirmation works the other way: the close has to CLEAR the level by this much before a
# break counts, so a close a few cents through does not start a call. Same 0.5%, opposite
# sign -- TARGET_TOL is generous (a near miss still counts), CONFIRM_TOL is strict.
CONFIRM_TOL = 0.005


def _confirmed(close, level, down):
    """Has `close` cleared the confirm level by CONFIRM_TOL, in the break's direction?"""
    return close < level * (1 - CONFIRM_TOL) if down else close > level * (1 + CONFIRM_TOL)


# A break that confirms almost on top of its own target is not a trade: by the time the
# call starts the move it predicts is already spent. LMT's daily ascending channel asked
# for a close above $608.00 for a $610.97 target -- half a percent of room. Measured from
# the confirmation level, not the signal, because that is the level you would act on.
MIN_ROOM = 0.10


def _narrowest(s):
    """(room, level, target) for the tightest of a setup's level/target pairs, or None.

    A two-way setup is measured on both sides and judged at its narrower one.
    """
    if s.get('direction') == 'both':
        pairs = [(s.get('breakUp'), s.get('goalUp')), (s.get('breakDown'), s.get('goalDown'))]
    else:
        level = s.get('confirm') if s.get('confirm') is not None else s.get('signal')
        pairs = [(level, s.get('target'))]
    rows = [(abs(g - lvl) / lvl, lvl, g) for lvl, g in pairs if lvl and g is not None and lvl > 0]
    return min(rows) if rows else None


def setup_room(s):
    """Distance from a setup's confirmation level to its target, as a fraction of that level.

    `None` when the setup carries no level pair to measure.
    """
    row = _narrowest(s)
    return row[0] if row else None


def _reached(direction, target, high=None, low=None):
    """Did this bar reach the target, give or take the tolerance?

    A miss by a rounding error is a hit: CRWV's weekly low stopped thirteen cents above a
    $53.37 target, which is not a setup that failed to get there. The margin is a fraction
    of the target rather than a fixed number of cents, because the watchlist runs from
    sub-dollar names to four-figure ones and a flat margin would be meaningless at one end
    and enormous at the other.
    """
    if direction == 'down':
        return low is not None and low <= target * (1 + TARGET_TOL)
    return high is not None and high >= target * (1 - TARGET_TOL)


def _target_hit(setup, bars, since, price):
    """First date on/after `since` where a confirmed setup's target was touched, else None."""
    direction, target = setup.get('direction'), setup.get('target')
    if direction not in ('up', 'down') or target is None:
        return None
    for d, high, low, _ in bars:
        if d < since:
            continue
        if _reached(direction, target, high, low):
            return d
    # No bars (fetch fallback / stored-price check) — fall back to the latest price alone.
    if not bars and price is not None:
        if _reached(direction, target, price, price):
            return 'today'
    return None


BREAK_DRIFT = 0.08    # live break levels this far from the stored pair are a different drawing


def _live_breaks(s, text, pos, sym, tf, now_et, date):
    """`s` with breakUp / breakDown read off its own lines at the latest completed candle.

    The stored pair is a cache of exactly this value — `pattern_detect` writes it as the two
    lines at the last bar and `pattern_lines.relevel_breaks` refreshes it — but that refresh
    runs *after* this pass, so the levels reaching the break test are always a run old. On a
    steep channel that is enough to turn an ordinary close into a break: TEAM's daily channel
    climbs $2.79 a bar and a $227.61 close was read as a break of a stale $226.80 while the
    line itself stood at $237.65. Reading the lines here removes the lag rather than shrinking
    it; the stored pair remains what the UI shows and the fallback for a setup without lines.

    Falls back to the stored pair whenever the lines cannot say better: no lines, no candles,
    anchors off the chart, or a live value more than `BREAK_DRIFT` from the stored one — that
    last being UMAC's case, where the lines and the levels are not the same drawing and a
    human has to reconcile them rather than the break test picking a side.
    """
    up, dn = s.get('breakUp'), s.get('breakDown')
    if s.get('direction') != 'both' or up is None or dn is None:
        return s
    lines = stored_lines(text, pos)
    bars = _load_chart_bars(sym, tf)
    if not lines or len(lines) < 2 or not bars or not bars.get('t'):
        return s
    t = list(bars['t'])
    # The candle files are rewritten after this pass, so a daily series is missing the bar
    # that just closed. A weekly or monthly series already carries the bar holding `date`.
    if tf == 'daily' and date > t[-1]:
        t.append(date)
    i = _completed_count(t, tf, now_et) - 1
    if i < 0:
        return s
    at = {d: n for n, d in enumerate(t)}
    vals = []
    for (d0, v0), (d1, v1) in lines:
        if d0 not in at or d1 not in at or at[d1] == at[d0]:
            return s
        vals.append(v1 + (v1 - v0) / (at[d1] - at[d0]) * (i - at[d1]))
    live_up, live_dn = max(vals), min(vals)
    if abs(live_up - up) > BREAK_DRIFT * abs(up) or abs(live_dn - dn) > BREAK_DRIFT * abs(dn):
        return s
    return {**s, 'breakUp': live_up, 'breakDown': live_dn}


def _live_signal(s, main, text, pos, sym, tf, now_et, date):
    """`s` with its signal level read off the broken line at the latest completed candle.

    The pending test uses `signal` both ways: a `forming` setup signals on a close past it, a
    `signal` setup is cancelled by a close back past it. The stored number is the line at the
    candle it was written for, and PATTERN_RULES.md says the cancel is a close back *inside*,
    which is the line where it stands now. On a falling upper line the stale level cancels a
    break early -- TSLA's weekly channel signalled at $389.80 on a line dropping ~$2.40 a
    week, so a $388.50 close next week would have cancelled it while still above the line --
    and on a rising lower line it cancels late. The detector made the same mistake, which is
    what kept QQQ's channel cycling between `forming` and `update`.

    Falls back to the stored level exactly as `_live_breaks` does: no lines, no candles,
    anchors off the chart, a pattern without a broken line, or a live value more than
    `BREAK_DRIFT` from the stored one.
    """
    sig, d = s.get('signal'), s.get('direction')
    if sig is None or d not in ('up', 'down') or s.get('stage') not in ('forming', 'signal'):
        return s
    pattern = s.get('pattern') or main.get('pattern') or ''
    if 'Channel' not in pattern and 'Wedge' not in pattern:
        return s
    lines = stored_lines(text, pos)
    bars = _load_chart_bars(sym, tf)
    if not lines or len(lines) < 2 or not bars or not bars.get('t'):
        return s
    t = list(bars['t'])
    if tf == 'daily' and date > t[-1]:
        t.append(date)
    i = _completed_count(t, tf, now_et) - 1
    if i < 0:
        return s
    at = {dt: n for n, dt in enumerate(t)}
    (d0, v0), (d1, v1) = lines[0 if d == 'up' else 1]       # [upper, lower]: the broken one
    if d0 not in at or d1 not in at or at[d1] == at[d0]:
        return s
    live = v1 + (v1 - v0) / (at[d1] - at[d0]) * (i - at[d1])
    if abs(live - sig) > BREAK_DRIFT * abs(sig):
        return s
    return {**s, 'signal': live}


def _live_invalidation(s, main, text, pos, sym, tf, now_et, date):
    """The setup's invalidation read off its own line at the latest completed candle.

    Exactly the `_live_breaks` problem one field over, and it bites harder. A sloped
    invalidation is a trendline read at the last completed candle, refreshed by
    `pattern_lines.relevel` — which `update_prices` calls at line 937, *after* this pass at
    line 919. So the level reaching the at-risk test is always a run old, and on a weekly
    setup that is a whole week of slope. ANET's weekly channel is the case: its stored
    $186.08 is the line at the week of Oct 19, the line stands at $188.52, and a $187.06
    price is above the first and below the second. The stale number marks a healthy retest
    `atRisk`; the live one does not.

    Auto-detected setups are NOT skipped, though `relevel` skips them. That exception exists
    because the detector puts a *pending* channel's invalidation on the broken boundary while
    the rule names the far side, so re-reading would fight it. For a CONFIRMED one the two
    agree to the letter — `pattern_detect` writes `(broke if 'conf' in sig else far).at(last)`
    and a wedge's far line either way — and this helper is only ever reached from the
    confirmed / retest / atRisk branch, so the disagreement cannot arise. Skipping them would
    have left the fault in place exactly where it bites hardest: NVDA and UBER carry
    stock-level `auto`, and both were in the false-at-risk list this fix removes. The same
    argument `relevel_breaks` makes for re-reading auto setups daily applies here.

    Returns None when the lines cannot say better — no lines, no candles, anchors off the
    chart, a stage whose boundary the rule cannot name, or a live value more than
    `BREAK_DRIFT` from the stored one, which means the lines and the level are not the same
    drawing and a human reconciles them, not this test.
    """
    inv = s.get('invalidation')
    if inv is None or s.get('stage') not in ('confirmed', 'retest', 'atRisk'):
        return None
    pattern = s.get('pattern') or main.get('pattern') or ''
    want = _invalidation_line(pattern, s.get('direction'), s.get('stage'))
    if want is None:
        return None
    lines = stored_lines(text, pos)
    bars = _load_chart_bars(sym, tf)
    if not lines or len(lines) < 2 or not bars or not bars.get('t'):
        return None
    t = list(bars['t'])
    if tf == 'daily' and date > t[-1]:
        t.append(date)
    i = _completed_count(t, tf, now_et) - 1
    if i < 0:
        return None
    at = {d: n for n, d in enumerate(t)}
    (d0, v0), (d1, v1) = lines[want]
    if d0 not in at or d1 not in at or at[d1] == at[d0]:
        return None
    live = v1 + (v1 - v0) / (at[d1] - at[d0]) * (i - at[d1])
    if abs(live - inv) > BREAK_DRIFT * abs(inv):
        return None
    return live


def _invalidation_line(pattern, direction, stage):
    """Which of [upper, lower] the invalidation sits on. Mirrors pattern_lines.invalidation_line,
    which cannot be imported here: pattern_lines imports this module."""
    dn = direction == 'down'
    if 'Channel' in pattern:
        return (1 if dn else 0) if stage in ('confirmed', 'retest', 'atRisk') else (0 if dn else 1)
    if 'Wedge' in pattern:
        return 0 if dn else 1
    return None


def _pending_break(s, price):
    """(reason, next_stage) if a forming/signal setup closed past one of its limits, else (None, None).

    A pending setup has a limit on each side, and which one the close crossed decides what
    happened -- they are not the same event:

      forward  (the signal level from `forming`, the confirm level from `signal`) is the
               setup *working*. Crossing the signal level is a signal; crossing confirm is
               a confirmation, because `confirm` is defined as the signal candle's low/high
               (PATTERN_RULES.md), so "a later close beyond confirm" and "beyond the signal
               candle's low" are the same test. `next_stage` names the stage it moved to.
      backward (invalidation, or the signal level cancelling its own signal) is the setup
               coming apart, and is the case that really does need a new one posted.
               `next_stage` is None.

    A `both`-direction setup that breaks also gets next_stage None: it carries breakUp /
    goalUp / breakDown / goalDown and no signal, confirm or target, so a directional setup
    has to be drawn by hand rather than synthesised here.
    """
    stage, d = s.get('stage'), s.get('direction')
    if stage not in ('forming', 'signal'):
        return None, None
    p = _fmt_price(price)
    if d == 'both':
        up, dn = s.get('breakUp'), s.get('breakDown')
        if up is not None and price > up:
            return f"closed ${p} above break-up ${_fmt_price(up)}", None
        if dn is not None and price < dn:
            return f"closed ${p} below break-down ${_fmt_price(dn)}", None
        return None, None
    if d not in ('up', 'down'):
        return None, None
    sig, conf, inv = s.get('signal'), s.get('confirm'), s.get('invalidation')
    if stage == 'forming':
        fwd_name, fwd = ('signal', sig) if sig is not None else ('confirm', conf)
        back_name, back = 'invalidation', inv
    else:
        fwd_name, fwd = 'confirm', conf
        back_name, back = ('signal', sig) if sig is not None else ('invalidation', inv)
    down = d == 'down'
    if fwd is not None:
        # Crossing `confirm` is a confirmation, so it needs the same margin the detector
        # uses; the other limits stay a plain close.
        crossed = _confirmed(price, fwd, down) if fwd_name == 'confirm' else \
            ((down and price < fwd) or (not down and price > fwd))
        if crossed:
            nxt = 'signal' if fwd_name == 'signal' else 'confirmed'
            return f"closed ${p} {'below' if down else 'above'} {fwd_name} ${_fmt_price(fwd)}", nxt
    if back is not None and ((down and price > back) or (not down and price < back)):
        extra = ", signal cancelled" if back_name == 'signal' else ""
        return f"closed ${p} back {'above' if down else 'below'} {back_name} ${_fmt_price(back)}{extra}", None
    return None, None


def _signal_candle_level(bars, iso, timeframe, direction):
    """`confirm` for a setup that has just signalled: the signal candle's high / low.

    A forming setup carries no `confirm`, and cannot: `confirm` *is* the signal candle's
    extreme (PATTERN_RULES.md), and until something breaks there is no such candle. So the
    close that promotes forming → signal is also the close that first makes the level
    knowable, and it has to be written then — a setup left at `signal` with no `confirm`
    has no level ahead of it and can never be confirmed, only cancelled. 92 of the 253
    pending directional setups were in exactly that shape.

    The candle is the setup's own, not the day's: a weekly setup signalling on Friday
    confirms against that week's high, so the daily bars of the period are folded together.
    `None` when the bars do not cover the period, and the caller then leaves `confirm`
    unset rather than guessing a level the whole call hangs on.
    """
    if direction not in ('up', 'down') or not bars:
        return None
    d = _date.fromisoformat(iso)
    if timeframe == 'weekly':
        first = d - timedelta(days=d.weekday())
    elif timeframe == 'monthly':
        first = d.replace(day=1)
    else:
        first = d
    lo_iso, hi_iso = first.isoformat(), iso
    window = [b for b in bars if lo_iso <= b[0] <= hi_iso and b[1] is not None and b[2] is not None]
    if not window:
        return None
    # The signal day's own bar has to be in the series, or the fold silently returns the
    # period's extreme SO FAR and writes it as the confirm. `update_watchlist` runs before
    # the candle files are rewritten, so on a Friday promotion the daily series can still
    # stop at Thursday -- and five setups promoted on 2026-10-30 took Thursday's extreme:
    # CAVA stored $59.82 (Oct 29's high) where the signal week's high is $60.33, CEG
    # $266.89 against $267.00, plus GOOGL, NET and PANW. The docstring already promises
    # None "when the bars do not cover the period"; it just never checked the near end.
    if max(b[0] for b in window) != hi_iso:
        return None
    return float(_fmt_price(max(b[1] for b in window) if direction == 'up'
                            else min(b[2] for b in window)))


def _market_holidays(year):
    """Weekdays of `year` the NYSE is shut all day (the regular calendar, not one-off closures)."""
    def nth(month, weekday, n):              # n-th given weekday of a month; n=-1 = the last
        if n > 0:
            d = _date(year, month, 1)
            return d + timedelta(days=(weekday - d.weekday()) % 7, weeks=n - 1)
        d = _date(year, month + 1, 1) - timedelta(days=1)
        return d - timedelta(days=(d.weekday() - weekday) % 7)

    def observed(month, day):                # Saturday -> Friday before, Sunday -> Monday after
        d = _date(year, month, day)
        return d + timedelta(days={5: -1, 6: 1}.get(d.weekday(), 0))

    # Easter Sunday (anonymous Gregorian algorithm); Good Friday is two days before it.
    a, b, c = year % 19, year // 100, year % 100
    h = (19 * a + b - b // 4 - (b - (b + 8) // 25 + 1) // 3 + 15) % 30
    l = (32 + 2 * (b % 4) + 2 * (c // 4) - h - c % 4) % 7
    m = (a + 11 * h + 22 * l) // 451
    month, day = divmod(h + l - 7 * m + 114, 31)
    days = {nth(1, 0, 3), nth(2, 0, 3), _date(year, month, day + 1) - timedelta(days=2),
            nth(5, 0, -1), observed(6, 19), observed(7, 4), nth(9, 0, 1), nth(11, 3, 4),
            observed(12, 25)}
    if _date(year, 1, 1).weekday() != 5:     # New Year's Day on a Saturday is not made up
        days.add(observed(1, 1))
    return days


def _is_trading_day(d):
    return d.weekday() < 5 and d not in _market_holidays(d.year)


def _period_closed(timeframe, iso):
    """True if a bar dated `iso` is a closing bar for this timeframe.

    The week closes with its last SESSION, which is Thursday when Friday is a holiday. This
    used to ask for a Friday, so in a week like Christmas 2026 no weekly setup was judged at
    all: the last price carried Thursday's date and Monday's belonged to the next week.
    """
    if timeframe not in ('weekly', 'monthly'):
        return True
    d = _date.fromisoformat(iso)
    nxt = d + timedelta(days=1)
    while not _is_trading_day(nxt):
        nxt += timedelta(days=1)
    if timeframe == 'weekly':
        return nxt.isocalendar()[:2] != d.isocalendar()[:2]
    return nxt.month != d.month


def _now_et():
    """Current New York wall-clock time (naive)."""
    try:
        from zoneinfo import ZoneInfo
        return datetime.now(ZoneInfo("America/New_York")).replace(tzinfo=None)
    except Exception:  # no tz database: US DST = 2nd Sunday of March → 1st Sunday of November
        utc = datetime.now(timezone.utc).replace(tzinfo=None)

        def sunday(month, n):
            d = datetime(utc.year, month, 1)
            return d + timedelta(days=(6 - d.weekday()) % 7, weeks=n - 1)
        dst = sunday(3, 2) + timedelta(hours=7) <= utc < sunday(11, 1) + timedelta(hours=6)
        return utc - timedelta(hours=4 if dst else 5)


def _session_over(iso, now_et):
    """True once the regular session (closes 16:00 ET) of the day `iso` has ended."""
    d, today = _date.fromisoformat(iso), now_et.date()
    return d < today or (d == today and (now_et.hour, now_et.minute) >= (16, 0))


def _stage_edits(text, pos, new_stage, on_date, extra=None):
    """Edits that set stage (+ stageDate when on_date is given) and set/insert extra fields after `stage`."""
    s0, s1, _ = pos['stage']
    line_start = text.rfind('\n', 0, s0) + 1
    indent = re.match(r'[ \t]*', text[line_start:]).group(0)
    inline = not text[line_start:s0].strip().startswith('stage')  # e.g. `{ ..., stage: "x", ... }`
    sep = ', ' if inline else ',\n' + indent
    edits = [(s0, s1, json.dumps(new_stage))]
    insert = []
    if on_date is None:
        pass
    elif 'stageDate' in pos:
        edits.append((pos['stageDate'][0], pos['stageDate'][1], json.dumps(on_date)))
    else:
        insert.append(f"stageDate: {json.dumps(on_date)}")
    for k, v in (extra or {}).items():
        if k in pos:
            edits.append((pos[k][0], pos[k][1], json.dumps(v)))
        else:
            insert.append(f"{k}: {json.dumps(v)}")
    if insert:
        edits.append((s1, s1, ''.join(sep + i for i in insert)))
    return edits


def update_watchlist(quotes, apply=False, path=None, news_path=None,
                     snapshot_path=None, today=None, now_et=None, post_news=None):
    """
    quotes: {sym: {'price', 'date', 'bars'}}; pass None to re-check against the stored prices.
    Returns a dict: price_changes [(sym, old, new)], target_hits, needs_update, review, news.
    """
    now_et = now_et or _now_et()
    today = today or now_et.date().isoformat()
    # Resolved here, not in the signature: a default bound at import time cannot be
    # redirected by setting WATCHLIST_FILE, which is how the pattern_lines entry points
    # already behave -- and a test that redirects one but not the other writes to the
    # real ledger.
    path = path or WATCHLIST_FILE
    news_path = news_path or NEWS_FILE
    snapshot_path = snapshot_path or SNAPSHOT_FILE
    with open(path) as fh:
        text = fh.read()
    entries = parse_watchlist(text)
    edits, price_changes, target_hits, needs_update, review = [], [], [], [], []
    stale_quotes = []               # fetch failed: re-checked against the stored price
    at_risk, back_inside = [], []   # confirmed breaks that closed past invalidation, and ones that came back
    retested = []                   # ...and ones that closed back ON the boundary they broke
    promoted = []                   # pending setups whose close carried them forward a stage
    bot_notes = {}  # "TICKER|label" → (date, news text) for changes this run made
    momentum = []   # (sym, rsi, 'with'/'against'/'neutral', direction) for the hot-momentum report

    for e in entries:
        f = e['fields']
        main = {k: v[2] for k, v in f.items()}
        sym = main.get('ticker')
        if quotes is None:
            q = {'price': main.get('price'), 'date': main.get('priceDate') or today,
                 'bars': _stored_daily(sym)}
        else:
            q = quotes.get(sym)
        # A failed fetch used to skip the stock outright, and that threw away every check
        # the candles already on disk can answer. APP is the case: it gapped through its
        # confirm and both of its upward targets in one bar on Nov 5, its quote failed on
        # the Nov 6 run, and two completed calls sat on `confirmed` because the whole entry
        # was skipped -- while 185 of 191 stocks updated normally, so nothing in the report
        # said a word about it. Six stocks were stranded a day behind that way.
        #
        # Falling back to the stored price is exactly what `--apply` (quotes=None) does for
        # every stock, and that path is documented as a legitimate re-check. The price is a
        # run old; the stage checks still run, against the same stored candles. A stale
        # price is a far smaller error than a call left open after it finished.
        if quotes is not None and (not q or q.get('price') is None) and main.get('price') is not None:
            q = {'price': main.get('price'), 'date': main.get('priceDate') or today,
                 'bars': _stored_daily(sym)}
            stale_quotes.append(sym)
        if not q or q.get('price') is None:
            continue
        price, date = q['price'], q['date']
        old_date = main.get('priceDate') or date
        new_price = _fmt_price(price)
        is_close = _session_over(date, now_et)  # False while the day's session is still trading

        if 'price' in f and _fmt_price(f['price'][2]) != new_price:
            price_changes.append((sym, _fmt_price(f['price'][2]), new_price))
            edits.append((f['price'][0], f['price'][1], new_price))
        if 'priceDate' in f and f['priceDate'][2] != date:
            edits.append((f['priceDate'][0], f['priceDate'][1], json.dumps(date)))

        daily = q.get('bars') or _stored_daily(sym)
        trend = _trend(daily)
        rsi = _rsi(daily)
        # Both are read-only reads off the candles; slot new ones in after priceDate
        # so the entry header stays readable.
        for key, val in (('trend', trend), ('rsi', None if rsi is None else round(rsi, 1))):
            if val is None:
                continue
            new = json.dumps(val)
            if key in f:
                if json.dumps(f[key][2]) != new:
                    edits.append((f[key][0], f[key][1], new))
            elif 'priceDate' in f:
                at = f['priceDate'][1]
                edits.append((at, at, f',\n    {key}: {new}'))
            if key == 'rsi' and rsi is not None:
                momentum.append((sym, rsi, _momentum(rsi, main.get('direction')), main.get('direction')))

        for label, s, pos in _setups(e):
            stage, direction = s.get('stage'), s.get('direction')
            key, what = f"{sym}|{label}", _describe(s, main)
            tf = s.get('timeframe') or main.get('timeframe') or 'daily'

            # A confirmed break that has come back to its invalidation. The setter below
            # handles this on a completed close on the setup's own timeframe; in between --
            # a weekly setup on a Wednesday -- nothing can act, so it is reported instead.
            # That is the whole of what is left of "mark it by hand": the gap between
            # closes, where a stage change would be reading an unfinished bar.
            #
            # Which line that is decides what the arrival MEANS, and the message used to
            # say "back on the broken boundary" for every pattern. That is only true of a
            # channel, whose confirmed invalidation sits on the boundary it broke -- price
            # returning there is the retest. A wedge invalidates on the FAR side at every
            # stage (invalidation_line), so price reaching it has given the whole break
            # back and is one close from `atRisk`. Calling that a retest flatters it.
            if (stage == 'confirmed' and direction in ('up', 'down') and s.get('invalidation')
                    and not (is_close and _period_closed(tf, date))):
                inv = _live_invalidation(s, main, text, pos, sym, tf, now_et, date) or s['invalidation']
                if inv and abs(price - inv) <= RETEST_BAND * inv:
                    pat = s.get('pattern') or main.get('pattern') or ''
                    if 'Wedge' in pat:
                        review.append(f"{sym} ({_describe(s, main)}): the break is given back to the far "
                                      f"boundary ${_fmt_price(inv)} at ${_fmt_price(price)} — not a retest; "
                                      f"a close past it marks it `atRisk`")
                    else:
                        review.append(f"{sym} ({_describe(s, main)}): back on the broken boundary "
                                      f"${_fmt_price(inv)} at ${_fmt_price(price)} — mark it `retest` if it is holding")
            # A retest is a confirmed break, so it keeps running the target check.
            if stage in ('confirmed', 'retest', 'atRisk') and direction in ('up', 'down'):
                since = max(old_date, s.get('stageDate') or old_date)
                hit = _target_hit(s, q['bars'], since, price)
                if hit:
                    hit_date = date if hit == 'today' else hit
                    target_hits.append((sym, label, s['target'], hit_date))
                    edits += _stage_edits(text, pos, 'target', hit_date)
                    bot_notes[key] = (hit_date, f"Hit target ${_fmt_price(s['target'])}.")
                    continue
                inv = s.get('invalidation')
                # Against the LINE, not the cache. The stored level is refreshed by
                # pattern_lines.relevel, which runs after this pass, so on a weekly setup it
                # can be a week of slope behind the price it is compared with. See
                # _live_invalidation; it falls back to the stored number whenever the lines
                # cannot say better, so the only behaviour that changes is the lag.
                live_inv = _live_invalidation(s, main, text, pos, sym, tf, now_et, date)
                if live_inv is not None:
                    inv = live_inv
                # The first leg of the failure test: a completed close on the setup's own
                # timeframe, back past invalidation. Only the follow-through close is left,
                # so the setup is flagged `atRisk` rather than left reading "confirmed".
                # Unlike `retest` this is safe to set here -- it turns on a completed close,
                # not on price brushing a line, so it cannot flip back and forth intraday.
                # Marking it failed stays a human call: see prune_finished / _finished.
                if is_close and inv is not None and _period_closed(tf, date):
                    past = (direction == 'down' and price > inv) or (direction == 'up' and price < inv)
                    if past and stage != 'atRisk':
                        # Same bookkeeping as `update`: stageDate keeps the date the break was
                        # confirmed, so the rail still reads right and a return inside restores
                        # the stage cleanly. The at-risk date goes in updateDate.
                        edits += _stage_edits(text, pos, 'atRisk', None, {
                            'prevStage': stage, 'updateDate': date,
                            'updateNote': f"Closed back past invalidation ${_fmt_price(inv)} ({_short_date(date)})."})
                        at_risk.append((sym, label, inv, new_price))
                        bot_notes[key] = (date, f"Closed ${new_price} back past invalidation "
                                                f"${_fmt_price(inv)}; needs a follow-through close to fail.")
                        continue
                    if not past and stage == 'atRisk':
                        back = s.get('prevStage') or 'confirmed'
                        edits += _stage_edits(text, pos, back, None)   # stageDate was never moved
                        back_inside.append((sym, label, inv, new_price, back, 'back inside'))
                        bot_notes[key] = (date, f"Closed ${new_price} back inside ${_fmt_price(inv)}; "
                                                f"the break is intact again.")
                        continue
                    # `retest` is set by hand off the review line above, and nothing used to
                    # clear it: a setup marked while price sat on the boundary kept reading
                    # "Retest in progress" for good once price walked away. A retest is price
                    # AT the line, so it ends when price is no longer there -- the same band
                    # the review line uses to call one. Gated on a completed close on the
                    # setup's own timeframe, like `atRisk` above, so it cannot flip intraday.
                    #
                    # CHANNELS ONLY, mirroring the setter below. The setter requires
                    # `'Channel' in pat` because a channel's confirmed invalidation sits on
                    # the boundary it broke, so "price at the invalidation" IS "price at the
                    # retested line". A wedge invalidates on the FAR side, so that test
                    # measures against a level the retest has nothing to do with -- and
                    # since the setter will not mark a wedge, clearing one could only ever
                    # undo a hand edit, with no way back. ACHR is the case: the source tool
                    # reports its daily rising wedge retesting the wedge line at $4.45 and
                    # holding, while its invalidation sits at $4.56, so this cleared a true
                    # retest on the first run after it was posted.
                    if (not past and stage == 'retest'
                            and 'Channel' in (s.get('pattern') or main.get('pattern') or '')
                            and abs(price - inv) > RETEST_BAND * inv):
                        back = s.get('prevStage') or 'confirmed'
                        edits += _stage_edits(text, pos, back, None)   # stageDate was never moved
                        back_inside.append((sym, label, inv, new_price, back, 'away from'))
                        bot_notes[key] = (date, f"Closed ${new_price}, away from ${_fmt_price(inv)}; "
                                                f"the retest is over and the break stands.")
                        continue
                    # Price reaching a boundary that came to IT is not the event a retest
                    # names. A sloped invalidation travels: BKNG's broken upper boundary
                    # falls $1.62 a week against a band $2.28 wide, so it gives back 71% of
                    # the band every week, tracks price down, and the test above can never
                    # fire. Dormancy cannot retire it either -- that wants 120 days or 25%
                    # undone, and this was 93 days and 19.2%. Undone-ness is what separates
                    # the two cases, and it separates them cleanly: of the 17 live retests,
                    # 15 sat under 2.5% undone with a median age of 9 days (price came back
                    # to the line) and 2 were 14.7% and 19.2% undone at 86 and 93 days (the
                    # line came down to price). The gap runs from 9.8% to 14.7%, so any
                    # threshold in 10-12% cuts the same two -- the gap does the work, not
                    # the number -- and STRANDED_UNDONE is reused rather than fitted,
                    # because "the break has come apart" is the same claim it already makes.
                    #
                    # It goes back to prevStage, not to a stage of its own: what it is IS a
                    # confirmed break that is badly undone, which SLOT_UNDONE already
                    # discounts and the UI's "Break undone %" chip already shows. The fault
                    # was only ever the label reading "Retest in progress".
                    # The setter, and the reason it can exist now. The review line used to say
                    # "never set here -- an automatic flag would flip back and forth as price
                    # brushes the line, and post News each time", and that was right about a
                    # test run on live price. This one is inside `is_close and
                    # _period_closed(tf, date)`, the same gate the clear uses, so it reads a
                    # completed close on the setup's OWN timeframe: a weekly channel is judged
                    # on Fridays and cannot flap midweek. What is left to a human is the gap
                    # between closes, which the review line still covers.
                    #
                    # Every condition is one of the three the hand pass applied on Oct 26:
                    #   * a CHANNEL -- its confirmed invalidation sits on the boundary it
                    #     broke, so price arriving there is the retest. A wedge invalidates on
                    #     the far side, where arriving means the break is given back;
                    #   * price still on the right side of the line (`not past`), since past it
                    #     is `atRisk`, which the branch above has already taken;
                    #   * the break not undone past STRANDED_UNDONE, or the clear below would
                    #     remove it on the same run -- price reaching a boundary that came to
                    #     IT is not the event the word names.
                    # Without the third, set and clear would fight over BKNG every Friday.
                    if not past and stage == 'confirmed' and s.get('confirm') and direction in ('up', 'down'):
                        pat = s.get('pattern') or main.get('pattern') or ''
                        conf = s['confirm']
                        undone = (price - conf) / conf * (1 if direction == 'down' else -1)
                        if ('Channel' in pat and abs(price - inv) <= RETEST_BAND * inv
                                and undone <= STRANDED_UNDONE):
                            edits += _stage_edits(text, pos, 'retest', None, {
                                'prevStage': stage, 'updateDate': date,
                                'updateNote': f"Price back on the boundary it broke: ${new_price} against "
                                              f"${_fmt_price(inv)} at the last completed {tf} candle. Only a "
                                              f"completed {tf} close past it ends the break."})
                            retested.append((sym, label, inv, new_price))
                            bot_notes[key] = (date, f"Closed ${new_price} back on the boundary it broke "
                                                    f"at ${_fmt_price(inv)}; the break is being retested.")
                            continue

                    if not past and stage == 'retest' and s.get('confirm') and direction in ('up', 'down'):
                        conf = s['confirm']
                        undone = (price - conf) / conf * (1 if direction == 'down' else -1)
                        if undone > STRANDED_UNDONE:
                            back = s.get('prevStage') or 'confirmed'
                            edits += _stage_edits(text, pos, back, None)
                            back_inside.append((sym, label, inv, new_price, back,
                                                f"-- {undone * 100:.0f}% back past confirm ${_fmt_price(conf)}, so the boundary fell to meet it at"))
                            bot_notes[key] = (date, f"The break is {undone * 100:.0f}% undone; price at "
                                                    f"${_fmt_price(inv)} is the boundary falling to meet it, "
                                                    f"not a retest.")
                            continue
                    if past:
                        review.append(f"{sym} ({label}): still past invalidation ${_fmt_price(inv)} at ${new_price} — a follow-through close marks it failed")

            live = _live_signal(_live_breaks(s, text, pos, sym, tf, now_et, date),
                                main, text, pos, sym, tf, now_et, date)
            reason, next_stage = _pending_break(live, price)
            if reason and not is_close:
                review.append(f"{sym} ({label}): trading at ${new_price} past a limit — market still open; only the close counts, re-check after 16:00 ET")
                continue
            # A pending setup whose target has already been touched is finished, whatever
            # its timeframe. Waiting for a weekly or monthly close to say so would leave a
            # call that has fully played out sitting on "forming" for weeks -- and the move
            # ran through signal, confirm and target, so there is nothing left to judge.
            # Targets count by touch on any daily bar, exactly as they do once confirmed.
            if reason and next_stage:
                done = _target_hit(s, q.get('bars') or daily, max(old_date, s.get('stageDate') or old_date), price)
                if done:
                    hit_date = date if done == 'today' else done
                    target_hits.append((sym, label, s['target'], hit_date))
                    edits += _stage_edits(text, pos, 'target', hit_date)
                    bot_notes[key] = (hit_date, f"Hit target ${_fmt_price(s['target'])}.")
                    continue
            if reason and not _period_closed(tf, date):
                review.append(f"{sym} ({label}): {reason} — not a {tf} close yet; check at the {tf} close")
                continue
            # Confirmation needs a *later* close than the one that signalled, so a setup
            # whose stageDate is this very bar waits for the next one.
            if reason and next_stage and s.get('stageDate') == date:
                review.append(f"{sym} ({label}): {reason} — same bar as the {stage}; confirmation needs a later close")
                continue
            if reason and next_stage:
                # The setup moved forward, it did not come apart: crossing the signal level
                # is a signal and crossing confirm is a confirmation. Safe to set here for
                # the same reason `atRisk` is -- it turns on a completed close on the setup's
                # own timeframe, not on price brushing a line, so it cannot flip intraday.
                # A setup promoted to `signal` out of `forming` has no `confirm` yet, and
                # the bar that signalled is the one that sets it. Without this the setup
                # arrives at `signal` with nothing ahead of it and can never confirm.
                extra = None
                if next_stage == 'signal' and s.get('confirm') is None:
                    lvl = _signal_candle_level(q.get('bars') or daily, date, tf, direction)
                    if lvl is not None:
                        extra = {'confirm': lvl}
                    else:
                        review.append(f"{sym} ({label}): {reason}, but the candles do not reach "
                                      f"{date} — set `confirm` by hand (the signal candle's "
                                      f"{'high' if direction == 'up' else 'low'}) or it cannot confirm")
                promoted.append((sym, label, stage, next_stage, reason))
                edits += _stage_edits(text, pos, next_stage, date, extra)
                bot_notes[key] = (date, f"{reason[0].upper()}{reason[1:]}.")
                continue
            if reason:
                reason = reason[0].upper() + reason[1:]
                needs_update.append((sym, label, stage, reason))
                # stageDate keeps the date of the stage it was in; the flag date goes in updateDate.
                edits += _stage_edits(text, pos, 'update', None, {'prevStage': stage, 'updateDate': date,
                                                                   'updateNote': f"{reason} ({_short_date(date)})."})
                bot_notes[key] = (date, f"{reason}.")

    new_text = text
    for start, end, new in sorted(edits, key=lambda x: (x[0], x[1]), reverse=True):
        new_text = new_text[:start] + new + new_text[end:]

    news = sync_news(text, new_text, bot_notes, today, apply=apply, news_path=news_path,
                     snapshot_path=snapshot_path, paused=post_news is False or NEWS_PAUSED)

    if apply and new_text != text:
        with open(path, 'w') as fh:
            fh.write(new_text)

    return {'momentum': momentum, 'thin': thin_setups(new_text), 'stranded': stranded_setups(new_text),
            'failing': failing_setups(new_text), 'reward': reward_rank(new_text),
            'geometry': geometry_faults(new_text), 'dead_stops': dead_stops(new_text),
            'stretched': stretched_setups(new_text), 'staleBars': stale_bars(new_text),
            'dormant': dormant_candidates(new_text), 'wake': wake_candidates(new_text),
            'price_changes': price_changes, 'target_hits': target_hits, 'needs_update': needs_update,
            'at_risk': at_risk, 'back_inside': back_inside, 'retested': retested, 'promoted': promoted,
            'review': review, 'news': news, 'stale_quotes': stale_quotes}


# ── News feed ──

def _display_date(iso):
    try:
        return datetime.strptime(iso, "%Y-%m-%d").strftime("%b %-d %Y")
    except ValueError:
        return iso


def _short_date(iso):
    try:
        return datetime.strptime(iso, "%Y-%m-%d").strftime("%b %-d")
    except ValueError:
        return iso


def status_map(text):
    """{"TICKER|label": {ticker, label, stage, setup}} for every setup in the watchlist."""
    out = {}
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        for label, s, _ in _setups(e):
            out[f"{main.get('ticker')}|{label}"] = {
                'ticker': main.get('ticker'), 'label': label,
                'stage': s.get('stage'), 'setup': _describe(s, main),
            }
    return out


def sync_news(old_text, new_text, bot_notes, today, apply=False, news_path=None, snapshot_path=None,
              paused=None):
    """Post one News item per status change since the last snapshot. Returns the items.

    `paused` defaults to the NEWS_PAUSED switch rather than to False, so the pause is
    global: pattern_detect calls this too, and a caller that forgets the argument used
    to post anyway while the feed was supposed to be quiet.
    """
    if paused is None:
        paused = NEWS_PAUSED
    news_path = news_path or NEWS_FILE
    snapshot_path = snapshot_path or SNAPSHOT_FILE
    if os.path.exists(snapshot_path):
        with open(snapshot_path) as fh:
            before = json.load(fh)
    else:  # first run: baseline on the file as it was, so only this run's changes post
        before = status_map(old_text)
    after = status_map(new_text)

    items = []
    for key in sorted(set(before) | set(after), key=lambda k: (k.split('|')[0], k)):
        label = key.split('|', 1)[1]
        if label != 'main' and not label.endswith(' alt'):
            continue                      # stored (hidden) setups don't post News
        old, new = before.get(key), after.get(key)
        if old and new and old['stage'] == new['stage'] and old['setup'] == new['setup']:
            continue
        ref = new or old
        t, label = ref['ticker'], ref['label']
        when, text, *custom = bot_notes.get(key, (today, None))
        if new is None:
            title, stage = (custom[0] if custom else f"{t} · setup removed"), 'removed'
            text = text or "No longer tracked."
        elif old is None or old['setup'] != new['setup']:
            stage = new['stage']
            title = custom[0] if custom else f"{t} · new setup"
            text = text or f"{new['setup']}, {STAGE_LABEL.get(stage, stage).lower()}."
        else:
            stage = new['stage']
            title = custom[0] if custom else f"{t} · {STAGE_LABEL.get(stage, stage).lower()}"
            text = text or f"Previously {STAGE_LABEL.get(old['stage'], old['stage']).lower()}."
        if label != 'main':
            title += f" ({label.replace(' alt', '')} setup)"
        items.append({
            'id': f"{when}-{t}-{label.replace(' ', '-')}-{stage}",
            'date': _display_date(when), 'tickers': [t], 'title': title, 'text': text,
        })

    items.sort(key=lambda it: it['tickers'][0])
    items.sort(key=lambda it: it['id'][:10], reverse=True)  # newest first; id starts with the ISO date
    if apply:
        if items and not paused:
            _prepend_news(items, news_path)
        # The snapshot is written either way: it is what the next run diffs against, so
        # leaving it stale would make every paused change post at once on resuming.
        with open(snapshot_path, 'w') as fh:
            json.dump(after, fh, indent=1, sort_keys=True)
            fh.write('\n')
    return items


def _prepend_news(items, news_path):
    with open(news_path) as fh:
        text = fh.read()
    marker = re.search(r'NEWS_ITEMS\s*:\s*NewsItem\[\]\s*=\s*\[\n?', text)
    if not marker:
        raise ValueError(f"NEWS_ITEMS array not found in {news_path}")
    existing = set(re.findall(r'id:\s*"([^"]+)"', text))
    block = ''
    for it in items:
        if it['id'] in existing:
            continue
        block += ("  {\n"
                  f"    id: {json.dumps(it['id'])},\n"
                  f"    date: {json.dumps(it['date'])},\n"
                  f"    tickers: {json.dumps(it['tickers'])},\n"
                  f"    title: {json.dumps(it['title'], ensure_ascii=False)},\n"
                  f"    text: {json.dumps(it['text'], ensure_ascii=False)},\n"
                  "  },\n")
    if block:
        text = text[:marker.end()] + block + text[marker.end():]
        with open(news_path, 'w') as fh:
            fh.write(text)


# ── Pruning finished setups ──

def _load_chart_bars(ticker, timeframe):
    path = os.path.join(BARS_DIR, f"{ticker}_{timeframe}.json")
    if not os.path.exists(path):
        return None
    with open(path) as fh:
        return json.load(fh)


def _completed_count(t, timeframe, now_et):
    """Number of candles whose period has closed (drops a live day / week / month)."""
    last = _date.fromisoformat(t[-1])
    today = now_et.date()
    if timeframe in ('weekly', 'monthly'):
        # A period closes with its last session (Friday's, or Thursday's before a Friday
        # holiday), so on the days after it is already over — waiting for 16:00 on a day
        # with no session left the just-closed week looking live all weekend. On the last
        # session's own day it is still live until the close.
        closed = _period_closed(timeframe, today.isoformat()) and (
            not _is_trading_day(today) or _session_over(today.isoformat(), now_et))
        same = (last.isocalendar()[:2] == today.isocalendar()[:2] if timeframe == 'weekly'
                else (last.year, last.month) == (today.year, today.month))
        live = same and not closed
    else:
        live = not _session_over(t[-1], now_et)
    return len(t) - 1 if live else len(t)


def _finished(s, main, now_et, lines=None):
    """(date, news text, news title, kind) if a setup is done, kind 'target' or 'failed'; else None.

    `lines` comes from stored_lines(): the parser hands back a span, not a value, so the
    channel rule below cannot read them off the setup itself.
    """
    t_ = main.get('ticker')
    stage = s.get('stage')
    if stage == 'target':
        hit = s.get('stageDate') or now_et.date().isoformat()
        return now_et.date().isoformat(), f"Target reached {_short_date(hit)}.", f"{t_} · setup closed", 'target'
    if stage == 'failed':
        return now_et.date().isoformat(), "Pattern failed.", f"{t_} · setup closed", 'failed'
    if stage not in ('confirmed', 'retest', 'atRisk') or s.get('direction') not in ('up', 'down'):
        return None
    tf = s.get('timeframe') or main.get('timeframe') or 'daily'
    bars = _load_chart_bars(t_, tf)
    if not bars or not s.get('stageDate'):
        return None
    t, h, l, c = bars['t'], bars['h'], bars['l'], bars['c']
    dn, tgt, inv = s['direction'] == 'down', s.get('target'), s.get('invalidation')
    start = next((i for i, x in enumerate(t) if x >= s['stageDate']), len(t))
    for i in range(start, len(t)):  # touches count as they happen (regular-session highs/lows)
        if tgt is not None and _reached(s['direction'], tgt, h[i], l[i]):
            return t[i], f"Hit target ${_fmt_price(tgt)}.", f"{t_} · target reached", 'target'
    n = _completed_count(t, tf, now_et)
    pattern = s.get('pattern') or main.get('pattern') or ''
    if 'Channel' in pattern and lines and len(lines) >= 2:
        # Channels fail on one completed close back inside the broken line (its value that day):
        # the boundary the break came through, which is also where the invalidation sits.
        broken = lines[1] if dn else lines[0]   # lines = [upper, lower]
        for i in range(start + 1, n):
            if (c[i] > line_value(broken, t, i)) if dn else (c[i] < line_value(broken, t, i)):
                return (t[i], f"Closed ${_fmt_price(c[i])} back inside the channel.", f"{t_} · pattern failed", 'failed')
        return None
    for i in range(start, n - 1):  # a close past invalidation, then a follow-through close
        if inv is not None and (c[i] > inv if dn else c[i] < inv) and (c[i + 1] > h[i] if dn else c[i + 1] < l[i]):
            return (t[i + 1], f"Closed ${_fmt_price(c[i])} past invalidation ${_fmt_price(inv)}, then followed through.",
                    f"{t_} · pattern failed", 'failed')
    return None


NO_PATTERN = 'No clear pattern'


def placeholder_entry(ticker, name, price, price_date, note, history=()):
    """Body of a pending "No clear pattern" entry (without the surrounding braces' indentation)."""
    tail = ""
    if history:
        tail = ",\n    history: [\n" + ",\n".join(history) + "\n    ]"
    return ("{\n"
            f"    ticker: {json.dumps(ticker)},\n"
            f"    name: {json.dumps(name)},\n"
            "    auto: true,\n"
            f"    pattern: {json.dumps(NO_PATTERN)},\n"
            '    timeframe: "daily",\n'
            '    direction: "both",\n'
            '    stage: "forming",\n'
            f"    price: {_fmt_price(price) if price is not None else 0},\n"
            f"    priceDate: {json.dumps(price_date or _date.today().isoformat())},\n"
            f"    note: {json.dumps(note)}" + tail + "\n"
            "  }")


def prune_finished(apply=False, now_et=None, path=None, news_path=None, snapshot_path=None):
    """Remove setups that are done (target reached or failed) and post one News item each.

    "Needs updating" setups are kept: they are the to-do list for posting a replacement.
    If a stock's main setup is done but its second setup is still live, both are kept
    and the case is reported (promotion is left to a human).
    """
    now_et = now_et or _now_et()
    path = path or WATCHLIST_FILE
    news_path = news_path or NEWS_FILE
    snapshot_path = snapshot_path or SNAPSHOT_FILE
    with open(path) as fh:
        text = fh.read()
    cuts, notes, report = [], {}, []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        t_ = main['ticker']
        posted = not main.get('auto')
        setups = _setups(e)
        done, stored_live, edits = {}, [], []
        stored_gone = []
        for label, sv, pos in setups:
            r = _finished(sv, main, now_et, stored_lines(text, pos))
            if '_span' in pos:                    # stored (hidden): finished ones drop
                # `update` is kept here too, matching the docstring and the shown setups. It
                # used to be dropped as "cancelled", which deleted the flag the run before had
                # just written — LITE's weekly falling wedge and TEAM's either-direction channel
                # were both flagged on Oct 23 and gone on Oct 25, before anyone could read them.
                # "Needs updating" asks a human for a replacement, so the run that asks cannot
                # also be the one that forgets.
                if not r:
                    stored_live.append(pos)
                elif r[3] == 'failed':
                    # A failure is a LABEL, and `retire_failed` is the only thing that writes
                    # one. Dropping a stored failure here deleted it before that ever ran, so
                    # it left the ledger with no row in data/failedCalls.json at all -- 8 of
                    # them over the last 40 commits (MU, MLM, GD, TWLO, KKR, XOP, THM and
                    # AMKR's weekly falling wedge), against a file holding 39.
                    #
                    # That is the exact hole this file keeps describing from the other side:
                    # "why the loser half is missing" records 1 failure against 30 targets and
                    # blames a stop nothing can reach, which is true and was not the whole of
                    # it. A shown failure survives because the branch below marks it in place
                    # and leaves it; a stored one was simply cut. The slot it happened to sit
                    # in decided whether the evidence was kept.
                    #
                    # So keep it on the row and mark it, exactly as a shown one is marked, and
                    # let the single owner of "a failure leaves the ledger" record it. That
                    # owner runs later in this same job and re-reads the file, so nothing waits
                    # for tomorrow.
                    stored_live.append(pos)
                    if sv.get('stage') != 'failed':
                        edits += _stage_edits(text, pos, 'failed', r[0])
                        notes[f"{t_}|{label}"] = (r[0], r[1], f"{t_} · pattern failed")
                        report.append(f"{t_} ({label}): pattern failed — {r[1]}")
                else:
                    # ...but not quietly. A stored setup is dropped by being left out of
                    # `stored_live` when the entry is rebuilt, which is invisible to the
                    # caller: a run that removed five of them still printed "Nothing to
                    # prune." Held until the cut is actually made, because the `edits`
                    # path below returns without rebuilding and leaves the clean-up to the
                    # next run — reporting here would name setups that are still there.
                    stored_gone.append((label, sv, r))
                continue
            if not r:
                continue
            if posted and not sv.get('auto') and r[3] == 'failed':
                # A setup you posted that failed stays on screen as failed; you post the next one.
                if sv.get('stage') != 'failed':
                    edits += _stage_edits(text, pos, 'failed', r[0])
                    notes[f"{t_}|{label}"] = (r[0], r[1], f"{t_} · pattern failed")
                    report.append(f"{t_} ({label}): pattern failed — {r[1]}")
                continue
            done[label] = r
        dropped = len(stored_live) < sum(1 for _, _, p in setups if '_span' in p)
        if edits or (not done and not dropped):
            # (a failed posted setup is marked in place; any stored clean-up waits for the next run)
            cuts += [(a, b, v) for a, b, v in edits]
            continue
        alt_label = next((lb for lb, _, _ in setups if lb.endswith(' alt')), None)
        fields = e['fields']
        alt_pos = e['alt']
        main_pos, main_auto = fields, bool(main.get('auto'))
        alt_auto = bool(alt_pos and alt_pos.get('auto', (0, 0, None))[2])
        def take(tf):
            """Best stored setup on a timeframe (stored setups are kept best-first)."""
            for p in stored_live:
                if (p['timeframe'][2] if 'timeframe' in p else main.get('timeframe')) == tf:
                    stored_live.remove(p)
                    return p
            return None
        if 'main' in done:
            # Target hit (or an auto setup finished): the best stored setup on the same timeframe
            # takes its place, marked auto (red dot) until you validate it.
            tf = main.get('timeframe') or 'daily'
            nxt = take(tf) or (stored_live.pop(0) if stored_live else None)
            if nxt is None and alt_pos is not None and alt_label not in done:
                nxt, alt_pos, main_auto = alt_pos, None, alt_auto
            elif nxt is not None:
                main_auto = True
            main_pos = nxt
        if alt_label in done:
            tf = alt_pos['timeframe'][2] if 'timeframe' in alt_pos else 'daily'
            alt_pos = take(tf)
            alt_auto = alt_pos is not None
        # A finished call leaves the page. It used to be kept as a `history` row so a target
        # you called and hit still showed under Finished, but the ledger is for readings to
        # act on and a completed one is a record. What it is still needed for is training:
        # pattern_reproduce.py scores the detector against calls that paid, so the ones that
        # reached their target are written to data/completedCalls.json on the way out.
        keep = []
        if posted:
            for label, r in done.items():
                sv = next((v for lb, v, pos in setups if lb == label and '_span' not in pos), None)
                if sv is None or sv.get('auto') or r[3] != 'target':
                    continue
                # A setup already marked `target` by hand carries the real date on its own
                # stageDate; r[0] is only when the run noticed. The harness replays the
                # chart up to the completion day, so taking the later date hands it bars
                # from after the call was over.
                when = sv.get('stageDate') if sv.get('stage') == 'target' else r[0]
                # `apply` has to reach this. completedCalls.json is the label set
                # pattern_reproduce trains on, and every tuning table in CLAUDE.md rests
                # on it, so a dry run that appends to it changes what the detector is
                # scored against -- `--prune` without `--apply` is documented as a dry run
                # and was writing a label while removing nothing.
                if apply:
                    record_completed(t_, sv, when or r[0])
        a, b = e['span']
        if main_pos is None:
            reason = done['main'][1].rstrip('.')
            cuts.append((a, b + 1, placeholder_entry(t_, main.get('name', t_), main.get('price'), main.get('priceDate'),
                                                    f"Previous setup closed ({reason[0].lower() + reason[1:]}). Scanning for a new one.",
                                                    keep)))
        else:
            cuts.append((a, b + 1, rebuild_entry(text, e, main_pos, alt_pos, stored_live, main_auto, alt_auto, keep)))
        for label, r in done.items():
            notes[f"{t_}|{label}"] = r[:3]
            report.append(f"{t_} ({label}): {r[2].split(' · ')[1]} — {r[1]}")
        for label, sv, r in stored_gone:
            report.append(f"{t_} ({label}, stored): {r[2].split(' · ')[1]} — {r[1]}")
            # The same gap the stored FAILURE branch had, one stage over. A stored setup
            # never enters `done`, so the recording loop above -- which only ever walked
            # `done` -- could not see it, and a stored call that reached its target was cut
            # with no label written. Which slot a setup happened to sit in decided whether
            # the evidence was kept, exactly as it did for failures, and a stored target is
            # the MORE common shape: `dedupe_setups` and `reslot` move setups between the
            # slots and `more` on their own, so where a call is sitting when it completes
            # is not a property of the call. Same two gates as the slot path: an entry the
            # detector drew is not a label (scoring the detector against its own drawings
            # is circular, which is what `posted` is for), and nor is a setup carrying its
            # own `auto`.
            if apply and posted and not sv.get('auto') and r[3] == 'target':
                record_completed(t_, sv, sv.get('stageDate') if sv.get('stage') == 'target' else r[0])
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    news = sync_news(text, new_text, notes, now_et.date().isoformat(), apply=apply,
                     news_path=news_path, snapshot_path=snapshot_path, paused=NEWS_PAUSED)
    if apply and new_text != text:
        with open(path, 'w') as fh:
            fh.write(new_text)
    return report, news


# ── Report ──

# Three hand-posted channels found in one week -- CRDO's, STRL's and ENVA's -- projected
# targets of 96%, 67% and 60% down because each was drawn from an origin where its lower
# boundary extrapolated to near nothing. The detector refuses these: MAX_HEIGHT caps a
# pattern at a fraction of the close where it starts. Nothing applied that check to a setup
# posted by hand, so this reports them rather than changing them.
GEOMETRY_CAP = {'daily': 0.6, 'weekly': 0.7, 'monthly': 0.8}


def geometry_faults(text):
    """Hand-posted setups our own detector would refuse to draw, by height.

    Rows are (ticker, label, pattern, timeframe, height, price_at_start, ratio, target).
    """
    import pattern_lines as _pl
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        for label, sv, pos in _setups(e):
            if bool(main.get('auto')) or bool(sv.get('auto')) or 'lines' not in pos:
                continue                                  # the detector polices its own
            lines = _pl.stored_lines(text, pos)
            if not lines or len(lines) < 2:
                continue
            tf = sv.get('timeframe') or main.get('timeframe')
            cap = GEOMETRY_CAP.get(tf)
            b = _pl.load_bars(main['ticker'], tf) if cap else None
            if not b:
                continue
            try:
                i0 = b['t'].index(lines[0][0][0])
            except ValueError:
                continue
            height = abs(lines[0][0][1] - lines[1][0][1])
            start = b['c'][i0]
            if not start or height <= cap * start:
                continue
            out.append((main['ticker'], label, sv.get('pattern') or main.get('pattern'),
                        tf, height, start, height / start, sv.get('target')))
    return out


# A confirmed break whose price has gone back past the level that confirmed it, far
# enough that the setup is no longer the read it was -- and whose invalidation is too
# distant to ever retire it. The failure rule needs a close past invalidation, so when
# that level is half the share price away the setup stays `confirmed` on a target nobody
# is still trading towards. LITE carried two of these: a daily channel confirmed down in
# August that then rallied 32% above its confirm, kept alive by an invalidation 57% above
# the highest price the stock had ever traded.
# ── Capping how many setups a stock shows ──
#
# Ten readings on one stock is not ten pieces of information, it is one chart described ten
# ways. SETUP_CAP keeps a stock to six, and finished rows go first — a call that completed
# is a record, not a thing to act on.
#
# A completed call IS the training data, though: `pattern_reproduce.py` scores the detector
# against every `history` row with stage "target", and CVX alone carried 3 of the 27 labels
# on record. So those are EXPORTED to data/completedCalls.json before being cut, and the
# harness reads both places. Deleting them outright would have quietly removed 11% of the
# evidence every tuning decision in this file rests on.

SETUP_CAP = 6
COMPLETED_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "completedCalls.json")
_HIST_ROW = re.compile(
    r'\{ pattern: "([^"]+)", timeframe: "(\w+)", direction: "(\w+)", stage: "(\w+)", '
    r'stageDate: "([\d-]+)",\s*\n\s*confirm: ([\d.]+), invalidation: ([\d.]+), target: ([\d.]+)')


def _history_rows(text, e):
    """(stage, start, end, source) for each row of this entry's `history` array."""
    if 'history' not in e['fields']:
        return []
    h0, h1, _ = e['fields']['history']
    seg = text[h0:h1]
    out, depth, start = [], 0, None
    for i, ch in enumerate(seg):
        if ch == '{':
            if depth == 0:
                start = i
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0 and start is not None:
                src = seg[start:i + 1]
                m = re.search(r'stage: "(\w+)"', src)
                out.append((m.group(1) if m else '?', h0 + start, h0 + i + 1, src))
                start = None
    return out


def export_completed(text, path=None):
    """Append every `history` row with stage "target" to the completed-calls file.

    Keyed by (ticker, pattern, timeframe, stageDate) so repeated runs do not duplicate.
    Returns the rows added.
    """
    path = path or COMPLETED_FILE
    have = []
    if os.path.exists(path):
        with open(path) as fh:
            have = json.load(fh)
    seen = {(r['ticker'], r['pattern'], r['timeframe'], r['stageDate']) for r in have}
    added = []
    for e in parse_watchlist(text):
        tk = e['fields'].get('ticker', (0, 0, None))[2]
        for stage, a, b, src in _history_rows(text, e):
            if stage != 'target':
                continue
            m = _HIST_ROW.search(src)
            if not m:
                continue
            row = {'ticker': tk, 'pattern': m.group(1), 'timeframe': m.group(2),
                   'direction': m.group(3), 'stage': m.group(4), 'stageDate': m.group(5),
                   'confirm': float(m.group(6)), 'invalidation': float(m.group(7)),
                   'target': float(m.group(8))}
            key = (tk, row['pattern'], row['timeframe'], row['stageDate'])
            if key in seen:
                continue
            seen.add(key)
            have.append(row)
            added.append(row)
    if added:
        have.sort(key=lambda r: (r['ticker'], r['stageDate']))
        with open(path, 'w') as fh:
            json.dump(have, fh, indent=2)
            fh.write('\n')
    return added


def _cap_plan(text, e):
    """(history rows to drop, live setup positions to drop) for one entry, or ([], [])."""
    m = {k: v[2] for k, v in e['fields'].items()}
    live = [(lb, sv, pos) for lb, sv, pos in _setups(e) if not sv.get('dormant')]
    hist = _history_rows(text, e)
    excess = len(live) + len(hist) - SETUP_CAP
    if excess <= 0:
        return [], [], len(live) + len(hist)
    drop_hist, drop_live = [], []
    for want in ('failed', 'target'):          # finished first: failures, then paid calls
        for row in hist:
            if excess and row[0] == want and row not in drop_hist:
                drop_hist.append(row)
                excess -= 1
    for lb, sv, pos in reversed(live):         # then surplus, never the two visible slots
        if not excess:
            break
        if lb == 'main' or lb.endswith(' alt') or '_span' not in pos:
            continue
        drop_live.append(pos)
        excess -= 1
    return drop_hist, drop_live, len(live) + len(hist)


def record_completed(ticker, sv, finish_date, path=None):
    """Append one completed call to the labels file, if it is not already there.

    `invalidation` is OPTIONAL and the other two are not, because that is exactly what
    `pattern_reproduce` scores: it replays the chart, runs the detector and compares the
    confirm and the target. The invalidation is carried into the label dict and never read
    by anything -- grep says so, and the two files here are the only consumers of the whole
    labels file.

    Requiring it cost real labels, and the shape of the loss is systematic rather than bad
    luck. A completed call in the source tool drops its invalidation row, correctly: the
    setup is over, so there is no longer a level that would kill it. The panels therefore
    publish confirm, target and the completion date and never the stop -- INTU's daily
    descending channel and DELL's weekly ascending channel were both refused on it, each
    verified to the cent against our own candles. Every finished panel from here on would
    have been refused the same way.

    Inventing a stop to satisfy the check is the alternative and it is worse: RULEBOOK.md's
    import rule is that every level is reproduced from our candles before it is written, and
    a derived invalidation reproduces nothing.
    """
    conf, inv, tgt = sv.get('confirm'), sv.get('invalidation'), sv.get('target')
    if not (conf and tgt):
        return False
    # The third gate, and the one the other two cannot see. `posted` reads the entry's
    # `auto` and `sv.get('auto')` reads the setup's, but a setup can be detector output and
    # carry neither: `_ts_entry` flags the entry rather than the setups, and a promotion
    # into a slot drops a per-setup flag the same way `checkedOn` was being dropped. DELL's
    # weekly ascending channel is the case -- it was recorded as a label with the
    # detector's own $359.15 target against the source tool's published $331.28 for the
    # identical $450.00 confirm, and its note reads "Auto-detected ascending channel on the
    # weekly chart" in so many words.
    #
    # So the note is the evidence when the flag is gone. That sentence is written by
    # `pattern_detect` and by nothing else, and on the hand-posted stocks **535 of 797**
    # setups carry it without a flag -- every one of them a label in waiting. A label drawn
    # by the detector makes "did the detector rebuild this setup?" close to tautological,
    # which is the circularity `posted` exists to prevent, reached by a route it cannot see.
    if (sv.get('note') or '').startswith('Auto-detected'):
        return False
    path = path or COMPLETED_FILE
    have = []
    if os.path.exists(path):
        with open(path) as fh:
            have = json.load(fh)
    row = {'ticker': ticker, 'pattern': sv.get('pattern'), 'timeframe': sv.get('timeframe'),
           'direction': sv.get('direction'), 'stage': 'target', 'stageDate': finish_date,
           'confirm': conf, 'invalidation': inv, 'target': tgt}
    key = (row['ticker'], row['pattern'], row['timeframe'], row['stageDate'])
    if any((r['ticker'], r['pattern'], r['timeframe'], r['stageDate']) == key for r in have):
        return False
    have.append(row)
    have.sort(key=lambda r: (r['ticker'], r['stageDate']))
    with open(path, 'w') as fh:
        json.dump(have, fh, indent=2)
        fh.write('\n')
    return True


def confirm_faults(text):
    """Setups whose `confirm` is not an extreme of any candle on their own timeframe.

    PATTERN_RULES has `confirm` as the signal candle's low (down) or high (up), folded over
    the setup's own timeframe. When it is not, something wrote it from the wrong series --
    DUOL's weekly wedge confirmed on a DAILY low, and five setups promoted on 2026-10-30
    took the previous day's extreme because the fold ran before the candle files were
    rewritten. Confirm is the one level this ledger reproduces at 0.0% median error against
    the completed calls, so it is worth a nightly look. Reports; never edits.
    """
    out = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        for lb, s, pos in _setups(e):
            c, d = s.get('confirm'), s.get('direction')
            if c is None or d not in ('up', 'down'):
                continue
            tf = s.get('timeframe') or m.get('timeframe')
            bars = _load_chart_bars(m['ticker'], tf)
            if not bars or not bars.get('t'):
                continue
            series = bars['l'] if d == 'down' else bars['h']
            if any(abs(x - c) <= 0.005 for x in series):
                continue
            other = [o for o in ('daily', 'weekly', 'monthly') if o != tf
                     and (lambda b: b and any(abs(x - c) <= 0.005
                                              for x in (b['l'] if d == 'down' else b['h'])))(
                         _load_chart_bars(m['ticker'], o))]
            out.append((m['ticker'], lb, s.get('pattern') or m.get('pattern'), tf, d, c, other))
    return out


FAILED_FILE = os.path.join(_DATA_DIR, 'failedCalls.json')


def retire_failed(apply=False, path=None, verbose=True):
    """Take `failed` setups off the ledger, keeping them in data/failedCalls.json.

    `prune_finished` only removes a setup its own rule can close -- a completed close past
    invalidation plus a follow-through -- and that rule almost never fires (see "the fail
    rule cannot fire"). Anything marked `failed` by hand therefore sat on the row for good.

    They are NOT written to completedCalls.json. pattern_reproduce.labels() reads every row
    in that file with no stage filter, so a failure filed beside the targets would be scored
    as a setup that paid; CLAUDE.md calls that quietly corrupting the training data. They go
    to their own file, which nothing reads -- and keeping them matters, because the ledger
    has held 1 failure against 30 targets and a winners-only label set is the known hole in
    everything measured here.
    """
    path = path or WATCHLIST_FILE
    with open(path) as fh:
        text = fh.read()
    have = []
    if os.path.exists(FAILED_FILE):
        with open(FAILED_FILE) as fh:
            have = json.load(fh)
    seen = {(r['ticker'], r['pattern'], r['timeframe'], r['stageDate']) for r in have}
    cuts, gone, recorded = [], [], 0
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        setups = _setups(e)
        if not any(s.get('stage') == 'failed' for _, s, _ in setups):
            continue
        main_pos = alt_pos = None
        stored = []
        for lb, s, pos in setups:
            if s.get('stage') == 'failed':
                row = {'ticker': m['ticker'], 'pattern': s.get('pattern') or m.get('pattern'),
                       'timeframe': s.get('timeframe') or m.get('timeframe'),
                       'direction': s.get('direction'), 'stage': 'failed',
                       'stageDate': s.get('updateDate') or s.get('stageDate') or _date.today().isoformat(),
                       'confirm': s.get('confirm'), 'invalidation': s.get('invalidation'),
                       'target': s.get('target'), 'lastPrice': m.get('price')}
                key = (row['ticker'], row['pattern'], row['timeframe'], row['stageDate'])
                if key not in seen:
                    seen.add(key)
                    have.append(row)
                    recorded += 1
                gone.append((m['ticker'], lb, row['pattern'], row['timeframe']))
                continue
            if lb == 'main':
                main_pos = e['fields']
            elif lb.endswith('alt') and e['alt'] is not None and alt_pos is None:
                alt_pos = e['alt']
            else:
                stored.append(pos)
        if main_pos is None:                       # the main itself failed: promote a survivor
            # A live one first: shelving is for setups OFF the row, and a shelved reading in
            # the main slot is the row showing what it was told to hide. A dormant one only
            # when nothing else is left, because the placeholder below would delete it.
            live = [p for p in stored if not p.get('dormant', (0, 0, None))[2]]
            main_pos = alt_pos or (live[0] if live else (stored[0] if stored else None))
            if main_pos is alt_pos:
                alt_pos = None
            elif main_pos is not None:
                stored.remove(main_pos)
        if main_pos is None:
            # Nothing left on the row. prune_finished's own answer is a placeholder the
            # detector fills on its next pass, so use that rather than leaving it empty.
            a, b = e['span']
            cuts.append((a, b + 1, placeholder_entry(
                m['ticker'], m.get('name', m['ticker']), m.get('price'), m.get('priceDate'),
                "Every setup on this stock failed. Nothing is drawn on the candles since: "
                "the next detector run scans this placeholder.")))
            continue
        a, b = e['span']
        cuts.append((a, b + 1, rebuild_entry(text, e, main_pos, alt_pos, stored, False, False, ())))
    if verbose and gone:
        print(f"\n☠ Failed setups retired ({'' if apply else 'would be '}removed {len(gone)}, "
              f"{recorded} new in {os.path.basename(FAILED_FILE)}):")
        for tk, lb, pat, tf in gone:
            print(f"  {tk:<6}{pat[:20]:<21}{tf}")
    if apply and cuts:
        for a, b, body in sorted(cuts, key=lambda c: -c[0]):
            text = text[:a] + body + text[b:]
        with open(path, 'w') as fh:
            fh.write(text)
        have.sort(key=lambda r: (r['ticker'], r['stageDate']))
        with open(FAILED_FILE, 'w') as fh:
            json.dump(have, fh, indent=2)
            fh.write('\n')
    return gone, recorded


def strip_history(apply=False, path=None):
    """Export every completed call, then remove `history` from the ledger entirely.

    The array stays in the type so old data still parses; nothing writes one any more.
    """
    path = path or WATCHLIST_FILE
    with open(path) as fh:
        text = fh.read()
    exported = export_completed(text)
    cuts, touched = [], []
    for e in parse_watchlist(text):
        if 'history' not in e['fields']:
            continue
        tk = e['fields'].get('ticker', (0, 0, None))[2]
        h0, h1, _ = e['fields']['history']
        ls = text.rfind('\n', 0, text.rfind('history', 0, h0)) + 1
        le = h1
        while le < len(text) and text[le] in ', ':
            le += 1
        if le < len(text) and text[le] == '\n':
            le += 1
        n = len(_history_rows(text, e))
        cuts.append((ls, le, ''))
        touched.append(f"{tk}: {n} finished row(s) removed")
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    if apply and new_text != text:
        with open(path, 'w') as fh:
            fh.write(new_text)
    return touched, exported


# ── Stretched: momentum so strong it is its own risk ──
#
# RSI past STRETCH_HI behind a long (or STRETCH_LO behind a short) is the setup's own
# momentum taken to the point where it becomes a reason for caution: the move is extended
# and a snap back toward the mean is on the table. It is **a risk, not a forecast** --
# price can stay overbought far longer than it looks sustainable -- so it changes no score
# and demotes nothing. What it needs is to be visible, and most of all when something is
# scheduled that could be the trigger. CVX is the case in point: RSI 76.9 behind a
# confirmed upward break, reporting in five days.

STRETCH_HI = 72
STRETCH_LO = 28
STRETCH_SOON = 7        # days to earnings that makes the stretch worth naming


def stretch_of(sv, rsi):
    """'stretched' when the setup's own direction is backed by an extreme RSI, else None."""
    d, = (sv.get('direction'),)
    if rsi is None or d not in ('up', 'down'):
        return None
    if d == 'up' and rsi >= STRETCH_HI:
        return 'overbought'
    if d == 'down' and rsi <= STRETCH_LO:
        return 'oversold'
    return None


def stretched_setups(text, calendar=None, today=None):
    """Shown setups riding an extreme RSI, with days to the next print where known.

    Rows are (ticker, timeframe, pattern, direction, rsi, kind, days_to_earnings | None).
    """
    today = today or _now_et().date()
    if calendar is None:
        path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data", "earningsCalendar.json")
        calendar = {}
        if os.path.exists(path):
            with open(path) as fh:
                calendar = json.load(fh)
    out = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk, rsi = m.get('ticker'), m.get('rsi')
        due = (calendar.get(tk) or {}).get('date')
        days = None
        if due:
            try:
                days = (_date.fromisoformat(due) - today).days
            except ValueError:
                days = None
        for label, sv, pos in list(_setups(e))[:2]:
            if sv.get('dormant'):
                continue
            kind = stretch_of(sv, rsi)
            if kind:
                out.append((tk, sv.get('timeframe'), sv.get('pattern'), sv.get('direction'),
                            rsi, kind, days))
    # the ones with a scheduled trigger first, then by how extreme
    out.sort(key=lambda r: (r[6] if r[6] is not None and r[6] >= 0 else 999,
                            -r[4] if r[3] == 'up' else r[4]))
    return out


# ── Which two setups the row shows ──
#
# The visible slots used to be whatever the stored order happened to put first, and the
# dedupe's backfill took `keep_stored.pop(0)`. CVX ended up with a main projecting $273.38
# up and an alt projecting $172.26 down: the row contradicting itself because of list
# order. The slots are the most valuable thing on the page, so they go to the best setups.
#
# The weights are weekly_feature.score_setup's, deliberately -- the landing page ranks the
# week's hottest setups the same way, and a row disagreeing with that list about which of
# its own setups is best would be its own kind of bug. Two terms are added here that the
# featured list does not need: a tight stop is worth something on its own, and a setup
# nobody has checked should not hold a slot over one that has been.

SLOT_TIGHT = 0.10           # risk inside this fraction of the entry counts as tight
SLOT_FLOOR = 0.01           # ...and inside this it is not tight, it is about to die
SLOT_OPPOSITE = 10          # score given up to let the second slot read the other way
SLOT_UNDONE = 80            # a confirmed break that price has walked back past loses this
SLOT_UNDONE_CAP = 0.5       # ...up to the whole of the confirmed stage credit


def slot_score(sv, stock):
    """How much this setup deserves one of the two visible slots. Higher is better."""
    stage = sv.get('stage')
    direction = sv.get('direction')
    price = stock.get('price')
    rsi, trend = stock.get('rsi'), stock.get('trend')
    if sv.get('dormant') or not price:
        return -1e9

    # A retest scores as the stage it came from, for the reason weekly_feature.LIVE_STAGES
    # now spells out: it IS that setup with price back at the boundary, and `prevStage`
    # reads "confirmed" on every live one. The flat 34 docked it 6 points for having been
    # looked at, which is the same demotion the featured list used to apply by dropping it
    # outright. `atRisk` keeps its 8: a completed close PAST the line is a real change of
    # state, not an observation.
    rank_stage = (sv.get('prevStage') or 'confirmed') if stage == 'retest' else stage
    score = {'confirmed': 40, 'signal': 25, 'atRisk': 8,
             'update': -20, 'forming': 12}.get(rank_stage, 0)

    target = sv.get('target')
    if direction == 'both':
        # Watching both ways is a real reading, but it is not a call: no direction to back
        # with momentum and no single target to measure. It sits below a directional setup
        # of the same stage rather than being excluded.
        score -= 8
        target = None

    if direction in ('up', 'down'):
        mom = _momentum(rsi, direction)
        if mom == 'with':
            score += 20                       # RSI over 60 behind a long, under 40 behind a short
        elif mom == 'against':
            score -= 25
        if trend == direction:
            score += 10
        elif trend in ('up', 'down'):
            score -= 5
        # Trend and momentum disagreeing with a setup is worse than the sum of the two.
        # One of them against is a setup fighting something; both against, on a stock
        # moving hard the other way, is a reading that does not belong on the row at all
        # while a setup going with the move exists.
        if mom == 'against' and trend in ('up', 'down') and trend != direction:
            score -= 15

    # A confirmed break that price has walked back past is not as confirmed as its stage
    # says. The UI has shown this for ages as the "Break undone %" chip and the ranking
    # never saw it: INTC carried an auto weekly falling wedge confirmed up at $95.94 with
    # price $86.96 -- 9.4% undone -- outranking a forming wedge whose trigger sat 3.6%
    # away, and IREN two setups 40% and 44% undone outranking the same. Scaled so that at
    # DORMANT_UNDONE (25%) a break has lost half the credit `confirmed` gave it, and by
    # 50% all of it, which is where it is worth no more than a setup that never broke.
    conf_level = sv.get('confirm')
    if stage in ('confirmed', 'retest') and conf_level and direction in ('up', 'down'):
        undone = ((price - conf_level) / conf_level if direction == 'down'
                  else (conf_level - price) / conf_level)
        if undone > 0:
            score -= min(undone, SLOT_UNDONE_CAP) * SLOT_UNDONE

    inval = sv.get('invalidation')
    if target and direction in ('up', 'down'):
        room = (target - price) / price * 100
        if (direction == 'up' and room <= 0) or (direction == 'down' and room >= 0):
            score -= 30                       # the target is already behind price
        else:
            score += min(abs(room), 40) * 0.6
        # Risk is measured from the ENTRY, not from today's price. Measuring from price
        # reproduces the artifact CLAUDE.md records under "Stop distance": CVX's weekly
        # down channel sits 0.15% from its own invalidation, which scored as a reward:risk
        # of 369x and a tight stop, when what it actually means is a setup one close from
        # dying.
        #
        # The stop is `profileStop` and nothing else. It used to be `breakInvalidation`
        # falling back to the live invalidation, and RULEBOOK.md has since settled that an
        # invalidation is not a stop at all — it marks a trend change, so a ratio taken
        # from it is between two numbers that do not form a trade. Where no profile stop
        # exists the terms are simply skipped: no stop means no reward:risk, and
        # substituting a level that is not one is how the wrong number got here.
        entry = sv.get('confirm') or price
        stop = sv.get('profileStop')
        if stop and entry:
            risk = abs(entry - stop) / entry * 100
            if risk > 0:
                rr = abs(room) / risk
                score += 15 if rr >= 3 else 10 if rr >= 2 else 5 if rr >= 1 else -20
                # A tight stop is worth something by itself -- it is the difference between
                # a setup you can size and a direction you can only hold an opinion about.
                # Below SLOT_FLOOR it is not tight, it is degenerate.
                if SLOT_FLOOR * 100 <= risk <= SLOT_TIGHT * 100:
                    score += 10
        # Price sitting on the invalidation means opposite things either side of the break,
        # and the old flat -25 read only one of them. On a **pending** setup the level is
        # what kills it, so price arriving there is the reading about to die. On a
        # **confirmed** one the level is the boundary the setup broke, so price coming back
        # to it is the retest — which RULEBOOK.md ("Where you enter is the trade") calls
        # the entry rather than the end: taken at the line the same target is bought
        # against a stop that is immediate. The ledger has `atRisk` for a confirmed setup
        # that closes back **past** it, which is the case this penalty was reaching for.
        if inval and abs(price - inval) / price < SLOT_FLOOR and stage not in (
                'confirmed', 'retest'):
            score -= 25

    if sv.get('auto'):
        score -= 15                           # unchecked: never over a setup someone read

    return score


def reslot_setups(apply=False, path=None):
    """Put the two best setups on the row, the rest in `more`.

    The second slot must say something the first does not -- `_same_call` duplicates are
    skipped -- so the row carries two readings rather than one twice.
    """
    path = path or WATCHLIST_FILE
    with open(path) as fh:
        text = fh.read()
    cuts, moved = [], []
    # Every term in slot_score reads something derived from the daily chart -- `trend` and
    # `rsi` directly, the setups' own live levels through their lines -- so a row whose
    # candles the ledger has outrun is ranked on a stock that no longer exists. NOW is the
    # case: its daily file stopped nine days and 32% before the price in the same entry, so
    # it still read `trend: up`, `rsi: 68.7`, and reslot wanted to give the main slot to an
    # 8%-undone BULLISH break over the live bearish channel that had just signalled. The row
    # keeps the slots it has until the chart catches up; `stale_bars` lists what is behind.
    stale_tk = {tk for tk, tf, _, _ in stale_bars(text) if tf == 'daily'}
    skipped_stale = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk = m.get('ticker')
        if tk in stale_tk:
            skipped_stale.append(tk)
            continue

        def vals(pos):
            return {k: v[2] for k, v in pos.items() if k != '_span'}

        # A row someone has read is a row someone composed. `checkedOn` is the record of
        # that, so reslot leaves it alone: the scoring cannot express "the bearish call is
        # the hypothesis and the forming bounce is what would end it", because a forming
        # setup scores 12 against a working confirmed break's 40 and always loses. IREN is
        # the case -- hand-set to a weekly rising wedge over a daily falling wedge, and
        # the next pass wanted to replace the wedge with a second bearish channel.
        #
        # This is not a permanent exemption. A check expires on the earnings print, on
        # price breaking against the reading it was made on, and on any of the stock's
        # setups being replaced by an auto-detected one -- and reslot resumes the moment
        # it does.
        if m.get('checkedOn'):
            continue

        every = [e['fields']] + ([e['alt']] if e['alt'] is not None else []) \
            + [pos for lb, sv, pos in _setups(e) if '_span' in pos]
        live = [pos for pos in every if not vals(pos).get('dormant')]
        if len(live) < 2:
            continue
        # A setup someone read outranks every one nobody has, whatever the scores say --
        # slot_score's −15 for `auto` says "never over a setup someone read" and cannot
        # promise it: AMZN's hand-posted weekly hammer, forming at 20, lost the second slot
        # to a machine-drawn confirmed channel at 41. On the main's fields `auto` is the
        # stock's flag, which is the right answer for the main too.
        unread = lambda pos: bool(vals(pos).get('auto'))
        ranked = sorted(live, key=lambda pos: (unread(pos), -slot_score(vals(pos), m)))
        best = ranked[0]
        cands = [pos for pos in ranked[1:] if not _same_call(vals(pos), vals(best))]
        second = cands[0] if cands else (ranked[1] if len(ranked) > 1 else None)
        # The second slot's job is to say something the first does not, and the most useful
        # thing it can say is what would kill the first. A second reading the same way is
        # corroboration, which `agree` already counts and which cost FRSH both its slots;
        # a reading the other way is the bear case under a bull call. So among the
        # non-duplicate candidates, one pointing the other way takes the slot when it is
        # within SLOT_OPPOSITE of the one that would otherwise have it.
        #
        # 10 is argued rather than fitted -- the curve is smooth, 36% of rows read both
        # ways with no rule and 62% at a margin of 50, with no gap anywhere to stop at. It
        # is the size of the trend-agreement term, so the rule trades exactly one "the
        # trend agrees with this" worth of score for showing the other side, and cannot
        # promote a setup that is materially worse.
        bd = vals(best).get('direction')
        if second is not None and bd in ('up', 'down'):
            base = slot_score(vals(second), m)
            opp = [pos for pos in cands if vals(pos).get('direction') in ('up', 'down')
                   and vals(pos).get('direction') != bd
                   and unread(pos) <= unread(second)]   # never trades a read setup for an unread one
            if opp and slot_score(vals(opp[0]), m) >= base - SLOT_OPPOSITE:
                second = opp[0]
        if best is e['fields'] and second is e['alt']:
            continue
        rest = [pos for pos in every if pos is not best and pos is not second]
        bv, sv2 = vals(best), vals(second) if second else {}
        a, b = e['span']
        body = rebuild_entry(text, e, best, second, rest, bool(bv.get('auto')), bool(sv2.get('auto')))
        # rebuild_entry keeps a hand-written setup in the main slot over a machine drawing
        # (see its docstring), which can hand back the row exactly as it was. That is not
        # a move, and reporting it would print the same rows on every run.
        if body == text[a:b + 1]:
            continue
        moved.append(f"{tk}: {bv.get('timeframe')} {bv.get('pattern')} ({bv.get('stage')}, "
                     f"{slot_score(bv, m):.0f}) + {sv2.get('timeframe')} {sv2.get('pattern')} "
                     f"({sv2.get('stage')}, {slot_score(sv2, m):.0f})")
        cuts.append((a, b + 1, body))
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    if apply and new_text != text:
        with open(path, 'w') as fh:
            fh.write(new_text)
    if skipped_stale:
        moved.append(f"(left alone, daily chart behind the price: {', '.join(sorted(set(skipped_stale)))})")
    return moved


# ── One claim per slot ──
#
# FRSH carried six setups of which five projected $19-22: the same read, drawn five ways.
# Worse, its main and alt both said it, so the row spent both its visible slots on one
# claim. `agree` already counts the corroboration, so repeating it costs the slot and
# tells you nothing the badge did not.

DUPE = 0.05        # targets this close, in the same direction, are the same call
_STAGE_RANK = {'confirmed': 0, 'retest': 1, 'atRisk': 2, 'signal': 3, 'forming': 4}


def _same_call(a, b):
    """Do these two setups project the same move?"""
    if a.get('direction') != b.get('direction') or a.get('direction') not in ('up', 'down'):
        return False
    ta, tb = a.get('target'), b.get('target')
    return bool(ta and tb) and abs(ta - tb) / tb <= DUPE


def _claim_rank(sv, price=None):
    """How good a setup is, for deciding which of two identical claims survives.

    Hand-posted first, then the further-along stage, then reward:risk. The slot a setup
    happens to occupy is NOT part of this: keeping the main just because it is the main
    deleted FRSH's hand-posted confirmed break in favour of a machine-drawn signal, and
    took the landing page's top-scored card with it.
    """
    conf, inv, tgt = sv.get('confirm'), sv.get('invalidation'), sv.get('target')
    rr = 0.0
    if conf and inv and tgt and inv != conf:
        rr = abs(tgt - conf) / abs(inv - conf)
    return (1 if sv.get('auto') else 0, _STAGE_RANK.get(sv.get('stage'), 9), -rr)


def dedupe_setups(apply=False, path=None):
    """Keep one setup per claim, and keep the BEST one wherever it sits.

    Setups projecting the same move within DUPE are grouped; the strongest by _claim_rank
    survives and the rest go. If the survivor was stored while a weaker copy held a visible
    slot, it takes that slot -- a duplicate is removed by promoting the better reading, never
    by deleting it for sitting in the wrong place.
    """
    path = path or WATCHLIST_FILE
    with open(path) as fh:
        text = fh.read()
    swapped, dropped = [], []
    # Backfilling an emptied alt slot can itself create a fresh duplicate, so one pass does
    # not converge. Repeat until nothing changes -- it settled on the second pass in
    # practice, and the bound only guards against a cycle.
    for _ in range(6):
        text, sw, dr = _dedupe_pass(text)
        swapped += sw
        dropped += dr
        if not (sw or dr):
            break
    if apply:
        with open(path, 'w') as fh:
            fh.write(text)
    return swapped, dropped


def _dedupe_pass(text):
    cuts, swapped, dropped = [], [], []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk = m.get('ticker')

        def vals(pos):
            return {k: v[2] for k, v in pos.items() if k != '_span'}

        slots = [('main', e['fields'])]
        if e['alt'] is not None:
            slots.append(('alt', e['alt']))
        stored = [pos for lb, sv, pos in _setups(e) if '_span' in pos]
        every = slots + [('stored', pos) for pos in stored]
        every = [(kind, pos) for kind, pos in every if not vals(pos).get('dormant')]

        # group identical claims
        groups, used = [], set()
        for i, (kind, pos) in enumerate(every):
            if i in used:
                continue
            grp = [(kind, pos)]
            used.add(i)
            for j, (k2, p2) in enumerate(every):
                if j in used:
                    continue
                if _same_call(vals(pos), vals(p2)):
                    grp.append((k2, p2))
                    used.add(j)
            if len(grp) > 1:
                groups.append(grp)
        if not groups:
            continue

        main_pos, alt_pos = e['fields'], e['alt']
        keep_stored = list(stored)
        changed = False
        for grp in groups:
            best = min(grp, key=lambda kp: _claim_rank(vals(kp[1]), m.get('price')))
            held = [kind for kind, _ in grp if kind in ('main', 'alt')]
            # The best copy takes the highest slot the group holds. Guarding the headline
            # instead -- "the main never disappears" -- let FRSH keep a machine-drawn signal
            # on the row while the hand-posted confirmed break sat beside it saying the same
            # thing, which is the duplication this is supposed to remove.
            if held:
                slot = 'main' if 'main' in held else 'alt'
                bv = vals(best[1])
                cur = main_pos if slot == 'main' else alt_pos
                if cur is not best[1]:
                    swapped.append(f"{tk}: {slot} was the weaker copy of the same call — promoted "
                                   f"{bv.get('timeframe')} {bv.get('pattern')} ({bv.get('stage')}) into it")
                    if slot == 'main':
                        main_pos = best[1]
                        # It may have been the alt. Vacate that slot or the row shows the
                        # same setup in both, which is the fault this routine exists to fix.
                        if alt_pos is best[1]:
                            alt_pos = None
                    else:
                        alt_pos = best[1]
                    changed = True
                keep_stored = [p for p in keep_stored if p is not best[1]]
            for kind, pos in grp:
                if pos is best[1]:
                    continue
                lv = vals(pos)
                # A stored copy costs no slot, and it is exactly what `annotate_agreement`
                # counts: "stored setups in the same direction, on any timeframe, pointing to
                # a target within 5%" is word for word the test `_same_call` applies here. So
                # dropping them deleted the evidence the agreement badge exists to show. D is
                # the case: a weekly falling wedge redrawn on current candles, signalling 0.7%
                # from spot, folded into the daily channel for landing 2.8% from its target.
                # The fault this routine was written for was a *row* spending both visible
                # slots on one claim (FRSH), so that is what it now guards.
                if kind == 'stored':
                    continue
                if alt_pos is pos:
                    alt_pos = None
                keep_stored = [p for p in keep_stored if p is not pos]
                dropped.append(f"{tk}: {lv.get('timeframe')} {lv.get('pattern')} "
                               f"({lv.get('stage')}) tgt ${_fmt_price(lv.get('target'))} — same call, weaker")
                changed = True
        if not changed:
            continue
        if alt_pos is None and keep_stored:
            alt_pos = keep_stored.pop(0)
        a, b = e['span']
        cuts.append((a, b + 1, rebuild_entry(text, e, main_pos, alt_pos, keep_stored,
                                             bool(vals(main_pos).get('auto')),
                                             bool(alt_pos and vals(alt_pos).get('auto')))))
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    return new_text, swapped, dropped


def cap_setups(apply=False, path=None):
    """Hold every stock to SETUP_CAP shown readings, finished rows going first.

    Order of removal: `history` rows that failed, then `history` rows that reached their
    target (exported to data/completedCalls.json first, so the reproduce harness keeps
    them), then surplus live setups from the end of the stored order. Dormant setups are
    not counted -- they are already out of the ledger -- and the main and alt slots are
    never cut, being the row itself.

    Done in two passes. A history row is a span *inside* an entry while dropping a live
    setup rewrites the whole entry, so doing both to one stock in a single pass splices
    overlapping ranges and corrupts the file. The first pass removes history, the second
    re-parses the result and removes setups.
    """
    path = path or WATCHLIST_FILE
    with open(path) as fh:
        text = fh.read()
    exported = export_completed(text)
    counts = {}

    cuts = []
    for e in parse_watchlist(text):
        tk = e['fields'].get('ticker', (0, 0, None))[2]
        drop_hist, drop_live, shown = _cap_plan(text, e)
        if drop_hist or drop_live:
            counts[tk] = [shown, len(drop_hist), len(drop_live)]
        for stage, a, b, src in drop_hist:
            nxt = b
            while nxt < len(text) and text[nxt] in ', \n':
                nxt += 1
            cuts.append((a, nxt, ''))
    for a, b, repl in sorted(cuts, reverse=True):
        text = text[:a] + repl + text[b:]

    cuts = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        _, drop_live, _ = _cap_plan(text, e)
        if not drop_live:
            continue
        keep = [pos for lb, sv, pos in _setups(e) if '_span' in pos and pos not in drop_live]
        alt = e['alt']
        a, b = e['span']
        cuts.append((a, b + 1, rebuild_entry(text, e, e['fields'], alt, keep,
                                             bool(m.get('auto')),
                                             bool(alt and alt.get('auto', (0, 0, None))[2]))))
    for a, b, repl in sorted(cuts, reverse=True):
        text = text[:a] + repl + text[b:]

    report = [f"{tk}: {v[0]} -> {SETUP_CAP}  ({v[1]} finished, {v[2]} surplus setup(s))"
              for tk, v in counts.items()]
    if apply:
        with open(path, 'w') as fh:
            fh.write(text)
    return report, exported


# ── Dormant setups: valid, but no longer what the chart is saying ──
#
# A confirmed break that price has walked a long way back past, months ago, on a stock now
# trending the other way, is not wrong — it just is not the read any more. NOW's monthly
# ascending channel confirmed down on 2026-02-02 at $113.13 and still carries a $39.08
# target while the stock sits at $158.96 in an uptrend, its break 40% undone. Leaving that
# on the row says something about ServiceNow that nobody believes.
#
# Shelving is NOT the same as finishing. `history` holds completed calls and is the label
# set pattern_reproduce.py trains on, so a setup that never resolved must not go there.
# `dormant` keeps it in place, out of sight, and wakes it the moment the break re-forms.

DORMANT_AGE = 120           # days since the break confirmed
DORMANT_UNDONE = 0.25       # price this far back past the confirm, against the setup

# The second shape of "not the read any more", and it needs no clock at all. A setup that
# has not broken yet is only worth watching if its trigger is somewhere price might go.
# ANET's monthly ascending channel breaks down at $119.76 and up at $204.55 against a
# $172.37 close: 31% below or 19% above before anything at all happens. That is not a setup
# waiting for a break, it is a drawing waiting for a different year.
REACH = 0.15                # nearest trigger further than this: not actionable
REACH_WAKE = 0.10           # ...and nearer than this brings it back (hysteresis, so a
                            # setup hovering at the line does not flip every session)


def _reach_of(sv, price):
    """Distance from price to the nearest level that would start this pending setup."""
    if not price:
        return None
    if sv.get('direction') == 'both':
        levels = [sv.get('breakUp'), sv.get('breakDown')]
    else:
        levels = [sv.get('signal') or sv.get('confirm')]
    levels = [x for x in levels if x]
    return min(abs(x - price) / price for x in levels) if levels else None


def _undone_by(sv, price):
    """How far price has travelled back past the confirm level, against the setup."""
    conf, d = sv.get('confirm'), sv.get('direction')
    if not (price and conf) or d not in ('up', 'down'):
        return None
    return (price - conf) / conf if d == 'down' else (conf - price) / conf


def dormant_candidates(text, today=None):
    """Confirmed setups old enough, undone enough, and against the stock's own trend.

    Rows are (ticker, label, timeframe, pattern, direction, age, undone, auto).
    """
    today = today or _now_et().date()
    out = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        price, trend = m.get('price'), m.get('trend')
        for label, sv, pos in _setups(e):
            if sv.get('stage') != 'confirmed' or sv.get('dormant'):
                continue
            sd, d = sv.get('stageDate'), sv.get('direction')
            undone = _undone_by(sv, price)
            if not sd or undone is None or undone <= DORMANT_UNDONE:
                continue
            try:
                age = (today - _date.fromisoformat(sd)).days
            except ValueError:
                continue
            if age <= DORMANT_AGE:
                continue
            # The stock has to be going the other way. A flat trend is not an uptrend, and
            # shelving on "not moving" would retire setups that are merely waiting.
            if not ((trend == 'up' and d == 'down') or (trend == 'down' and d == 'up')):
                continue
            out.append((m.get('ticker'), label, sv.get('timeframe'), sv.get('pattern'),
                        d, age, undone, bool(m.get('auto')) or bool(sv.get('auto'))))
    return out


def wake_candidates(text):
    """Dormant setups whose break has re-formed: price is back past the confirm level."""
    out = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        price = m.get('price')
        for label, sv, pos in _setups(e):
            if not sv.get('dormant'):
                continue
            undone = _undone_by(sv, price)
            if undone is not None and undone <= 0:
                out.append((m.get('ticker'), label, sv.get('timeframe'), sv.get('pattern'),
                            sv.get('direction'), sv.get('confirm'), price))
    return out


def shelve_dormant(apply=False, path=None, today=None):
    """Mark stale confirmed breaks dormant, and wake any whose break has re-formed.

    Writes `dormant` beside the setup's own `stage`, so it travels with the setup rather
    than with the stock. Waking clears the three fields and sets `stage: "update"` — the
    break re-forming months later is a different break on a different chart, so the setup
    comes back as a call to redraw rather than as a live one carrying its old target.
    """
    path = path or WATCHLIST_FILE
    with open(path) as fh:
        text = fh.read()
    today = today or _now_et().date()
    shelved, woken, edits = [], [], []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk, price, trend = m.get('ticker'), m.get('price'), m.get('trend')
        for label, sv, pos in _setups(e):
            if 'stage' not in pos:
                continue
            s0, s1, _ = pos['stage']
            line_start = text.rfind('\n', 0, s0) + 1
            indent = ' ' * (len(text[line_start:s0]) - len(text[line_start:s0].lstrip()))
            line_end = text.index('\n', s1) + 1
            if sv.get('dormant'):
                pending = sv.get('stage') in ('forming', 'signal')
                if pending:
                    reach = _reach_of(sv, price)
                    if reach is None or reach > REACH_WAKE:
                        continue
                else:
                    undone = _undone_by(sv, price)
                    if undone is None or undone > 0:
                        continue
                # Waking does NOT resume the old setup. Its target was measured off a
                # pattern that is months stale by now, and a break re-forming after that
                # long is a different break on a different chart — the levels have to be
                # drawn again. So it comes back as `update` ("Needs updating"), which is
                # already the ledger's word for "post a new setup", rather than as a live
                # confirmed call carrying arithmetic nobody re-checked.
                a = line_end
                b = a
                while True:
                    nxt = text.index('\n', b) + 1 if '\n' in text[b:] else len(text)
                    if text[b:nxt].lstrip().startswith(('dormant:', 'dormantSince:', 'dormantNote:')):
                        b = nxt
                    else:
                        break
                if b <= a:
                    continue
                edits.append((a, b, ''))                      # drop the three dormant fields
                if pending:
                    # Nothing broke, so nothing stale is being presented as live: the stage
                    # still reads `forming`, which already says no claim is being made. It
                    # goes back exactly as it was.
                    woken.append(f"{tk} ({label}): price is within {REACH_WAKE * 100:.0f}% of its "
                                 f"trigger again — back on the list as {sv.get('stage')}")
                    continue
                edits.append((s0, s1, '"update"'))            # stage: confirmed -> update
                note = (f"Woken {today}: price closed back past the ${_fmt_price(sv.get('confirm'))} "
                        f"break, so the read is live again — but it was shelved on "
                        f"{sv.get('dormantSince')} and these levels are the old pattern's. "
                        f"Redraw it on the current chart; the target in particular will move.")
                ins = (f"{indent}prevStage: \"{sv.get('stage')}\",\n"
                       f"{indent}updateDate: \"{today}\",\n"
                       f"{indent}updateNote: {json.dumps(note, ensure_ascii=False)},\n")
                edits.append((line_end, line_end, ins))
                woken.append(f"{tk} ({label}): back past ${_fmt_price(sv.get('confirm'))} — "
                             f"woken as `update`, the levels need redrawing")
                continue
            stage, d = sv.get('stage'), sv.get('direction')
            # Out of reach: nothing has broken and nothing is close to breaking.
            if stage in ('forming', 'signal'):
                reach = _reach_of(sv, price)
                if reach is None or reach <= REACH:
                    continue
                if label == 'main' or label.endswith(' alt'):
                    continue
                note = (f"Shelved {today}: nothing has broken and the nearest trigger is "
                        f"{reach * 100:.0f}% away, so there is no break to watch for yet. "
                        f"It comes back when price is within {REACH_WAKE * 100:.0f}% of it.")
                ins = (f"{indent}dormant: true,\n{indent}dormantSince: \"{today}\",\n"
                       f"{indent}dormantNote: {json.dumps(note, ensure_ascii=False)},\n")
                edits.append((line_end, line_end, ins))
                shelved.append(f"{tk} ({label}, {sv.get('timeframe')} {sv.get('pattern')}): "
                               f"out of reach, nearest trigger {reach * 100:.0f}% away")
                continue
            sd = sv.get('stageDate')
            undone = _undone_by(sv, price)
            if stage != 'confirmed' or not sd or undone is None or undone <= DORMANT_UNDONE:
                continue
            # The main and alt slots ARE the row. Hiding one would leave the ledger showing
            # a setup it has been told not to show, so those stay and get listed instead.
            if label == 'main' or label.endswith(' alt'):
                continue
            try:
                age = (today - _date.fromisoformat(sd)).days
            except ValueError:
                continue
            if age <= DORMANT_AGE:
                continue
            if not ((trend == 'up' and d == 'down') or (trend == 'down' and d == 'up')):
                continue
            note = (f"Shelved {today}: confirmed {sd}, {age} days ago, and price has gone "
                    f"{undone * 100:.0f}% back past the ${_fmt_price(sv.get('confirm'))} break while the "
                    f"stock trends {trend}. Still valid — it wakes on a close back past the break.")
            ins = (f"{indent}dormant: true,\n{indent}dormantSince: \"{today}\",\n"
                   f"{indent}dormantNote: {json.dumps(note, ensure_ascii=False)},\n")
            edits.append((line_end, line_end, ins))
            shelved.append(f"{tk} ({label}, {sv.get('timeframe')} {sv.get('pattern')}): "
                           f"{age}d old, break {undone * 100:.0f}% undone, stock trends {trend}")
    new_text = text
    for a, b, repl in sorted(edits, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    if apply and new_text != text:
        with open(path, 'w') as fh:
            fh.write(new_text)
    return shelved, woken


# ── Invalidations that are not prices ──
#
# An invalidation is a trendline's value at the latest candle, and a sloped line extended
# past the pattern leaves the range of prices the stock has ever traded: downward it decays
# toward zero (ALAB's daily falling wedge froze a stop at $0.02 on a $257 stock), upward it
# climbs past the all-time high (DAVE's daily ascending channel at $546.90 against a $491.07
# high). Either way the fail rule can never fire, so the setup sits on the ledger forever —
# this is the mechanism behind most of what `stranded_setups` finds one symptom of.
#
# `_stop_fault` in pattern_lines.py already refuses to FREEZE such a level into
# `breakInvalidation`. Nothing was checking the live `invalidation`, which is what the UI
# shows and what the fail rule reads.

STOP_FLOOR = 0.05           # a stop inside this fraction of spot is not a level, it is zero
# What makes a stop unusable is not its distance but what it buys. Measured across the 74
# setups the old 50%-of-entry rule flagged, 92% had reward:risk below 1.0 and the median was
# 0.67 — so the threshold was finding setups that risk more than the target pays, and saying
# "wide" about it. Ratio says the thing directly, and it clears cases the distance rule got
# wrong in both directions: a tight stop on a tiny target still fails it, and a genuinely
# wide stop with a long target (AMKR's weekly falling wedge at 1.4x) passes.
MIN_RR = 1.0
# A stop just outside the traded range is correct, not broken: on a stock at its highs the
# place for a short's stop is a little above the high. QQQ's $764.44 against a $762.86 high
# is 0.2% out and perfectly tradeable, where DAVE's $546.90 against $491.07 is 11% out and
# a level price has no reason to visit. Only count it once it clears this margin.
STOP_BEYOND = 0.15
_RANGE_CACHE = {}


def traded_range(ticker):
    """(lowest low, highest high) over the longest candle file on disk, or None."""
    if ticker in _RANGE_CACHE:
        return _RANGE_CACHE[ticker]
    out = None
    for tf in ('monthly', 'weekly', 'daily'):
        d = _load_chart_bars(ticker, tf)
        if d and d.get('l') and d.get('h'):
            out = (min(d['l']), max(d['h']))
            break
    _RANGE_CACHE[ticker] = out
    return out


def stop_fault(sv, price, rng):
    """Why this setup's invalidation cannot act as a stop, or None if it can.

    Returns (severity, reason): 'dead' for a level that is not a price at all, so the
    failure rule can never fire, and 'wide' for a real level too far away to trade against.
    """
    inv = sv.get('breakUp') if sv.get('direction') == 'both' else sv.get('invalidation')
    if inv is None or not price:
        return None
    if inv <= STOP_FLOOR * price:
        return 'dead', f"${_fmt_price(inv)} is {inv / price * 100:.1f}% of spot — the line has decayed to zero"
    if rng and inv > rng[1] * (1 + STOP_BEYOND):
        return 'dead', (f"${_fmt_price(inv)} is {inv / rng[1] * 100 - 100:.0f}% above every price "
                        f"it has traded (high ${_fmt_price(rng[1])})")
    if rng and inv < rng[0] * (1 - STOP_BEYOND):
        return 'dead', (f"${_fmt_price(inv)} is {100 - inv / rng[0] * 100:.0f}% below every price "
                        f"it has traded (low ${_fmt_price(rng[0])})")
    conf, dirn = sv.get('confirm'), sv.get('direction')
    if conf and dirn in ('up', 'down'):
        # Compare the entry against the stop as it stood ON the entry, which is what
        # `breakInvalidation` freezes. A live `invalidation` is a trendline read at the latest
        # candle, so on a descending channel it walks down with the line and crosses below a
        # short's entry once the break has paid — a trailing stop past breakeven, not a fault.
        # Against the live level this branch fired twice across 348 confirmed setups (ASTS,
        # LHX) and was wrong both times. Comparing it to price instead is a different test and
        # a worse one: it flags every `atRisk` setup, which is the stage that already says so.
        entry_stop = sv.get('breakInvalidation') or inv
        if (entry_stop > conf) if dirn == 'up' else (entry_stop < conf):
            return 'dead', (f"${_fmt_price(entry_stop)} sits on the winning side of the "
                            f"${_fmt_price(conf)} entry")
        tgt = sv.get('target')
        # A down setup's target belongs below its entry and an up setup's above it. SMCI's
        # weekly rising wedge broke down at $31.43 and projected $37.31 — a short aiming
        # higher than it sold. The ratio test alone cannot see this, since it takes the
        # absolute distance and reads the setup as merely poor rather than impossible.
        if tgt and ((tgt > conf) if dirn == 'down' else (tgt < conf)):
            return 'dead', (f"target ${_fmt_price(tgt)} is on the wrong side of the "
                            f"${_fmt_price(conf)} entry for a {dirn} setup")
        # Reward:risk needs a **stop**, and an invalidation is not one — RULEBOOK.md
        # records that it marks a trend change, so a ratio taken from it is between two
        # numbers that do not form a trade. `profileStop` is the only stop on a row that
        # both is a price the stock actually traded and does not walk with its trendline.
        #
        # Measured against the setups verified by hand, the new denominator is the better
        # one and the 1.0 threshold survives it: of 43, exactly one flips from pass to
        # fail (INTC's weekly falling wedge, 1.24 → 0.55), while AMKR's weekly ascending
        # channel goes 0.79 → 1.90 and CAT's 0.77 → 1.10 — both setups confirmed correct
        # by hand and flagged by the old test. It was failing the calls that were right.
        #
        # Where there is no `profileStop` the setup is not tested at all (182 of 412).
        # No stop means no reward:risk; substituting a level that is not a stop is how
        # the wrong number got here in the first place.
        stop = sv.get('profileStop')
        risk = abs(stop - conf) if stop else 0
        if tgt and stop and risk > 0:
            rr = abs(tgt - conf) / risk
            if rr < MIN_RR:
                return 'wide', (f"reward:risk {rr:.2f}x — target ${_fmt_price(tgt)} is nearer than "
                                f"the ${_fmt_price(stop)} profile stop, so being right pays less "
                                f"than being wrong costs")
    return None


def dead_stops(text):
    """Setups whose invalidation is not a usable price.

    Rows are (ticker, label, pattern, timeframe, stage, severity, reason, auto).
    """
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        price, tk = main.get('price'), main.get('ticker')
        rng = traded_range(tk) if tk else None
        for label, sv, pos in _setups(e):
            fault = stop_fault(sv, price, rng)
            if not fault:
                continue
            sev, why = fault
            auto = bool(main.get('auto')) or bool(sv.get('auto'))
            out.append((tk, label, sv.get('pattern') or main.get('pattern'),
                        sv.get('timeframe') or main.get('timeframe'),
                        sv.get('stage'), sev, why, auto))
    return out


def drop_dead_stops(apply=False, path=None):
    """Remove auto-detected setups whose invalidation is not a price; list the rest.

    Same policy as drop_thin: the hidden machine-drawn ones go quietly because a rescan
    would redraw them anyway, while a main setup or anything posted by hand is listed for
    review — replacing a call someone made is a decision, not a clean-up. Only 'dead'
    faults are dropped; a merely wide stop is a judgement call and is reported, never cut.
    """
    with open(path or WATCHLIST_FILE) as fh:
        text = fh.read()
    cuts, dropped, review = [], [], []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        t_, price = main['ticker'], main.get('price')
        rng = traded_range(t_)
        keep_alt, stored, hit = e['alt'], [], []
        for label, sv, pos in _setups(e):
            fault = stop_fault(sv, price, rng)
            bad = bool(fault)
            auto = bool(main.get('auto')) or bool(sv.get('auto'))
            if bad and (label == 'main' or not auto):
                review.append(f"{t_} ({label}, {sv.get('timeframe')} {sv.get('pattern')}): {fault[1]}")
                bad = False
            if '_span' in pos:
                (hit if bad else stored).append(pos)
            elif bad and label.endswith(' alt'):
                keep_alt = None
                hit.append(pos)
        if not hit:
            continue
        alt_auto = bool(keep_alt and keep_alt.get('auto', (0, 0, None))[2])
        if keep_alt is None and e['alt'] is not None and stored:
            tf = e['alt']['timeframe'][2] if 'timeframe' in e['alt'] else main.get('timeframe')
            keep_alt = next((p for p in stored if (p['timeframe'][2] if 'timeframe' in p else main.get('timeframe')) == tf), None)
            if keep_alt is not None:
                stored.remove(keep_alt)
                alt_auto = True
        for pos in hit:
            dropped.append(f"{t_} ({pos.get('timeframe', (0, 0, None))[2]} "
                           f"{pos.get('pattern', (0, 0, main.get('pattern')))[2]})")
        a, b = e['span']
        cuts.append((a, b + 1, rebuild_entry(text, e, e['fields'], keep_alt, stored,
                                             bool(main.get('auto')), alt_auto)))
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    if apply and new_text != text:
        with open(path or WATCHLIST_FILE, 'w') as fh:
            fh.write(new_text)
    return dropped, review


# ── Contradicted setups ──
#
# The detector draws every pattern it finds, so a stock that broke down and then broke
# back up carries both readings: NVO held a daily ascending channel confirmed down on
# Nov 19 (confirm $39.32) beside a daily descending channel confirmed UP on Nov 25
# (confirm $40.57), with price at $41.07 -- back above the first break and 0.2% from its
# invalidation. The row led with the bearish one. A newer break the other way, on the same
# chart, with price back past the older break's confirm, is the chart saying the older
# reading is over; keeping it on the row is the row contradicting itself.
#
# Three conditions keep this from firing on readings that merely disagree:
# - same timeframe: a weekly and a daily setup pointing opposite ways differ by horizon
#   (the AMKR lesson), they do not contradict;
# - the newer break is a drawn pattern, not a candle -- one hammer does not overturn a
#   channel -- and it is still working (price on its side of its own confirm);
# - the older break is undone: price is back past its confirm.
# Neither break has to be anywhere near its invalidation; that is a symptom, not the test.
CONTRA_STAGES = ('confirmed', 'retest', 'atRisk')


def _past_confirm(sv, price):
    """True when price is back past this setup's confirm, against its direction."""
    c = sv.get('confirm')
    if c is None or price is None:
        return False
    return price > c if sv.get('direction') == 'down' else price < c


def contradicted_setups(text):
    """Rows (ticker, label, setup, by_label, by_setup, auto, checked) for every live broken
    setup a newer opposite break on the same timeframe has overtaken."""
    from pattern_detect import is_candle
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        tk, price = main.get('ticker'), main.get('price')
        live = []
        for label, sv, pos in _setups(e):
            if sv.get('dormant') or sv.get('stage') not in CONTRA_STAGES or sv.get('direction') not in ('up', 'down'):
                continue
            live.append((label, sv, pos))
        for label, sv, pos in live:
            tf = sv.get('timeframe') or main.get('timeframe')
            if not _past_confirm(sv, price):
                continue
            newer = [(lb, nv) for lb, nv, _ in live
                     if (nv.get('timeframe') or main.get('timeframe')) == tf
                     and nv.get('direction') != sv.get('direction')
                     and (nv.get('stageDate') or '') > (sv.get('stageDate') or '')
                     and not is_candle(nv.get('pattern') or main.get('pattern'))
                     and not _past_confirm(nv, price)]
            if not newer:
                continue
            by_label, by = max(newer, key=lambda x: x[1].get('stageDate') or '')
            auto = bool(main.get('auto')) or bool(sv.get('auto'))
            out.append((tk, label, sv, by_label, by, auto, bool(main.get('checkedOn'))))
    return out


def drop_contradicted(apply=False, path=None):
    """Remove machine-drawn setups a newer opposite break has overtaken; list the rest.

    Unlike drop_dead_stops this reaches the main slot, because that is where the case that
    prompted it sat: the overtaken reading is replaced by the break that overtook it, which
    is the row's current read. A setup posted by hand, or anything on a row someone checked
    (`checkedOn`), is listed and left -- closing a call someone made is theirs to do.
    """
    with open(path or WATCHLIST_FILE) as fh:
        text = fh.read()
    hits = {}
    review, dropped = [], []
    for tk, label, sv, by_label, by, auto, checked in contradicted_setups(text):
        what = (f"{tk} ({label}, {sv.get('timeframe')} {sv.get('pattern')} {sv.get('direction')}, "
                f"{sv.get('stage')} {sv.get('stageDate')}) overtaken by {by.get('pattern')} "
                f"{by.get('direction')} confirmed {by.get('stageDate')}")
        if not auto or checked:
            review.append(what)
        else:
            hits.setdefault(tk, {})[label] = by_label
            dropped.append(what)
    cuts = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        drop = hits.get(main['ticker'])
        if not drop:
            continue
        keep_main, keep_alt, stored, by_pos = e['fields'], e['alt'], [], {}
        for label, sv, pos in _setups(e):
            by_pos[label] = pos
            if label in drop:
                if label == 'main':
                    keep_main = None
                elif label.endswith(' alt'):
                    keep_alt = None
            elif '_span' in pos:
                stored.append(pos)
        if keep_main is None:
            # The break that overtook the main takes its place; failing that, the second
            # setup, then the first live stored one.
            promote = by_pos.get(drop['main'])
            if promote is None or promote is keep_main or drop.get(drop['main']) is not None:
                promote = keep_alt or next((p for p in stored if not p.get('dormant', (0, 0, None))[2]), None)
            if promote is None:
                review.append(f"{main['ticker']}: main overtaken, but nothing left to hold the row")
                dropped = [d for d in dropped if not d.startswith(main['ticker'] + ' ')]
                continue
            if promote is keep_alt:
                keep_alt = None
            elif promote in stored:
                stored.remove(promote)
            keep_main = promote
        if keep_alt is None and e['alt'] is not None:
            keep_alt = next((p for p in stored if not p.get('dormant', (0, 0, None))[2]), None)
            if keep_alt is not None:
                stored.remove(keep_alt)
        alt_auto = bool(keep_alt is not None and keep_alt.get('auto', (0, 0, None))[2])
        a, b = e['span']
        cuts.append((a, b + 1, rebuild_entry(text, e, keep_main, keep_alt, stored,
                                             bool(main.get('auto')), alt_auto)))
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    if apply and new_text != text:
        with open(path or WATCHLIST_FILE, 'w') as fh:
            fh.write(new_text)
    return dropped, review


STRANDED_STOP = 0.40        # ...and an invalidation at least this far from price


def _closing_in(ticker, sv, tf, price, tgt, back=40):
    """Has price moved toward this setup's target over the last `back` sessions?

    None when the daily chart cannot answer -- missing, too short, unreadable. Both callers
    use this to WITHHOLD a report ("still travelling, so not failed / not stranded"), so a
    False on no evidence is the filter failing open in the one direction that costs
    something: it reports a working setup as a dead one. CRWV was exactly that. Its daily
    file was never fetched (see `chart_timeframes`), so this returned False, and a weekly
    channel 92% of the way to its target -- price 80.56 at the break, 43.66 now, target
    38.98 -- was listed under 💀 as a setup that had failed.

    Note it reads the DAILY chart whatever `tf` the setup is drawn on, which is deliberate:
    the question is where the stock has gone lately, not what its own timeframe has closed.
    """
    try:
        import pattern_lines as _pl
        b = _pl.load_bars(ticker, 'daily')
        if not b or len(b['c']) <= back:
            return None
        then = b['c'][-1 - back]
    except Exception:
        return None
    return (price < then) if tgt < price else (price > then)


def failing_setups(text):
    """Confirmed setups whose price has closed past `profileStop` and followed through.

    The ledger's own fail rule tests the invalidation, which is a trendline read at the
    latest candle — on a confirmed break that line keeps moving the way the break went, so
    it outruns price and the rule can never fire. Replayed across 348 confirmed setups,
    exactly **6** have ever closed past their own invalidation line since the break and
    **none** of those got the follow-through. That is why the ledger holds 351 confirmed
    calls and 1 marked `failed`: not a 99.7% hit rate, a stop nothing can reach.

    `profileStop` can be reached, because it is a price the stock actually traded. Using
    it as a second, independent path to failure — a close past it, then a follow-through
    beyond that candle — flags 22 setups against the frozen stop's 54. The frozen stop was
    not chosen despite firing more: price has already traded through it on 141 of 319
    setups the ledger still shows as live, against 50 of 230 for this one, so most of
    those 54 would be false closes.

    This only ever **reports**. 13 of the 22 hold a visible slot, MSFT, AMZN and TSLA
    mains among them, and closing a call someone is reading is a decision rather than a
    clean-up. Rows are (ticker, label, pattern, timeframe, stop, hit date, auto, shown).
    """
    import price_profile as pp
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        for label, sv, _pos in _setups(e):
            if sv.get('stage') != 'confirmed' or sv.get('dormant'):
                continue
            stop, d = sv.get('profileStop'), sv.get('direction')
            tf, sd = sv.get('timeframe') or main.get('timeframe'), sv.get('stageDate')
            if not (stop and sd) or d not in ('up', 'down'):
                continue
            bars = pp.load_bars(main['ticker'], tf)
            if not bars or sd not in bars['t']:
                continue
            j = bars['t'].index(sd)
            c, h, l = bars['c'], bars['h'], bars['l']
            past = lambda k: (c[k] < stop) if d == 'up' else (c[k] > stop)
            hit = next((k for k in range(j, len(c)) if past(k)), None)
            if hit is None:
                continue
            if not any(((c[k] < l[hit]) if d == 'up' else (c[k] > h[hit]))
                       for k in range(hit + 1, len(c))):
                continue
            # A setup still travelling toward its target has not failed, whatever a stop
            # touched months ago says. This is the same error `_closing_in` was written for
            # on the stranded list, and ENVA is the same case: its weekly rising wedge
            # confirmed down at $145.08, rallied to $267 — through this stop in April —
            # and is now falling toward its $119.67 target, which the source tool and a
            # human reading of the chart both still call correct.
            # None = the daily chart cannot say. Withhold rather than report a failure on
            # no evidence; the missing chart itself is listed under 🕯.
            if _closing_in(main['ticker'], sv, tf, main.get('price'), sv.get('target')) is not False:
                continue
            out.append((main['ticker'], label, sv.get('pattern') or main.get('pattern'), tf,
                        stop, bars['t'][hit], bool(sv.get('auto')),
                        label == 'main' or label.endswith('alt')))
    return out


# ── Reward to target: what is left to be made from here ──

# A placeholder is a row holding a slot, not a reading.
PLACEHOLDER = 'No clear pattern'

# Stages that still make a live claim. `target` and `failed` are finished, and `update`
# says the setup came apart and a replacement is owed, so none of the three has a target
# worth measuring against.
LIVE_STAGES = ('forming', 'signal', 'confirmed', 'retest', 'atRisk')


def trade_progress(sv, price, trend=None):
    """What the setup projected, how much of it price has already taken, and what is left.

    Returns a dict, or None when the setup carries no measurable pair:

      entry    the signal level — where the move starts being measured
      target   where it ends
      move     |target - entry| / entry, the whole projection as a fraction of the entry
      done     how far price has come along that span, 1.0 at the target
      left     1 - done, the share of the trade still on the table
      reward   |target - price| / price, what is left in today's money

    **Measured from the signal, not the invalidation.** The invalidation marks a trend
    change rather than a trade stop (RULEBOOK.md), so a span taken from it is not a trade
    and a ratio against it is not reward:risk. The signal is where the setup started
    saying something, which makes signal → target the move it actually projected and
    signal → price the part of it that has already happened.

    `done` can exceed 1 (price past the target) or go negative (price back behind the
    signal), and both are informative: the first is a call that should have closed, the
    second a setup that has given back everything it made.
    """
    if not price or price <= 0:
        return None
    d = sv.get('direction')
    if d == 'both':
        # An either-direction setup has not chosen a side, so the trend picks one.
        if trend == 'up':
            d, entry, target = 'up', sv.get('breakUp'), sv.get('goalUp')
        elif trend == 'down':
            d, entry, target = 'down', sv.get('breakDown'), sv.get('goalDown')
        else:
            return None
    elif d in ('up', 'down'):
        target = sv.get('target')
        # `signal` is the level the setup first spoke at. A forming setup can carry only
        # a confirm, and a confirmed one only a signal, so either stands in for the other.
        entry = sv.get('signal') if sv.get('signal') is not None else sv.get('confirm')
    else:
        return None
    if target is None or not entry or entry <= 0:
        return None
    span = target - entry
    if span == 0:
        return None
    done = (price - entry) / span
    return {'dir': d, 'entry': entry, 'target': target,
            'move': abs(span) / entry, 'done': done, 'left': 1 - done,
            'reward': (target - price) / price if d == 'up' else (price - target) / price}


# ── Bullish setups waiting on the turn ──

# How near a trigger has to be before the setup is worth queuing. A reversal takes price
# up through a level; one 40% away needs the turn to have happened already, which is the
# pre-trigger form of the 📐 caveat (COHR's weekly wedge reads the best reward on the
# ledger and its trigger sits +44.7% away).
REACHABLE = 0.15

# How stale a turn-up dot may be and still count as "this is turning". The Pine confirms a
# pivot CONFIRM bars after the fact, so a dot is three bars late before anyone sees it.
TURN_FRESH = 30


def bottoming(ticker, timeframe='daily'):
    """What the mean-reversion and trend indicators say about this stock bottoming.

    Returns None where there are no candles. `turnUpAgo` is how many bars back the last
    confirmed turn-up pivot in z sits — the Pine's own "being stretched is not a signal;
    rolling over is", so a recent dot is the evidence and a deep z alone is not.
    """
    try:
        import reversion as _rv
        import matrix_state as _ms
    except ImportError:
        return None
    bars = _rv.load(ticker, timeframe)
    if not bars:
        return None
    s = _rv.stats(bars)
    if not s:
        return None
    mb = _ms.load(ticker, timeframe)
    st = _ms.state(mb) if mb else None
    up, dn = s.get('lastTurnUp'), s.get('lastTurnDown')
    return {'z': s['z'], 'halfLife': s['halfLife'], 'hurst': s['hurst'],
            'reverting': s['hurst'] is None or s['hurst'] < 0.5,
            'gated': s['gated'],
            'turnUpAgo': up[2] if up else None, 'turnUpZ': up[1] if up else None,
            'turnDownAgo': dn[2] if dn else None, 'turnDownZ': dn[1] if dn else None,
            'matrix': st['trend'] if st else None,
            'vsMa': st['priceVsMa'] if st else None}


def price_asof(text):
    """(date, days_old) for the newest stored price in the ledger, or (None, None).

    Both rankings are read off `price` / `priceDate`, which the daily job writes from the
    regular-session close. Nothing here sees pre-market, deliberately — an intraday print
    must not re-label a setup — so a gap moves the real board before the run does. MELI
    ranked second on the bullish queue and was taken out of it by a 10% pre-market gap
    through its own invalidation, on prices two days old. The header says how old they are
    so the list is never read as live.
    """
    dates = []
    for e in parse_watchlist(text):
        d = e['fields'].get('priceDate')
        if d and d[2]:
            dates.append(d[2])
    if not dates:
        return None, None
    newest = max(dates)
    try:
        # `datetime` here is the class, not the module: datetime.date is an unbound
        # method and calling it raises TypeError, which this used to swallow into a
        # silent "no age". `_date` is the one the module imports for this.
        d0 = _date(*(int(x) for x in newest.split('-')))
        return newest, (_now_et().date() - d0).days
    except (ValueError, TypeError):
        return newest, None


def _asof_line(text):
    """One line on how stale the prices these rankings read are."""
    when, age = price_asof(text)
    if not when:
        return "Prices: none stored."
    if age is None:
        return f"Prices as of {when} (regular-session close; pre-market is never read)."
    how = "today's close" if age == 0 else f"{age} day{'s' if age != 1 else ''} old"
    warn = "  ⚠ a gap since then reorders this before the daily run does." if age and age >= 1 else ""
    return f"Prices as of {when} — {how}; pre-market is never read.{warn}"


def _is_bottoming(b, fresh=TURN_FRESH):
    """Is this stock actually turning, or merely cheap?

    Three conditions, and the Pine's own reasoning behind each. **z below its mean**: there
    has to be something to revert *from*. **A confirmed turn-up pivot inside `fresh`
    bars**: "being stretched is not a signal; rolling over is" — price can stay stretched
    far longer than it looks sustainable, so the dot is the evidence and a deep z alone is
    not. **A reverting regime** (Hurst < 0.5): fading a trending series is how you get run
    over.

    `gated` disqualifies too. The Pine hides its dots when the half-life exceeds the
    lookback, on the grounds that a series which will not come halfway back inside the
    window being measured is not one to fade — VZ's half-life reads 5602 bars. Honouring
    the gate here keeps this list agreeing with the panel you read it against.
    """
    if not b or b.get('z') is None or b.get('turnUpAgo') is None:
        return False
    return (b['z'] < 0 and b['turnUpAgo'] <= fresh
            and b['reverting'] and not b['gated'])


def _bottoming_miss(b, fresh=TURN_FRESH):
    """Why a stock that looks like it is turning fails `_is_bottoming` — or None.

    Only for the ones with a *fresh, deep* turn, which is the shape where the filter
    dropping them is worth seeing. IREN is the case: z −2.45 with a turn-up three bars
    ago, the strongest bottoming reading on the board, and the Hurst gate refuses it as
    trending. The gate is right about what it measures — fading a trending series is how
    you get run over — but a falling wedge is not a fade: the break is the trade and the
    trend's strength is part of the pattern. So this is a counter-trend entry rather than
    a mean-reversion one, which is a thing to know about a row, not a reason to hide it.

    Returns a short reason, never a verdict; these print under their own heading.
    """
    if not b or b.get('z') is None or b.get('turnUpAgo') is None:
        return None
    if b['z'] >= -1.0 or b['turnUpAgo'] > 10:
        return None                      # not a strong enough reading to argue about
    if _is_bottoming(b, fresh):
        return None
    if b['gated']:
        return "half-life past the lookback — the panel hides its dots here"
    if not b['reverting']:
        return "Hurst says trending: the bounce is counter-trend, not a fade"
    return None


def reversal_setups(text, include_auto=False, reach=REACHABLE, bottoming_only=True):
    """Upward setups positioned for a turn, with the evidence on whether the stock is turning.

    Rows are dicts. The ledger question is "which bullish readings are ready", so this
    keeps the ones whose trigger price can still be reached and reports, for each, what
    `reversion.py` and `matrix_state.py` say about the stock bottoming. It decides
    nothing: a turn-up dot is three bars late by construction and the indicators are
    evidence to read beside the chart, not a signal to act on.
    """
    out = []
    tall = {(r[0], r[1]) for r in geometry_faults(text)}
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        price, trend = main.get('price'), main.get('trend')
        for i, (label, sv, _pos) in enumerate(_setups(e)):
            if sv.get('dormant') or i > 1:
                continue
            pattern = sv.get('pattern') or main.get('pattern')
            if pattern == PLACEHOLDER or sv.get('stage') not in LIVE_STAGES:
                continue
            auto = bool(main.get('auto')) or bool(sv.get('auto'))
            if auto and not include_auto:
                continue
            pg = trade_progress(sv, price, trend)
            if pg is None or pg['dir'] != 'up' or pg['reward'] <= 0:
                continue
            to_trigger = (pg['entry'] - price) / price
            if to_trigger > reach:
                continue
            out.append({'ticker': main['ticker'], 'label': label, 'pattern': pattern,
                        'timeframe': sv.get('timeframe') or main.get('timeframe'),
                        'stage': sv.get('stage'), 'price': price, 'trend': trend,
                        'rsi': main.get('rsi'), 'auto': auto,
                        'tall': (main['ticker'], label) in tall,
                        'trigger': pg['entry'], 'target': pg['target'],
                        'toTrigger': to_trigger, 'reward': pg['reward'],
                        'move': pg['move'], 'done': pg['done'],
                        'triggered': pg['done'] > 0,
                        'bot': bottoming(main['ticker'])})
    if bottoming_only:
        for r in out:
            r['nearMiss'] = _bottoming_miss(r['bot'])
        out = [r for r in out if _is_bottoming(r['bot']) or r['nearMiss']]
    # Nearest trigger first: at a turn, what matters is which levels price reaches soonest.
    out.sort(key=lambda r: (abs(r['toTrigger']), -r['reward']))
    return out


def print_reversal(rows, top=25, asof=None):
    """The bullish queue, with the bottoming evidence beside each row."""
    if not rows:
        print("Nothing qualifies: no upward setup has a reachable trigger on a stock that is"
              " turning.\n  `--all-setups` drops the bottoming filter and shows every"
              " reachable trigger.")
        return
    print(f"{len(rows)} upward setup(s) with a reachable trigger, nearest first.")
    if asof:
        print(asof)
    print()
    print(f"  {'':8}{'stock':<7}{'tf':<8}{'pattern':<20}{'stage':<9}"
          f"{'price':>9} {'trigger':>9} {'target':>9}  {'rwd':>6}  {'z':>6} {'turn':>6} {'regime':<10} matrix")
    near = [r for r in rows if r.get('nearMiss')]
    rows = [r for r in rows if not r.get('nearMiss')]
    for r in rows[:top]:
        b = r['bot'] or {}
        z = f"{b['z']:.2f}" if b.get('z') is not None else '--'
        turn = (f"{b['turnUpAgo']}b" if b.get('turnUpAgo') is not None else '--')
        regime = ('reverting' if b.get('reverting') else 'trending') if b else '--'
        mark = '→' if r['triggered'] else ' '
        print(f"  {r['toTrigger'] * 100:+6.1f}% {mark}{r['ticker']:<7}{str(r['timeframe']):<8}"
              f"{str(r['pattern']):<20}{str(r['stage']):<9}"
              f"{'$' + _fmt_price(r['price']):>9} {'$' + _fmt_price(r['trigger']):>9}"
              f" {'$' + _fmt_price(r['target']):>9}  {r['reward'] * 100:5.1f}%"
              f"  {z:>6} {turn:>6} {regime:<10} {b.get('matrix') or '--'}"
              + ("  📐" if r['tall'] else "") + ("  (auto)" if r['auto'] else ""))
    if len(rows) > top:
        print(f"  ... and {len(rows) - top} more")
    print("\n  A negative trigger distance means price is already past it (→ = the move has"
          " started).\n  z = mean-reversion score, turn = bars since the last confirmed turn-up"
          " pivot\n  (three bars late by construction). Evidence to read beside the chart,"
          " not a signal.")
    if near:
        print(f"\nStretched and turning, but the filter refuses them ({len(near)}) —"
              " worth your own read:")
        for r in near:
            b = r['bot'] or {}
            print(f"  {r['toTrigger'] * 100:+6.1f}%  {r['ticker']:<6}{str(r['timeframe']):<8}"
                  f"{str(r['pattern']):<20}{str(r['stage']):<9} rwd {r['reward'] * 100:5.1f}%"
                  f"  z {b['z']:+.2f}  turn {b['turnUpAgo']}b")
            print(f"           {r['nearMiss']}")


def _aligns(direction, trend):
    """'with' / 'flat' / 'against' — how the stock's trend reads for this direction.

    A flat trend is neither: demoting on "not moving" retires setups that are merely
    waiting, which RULEBOOK.md records as the ENVA mistake. It sorts below the aligned
    ones rather than out of the list.
    """
    if trend not in ('up', 'down'):
        return 'flat'
    return 'with' if trend == direction else 'against'


def reward_rank(text, shown_only=True, include_auto=False):
    """Every live setup ranked by the move left from today's price to its target.

    Rows are (reward, ticker, label, pattern, timeframe, stage, price, target, direction,
    trend, align, auto, rsi, tall, progress) — `progress` being `trade_progress`'s dict,
    which carries the signal→target move and how much of it is already gone. Sorted by
    the reward left from today's price, best first.

    `shown_only` keeps it to the two setups a row displays, which is what the ledger is
    read on; the stored ones are corroboration and do not hold a slot.

    **`tall` is the caveat this metric cannot do without.** Ranked raw, the biggest rewards
    are the biggest drawings: of the 102 trend-aligned setups, the 13 whose geometry
    `geometry_faults` flags carry a median 40.7% against 20.6% for the rest, and 5 of the
    top 10 are flagged. CLAUDE.md reads a tall drawing as a *horizon* label rather than a
    defect — a multi-year channel is wide because the stock has multiplied since it began —
    so these are the rows whose targets will not resolve this quarter. The reward is real
    and the wait is long, and the ranking says nothing about the second unless it is
    marked.
    """
    tall = {(r[0], r[1]) for r in geometry_faults(text)}
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        price, trend = main.get('price'), main.get('trend')
        rsi = main.get('rsi')
        stock_auto = bool(main.get('auto'))
        for i, (label, sv, _pos) in enumerate(_setups(e)):
            if shown_only and i > 1:          # main + alt are the row
                continue
            if sv.get('dormant'):
                continue
            pattern = sv.get('pattern') or main.get('pattern')
            if pattern == PLACEHOLDER:
                continue
            if sv.get('stage') not in LIVE_STAGES:
                continue
            auto = stock_auto or bool(sv.get('auto'))
            if auto and not include_auto:
                continue
            pg = trade_progress(sv, price, trend)
            if pg is None:
                continue
            d = pg['dir']
            out.append((pg['reward'], main['ticker'], label, pattern,
                        sv.get('timeframe') or main.get('timeframe'), sv.get('stage'),
                        price, pg['target'], d, trend, _aligns(d, trend), auto, rsi,
                        (main['ticker'], label) in tall, pg))
    out.sort(key=lambda r: -r[0])
    return out


PENDING_STAGES = ('forming', 'signal')


def _done_text(pg, stage):
    """How much of the signal→target move price has taken, in words where a number misleads.

    A *forming* setup has not signalled, so price sitting behind the signal is the setup
    working as intended rather than a move given back — "-97% done" on FTNT says only that
    the trigger is most of a move away. The same reading on a *confirmed* setup is the
    break undone, which is the condition `SLOT_UNDONE` and the "Break undone %" chip exist
    for. Same arithmetic, opposite meaning, so the stage decides the wording.
    """
    done = pg['done']
    if done < 0:
        return "not triggered" if stage in PENDING_STAGES else "break undone"
    if done > 1:
        return "past target"
    return f"{done * 100:.0f}% travelled"


def _reward_line(row):
    """One ranked setup: what is left from here, and how much of the move is already gone."""
    (reward, tk, _lb, pat, tf, stage, price, target, d,
     trend, _al, auto, rsi, tall, pg) = row
    arrow = '↑' if d == 'up' else '↓'
    return (f"  {reward * 100:6.1f}%  {tk:<6} {str(tf):<7} {str(pat):<20} {str(stage):<9}"
            f" ${_fmt_price(price)} {arrow} ${_fmt_price(target)}"
            f"  {pg['move'] * 100:3.0f}% move, {_done_text(pg, stage):<13}"
            f"  RSI {rsi if rsi is not None else '--':>4}"
            + ("  📐" if tall else "") + ("  (auto)" if auto else ""))


def print_reward_rank(rows, top=20, asof=None):
    """The ranking, trend-aligned setups first.

    The leading number is what is left from today's price. The middle pair is the trade
    itself — the whole signal→target move, and how much of it price has already taken.
    A setup showing 80% done has had its move and is a watch, not an entry.
    """
    if asof:
        print(asof)
    buckets = [('with', 'Trend agrees'), ('flat', 'Trend flat'), ('against', 'Trend against')]
    for key, heading in buckets:
        part = [r for r in rows if r[10] == key and r[0] > 0]
        if not part:
            continue
        print(f"\n{heading} ({len(part)}):")
        for row in part[:top]:
            print(_reward_line(row))
        if len(part) > top:
            print(f"  ... and {len(part) - top} more")
        flagged = sum(1 for r in part[:top] if r[13])
        if flagged:
            print(f"  📐 = {flagged} of these {min(top, len(part))} are long-horizon drawings"
                  " (geometry_faults): the reward is real, the wait is not this quarter.")
    spent = [r for r in rows if r[0] <= 0]
    if spent:
        print(f"\nTarget already passed ({len(spent)}) — nothing left to make, these should close:")
        for row in spent[:12]:
            print(_reward_line(row))
        if len(spent) > 12:
            print(f"  ... and {len(spent) - 12} more")


def stale_bars(text, bars_dir=None):
    """[(ticker, timeframe, last candle, days behind)] for candle files the ledger has outrun.

    `write_chart_bars` fetches per symbol AND per timeframe, and reports what failed -- but a
    failure leaves the previous file in place, and every reader downstream trusts it. On the
    first run 15 of 173 daily files were up to 12 days behind while the same stocks' weekly
    files were current, so the gap had been invisible in a report that only ever listed the
    night's own failures.

    **Most of those were never fetched rather than failed**, which is why listing the night's
    failures found nothing: `chart_timeframes` asked only for the timeframes a stock had
    setups on, so a chart stopped being refreshed the day its last setup on that timeframe
    was reslotted away. Fixed there on 2026-11-06 by always requesting ALWAYS_CHARTED. What
    is listed here now is the real thing the docstring always claimed -- a fetch that was
    asked for and did not land, as RDDT weekly was.

    NOW is what it costs: its daily chart stopped on 2026-10-26 at $158.19, four sessions
    before the week that closed it at $105.12, and the detector read that chart as a bullish
    falling wedge confirming at $139.32 while the stock traded at $108.81. `bars_current` in
    pattern_detect refuses to draw on one of these; this says which they are.
    """
    import pattern_detect as _pd
    bars_dir = bars_dir or BARS_DIR
    out = []
    for e in parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk, pdte = m.get('ticker'), m.get('priceDate')
        if not tk or not pdte:
            continue
        # ALWAYS_CHARTED whatever the stock's setups are: those are the timeframes
        # `chart_timeframes` requests for every stock, so those are the ones whose failure
        # has to be visible here. Checking only 'daily' plus the setups' own timeframes left
        # a failed weekly fetch unreportable on the ~30 stocks carrying no weekly setup --
        # the same invisibility this list exists to end, half of it still open.
        tfs = set(ALWAYS_CHARTED) | {(s.get('timeframe') or m.get('timeframe')) for _, s, _ in _setups(e)}
        for tf in sorted(t for t in tfs if t):
            path = os.path.join(bars_dir, f'{tk}_{tf}.json')
            if not os.path.exists(path):
                out.append((tk, tf, None, None))
                continue
            try:
                with open(path) as fh:
                    b = json.load(fh)
            except Exception:
                out.append((tk, tf, None, None))
                continue
            if not b.get('t') or _pd.bars_current(b, tf, pdte):
                continue
            try:
                lag = (_date.fromisoformat(pdte) - _date.fromisoformat(b['t'][-1])).days
            except ValueError:
                lag = None
            out.append((tk, tf, b['t'][-1], lag))
    return sorted(out, key=lambda r: (-(r[3] or 0), r[0]))


def stranded_setups(text):
    """Confirmed setups whose break is undone and whose invalidation cannot reach price.

    Rows are (ticker, label, pattern, timeframe, stageDate, price, confirm, undone, stop, auto).
    """
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        price = main.get('price')
        for label, sv, _pos in _setups(e):
            if sv.get('stage') != 'confirmed':
                continue
            inv, conf, d = sv.get('invalidation'), sv.get('confirm'), sv.get('direction')
            tgt, tf = sv.get('target'), sv.get('timeframe') or main.get('timeframe')
            if not (price and inv and conf) or d not in ('up', 'down'):
                continue
            undone = (price - conf) / conf if d == 'down' else (conf - price) / conf
            stop = abs(price - inv) / price
            if undone < STRANDED_UNDONE or stop < STRANDED_STOP:
                continue
            # Both tests above are snapshots, and a snapshot cannot tell a setup that was
            # abandoned from one whose price overshot the wrong way and is now coming back.
            # ENVA's weekly rising wedge confirmed down at $145.08, rallied to $267, and is
            # $165.07 falling: 14% above the confirm, so it read stranded, while in fact it
            # is heading for its $119.67 target. A setup still travelling toward its target
            # is not stranded whatever the snapshot says.
            if tgt is not None and _closing_in(main['ticker'], sv, tf, price, tgt) is not False:
                continue
            out.append((main['ticker'], label, sv.get('pattern') or main.get('pattern'),
                        sv.get('timeframe') or main.get('timeframe'), sv.get('stageDate'),
                        price, conf, undone, stop, bool(main.get('auto')) or bool(sv.get('auto'))))
    return out


def thin_setups(text):
    """Every stored setup whose target sits inside MIN_ROOM of its confirmation level.

    Rows are (ticker, label, pattern, timeframe, stage, level, target, room, auto).
    """
    out = []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        for label, sv, pos in _setups(e):
            row = _narrowest(sv)
            if row is None or row[0] >= MIN_ROOM:
                continue
            room, level, target = row
            # `auto` is a stock-level flag: a stock marked auto does not repeat it on each
            # stored setup, so either place counts (see CLAUDE.md, "two traps").
            auto = bool(main.get('auto')) or bool(sv.get('auto'))
            out.append((main['ticker'], label, sv.get('pattern') or main.get('pattern'),
                        sv.get('timeframe') or main.get('timeframe'), sv.get('stage'),
                        level, target, room, auto))
    return out


def drop_thin(apply=False, path=None):
    """Remove auto-detected setups with too little room between confirmation and target.

    Only the hidden ones (`more[]`) and a second setup go quietly -- nothing was shown for
    them and nothing is lost, since a rescan would no longer produce them. A thin *main*
    setup, and anything posted by hand, is listed for review instead: those are calls
    someone made, and replacing one is a decision, not a clean-up.
    """
    with open(path or WATCHLIST_FILE) as fh:
        text = fh.read()
    cuts, dropped, review = [], [], []
    for e in parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        t_ = main['ticker']
        keep_alt, stored, hit = e['alt'], [], []
        for label, sv, pos in _setups(e):
            room = setup_room(sv)
            thin = room is not None and room < MIN_ROOM
            auto = bool(main.get('auto')) or bool(sv.get('auto'))
            if thin and (label == 'main' or not auto):
                review.append(f"{t_} ({label}): {room * 100:.1f}% from confirmation to target"
                              f" — posted by hand, replace it or leave it")
                thin = False
            if '_span' in pos:
                (hit if thin else stored).append(pos)
            elif thin and label.endswith(' alt'):
                keep_alt = None
                hit.append(pos)
        if not hit:
            continue
        alt_auto = bool(keep_alt and keep_alt.get('auto', (0, 0, None))[2])
        if keep_alt is None and e['alt'] is not None and stored:
            # The second setup is a visible slot: promote the best stored one on the same
            # timeframe rather than leaving the stock with one setup, as prune_finished does.
            tf = e['alt']['timeframe'][2] if 'timeframe' in e['alt'] else main.get('timeframe')
            keep_alt = next((p for p in stored if (p['timeframe'][2] if 'timeframe' in p else main.get('timeframe')) == tf), None)
            if keep_alt is not None:
                stored.remove(keep_alt)
                alt_auto = True
        for pos in hit:
            dropped.append(f"{t_} ({pos.get('timeframe', (0, 0, None))[2]} "
                           f"{pos.get('pattern', (0, 0, main.get('pattern')))[2]})")
        a, b = e['span']
        cuts.append((a, b + 1, rebuild_entry(text, e, e['fields'], keep_alt, stored,
                                             bool(main.get('auto')), alt_auto)))
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    if apply and new_text != text:
        with open(path, 'w') as fh:
            fh.write(new_text)
    return dropped, review


def print_watchlist_report(result, missing, apply):
    if NEWS_PAUSED:
        print("\n⏸  News posting is PAUSED (NEWS_PAUSED in pattern_watchlist.py). Stage changes are\n"
              "   still written and the snapshot still moves, so nothing is queued up for later —\n"
              "   changes made while paused get no News item at all. Set it back to False to resume.")
    print(f"\n{'='*72}\nPATTERN WATCHLIST ({os.path.relpath(WATCHLIST_FILE)})\n")
    mode = "Updated" if apply else "Would update"
    print(f"{mode} {len(result['price_changes'])} watchlist price(s).")
    if result['target_hits']:
        print(f"\n🎯 Target reached ({'marked' if apply else 'would mark'} stage → target):")
        for sym, label, target, d in result['target_hits']:
            print(f"  {sym:<6} {label:<12} target ${_fmt_price(target)}  on {d}")
    if result.get('promoted'):
        print(f"\n➡ Moved forward ({'marked' if apply else 'would mark'} the new stage):")
        for sym, label, was, now, note in result['promoted']:
            print(f"  {sym:<6} {label:<12} {was} → {now:<9} {note}")
    if result['needs_update']:
        print(f"\n🔄 Needs updating ({'marked' if apply else 'would mark'} stage → update):")
        for sym, label, stage, note in result['needs_update']:
            print(f"  {sym:<6} {label:<12} {stage:<8} {note}")
    if result.get('at_risk'):
        print(f"\n⚠ At risk ({'marked' if apply else 'would mark'} stage → atRisk; a follow-through close marks it failed):")
        for sym, label, inv, px in result['at_risk']:
            print(f"  {sym:<6} {label:<12} closed ${px} back past invalidation ${_fmt_price(inv)}")
    if result.get('retested'):
        print(f"\n↩ Retest ({'marked' if apply else 'would mark'} stage → retest; price back on the boundary it broke):")
        for sym, label, inv, px in result['retested']:
            print(f"  {sym:<6} {label:<12} closed ${px} on ${_fmt_price(inv)}")
    if result.get('back_inside'):
        print(f"\n✓ Back inside ({'marked' if apply else 'would mark'} stage → confirmed again):")
        for sym, label, inv, px, back, why in result['back_inside']:
            print(f"  {sym:<6} {label:<12} closed ${px} {why} ${_fmt_price(inv)} → {back}")
    mom = result.get('momentum') or []
    if mom:
        hot = [m for m in mom if m[2] == 'with']
        longs = sorted([m for m in hot if m[3] == 'up'], key=lambda m: -m[1])
        shorts = sorted([m for m in hot if m[3] == 'down'], key=lambda m: m[1])
        against = [m for m in mom if m[2] == 'against']
        print(f"\n🔥 Momentum (daily RSI-{RSI_PERIOD}; ≥{RSI_BULL} bullish, ≤{RSI_BEAR} bearish)")
        if hot:
            print(f"  Actionable now — RSI backs the setup's direction ({len(hot)}):")
            if longs:
                print(f"    ↑ LONG  ({len(longs)}, strongest first)")
                for sym, rsi, _, _ in longs:
                    print(f"        {sym:<6} RSI {rsi:5.1f}")
            if shorts:
                print(f"    ↓ SHORT ({len(shorts)}, weakest first)")
                for sym, rsi, _, _ in shorts:
                    print(f"        {sym:<6} RSI {rsi:5.1f}")
        else:
            print("  Nothing actionable: no setup has RSI behind it today.")
        if against:
            print(f"  Momentum against the setup ({len(against)}) — wait or re-read:")
            print("    " + ", ".join(f"{s} {r:.0f}" for s, r, _, _ in sorted(against, key=lambda m: -m[1])))

    thin = result.get('thin') or []
    if thin:
        print(f"\n📏 Too little room (target within {MIN_ROOM * 100:.0f}% of the confirmation level):")
        for sym, label, pattern, tf, stage, level, target, room, auto in sorted(thin, key=lambda r: r[7]):
            tag = "auto" if auto else "posted"
            print(f"  {sym:<6} {tf:<7} {str(pattern):<20} {str(stage):<9} "
                  f"${_fmt_price(level)} → ${_fmt_price(target)}  {room * 100:4.1f}%  ({tag})")
        print("  Run with --thin to drop the auto-detected ones.")
    geom = result.get('geometry') or []
    if geom:
        print("\n📐 Too tall to draw (hand-posted; the detector would reject these on MAX_HEIGHT —")
        print("   the measured move is arithmetic, not a forecast):")
        for sym, label, pattern, tf, height, start, ratio, tgt in sorted(geom, key=lambda r: -r[6]):
            print(f"  {sym:<6} {tf:<7} {str(pattern):<20} height ${_fmt_price(height)} vs ${_fmt_price(start)} "
                  f"at the start = {ratio * 100:3.0f}% (cap {GEOMETRY_CAP[tf] * 100:.0f}%)  target ${_fmt_price(tgt) if tgt else '—'}")
    stranded = result.get('stranded') or []
    if result.get('stretched'):
        soon = [r for r in result['stretched'] if r[6] is not None and 0 <= r[6] <= STRETCH_SOON]
        if soon:
            print(f"\n⚠ Stretched into a print (RSI past {STRETCH_HI}/{STRETCH_LO} behind the setup's own")
            print("   direction, with earnings inside a week — the move is extended and the print")
            print("   is a plausible trigger for a snap back. A caution, not a reason to fade):")
            for tk, tf, pat, d, rsi, kind, days in soon:
                print(f"  {tk:<6} RSI {rsi:5.1f} {kind:<10} {str(tf):<7} {str(pat):<19} reports in {days}d")
    if result.get('wake'):
        print("\n⏰ Woken as `update` (the break has re-formed, but the shelved levels are the old")
        print("   pattern's — redraw on the current chart, the target especially):")
        for tk, label, tf, pat, d, conf, price in result['wake']:
            print(f"  {tk:<6} {str(tf):<7} {str(pat):<19} back past ${_fmt_price(conf)} at ${_fmt_price(price)}")
    if result.get('dormant'):
        print(f"\n😴 Shelve candidates (confirmed over {DORMANT_AGE}d ago, break >{DORMANT_UNDONE * 100:.0f}% undone,")
        print("   stock trending the other way — valid, but not what the chart says now):")
        for tk, label, tf, pat, d, age, undone, auto in result['dormant']:
            print(f"  {tk:<6} {str(tf):<7} {str(pat):<19} {age}d old, {undone * 100:.0f}% undone" + ("  (auto)" if auto else ""))
        print("  Run `python3 pattern_watchlist.py --dormant --apply` to shelve them.")
    if result.get('dead_stops'):
        dead = [r for r in result['dead_stops'] if r[5] == 'dead']
        wide = [r for r in result['dead_stops'] if r[5] == 'wide']
        if dead:
            print("\n🚫 Stop is not a price (the failure rule can never fire — a sloped line")
            print("   extended past its pattern leaves the range the stock trades in):")
            for tk, label, pat, tf, stage, _sev, why, auto in dead:
                print(f"  {tk:<6} {str(tf):<7} {str(pat):<19} {why}" + ("  (auto)" if auto else ""))
            print("  Run `python3 pattern_watchlist.py --deadstops --apply` to drop the auto ones.")
        if wide:
            print(f"\n📏 Reward:risk under {MIN_RR:.1f}x ({len(wide)} setups) — the target pays less than")
            print("   the stop costs, so the setup is not worth taking even when it is right:")
            for tk, label, pat, tf, stage, _sev, why, auto in wide[:12]:
                print(f"  {tk:<6} {str(tf):<7} {str(pat):<19} {why}" + ("  (auto)" if auto else ""))
            if len(wide) > 12:
                print(f"  ... and {len(wide) - 12} more")
    sq = result.get('stale_quotes') or []
    if sq:
        print(f"\n📵 Quote fetch failed ({len(sq)}) — re-checked against the stored price instead")
        print("   of being skipped. The stage checks ran on the candles already on disk; only the")
        print("   price is a run old. Six stocks sat a day behind in silence before this printed:")
        print("  " + "  ".join(sq))
    stale = result.get('staleBars') or []
    if stale:
        print(f"\n🕯 Stale candle files ({len(stale)}) — the ledger's price has outrun these charts.")
        print("   A failed fetch leaves the old file in place, so every reading drawn on one is")
        print("   drawn on the wrong chart. The detector refuses them (`bars_current`); refresh")
        print("   with `python3 pattern_watchlist.py --bars`. Until 2026-11-06 most of these were")
        print("   not failures at all — `chart_timeframes` only asked for the timeframes a stock")
        print("   had setups on, so a chart stopped being fetched the day its last setup moved:")
        for tk, tf, last, lag in stale:
            if last is None:
                print(f"  {tk:<6} {tf:<8} missing")
            else:
                print(f"  {tk:<6} {tf:<8} last {last}  ({lag} days behind)")
    if stranded:
        print(f"\n🪦 Stranded (break undone by >{STRANDED_UNDONE * 100:.0f}% with an invalidation >{STRANDED_STOP * 100:.0f}% away —")
        print("   nothing can retire these; post a replacement or mark them `update` by hand):")
        for sym, label, pattern, tf, when, price, conf, undone, stop, auto in sorted(stranded, key=lambda r: -r[7]):
            tag = "auto" if auto else "posted"
            print(f"  {sym:<6} {tf:<7} {str(pattern):<20} confirmed {str(when):<12} "
                  f"${_fmt_price(conf)} → ${_fmt_price(price)}  {undone * 100:4.0f}% past, stop {stop * 100:3.0f}%  ({tag})")
    failing = result.get('failing') or []
    if failing:
        print(f"\n💀 Closed past the shelter stop ({len(failing)} setups) — a close past `profileStop`")
        print("   and a follow-through beyond it. The invalidation rule cannot reach these:")
        print("   6 of 348 confirmed setups have ever closed past their own invalidation line,")
        print("   and none followed through. Nothing is marked; mark them `failed` by hand:")
        for sym, label, pattern, tf, stop, when, auto, shown in sorted(failing):
            print(f"  {sym:<6} {str(tf):<7} {str(pattern):<20} stop ${_fmt_price(stop)}"
                  f"  first close past {when}" + ("  (auto)" if auto else "") + ("  SHOWN" if shown else ""))
    reward = [r for r in (result.get('reward') or []) if r[10] == 'with' and r[0] > 0]
    if reward:
        print(f"\n💰 Most left to make, trend agreeing ({len(reward)} setups) — what is still on")
        print("   the table from today's price, with the whole signal→target move beside it and")
        print("   how much of that move price has already taken:")
        for row in reward[:8]:
            print(_reward_line(row))
        print("   📐 = long-horizon drawing. Full list: `python3 pattern_watchlist.py --reward`.")
    if result['review']:
        print("\n⚠ Needs review:")
        for line in result['review']:
            print(f"  {line}")
    if result['news']:
        # `apply` alone is not enough: with NEWS_PAUSED set, an --apply run computes the
        # items and writes none of them, and saying "posted" there sends you looking for
        # entries in newsFeed.ts that are not in it.
        posted = apply and not NEWS_PAUSED
        print(f"\n📰 News feed ({'posted' if posted else 'would post'} {len(result['news'])}"
              + (", paused" if apply and NEWS_PAUSED else "") + "):")
        for it in result['news']:
            print(f"  {it['date']}  {it['title']} — {it['text']}")
    if missing:
        print(f"\nNo watchlist price for: {', '.join(missing)}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Re-check watchlist setups against their stored prices and post status changes to the News feed (no network).")
    ap.add_argument("--apply", action="store_true", help="write changes (default is a dry run)")
    ap.add_argument("--bars", action="store_true", help="only (re)download the chart candles into public/bars/ (network)")
    ap.add_argument("--prune", action="store_true", help="remove finished setups (target reached / failed) and post them to News")
    ap.add_argument("--no-news", action="store_true", help="make no News posts this run (NEWS_PAUSED does the same, persistently)")
    ap.add_argument("--contradicted", action="store_true", help="remove auto-detected setups a newer opposite break on the same timeframe has overtaken")
    ap.add_argument("--thin", action="store_true", help=f"remove auto-detected setups whose target is within {MIN_ROOM * 100:.0f}%% of their confirmation level")
    ap.add_argument("--deadstops", action="store_true", help=f"remove auto-detected setups whose stop is not a price, or whose reward:risk is under {MIN_RR:.1f}x")
    ap.add_argument("--reslot", action="store_true", help="give the two visible slots to the best setups on each stock")
    ap.add_argument("--dedupe", action="store_true", help=f"keep one setup per claim: swap an alt that repeats the main, drop stored setups whose target is within {DUPE * 100:.0f}% of a shown one")
    ap.add_argument("--strip-history", action="store_true", dest="strip_history", help="export every completed call to the labels file, then remove `history` from the ledger")
    ap.add_argument("--cap", action="store_true", help=f"hold every stock to {SETUP_CAP} shown readings, finished rows first (completed calls are exported before they go)")
    ap.add_argument("--reversal", action="store_true", help="bullish setups whose trigger price is within reach, with what the mean-reversion and trend indicators say about the stock bottoming")
    ap.add_argument("--reach", type=float, default=REACHABLE * 100, help="with --reversal: how far the trigger may sit from price, in %% (default {:.0f})".format(REACHABLE * 100))
    ap.add_argument("--reward", action="store_true", help="rank live setups by the move left from today's price to their target, trend-aligned first")
    ap.add_argument("--all-setups", action="store_true", dest="all_setups", help="with --reward: include the stored setups, not just the two a row shows")
    ap.add_argument("--include-auto", action="store_true", dest="include_auto", help="with --reward: let auto-detected (red dot) setups into the ranking")
    ap.add_argument("--top", type=int, default=20, help="with --reward: how many rows per bucket (default 20)")
    ap.add_argument("--dormant", action="store_true", help=f"shelve confirmed breaks older than {DORMANT_AGE}d whose break is >{DORMANT_UNDONE * 100:.0f}% undone against the stock's trend, and wake any whose break has re-formed")
    args = ap.parse_args()
    if args.reversal:
        with open(WATCHLIST_FILE) as fh:
            wl = fh.read()
        rows = reversal_setups(wl, include_auto=args.include_auto,
                               reach=args.reach / 100,
                               bottoming_only=not args.all_setups)
        print_reversal(rows, top=args.top, asof=_asof_line(wl))
        raise SystemExit(0)
    if args.reward:
        with open(WATCHLIST_FILE) as fh:
            wl = fh.read()
        rows = reward_rank(wl, shown_only=not args.all_setups,
                           include_auto=args.include_auto)
        scope = "every stored setup" if args.all_setups else "the two setups each row shows"
        print(f"Reward to target from today's price — {scope}"
              + (", auto included" if args.include_auto else ", hand-checked only") + ".")
        print("Trend is the stock's own `trend`; a setup reading against it is listed last.")
        print_reward_rank(rows, top=args.top, asof=_asof_line(wl))
        raise SystemExit(0)
    if args.reslot:
        moved = reslot_setups(apply=args.apply)
        print(f"{'Reslotted' if args.apply else 'Would reslot'} {len(moved)} stock(s):")
        for line in moved[:25]:
            print(f"  {line}")
        if len(moved) > 25:
            print(f"  ... and {len(moved) - 25} more")
        if moved and not args.apply:
            print("\nRun with --reslot --apply to write them.")
        raise SystemExit(0)
    if args.dedupe:
        swapped, dropped = dedupe_setups(apply=args.apply)
        print(f"{'Swapped' if args.apply else 'Would swap'} {len(swapped)} duplicated alt slot(s):")
        for line in swapped:
            print(f"  {line}")
        print(f"\n{'Dropped' if args.apply else 'Would drop'} {len(dropped)} stored duplicate(s):")
        for line in dropped[:20]:
            print(f"  {line}")
        if len(dropped) > 20:
            print(f"  ... and {len(dropped) - 20} more")
        if (swapped or dropped) and not args.apply:
            print("\nRun with --dedupe --apply to write them.")
        raise SystemExit(0)
    if args.strip_history:
        touched, exported = strip_history(apply=args.apply)
        print(f"Exported {len(exported)} new completed call(s) to {os.path.relpath(COMPLETED_FILE)}.")
        print(f"{'Removed' if args.apply else 'Would remove'} history from {len(touched)} stock(s):")
        for line in touched:
            print(f"  {line}")
        if touched and not args.apply:
            print("\nRun with --strip-history --apply to write it.")
        raise SystemExit(0)
    if args.cap:
        rep, exported = cap_setups(apply=args.apply)
        if exported:
            print(f"Exported {len(exported)} completed call(s) to {os.path.relpath(COMPLETED_FILE)} first.")
        print(f"{'Capped' if args.apply else 'Would cap'} {len(rep)} stock(s):")
        for line in rep:
            print(f"  {line}")
        if rep and not args.apply:
            print("\nRun with --cap --apply to write them.")
        raise SystemExit(0)
    if args.dormant:
        shelved, woken = shelve_dormant(apply=args.apply)
        print(f"{'Shelved' if args.apply else 'Would shelve'} {len(shelved)} setup(s):")
        for line in shelved:
            print(f"  {line}")
        if woken:
            print(f"\n{'Woke' if args.apply else 'Would wake'} {len(woken)}:")
            for line in woken:
                print(f"  {line}")
        if (shelved or woken) and not args.apply:
            print("\nRun with --dormant --apply to write them.")
        raise SystemExit(0)
    if args.deadstops:
        gone, look = drop_dead_stops(apply=args.apply)
        print(f"{'Dropped' if args.apply else 'Would drop'} {len(gone)} setup(s) with an unusable stop"
              f" (not a price, or reward:risk under {MIN_RR:.1f}x)."
              + ("\n  " + "\n  ".join(gone) if gone else ""))
        if look:
            print("\nPosted by hand or holding the row, left alone:")
            for line in look:
                print(f"  {line}")
        if gone and not args.apply:
            print("\nRun with --deadstops --apply to remove them.")
        raise SystemExit(0)
    if args.contradicted:
        gone, look = drop_contradicted(apply=args.apply)
        print(f"{'Dropped' if args.apply else 'Would drop'} {len(gone)} machine-drawn setup(s) a newer opposite break has overtaken."
              + ("\n  " + "\n  ".join(gone) if gone else ""))
        if look:
            print("\nPosted by hand or on a checked row, left alone:")
            for line in look:
                print(f"  {line}")
        if gone and not args.apply:
            print("\nRun with --contradicted --apply to remove them.")
        raise SystemExit(0)
    if args.thin:
        gone, look = drop_thin(apply=args.apply)
        print(f"{'Dropped' if args.apply else 'Would drop'} {len(gone)} thin auto setup(s)."
              + ("\n  " + "\n  ".join(gone) if gone else ""))
        if look:
            print("\nPosted by hand, left alone:")
            for line in look:
                print(f"  {line}")
        if gone and not args.apply:
            print("\nRun with --thin --apply to remove them.")
        raise SystemExit(0)
    if args.prune:
        rep_, news_ = prune_finished(apply=args.apply)
        print("\n".join(rep_) or "Nothing to prune.")
        for it in news_:
            print(f"  News: {it['title']} — {it['text']}")
        if rep_ and not args.apply:
            print("\nRun with --prune --apply to remove them.")
        raise SystemExit(0)
    if args.bars:
        ok, bad = write_chart_bars({"User-Agent": "Mozilla/5.0"})
        print(f"Wrote {len(ok)} chart file(s) to {os.path.relpath(BARS_DIR)}." + (f" Failed: {', '.join(bad)}" if bad else ""))
        raise SystemExit(0)
    res = update_watchlist(None, apply=args.apply, post_news=False if args.no_news else None)
    print_watchlist_report(res, [], args.apply)
    if not args.apply and (res['news'] or res['needs_update'] or res['target_hits'] or res.get('promoted')):
        print("\nRun with --apply to write these changes.")
