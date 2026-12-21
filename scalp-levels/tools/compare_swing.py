# Do the hand-pasted A+ ladders mark where price turns better than the Swing Levels indicator's own
# pre-open levels, or better than chance? Run from anywhere: python3 scalp-levels/tools/compare_swing.py
# (TOL=0.02 RR=0.25 in the environment to move the two thresholds). Results: RULES.md, 21 Dec.
#
# Ports of the Swing Levels pieces that are fixed before the bell, from the script as pasted
# 21 Dec: the swing map (mapZig on daily bars, as of the day before), the previous day's value
# area (vpCalc on 1m bars, extended hours), the two Fibonacci ladders (fibZig on the 5m chart's
# regular-session bars, in their own ATR), and the pasted plan's levels and triggers.
import json, re, time, urllib.request
from datetime import datetime, timezone, timedelta, date
ET = timezone(timedelta(hours=-5))
H = {"User-Agent": "Mozilla/5.0"}
def get(u, t=5):
    for i in range(t):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=40).read().decode())
        except Exception:
            if i == t-1: raise
            time.sleep(2*(i+1))
_c = {}
def bars(sym, rng, iv, pp):
    k = (sym, rng, iv, pp)
    if k not in _c:
        r = get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=%s&interval=%s&includePrePost=%s" % (sym, rng, iv, 'true' if pp else 'false'))["chart"]["result"][0]
        q = r["indicators"]["quote"][0]; out = []
        for i, ts in enumerate(r["timestamp"]):
            if q["high"][i] is None or q["low"][i] is None or q["close"][i] is None: continue
            out.append((datetime.fromtimestamp(ts, ET), q["open"][i], q["high"][i], q["low"][i], q["close"][i], q["volume"][i] or 0))
        _c[k] = out
    return _c[k]

def wilder(trs):
    out = []; a = None
    for i, tr in enumerate(trs):
        if i < 13: out.append(None); continue
        a = sum(trs[:14])/14 if i == 13 else (a*13 + tr)/14
        out.append(a)
    return out
def atr_series(b):
    trs = [b[0][2]-b[0][3]] + [max(b[i][2]-b[i][3], abs(b[i][2]-b[i-1][4]), abs(b[i][3]-b[i-1][4])) for i in range(1, len(b))]
    return wilder(trs)

# ---- swing map ----
MAP_R = [-0.618, -0.272, 0.0, 0.236, 0.382, 0.5, 0.618, 0.786, 1.0, 1.272, 1.618]
def map_name(r): return ("ext " if r < 0 else "") + ("%.1f" % ((1-r if r < 0 else r)*100)).rstrip('0').rstrip('.') + "%"
def swing_map(daily, day, px, rev=1.5, band=0.15):
    d_ = [x for x in daily if x[0].date() < day]
    at = atr_series(d_)
    d = 0; e = s = p = None
    for (t, o, h, l, c, v), a in zip(d_, at):
        if a is None: continue
        if d == 0: d = 1; e = h
        elif (h > e) if d == 1 else (l < e): e = h if d == 1 else l
        elif ((e - l) if d == 1 else (h - e)) >= rev*a:
            p = s; s = e; d = -d; e = h if d == 1 else l
    dA1 = at[-1]
    mPrev = p is not None and (e - px)/(e - s) < 0.236 and (px - p)*(px - s) < 0
    A, B = (p, s) if mPrev else (s, e)
    rng = A - B; st = 1 if rng > 0 else -1
    k = min(range(len(MAP_R)), key=lambda i: abs(B + MAP_R[i]*rng - px))
    out = [(B + MAP_R[k]*rng, "map %s decision" % map_name(MAP_R[k]))]
    for j in range(4):
        ix = k + (st if j < 2 else -st)*(j % 2 + 1)
        if 0 <= ix < len(MAP_R):
            out.append((B + MAP_R[ix]*rng, "map %s %s" % (map_name(MAP_R[ix]), ("up" if j < 2 else "down") + ("1" if j % 2 == 0 else "2"))))
    return out, dA1, (A, B, mPrev), band*dA1

# ---- previous day's value area ----
def vp_calc(hs, ls, vs, n_rows=50, pct=70):
    top, lo0 = max(hs), min(ls); st = (top - lo0)/n_rows; rows = [0.0]*n_rows
    for h, l, v in zip(hs, ls, vs):
        if not v > 0 or h < l: continue
        b0 = max(0, min(n_rows-1, int((l-lo0)/st))); b1 = max(b0, min(n_rows-1, int((h-lo0)/st)))
        if h == l or b1 == b0: rows[b0] += v
        else:
            for b in range(b0, b1+1):
                rl = lo0 + b*st; ov = min(h, rl+st) - max(l, rl)
                if ov > 0: rows[b] += v*ov/(h-l)
    tot = sum(rows); pi = max(range(n_rows), key=lambda b: (rows[b], -b))
    up = dn = pi; acc = rows[pi]
    while acc < tot*pct/100 and (up < n_rows-1 or dn > 0):
        vu = rows[up+1] if up < n_rows-1 else -1.0; vd = rows[dn-1] if dn > 0 else -1.0
        if vu >= vd: up += 1; acc += vu
        else: dn -= 1; acc += vd
    return lo0 + (pi+0.5)*st, lo0 + (up+1)*st, lo0 + dn*st
def prev_value(sym, prev_day):
    m = [x for x in bars(sym, "5d", "1m", True) if x[0].date() == prev_day]
    poc, vah, val = vp_calc([x[2] for x in m], [x[3] for x in m], [x[5] for x in m])
    return [(vah, "PD VAH"), (poc, "PD POC"), (val, "PD VAL")]

# ---- Fibonacci ladders, 5m, regular session, own ATR ----
FIB_R = [0.0, 0.236, 0.382, 0.5, 0.618, 0.786, 1.0, 1.236, 1.382, 1.5, 1.618, 1.786, 2.0]
def rth(t): return (9, 30) <= (t.hour, t.minute) < (16, 0)
def fib_zig(b, at, rev):
    zD = 0; zExt = zLo = zHi = None
    for (t, o, h, l, c, v), a in zip(b, at):
        if a is None: continue
        zR = rev*a
        if zD == 0: zD = 1; zExt = h
        elif zD == 1:
            if h > zExt: zExt = h
            elif zExt - l >= zR: zHi = zExt; zD = -1; zExt = l
        else:
            if l < zExt: zExt = l
            elif h - zExt >= zR: zLo = zExt; zD = 1; zExt = h
    return zLo, (zExt if zD == 1 else zHi)
def fib_levels(sym, day, px, near=3, conf=0.10):
    b = [x for x in bars(sym, "60d", "5m", True) if rth(x[0]) and x[0].date() < day]
    at = atr_series(b)
    cands = []
    for s, rev in ((0, 5.0), (1, 3.0)):
        lo, hi = fib_zig(b, at, rev)
        if lo is None or hi is None: continue
        for r in FIB_R:
            p = hi - r*(hi - lo); nm = ("major " if s == 0 else "recent ") + ("%.3f" % r).rstrip('0').rstrip('.')
            hit = [j for j, c in enumerate(cands) if c[2] == 1 and abs(c[0]-p) <= conf*at[-1]] if s == 1 else []
            if hit: cands[hit[0]] = (cands[hit[0]][0], cands[hit[0]][1] + " = " + nm, 3)
            else: cands.append((p, nm, s+1))
    up = sorted([c for c in cands if c[0] > px], key=lambda c: c[0])[:near]
    dn = sorted([c for c in cands if c[0] <= px], key=lambda c: -c[0])[:near]
    return [(c[0], "fib " + c[1]) for c in up + dn]

# ---- the pasted plan ----
def plan_levels(pine_text, sym):
    m = [re.search(r'planText\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"', pine_text),
         re.search(r'planText2\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"', pine_text)]
    out = []
    for mm in m:
        txt = mm.group(1).replace('\\n', '\n'); inb = False
        for ln in txt.split('\n'):
            bare = ln.replace('^', ''); cp = bare.find(':')
            if cp > 0:
                tk = bare[:cp].replace(' ', '').upper(); body = bare[cp+1:]
                inb = (tk == sym) and not re.search(r'\d', body); continue
            if not inb: continue
            s = ln.lstrip()
            if s[:1] in '<>':
                mt = re.match(r'([<>])\s*([\d.]+)\s*=>', s)
                if mt: out.append((float(mt.group(2)), "plan trigger %s %s" % (mt.group(1), mt.group(2))))
            elif re.match(r'[\d.]+\s*[-*]', s) and not s.lower().startswith(('bias', 'from', 'was')):
                v = float(re.match(r'[\d.]+', s).group(0)); out.append((v, "plan level " + s[:60]))
    seen = {}; 
    for v, n in out: seen.setdefault(round(v, 2), n)
    return sorted(seen.items(), key=lambda x: -x[0])


# Hand-pasted A+ ladders against the Swing Levels indicator's own pre-open levels, scored on the
# session's turning points. A turning point is a 5m regular-session extreme that price then left by
# R = 0.15 daily ATR (about one ladder u). A set "hits" a turning point with a level within
# TOL = 0.05 daily ATR of it. A set with more levels covers more of the range and hits more by
# chance, so each set's hits are set against what its coverage of the day's range would give a
# random price: lift = hits / (coverage x turning points). Lift 1 is no better than chance.
import io, glob, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
MON = {'Nov': 11, 'Dec': 12}
KEY = re.compile(r'Rejection|Breakdown|Breakout|Bounce')
def blocks():
    out = {}
    files = sorted(glob.glob(ROOT + 'scalp-levels/docs/*.txt')) + [ROOT + 'scalp-levels/pine/scalp-levels.pine']
    for f in files:
        t = io.open(f, encoding='utf-8').read().replace('\\n', '\n')
        for m in re.finditer(r'A\+ Scalp Setups - [A-Za-z]+ ([A-Za-z]{3}) (\d+)', t):
            d = date(2026, MON[m.group(1)], int(m.group(2)))
            seg = t[m.end():]; nx = seg.find('A+ Scalp Setups'); seg = seg[:nx if nx >= 0 else len(seg)]
            cur = None; got = {}
            for ln in seg.split('\n'):
                s = ln.strip()
                if re.fullmatch(r'[A-Z]{2,5}', s): cur = s; continue
                if cur and KEY.search(s):
                    got.setdefault(cur, set()).update(float(x) for x in re.findall(r'\d+\.\d+', s))
            for tk, lv in got.items():
                if len(lv) >= 8: out.setdefault((d, tk), sorted(lv))
    return out

def pivots(sess, R):
    piv = []; d = 0; hiE, loE = sess[0][2], sess[0][3]
    for t, o, h, l, c, v in sess:
        if d == 0:
            hiE = max(hiE, h); loE = min(loE, l)
            if h - loE >= R: piv.append(loE); d = 1; ext = h
            elif hiE - l >= R: piv.append(hiE); d = -1; ext = l
        elif d == 1:
            if h > ext: ext = h
            elif ext - l >= R: piv.append(ext); d = -1; ext = l
        else:
            if l < ext: ext = l
            elif h - ext >= R: piv.append(ext); d = 1; ext = h
    return piv

def coverage(lv, lo, hi, tol):
    iv = sorted((max(lo, p - tol), min(hi, p + tol)) for p in lv if p + tol >= lo and p - tol <= hi)
    cov = 0.0; end = lo
    for a, b in iv:
        a = max(a, end)
        if b > a: cov += b - a; end = b
    return cov / (hi - lo)

def prev_value_any(sym, pday):
    m = [x for x in bars(sym, "7d", "1m", True) if x[0].date() == pday]
    src = '1m'
    if len(m) < 100:
        m = [x for x in bars(sym, "60d", "5m", True) if x[0].date() == pday]; src = '5m'
    poc, vah, val = vp_calc([x[2] for x in m], [x[3] for x in m], [x[5] for x in m])
    return [(vah, "PD VAH"), (poc, "PD POC"), (val, "PD VAL")], src

import os
TOL, RR = float(os.environ.get('TOL', 0.05)), float(os.environ.get('RR', 0.15))
SETS = ('hand', 'swing', 'map', 'value', 'fib', 'agreed', 'hand only', 'swing only', 'control')
agg = {k: [0, 0.0, 0] for k in SETS}     # hits, expected, pivots
perday = []; src5 = 0
bl = blocks()
for (d, sym), hand in sorted(bl.items()):
    if d >= date(2026, 12, 21): continue
    daily = bars(sym, "2y", "1d", False)
    five = bars(sym, "60d", "5m", True)
    sess = [x for x in five if x[0].date() == d and rth(x[0])]
    if len(sess) < 70: continue
    days = sorted({x[0].date() for x in daily if x[0].date() < d}); pday = days[-1]
    px = sess[0][1]
    mp, A, leg, band = swing_map(daily, d, px)
    pv, src = prev_value_any(sym, pday); src5 += src == '5m'
    fb = fib_levels(sym, d, px)
    tol, R = TOL*A, RR*A
    lo, hi = min(x[3] for x in sess), max(x[2] for x in sess)
    piv = pivots(sess, R)
    sw = [p for p, _ in mp + pv + fb]
    S = {'hand': hand, 'swing': sw, 'map': [p for p, _ in mp], 'value': [p for p, _ in pv], 'fib': [p for p, _ in fb]}
    pdb = [x for x in daily if x[0].date() == pday][0]
    pm = [x for x in five if x[0].date() == d and not rth(x[0]) and x[0].hour < 10]
    S['control'] = [pdb[2], pdb[3], pdb[4]] + ([max(x[2] for x in pm), min(x[3] for x in pm)] if pm else [])
    S['agreed'] = [p for p in hand if any(abs(p - q) <= tol for q in sw)]
    S['hand only'] = [p for p in hand if p not in S['agreed']]
    S['swing only'] = [q for q in sw if not any(abs(p - q) <= tol for p in hand)]
    row = [d, sym, len(piv)]
    for k in SETS:
        lv = S[k]
        hits = sum(any(abs(x - p) <= tol for p in lv) for x in piv)
        exp = coverage(lv, lo, hi, tol) * len(piv)
        agg[k][0] += hits; agg[k][1] += exp; agg[k][2] += len(piv)
        row.append((hits, exp))
    perday.append(row)

print('%d ticker-days, %s to %s; previous-day value area from 5m bars on %d of them (1m where Yahoo still has it)' % (
    len(perday), perday[0][0], perday[-1][0], src5))
print('turning points: %d\n' % agg['hand'][2])
print('  %-11s %5s %8s %6s' % ('set', 'hits', 'chance', 'lift'))
for k in SETS:
    h, e, n = agg[k]
    print('  %-11s %5d %8.1f %6.2f' % (k, h, e, h / e if e else float('nan')))
import random
random.seed(1)
# a bootstrap over ticker-days for the two headline sets and their difference
idx = {k: 3 + i for i, k in enumerate(SETS)}
def lift(rows, k):
    h = sum(r[idx[k]][0] for r in rows); e = sum(r[idx[k]][1] for r in rows); return h / e if e else 0
bs = {'hand': [], 'swing': [], 'diff': []}
for _ in range(4000):
    s = [random.choice(perday) for _ in perday]
    a, b = lift(s, 'hand'), lift(s, 'swing'); bs['hand'].append(a); bs['swing'].append(b); bs['diff'].append(a - b)
for k, v in bs.items():
    v.sort(); print('  bootstrap %-5s 95%% [%.2f, %.2f]' % (k, v[100], v[3899]))
print()
for sym in ('SPY', 'TSLA', 'NVDA', 'QQQ'):
    rs = [r for r in perday if r[1] == sym]
    print('  %-5s %2d days  hand lift %.2f  swing lift %.2f' % (sym, len(rs), lift(rs, 'hand'), lift(rs, 'swing')))
