#!/usr/bin/env python3
"""The Fibonacci layer of swing-levels.pine, ported line for line, and checked against the charts
it was learned from.

The method is the one a trading video of Thu 10 Dec 2026 uses on SPY, QQQ, NVDA and TSLA, read off
his charts and confirmed against the candles:

  · A ladder is drawn from a swing LOW up to the swing HIGH that followed it. 0 sits at the high,
    1 at the low, the retracements 0.236 to 0.786 between them, and the extensions 1.236 to 2 below
    the low. Those extensions are where a breakdown is expected to run to.
  · Two ladders. The RECENT one starts at the lowest low of the last month of bars and runs to the
    highest high since. The MAJOR one ends at the highest high of the last five months and starts at
    the lowest low before it in that window, which is the swing low the final leg into the high
    started from.
  · Where two levels from different ladders sit within a fraction of an ATR, that is confluence, and
    it is where he puts his weight (SPY's 702.38 beside 702.72, 708.87 beside 708.95).
  · A level price has just closed below is the breakdown point: bearish below it, and it should hold
    as resistance. The next level down is the follow-through. Getting bullish takes recapturing the
    lost levels in order.

Run from swing-levels/: python3 tools/fib-check.py. The replay runs it too.
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
BARS = json.load(open(HERE / 'fixtures' / 'fib_bars_dec11.json', encoding='utf-8'))

RATIOS = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1, 1.236, 1.382, 1.5, 1.618, 1.786, 2]
SW_LEN, MJ_LEN = 20, 100        # fibSwLen, fibMajLen in the Pine
MIN_ATR = 2.0                   # fibMinAtr: a leg shorter than this many ATR draws nothing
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


def recent_leg(b, i, n=SW_LEN, min_leg=None):
    """fibRecent in the Pine: the lowest low of the last n bars that a real leg up started from,
    then the highest high since it. A real leg is at least MIN_ATR ATR, so a bar making a fresh low
    today does not replace the swing low it just broke: NVDA's 20 Nov ladder has to survive the
    11 Dec undercut, because its extensions below 124.50 are the targets the break is aimed at.
    Offsets count back from bar i, as Pine's history operator does. Ties keep the more recent bar."""
    if min_leg is None:
        min_leg = MIN_ATR * atr14(b)[i]
    N = min(n, i + 1)
    lo, top = -1, float('-inf')
    for k in range(N):
        top = max(top, b['h'][i-k])          # the highest high from bar k up to now
        if top - b['l'][i-k] >= min_leg and (lo < 0 or b['l'][i-k] < b['l'][i-lo]):
            lo = k
    if lo < 0:
        return None
    hi = 0
    for k in range(lo + 1):
        if b['h'][i-k] > b['h'][i-hi]:
            hi = k
    return b['l'][i-lo], lo, b['h'][i-hi], hi


def major_leg(b, i, n=MJ_LEN):
    """fibMajor in the Pine: the highest high of the last n bars, then the lowest low before it
    inside the window."""
    N = min(n, i + 1)
    hi = 0
    for k in range(N):
        if b['h'][i-k] > b['h'][i-hi]:
            hi = k
    lo = hi
    for k in range(hi, N):
        if b['l'][i-k] < b['l'][i-lo]:
            lo = k
    return b['l'][i-lo], lo, b['h'][i-hi], hi


def ladder(lo, hi):
    return [(r, hi - r * (hi - lo)) for r in RATIOS]


def state(b, i):
    """What the Pine draws on bar i: both ladders, merged where they agree, and the breakdown read."""
    atr = atr14(b)[i]
    legs = {}
    for name, fn in (('recent', recent_leg), ('major', major_leg)):
        leg = fn(b, i)
        if leg and leg[2] - leg[0] >= MIN_ATR * atr:
            legs[name] = leg
    levels = []   # (price, [(ladder, ratio)])
    for name in ('major', 'recent'):
        if name not in legs:
            continue
        lo, _, hi, _ = legs[name]
        for r, p in ladder(lo, hi):
            for lv in levels:
                if abs(lv[0] - p) <= CONF_ATR * atr and all(n != name for n, _ in lv[1]):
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
    return dict(atr=atr, legs=legs, levels=levels, above=above, below=below, lost=lost, close=c)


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


def run():
    """Every check below, printed; True when all pass. The replay calls this."""
    global ok
    ok = True
    print("Fibonacci layer, replayed on the candles of 10 Dec 2026, the day the video was recorded")
    # QQQ, the one ladder he showed: 20 Nov low 606.23 to 3 Dec high 675.47, every printed level.
    b, i = at('QQQ', '2026-12-10')
    lo, lo_off, hi, hi_off = recent_leg(b, i)
    print("  QQQ recent leg  %.2f (%s) -> %.2f (%s)" % (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]))
    check("QQQ: the recent ladder is his, 606.23 on 20 Nov to 675.47 on 3 Dec",
          (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]) == (606.23, '2026-11-20', 675.47, '2026-12-03'))
    lq = ladder(lo, hi)
    check("QQQ: it prints his 659.13, 649.02, 640.85, 632.68, 621.05, 589.89, 579.78",
          all(near(lq, p, 0.006) for p in (659.13, 649.02, 640.85, 632.68, 621.05, 589.89, 579.78)))
    s = state(b, i)
    check("QQQ: 632.68 is the breakdown point on 10 Dec, lost that day (his last level lost, 632.6)",
          s['above'] and abs(s['above'][0] - 632.68) < 0.006 and s['lost'] == 1)

    # TSLA: his critical fib 344.3 is the 1 of the 20 Nov low 344.33 to the 3 Dec high 430.50.
    b, i = at('TSLA', '2026-12-10')
    lo, lo_off, hi, hi_off = recent_leg(b, i)
    print("  TSLA recent leg %.2f (%s) -> %.2f (%s)" % (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]))
    check("TSLA: the recent ladder runs 344.33 on 20 Nov to 430.50 on 3 Dec, so its 1 is his 344.3",
          (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]) == (344.33, '2026-11-20', 430.50, '2026-12-03'))

    # NVDA: 134.5 and 113.4 are the 0.786 and 1.236 of the 20 Nov low 124.50 to the 23 Nov high 171.50.
    b, i = at('NVDA', '2026-12-10')
    lo, lo_off, hi, hi_off = recent_leg(b, i)
    print("  NVDA recent leg %.2f (%s) -> %.2f (%s)" % (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]))
    ln = dict(ladder(lo, hi))
    check("NVDA: 124.50 on 20 Nov to 171.50 on 23 Nov, the 0.786 is his 134.5 and the 1.236 his 113.4",
          (lo, hi) == (124.50, 171.50) and round(ln[0.786], 1) == 134.6 and round(ln[1.236], 1) == 113.4)

    # SPY: the major ladder is his blue one, the 29 Jul low 729.10 to the all-time high. Yahoo has the
    # high at 781.62 where his chart prints 781.86, so the upper levels differ by a few cents.
    b, i = at('SPY', '2026-12-10')
    lo, lo_off, hi, hi_off = major_leg(b, i)
    print("  SPY major leg   %.2f (%s) -> %.2f (%s)" % (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]))
    check("SPY: the major ladder is his blue one, 729.10 on 29 Jul to the 6 Oct high",
          (lo, b['t'][i-lo_off], b['t'][i-hi_off]) == (729.10, '2026-07-29', '2026-10-06'))
    lm = dict(ladder(lo, hi))
    check("SPY: its 1.5, 1.618 and 1.786 are within 25 cents of his 702.72, 696.49, 687.63",
          abs(lm[1.5] - 702.72) < 0.25 and abs(lm[1.618] - 696.49) < 0.25 and abs(lm[1.786] - 687.63) < 0.25)
    # His small SPY ladder (5 Nov 732.71 to 12 Nov 763.04) is not what the recent window finds: by
    # 10 Dec the lowest low of the month is the 20 Nov low. That ladder is in the paste box instead.
    lo, lo_off, hi, hi_off = recent_leg(b, i)
    print("  SPY recent leg  %.2f (%s) -> %.2f (%s), not his 5 Nov to 12 Nov ladder"
          % (lo, b['t'][i-lo_off], hi, b['t'][i-hi_off]))
    check("SPY: the recent window finds 20 Nov to 2 Dec, so his small ladder is entered by hand",
          b['t'][i-lo_off] == '2026-11-20' and b['t'][i-hi_off] == '2026-12-02')

    print("\nWhat the layer reads at the close of Fri 11 Dec")
    for sym in ('SPY', 'QQQ', 'NVDA', 'TSLA', 'IWM', 'META', 'AMZN'):
        b, i = at(sym, '2026-12-11')
        s = state(b, i)
        legs = ", ".join("%s %.2f %s -> %.2f %s" % (n, lo, b['t'][i-lo_off][5:], hi, b['t'][i-hi_off][5:])
                         for n, (lo, lo_off, hi, hi_off) in sorted(s['legs'].items()))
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
          all(len(state(*at(s_, '2026-12-11'))['legs']) == 2 for s_ in ('SPY', 'QQQ', 'NVDA', 'TSLA', 'IWM', 'META', 'AMZN')))
    print("\nRESULT: " + ("PASS" if ok else "FAIL"))
    return ok


if __name__ == '__main__':
    sys.exit(0 if run() else 1)
