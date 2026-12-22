# Our computed ladder, rebuilt for every past morning from what was known before 09:15, scored with the
# same break-pair target test as the A+ ladders, and compared against the A+/GOAT ladder where one exists.
# Run from anywhere: python3 scalp-levels/tools/computed_test.py. Results: RULES.md, 22 Dec.
import sys, io, os, json, random, statistics as st
from datetime import datetime, timedelta
BASE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
tt = io.open(BASE + 'scalp-levels/tools/target_test.py', encoding='utf-8').read()
exec(tt[:tt.index('L = ladders()')]); ROOT = BASE           # ladders(), get(), run(), score(), KINDS, ET
# The constants and Wilder ATR the generator used until 22 Dec 2026, pinned so this reproduces the
# result recorded that day. The current method is checked by goat_calibrate.py.
UNIT, GAP, T1U, T1D, T3U, T3D = 0.1569, 2.33, 1.14, 1.51, 3.95, 5.69
def atr14(bars, n=14):
    tr = [max(bars[i][1]-bars[i][2], abs(bars[i][1]-bars[i-1][3]), abs(bars[i][2]-bars[i-1][3])) for i in range(1, len(bars))]
    a = sum(tr[:n])/n
    for x in tr[n:]: a = (a*(n-1)+x)/n
    return a
_d = {}; _x = {}
def daily(sym):
    if sym not in _d:
        r = get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=1y&interval=1d" % sym)["chart"]["result"][0]; q = r["indicators"]["quote"][0]
        _d[sym] = [(datetime.fromtimestamp(t, ET).date(), h, l, c) for t, o, h, l, c in zip(r["timestamp"], q["open"], q["high"], q["low"], q["close"]) if None not in (o, h, l, c)]
    return _d[sym]
def ext(sym):
    if sym not in _x:
        r = get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=60d&interval=5m&includePrePost=true" % sym)["chart"]["result"][0]; q = r["indicators"]["quote"][0]
        _x[sym] = [(datetime.fromtimestamp(t, ET), o, h, l, c) for t, o, h, l, c in zip(r["timestamp"], q["open"], q["high"], q["low"], q["close"]) if None not in (o, h, l, c)]
    return _x[sym]
rth = lambda t: (9, 30) <= (t.hour, t.minute) < (16, 0)
def ladder(c, u):
    up, dn = c + GAP/2*u, c - GAP/2*u
    return {'Breakout': (up, [up + k*u for k in (T1U, T1U+1, T3U)]), 'Breakdown': (dn, [dn - k*u for k in (T1D, T1D+1, T3D)]),
            'Rejection': (1e9, [1e9]*3), 'Bounce': (-1e9, [-1e9]*3)}
APLUS = ladders()
TICK = ['SPY', 'QQQ', 'NVDA', 'TSLA', 'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'AMD', 'AVGO', 'NFLX', 'MU', 'PLTR']
SHIFTS = [s*k/2 for k in range(1, 9) for s in (1, -1)]
BP = ('Breakout', 'Breakdown')
rows = []; cal = []
now = datetime.now(ET)
for sym in TICK:
    x = ext(sym); dd = daily(sym)
    days = sorted({b[0].date() for b in x})
    for d in days:
        sess = [b for b in x if b[0].date() == d and rth(b[0])]
        if len(sess) < 40 or (d == now.date() and now.hour < 16): continue
        prev = [b for b in x if b[0].date() < d and rth(b[0])]
        pm = [b for b in x if b[0].date() == d and (b[0].hour, b[0].minute) < (9, 15)]
        k = [i for i, b in enumerate(dd) if b[0] < d]
        if not prev or not pm or len(k) < 30: continue
        a = atr14(dd[:k[-1]+1]); u = UNIT*a; pc = dd[k[-1]][3]
        mid = (max(b[2] for b in pm) + min(b[3] for b in pm))/2
        for name, c in (('pm-mid', mid), ('prev-close', pc)):
            L = ladder(c, u)
            real = run(L, sess, prev[-1][4]); sh = [run(L, sess, prev[-1][4], s*u) for s in SHIFTS]
            for kk in BP: rows.append((name, sym, d, kk, real[kk], [y[kk] for y in sh if y[kk] is not None]))
        if (d, sym) in APLUS:
            A = APLUS[(d, sym)]; bo, bd = A['Breakout'], A['Breakdown']
            ua = bo[1][1] - bo[1][0]; ca = (bo[0] + bd[0])/2
            spot = pm[-1][4]
            cal.append((sym, d, ua/a, (ca - mid)/ua, (ca - pc)/ua, (ca - spot)/ua, (bo[0]-bd[0])/ua,
                        (bo[1][0]-bo[0])/ua, (bd[0]-bd[1][0])/ua, (bo[1][2]-bo[0])/ua, (bd[0]-bd[1][2])/ua,
                        bo[0] > max(b[2] for b in pm) and bd[0] < min(b[3] for b in pm)))
def wr(rs):
    w = sum(r[1] == 'win' for r in rs) + 0.5*sum(r[1] == 'both' for r in rs); n = sum(r[1] in ('win', 'loss', 'both') for r in rs); return w, n
print('CALIBRATION against the A+/GOAT ladder, %d ticker-days' % len(cal))
med = lambda i: st.median(c[i] for c in cal)
mad = lambda i: st.median(abs(c[i]) for c in cal)
print('  u/ATR median %.4f (generator %.4f)   gap %.2f u (%.2f)   up T1 %.2f (%.2f)  dn T1 %.2f (%.2f)  up T3 %.2f (%.2f)  dn T3 %.2f (%.2f)' % (
    med(2), UNIT, med(6), GAP, med(7), T1U, med(8), T1D, med(9), T3U, med(10), T3D))
for i, nm in ((3, 'pre-market range mid'), (4, 'previous close'), (5, 'last pre-market print before 09:15')):
    print('  centre miss vs %-36s median |miss| %.2f u   within 1 u: %d/%d' % (nm, mad(i), sum(abs(c[i]) <= 1 for c in cal), len(cal)))
sb = [c for c in cal if c[11]]; nb = [c for c in cal if not c[11]]
print('  straddling the pm range: %d, |miss| vs pm mid %.2f u;  not straddling: %d, %.2f u (vs prev close %.2f u)' % (
    len(sb), st.median(abs(c[3]) for c in sb) if sb else float('nan'), len(nb), st.median(abs(c[3]) for c in nb), st.median(abs(c[4]) for c in nb)))
print('\nTARGET TEST, break pair only (T1 before an equal move against)')
random.seed(3)
for name in ('pm-mid', 'prev-close'):
    for grp, f in (('A+ tickers', lambda s: s in ('SPY', 'QQQ', 'NVDA', 'TSLA')), ('other ten', lambda s: s not in ('SPY', 'QQQ', 'NVDA', 'TSLA')), ('all 14', lambda s: True)):
        rs = [r for r in rows if r[0] == name and f(r[1])]
        fr = [r[4] for r in rs if r[4]]
        w, n = wr(fr); sw, sn = wr([y for r in rs for y in r[5]])
        dates = sorted({r[2] for r in rs}); byd = {}
        for r in rs: byd.setdefault(r[2], []).append(r)
        bs = []
        for _ in range(2000):
            s = [r for q in (random.choice(dates) for _ in dates) for r in byd[q]]
            a1, b1 = wr([r[4] for r in s if r[4]]); a2, b2 = wr([y for r in s for y in r[5]])
            bs.append((a1/b1 if b1 else .5) - (a2/b2 if b2 else .5))
        bs.sort()
        t1 = sum(x[0] >= 1 for x in fr)/max(1, len(fr))
        print('  %-10s %-10s fired %4d  T1 by close %3.0f%%  T1 first %5.1f/%-4d = %3.0f%%  shifted %3.0f%%  diff %+3.0f [%+3.0f, %+3.0f]  %d dates' % (
            name, grp, len(fr), 100*t1, w, n, 100*w/n, 100*sw/sn, 100*(w/n - sw/sn), 100*bs[50], 100*bs[1949], len(dates)))
