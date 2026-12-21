#!/usr/bin/env python3
"""The VWAP and volume-profile layer of swing-levels.pine, ported, and held to its own definition.

What the layer draws, added on 12 Dec 2026 at the user's request:

  · VWAP, the volume-weighted average price since the period began, with one band a set number of
    standard deviations either side. The deviation is of price about the VWAP, weighted by volume,
    which is what ta.vwap returns with its third argument.
  · The volume profile of the period: its range cut into rows, each small bar's volume spread
    evenly over the rows its range covers. POC is the fullest row. The value area grows from the
    POC one row at a time, taking the neighbour with more volume, until it holds its share, 70%.
  · The same three levels of the period before, which no longer move.
  · One period for both, picked from the chart: a day under 1h, a week from 1h, a month on the
    daily, a quarter from 2 days, a year on the weekly and above.
  · Two swing-anchored VWAPs, from the last major swing high and the last major swing low, the
    swings fibZig finds. A swing is confirmed bars after it happened, so the script keeps running
    sums for every bar and takes the VWAP from an anchor as a difference of two of them.

This checks the arithmetic, on a profile small enough to work by hand and on AVGO's 30 minute bars
for November and December to the close of 11 Dec, the bars the daily chart's monthly profile is
built from. Yahoo's bars, so TradingView's own will differ by a row here and there. It cannot check
that the script compiles or what TradingView hands request.security_lower_tf.

Run from swing-levels/: python3 tools/vp-check.py. The replay runs it too.
"""
import json, math, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
BARS = json.loads((HERE / 'fixtures' / 'vp_bars_dec11.json').read_text())
PINE = (HERE.parent / 'pine' / 'swing-levels.pine').read_text(encoding='utf-8')

ROWS, VA_PCT = 50, 70.0     # the inputs as shipped


def vp_calc(hs, ls, vs, n_rows=ROWS, pct=VA_PCT):
    """vpCalc, line for line. Returns (poc, vah, val, bot, step, rows) or None."""
    n = len(hs)
    if n == 0 or n_rows <= 0:
        return None
    top, lo0 = max(hs), min(ls)
    if not top > lo0:
        return None
    st = (top - lo0) / n_rows
    rows = [0.0] * n_rows
    for h, l, v in zip(hs, ls, vs):
        if v is None or not v > 0 or h < l:
            continue
        b0 = max(0, min(n_rows - 1, int((l - lo0) / st)))
        b1 = max(b0, min(n_rows - 1, int((h - lo0) / st)))
        if h == l or b1 == b0:
            rows[b0] += v
        else:
            for b in range(b0, b1 + 1):
                rl = lo0 + b * st
                ov = min(h, rl + st) - max(l, rl)
                if ov > 0:
                    rows[b] += v * ov / (h - l)
    tot = sum(rows)
    if not tot > 0:
        return None
    pi = 0
    for b in range(n_rows):
        if rows[b] > rows[pi]:
            pi = b
    up = dn = pi
    acc, need = rows[pi], tot * pct / 100
    while acc < need and (up < n_rows - 1 or dn > 0):
        vu = rows[up + 1] if up < n_rows - 1 else -1.0
        vd = rows[dn - 1] if dn > 0 else -1.0
        if vu >= vd:
            up += 1
            acc += vu
        else:
            dn -= 1
            acc += vd
    return (lo0 + (pi + 0.5) * st, lo0 + (up + 1) * st, lo0 + dn * st, lo0, st, rows)


def vwap_band(hs, ls, cs, vs, mult=1.0):
    """ta.vwap(hlc3, anchor, mult) at the last bar of a period: the VWAP and its band."""
    sv = spv = spv2 = 0.0
    for h, l, c, v in zip(hs, ls, cs, vs):
        p = (h + l + c) / 3
        sv, spv, spv2 = sv + v, spv + p * v, spv2 + p * p * v
    if not sv > 0:
        return None
    m = spv / sv
    sd = math.sqrt(max(spv2 / sv - m * m, 0.0))
    return m, m + mult * sd, m - mult * sd


def running_sums(hs, ls, cs, vs):
    """avPV and avV: price times volume, and volume, summed to each bar."""
    pv, v, out_pv, out_v = 0.0, 0.0, [], []
    for h, l, c, x in zip(hs, ls, cs, vs):
        pv, v = pv + (h + l + c) / 3 * x, v + x
        out_pv.append(pv)
        out_v.append(v)
    return out_pv, out_v


def av_at(spv, sv, a, i):
    """avAt: the VWAP at bar i of everything traded from bar a on, bar a included."""
    pv = spv[i] - (spv[a - 1] if a > 0 else 0.0)
    v = sv[i] - (sv[a - 1] if a > 0 else 0.0)
    return pv / v if v > 0 else None


def period_for(sec, pick='auto'):
    """The period string the script resolves for a chart of `sec` seconds a bar."""
    fixed = {'day': '1D', 'week': '1W', 'month': '1M', 'quarter': '3M', 'year': '12M'}
    if pick in fixed:
        return fixed[pick]
    return '1D' if sec < 3600 else '1W' if sec < 86400 else '1M' if sec == 86400 else '3M' if sec < 604800 else '12M'


SECS = {'1': 60, '5': 300, '30': 1800, '60': 3600, '1D': 86400, '1W': 604800, '1M': 2628003, '3M': 7884009, '12M': 31536036}


def small_bars(period, chart_sec):
    """The bars the profile is cut from: None when the chart's own bars are used."""
    want = {'1D': '1', '1W': '5', '1M': '30', '3M': '60', '12M': '1D'}[period]
    return want if SECS[want] <= chart_sec else None


def month_of(sym, ym):
    b = BARS[sym]
    ix = [i for i, t in enumerate(b['t']) if t.startswith(ym)]
    return ([b['h'][i] for i in ix], [b['l'][i] for i in ix], [b['c'][i] for i in ix], [b['v'][i] for i in ix])


def main():
    fails = []

    def check(name, ok, detail=''):
        print('  %s  %s%s' % ('ok  ' if ok else 'FAIL', name, ('  ' + detail) if detail else ''))
        if not ok:
            fails.append(name)

    print('a profile worked by hand')
    # Range 100 to 110 in 10 rows of 1. Bar A spans 100-104 with 400, so 100 a row over rows 0-3.
    # Bar B spans 102-104 with 600, 300 a row over rows 2-3. Bar C sits at 108 with 50, row 8.
    # Bar D spans 109-110 with 50, row 9. Rows: 100 100 400 400 0 0 0 0 50 50, total 1100.
    r = vp_calc([104, 104, 108, 110], [100, 102, 108, 109], [400, 600, 50, 50], 10, 70)
    poc, vah, val, bot, st, rows = r
    check('each bar is spread evenly over the rows it covers', [round(x) for x in rows] == [100, 100, 400, 400, 0, 0, 0, 0, 50, 50], str([round(x) for x in rows]))
    check('every share lands in a row', abs(sum(rows) - 1100) < 1e-9)
    check('the POC is the middle of the fullest row, the lower one on a tie', poc == 102.5, str(poc))
    # From row 2, 400. Need 770. Up is row 3, 400, against row 1, 100: up, 800. Done: rows 2-3.
    check('the value area takes the fuller neighbour until it holds 70%', (val, vah) == (102.0, 104.0), '%s to %s' % (val, vah))
    r90 = vp_calc([104, 104, 108, 110], [100, 102, 108, 109], [400, 600, 50, 50], 10, 90)
    # Need 990. 800, then up row 4 is 0 against row 1 is 100: down, 900. Then 0 against 100: down, 1000.
    check('and grows down when the lower neighbour is fuller', (r90[2], r90[1]) == (100.0, 104.0), '%s to %s' % (r90[2], r90[1]))
    check('a bar with no range goes whole into its one row', rows[8] == 50)
    check('a bar ending on the top of the range stays in the top row', rows[9] == 50)
    check('no volume gives no profile', vp_calc([104], [100], [0], 10, 70) is None)
    check('no range gives no profile', vp_calc([100], [100], [500], 10, 70) is None)

    print('the VWAP and its band, by hand')
    # Two bars, typical prices 10 and 20, volumes 3 and 1. VWAP 12.5. Variance (3·100 + 400)/4 − 156.25
    # = 18.75, deviation 4.3301.
    m, u, d = vwap_band([10, 20], [10, 20], [10, 20], [3, 1])
    check('VWAP is the price weighted by volume', m == 12.5, str(m))
    check('the band is one volume-weighted deviation either side', abs(u - 16.8301) < 1e-4 and abs(d - 8.1699) < 1e-4, '%.4f to %.4f' % (d, u))
    m2, u2, d2 = vwap_band([10, 20], [10, 20], [10, 20], [3, 1], 2.0)
    check('and twice as wide at 2', abs((u2 - m2) - 2 * (u - m)) < 1e-9)

    print('the period follows the chart')
    for sec, name, want in [(300, '5m', '1D'), (1800, '30m', '1D'), (3600, '1h', '1W'), (14400, '4h', '1W'), (86400, '1D', '1M'), (172800, '2D', '3M'), (604800, '1W', '12M'), (2628003, '1M', '12M')]:
        check('%s chart reads the %s' % (name, {'1D': 'day', '1W': 'week', '1M': 'month', '3M': 'quarter', '12M': 'year'}[want]), period_for(sec) == want, period_for(sec))
    check('a period no longer than a bar draws nothing: Day on the daily', not SECS[period_for(86400, 'day')] > 86400)
    check('the daily chart cuts its month from 30 minute bars', small_bars('1M', 86400) == '30')
    check('the 1h chart its week from 5 minute bars', small_bars('1W', 3600) == '5')
    check('a 15m chart set to Month uses its own bars, 30 minutes being longer than its bar', small_bars('1M', 900) is None)

    print('AVGO, the daily chart at the 11 Dec close: December so far and November')
    dh, dl, dc, dv = month_of('AVGO', '2026-12')
    nh, nl, nc, nv = month_of('AVGO', '2026-11')
    check('the fixture holds both months', len(dh) > 90 and len(nh) > 200, '%d + %d bars of 30 minutes' % (len(dh), len(nh)))
    out = {}
    for tag, hs, ls, vs in [('Dec', dh, dl, dv), ('Nov', nh, nl, nv)]:
        poc, vah, val, bot, st, rows = vp_calc(hs, ls, vs)
        out[tag] = (poc, vah, val)
        tot = sum(vs)
        pi = round((poc - bot) / st - 0.5)
        lo_i, hi_i = round((val - bot) / st), round((vah - bot) / st)
        inside = sum(rows[lo_i:hi_i])
        print('     %s  range %.2f – %.2f, rows of %.2f, %d bars, %.1fM shares' % (tag, min(ls), max(hs), st, len(hs), tot / 1e6))
        print('          VAH %.2f · POC %.2f · VAL %.2f, %.1f%% of the volume inside' % (vah, poc, val, 100 * inside / tot))
        check('%s: every share lands in a row' % tag, abs(sum(rows) - tot) < tot * 1e-9)
        check('%s: the POC is the fullest row' % tag, rows[pi] == max(rows))
        check('%s: the value area holds at least 70%% and contains the POC' % tag, inside >= 0.7 * tot and val < poc < vah)
        # The row added last is one of the two edge rows and the area was short without it, so it
        # is short without the fuller of the two as well.
        check('%s: it stopped as soon as it held 70%%' % tag, inside - max(rows[lo_i], rows[hi_i - 1]) < 0.7 * tot)
        check('%s: the levels sit inside the range' % tag, min(ls) <= val < vah <= max(hs))
    # The script's VWAP runs on the chart's own bars, so on the daily chart it is the days' typical
    # prices that are weighted, not the half hours'.
    days = {}
    for t, h, l, c, v in zip([t for t in BARS['AVGO']['t'] if t.startswith('2026-12')], dh, dl, dc, dv):
        o = days.setdefault(t[:10], [h, l, c, 0])
        o[0], o[1], o[2], o[3] = max(o[0], h), min(o[1], l), c, o[3] + v
    dd = [days[k] for k in sorted(days)]
    m, u, d = vwap_band([x[0] for x in dd], [x[1] for x in dd], [x[2] for x in dd], [x[3] for x in dd])
    m30, u30, d30 = vwap_band(dh, dl, dc, dv)
    print('     Dec  VWAP %.2f, band %.2f – %.2f, on the %d daily bars' % (m, d, u, len(dd)))
    print('          %.2f, band %.2f – %.2f, were it run on the 30 minute bars' % (m30, d30, u30))
    check('the daily bars and the half hours agree on the VWAP within 1%', abs(m - m30) < 0.01 * m30, '%.2f against %.2f' % (m, m30))
    check('the VWAP sits inside its period', min(dl) < m < max(dh))
    check('the band straddles it', d < m < u)
    close = BARS['AVGO']['c'][-1]
    spot = 'above value' if close > out['Dec'][1] else 'below value' if close < out['Dec'][2] else 'in value'
    print('     the close %.2f is %s and %s VWAP' % (close, spot, 'above' if close >= m else 'below'))

    print('the swing-anchored VWAPs')
    spv, sv = running_sums([10, 20, 30], [10, 20, 30], [10, 20, 30], [3, 1, 1])
    # From bar 0: (30 + 20 + 30) / 5 = 16. From bar 1: (20 + 30) / 2 = 25. From bar 2: 30.
    check('by hand: from each bar on, the anchor bar included', [av_at(spv, sv, a, 2) for a in (0, 1, 2)] == [16.0, 25.0, 30.0])
    check('by hand: at the anchor bar it is that bar alone', av_at(spv, sv, 1, 1) == 20.0)
    D = BARS['AVGO_D']
    spv, sv = running_sums(D['h'], D['l'], D['c'], D['v'])
    last = len(D['t']) - 1
    # The anchors are the major zigzag's, which the replay checks against fib-check: the 495.00 high
    # of 3 Jun and, the leg down from it not yet confirmed as over, its lowest low, 278.00 on 25 Nov.
    ih, il = D['t'].index('2026-06-03'), D['t'].index('2026-11-25')
    check('the fixture has the two swings: 495.00 on 3 Jun and 278.00 on 25 Nov', D['h'][ih] == 495.0 and D['l'][il] == 278.0 and max(D['h'][ih:]) == 495.0 and min(D['l'][ih:]) == 278.0)
    for tag, a in (('high of 3 Jun', ih), ('low of 25 Nov', il)):
        got = av_at(spv, sv, a, last)
        direct = vwap_band(D['h'][a:], D['l'][a:], D['c'][a:], D['v'][a:])[0]
        print('     AVGO from the %s: %.2f over %d daily bars' % (tag, got, last - a + 1))
        check('from the %s: the difference of the running sums is the sum from the anchor' % tag, abs(got - direct) < 1e-6)
        check('from the %s: it sits inside the range traded since' % tag, min(D['l'][a:]) < got < max(D['h'][a:]))
    hi_v, lo_v = av_at(spv, sv, ih, last), av_at(spv, sv, il, last)
    check('AVGO at the 11 Dec close: 361.85 from the high, 324.22 from the low', (round(hi_v, 2), round(lo_v, 2)) == (361.85, 324.22), '%.2f, %.2f' % (hi_v, lo_v))
    check('the close, 350.80, is between them: above the buyers since the low, under the buyers since the top', lo_v < D['c'][last] < hi_v)

    print('the bars are kept only from before the previous period began')
    # vpFrom = last_bar_time - (3 periods + 14 days). Only the current period and the one before it
    # are drawn, so the cut has to fall before the previous period's first bar on every day the
    # chart can end on. Checked on every calendar day from 2000 to 2030 against the calendar start
    # of the previous period, which no first bar comes before, with the shortest length a period
    # could be given: TradingView reads a month as 2628003 seconds, a 28-day month is used here.
    # The day before is taken as 7 days back, the longest US exchanges have shut since 1933 being
    # the four sessions after 11 Sep 2001, and a week as starting a day early, for charts whose
    # week opens on Sunday.
    import datetime as _dt
    SHORT = {'1D': 1, '1W': 7, '1M': 28, '3M': 89, '12M': 365}
    def prev_start(d, per):
        if per == '1D':
            return d - _dt.timedelta(days=7)
        if per == '1W':
            return d - _dt.timedelta(days=d.weekday() + 7 + 1)
        m = {'1M': 1, '3M': 3, '12M': 12}[per]
        k = (d.year * 12 + d.month - 1) // m * m - m
        return _dt.date(k // 12, k % 12 + 1, 1)
    bad = []
    d, end = _dt.date(2000, 1, 1), _dt.date(2030, 12, 31)
    while d <= end:
        for per, days in SHORT.items():
            cut = d - _dt.timedelta(days=3 * days + 14)
            if cut >= prev_start(d, per):
                bad.append('%s %s' % (per, d))
        d += _dt.timedelta(days=1)
    check('on every day from 2000 to 2030 and every period, the cut is before the previous period began', not bad, ', '.join(bad[:3]))
    cut_avgo = _dt.date(2026, 12, 11) - _dt.timedelta(seconds=3 * 2628003 + 14 * 86400)
    check("AVGO's daily chart at 11 Dec keeps its 30 minute bars from %s on, before November began" % cut_avgo.strftime('%d %b').lstrip('0'),
          cut_avgo < _dt.date(2026, 11, 1))

    print('the script says the same')
    src = [
        ('one period for both', 'ta.vwap(hlc3, vpNew, vwBand > 0 ? vwBand : 1.0)'),
        ('the period restarts on timeframe.change', 'bool vpNew = timeframe.change(vpTf)'),
        ('the Auto ladder', 'timeframe.in_seconds(timeframe.period) < 3600 ? "1D" : timeframe.in_seconds(timeframe.period) < 86400 ? "1W" : timeframe.in_seconds(timeframe.period) == 86400 ? "1M" : timeframe.in_seconds(timeframe.period) < 604800 ? "3M" : "12M"'),
        ('the small bars', 'vpTf == "1D" ? "1" : vpTf == "1W" ? "5" : vpTf == "1M" ? "30" : vpTf == "3M" ? "60" : "1D"'),
        ('never larger than the chart bar', 'timeframe.in_seconds(vpWant) <= timeframe.in_seconds(timeframe.period) ? vpWant : timeframe.period'),
        ('a period longer than a bar', 'bool   vpFits = timeframe.in_seconds(vpTf) > timeframe.in_seconds(timeframe.period)'),
        ('the spread by overlap', 'rows.set(b, rows.get(b) + v * ov / (h - l))'),
        ('the POC at the middle of its row', 'poc := lo0 + (pi + 0.5) * st'),
        ('the value area at the row edges', 'vah := lo0 + (up + 1) * st'),
        ('the fuller neighbour, up on a tie', 'if vu >= vd'),
        ('the previous period keeps its bars', 'vqH := vcH'),
        ('the bars are kept from three periods and two weeks back', 'int vpFrom = last_bar_time - (3 * timeframe.in_seconds(vpTf) + 14 * 86400) * 1000'),
        ('and only from there', 'if showVp and vpFits and time >= vpFrom'),
        ('the line breaks between periods', 'plot(vwOn and not vpNew ? vwMid : na, "VWAP"'),
        ('a level folds into a pasted line', 'qTxt.set(q, qTxt.get(q) + "  · " + nm)'),
        ('the running sums, written by index', 'avPV.set(bar_index, avP0 + hlc3 * avVv)'),
        ('the anchored VWAP is a difference of them', 'float pv = avPV.get(i) - (a > 0 ? avPV.get(a - 1) : 0.0)'),
        ('from the high and from the latest low of the picked swings', 'int   ancB = sw == 0 ? (useMaj ? zmHiB : zrHiB) : (useMaj ? zmLwB : zrLwB)'),
        ('with larger chunks, the recent swings where the chart holds no major one', 'bool useMaj = swMaj and (not fibFast or (not na(zmHiB) and not na(zmLwB)))'),
        ('the latest low is the running one on a leg down', 'zUp ? zLo : zExt, zUp ? zLoB : zExtB, zUp ? zLoT : zExtT]'),
        ('an anchor under 2 bars old is not drawn', 'bar_index - ancB >= 2'),
        ('as shipped: on, at the major swings', 'swPick   = input.string(SW_MAJ,'),
        ('as shipped: 50 rows', 'vpRows   = input.int(50,'),
        ('as shipped: 70%', 'vpVaPct  = input.float(70,'),
        ('as shipped: one deviation', 'vwBand   = input.float(1.0,'),
        ('as shipped: the profile itself is off', 'vpHist   = input.bool(false,'),
    ]
    for name, frag in src:
        check(name, frag in PINE)

    print()
    print('RESULT: %s' % ('PASS' if not fails else 'FAIL  ' + '; '.join(fails)))
    return 1 if fails else 0


def run():
    return main() == 0


if __name__ == '__main__':
    sys.exit(main())
