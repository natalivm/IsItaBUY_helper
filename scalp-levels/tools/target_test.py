# Once an A+ setup triggers, does price go on to its first target? Run from anywhere:
# python3 scalp-levels/tools/target_test.py. Results: RULES.md, 21 Dec.
#
# Every A+ block in the archives and the live box, 5m regular-session bars from Yahoo, and the
# firing rules copied from the indicator (pine/scalp-levels.pine, "Setup triggers"): Breakout on a
# close above the trigger after a close at or under it, Breakdown the mirror, Rejection when the
# high reaches the trigger and the whole body stays under it, Bounce the mirror; each fires once a
# session, and targets count from the next bar on, high >= target (long) or low <= target (short).
#
# The indicator only ever asks "was T1 reached by the close", which a trade with no stop answers
# yes to more often than it deserves. So the test that carries a verdict is symmetric: from the
# firing bar's close, did price reach T1 before it went the same distance the other way? A
# random walk wins that half the time. And so that the market's own habits (drift, intraday mean
# reversion) are not credited to the ladder, the same test runs on the same ladder shifted up and
# down by half-u steps out to 4 u: if placement carries information, the real ladder beats its
# shifted copies.
import io, re, glob, os, json, time, random, urllib.request
from datetime import datetime, timezone, timedelta, date
ET = timezone(timedelta(hours=-5))
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..') + '/'
MON = {'Nov': 11, 'Dec': 12}
KINDS = ('Breakout', 'Breakdown', 'Rejection', 'Bounce')
DOWN = {'Breakdown', 'Rejection'}

def ladders():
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
                if not cur: continue
                b = re.match(r'(?:Bias )?\((before|after) 10:00\)\s*(.*)', s)
                if b: got.setdefault(cur, {}).setdefault('bias', {})[b.group(1)] = b.group(2); continue
                for k in ('Rejection', 'Breakdown', 'Breakout', 'Bounce'):
                    if k in s:
                        nums = [float(x) for x in re.findall(r'\d+\.\d+', s)]
                        if len(nums) == 4: got.setdefault(cur, {})[k] = (nums[0], nums[1:])
                        break
            for tk, st in got.items():
                if all(k in st for k in KINDS): out.setdefault((d, tk), st)
    return out

def get(u, t=5):
    for i in range(t):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=40).read().decode())
        except Exception:
            if i == t-1: raise
            time.sleep(2*(i+1))
_c = {}
def five(sym):
    if sym not in _c:
        r = get("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=60d&interval=5m&includePrePost=false" % sym)["chart"]["result"][0]
        q = r["indicators"]["quote"][0]; out = []
        for i, ts in enumerate(r["timestamp"]):
            if None in (q["open"][i], q["high"][i], q["low"][i], q["close"][i]): continue
            t = datetime.fromtimestamp(ts, ET)
            if (9, 30) <= (t.hour, t.minute) < (16, 0): out.append((t, q["open"][i], q["high"][i], q["low"][i], q["close"][i]))
        _c[sym] = out
    return _c[sym]

def run(st, sess, prev_close, shift=0.0):
    """One ladder over one session. Returns {kind: result or None if it never fired}."""
    res = {}
    for k in KINDS:
        trig, tg = st[k]; trig += shift; tg = [x + shift for x in tg]; dn = k in DOWN
        fired = None; pc = prev_close
        for i, (t, o, h, l, c) in enumerate(sess):
            go = (c > trig >= pc) if k == 'Breakout' else (c < trig <= pc) if k == 'Breakdown' else \
                 (h >= trig and max(o, c) < trig) if k == 'Rejection' else (l <= trig and min(o, c) > trig)
            pc = c
            if go: fired = i; break
        if fired is None: res[k] = None; continue
        e = sess[fired][4]; sgn = -1 if dn else 1
        after = sess[fired+1:]
        hit = 0
        for t, o, h, l, c in after:
            while hit < 3 and ((l <= tg[hit]) if dn else (h >= tg[hit])): hit += 1
        d = sgn * (tg[0] - e)                     # distance to T1 from the entry, in the trade's favour
        if d <= 0: sym = 'past'                   # the firing bar already closed at or past T1
        else:
            sym = 'open'; stop = e - sgn * d
            for t, o, h, l, c in after:
                w = (l <= tg[0]) if dn else (h >= tg[0]); s = (h >= stop) if dn else (l <= stop)
                if w and s: sym = 'both'; break
                if w: sym = 'win'; break
                if s: sym = 'loss'; break
        res[k] = (hit, sym, sess[fired][0])
    return res

def score(rs):
    """Symmetric win rate: wins over decided trades, a bar that touched both counting half."""
    w = sum(r[1] == 'win' for r in rs) + 0.5 * sum(r[1] == 'both' for r in rs)
    n = sum(r[1] in ('win', 'loss', 'both') for r in rs)
    return w, n

L = ladders()
SHIFTS = [s * k / 2 for k in range(1, 9) for s in (1, -1)]
rows = []          # (day, sym, kind, real result, [shifted results])
for (d, sym), st in sorted(L.items()):
    bars = five(sym)
    sess = [b for b in bars if b[0].date() == d]
    if d >= datetime.now(ET).date() or len(sess) < 40: continue   # finished sessions; 27 Nov closed at 13:00
    prev = [b for b in bars if b[0].date() < d]
    if not prev: continue
    u = st['Breakout'][1][1] - st['Breakout'][1][0]
    real = run(st, sess, prev[-1][4])
    sh = [run(st, sess, prev[-1][4], s * u) for s in SHIFTS]
    for k in KINDS:
        rows.append((d, sym, k, real[k], [x[k] for x in sh if x[k] is not None]))

days = sorted({(r[0], r[1]) for r in rows})
print('%d ticker-days on %d dates, %s to %s\n' % (len(days), len({d for d, _ in days}), days[0][0], days[-1][0]))
print('  %-10s %5s %6s %6s %6s %5s | %-30s | %s' % ('setup', 'fired', 'T1', 'T2', 'T3', 'past', 'T1 before an equal move against', 'shifted copies'))
def line(name, rs):
    fr = [r[3] for r in rs if r[3] is not None]
    n = len(fr)
    if not n: print('  %-10s %5d' % (name, 0)); return
    t = [sum(x[0] >= j for x in fr) / n for j in (1, 2, 3)]
    w, m = score(fr); op = sum(x[1] == 'open' for x in fr); bo = sum(x[1] == 'both' for x in fr)
    shw = shn = 0.0
    for r in rs:
        a, b = score(r[4]); shw += a; shn += b
    sht1 = sum(sum(x[0] >= 1 for x in r[4]) for r in rs) / max(1, sum(len(r[4]) for r in rs))
    print('  %-10s %5d %5.0f%% %5.0f%% %5.0f%% %5d | %4.1f/%-3d = %3.0f%%  (%d open, %d both) | %3.0f%% (T1 by close %3.0f%%)' % (
        name, n, 100*t[0], 100*t[1], 100*t[2], sum(x[1] == 'past' for x in fr), w, m, 100*w/m if m else float('nan'), op, bo,
        100*shw/shn if shn else float('nan'), 100*sht1))
for k in KINDS: line(k, [r for r in rows if r[2] == k])
line('break pair', [r for r in rows if r[2] in ('Breakout', 'Breakdown')])
line('all four', rows)

# Bootstrap over DATES, not ticker-days: SPY, QQQ, NVDA and TSLA on one day move together, so a
# ticker-day bootstrap would count one market move four times. Real minus its shifted copies.
random.seed(1)
byday = {}
for r in rows: byday.setdefault((r[0], r[1]), []).append(r)
dates = sorted({d for d, _ in days}); bydate = {}
for dd in days: bydate.setdefault(dd[0], []).append(dd)
def diff(ds, kinds):
    w = n = sw = sn = 0.0
    for dd in ds:
        for r in byday[dd]:
            if r[2] not in kinds: continue
            if r[3] is not None:
                a, b = score([r[3]]); w += a; n += b
            a, b = score(r[4]); sw += a; sn += b
    return (w / n if n else 0.5), (sw / sn if sn else 0.5)
print()
for name, kinds in (('break pair', ('Breakout', 'Breakdown')), ('all four', KINDS)):
    bs = []; br = []
    for _ in range(4000):
        dd = [random.choice(dates) for _ in dates]; s = [x for q in dd for x in bydate[q]]
        a, b = diff(s, kinds); bs.append(a - b); br.append(a)
    bs.sort(); br.sort()
    a, b = diff(days, kinds)
    print('  %-10s real %3.0f%% 95%% [%3.0f%%, %3.0f%%]   real minus shifted %+4.0f pts 95%% [%+4.0f, %+4.0f]' % (
        name, 100*a, 100*br[100], 100*br[3899], 100*(a - b), 100*bs[100], 100*bs[3899]))
print()
for sym in sorted({r[1] for r in rows}):
    rs = [r[3] for r in rows if r[1] == sym and r[2] in ('Breakout', 'Breakdown') and r[3] is not None]
    w, n = score(rs)
    print('  %-5s break pair fired %2d, T1 by close %3.0f%%, T1 first %4.1f/%-2d' % (
        sym, len(rs), 100 * sum(x[0] >= 1 for x in rs) / max(1, len(rs)), w, n))

# Secondary splits on the break pair, each a smaller sample: none of these is a finding on its own.
def wr(rs, both_loss=False):
    w = sum(x[1] == 'win' for x in rs) + (0 if both_loss else 0.5) * sum(x[1] == 'both' for x in rs)
    n = sum(x[1] in ('win', 'loss', 'both') for x in rs); return w, n
bp = [r for r in rows if r[2] in ('Breakout', 'Breakdown') and r[3] is not None]
w, n = wr([r[3] for r in bp], True)
print('\n  break pair with a bar that touched both counted as a loss: %d/%d = %.0f%%' % (w, n, 100*w/n))
half = dates[len(dates)//2]
for nm, f in (('dates before %s' % half, lambda r: r[0] < half), ('dates from %s' % half, lambda r: r[0] >= half),
              ('fired before 10:00', lambda r: r[3][2].hour < 10), ('fired 10:00 on', lambda r: r[3][2].hour >= 10)):
    w, n = wr([r[3] for r in bp if f(r)])
    print('  %-26s T1 first %4.1f/%-2d = %3.0f%%' % (nm, w, n, 100*w/n if n else float('nan')))
def lean(txt):
    return 1 if 'Bullish' in txt else -1 if 'Bearish' in txt else 0
agree = {1: [], 0: [], -1: []}
for r in bp:
    b = L[(r[0], r[1])].get('bias', {}); txt = b.get('before' if r[3][2].hour < 10 else 'after', '')
    agree[lean(txt) * (-1 if r[2] == 'Breakdown' else 1)].append(r[3])
for v, nm in ((1, 'with the bias'), (0, 'bias neutral'), (-1, 'against the bias')):
    w, n = wr(agree[v])
    print('  %-26s T1 first %4.1f/%-2d = %3.0f%%' % (nm, w, n, 100*w/n if n else float('nan')))
