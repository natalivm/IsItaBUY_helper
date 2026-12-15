#!/usr/bin/env python3
"""The morning brief: what the last daily close did to the plan.

For every ticker in the script's two paste boxes it reads Yahoo's daily candles and says, as of
the last finished session: which calls fired at the close, which targets were reached or ran out
of time, which calls are in force, which start at the next close, and which triggers are within
reach of the next one. It reads the plan and applies the rules with tools/swing_plan.py, the code
the replay checks, and it changes nothing.

    python3 tools/morning-brief.py                  # fresh candles from Yahoo
    python3 tools/morning-brief.py --fixtures       # the candles stored in tools/fixtures, to 11 Dec
    python3 tools/morning-brief.py --asof 2026-12-10
    python3 tools/morning-brief.py --near 1         # triggers within a whole daily ATR, default 0.5
"""
import argparse, datetime as dt, json, pathlib, re, sys, time, urllib.parse, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import swing_plan as sp

YAHOO = {"VIX": "^VIX"}          # the plan's name -> Yahoo's, where they differ
DOW = "Mon Tue Wed Thu Fri Sat Sun".split()


def script_defaults():
    """winFrom and hintRearm as the script ships them. A chart whose settings were changed by
    hand can differ from the brief; the brief follows the script."""
    m = re.search(r'winFrom\s*=\s*input\.time\(timestamp\("(\d+) (\w+) (\d{4})', sp.src)
    win = "%s-%02d-%02d" % (m.group(3), sp.MONTHS.index(m.group(2)) + 1, int(m.group(1))) if m else "2026-11-30"
    m = re.search(r'hintRearm\s*=\s*input\.float\(([0-9.]+)', sp.src)
    return win, float(m.group(1)) if m else 0.75


def fetch(tk, now=None):
    """A year of finished daily candles for tk from Yahoo, as the fixtures hold them: dates on the
    exchange's clock, prices to the cent. The session still trading is left out."""
    sym = urllib.parse.quote(YAHOO.get(tk, tk))
    url = "https://query1.finance.yahoo.com/v8/finance/chart/%s?range=1y&interval=1d" % sym
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    r = json.load(urllib.request.urlopen(req, timeout=30))["chart"]["result"][0]
    meta, q = r["meta"], r["indicators"]["quote"][0]
    off = meta.get("gmtoffset", 0)
    reg = (meta.get("currentTradingPeriod") or {}).get("regular") or {}
    now = time.time() if now is None else now
    b = dict(t=[], o=[], h=[], l=[], c=[])
    for i, ts in enumerate(r.get("timestamp") or []):
        row = [q[k][i] for k in ("open", "high", "low", "close")]
        if None in row:
            continue
        if reg and ts >= reg.get("start", 0) and now < reg.get("end", 0):
            continue                      # today's session, not closed yet
        day = dt.datetime.fromtimestamp(ts + off, dt.timezone.utc).strftime("%Y-%m-%d")
        if b['t'] and b['t'][-1] == day:  # a second row for the same day replaces the first
            for k in b:
                b[k].pop()
        b['t'].append(day)
        for k, v in zip("ohlc", row):
            b[k].append(round(v, 2))
    return b


def fixtures():
    """The candles the replay runs on, to the close of 11 Dec."""
    db = json.load(open(HERE / "fixtures" / "fib_bars_dec11.json"))
    db.update(json.load(open(HERE / "fixtures" / "leaders_daily_dec11.json")))
    return db


def cut(b, asof):
    n = len([t for t in b['t'] if t <= asof])
    return {k: v[:n] for k, v in b.items()}


def _d(day):
    return dt.date.fromisoformat(day)


def day_words(day, dow=False):
    x = _d(day)
    return ("%s " % DOW[x.weekday()] if dow else "") + "%d %s" % (x.day, sp.MONTHS[x.month - 1])


def px(v):
    return v if isinstance(v, str) else ("%.2f" % v)


def window(call):
    """(opens, closes) of a fired call's time window as datetimes on the exchange's clock, or
    None. The clock starts at the close of the day it fired, as rgFire does in the Pine."""
    lo, hi, due, _ = call['win']
    if call['fire'] is None or (hi is None and due is None):
        return None
    f = dt.datetime.combine(_d(call['fire']), dt.time(16, 0))
    if due:
        return f, dt.datetime(due[0], due[1], due[2], 23, 59)
    return f + dt.timedelta(milliseconds=lo), f + dt.timedelta(milliseconds=hi)


def over(call, day):
    """True once day's bar opens after the window has closed: the Pine's time > t1."""
    w = window(call)
    return bool(w) and dt.datetime.combine(_d(day), dt.time(9, 30)) > w[1]


def win_words(call):
    w = window(call)
    if not w:
        return ""
    lo, _, due, lab = call['win']
    a, b = w[0].date().isoformat(), w[1].date().isoformat()
    if due or not lo:
        return "%s, to %s" % (lab, day_words(b)) if not due else lab
    return "%s, %s to %s" % (lab, day_words(a), day_words(b))


def arrow(call):
    return ("▼ close below " if call['dn'] else "▲ close above ") + px(call['tp'])


def targets(calls, tp, dn):
    out = []
    for c in calls:
        if c['tp'] == tp and c['dn'] == dn:
            lab = c['win'][3]
            out.append(px(c['tg']) + (" (%s)" % lab if lab else ""))
    return " / ".join(out)


def brief_for(tk, b, win_from, rearm, near):
    """What tk's last finished session did, as lists of lines by section."""
    out = dict(fired=[], done=[], force=[], next=[], near=[])
    _, _, _, rr, _ = sp.parse(sp.BOXES, tk)
    if not rr or len(b['t']) < 2:
        return out
    calls = sp.run_calls(rr, b, win_from=win_from, rearm=rearm)
    last, prev, c = b['t'][-1], b['t'][-2], b['c'][-1]
    atr = sp.atr14(b)[-1]
    for i, k in enumerate(calls):
        tp, dn, tg = k['tp'], k['dn'], k['tg']
        thru = c < tp if dn else c > tp
        side = "below" if dn else "above"
        num = not isinstance(tg, str)
        ww = win_words(k)
        # what the close did
        if k['fire'] == last:
            how = ("in force from this close, %.2f, already %s %s on the day the call starts" % (c, side, px(tp))
                   if k['held'] else "closed %.2f" % c)
            out['fired'].append("**%s** %s, %s → %s%s. %s" % (tk, arrow(k), how, px(tg), " (%s)" % ww if ww else "", k['note']))
        elif last in k['arrows'] and sp.first_trig(rr, i) and k['fire'] != last:
            out['fired'].append("**%s** %s, closed %.2f, but it starts no clock: the call is dated %s"
                                % (tk, arrow(k), c, day_words(k['frm']) if k['frm'] else "later"))
        if k['hit'] == last:
            late = " after its time" if over(k, last) else ""
            out['done'].append("**%s** %s reached%s: %s %.2f. From %s, %s %s"
                               % (tk, px(tg), late, "low" if dn else "high", b['l'][-1] if dn else b['h'][-1],
                                  arrow(k), "in force since" if k['held'] else "fired", day_words(k['fire'])))
        elif k['fire'] is not None and k['hit'] is None and over(k, last) and not over(k, prev):
            out['done'].append("**%s** %s not reached in its time (%s). From %s, fired %s. Close %.2f"
                               % (tk, px(tg), ww, arrow(k), day_words(k['fire']), c))
        # what stands
        if k['fire'] is not None and k['hit'] is None and not over(k, last):
            go = ""
            if num:
                d = abs(tg - c)
                go = ", %.2f to go (%.1f%%)" % (d, 100 * d / c) if ((tg < c) if dn else (tg > c)) else ", close already through it"
            back = "" if thru else ". **Close is back %s the trigger**" % ("above" if dn else "below")
            out['force'].append("**%s** %s → %s%s. Since %s. Close %.2f%s%s"
                                % (tk, ("▼ " if dn else "▲ ") + px(tp), px(tg), " (%s)" % ww if ww else "",
                                   day_words(k['fire']), c, go, back))
        elif k['pending'] and thru:
            # A call dated after the next session waits for its own first one (a weekend rolls on).
            nxt = _d(last) + dt.timedelta(days=3 if _d(last).weekday() == 4 else 1)
            first = sp.roll_day(k['frm']) if k['frm'] else nxt
            when = ("the next close" if first <= nxt
                    else "the close of %s, the call's first session," % day_words(first.isoformat(), dow=True))
            out['next'].append("**%s** %s → %s%s: close %.2f is already %s it, so the call is in force from %s if that holds"
                               % (tk, ("▼ " if dn else "▲ ") + px(tp), px(tg), " (%s)" % k['win'][3] if k['win'][3] else "",
                                  c, side, when))
    # triggers the next close could cross
    if atr:
        seen = []
        for i, k in enumerate(calls):
            tp, dn = k['tp'], k['dn']
            if not sp.first_trig(rr, i) or (c < tp if dn else c > tp):
                continue
            d = abs(c - tp)
            if d <= near * atr:
                # A call whose day is still ahead is armed again on that day whatever its trigger did
                # before (the Pine puts it aside), so only a call already running can be quiet.
                quiet = "" if k['armed'] or k['pending'] else ". Quiet since it last crossed: it fires again only after a close %.2g ATR away" % rearm
                seen.append((d / atr, "**%s** %s is %.2f away (%.2f ATR). Close %.2f → %s%s"
                             % (tk, arrow(k), d, d / atr, c, targets(calls, tp, dn), quiet)))
        out['near'] = seen
    return out


SECTIONS = (("fired", "Fired at the close"),
            ("done", "Targets reached or out of time"),
            ("force", "In force"),
            ("next", "Start at the next close"),
            ("near", "Within reach of the next close"))


def build(db, near=0.5, asof=None, errors=None):
    """The whole brief as text, from candles by ticker."""
    win_from, rearm = script_defaults()
    tks = [t for t in sp.plan_tickers(sp.plan)]
    got = {}
    for tk in tks:
        if tk in db:
            b = cut(db[tk], asof) if asof else db[tk]
            if len(b['t']) >= 2:
                got[tk] = b
    lines = []
    if not got:
        return "Swing Levels brief: no candles could be read, so there is nothing to report.\n" + \
               "\n".join("- %s: %s" % kv for kv in (errors or {}).items()) + "\n"
    lasts = [b['t'][-1] for b in got.values()]
    last = max(set(lasts), key=lasts.count)
    lines.append("# Swing Levels brief: the close of %s %s" % (day_words(last, True), last[:4]))
    lines.append("")
    parts = {k: [] for k, _ in SECTIONS}
    quiet, behind = [], []
    for tk in tks:
        if tk not in got:
            continue
        if got[tk]['t'][-1] != last:
            behind.append("%s (last candle %s)" % (tk, day_words(got[tk]['t'][-1])))
        r = brief_for(tk, got[tk], win_from, rearm, near)
        for k, _ in SECTIONS:
            parts[k] += r[k]
        if not any(r[k] for k, _ in SECTIONS):
            quiet.append(tk)
    parts['near'] = [s for _, s in sorted(parts['near'], key=lambda x: x[0])]
    for k, title in SECTIONS:
        lines.append("## %s" % title + (" (%.2g daily ATR)" % near if k == "near" else ""))
        lines += ["- " + s for s in parts[k]] or ["- Nothing."]
        lines.append("")
    if quiet:
        lines.append("Nothing to report: " + ", ".join(quiet) + ".")
    if behind:
        lines.append("Read on an older candle: " + ", ".join(behind) + ".")
    missing = [tk for tk in tks if tk not in got]
    if missing:
        lines.append("No candles: " + ", ".join("%s (%s)" % (tk, (errors or {}).get(tk, "not fetched")) for tk in missing) + ".")
    lines.append("")
    lines.append("Read from Yahoo's daily candles with the script's own plan and settings (clocks from %s). "
                 "TradingView's candles can differ by a cent, and the chart is what counts." % day_words(win_from))
    return "\n".join(lines) + "\n"


def main():
    ap = argparse.ArgumentParser(description="The morning brief for the Swing Levels plan.")
    ap.add_argument("--fixtures", action="store_true", help="use the candles in tools/fixtures, to 11 Dec")
    ap.add_argument("--asof", help="read no candle after this day, YYYY-MM-DD")
    ap.add_argument("--near", type=float, default=0.5, help="list triggers within this many daily ATR, default 0.5")
    a = ap.parse_args()
    errors = {}
    if a.fixtures:
        db = fixtures()
    else:
        db = {}
        for tk in sp.plan_tickers(sp.plan):
            for attempt in range(3):
                try:
                    db[tk] = fetch(tk)
                    errors.pop(tk, None)
                    break
                except Exception as e:
                    errors[tk] = type(e).__name__ + (": %s" % e if str(e) else "")
                    time.sleep(2 * (attempt + 1))
    sys.stdout.write(build(db, a.near, a.asof, errors))
    return 0 if db else 2


if __name__ == "__main__":
    sys.exit(main())
