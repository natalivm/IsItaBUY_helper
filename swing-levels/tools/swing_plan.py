#!/usr/bin/env python3
"""The Pine's reading of the plan, mirrored once: the two paste boxes as the script holds them,
the parser, and what the daily closes do to the calls and the levels.

tools/replay-swing-plan.py checks all of it against the plan and the candle fixtures, and
tools/morning-brief.py runs the same functions on fresh candles, so the brief cannot read the
plan another way than the checks do.
"""
import re, sys, pathlib

PINE = pathlib.Path(__file__).resolve().parent.parent / 'pine'
src = open(PINE / 'swing-levels.pine', encoding='utf-8').read()

def read_box(name):
    """A paste box's default as the source writes it and as the Pine string holds it. "planText"
    cannot match "planText2": the 2 stands where the pattern wants a space or the =."""
    m = re.search(r'%s\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"' % name, src)
    assert m, "could not find the %s default" % name
    # Non-ASCII notes (arrows, dashes) are escaped first so unicode_escape reads them as characters,
    # not as the UTF-8 bytes it would otherwise take for Latin-1.
    return m.group(1), m.group(1).encode('latin-1', 'backslashreplace').decode('unicode_escape')

# Two boxes since 11 Dec: the first was nearly at the 40,960-character limit of one Pine string.
# The Pine reads them one after the other, a block ending where its box does, so parse() takes both.
RAW1, plan1 = read_box("planText")
RAW2, plan2 = read_box("planText2")
BOXES = (plan1, plan2)
plan = plan1 + "\n" + plan2          # for searching the text; parsing goes through BOXES

DIGITS = set("0123456789")

def parse_side(s):
    out = []
    for tok in s.split(","):
        try:
            out.append(float(tok.strip()))
        except ValueError:
            pass
    return out

MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
UNIT_MS = {"d": 86400000, "w": 604800000, "m": 2629800000}

def num(x):
    """str.tonumber, for the shapes a tag can hold: None where the Pine would get na."""
    try:
        return float(x)
    except ValueError:
        return None

def parse_win(t):
    """parseWin in the Pine: "2-3w" -> (lo ms, hi ms, None, "2–3 wk"), "1w" -> (0, hi, None, "≤1 wk"),
    "2027-01-31" -> (None, None, (2027, 1, 31), "by 31 Jan"). Anything else is no window at all."""
    L = len(t)
    if L == 10 and t[4] == "-" and t[7] == "-":
        y, m, d = num(t[0:4]), num(t[5:7]), num(t[8:10])
        if None not in (y, m, d):
            return None, None, (int(y), int(m), int(d)), "by %d %s" % (int(d), MONTHS[int(m) - 1])
        return None, None, None, ""
    if L >= 2:
        u, body = t[-1], t[:-1]
        un = {"d": " d", "w": " wk"}.get(u, " mo")
        dp = body.find("-")
        a = 0.0 if dp < 0 else num(body[:dp])
        b = num(body if dp < 0 else body[dp+1:])
        ms = UNIT_MS.get(u)
        if ms and a is not None and b is not None and b > 0 and b >= a:
            f = lambda v: ("%.1f" % v).rstrip("0").rstrip(".")
            lab = ("≤" + f(b) if dp < 0 else f(a) + "–" + f(b)) + un
            return int(a * ms), int(b * ms), None, lab
    return None, None, None, ""

import datetime as _dt
def roll_day(d):
    """rollDay in the Pine: a reading dated on a Saturday or a Sunday holds from the Monday after."""
    x = _dt.date.fromisoformat(d)
    return x + _dt.timedelta(days={5: 2, 6: 1}.get(x.weekday(), 0))

def lv_at(sr, i, day):
    """lvAt in the Pine: what level i reads on a day. One reading is that price. Two are the line
    through both, a seventh of a week's move for each day from the day the newer one holds on."""
    v = sr[i][0]
    if sr.was[i]:
        w, wd = sr.was[i]
        a2, a1 = roll_day(sr.froms[i]), roll_day(wd)
        day = _dt.date.fromisoformat(day) if isinstance(day, str) else day
        v += (v - w) * (day - a2).days / (a2 - a1).days
    return v

class Rules(list):
    """The parsed calls, as (trigger, down, target, note), with each one's window alongside in
    .wins so the tuples every check below unpacks keep their shape."""
    def __init__(self):
        super().__init__()
        self.wins, self.tags, self.froms = [], [], []
        self.prefer = 0          # "prefer up" 1, "prefer down" -1, else 0: the side drawn in colour
        self.auto = False        # "auto": computed levels draw beside the pasted ones

class Levels(list):
    """The parsed levels, as (price, stars, note), with what a was line and the block's from line
    say of each alongside: .was holds (older price, its date) or None, .froms the block's date."""
    def __init__(self):
        super().__init__()
        self.was, self.froms = [], []

def parse(text, ticker):
    """Mirrors the Pine loop: ^TICKER: a|b lines, TICKER: blocks of levels, bias and if-then rules.
    text is one box or the tuple of boxes; a block never runs on from one box into the next."""
    me = ticker.upper()
    ups, dns, sr, rules = [], [], Levels(), Rules()
    bias = ""
    for box in ((text,) if isinstance(text, str) else text):
        in_block = False
        cur_from = None
        lv_just = None
        for ln in box.split("\n"):
            handled = False
            was_for, lv_just = lv_just, None
            bare = ln.replace("^", "")
            cp = bare.find(":")
            if cp > 0:
                tk = bare[:cp].replace(" ", "").upper()
                body = bare[cp+1:]
                handled = True
                if any(c in DIGITS for c in body):
                    in_block = False
                    if tk == me:
                        bs = body.replace(" ", "")
                        bp = bs.find("|")
                        ups += parse_side(bs if bp < 0 else bs[:bp])
                        dns += parse_side("" if bp < 0 else bs[bp+1:])
                else:
                    in_block = (tk == me)
                    cur_from = None
            if not handled and in_block:
                lead = ln.lstrip(" ")
                f1 = lead[:1]
                if lead.lower().startswith("bias "):
                    bias = lead[5:]
                elif lead.lower().startswith("prefer "):
                    pw = lead[7:].lstrip(" ").lower()
                    rules.prefer = 1 if pw.startswith("up") else -1 if pw.startswith("down") else rules.prefer
                elif lead.strip().lower() == "auto":
                    rules.auto = True
                elif lead.lower().startswith("from "):
                    # parseDay in the Pine: a line that is nothing but the date
                    fd = lead[5:].lstrip(" ")
                    if re.fullmatch(r"\d{4}-\d\d-\d\d", fd):
                        cur_from = fd
                elif lead.lower().startswith("was "):
                    # directly under a level of a dated block: its reading the time before
                    wp = lead.split(" ")
                    if len(wp) >= 3 and was_for is not None and sr.froms[was_for]:
                        if re.fullmatch(r"[0-9.]*[0-9][0-9.]*", wp[1]) and re.fullmatch(r"\d{4}-\d\d-\d\d", wp[-1]):
                            if roll_day(wp[-1]) < roll_day(sr.froms[was_for]):
                                sr.was[was_for] = (float(wp[1]), wp[-1])
                elif f1 in "<>":
                    ap = lead.find("=>")
                    if ap > 1:
                        try:
                            tp = float(lead[1:ap].replace(" ", ""))
                        except ValueError:
                            continue
                        r2 = lead[ap+2:].lstrip(" ")
                        sp2 = r2.find(" ")
                        tt = r2 if sp2 < 0 else r2[:sp2]
                        # isPrice in the Pine: only digits and points make a price. Anything else
                        # holding a digit is a zone in words ("780s-810s"), kept as written.
                        has = any(c in DIGITS for c in tt)
                        if has and all(c in "0123456789." for c in tt):
                            tg = float(tt)
                        elif has:
                            tg = tt
                        else:
                            continue
                        rest, win, tag = "" if sp2 < 0 else r2[sp2+1:].lstrip(" "), parse_win(""), ""
                        if rest.startswith("@"):
                            sp3 = rest.find(" ")
                            tag = rest[1:] if sp3 < 0 else rest[1:sp3]
                            rest = "" if sp3 < 0 else rest[sp3+1:].lstrip(" ")
                            win = parse_win(tag)
                        rules.append((tp, f1 == "<", tg, rest))
                        rules.wins.append(win)
                        rules.tags.append(tag)
                        rules.froms.append(cur_from)
                else:
                    sa, sb = ln.find("*"), ln.find("-")
                    sp = sb if sa < 0 else (sa if sb < 0 else min(sa, sb))
                    if sp > 0:
                        try:
                            v = float(ln[:sp].replace(" ", ""))
                        except ValueError:
                            continue
                        k, L, stars = sp, len(ln), ""
                        while k < L and ln[k] == "*":
                            stars += "*"; k += 1
                        st = len(stars)
                        if st == 0:
                            k += 1
                        while k < L and ln[k] == " ":
                            k += 1
                        lab = ln[k:] if k < L else ""
                        sr.append((v, st, lab))
                        sr.was.append(None)
                        sr.froms.append(cur_from)
                        lv_just = len(sr) - 1
    return ups, dns, sr, rules, bias


def off_side(rules, dn):
    """offSide in the Pine: a call against the block's preferred side, drawn gray."""
    return rules.prefer != 0 and (rules.prefer > 0 if dn else rules.prefer < 0)


def first_trig(rules, i):
    return not any(rules[j][0] == rules[i][0] and rules[j][1] == rules[i][1]
                   for j in range(i))


def plan_tickers(text):
    out = []
    for ln in text.split("\n"):
        bare = ln.replace("^", "")
        cp = bare.find(":")
        if cp > 0:
            tk = bare[:cp].replace(" ", "").upper()
            if 0 < len(tk) <= 12 and all(c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._!" for c in tk) \
                    and tk not in out:
                out.append(tk)
    return out


def atr14(b):
    """ta.atr(14): Wilder's moving average of the true range, seeded with the simple mean."""
    tr = []
    for i in range(len(b['c'])):
        hl = b['h'][i] - b['l'][i]
        tr.append(hl if i == 0 else max(hl, abs(b['h'][i] - b['c'][i-1]), abs(b['l'][i] - b['c'][i-1])))
    out, a = [], None
    for i, x in enumerate(tr):
        if i < 13:
            out.append(None)
        elif i == 13:
            a = sum(tr[:14]) / 14
            out.append(a)
        else:
            a = (a * 13 + x) / 14
            out.append(a)
    return out


def run_calls(rr, b, extra=(), win_from="2026-11-30", rearm=0.75):
    """fireDay in the Pine over the daily candles b, plus any (day, close) in extra after them, and
    the target test that follows it. One dict per call: fire, the day its clock started or None;
    held, True where it started in force and not on a cross; arrows, the days it crossed while
    armed; armed, how its trigger stands; hit, the day its target was reached since that fire or
    None; pending, True while the first session on or after its block's day is still to come."""
    days = list(b['t']) + [d for d, _ in extra]
    cl = list(b['c']) + [c for _, c in extra]
    hi = list(b['h']) + [c for _, c in extra]
    lo = list(b['l']) + [c for _, c in extra]
    at = atr14(b)
    at = at + [at[-1]] * len(extra)
    n = len(rr)
    arm, fire, held, hit = [True] * n, [None] * n, [False] * n, [None] * n
    new = [0 if f is None else 1 for f in rr.froms]
    arrows = [[] for _ in range(n)]
    same = lambda i, j: rr[j][0] == rr[i][0] and rr[j][1] == rr[i][1]
    for k in range(1, len(days)):
        t, c, p, a = days[k], cl[k], cl[k-1], at[k]
        for i in range(n):
            if new[i] > 0:
                if t < rr.froms[i]:
                    new[i] = 2
                else:
                    was, new[i] = new[i], 0
                    if was == 2:
                        tp, dn = rr[i][0], rr[i][1]
                        h = (p < tp and c < tp) if dn else (p > tp and c > tp)
                        for j in range(n):
                            if same(i, j):
                                arm[j] = not h
                        if h and t >= win_from:
                            fire[i], held[i], hit[i] = t, True, None
        for i in range(n):
            tp, dn = rr[i][0], rr[i][1]
            cross = (c < tp <= p) if dn else (c > tp >= p)
            if arm[i] and cross and first_trig(rr, i):
                arm[i] = False
                arrows[i].append(t)
                if t >= win_from:
                    for j in range(n):
                        if same(i, j) and (rr.froms[j] is None or t >= rr.froms[j]):
                            fire[j], held[j], hit[j] = t, False, None
            elif not arm[i] and a is not None and abs(c - tp) > a * rearm:
                arm[i] = True
        # A target counts as reached once a day after the day its trigger fired trades through it.
        for i in range(n):
            tg = rr[i][2]
            if fire[i] is not None and hit[i] is None and not isinstance(tg, str) and t > fire[i]:
                if (lo[k] <= tg) if rr[i][1] else (hi[k] >= tg):
                    hit[i] = t
    return [dict(tp=rr[i][0], dn=rr[i][1], tg=rr[i][2], note=rr[i][3], win=rr.wins[i], frm=rr.froms[i],
                 fire=fire[i], held=held[i], hit=hit[i], pending=new[i] == 2,
                 arrows=[d for d in arrows[i] if d >= win_from],
                 armed=arm[[j for j in range(n) if same(i, j)][0]]) for i in range(n)]


def count_tests(lv, b, reach=0.10, win_from="2026-11-30"):
    """testDay in the Pine over the daily candles b: for each level, the days that came within
    reach of the day's ATR of it, held where the close came back on the side it came from."""
    at = atr14(b)
    out = {}
    for i in range(len(lv)):
        st = dict(held=0, lost=0, last=None, ok=None, since=None)
        frm = lv.froms[i] or win_from
        for k in range(1, len(b['t'])):
            t, c, p, h, l, a = b['t'][k], b['c'][k], b['c'][k-1], b['h'][k], b['l'][k], at[k]
            if a is None or t < frm:
                continue
            st['since'] = st['since'] or t
            v = lv_at(lv, i, t)
            dn, up = p > v and l <= v + a * reach, p < v and h >= v - a * reach
            if dn or up:
                okk = c >= v if dn else c <= v
                st['held' if okk else 'lost'] += 1
                st['last'], st['ok'] = t, okk
        out[lv[i][0]] = st
    return out
