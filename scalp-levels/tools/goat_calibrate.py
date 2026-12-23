#!/usr/bin/env python3
"""Check the computed ladder against GOAT's own ladders, and score it with the break-pair target test.

The math the indicator and both generators share, read off GOAT's ladders on 22 Dec 2026:
  u        = 0.15 x the SIMPLE 14-day average of daily true range, through yesterday's close
  triggers = pre-market high + 0.16 u  |  pre-market low - 0.16 u   (5m bars opening before 09:15 ET)
  T1 = trigger +/- 1.35 u up, 1.27 u down;  T2 = T1 +/- 1 u;  T3 = trigger +/- 5.23 u up, 4.99 u down
The constants are read from gen_pm.py, so this always checks what is published.

GOAT ladders compared: the archived A+ break pairs (docs/*.txt and the Pine box) and the chart
reads listed in READS. GOAT's method changed around 10 Dec - before it, u is not 0.15 x ATR - so
only ladders from 10 Dec on are scored. Run: python3 scalp-levels/tools/goat_calibrate.py
"""
import io, os, random, statistics as st
from datetime import date, datetime
HERE = os.path.dirname(os.path.abspath(__file__))
tt = io.open(os.path.join(HERE, 'target_test.py'), encoding='utf-8').read()
ROOT = os.path.join(HERE, '..', '..') + '/'
exec(tt[:tt.index('L = ladders()')])          # ladders(), get(), run(), ET
ROOT = os.path.join(HERE, '..', '..') + '/'
gp = io.open(os.path.join(HERE, 'gen_pm.py'), encoding='utf-8').read()
i = gp.index('UNIT,GAP'); exec(gp[i:gp.index('\n', gp.index('SPIKE =', i))])
SINCE = date(2026, 12, 10)
READS = {  # read off GOAT Scalps Alpha on the owner's charts
    (date(2026, 12, 14), 'META'): (689.73, 697.90, 701.98, 711.00, 681.48, 677.37, 673.28, 663.09),
    (date(2026, 12, 21), 'GOOGL'): (294.40, 295.43, 296.71, 308.44, 292.55, 291.00, 289.73, 283.34),
    (date(2026, 12, 21), 'AAPL'): (339.23, 341.55, 342.57, 344.57, 336.40, 335.50, 334.48, 330.70),
    (date(2026, 12, 21), 'MSFT'): (461.48, 466.32, 468.59, 475.55, 458.05, 453.28, 451.01, 446.13),
}
_d, _x = {}, {}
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
def satr(sym, d, n=14):
    db = [b for b in daily(sym) if b[0] < d]
    tr = [max(db[i][1]-db[i][2], abs(db[i][1]-db[i-1][3]), abs(db[i][2]-db[i-1][3])) for i in range(1, len(db))]
    return sum(tr[-n:])/n
def pm(sym, d, u=None):
    # with u, a high or low more than SPIKE u past the next bar's is skipped, as gen_pm.py does
    b = [x for x in ext(sym) if x[0].date() == d and (x[0].hour, x[0].minute) < (9, 15)]
    if not b: return (None, None)
    hs = sorted((x[2] for x in b), reverse=True); ls = sorted(x[3] for x in b)
    hi, lo = hs[0], ls[0]
    if u and SPIKE > 0 and len(hs) > 1 and hs[0] - hs[1] > SPIKE*u: hi = hs[1]
    if u and SPIKE > 0 and len(ls) > 1 and ls[1] - ls[0] > SPIKE*u: lo = ls[1]
    return hi, lo
def ladder(sym, d):
    if pm(sym, d)[0] is None: return None
    u = UNIT*satr(sym, d); hi, lo = pm(sym, d, u); up, dn = hi + BUF*u, lo - BUF*u
    return [up, up+T1U*u, up+(T1U+1)*u, up+T3U*u, dn, dn-T1D*u, dn-(T1D+1)*u, dn-T3D*u], u
G = dict(READS)
for (d, s), A in ladders().items():
    bo, bd = A['Breakout'], A['Breakdown']; G[(d, s)] = tuple([bo[0]] + bo[1] + [bd[0]] + bd[1])
G = {k: v for k, v in G.items() if k[0] >= SINCE and k[0] < datetime.now(ET).date()}
print('constants: u = %.2f x simple ATR14, triggers %.2f u outside the pre-market range, T1 %.2f / %.2f, T3 %.2f / %.2f' % (UNIT, BUF, T1U, T1D, T3U, T3D))
print('\n%d GOAT ladders since %s, computed beside each (miss in GOAT\'s u):' % (len(G), SINCE))
ue, te, ge = [], [], []
for (d, s), g in sorted(G.items()):
    r = ladder(s, d)
    if not r: print('  %s %-5s no pre-market bars' % (d, s)); continue
    c, uc = r; ug = g[2] - g[1]
    ue.append(abs(uc - ug)/ug); m = [abs(a - b)/ug for a, b in zip(c, g)]
    te += [m[0], m[4]]; ge += m[1:4] + m[5:8]
    print('  %s %-5s u %.2f vs %.2f   triggers %.2f | %.2f vs %.2f | %.2f   miss %.2f / %.2f u   targets median %.2f u' % (d, s, uc, ug, c[0], c[4], g[0], g[4], m[0], m[4], st.median(m[1:4] + m[5:8])))
print('\nu: median %.1f%% off.  triggers: median %.2f u off, %d of %d within 0.10 u.  targets: median %.2f u off, %d of %d within 0.5 u.' % (
    100*st.median(ue), st.median(te), sum(x <= 0.10 for x in te), len(te), st.median(ge), sum(x <= 0.5 for x in ge), len(ge)))
# target test, same rules as target_test.py: T1 before an equal move against, vs the ladder shifted
TICK = ['SPY', 'QQQ', 'NVDA', 'TSLA', 'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'AMD', 'AVGO', 'NFLX', 'MU', 'PLTR']
SH = [s*k/2 for k in range(1, 9) for s in (1, -1)]
rows = []; now = datetime.now(ET)
for sym in TICK:
    x = ext(sym)
    for d in sorted({b[0].date() for b in x}):
        sess = [b for b in x if b[0].date() == d and (9, 30) <= (b[0].hour, b[0].minute) < (16, 0)]
        if len(sess) < 40 or (d == now.date() and now.hour < 16): continue
        prev = [b for b in x if b[0].date() < d and (9, 30) <= (b[0].hour, b[0].minute) < (16, 0)]
        if not prev or len([b for b in daily(sym) if b[0] < d]) < 30: continue
        r = ladder(sym, d)
        if not r: continue
        c, u = r
        L = {'Breakout': (c[0], c[1:4]), 'Breakdown': (c[4], c[5:8]), 'Rejection': (1e9, [1e9]*3), 'Bounce': (-1e9, [-1e9]*3)}
        real = run(L, sess, prev[-1][4]); sh = [run(L, sess, prev[-1][4], k*u) for k in SH]
        for kk in ('Breakout', 'Breakdown'): rows.append((d, real[kk], [y[kk] for y in sh if y[kk] is not None]))
def wr(rs):
    w = sum(r[1] == 'win' for r in rs) + 0.5*sum(r[1] == 'both' for r in rs); n = sum(r[1] in ('win', 'loss', 'both') for r in rs); return w, n
w, n = wr([r[1] for r in rows if r[1]]); sw, sn = wr([y for r in rows for y in r[2]])
random.seed(3); dates = sorted({r[0] for r in rows}); byd = {}
for r in rows: byd.setdefault(r[0], []).append(r)
bs = []
for _ in range(2000):
    smp = [r for q in (random.choice(dates) for _ in dates) for r in byd[q]]
    a1, b1 = wr([r[1] for r in smp if r[1]]); a2, b2 = wr([y for r in smp for y in r[2]]); bs.append(a1/b1 - a2/b2)
bs.sort()
print('\ntarget test, %d stocks x %d sessions: fired %d, T1 first %.1f/%d = %.0f%%, same ladder shifted %.0f%%, difference %+.0f [%+.0f, %+.0f]' % (
    len(TICK), len(dates), sum(1 for r in rows if r[1]), w, n, 100*w/n, 100*sw/sn, 100*(w/n - sw/sn), 100*bs[50], 100*bs[1949]))
