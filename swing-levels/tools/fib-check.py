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

Run from swing-levels/: python3 tools/fib-check.py. The replay runs it too.
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
# Two years of daily bars to the close of 11 Dec, so the major swings have history behind them.
BARS = json.load(open(HERE / 'fixtures' / 'fib_bars_dec11.json', encoding='utf-8'))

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
    print("\nRESULT: " + ("PASS" if ok else "FAIL"))
    return ok


if __name__ == '__main__':
    sys.exit(0 if run() else 1)
