#!/usr/bin/env python3
"""The Fibonacci layer of swing-levels.pine, ported line for line, and checked against the charts
it was learned from.

The method is the one a trading video of Thu 10 Dec 2026 uses on SPY, QQQ, NVDA and TSLA, read off
his charts and confirmed against the candles:

  · A ladder is drawn from a swing LOW up to the swing HIGH that followed it. 0 sits at the high,
    1 at the low, the retracements 0.236 to 0.786 between them, and the extensions 1.236 to 2 below
    the low. Those extensions are where a breakdown is expected to run to.
  · Two ladders, from the chart's swings. A high is a swing high once price has come down a set number
    of ATR from it, a low a swing low once price has gone that far up from it. The RECENT ladder takes
    a turn of 3 ATR, the MAJOR one 5. Each runs from the last swing low to the high after it, which
    while that leg is still rising is the highest high so far.
  · A swing never moves once confirmed, so a ladder changes on two events only: a new swing low is
    confirmed, or the leg up from the last one makes a new high. Until 11 Dec the ladders were found
    in fixed windows of 20 and 100 bars instead, and slid forward a bar a day once their low fell out
    of the window; the checks below show that this rule does not.
  · Where two levels from different ladders sit within a fraction of an ATR, that is confluence, and
    it is where he puts his weight (SPY's 702.38 beside 702.72, 708.87 beside 708.95).
  · A level price has just closed below is the breakdown point: bearish below it, and it should hold
    as resistance. The next level down is the follow-through. Getting bullish takes recapturing the
    lost levels in order.

The swing map (17 Dec) is the second half of this file: the decision points of the user's Friday
swing maps of QQQ, SNDK and NVDA, worked out from the daily swing in either direction instead of
typed in, and checked against those three maps on the daily bars to 16 Dec, and again at the close of
17 Dec, the day before the maps were for (fixtures/map_bars_dec17.json).

Run from swing-levels/: python3 tools/fib-check.py. The replay runs it too.
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
# Two years of daily bars to the close of 11 Dec, so the major swings have history behind them.
BARS = json.load(open(HERE / 'fixtures' / 'fib_bars_dec11.json', encoding='utf-8'))
# A year of daily bars to the close of 17 Dec for the three tickers the user drew swing maps on.
MAP_BARS = json.load(open(HERE / 'fixtures' / 'map_bars_dec17.json', encoding='utf-8'))
PINE = HERE.parent / 'pine' / 'swing-levels.pine'

RATIOS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1, 1.236, 1.382, 1.5, 1.618, 1.786, 2]
REV_RECENT = 3.0                # fibRev in the Pine: a turn of this many ATR makes a recent swing
REV_MAJOR = 5.0                 # fibMajRev: a turn of this many ATR makes a major swing
CONF_ATR = 0.10                 # fibConf: two levels this close are one, in confluence
RECENT = 10                     # fibRecent: a level lost within this many bars is a breakdown point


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


_zz = {}
def zigzag(b, rev, unit=None, mask=None):
    """fibZig in the Pine, run over every bar of b. A high is a swing high once price has come down rev
    ATR from it, a low a swing low once price has gone rev ATR up from it, the ATR being the one on the
    bar that does it. Once confirmed a swing never moves, which is what keeps the ladders still.

    unit is the ATR a turn is counted in, one per bar: the chart's own, atr14(b), when None. On a chart
    under 1h the Pine counts in the daily ATR as of the day before (dA1), which tools/fast-check.py
    hands in.

    mask, one bool per bar, is the bars a swing is read on: with extended hours on the chart the
    Pine skips the pre- and post-market bars (fibOn), and the other bars only carry the state on.

    Per bar, None until a swing low has been confirmed, then a dict:
      lo, lo_i   the last confirmed swing low, the ladder's 1
      hi, hi_i   the high after it, the ladder's 0: the confirmed swing high, or while the leg up is
                 still running (up) the highest high so far
      ext, ext_i the extreme being tracked: the running high when up, the lowest low since the swing
                 high when not
      turn       the price that confirms that extreme as a swing: ext less rev ATR when up, ext plus
                 rev ATR when not. When not up, reaching it starts a new ladder from ext."""
    key = (id(b), rev, id(unit), id(mask))
    if key in _zz and _zz[key][0] is b and _zz[key][2] is unit and _zz[key][3] is mask:
        return _zz[key][1]
    atr = atr14(b) if unit is None else unit
    d, ext, ei = 0, None, None
    lo = li = hi = hj = None
    out = []
    for i in range(len(b['c'])):
        h, l = b['h'][i], b['l'][i]
        R = None if atr[i] is None else rev * atr[i]
        if R is not None and (mask is None or mask[i]):
            if d == 0:
                d, ext, ei = 1, h, i
            elif d == 1:
                if h > ext:
                    ext, ei = h, i
                elif ext - l >= R:
                    hi, hj = ext, ei
                    d, ext, ei = -1, l, i
            else:
                if l < ext:
                    ext, ei = l, i
                elif h - ext >= R:
                    lo, li = ext, ei
                    d, ext, ei = 1, h, i
        if lo is None:
            out.append(None)
        else:
            up = d == 1
            out.append(dict(lo=lo, lo_i=li, hi=ext if up else hi, hi_i=ei if up else hj, up=up,
                            ext=ext, ext_i=ei, turn=None if R is None else (ext - R if up else ext + R)))
    _zz[key] = (b, out, unit, mask)     # kept so their ids cannot be handed on
    return out


def leg(b, i, rev, unit=None, mask=None):
    """The ladder fibZig holds after bar i closes: (low, its bar, high, its bar), or None."""
    z = zigzag(b, rev, unit, mask)[i]
    return None if z is None else (z['lo'], z['lo_i'], z['hi'], z['hi_i'])


def recent_leg(b, i, unit=None, mask=None):
    return leg(b, i, REV_RECENT, unit, mask)


def major_leg(b, i, unit=None, mask=None):
    return leg(b, i, REV_MAJOR, unit, mask)


def window_major(b, i, n=100):
    """The rule this replaced on 11 Dec, kept only to show what it did: the highest high of the last n
    bars and the lowest low before it inside the window. Its low falls out of the window as the bars
    go by and the ladder then creeps forward a bar a day with no swing behind it."""
    N = min(n, i + 1)
    hi = max(range(N), key=lambda k: (b['h'][i-k], -k))
    lo = min(range(hi, N), key=lambda k: (b['l'][i-k], -k))
    return b['l'][i-lo], i - lo, b['h'][i-hi], i - hi


def ladder(lo, hi):
    return [(r, hi - r * (hi - lo)) for r in RATIOS]


def state(b, i, unit=None, mask=None):
    """What the Pine draws on bar i: both ladders, merged where they agree, and the breakdown read.
    With unit, the turns and the confluence are counted in it, as on a fast chart."""
    atr = atr14(b)[i]
    cu = atr if unit is None else unit[i]
    legs = {}
    for name, fn in (('recent', recent_leg), ('major', major_leg)):
        lg = fn(b, i, unit, mask)
        if lg:
            legs[name] = lg
    levels = []   # (price, [(ladder, ratio)])
    for name in ('major', 'recent'):
        if name not in legs:
            continue
        lo, _, hi, _ = legs[name]
        for r, p in ladder(lo, hi):
            for lv in levels:
                if abs(lv[0] - p) <= CONF_ATR * cu and all(n != name for n, _ in lv[1]):
                    lv[1].append((name, r))
                    break
            else:
                levels.append([p, [(name, r)]])
    c = b['c'][i]
    above = min((lv for lv in levels if lv[0] > c), key=lambda lv: lv[0], default=None)
    below = max((lv for lv in levels if lv[0] <= c), key=lambda lv: lv[0], default=None)
    lost = None
    if above:
        for k in range(1, min(RECENT, i) + 1):
            if b['c'][i-k] >= above[0]:
                lost = k
                break
    return dict(atr=atr, unit=cu, legs=legs, levels=levels, above=above, below=below, lost=lost, close=c)


# ── The swing map ──
MAP_REV = 1.5       # mapRev: a turn of this many daily ATR makes a swing
MAP_BAND = 0.15     # mapBand: the decision zone, this many daily ATR either side of its fib
# The ladder by distance from the leg's extreme, in parts of the leg: 0 at the extreme, 1 at the swing
# it started from. Below 0 the swing runs on, an extension; past 1 price is beyond where it began.
MAP_R = [-0.618, -0.272, 0, 0.236, 0.382, 0.5, 0.618, 0.786, 1, 1.272, 1.618]


def map_zig(b, rev=MAP_REV):
    """mapZig in the Pine, over every daily bar. The same turns as zigzag, but what it keeps is the leg
    still running, either way, and the swing before it: per bar (the swing before, its bar, start, its
    bar, extreme, its bar), the start being the last confirmed swing and the extreme the highest high
    since it on a leg up, the lowest low on a leg down. None until the first turn, and the swing
    before None until the second."""
    atr = atr14(b)
    d, e, ei, s, si, p, pi = 0, None, None, None, None, None, None
    out = []
    for i in range(len(b['c'])):
        h, l, a = b['h'][i], b['l'][i], atr[i]
        if a is not None:
            if d == 0:
                d, e, ei = 1, h, i
            elif (h > e) if d == 1 else (l < e):
                e, ei = (h if d == 1 else l), i
            elif ((e - l) if d == 1 else (h - e)) >= rev * a:
                p, pi = s, si
                s, si, d = e, ei, -d
                e, ei = (h if d == 1 else l), i
        out.append(None if s is None else (p, pi, s, si, e, ei))
    return out


def map_name(r):
    """mapName: 61.8%, and past the extreme ext 127.2%."""
    t = ('%.1f' % ((1 - r if r < 0 else r) * 100)).rstrip('0').rstrip('.')
    return ('ext ' if r < 0 else '') + t + '%'


def swing_map(b, i, price, rev=MAP_REV, band=MAP_BAND):
    """What the map draws on the day after bar i, with price where it is: the leg as of bar i's close
    (the Pine reads it a day back, as it reads dA1), the fib nearest price as the decision, its zone,
    and the next two fibs up and down, nearest first. Each level is (price, ratio).

    The leg is the one still running, unless price has not given back its first rung, 23.6%, and sits
    inside the one before: price is then pushing the running one on, and taking back the one before,
    which is the one read (prev True)."""
    z = map_zig(b, rev)[i]
    if z is None:
        return None
    p0, pi, s0, si0, e0, ei0 = z
    prev = p0 is not None and (e0 - price) / (e0 - s0) < 0.236 and (price - p0) * (price - s0) < 0
    s, si, e, ei = (p0, pi, s0, si0) if prev else (s0, si0, e0, ei0)
    rng = s - e
    st = 1 if rng > 0 else -1          # a leg down has its fibs rising with the ratio
    px = lambda j: e + MAP_R[j] * rng
    k = min(range(len(MAP_R)), key=lambda j: abs(px(j) - price))
    tg = []
    for j in range(4):
        ix = k + (st if j < 2 else -st) * (j % 2 + 1)
        tg.append(ix if 0 <= ix < len(MAP_R) else None)
    bd = band * atr14(b)[i]
    lv = lambda j: (px(j), MAP_R[j])
    dec = px(k)
    return dict(leg=(s, si, e, ei), prev=prev, run=(s0, si0, e0, ei0), down=rng > 0, dec=lv(k), zone=(dec - bd, dec + bd),
                up=[lv(j) for j in tg[:2] if j is not None], dn=[lv(j) for j in tg[2:] if j is not None],
                side=1 if price > dec + bd else -1 if price < dec - bd else 0)


ok = True
def check(label, cond):
    global ok
    print(("  PASS  " if cond else "  FAIL  ") + label)
    ok = ok and cond


def at(sym, date):
    b = BARS[sym]
    return b, b['t'].index(date)


def near(lv, p, tol=0.015):
    return any(abs(x - p) <= tol for _, x in lv)


def dated(b, lg):
    lo, li, hi, hj = lg
    return lo, b['t'][li], hi, b['t'][hj]


def show(b, lg):
    return "%.2f (%s) -> %.2f (%s)" % dated(b, lg)


def extend(b, n):
    """b with n more sessions exactly like its last one added after it: the same open, high, low and
    close. Time goes by and price does not leave the range it already traded."""
    out = {k: list(v) for k, v in b.items()}
    for j in range(n):
        out['t'].append('again+%d' % (j + 1))
        for k in 'ohlc':
            out[k].append(b[k][-1])
    return out


SYMS = ('SPY', 'QQQ', 'NVDA', 'TSLA', 'IWM', 'META', 'AMZN')


def run():
    """Every check below, printed; True when all pass. The replay calls this."""
    global ok
    ok = True
    print("Fibonacci layer, replayed on the candles of 10 Dec 2026, the day the video was recorded")
    # QQQ, the one ladder he showed: 20 Nov low 606.23 to 3 Dec high 675.47, every printed level.
    b, i = at('QQQ', '2026-12-10')
    lg = recent_leg(b, i)
    print("  QQQ recent leg  " + show(b, lg))
    check("QQQ: the recent ladder is his, 606.23 on 20 Nov to 675.47 on 3 Dec",
          dated(b, lg) == (606.23, '2026-11-20', 675.47, '2026-12-03'))
    lq = ladder(lg[0], lg[2])
    check("QQQ: it prints his 659.13, 649.02, 640.85, 632.68, 621.05, 589.89, 579.78",
          all(near(lq, p, 0.006) for p in (659.13, 649.02, 640.85, 632.68, 621.05, 589.89, 579.78)))
    s = state(b, i)
    check("QQQ: 632.68 is the breakdown point on 10 Dec, lost that day (his last level lost, 632.6)",
          s['above'] and abs(s['above'][0] - 632.68) < 0.006 and s['lost'] == 1)

    # TSLA: his critical fib 344.3 is the 1 of the 20 Nov low 344.33 to the 3 Dec high 430.50.
    b, i = at('TSLA', '2026-12-10')
    lg = recent_leg(b, i)
    print("  TSLA recent leg " + show(b, lg))
    check("TSLA: the recent ladder runs 344.33 on 20 Nov to 430.50 on 3 Dec, so its 1 is his 344.3",
          dated(b, lg) == (344.33, '2026-11-20', 430.50, '2026-12-03'))

    # NVDA: 134.5 and 113.4 are the 0.786 and 1.236 of the 20 Nov low 124.50 to the 23 Nov high 171.50.
    b, i = at('NVDA', '2026-12-10')
    lg = recent_leg(b, i)
    print("  NVDA recent leg " + show(b, lg))
    ln = dict(ladder(lg[0], lg[2]))
    check("NVDA: 124.50 on 20 Nov to 171.50 on 23 Nov, the 0.786 is his 134.5 and the 1.236 his 113.4",
          (lg[0], lg[2]) == (124.50, 171.50) and round(ln[0.786], 1) == 134.6 and round(ln[1.236], 1) == 113.4)

    # SPY. Neither of his two SPY ladders is a single swing on these candles, so both are in the paste
    # box. His small one (5 Nov 732.71 to 12 Nov 763.04) sits inside the leg down into 20 Nov; the
    # recent swing is the leg up from that low instead.
    b, i = at('SPY', '2026-12-10')
    lg = recent_leg(b, i)
    print("  SPY recent leg  " + show(b, lg) + ", not his 5 Nov to 12 Nov ladder")
    check("SPY: the recent swing is 20 Nov to 2 Dec, so his small ladder is entered by hand",
          dated(b, lg)[1::2] == ('2026-11-20', '2026-12-02'))
    # His large one runs from the 29 Jul low 729.10 to the 6 Oct high. The pullback into 29 Jul was
    # 26.48 points (755.58 to 729.10) and the one in the middle of the leg up 29.77 (779.37 to 749.60),
    # so no swing size counts the first as a turn and not the second: 29 Jul to 6 Oct is two legs to
    # any rule, and his choice of it is judgement. The major swing is the leg up from 30 Mar.
    lg = major_leg(b, i)
    print("  SPY major leg   " + show(b, lg) + ", not his 29 Jul ladder")
    check("SPY: the major swing is 629.28 on 30 Mar to 781.62 on 6 Oct",
          dated(b, lg) == (629.28, '2026-03-30', 781.62, '2026-10-06'))
    check("SPY: no swing size from 2 to 8 ATR anchors a ladder at his 29 Jul low, so it stays in the paste box",
          all((leg(b, i, m / 2) or (0,))[0] != 729.10 for m in range(4, 17)))

    print("\nWhat the layer reads at the close of Fri 11 Dec")
    for sym in SYMS:
        b, i = at(sym, '2026-12-11')
        s = state(b, i)
        legs = ", ".join("%s %.2f %s -> %.2f %s" % (n, lo, b['t'][li][5:], hi, b['t'][hj][5:])
                         for n, (lo, li, hi, hj) in sorted(s['legs'].items()))
        name = lambda lv: " = ".join("%s %g" % (n, r) for n, r in lv[1])
        ab = "%.2f (%s)%s" % (s['above'][0], name(s['above']), ", lost %d bars ago" % s['lost'] if s['lost'] else "") if s['above'] else "none"
        be = "%.2f (%s)" % (s['below'][0], name(s['below'])) if s['below'] else "none"
        print("  %-5s close %.2f   above %s   below %s\n        %s" % (sym, s['close'], ab, be, legs))
    b, i = at('NVDA', '2026-12-11')
    s = state(b, i)
    check("NVDA: the 20 Nov ladder survives the 11 Dec undercut of 124.50 (low 123.88)",
          s['legs'].get('recent', (0,))[0] == 124.50)
    b, i = at('TSLA', '2026-12-11')
    s = state(b, i)
    check("TSLA: the major ladder's 0.618 is 348.23, the 5/8 Fibonacci in the Wicked Stocks note",
          'major' in s['legs'] and round(dict(ladder(s['legs']['major'][0], s['legs']['major'][2]))[0.618], 2) == 348.23)
    check("every ticker gets both ladders on 11 Dec",
          all(len(state(*at(s_, '2026-12-11'))['legs']) == 2 for s_ in SYMS))

    print("\nWhat moves a ladder")
    # A swing is fixed once confirmed, so a ladder's levels change on exactly two events: a new swing
    # low is confirmed (a new ladder starts from it), or the leg up from the last one is still running
    # and makes a new high (the 0 moves up and the levels with it). Confirming the top changes nothing
    # drawn, and nor does price breaking under the 1: the extensions are where that break is aimed.
    bad, n_new, n_ext = [], 0, 0
    for sym in SYMS:
        b = BARS[sym]
        for rev in (REV_RECENT, REV_MAJOR):
            z = zigzag(b, rev)
            for i in range(1, len(z)):
                if z[i] is None or z[i-1] is None or (z[i]['lo'], z[i]['hi']) == (z[i-1]['lo'], z[i-1]['hi']):
                    continue
                if z[i]['lo_i'] != z[i-1]['lo_i'] and not z[i-1]['up'] and z[i]['up']:
                    n_new += 1
                elif z[i]['up'] and z[i]['hi_i'] == i and z[i]['lo_i'] == z[i-1]['lo_i']:
                    n_ext += 1
                else:
                    bad.append((sym, rev, b['t'][i]))
    print("  over two years of seven charts: %d new ladders, %d extensions of a leg still rising" % (n_new, n_ext))
    check("a ladder moves only on a new swing low or a new high of the leg still rising, nothing else",
          not bad and n_new > 0 and n_ext > 0)

    # Twenty more sessions like Fri 11 Dec carry the window rule's 29 Jul low out of its 100 bars;
    # the swings do not care how many bars have gone by. (Twenty also lets the ATR fall by up to a
    # third, NVDA's 10.09 to 6.19, so a swing confirmed by a shrinking ATR alone would show here.)
    still, drift = [], []
    for sym in SYMS:
        b, i = at(sym, '2026-12-11')
        b = {k: v[:i + 1] for k, v in b.items()}
        q = extend(b, 20)
        if all(leg(q, len(q['t']) - 1, rev) == leg(b, i, rev) for rev in (REV_RECENT, REV_MAJOR)):
            still.append(sym)
        if window_major(q, len(q['t']) - 1)[0] != window_major(b, i)[0]:
            drift.append(sym)
    print("  twenty more sessions like Fri 11 Dec: the window rule's major low moves on %s" % ", ".join(drift))
    check("twenty more sessions like Fri 11 Dec move no ladder on any chart", still == list(SYMS))
    check("where the rule it replaced moved SPY, QQQ, NVDA, TSLA and AMZN's major low",
          set(drift) >= {'SPY', 'QQQ', 'NVDA', 'TSLA', 'AMZN'})

    # A chart's history starts wherever its data does. A year less of it gives the same ladders.
    same = []
    for sym in SYMS:
        b, i = at(sym, '2026-12-11')
        k = next(j for j, t in enumerate(b['t']) if t >= '2025-12-01')
        c = {f: v[k:] for f, v in b.items()}
        j = c['t'].index('2026-12-11')
        if all(dated(c, leg(c, j, rev)) == dated(b, leg(b, i, rev)) for rev in (REV_RECENT, REV_MAJOR)):
            same.append(sym)
    check("starting the candles a year later, on 1 Dec 2025, gives every chart the same ladders", same == list(SYMS))
    # The settings are not on a knife edge: the recent swings he drew hold from 2.5 to 3.5 ATR, the
    # major ones from 5 to 5.5.
    check("his QQQ, TSLA and NVDA recent ladders come back at 2.5 and 3.5 ATR as well as 3",
          all(leg(*at(s_, '2026-12-10'), m) == recent_leg(*at(s_, '2026-12-10')) for s_ in ('QQQ', 'TSLA', 'NVDA') for m in (2.5, 3.5)))
    check("every major ladder is the same at 5.5 ATR as at 5",
          all(leg(*at(s_, '2026-12-11'), 5.5) == major_leg(*at(s_, '2026-12-11')) for s_ in SYMS))

    print("\nWhat would move each ladder next, from the close of 11 Dec")
    for sym in SYMS:
        b, i = at(sym, '2026-12-11')
        for name, rev in (('recent', REV_RECENT), ('major', REV_MAJOR)):
            z = zigzag(b, rev)[i]
            if z['up']:
                nxt = "a high above %.2f lifts its top; a fall to %.2f fixes it" % (z['hi'], z['turn'])
            else:
                nxt = "a rise to %.2f starts a new one from the %.2f low of %s" % (z['turn'], z['ext'], b['t'][z['ext_i']][5:])
            print("  %-5s %-6s %.2f %s -> %.2f %s   %s" % (sym, name, z['lo'], b['t'][z['lo_i']][5:], z['hi'], b['t'][z['hi_i']][5:], nxt))
    run_map()
    print("\nRESULT: " + ("PASS" if ok else "FAIL"))
    return ok


# The user's Friday swing maps of 17 Dec: each drawn off a 1H snapshot of 17 Dec at this price, its
# decision zone, and every level its targets name, from the blocks in the second paste box.
MAPS = {
    'QQQ':  dict(price=664.05, zone=(664, 666), up=[(670.95, 670.95), (675.47, 677.74)], dn=[(650, 652), (640, 642)]),
    'SNDK': dict(price=97.69, zone=(97, 98.50), up=[(100, 101.30), (103, 106.50)], dn=[(92, 93), (87.20, 87.20)]),
    'NVDA': dict(price=135.83, zone=(134, 138), up=[(139, 141), (144, 146)], dn=[(128, 130), (123, 125)]),
}


def mshow(lv):
    return " ".join("%.2f (%s)" % (p, map_name(r)) for p, r in lv) or "—"


def run_map():
    print("\nThe swing map, on the daily bars to the close of 16 Dec, at the prices the user's maps were drawn at")
    got = {}
    for sym, m in MAPS.items():
        b = MAP_BARS[sym]
        i = b['t'].index('2026-12-16')
        mp = got[sym] = swing_map(b, i, m['price'])
        s, si, e, ei = mp['leg']
        print("  %-4s %s %.2f (%s) -> %.2f (%s); at %.2f the decision %.2f (%s), zone %.2f-%.2f; up %s; down %s"
              % (sym, 'down' if mp['down'] else 'up', s, b['t'][si][5:], e, b['t'][ei][5:], m['price'],
                 mp['dec'][0], map_name(mp['dec'][1]), mp['zone'][0], mp['zone'][1], mshow(mp['up']), mshow(mp['dn'])))
    leg = lambda sym: (lambda b, l: (l[0], b['t'][l[1]], l[2], b['t'][l[3]]))(MAP_BARS[sym], got[sym]['leg'])
    check("QQQ: the swing is the user's, down from 675.47 on 3 Dec to 626.34 on 15 Dec",
          leg('QQQ') == (675.47, '2026-12-03', 626.34, '2026-12-15'))
    check("NVDA: down from 159.98 on 1 Dec to 118.25 on 16 Dec",
          leg('NVDA') == (159.98, '2026-12-01', 118.25, '2026-12-16'))
    check("SNDK: down from 106.48 on 4 Dec to 82.11 on 15 Dec",
          leg('SNDK') == (106.48, '2026-12-04', 82.11, '2026-12-15'))
    r2 = lambda lv: [(round(p, 2), r) for p, r in lv]
    check("the decisions: QQQ 664.96 the 78.6%, SNDK 97.17 the 61.8%, NVDA 134.19 the 38.2%",
          [r2([got[x]['dec']])[0] for x in ('QQQ', 'SNDK', 'NVDA')] == [(664.96, 0.786), (97.17, 0.618), (134.19, 0.382)])
    check("each inside the decision zone the user drew: 664-666, 97-98.50, 134-138",
          all(MAPS[x]['zone'][0] <= got[x]['dec'][0] <= MAPS[x]['zone'][1] for x in MAPS))
    check("NVDA: up 139.12 then 144.04, down 128.10 then 118.25",
          r2(got['NVDA']['up']) == [(139.12, 0.5), (144.04, 0.618)] and r2(got['NVDA']['dn']) == [(128.10, 0.236), (118.25, 0)])
    check("SNDK: up 101.26 then 106.48, down 94.30 then 91.42",
          r2(got['SNDK']['up']) == [(101.26, 0.786), (106.48, 1)] and r2(got['SNDK']['dn']) == [(94.30, 0.5), (91.42, 0.382)])
    check("QQQ: up 675.47 then 688.83, down 656.70 then 650.90",
          r2(got['QQQ']['up']) == [(675.47, 1), (688.83, 1.272)] and r2(got['QQQ']['dn']) == [(656.70, 0.618), (650.90, 0.5)])
    # Where the targets land against the user's. A target is on the map when it falls in a zone the
    # user named that way, or within 0.1 daily ATR of a single price.
    hit, miss = [], []
    for sym, m in MAPS.items():
        a = atr14(MAP_BARS[sym])[-1]
        for way in ('up', 'dn'):
            for p, r in got[sym][way]:
                on = any(lo - 0.1 * a <= p <= hi + 0.1 * a for lo, hi in m[way])
                (hit if on else miss).append("%s %s %.2f" % (sym, '▲' if way == 'up' else '▼', p))
    print("  on the user's targets: %s\n  not: %s" % (", ".join(hit), ", ".join(miss)))
    check("8 of the 12 targets fall on one of the user's, NVDA's and SNDK's two up and QQQ's 675.47 among them",
          len(hit) == 8 and {'NVDA ▲ 139.12', 'NVDA ▲ 144.04', 'SNDK ▲ 101.26', 'SNDK ▲ 106.48', 'QQQ ▲ 675.47'} <= set(hit))
    check("the four that do not: QQQ's 688.83 and 656.70, NVDA's 118.25 (the user's level where the base breaks, not a target) and SNDK's 94.30",
          set(miss) == {'QQQ ▲ 688.83', 'QQQ ▼ 656.70', 'NVDA ▼ 118.25', 'SNDK ▼ 94.30'})

    # The turn. The Fibonacci layer's 3 ATR finds none of the three swings; 1.5 is where all three hold.
    print("  the swing at other turns:")
    hold = {}
    for rev in (1.0, 1.25, 1.5, 1.75, 2.0, 2.5, 3.0):
        legs = {}
        for sym in MAPS:
            b = MAP_BARS[sym]
            z = map_zig(b, rev)[b['t'].index('2026-12-16')]
            legs[sym] = (z[2], b['t'][z[3]], z[4], b['t'][z[5]])
        hold[rev] = [x for x in MAPS if legs[x] == leg(x)]
        print("    %.2f ATR  %s" % (rev, ";  ".join("%s %.2f %s -> %.2f %s" % ((x,) + (legs[x][0], legs[x][1][5:], legs[x][2], legs[x][3][5:])) for x in MAPS)))
    fine = []
    for n in range(100, 201, 5):
        rev = n / 100
        if all((lambda b, z: (z[2], b['t'][z[3]], z[4], b['t'][z[5]]))(MAP_BARS[x], map_zig(MAP_BARS[x], rev)[MAP_BARS[x]['t'].index('2026-12-16')]) == leg(x)
               for x in MAPS):
            fine.append(rev)
    print("    in steps of 0.05, all three hold from %.2f to %.2f" % (fine[0], fine[-1]))
    check("all three swings at turns of 1.5 daily ATR, so 1.5 it is", len(hold[1.5]) == 3)
    check("and at every turn from 1.1 to 1.55, none outside it: NVDA's 1 Dec high needs under 1.6",
          fine == [n / 100 for n in range(110, 156, 5)])
    check("at the Fibonacci layer's 3, none of them", hold[3.0] == [])
    check("at 2 NVDA's is the leg from 23 Nov, and at 1 something shorter", 'NVDA' not in hold[2.0] and len(hold[1.0]) < 3)
    # History starting later gives the same swing.
    same = []
    for sym in MAPS:
        b = MAP_BARS[sym]
        k = b['t'].index(next(t for t in b['t'] if t >= '2026-06-01'))
        c = {f: v[k:] for f, v in b.items()}
        z = map_zig(c)[c['t'].index('2026-12-16')]
        if (z[2], c['t'][z[3]], z[4], c['t'][z[5]]) == leg(sym):
            same.append(sym)
    check("starting the candles on 1 Jun 2026 instead of a year back gives the same three swings", same == list(MAPS))
    # The ladder and the switches are the Pine's.
    import re
    pine = PINE.read_text(encoding='utf-8')
    mr = re.search(r'MAP_R = array\.from\(([^)]*)\)', pine)
    rv = re.search(r'mapRev\s*=\s*input\.float\(([\d.]+)', pine)
    bd = re.search(r'mapBand\s*=\s*input\.float\(([\d.]+)', pine)
    check("the Pine's ladder, turn and zone are these: %s, %s ATR, %s ATR" % (MAP_R, MAP_REV, MAP_BAND),
          mr and [float(x) for x in mr.group(1).split(',')] == [float(x) for x in MAP_R]
          and rv and float(rv.group(1)) == MAP_REV and bd and float(bd.group(1)) == MAP_BAND)
    # Friday's map, at the close of Thu 17 Dec. The bounce off each low ran 1.5 daily ATR that day and
    # became a swing of its own, and each closed under a rung of it: price is pushing that swing on and
    # taking back the one before, the one the maps were drawn on.
    print("  at the close of 17 Dec, the map Friday opens on:")
    fri = {}
    for sym in MAPS:
        b = MAP_BARS[sym]
        i = b['t'].index('2026-12-17')
        mp = fri[sym] = swing_map(b, i, b['c'][i])
        r0 = mp['run']
        print("    %-4s close %.2f, the swing since %.2f (%s) to %.2f (%s) %.1f%% given back, so %s; decision %.2f (%s), up %s, down %s"
              % (sym, b['c'][i], r0[0], b['t'][r0[1]][5:], r0[2], b['t'][r0[3]][5:], 100 * (r0[2] - b['c'][i]) / (r0[2] - r0[0]),
                 "the swing before" if mp['prev'] else "that swing", mp['dec'][0], map_name(mp['dec'][1]), mshow(mp['up']), mshow(mp['dn'])))
    check("on 17 Dec each bounce became a swing up of its own: QQQ from 626.34, NVDA from 118.25, SNDK from 82.11",
          [(fri[x]['run'][0], fri[x]['run'][2] > fri[x]['run'][0]) for x in ('QQQ', 'NVDA', 'SNDK')] == [(626.34, True), (118.25, True), (82.11, True)])
    check("none gave back 23.6% of it, so each map reads the swing it was drawn on, the same three swings",
          all(fri[x]['prev'] and fri[x]['leg'][::2] == got[x]['leg'][::2] for x in MAPS))
    check("Friday's decisions: QQQ 664.96 the 78.6% again, SNDK 97.17 the 61.8% again, NVDA 139.12 the 50%, its first target, reached",
          [r2([fri[x]['dec']])[0] for x in ('QQQ', 'SNDK', 'NVDA')] == [(664.96, 0.786), (97.17, 0.618), (139.12, 0.5)])
    check("and the targets: QQQ up 675.47, SNDK up 101.26, NVDA up 144.04 and down 134.19",
          r2(fri['QQQ']['up'])[0] == (675.47, 1) and r2(fri['SNDK']['up'])[0] == (101.26, 0.786)
          and r2(fri['NVDA']['up'])[0] == (144.04, 0.618) and r2(fri['NVDA']['dn'])[0] == (134.19, 0.382))
    # Read on the running swing alone it would put the decision at each new high, with only extensions above.
    alone = {}
    for x in MAPS:
        b = MAP_BARS[x]
        p0, pi, s0, si0, e0, ei0 = map_zig(b)[-1]
        alone[x] = round(e0, 2)
    check("read on the new swing alone the decision would sit at each day's high, 667.68, 98.44 and 138.46, "
          "with nothing above it but extensions", alone == {'QQQ': 667.68, 'SNDK': 98.44, 'NVDA': 138.46})
    check("names: 61.8%, 0%, 100%, ext 127.2%, ext 161.8%, 161.8%",
          [map_name(r) for r in (0.618, 0, 1, -0.272, -0.618, 1.618)] == ['61.8%', '0%', '100%', 'ext 127.2%', 'ext 161.8%', '161.8%'])


if __name__ == '__main__':
    sys.exit(0 if run() else 1)
