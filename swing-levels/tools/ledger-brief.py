#!/usr/bin/env python3
"""The morning brief for the stocks outside the Swing plan, read off the IsItaBUY ledger.

    python3 tools/ledger-brief.py                # the ledger as it stands on origin/main
    python3 tools/ledger-brief.py --ref HEAD     # another commit's ledger
    python3 tools/ledger-brief.py --top 20       # longer lists (default 10 a section)
    python3 tools/ledger-brief.py --near 1       # triggers within 1 daily ATR (default 0.5)
    python3 tools/ledger-brief.py --with-plan    # keep the Swing plan's tickers in

The Swing plan covers the tickers followed closely. This covers the rest: every stock on the
pattern ledger (data/patternWatchlist.ts) that the plan does not name. It says what broke at the
last close, what finished or came apart, which confirmed breaks are back at their entry, which
are fresh, and which triggers the next close could cross.

It only reads, and only through `git show`: the ledger, the two finished-call files and the daily
candles, all as committed at --ref, and the ledger of the close before from the same history.
Nothing is fetched from the network and nothing is written. The levels are the ledger's own.
"""
import argparse
import collections
import datetime
import importlib.util
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import swing_plan as sp  # noqa: E402

LEDGER = "data/patternWatchlist.ts"
DONE = "data/completedCalls.json"
FAILED = "data/failedCalls.json"

# The site's own definitions, so a list here and the filter of the same name there agree.
NEAR_ENTRY_BAND = 0.03   # setupFacets.ts: a confirmed break within this of its line is at its entry
UNDONE_LIMIT = 0.10      # setupFacets.ts: past this much given back, a break has come apart
FRESH_DAYS = 10          # setupFacets.ts: a break confirmed within this many days is fresh
TARGET_TOL = 0.005       # pattern_watchlist.py: a candle this close to a target has reached it
FAR = 0.40              # a target further than this from the close is a long-horizon drawing: CLAUDE.md has the
                        # drawings its height check flags at a median 40.7% of room, against 20.6% for the rest
PLACEHOLDER = "No clear pattern"
BROKEN = ("confirmed", "retest", "atRisk")
ARROW = {"up": "▲", "down": "▼"}
WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
SLOT_ORDER = {"main": 0, "alt": 1, "stored": 2}


def show(ref, path):
    """A file as committed at ref, or None where that commit has no such file."""
    r = subprocess.run(["git", "-C", ROOT, "show", f"{ref}:{path}"], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def load_pw():
    """The ledger's own parser. It is the site's, so a field is read here as it is read there."""
    path = os.path.join(ROOT, "pattern_watchlist.py")
    spec = importlib.util.spec_from_file_location("pattern_watchlist", path)
    mod = importlib.util.module_from_spec(spec)
    argv, sys.argv = sys.argv, ["pattern_watchlist"]
    sys.path.insert(0, ROOT)
    try:
        spec.loader.exec_module(mod)
    finally:
        sys.argv = argv
        sys.path.remove(ROOT)
    return mod


def read_ledger(pw, text):
    """One row a stock: its own fields and every setup it holds, each tagged with its slot (main,
    alt or stored) and whether the detector drew it."""
    rows = []
    for e in pw.parse_watchlist(text):
        f = {k: v[2] for k, v in e["fields"].items()}
        row = dict(ticker=f.get("ticker"), name=f.get("name") or "", price=f.get("price"),
                   priceDate=f.get("priceDate"), rsi=f.get("rsi"), trend=f.get("trend"),
                   checked=f.get("checkedOn"), setups=[])
        for n, (label, s, _pos) in enumerate(pw._setups(e)):
            slot = "main" if n == 0 else "alt" if e.get("alt") and n == 1 else "stored"
            s = dict(s)
            s["slot"] = slot
            # A machine-drawn row flags the stock, and since 28 Nov each setup as well.
            s["machine"] = bool(s.get("auto")) or bool(f.get("auto"))
            row["setups"].append(s)
        rows.append(row)
    return rows


def key_of(tk, s):
    return (tk, s.get("timeframe"), s.get("pattern"), s.get("direction"))


def majority_day(text):
    """The close a ledger is priced at: the priceDate most of its rows carry."""
    c = collections.Counter(re.findall(r"priceDate:\s*['\"](\d{4}-\d\d-\d\d)['\"]", text))
    return c.most_common(1)[0][0] if c else None


def ledger_before(ref, day, depth=40):
    """(commit, text) of the newest ledger in ref's history priced at a close before day."""
    r = subprocess.run(["git", "-C", ROOT, "log", "--format=%H", f"-n{depth}", ref, "--", LEDGER],
                       capture_output=True, text=True)
    for h in r.stdout.split():
        t = show(h, LEDGER)
        d = majority_day(t) if t else None
        if d and d < day:
            return h, t
    return None, None


def commit_of(ref):
    r = subprocess.run(["git", "-C", ROOT, "rev-parse", "--short", ref], capture_output=True, text=True)
    return r.stdout.strip() or ref


def bars_of(ref, tk, cache):
    if tk not in cache:
        t = show(ref, f"public/bars/{tk}_daily.json")
        try:
            cache[tk] = json.loads(t) if t else None
        except ValueError:
            cache[tk] = None
    return cache[tk]


def atr_on(b, day):
    """The daily ATR(14) at day's close, or None where the candles do not reach it."""
    if not b or day not in b.get("t", []):
        return None
    i = b["t"].index(day)
    cut = {k: b[k][:i + 1] for k in ("t", "h", "l", "c")}
    a = sp.atr14(cut)
    return a[-1] if a and a[-1] else None


def fmt(v):
    return "—" if v is None else f"{v:,.2f}"


def day_words(iso, year=False):
    d = datetime.date.fromisoformat(iso)
    return f"{d.day} {MONTHS[d.month - 1]}" + (f" {d.year}" if year else "")


def long_day(iso):
    d = datetime.date.fromisoformat(iso)
    return f"{WEEKDAYS[d.weekday()]} {day_words(iso, True)}"


def next_session(iso):
    """The next weekday. Market holidays are not known here, and the words say 'next close'."""
    d = datetime.date.fromisoformat(iso) + datetime.timedelta(days=1)
    while d.weekday() > 4:
        d += datetime.timedelta(days=1)
    return d


def judged_at(tf, d):
    """True where a setup on timeframe tf can change stage at the close of day d: a weekly one on
    a Friday, a monthly one on the month's last weekday (CLAUDE.md, the pending check)."""
    if tf == "weekly":
        return d.weekday() == 4
    if tf == "monthly":
        n = d + datetime.timedelta(days=1)
        while n.weekday() > 4:
            n += datetime.timedelta(days=1)
        return n.month != d.month
    return True


def to_go(s, price):
    """How far the close is from the target, as words, or '' with no target."""
    t = s.get("target")
    if t is None or not price:
        return ""
    left = (t - price) if s.get("direction") == "up" else (price - t)
    return f"{fmt(abs(left))} to go ({abs(left) / price * 100:.1f}%)" if left > 0 else "target already passed"


def far(s, price):
    """True where the target is more than FAR of the close away."""
    t = s.get("target")
    return t is not None and bool(price) and abs(t - price) / price > FAR


def far_words(s, price):
    return " Far target, a long-horizon drawing." if far(s, price) else ""


def who(row, s):
    """Marks the few readings a person posted or checked. Everything unmarked is the detector's."""
    if not s["machine"]:
        return " **Posted by hand**" + (f", checked {day_words(row['checked'])}" if row["checked"] else "")
    return f" Row checked by hand {day_words(row['checked'])}" if row["checked"] else ""


def head(row, s):
    return f"**{row['ticker']}** {row['name']} {ARROW.get(s.get('direction'), '◆')} {s.get('pattern')}, {s.get('timeframe')}"


def line_to_target(row, s):
    tg = to_go(s, row["price"])
    return f"close {fmt(row['price'])} → {fmt(s.get('target'))}" + (f", {tg}" if tg else "")


def live(s):
    return not s.get("dormant") and s.get("pattern") != PLACEHOLDER


def rank(row, s):
    """Posted by hand first, then the slot the row shows it in."""
    return (s["machine"], SLOT_ORDER[s["slot"]])


def one_per(items, keyf):
    """The first item of each key, in order, with how many more shared it."""
    seen, out = {}, []
    for it in items:
        k = keyf(it)
        if k in seen:
            seen[k][1] += 1
        else:
            seen[k] = [it, 0]
            out.append(seen[k])
    return out


def capped(lines, tickers, top):
    """The first `top` lines, then one line naming the tickers of the rest."""
    out = lines[:top]
    rest = []
    for t in tickers[top:]:
        if t not in rest:
            rest.append(t)
    if len(lines) > top:
        out.append(f"- and {len(lines) - top} more: {', '.join(rest[:40])}" + (" …" if len(rest) > 40 else ""))
    return out or ["- Nothing."]


# ───────────── the five sections ─────────────

def broke_at_close(rows, day):
    """Setups whose signal or confirmation is dated the last close."""
    got = []
    for r in rows:
        for s in r["setups"]:
            if live(s) and s.get("stage") in ("signal", "confirmed") and s.get("stageDate") == day \
                    and s.get("direction") in ARROW:
                got.append((r, s))
    got.sort(key=lambda x: (rank(*x)[0], far(x[1], x[0]["price"]), x[1]["stage"] != "confirmed", rank(*x)[1], x[0]["ticker"]))
    lines, tks = [], []
    for (r, s), more in one_per(got, lambda x: (x[0]["ticker"], x[1]["direction"])):
        side = "above" if s["direction"] == "up" else "below"
        if s["stage"] == "confirmed":
            what = f"confirmed on a close {side} {fmt(s.get('confirm'))}"
        else:
            what = f"signal on a close {side} {fmt(s.get('signal'))}"
            if s.get("confirm") is not None:
                what += f", confirms on a close {side} {fmt(s.get('confirm'))}"
        inv = f". Invalidation {fmt(s.get('invalidation'))}" if s.get("invalidation") is not None else ""
        also = f". {more} more of its setups broke the same way" if more else ""
        lines.append(f"- {head(r, s)}: {what}, {line_to_target(r, s)}{inv}{also}.{far_words(s, r['price'])}{who(r, s)}")
        tks.append(r["ticker"])
    return lines, tks


def touched(s, b, day):
    """True where day's candle reached the setup's target, within the ledger's own tolerance. A
    setup that had not confirmed counts only where the same close carried it past its confirm."""
    t = s.get("target")
    if t is None or not b or day not in b.get("t", []):
        return False
    i = b["t"].index(day)
    up = s.get("direction") == "up"
    if s.get("stage") not in BROKEN:
        c = s.get("confirm")
        if c is None or not (b["c"][i] > c if up else b["c"][i] < c):
            return False
    return b["h"][i] >= t * (1 - TARGET_TOL) if up else b["l"][i] <= t * (1 + TARGET_TOL)


def new_rows(now_text, was_text):
    """Rows of a finished-call file that the file of the close before did not hold."""
    try:
        now = json.loads(now_text) if now_text else []
        was = json.loads(was_text) if was_text else []
    except ValueError:
        return []
    seen = {json.dumps(r, sort_keys=True) for r in was}
    return [r for r in now if json.dumps(r, sort_keys=True) not in seen]


def finished(rows, before, day, ref, was_ref, cache, keep):
    """Targets reached, breaks that failed, setups at risk or back at their line, and setups that
    came apart, all at the last close."""
    by_tk = {r["ticker"]: r for r in rows}
    now_keys = {key_of(r["ticker"], s) for r in rows for s in r["setups"]}
    reached, seen = [], set()
    for r in before:
        if not keep(r["ticker"]):
            continue
        for s in r["setups"]:
            k = key_of(r["ticker"], s)
            if live(s) and s.get("direction") in ARROW and k not in now_keys and k not in seen \
                    and s.get("stage") in BROKEN + ("signal", "forming") \
                    and touched(s, bars_of(ref, r["ticker"], cache), day):
                seen.add(k)
                reached.append((r, s))
    lines, tks = [], []
    for r, s in sorted(reached, key=lambda x: (rank(*x), x[0]["ticker"])):
        now = by_tk.get(r["ticker"], r)
        lines.append(f"- {head(r, s)}: **target {fmt(s.get('target'))} reached**, close {fmt(now['price'])}. "
                     f"It broke at {fmt(s.get('confirm'))}" + (f" on {day_words(s['stageDate'])}" if s.get("stageDate") else "")
                     + f".{who(r, s)}")
        tks.append(r["ticker"])
    for c in new_rows(show(ref, DONE), show(was_ref, DONE) if was_ref else None):
        if keep(c.get("ticker")) and key_of(c["ticker"], c) not in seen:
            lines.append(f"- **{c['ticker']}** {by_tk.get(c['ticker'], {}).get('name', '')} {ARROW.get(c.get('direction'), '◆')} {c.get('pattern')}, {c.get('timeframe')}: "
                         f"**target {fmt(c.get('target'))} reached** on {day_words(c['stageDate'])}. It broke at {fmt(c.get('confirm'))}. "
                         f"**Posted by hand**")
            tks.append(c["ticker"])
    for c in new_rows(show(ref, FAILED), show(was_ref, FAILED) if was_ref else None):
        if keep(c.get("ticker")):
            lines.append(f"- **{c['ticker']}** {by_tk.get(c['ticker'], {}).get('name', '')} {ARROW.get(c.get('direction'), '◆')} {c.get('pattern')}, {c.get('timeframe')}: "
                         f"**failed**, last price {fmt(c.get('lastPrice'))} against a break at {fmt(c.get('confirm'))} "
                         f"and an invalidation at {fmt(c.get('invalidation'))}.")
            tks.append(c["ticker"])
    was_stage = {key_of(r["ticker"], s): s.get("stage") for r in before for s in r["setups"]}
    turned = []
    for r in rows:
        for s in r["setups"]:
            if live(s) and s.get("stage") in ("atRisk", "retest") and was_stage.get(key_of(r["ticker"], s)) != s["stage"]:
                turned.append((r, s))
    for r, s in sorted(turned, key=lambda x: (rank(*x), x[0]["ticker"])):
        if s["stage"] == "atRisk":
            what = f"**at risk**: closed past its invalidation {fmt(s.get('invalidation'))}, one follow-through close from failing"
        else:
            what = f"**retest**: back at the line it broke, {fmt(s.get('invalidation'))}, and holding"
        lines.append(f"- {head(r, s)}: {what}, {line_to_target(r, s)}.{who(r, s)}")
        tks.append(r["ticker"])
    apart, hidden = [], 0
    for r in rows:
        for s in r["setups"]:
            if live(s) and s.get("stage") == "update" and s.get("updateDate") == day:
                if s["slot"] == "stored":
                    hidden += 1
                else:
                    apart.append((r, s))
    for r, s in sorted(apart, key=lambda x: (rank(*x), x[0]["ticker"])):
        note = (s.get("updateNote") or "").strip().rstrip(".")
        lines.append(f"- {head(r, s)}: came apart and needs a redraw. {note}.{who(r, s)}")
        tks.append(r["ticker"])
    return lines, tks, hidden


def line_gap(s, price):
    """The close's distance from the setup's line as a share of price, on the side the break left
    intact. Negative once the close is past it."""
    inv = s.get("invalidation")
    if inv is None or not price or s.get("direction") not in ARROW:
        return None
    return (price - inv) / price if s["direction"] == "up" else (inv - price) / price


def undone(s, price):
    c = s.get("confirm")
    if c is None or not price or s.get("stage") not in BROKEN:
        return 0.0
    past = (c - price) if s.get("direction") == "up" else (price - c)
    return past / c if past > 0 else 0.0


def at_entry(rows):
    """The site's Near entry filter: a shown, confirmed break back within 3% of its line."""
    got = []
    for r in rows:
        for s in r["setups"]:
            g = line_gap(s, r["price"])
            if live(s) and s["slot"] != "stored" and s.get("stage") in ("confirmed", "retest") \
                    and g is not None and 0 <= g <= NEAR_ENTRY_BAND and to_go(s, r["price"]) != "target already passed":
                got.append((r, s, g))
    got.sort(key=lambda x: (x[1]["machine"], far(x[1], x[0]["price"]), x[2], x[0]["ticker"]))
    lines, tks = [], []
    for (r, s, g), _more in one_per(got, lambda x: (x[0]["ticker"], x[1]["direction"])):
        side = "above" if s["direction"] == "up" else "under"
        since = f" Confirmed {day_words(s['stageDate'])}." if s.get("stageDate") else ""
        lines.append(f"- {head(r, s)}: close {fmt(r['price'])} is {g * 100:.1f}% {side} its line at {fmt(s.get('invalidation'))} "
                     f"→ {fmt(s.get('target'))}, {to_go(s, r['price'])}.{since}{far_words(s, r['price'])}{who(r, s)}")
        tks.append(r["ticker"])
    return lines, tks


def fresh(rows, day):
    """The site's Fresh filter less the last close's own breaks: shown breaks confirmed in the ten
    days before it that have not been given back."""
    d0 = datetime.date.fromisoformat(day)
    got = []
    for r in rows:
        for s in r["setups"]:
            if not (live(s) and s["slot"] != "stored" and s.get("stage") == "confirmed" and s.get("stageDate")
                    and s.get("direction") in ARROW):
                continue
            age = (d0 - datetime.date.fromisoformat(s["stageDate"])).days
            if 0 < age <= FRESH_DAYS and undone(s, r["price"]) == 0.0 and to_go(s, r["price"]) != "target already passed":
                got.append((r, s, age))
    got.sort(key=lambda x: (x[1]["machine"], far(x[1], x[0]["price"]), x[2], SLOT_ORDER[x[1]["slot"]], x[0]["ticker"]))
    lines, tks = [], []
    for (r, s, _age), _more in one_per(got, lambda x: (x[0]["ticker"], x[1]["direction"])):
        side = "above" if s["direction"] == "up" else "below"
        lines.append(f"- {head(r, s)}: confirmed {day_words(s['stageDate'])} on a close {side} {fmt(s.get('confirm'))}, "
                     f"{line_to_target(r, s)}. Invalidation {fmt(s.get('invalidation'))}.{far_words(s, r['price'])}{who(r, s)}")
        tks.append(r["ticker"])
    return lines, tks


def within_reach(rows, day, ref, cache, near):
    """Pending setups whose next trigger is within `near` daily ATR of the close."""
    nxt = next_session(day)
    got = []
    for r in rows:
        p = r["price"]
        a = atr_on(bars_of(ref, r["ticker"], cache), day)
        if not p or not a:
            continue
        for s in r["setups"]:
            if not live(s):
                continue
            cands = []   # (level, up?, what crossing it does)
            if s.get("direction") == "both":
                if s.get("breakUp") is not None:
                    cands.append((s["breakUp"], True, "breaks up", s.get("goalUp")))
                if s.get("breakDown") is not None:
                    cands.append((s["breakDown"], False, "breaks down", s.get("goalDown")))
            elif s.get("direction") in ARROW and s.get("stage") in ("forming", "signal"):
                up = s["direction"] == "up"
                if s["stage"] == "forming" and s.get("signal") is not None:
                    cands.append((s["signal"], up, "signals", s.get("target")))
                elif s.get("confirm") is not None:
                    cands.append((s["confirm"], up, "confirms", s.get("target")))
            for lv, up, verb, goal in cands:
                d = (lv - p) if up else (p - lv)
                if abs(d) <= near * a:
                    got.append(dict(r=r, s=s, lv=lv, up=up, verb=verb, goal=goal, d=d, atr=abs(d) / a,
                                    counts=judged_at(s.get("timeframe"), nxt),
                                    far=goal is not None and abs(goal - p) / p > FAR))
    got.sort(key=lambda g: (g["s"]["machine"], not g["counts"], g["far"], g["atr"], g["r"]["ticker"]))
    lines, tks = [], []
    for g, more in one_per(got, lambda g: (g["r"]["ticker"], g["up"])):
        r, s = g["r"], g["s"]
        side = "above" if g["up"] else "below"
        arrow = "▲" if g["up"] else "▼"
        if g["d"] > 0:
            where = f"{g['verb']} on a close {side} {fmt(g['lv'])}, {fmt(g['d'])} away ({g['atr']:.2f} ATR)"
        else:
            where = f"close is already {side} {fmt(g['lv'])}, so it {g['verb']} at the next close if that holds"
        wait = "" if g["counts"] else (" Weekly: judged on a Friday's close." if s.get("timeframe") == "weekly"
                                       else " Monthly: judged on the month's last close.")
        goal = f" → {fmt(g['goal'])}" if g["goal"] is not None else ""
        also = f" And {more} more of its setups." if more else ""
        lines.append(f"- **{r['ticker']}** {r['name']} {arrow} {s.get('pattern')}, {s.get('timeframe')}: {where}. "
                     f"Close {fmt(r['price'])}{goal}.{wait}{also}{' Far target, a long-horizon drawing.' if g['far'] else ''}{who(r, s)}")
        tks.append(r["ticker"])
    return lines, tks


def build(ref="origin/main", top=10, near=0.5, with_plan=False):
    pw = load_pw()
    text = show(ref, LEDGER)
    if text is None:
        raise SystemExit(f"No {LEDGER} at {ref}. Fetch main first, or name another commit with --ref.")
    day = majority_day(text)
    was_ref, was_text = ledger_before(ref, day)
    plan = set() if with_plan else {t.upper() for t in sp.plan_tickers(sp.plan)}
    keep = lambda tk: tk is not None and tk.upper() not in plan   # noqa: E731
    every = read_ledger(pw, text)
    rows = [r for r in every if keep(r["ticker"]) and r["priceDate"] == day]
    stale = [r["ticker"] for r in every if keep(r["ticker"]) and r["priceDate"] != day]
    before = read_ledger(pw, was_text) if was_text else []
    cache = {}
    n_setups = sum(1 for r in rows for s in r["setups"] if live(s))
    n_hand = sum(1 for r in rows for s in r["setups"] if live(s) and not s["machine"])
    left_out = sorted(r["ticker"] for r in every if not keep(r["ticker"]))

    out = [f"# Ledger brief: the close of {long_day(day)}", ""]
    out.append(f"{len(rows)} stocks on the IsItaBUY ledger{'' if with_plan else ' outside the Swing plan'}, {n_setups} setups between them, "
               f"{n_hand} posted by hand and the rest drawn by the site's detector.")
    b_lines, b_tks = broke_at_close(rows, day)
    f_lines, f_tks, hidden = finished(rows, before, day, ref, was_ref, cache, keep)
    e_lines, e_tks = at_entry(rows)
    r_lines, r_tks = fresh(rows, day)
    w_lines, w_tks = within_reach(rows, day, ref, cache, near)
    for title, lines, tks, tail in (
            ("Broke at the close", b_lines, b_tks, ""),
            ("Targets reached, failed or come apart", f_lines, f_tks,
             f"{hidden} stored setups also came apart at this close and are not listed." if hidden else ""),
            ("Back at their entry", e_lines, e_tks, ""),
            (f"Fresh breaks still working (confirmed in the {FRESH_DAYS} days before)", r_lines, r_tks, ""),
            (f"Within reach of the next close ({near:g} daily ATR)", w_lines, w_tks, "")):
        out += ["", f"## {title}"] + capped(lines, tks, top)
        if tail:
            out.append(f"- {tail}")
    out.append("")
    if stale:
        out.append(f"Left out, their price is older than this close: {', '.join(sorted(stale))}.")
    foot = f"Read from the IsItaBUY ledger as committed at {commit_of(ref)}"
    foot += f", against the ledger of {day_words(majority_day(was_text))} ({commit_of(was_ref)})." if was_ref else ", with no earlier ledger to compare."
    foot += (" Every level is the ledger's own. A reading not marked as posted or checked by hand was drawn by the"
             " detector and nobody has looked at it. A weekly setup changes stage only at a Friday's close, a monthly"
             " one at the month's last.")
    if left_out:
        foot += f" The Swing plan's own tickers are in the other brief: {', '.join(left_out)}."
    out.append(foot)
    return "\n".join(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--ref", default="origin/main", help="the commit whose ledger to read (default origin/main)")
    ap.add_argument("--top", type=int, default=10, help="lines a section before the rest are only named")
    ap.add_argument("--near", type=float, default=0.5, help="how many daily ATR counts as within reach")
    ap.add_argument("--with-plan", action="store_true", help="keep the Swing plan's tickers in")
    a = ap.parse_args()
    print(build(a.ref, a.top, a.near, a.with_plan))


if __name__ == "__main__":
    main()
