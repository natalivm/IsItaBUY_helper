#!/usr/bin/env python3
"""What swing-levels.pine does on a fast chart, ported and replayed on the bars it was changed for.

Asked for on Thu 17 Dec: the trendlines on the 5- and 15-minute charts came and went, and the levels on
MU sat every $2 to $3 when what is wanted is larger chunks. Three rules came of it:

  · Trendlines. The line drawn stays a candidate while it holds, and a new one has to touch more
    pivots to take its place. Only closed bars can break a line: the bar still trading is judged
    once it closes. A line is anchored on one of the three most recent pivots, not the two. And
    under 1D a line is in play within 1.5 daily ATR of the close as well as within 6 of the chart's
    own ATR, whichever is wider: on a 5-minute chart six of its ATR is under half a day's range.
  · Fibonacci. Under 1h the swings are counted in the daily ATR as of the day before, so the
    ladders are the daily chart's, give or take where inside a day a turn is confirmed.
  · Spacing. Under 1h a computed line within 0.15 daily ATR of a line already drawn is named on
    that line's label, with its own price, instead of drawing a line of its own. Pasted lines come
    first and are never merged with each other; then the Fibonacci levels, the POC, the value area's
    edges, the previous session's, the VWAP and the AVWAPs, in the order the Pine draws them.

The same day the last two were taken back everywhere but MU: they hold only on the tickers in
fastSyms, MU by default, and every other chart draws its levels as before. The trendline rules
hold on every chart.

The bars are Yahoo's, rounded to the cent, to the close of Wed 16 Dec (fixtures/fast_bars_dec16.json):
MU at 5 minutes and TSLA and QQQ at 15, each from 24 Sep, their daily bars, and the 1-minute bars of 15
and 16 Dec the day's volume profile is built from. The trendlines are replayed as a chart watched live
sees them: each of the last 300 bars in turn is the bar still trading, with the line found on the bar
before it as the one drawn. The daily charts are replayed on fib_bars_dec11.json, two years to 11 Dec.

Later that day, also on request: on a chart showing extended hours the quiet pre- and post-market
bars made Fibonacci swings of their own, and TSLA's 5m ladder shrank to a few dollars. With
extended hours shown the swings are now read off the regular session's bars alone, counted in their
own ATR (fibRth, on by default). fixtures/ext_bars_dec17.json holds TSLA's 5m bars with extended
hours from 19 Nov to 12:10 ET on 17 Dec, and its daily bars.

The swing map of 17 Dec (fib-check.py has its rule) is drawn on these charts too: the daily swing as
of the day before, its decision and two targets either way. A level is named on a pasted line within
fibConf daily ATR of it, or on a Fibonacci line drawn, the decision anywhere in its zone, and with
larger chunks on any line drawn before it, so the spacing below counts it.

On Tue 22 Dec, asked for on NVDA's 5 and 15 minute charts ("i need line on 5 min and 15 min intraday
so it could fall back to nearest swing points"): where no trendline holds on a side of a fast chart,
the nearer swings are searched by the same rules, pivots of 3 bars either side anchored on their 10
latest, within the usual reach and then, for when a gap has left every line further off than that,
within 3 daily ATR. fixtures/nvda_fast_dec22.json holds NVDA's 5 and 15 minute bars, regular and
with extended hours, to 14:17 ET on 22 Dec, and its daily bars.

Run from swing-levels/: python3 tools/fast-check.py. The replay runs it too.
"""
import json, pathlib, importlib.util, datetime as dt, sys

HERE = pathlib.Path(__file__).resolve().parent
BARS = json.load(open(HERE / 'fixtures' / 'fast_bars_dec16.json', encoding='utf-8'))
NVDA = json.load(open(HERE / 'fixtures' / 'nvda_fast_dec22.json', encoding='utf-8'))
EXT = json.load(open(HERE / 'fixtures' / 'ext_bars_dec17.json', encoding='utf-8'))


def _load(name, f):
    spec = importlib.util.spec_from_file_location(name, HERE / f)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


fc = _load('fib_check_fast', 'fib-check.py')
vc = _load('vp_check_fast', 'vp-check.py')
sys.path.insert(0, str(HERE))
import swing_plan as sp

ET = dt.timezone(dt.timedelta(hours=-5))    # New York in December
PIV, LOOK, TOL, TOUCH, CAP = 10, 5, 0.10, 0.30, 400     # pivLen, tlLook, tlTol, tlTouch, SCANCAP
MAXPIV, LV_TOL, LV_MIN_T, LV_MAX_D, LV_MAX = 60, 0.5, 2, 8.0, 8  # MAXPIV, lvTol, lvMinT, lvMaxD, lvMax
MAXD, MAXDD = 6.0, 1.5                                  # tlMaxD, tlMaxDd
FB_LEN, FB_ANCH, FB_FAR = 3, 10, 3.0                    # tlFbLen, FB_ANCH, tlFbFar
FAST_MIN, FAST_GAP = 60, 0.15                           # fastMin, fastGap
FAST_SYMS = ('MU',)                                     # fastSyms
WINDOW = 300


def day(t):
    return dt.datetime.fromtimestamp(t, ET).date()


def day_atr(b, d):
    """dA1 on every bar of b: the daily ATR as of the day before the bar's own day."""
    A, days = fc.atr14(d), [day(t) for t in d['t']]
    out, k = [], -1
    for t in b['t']:
        dy = day(t)
        while k + 1 < len(days) and days[k + 1] < dy:
            k += 1
        out.append(A[k] if k >= 0 else None)
    return out


def day_atr_now(b, d):
    """dA on the last bar, the day's ATR with the day itself in it: what the last-bar block folds by."""
    A, days = fc.atr14(d), [day(t) for t in d['t']]
    return A[days.index(day(b['t'][-1]))]


# ── Extended hours ──
def regular(t):
    """session.ismarket: a bar that opens inside 9:30 to 16:00 New York time."""
    x = dt.datetime.fromtimestamp(t, ET).time()
    return dt.time(9, 30) <= x < dt.time(16, 0)


def regular_atr(b, mask):
    """rthA in the Pine: ta.atr(14) kept on the regular session's bars alone, each one's true range
    taken from the regular bar before it, and carried unchanged across the others."""
    out, a, s, n, c1 = [], None, 0.0, 0, None
    for i in range(len(b['c'])):
        if mask[i]:
            h, l = b['h'][i], b['l'][i]
            tr = h - l if c1 is None else max(h - l, abs(h - c1), abs(l - c1))
            n += 1
            if n <= 14:
                s += tr
                a = s / 14 if n == 14 else None
            else:
                a = (a * 13 + tr) / 14
            c1 = b['c'][i]
        out.append(a)
    return out


# ── Trendlines ──
def pivots(b, n=PIV):
    """ta.pivothigh and ta.pivotlow: (bar, price) for a high above the n bars before it and not below
    the n after it, known n bars later. Of two equal highs the first is the pivot."""
    H, L = b['h'], b['l']
    ph, pl = [], []
    for i in range(n, len(H) - n):
        if all(H[k] < H[i] for k in range(i - n, i)) and all(H[k] <= H[i] for k in range(i + 1, i + n + 1)):
            ph.append((i, H[i]))
        if all(L[k] > L[i] for k in range(i - n, i)) and all(L[k] >= L[i] for k in range(i + 1, i + n + 1)):
            pl.append((i, L[i]))
    return ph, pl


def holds(b, line, is_high, tol, far, k_end, last):
    """tlHolds: no body from the first anchor to k_end through the line by more than tol, and the line
    no further than far from the close of the last bar."""
    x1, y1, sl = line
    for k in range(max(x1, last - CAP), k_end + 1):
        la = y1 + sl * (k - x1)
        v = max(b['o'][k], b['c'][k]) if is_high else min(b['o'][k], b['c'][k])
        if (is_high and v > la + tol) or (not is_high and v < la - tol):
            return False
    return abs(y1 + sl * (last - x1) - b['c'][last]) <= far


def touches(piv, line, ttol):
    x1, y1, sl = line
    return sum(1 for x, p in piv if abs(p - (y1 + sl * (x - x1))) <= ttol)


def find_tl(b, piv, is_high, last, atr, far, k_end, prev=None, anchors=3):
    """findTl on bar last: the best line as (x1, y1, slope), or None. prev is the line drawn before,
    a candidate while it holds; a new line has to touch more pivots to replace it."""
    n = len(piv)
    if n < 2 or not atr:
        return None
    tol, ttol = atr * TOL, atr * TOUCH
    best, best_t = None, -1
    if prev is not None and holds(b, prev, is_high, tol, far, k_end, last):
        best, best_t = prev, touches(piv, prev, ttol)
    for jj in range(anchors):
        j = n - 1 - jj
        if j < 1:
            continue
        for i in range(max(0, j - LOOK), j):
            (x1, y1), (x2, y2) = piv[i], piv[j]
            if x2 <= x1:
                continue
            ln = (x1, y1, (y2 - y1) / (x2 - x1))
            if holds(b, ln, is_high, tol, far, k_end, last):
                tc = touches(piv, ln, ttol)
                if tc > best_t:
                    best, best_t = ln, tc
    return best


def ATR_AT(b, t, _c={}):
    """The chart's ATR on bar t, cached per chart."""
    key = id(b)
    if key not in _c:
        _c[key] = fc.atr14(b)
    return _c[key][t]


def replay_fb(b, dA, window=WINDOW):
    """The fallback of 22 Dec as fbFind runs it on a live fast chart, each of the last window bars in
    turn the bar still trading. Per side: bars with the trendline proper, with a fallback line within
    the usual reach ('near'), with one within FB_FAR daily ATR ('wide'), and with none, plus every
    fallback line drawn as (bar, side, tier, line, reach it was found within, daily ATR)."""
    A = fc.atr14(b)
    PH, PL = pivots(b)
    QH, QL = pivots(b, FB_LEN)
    got = [{'main': 0, 'near': 0, 'wide': 0, 'none': 0} for _ in (0, 1)]
    drawn, kept, nr, wd = [], [None, None], [None, None], [None, None]
    for t in range(len(b['c']) - window, len(b['c'])):
        far = max(MAXD * A[t], MAXDD * dA[t] if dA[t] else 0.0)
        farw = max(far, FB_FAR * dA[t] if dA[t] else 0.0)
        for k, hi in ((0, True), (1, False)):
            piv = [p for p in (PH if hi else PL) if p[0] + PIV <= t][-60:]
            kept[k] = find_tl(b, piv, hi, t, A[t], far, t - 1, kept[k], 3)
            if kept[k] is not None:
                # the trendline holds, so the fallback's lines are let go, as fbFind does
                got[k]['main'] += 1
                nr[k] = wd[k] = None
                continue
            qv = [p for p in (QH if hi else QL) if p[0] + FB_LEN <= t][-60:]
            nr[k] = find_tl(b, qv, hi, t, A[t], far, t - 1, nr[k], FB_ANCH)
            if nr[k] is not None:
                got[k]['near'] += 1
                drawn.append((t, k, 'near', nr[k], far, dA[t]))
                continue
            wd[k] = find_tl(b, qv, hi, t, A[t], farw, t - 1, wd[k], FB_ANCH)
            if wd[k] is not None:
                got[k]['wide'] += 1
                drawn.append((t, k, 'wide', wd[k], farw, dA[t]))
            else:
                got[k]['none'] += 1
    return got, drawn


def replay_tl(b, dA, new, window=WINDOW):
    """Each of the last window bars as the bar still trading. Returns the share of them with a
    resistance line, with a support line, how many times a line appeared or vanished, and how many
    times the line drawn changed, both sides together."""
    A = fc.atr14(b)
    PH, PL = pivots(b)
    has, flips, changes, prev, kept = [0, 0], 0, 0, None, [None, None]
    for t in range(len(b['c']) - window, len(b['c'])):
        ph = [p for p in PH if p[0] + PIV <= t][-60:]
        pl = [p for p in PL if p[0] + PIV <= t][-60:]
        if new:
            far = max(MAXD * A[t], MAXDD * dA[t] if dA and dA[t] else 0.0)
            cur = (find_tl(b, ph, True, t, A[t], far, t - 1, kept[0], 3),
                   find_tl(b, pl, False, t, A[t], far, t - 1, kept[1], 3))
            kept = list(cur)
        else:
            cur = (find_tl(b, ph, True, t, A[t], MAXD * A[t], t, None, 2),
                   find_tl(b, pl, False, t, A[t], MAXD * A[t], t, None, 2))
        for k in (0, 1):
            has[k] += cur[k] is not None
            if prev is not None:
                flips += (cur[k] is None) != (prev[k] is None)
                changes += cur[k] != prev[k]
        prev = cur
    return round(100 * has[0] / window), round(100 * has[1] / window), flips, changes


# ── The labelled lines on the last bar ──
def ohlcv(b, ix):
    return [b['h'][i] for i in ix], [b['l'][i] for i in ix], [b['c'][i] for i in ix], [b['v'][i] for i in ix]


def lines(sym, iv, fast):
    """What the last-bar block labels on sym's iv chart at the 16 Dec close, in the order it draws
    them: (price, [names], computed). fast=True is larger chunks, as on a ticker in fastSyms. False
    is the rule before 17 Dec, and on every other ticker still: the ladders counted in the chart's
    own ATR, a Fibonacci or profile level folding only onto a pasted line within fibConf daily ATR,
    the VWAP and the AVWAPs never folding, and the AVWAPs only ever on the major swings."""
    b, d, m = BARS['%s_%s' % (sym, iv)], BARS['%s_1d' % sym], BARS['%s_1m' % sym]
    last = len(b['c']) - 1
    close = b['c'][last]
    dAL = day_atr_now(b, d)
    fold = (max(fc.CONF_ATR, FAST_GAP) if fast else fc.CONF_ATR) * dAL
    unit = day_atr(b, d) if fast else None
    out = []

    def place(p, nm, computed=True, folds=True):
        cand = [k for k, (q, _, c) in enumerate(out) if abs(q - p) <= fold and (fast or not c)]
        if computed and folds and cand:
            k = min(cand, key=lambda k: abs(out[k][0] - p))
            out[k][1].append(nm + (' %.2f' % p if fast else ''))
        else:
            out.append((p, [nm], computed))

    up_, dn_, lv, rr, _ = sp.parse(sp.BOXES, sym)
    trig = []
    for tp, _, _, _ in rr:
        if tp not in trig:
            trig.append(tp)
    # With "auto" in its block (MU since 28 Dec) the computed levels come first, as the Pine draws
    # them: the chart's pivots, the last MAXPIV each side, clustered within lvTol of the chart's ATR,
    # ranked by the Pine's own selection sort, at most lvMax drawn, none past lvMaxD ATR from the
    # close and none of fewer than lvMinT pivots. One within lvTol ATR or the fold distance, whichever
    # is wider, of a pasted level or a trigger is left to that line; with larger chunks one within the
    # fold distance of a cluster already drawn is named on it.
    if rr.auto:
        A = fc.atr14(b)[last]
        PH, PL = pivots(b)
        allp = [(p, x) for x, p in PH[-MAXPIV:]] + [(p, x) for x, p in PL[-MAXPIV:]]
        si = list(range(len(allp)))
        for i in range(len(si) - 1):
            bst = i
            for j in range(i + 1, len(si)):
                if allp[si[j]][0] < allp[si[bst]][0]:
                    bst = j
            si[i], si[bst] = si[bst], si[i]
        cl = []
        if allp:
            start, s_, n_ = allp[si[0]][0], 0.0, 0
            for k in si:
                v = allp[k][0]
                if v - start <= start * (A / close) * LV_TOL:
                    s_, n_ = s_ + v, n_ + 1
                else:
                    cl.append((s_ / n_, n_))
                    start, s_, n_ = v, v, 1
            cl.append((s_ / n_, n_))
        od = list(range(len(cl)))
        for i in range(len(od) - 1):
            bst = i
            for j in range(i + 1, len(od)):
                if cl[od[j]][1] > cl[od[bst]][1]:
                    bst = j
            od[i], od[bst] = od[bst], od[i]
        near = max(A * LV_TOL, fold)
        pasted_px = [v for v, _, _ in lv] + trig
        drawn = 0
        for k in od:
            if drawn >= LV_MAX:
                break
            p, n_ = cl[k]
            if n_ >= LV_MIN_T and abs(p - close) <= A * LV_MAX_D and not any(abs(q - p) <= near for q in pasted_px):
                cand = [j for j, (q, _, c) in enumerate(out) if c and abs(q - p) <= fold] if fast else []
                if cand:
                    j = min(cand, key=lambda j: abs(out[j][0] - p))
                    out[j][1].append('×%d %.2f' % (n_, p))
                else:
                    out.append((p, ['×%d' % n_], True))
                    drawn += 1
    # Pasted lines, then the triggers, each drawn whatever is near it. A level that is also a trigger
    # draws as the trigger. A sloped line is taken at its price as listed; it moves cents a day.
    for v, _, _ in lv:
        if v not in trig:
            place(v, 'pasted', False)
    for tp in trig:
        place(tp, 'trigger', False)
    # The Fibonacci levels, the three nearest above the close, nearest first, then the three below.
    st = fc.state(b, last, unit)
    lvs = st['levels']
    above = sorted((x for x in lvs if x[0] > close), key=lambda x: x[0])[:3]
    below = sorted((x for x in lvs if x[0] <= close), key=lambda x: -x[0])[:3]
    for p, nms in above + below:
        place(p, 'Fib ' + ' = '.join('%s %g' % nr for nr in nms))
    # The swing map, the daily swing as of the day before: the decision, then up 1st and 2nd, then
    # down. Named on a pasted line near it, or on a Fibonacci line drawn, with its price; the decision
    # anywhere in its zone. With larger chunks, on any line drawn before it.
    dd = [day(t) for t in d['t']]
    k1 = max(j for j, x in enumerate(dd) if x < day(b['t'][last]))
    mp = fc.swing_map(d, k1, close)
    if mp:
        zone = (mp['zone'][1] - mp['zone'][0]) / 2
        for nm, (p, r), far in ([('decision', mp['dec'], max(fold, zone))]
                                + [('▲' + o, lv, fold) for o, lv in zip(('1st', '2nd'), mp['up'])]
                                + [('▼' + o, lv, fold) for o, lv in zip(('1st', '2nd'), mp['dn'])]):
            nm = 'Map %s %s' % (fc.map_name(r), nm) if nm == 'decision' else 'Map %s %s' % (fc.map_name(r), nm)
            near = lambda ok: [k for k, (q, n_, c) in enumerate(out) if abs(q - p) <= far and ok(n_, c)]
            cand = near(lambda n_, c: fast or not c) or near(lambda n_, c: n_[0].startswith('Fib'))
            if cand:
                k = min(cand, key=lambda k: abs(out[k][0] - p))
                out[k][1].append('%s %.2f' % (nm, p))
            else:
                out.append((p, [nm], True))
    # The volume profile, POC first, from the day's 1-minute bars, then the day before's.
    days = sorted({day(t) for t in m['t']})
    for pre, dy in (('', days[-1]), ('PD ', days[-2])):
        r = vc.vp_calc(*[x for k, x in enumerate(ohlcv(m, [i for i, t in enumerate(m['t']) if day(t) == dy])) if k != 2])
        for nm, p in (('POC', r[0]), ('VAH', r[1]), ('VAL', r[2])):
            place(p, pre + nm)
    # The VWAP of the session, on the chart's own bars, then the AVWAPs.
    ix = [i for i, t in enumerate(b['t']) if day(t) == day(b['t'][last])]
    vw = vc.vwap_band(*ohlcv(b, ix))[0]
    place(vw, 'VWAP', folds=fast)
    zr = fc.zigzag(b, fc.REV_RECENT, unit)[last]
    zm = fc.zigzag(b, fc.REV_MAJOR, unit)[last]
    z = (zm or zr) if fast else zm
    if z:
        lw_i = z['lo_i'] if z['up'] else z['ext_i']
        for nm, a in (('AVWAP high', z['hi_i']), ('AVWAP low', lw_i)):
            if last - a >= 2:
                h, l, c, v = ohlcv(b, range(a, last + 1))
                place(sum((hh + ll + cc) / 3 * vv for hh, ll, cc, vv in zip(h, l, c, v)) / sum(v), nm, folds=fast)
    lo150, hi150 = min(b['l'][-150:]), max(b['h'][-150:])
    return out, (lo150, hi150), dAL, st


def in_view(out, rng):
    return sorted((x for x in out if rng[0] <= x[0] <= rng[1]), key=lambda x: -x[0])


# ── The checks ──
ok = True


def check(label, cond):
    global ok
    print(("  PASS  " if cond else "  FAIL  ") + label)
    ok = ok and cond


def run():
    """Every check below, printed; True when all pass. The replay calls this."""
    global ok
    ok = True
    print("Fast charts, replayed on the bars to the close of 16 Dec")

    print("\n Trendlines, the last 300 bars each as the bar still trading")
    tl = {}
    for key in ('MU_5m', 'TSLA_15m', 'QQQ_15m'):
        b = BARS[key]
        dA = day_atr(b, BARS[key.split('_')[0] + '_1d'])
        tl[key] = (replay_tl(b, dA, False), replay_tl(b, dA, True))
        (r0, s0, f0, c0), (r1, s1, f1, c1) = tl[key]
        print("  %-9s before: resistance on %3d%%, support on %3d%%, came or went %2d times, changed %2d"
              % (key, r0, s0, f0, c0))
        print("  %-9s now:    resistance on %3d%%, support on %3d%%, came or went %2d times, changed %2d"
              % ('', r1, s1, f1, c1))
    check("on every fast chart a line stands on at least three bars in four, each side",
          all(n[0] >= 75 and n[1] >= 75 for _, n in tl.values()))
    check("and on more bars than before, each side",
          all(n[0] >= o[0] and n[1] >= o[1] for o, n in tl.values()))
    check("lines come and go less than half as often as before, and change less often",
          all(2 * n[2] <= o[2] and n[3] < o[3] for o, n in tl.values()))
    check("MU's 5m: no more than 5 comings and goings in 300 bars, against 30 or more before",
          tl['MU_5m'][1][2] <= 5 and tl['MU_5m'][0][2] >= 30)

    # On a daily chart the reach is six of its own ATR as before, since the day's ATR is its own. What
    # changes there is the line staying while it holds and the third anchor.
    print("\n The daily charts, two years to 11 Dec")
    dd = {}
    for sym in ('QQQ', 'TSLA', 'NVDA'):
        b = fc.BARS[sym]
        dd[sym] = (replay_tl(b, None, False), replay_tl(b, None, True))
        (r0, s0, f0, c0), (r1, s1, f1, c1) = dd[sym]
        print("  %-5s before %3d%% / %3d%%, %2d comings and goings;  now %3d%% / %3d%%, %2d"
              % (sym, r0, s0, f0, r1, s1, f1))
    check("no daily chart has a line on fewer bars than before, either side",
          all(n[0] >= o[0] and n[1] >= o[1] for o, n in dd.values()))

    print("\n Fibonacci, the swings counted in daily ATR, as they would be with QQQ in fastSyms")
    b = BARS['QQQ_15m']
    unit = day_atr(b, BARS['QQQ_1d'])
    last = len(b['c']) - 1
    lg = fc.recent_leg(b, last, unit)
    when = lambda i: day(b['t'][i]).isoformat()
    print("  QQQ 15m recent leg  %.2f (%s) -> %.2f (%s)" % (lg[0], when(lg[1]), lg[2], when(lg[3])))
    check("QQQ's 15m: the recent ladder is the daily chart's, 606.23 on 20 Nov to 675.47 on 3 Dec",
          (lg[0], when(lg[1]), lg[2], when(lg[3])) == (606.23, '2026-11-20', 675.47, '2026-12-03'))
    lq = dict(fc.ladder(lg[0], lg[2]))
    check("its 0.382 and 0.5 are 649.02 and 640.85, the fibs the video of 10 Dec named",
          round(lq[0.382], 2) == 649.02 and round(lq[0.5], 2) == 640.85)
    old = fc.recent_leg(b, last)
    print("  counted in the 15m's own ATR it was %.2f (%s) -> %.2f (%s)" % (old[0], when(old[1]), old[2], when(old[3])))
    check("counted in the 15m's own ATR the ladder was a swing of under a day's range",
          old[2] - old[0] < day_atr_now(b, BARS['QQQ_1d']))

    print("\n Spacing, the lines labelled within the last 150 bars' range; fastSyms is %s" % ", ".join(FAST_SYMS))
    for sym, iv in (('TSLA', '15m'), ('QQQ', '15m')):
        o0, rng, _, _ = lines(sym, iv, False)
        o1, _, _, _ = lines(sym, iv, sym in FAST_SYMS)
        print("  %s %s, not in fastSyms, %d lines in view:  %s" % (sym, iv, len(in_view(o1, rng)),
              ", ".join("%.2f" % p for p, _, _ in in_view(o1, rng))))
        check("%s %s: not in fastSyms, so every line as before 17 Dec, in the same order" % (sym, iv), o1 == o0)
    mapped = {}
    for sym, iv in (('TSLA', '15m'), ('QQQ', '15m')):
        o, rng, _, _ = lines(sym, iv, False)
        v = in_view(o, rng)
        mapped[sym] = (sum(1 for _, nm, _ in v if nm[0].startswith('Map')),
                       sum(1 for _, nm, _ in v for x in nm[1:] if x.startswith('Map')))
        print("  %s %s, the swing map: %d drawn, %d named on lines already there: %s" % (sym, iv, mapped[sym][0], mapped[sym][1],
              "; ".join("%.2f %s" % (p, " · ".join(nm)) for p, nm, _ in v if any(x.startswith('Map') for x in nm))))
    check("the swing map draws two lines on each 15m, and names TSLA's other three and QQQ's other two on lines "
          "already there (QQQ's fifth, 612.98, is out of view)", mapped == {'TSLA': (2, 3), 'QQQ': (2, 2)})
    for sym, iv in (('MU', '5m'),):
        o0, rng, dAL, _ = lines(sym, iv, False)
        o1, _, _, _ = lines(sym, iv, sym in FAST_SYMS)
        v0, v1 = in_view(o0, rng), in_view(o1, rng)
        gap = FAST_GAP * dAL
        print("  %s %s, %.2f to %.2f, a day's ATR %.2f, so %.2f apart at least" % (sym, iv, rng[0], rng[1], dAL, gap))
        print("    before, %d lines:  %s" % (len(v0), ", ".join("%.2f" % p for p, _, _ in v0)))
        print("    now, %d lines:" % len(v1))
        for p, nm, _ in v1:
            print("      %8.2f  %s" % (p, " · ".join(nm)))
        comp = sorted(p for p, _, c in o1 if c)
        allp = sorted(p for p, _, _ in o1)
        check("%s %s: fewer lines than before, %d against %d" % (sym, iv, len(v1), len(v0)), len(v1) < len(v0))
        check("%s %s: no computed line drawn within %.2f of another line" % (sym, iv, gap),
              all(min(abs(p - q) for q in allp if q != p) > gap for p in comp) if len(allp) > 1 else True)
        check("%s %s: every pasted line and trigger still drawn" % (sym, iv),
              sum(1 for _, _, c in o1 if not c) == sum(1 for _, _, c in o0 if not c))
    o1, _, _, _ = lines('MU', '5m', True)
    # From 16 to 28 Dec MU had no pasted line in this range, and the VAH and VWAP made one line, the POC
    # and VAL another. Since 28 Dec its block says "auto", so its own pivot clusters are drawn first and
    # each of the four is named on the cluster beside it: the VAH on 799.35, the POC and VWAP on 788.91,
    # the VAL on 775.01.
    _cl = [(p, nm) for p, nm, c in o1 if c and nm[0].startswith('×')]
    print("    MU's clusters drawn: " + ", ".join("%.2f %s" % (p, nm[0]) for p, nm in _cl))
    check("MU's 5m, its block saying auto: three clusters drawn first, largest first, 775.01 of 4 pivots,\n"
          "        788.91 and 799.35 of 2, and the day's VAH, POC, VWAP and VAL each named on one, the VAH on\n"
          "        799.35, the POC and VWAP on 788.91, the VAL on 775.01",
          [(round(p, 2), nm[0]) for p, nm in _cl] == [(775.01, '×4'), (788.91, '×2'), (799.35, '×2')]
          and all(any(round(p, 2) == px and any(x.startswith(lab + ' ') for x in nm) for p, nm in _cl)
                  for px, lab in ((799.35, 'VAH'), (788.91, 'POC'), (788.91, 'VWAP'), (775.01, 'VAL'))))
    o0, _, _, _ = lines('TSLA', '15m', True)
    check("no other ticker says auto, so TSLA's 15m, even in fastSyms, draws no cluster",
          not any(nm[0].startswith('×') for _, nm, _ in o0))
    o1, _, _, _ = lines('QQQ', '15m', True)
    # Until 17 Dec the video's 649.02 and 640.85 were pasted and took these two fibs' names. They went
    # with the video's block when the user's Friday map came in, and the map's 650 and 640 take them.
    check("QQQ's 15m, were it in fastSyms: the recent 0.382 and 0.5, 649.02 and 640.85, named on the map's 650 and 640",
          any(p == 650 and 'Fib recent 0.382 649.02' in nm and nm[0] == 'pasted' for p, nm, _ in o1)
          and any(p == 640 and 'Fib recent 0.5 640.85' in nm and nm[0] == 'pasted' for p, nm, _ in o1))

    print("\n Extended hours: TSLA 5m to 12:10 ET on 17 Dec, the Fibonacci swings")
    e = EXT['TSLA_5m_ext']
    m = [regular(t) for t in e['t']]
    ra = regular_atr(e, m)
    r = {k: [e[k][i] for i in range(len(m)) if m[i]] for k in e}
    ri = [i for i in range(len(m)) if m[i]]
    same = True
    for rev in (fc.REV_RECENT, fc.REV_MAJOR):
        rz, ez = fc.zigzag(r, rev), fc.zigzag(e, rev, ra, m)
        for k, i in enumerate(ri):
            x, y = rz[k], ez[i]
            if (x is None) != (y is None) or (x is not None and (x['lo'], r['t'][x['lo_i']], x['hi'], r['t'][x['hi_i']])
                                               != (y['lo'], e['t'][y['lo_i']], y['hi'], e['t'][y['hi_i']])):
                same = False
    check("read off the regular bars alone, every ladder on every regular bar is the regular-hours chart's, "
          "both swings, to the bar", same)
    li = len(e['c']) - 1
    hhmm = lambda i: dt.datetime.fromtimestamp(e['t'][i], ET).strftime('%d %b %H:%M')
    every, alone = fc.recent_leg(e, li), fc.recent_leg(e, li, ra, m)
    print("  every bar:         recent %.2f (%s) -> %.2f (%s)" % (every[0], hhmm(every[1]), every[2], hhmm(every[3])))
    print("  regular bars only: recent %.2f (%s) -> %.2f (%s)" % (alone[0], hhmm(alone[1]), alone[2], hhmm(alone[3])))
    check("at 12:10 ET every bar gave 374.87 to 378.58, a swing inside the morning; the regular bars give 363.21 at "
          "16 Dec's last bar to 381.11 at 10:00",
          (every[0], every[2]) == (374.87, 378.58) and (alone[0], alone[2]) == (363.21, 381.11)
          and fc.major_leg(e, li, ra, m)[::2] == (363.21, 381.11))
    reach = 0.10 * day_atr_now(e, EXT['TSLA_1d'])
    def on_trigger(st):
        lv, c = st['levels'], st['close']
        near = sorted((x for x in lv if x[0] > c), key=lambda x: x[0])[:3] + sorted((x for x in lv if x[0] <= c), key=lambda x: -x[0])[:3]
        return [p for p, _ in near if abs(p - 376.79) <= reach]
    f0, f1 = on_trigger(fc.state(e, li)), on_trigger(fc.state(e, li, ra, m))
    print("  of the six fibs drawn nearest the close, within %.2f of the pasted 376.79: every bar %s, regular bars %s"
          % (reach, ", ".join("%.2f" % p for p in f0), ", ".join("%.2f" % p for p in f1)))
    check("so the pasted 376.79 carries one fib, the 0.236 at 376.89, where every bar folded four onto it",
          len(f0) == 4 and [round(p, 2) for p in f1] == [376.89])

    # ── 22 Dec: the fallback to the nearest swings ──
    print("\n Fallback to the nearest swings, the last 300 bars each as the bar still trading")
    charts = [('NVDA 5m', NVDA['NVDA_5m']), ('NVDA 5m ext', NVDA['NVDA_5m_ext']),
              ('NVDA 15m', NVDA['NVDA_15m']), ('NVDA 15m ext', NVDA['NVDA_15m_ext'])]
    charts = [(n, b, day_atr(b, NVDA['NVDA_1d'])) for n, b in charts]
    charts += [(key.replace('_', ' '), BARS[key], day_atr(BARS[key], BARS[key.split('_')[0] + '_1d']))
               for key in ('MU_5m', 'TSLA_15m', 'QQQ_15m')]
    fb = {}
    for name, b, dA in charts:
        got, drawn = replay_fb(b, dA)
        fb[name] = (got, drawn, replay_tl(b, dA, True))
        print("  %-12s  resistance: trendline %3d, near swings %3d, after a gap %3d, none %3d"
              % (name, got[0]['main'], got[0]['near'], got[0]['wide'], got[0]['none']))
        print("  %-12s  support:    trendline %3d, near swings %3d, after a gap %3d, none %3d"
              % ('', got[1]['main'], got[1]['near'], got[1]['wide'], got[1]['none']))
    gaps = [round(100 * (WINDOW - g[k]['main']) / WINDOW) for n, (g, _, _) in fb.items() if n.startswith('NVDA') for k in (0, 1)]
    check("before it, each side of NVDA's 5 and 15 minute charts had no line on 5% to 46% of the bars",
          min(gaps) == 5 and max(gaps) == 46)
    check("now every fast chart has a line on each side on every one of the 300 bars",
          all(g[0]['none'] == 0 and g[1]['none'] == 0 for g, _, _ in fb.values()))
    check("the trendline proper is where it was: the fallback only fills a side that has none",
          all(round(100 * g[0]['main'] / WINDOW) == tl[0] and round(100 * g[1]['main'] / WINDOW) == tl[1]
              for g, _, tl in fb.values()))
    holds_all = all(holds(b, ln, k == 0, ATR_AT(b, t) * TOL, reach, t - 1, t)
                    for name, b, _ in charts for t, k, _, ln, reach, _ in fb[name][1])
    check("no fallback line is one a closed body has gone through, and each is within the reach it was found in",
          holds_all)
    on = lambda b, t: dt.datetime.fromtimestamp(b['t'][t], ET).strftime('%d %b')
    wide = sorted(set((n, on(b, t)) for n, b, _ in charts for t, _, tier, *_ in fb[n][1] if tier == 'wide'))
    print("  the wider reach: " + ", ".join("%s on %s" % w for w in wide))
    check("the wider reach is used only on gap days: NVDA's 15m on 17 Dec (open up 7.3%) and the morning after, "
          "and 22 Dec (down 5.0%), and TSLA's 15m on 7 Dec (down 9.7%)",
          wide == [('NVDA 15m', '17 Dec'), ('NVDA 15m', '18 Dec'), ('NVDA 15m', '22 Dec'), ('TSLA 15m', '07 Dec')])

    print("\nRESULT: " + ("PASS" if ok else "FAIL"))
    return ok


if __name__ == '__main__':
    sys.exit(0 if run() else 1)
