#!/usr/bin/env python3
"""
Detect chart-pattern setups from candles, following PATTERN_RULES.md.

For each stock and timeframe (daily, weekly) it looks for the best current
channel or wedge (lines through swing highs / lows that hold price inside),
works out its stage from the candles after it formed (forming → signal →
confirmed; finished or failed patterns are skipped), and derives the levels
the same way as the posted setups. If none is found it checks the latest
candles for a hammer / inverted hammer. Stocks with nothing clear get a
pending "No clear pattern" setup.

Detected setups are marked `auto: true` (shown with a red dot) until reviewed.

  python3 pattern_detect.py --compare            # test against the posted setups
  python3 pattern_detect.py                       # dry run for stocks without a setup
  python3 pattern_detect.py --apply               # add them to data/patternWatchlist.ts
"""

import argparse
import glob
import json
import os
import re
from datetime import date

import pattern_lines as pl
import pattern_watchlist as pw

HEADERS = {"User-Agent": "Mozilla/5.0"}
TIMEFRAMES = ('daily', 'weekly')
# Monthly is NOT in TIMEFRAMES and is not a discovery timeframe: drawing one on every stock
# would add ~150 machine readings nobody asked for, which is the red-dot-on-every-row failure
# this file records elsewhere. It is scanned only where a monthly setup already exists, so a
# stale one can be replaced instead of living forever -- see `_entry_tfs`.
REFRESH_TF = 'monthly'
WINDOW = {'daily': 160, 'weekly': 150, 'monthly': 120}   # bars searched for a pattern
MIN_SPAN = {'daily': 20, 'weekly': 10, 'monthly': 8}     # bars between the first and last swing point
RECENT = {'daily': 45, 'weekly': 26, 'monthly': 12}      # the pattern must have formed / broken this recently
TOUCH = 0.015                                # a swing point within 1.5% of a line touches it
MAX_PER_TF = 5                               # setups stored per timeframe; the UI shows the best weekly + best daily
AGREE = 0.05                                 # targets within 5% of each other agree
MIN_TOUCHES = 4                              # swing points on the two lines, at least
MAX_HEIGHT = {'daily': 0.6, 'weekly': 0.7, 'monthly': 0.8}  # pattern height vs price (posted daily setups top out ~0.5)
HEIGHT_VS = 'start'                           # price the pattern height is judged against
MIN_SIDE_TOUCHES = 2                         # touches required on EACH boundary of a pattern
SIDE_EXEMPT = 0.20                           # ...unless the pattern is this narrow vs price
MIN_TARGET = 0.3                             # a downward target must stay above 30% of the signal
HEIGHT_REF = 'mean'                         # where a pattern's height is measured: start | signal | mean
FLAT = 0.03                                  # a trendline moving <3% of mid across the pattern is flat
TRI_CONVERGE = 0.5                           # a triangle must at least halve in width
# Triangles are defined in PATTERN_RULES.md section 4 and _classify below implements them,
# but the auto-detector does NOT emit them yet. Letting it do so adds two more accepted
# shapes to the candidate pool, and they outranked correct ones: agreement with the
# verified posted setups fell from 10 to 4 (AMD's weekly falling wedge, a reference case
# in section 3, lost to a triangle candidate). Ranking needs tuning before this flips on.
# Post triangles by hand meanwhile; --compare is the gate to re-run when changing this.
DETECT_TRIANGLES = False

# Candle patterns (PATTERN_RULES.md section 6): the candles themselves, never trendlines.
# Keep this in step with detect_candle below -- several call sites branch on it, and they
# used to test `'Hammer' in pattern`, which silently excluded every non-hammer candle.
CANDLE_PATTERNS = frozenset((
    'Hammer', 'Hanging Man', 'Inverted Hammer', 'Topping Tail',
    'Bullish Engulfing', 'Bearish Engulfing',
    'Morning Star', 'Evening Star',
    'Three White Soldiers', 'Three Black Crows',
    # Posted by hand from the source tool; _shape does not detect these yet.
    'Bullish Bald Candle', 'Bearish Bald Candle',
))


def is_candle(pattern):
    return pattern in CANDLE_PATTERNS


# The rest of section 6 beyond Hammer / Inverted Hammer. Unlike the triangles this is ON:
# detect_candle returns at most one setup and only just after a strong move, so it does not
# flood the line-pair pool, and --compare is byte-identical to before it existed. Set False
# to fall back to hammers only; re-run --compare when changing this.
DETECT_CANDLES_EXTRA = True
TRI_DIVERGE = 2.0                            # a megaphone must at least double


def _r(v):
    return round(v, 2)


def _touches(line, idx, vals, lo, hi):
    return sum(1 for i in idx if lo <= i <= hi and abs(vals[i] - line.at(i)) <= TOUCH * line.at(i))


def _classify(up, lo, start, end):
    su, sl = up.slope, lo.slope
    w0, w1 = up.at(start) - lo.at(start), up.at(end) - lo.at(end)
    if w0 <= 0 or w1 <= 0:
        return None
    span = end - start
    mid = (up.at(end) + lo.at(end)) / 2
    if mid <= 0:
        # Both lines extrapolate to or below zero, so there is no price to measure
        # against: at mid == 0 the division below raises, and at mid < 0 it quietly
        # flips the sign of every reading that follows. Neither is a pattern.
        return None
    trend = (su + sl) / 2 * span / mid           # relative move of the pattern's midline
    # Each line's own move across the pattern, as a fraction of where it started:
    # scale-free, so "flat" means the same thing on a $6 stock and a $600 one.
    # Measured against the pattern's own mid price, not each line's start value:
    # an extrapolated line can start at or below zero, which is not a usable base.
    rise_up = (up.at(end) - up.at(start)) / mid
    rise_lo = (lo.at(end) - lo.at(start)) / mid
    parallel = abs(su - sl) * span <= 0.25 * max(w0, w1)
    if parallel:
        if abs(trend) < 0.04:                    # a flat range is not in our pattern list
            return None
        return 'Ascending Channel' if trend > 0 else 'Descending Channel'
    if w1 < 0.75 * w0:
        # Opposite slopes (falling roof over a rising floor) are a triangle, not a wedge:
        # a wedge's lines slope the same way, the far one at most flat (PATTERN_RULES.md
        # section 3). Judge flatness by each line's own move across the span, not against
        # the other line's slope -- a steep roof otherwise swallows a clearly rising floor
        # (DAVE weekly: roof -29.9%, floor +5.4%, posted for months as a Falling Wedge).
        if (DETECT_TRIANGLES and w1 < TRI_CONVERGE * w0 and su < 0 < sl
                and rise_up < -FLAT and rise_lo > FLAT):
            return 'Symmetrical Triangle'
        if sl > 0 and su > -abs(sl) * 0.2 and trend > 0:
            return 'Rising Wedge'
        if su < 0 and sl < abs(su) * 0.2 and trend < 0:
            return 'Falling Wedge'
    elif (DETECT_TRIANGLES and w1 > TRI_DIVERGE * w0 and sl < 0 < su
          and rise_up > FLAT and rise_lo < -FLAT):
        return 'Megaphone'                       # widening: rising roof, falling floor
    return None


def _roomy(setup):
    """The setup, or None when its target sits inside pw.MIN_ROOM of its confirmation level."""
    room = pw.setup_room(setup)
    return None if room is not None and room < pw.MIN_ROOM else setup


def _stoppable(setup, price, rng):
    """The setup, or None when its stop is unusable: not a price anything can trade
    against, or far enough away that being right pays less than being wrong costs.

    An invalidation is a trendline read at the latest candle, and a sloped line extended
    past its own pattern walks out of the range the stock trades in — down toward zero, or
    up past the all-time high. The failure rule then can never fire and the setup is
    immortal. pattern_watchlist.stop_fault owns the test; this keeps a rescan from drawing
    one in the first place, so the cleanup it feeds does not have to be repeated weekly.
    """
    if setup is None:
        return None
    # Both faults, not just the impossible one: a setup risking more than its target pays
    # is not worth drawing either, and leaving it to the weekly cleanup means the Friday
    # rescan hands back everything the cleanup just removed.
    return None if pw.stop_fault(setup, price, rng) else setup


def _stage(bars, n, pattern, up, lo, start, A):
    """Walk the completed candles after the pattern formed. Returns a dict or None if finished/failed."""
    t, h, l, c = bars['t'], bars['h'], bars['l'], bars['c']
    channel = 'Channel' in pattern
    # Channels, triangles and megaphones don't predict their break direction.
    two_way = channel or pattern in ('Symmetrical Triangle', 'Megaphone')
    def _height(at):
        # Where the pattern's height is measured decides the whole measured move. At the
        # start a wedge is at its widest, so the projection is the full mouth of it; at
        # the break it is as narrow as it ever gets. HEIGHT_REF picks between them --
        # see the completed-calls section in CLAUDE.md for what each one scores.
        if pattern == 'Megaphone':
            return up.at(n - 1) - lo.at(n - 1)   # widens with time: widest at the break
        if HEIGHT_REF == 'signal':
            return up.at(at) - lo.at(at)
        if HEIGHT_REF == 'mean':
            return ((up.at(start) - lo.at(start)) + (up.at(at) - lo.at(at))) / 2
        return up.at(start) - lo.at(start)
    height = _height(start)
    # What the height is judged against. `last` (the close at the final anchor) flatters a
    # rising pattern: by then price has climbed, so the same height is a smaller fraction of
    # it. CRDO's weekly channel was 101 points tall while the stock traded at 121 and its
    # lower boundary started at $40.77 -- 69% of the last anchor's close, under the cap, and
    # 106% of the lowest close it spans. A pattern wider than the share price is not a
    # pattern, so measure it where the price actually was.
    ref = {'last': c[A], 'start': c[start],
           'min': min(c[start:A + 1]), 'mean': sum(c[start:A + 1]) / (A + 1 - start)}[HEIGHT_VS]
    if height > MAX_HEIGHT[bars['tf']] * ref:
        return None                              # implausibly tall for this timeframe
    sig = None
    for i in range(A + 1, n):
        if sig is None:
            # Channels can break either way; a rising wedge only counts a downward break
            # and a falling wedge only an upward one (the other way ends the pattern).
            up_ok = two_way or pattern == 'Falling Wedge'
            dn_ok = two_way or pattern == 'Rising Wedge'
            if c[i] > up.at(i):
                if not up_ok:
                    return None
                sig = {'dir': 'up', 'i': i, 'level': up.at(i), 'confirm': h[i]}
            elif c[i] < lo.at(i):
                if not dn_ok:
                    return None
                sig = {'dir': 'down', 'i': i, 'level': lo.at(i), 'confirm': l[i]}
            continue
        d = sig['dir']
        if 'conf' not in sig:
            # The close has to clear the confirm level by pw.CONFIRM_TOL, so a break
            # through by a few cents stays at signal rather than starting a call.
            if pw._confirmed(c[i], sig['confirm'], d == 'down'):
                sig['conf'] = i
            # "Back inside" is against the line at THIS bar, not its value on the signal bar
            # (sig['level']): a sloped line moves on. QQQ's weekly channel rises ~$2.70 a
            # week, signalled down at $649.94 and closed $650.99 a week later -- above the
            # old number, still under the line's $652.64 -- so the signal was cancelled, the
            # channel came out "forming" with a break price had already crossed, the nightly
            # check flagged it, and every redraw repeated it. Changes 126 readings on 90 stocks.
            elif (d == 'up' and c[i] < up.at(i)) or (d == 'down' and c[i] > lo.at(i)):
                sig = None                       # close back inside: signal cancelled
            continue
        hgt = _height(sig['i'])
        target = sig['level'] + hgt if d == 'up' else sig['level'] - hgt
        if pw._reached(d, target, h[i], l[i]):   # same margin the daily run allows
            return None                          # target already reached: finished
    last = len(t) - 1
    if sig is None:
        # Nothing has broken, so there is no break candle to measure at: the forming
        # projections below necessarily use the height where the pattern started.
        if A < n - 1 - RECENT[bars['tf']] * 2:
            return None                          # old pattern that never broke
        if not (lo.at(last) * 0.97 <= c[last] <= up.at(last) * 1.03):
            return None
        if two_way:
            if lo.at(last) - height < MIN_TARGET * lo.at(last):
                return None                      # implausible goal down
            return _roomy({'direction': 'both', 'stage': 'forming',
                           'breakUp': _r(up.at(last)), 'breakDown': _r(lo.at(last)),
                           'goalUp': _r(up.at(last) + height), 'goalDown': _r(lo.at(last) - height)})
        d = 'down' if pattern == 'Rising Wedge' else 'up'
        brk, far = (lo, up) if d == 'down' else (up, lo)
        if d == 'down' and brk.at(last) - height < MIN_TARGET * brk.at(last):
            return None                          # implausible projection
        return _roomy({'direction': d, 'stage': 'forming', 'signal': _r(brk.at(last)),
                       'invalidation': _r(far.at(last)),
                       'target': _r(brk.at(last) - height if d == 'down' else brk.at(last) + height)})
    if sig['i'] < n - 1 - RECENT[bars['tf']]:
        return None                              # stale break
    d = sig['dir']
    height = _height(sig['i'])                   # the break's own height, not the start's
    target = sig['level'] + height if d == 'up' else sig['level'] - height
    if target < MIN_TARGET * sig['level']:
        return None                              # implausible projection
    if two_way:
        # Confirmed: the boundary it broke ("back inside"). Still pending: there is nothing
        # to fall back into yet, so the level that kills it is the channel's far side.
        # Taking the broken line either way made invalidation equal the signal.
        broke = lo if d == 'down' else up
        far = up if d == 'down' else lo
        inv = (broke if 'conf' in sig else far).at(last)
    else:
        inv = (lo if d == 'up' else up).at(last)            # the pattern's far line now
    out = {'direction': d, 'signal': _r(sig['level']), 'confirm': _r(sig['confirm']),
           'invalidation': _r(inv), 'target': _r(target)}
    if 'conf' in sig:
        broken = up if d == 'up' else lo
        # The far line *at the bar being tested*. `inv` above is that line at the latest
        # candle, which is the right level to store but the wrong one to judge history
        # with: a sloped line has moved since, always away from where the bar sat, so the
        # test was strictly harder to trip than the rule it implements and the scan kept
        # wedges alive that had already failed. 60 of 186 confirmed wedges have the two
        # readings more than 5% apart somewhere in the window this walks. The channel
        # branch below already indexes per bar.
        far_line = lo if d == 'up' else up
        for i in range(sig['conf'] + 1, n):
            if two_way:
                # channels and triangles fail on one completed close back inside the broken line
                if (d == 'up' and c[i] < broken.at(i)) or (d == 'down' and c[i] > broken.at(i)):
                    return None
            elif i + 1 < n and ((d == 'down' and c[i] > far_line.at(i) and c[i + 1] > h[i]) or (d == 'up' and c[i] < far_line.at(i) and c[i + 1] < l[i])):
                return None                      # wedges: past invalidation + a follow-through close
        out.update(stage='confirmed', stageDate=t[sig['conf']])
    else:
        out.update(stage='signal', stageDate=t[sig['i']])
    # The range the pattern was drawn on is the right scope for "has this line left the
    # chart": a stop outside it is one no candle here can reach.
    return _stoppable(_roomy(out), c[n - 1], (min(l[:n]), max(h[:n])))


def detect_lines(bars, tf, n, all_found=None):
    """Best current channel / wedge on these candles, or None. Every valid one is appended to all_found."""
    t, h, l, c = bars['t'], bars['h'], bars['l'], bars['c']
    last = len(t) - 1
    lo_i = max(0, last - WINDOW[tf])
    # Same swing points the source tool draws through (PATTERN_RULES.md: at least one
    # candle each side) and the same ones pattern_lines.py fits with. Requiring 2-3 candles
    # each side here used to exclude the lines the tool actually draws: INTU's weekly wedge
    # hangs off a k=1 high, so no candidate reproduced it at all.
    H = pl.pivots(h, 'H', lo_i, last - 1, ks=(1, 2, 3))
    L = pl.pivots(l, 'L', lo_i, last - 1, ks=(1, 2, 3))
    H1 = pl.pivots(h, 'H', lo_i, last - 1, ks=(1,))
    L1 = pl.pivots(l, 'L', lo_i, last - 1, ks=(1,))
    ups = [ln for ln in pl._pair_lines(H, h, last) if ln.anchors[1] - ln.anchors[0] >= 3]
    los = [ln for ln in pl._pair_lines(L, l, last) if ln.anchors[1] - ln.anchors[0] >= 3]
    # Candidate (upper, lower) pairs: wedges use two swing points per line; channels use
    # one line through two swing points and a parallel through one opposite swing point.
    combos = [(u, d) for u in ups for d in los]
    for ln in ups:
        combos += [(ln, pl.Line(p, l[p], slope=ln.slope)) for p in L1 if ln.anchors[0] - 20 <= p < last]
    for ln in los:
        combos += [(pl.Line(p, h[p], slope=ln.slope), ln) for p in H1 if ln.anchors[0] - 20 <= p < last]
    best = None
    for u, d in combos:
        anchors = [a for a in u.anchors + d.anchors if a is not None]
        start, A = min(anchors), max(anchors)
        if A - start < MIN_SPAN[tf] or A < last - RECENT[tf] * 2:
            continue
        pattern = _classify(u, d, start, A)
        if not pattern:
            continue
        # Section 2: a channel is two PARALLEL lines -- one through two swing points, the
        # other parallel through one on the opposite side. combos also pairs two
        # independently fitted lines, and _classify's tolerance let those through as
        # channels, which stored a shape whose width drifted (60% of them) and whose
        # height was therefore ambiguous. The parallel construction of the same lines is
        # already in combos, so dropping these loses no real candidate.
        if 'Channel' in pattern and abs(u.slope - d.slope) > 1e-9:
            continue
        # A line extrapolated far enough to go through zero is not a price level. The
        # drawn span is [start, last] (see the 'lines' field below), not [start, A] --
        # a falling line can stay positive to the last anchor and still cross after it.
        if min(u.at(start), d.at(start), u.at(last), d.at(last)) <= 0:
            continue
        two_pairs = None not in u.anchors and None not in d.anchors
        if 'Wedge' in pattern:
            if not two_pairs:
                continue
            # both lines cover the same stretch: they start (and end) close together
            if abs(u.anchors[0] - d.anchors[0]) > 0.5 * (A - start) or abs(u.anchors[1] - d.anchors[1]) > 0.5 * (A - start):
                continue
        if not pl._contained(bars, u, d, start, A + 1, tol=0.01, allowed=1):
            continue
        tu, td = _touches(u, H1, h, start, A), _touches(d, L1, l, start, A)
        touches = tu + td
        if touches < MIN_TOUCHES:
            continue
        # A boundary resting on a single pivot is a line price never came back to, and a
        # channel built on one is as wide as that one outlier. Tight patterns are exempt:
        # there the single touch costs little, and the exemption is what keeps the recall.
        if min(tu, td) < MIN_SIDE_TOUCHES and (u.at(start) - d.at(start)) > SIDE_EXEMPT * c[A]:
            continue
        st = _stage(bars, n, pattern, u, d, start, A)
        if not st:
            continue
        # The clearest pattern wins (most touches, length only as a tiebreak); its stage is
        # whatever the candles say. Many stocks are honestly still forming. Span is worth
        # ~1 touch per 60 bars: the tool draws the pattern in play now, not the longest one
        # on the chart, and a heavier span term handed the top spot to big old structures.
        rank = {'confirmed': 2, 'signal': 1, 'forming': 0}[st['stage']]
        score = (touches + (A - start) / 60, rank)
        if all_found is not None:
            all_found.append(_make_setup(bars, tf, pattern, u, d, start, A, st, touches, score))
        if best is None or score > best[0]:
            best = (score, pattern, u, d, start, st, touches, A)
    if not best:
        return None
    score, pattern, u, d, start, st, touches, A = best
    return _make_setup(bars, tf, pattern, u, d, start, A, st, touches, score)


def _make_setup(bars, tf, pattern, u, d, start, A, st, touches, score):
    t, last = bars['t'], len(bars['t']) - 1
    # A boundary at or below zero is not a line anything could have touched, so every
    # height and target measured off it is arithmetic rather than geometry. IOVA's daily
    # channel ran its lower line from minus $2.08, which set the width at $6.66 and a
    # $6.06 downside goal on a $14 stock; the source tool's drawing of the same channel is
    # $5.02 wide. Five setups on the ledger carry one, STX's weekly channel at minus
    # $296.48. This is a harder test than `_stoppable`'s: that one asks whether the stop
    # has left the traded range, this asks whether the line is a price at all.
    if min(u.at(start), u.at(last), d.at(start), d.at(last)) <= 0:
        return None
    return {'pattern': pattern, 'timeframe': tf, **st, 'score': score,
            'quality': {'touches': touches, 'span': A - start,
                        'height_pct': round((u.at(start) - d.at(start)) / bars['c'][A] * 100, 1)},
            'lines': [{'from': [t[start], _r(u.at(start))], 'to': [t[last], _r(u.at(last))]},
                      {'from': [t[start], _r(d.at(start))], 'to': [t[last], _r(d.at(last))]}]}


def _shape(bars, i, after_decline, after_advance):
    """The candle pattern ending at bar i, as (name, direction, first bar), or None.

    Shapes follow PATTERN_RULES.md section 6. Context decides direction: the same
    shape reads bullish after a decline and bearish after an advance.
    """
    o, h, l, c = bars['o'], bars['h'], bars['l'], bars['c']
    body, rng = abs(c[i] - o[i]), h[i] - l[i]
    if rng <= 0:
        return None
    lower, upper = min(o[i], c[i]) - l[i], h[i] - max(o[i], c[i])
    long_lower = lower >= 2 * max(body, rng * 0.05) and upper <= 0.3 * rng
    long_upper = upper >= 2 * max(body, rng * 0.05) and lower <= 0.3 * rng

    # Single candle. Decline cases first, preserving the original hammer ordering.
    if after_decline and long_lower:
        return 'Hammer', 'up', i
    if after_decline and long_upper:
        return 'Inverted Hammer', 'up', i
    if after_advance and long_lower:
        return 'Hanging Man', 'down', i
    if after_advance and long_upper:
        return 'Topping Tail', 'down', i

    if i < 1:
        return None
    # Two candles: the second body covers the first completely.
    t1, b1 = max(o[i - 1], c[i - 1]), min(o[i - 1], c[i - 1])
    t2, b2 = max(o[i], c[i]), min(o[i], c[i])
    if t2 >= t1 and b2 <= b1 and (t2 - b2) > (t1 - b1):
        if after_decline and c[i - 1] < o[i - 1] and c[i] > o[i]:
            return 'Bullish Engulfing', 'up', i - 1
        if after_advance and c[i - 1] > o[i - 1] and c[i] < o[i]:
            return 'Bearish Engulfing', 'down', i - 1

    if i < 2:
        return None
    a, b, d = i - 2, i - 1, i
    body_a, body_b, body_d = (abs(c[x] - o[x]) for x in (a, b, d))
    mid_a = (o[a] + c[a]) / 2
    small_mid = body_b <= 0.5 * body_a and body_b <= 0.5 * body_d
    # Three candles: star reversals.
    if small_mid:
        if after_decline and c[a] < o[a] and c[d] > o[d] and c[d] >= mid_a:
            return 'Morning Star', 'up', a
        if after_advance and c[a] > o[a] and c[d] < o[d] and c[d] <= mid_a:
            return 'Evening Star', 'down', a
    # Three candles: soldiers / crows -- three long bodies marching one way.
    longs = all(abs(c[x] - o[x]) >= 0.5 * max(h[x] - l[x], 1e-9) for x in (a, b, d))
    if longs:
        if after_decline and all(c[x] > o[x] for x in (a, b, d)) and c[a] < c[b] < c[d] \
                and all(h[x] - c[x] <= 0.3 * (h[x] - l[x]) for x in (a, b, d)):
            return 'Three White Soldiers', 'up', a
        if after_advance and all(c[x] < o[x] for x in (a, b, d)) and c[a] > c[b] > c[d] \
                and all(c[x] - l[x] <= 0.3 * (h[x] - l[x]) for x in (a, b, d)):
            return 'Three Black Crows', 'down', a
    return None


def detect_candle(bars, tf, n):
    """Best candle pattern among the last few completed candles, or None.

    Levels are the section 6 rule, shared by every candle pattern: across the
    pattern's candles, range = highest high - lowest low; confirm = a close beyond
    the extreme in the break direction, invalidation = the other end, target =
    extreme +/- range. For a one-candle pattern that is the hammer rule unchanged.
    """
    t, o, h, l, c = bars['t'], bars['o'], bars['h'], bars['l'], bars['c']
    for i in range(n - 1, max(15, n - 4), -1):
        window = c[i - 15:i]
        after_decline = c[i] <= max(window) * 0.92
        after_advance = c[i] >= min(window) * 1.08
        if not (after_decline or after_advance):
            continue
        found = _shape(bars, i, after_decline, after_advance)
        if not found:
            continue
        kind, direction, first = found
        if not DETECT_CANDLES_EXTRA and kind not in ('Hammer', 'Inverted Hammer'):
            continue
        hi = max(h[first:i + 1])
        lo = min(l[first:i + 1])
        rng = hi - lo
        if rng <= 0:
            continue
        up = direction == 'up'
        extreme, inval = (hi, lo) if up else (lo, hi)
        target = extreme + rng if up else extreme - rng
        if not up and target < MIN_TARGET * extreme:
            continue                             # implausible downward projection
        later = range(i + 1, n)
        if any((c[j] < inval) if up else (c[j] > inval) for j in later):
            return None                          # broke the other end: failed
        if any(pw._reached(direction, target, h[j], l[j]) for j in later):
            return None                          # target already reached: finished
        conf = next((j for j in later if (c[j] > extreme if up else c[j] < extreme)), None)
        s = {'pattern': kind, 'timeframe': tf, 'direction': direction,
             'confirm': _r(extreme), 'invalidation': _r(inval), 'target': _r(target)}
        s.update({'stage': 'confirmed', 'stageDate': t[conf]} if conf else {'stage': 'forming'})
        if _roomy(s) is None:
            continue                             # target too close to the confirmation level
        if _stoppable(s, c[n - 1], (min(l[:n]), max(h[:n]))) is None:
            continue                             # invalidation is not a price anything trades
        return s
    return None


detect_hammer = detect_candle          # old name, still used by --compare and detect()


BARS_LAG = {'daily': 5, 'weekly': 9, 'monthly': 40}   # days a candle file may trail the ledger's price date


def bars_current(bars, tf, price_date):
    """False when a candle file has fallen behind the ledger's own price date.

    The weekly fetch and the daily fetch fail independently, and only the failure is
    reported -- the stale file stays on disk and every reader downstream trusts it. 15 of
    173 daily files were up to 12 days behind while their weekly files were current. NOW's
    stopped on 2026-10-26 at $158.19, four sessions before the week that took it to
    $105.12, and the detector read that chart as a *bullish* falling wedge confirmed at
    $139.32 while the stock traded at $108.81.

    A pattern is only as current as the candles under it, so a stale timeframe is dropped
    rather than drawn on. The normal lag is one session (the price run writes the ledger
    before the candles), three over a weekend, four across a holiday -- hence 5.
    """
    if not price_date or not bars or not bars.get('t'):
        return True                                   # nothing to compare against: leave it alone
    try:
        last = date.fromisoformat(bars['t'][-1])
        ref = date.fromisoformat(price_date)
    except ValueError:
        return True
    return (ref - last).days <= BARS_LAG.get(tf, 5)


def _entry_tfs(ticker, setups, main):
    """The timeframes to scan for one entry: the discovery pair, plus monthly where it is owed.

    A monthly setup has nothing that can replace it -- `refresh_stale` and `redo_stored` both
    scan TIMEFRAMES, so NOW's monthly falling wedge sat on `update` projecting $221.52 up on a
    stock that had lost a third of its value, with no path to a redraw. Monthly is added only
    where the stock already carries a monthly reading AND the candle file is on disk, so this
    replaces stale readings without drawing new ones anywhere.
    """
    tfs = ['weekly', 'daily']
    wants = any((s.get('timeframe') or main.get('timeframe')) == REFRESH_TF for _, s, _ in setups)
    if wants and os.path.exists(os.path.join('public', 'bars', f'{ticker}_{REFRESH_TF}.json')):
        tfs.insert(0, REFRESH_TF)                 # steadiest chart first, as weekly is before daily
    return tuple(tfs)


def detect(ticker, bars_by_tf, now_et, timeframes=('weekly', 'daily')):
    """Every distinct valid setup, weekly first (steadier), then daily.

    Several patterns can be valid on one chart at once (e.g. a rising wedge and an
    ascending channel breaking down together); when their targets agree that is
    extra confidence, so all of them are kept: the clearest one per pattern and
    direction, up to MAX_PER_TF per timeframe.

    `timeframes` defaults to the two this detector discovers on. `_entry_tfs` adds
    'monthly' for the handful of stocks that already carry a monthly setup.
    """
    found = []
    for tf in timeframes:
        bars = bars_by_tf.get(tf)
        if not bars or len(bars['t']) < 40:
            continue
        bars['tf'] = tf
        n = pw._completed_count(bars['t'], tf, now_et)
        pool = []
        detect_lines(bars, tf, n, pool)
        best = {}
        for x in pool:
            key = (x['pattern'], x['direction'])
            if key not in best or x['score'] > best[key]['score']:
                best[key] = x
        picked = list(best.values())
        h = detect_hammer(bars, tf, n)
        if h:
            picked.append(h)
        found += rank_setups(picked)[:MAX_PER_TF]
    return rank_setups(found)


def split_display(found):
    """(shown main, shown second, stored rest): best weekly first, best daily second."""
    weekly = [s for s in found if s['timeframe'] == 'weekly']
    daily = [s for s in found if s['timeframe'] == 'daily']
    first, second = (weekly[:1] or daily[:1]), (daily[:1] if weekly else daily[1:2])
    main = first[0] if first else None
    alt = second[0] if second and second[0] is not main else None
    rest = [s for s in found if s is not main and s is not alt]
    return main, alt, rest


def _aim(s):
    """The price a setup points to in its direction (target, or the goal for either-direction ones)."""
    return s.get('target')


def agreement(s, others):
    """How many setups (itself included) in the same direction, on any timeframe, share its target."""
    a = _aim(s)
    if a is None or s.get('direction') not in ('up', 'down'):
        return 1
    return sum(1 for o in others if o.get('direction') == s['direction']
               and _aim(o) is not None and abs(_aim(o) - a) <= AGREE * a)


def rank_setups(found):
    """Most valid first: active (confirmed / signal) before pending, then most agreement on the
    target, further along, weekly before daily, clearer pattern. Pending setups stay stored and
    show once nothing on that timeframe is active."""
    stage = {'confirmed': 2, 'signal': 1, 'forming': 0}
    def key(s):
        sc = s.get('score') or (0, 0)
        st = stage.get(s['stage'], 0)
        return (st > 0, agreement(s, found), st, s['timeframe'] == 'weekly', sc[0] if isinstance(sc, tuple) else sc)
    return sorted(found, key=key, reverse=True)


def _note(s):
    tf, p = s['timeframe'], s['pattern'].lower()
    if s['stage'] == 'confirmed':
        side = 'above' if s['direction'] == 'up' else 'below'
        return f"Auto-detected {p} on the {tf} chart. The break was confirmed with a {tf} close {side} ${s['confirm']:,.2f} on {pw._short_date(s['stageDate'])}."
    if s['stage'] == 'signal':
        return f"Auto-detected {p} on the {tf} chart. A {tf} close beyond the line on {pw._short_date(s['stageDate'])} gave a signal; it needs a close beyond ${s['confirm']:,.2f} to confirm."
    if s['direction'] == 'both':
        return f"Auto-detected {p} on the {tf} chart. No break yet: a {tf} close above ${s['breakUp']:,.2f} or below ${s['breakDown']:,.2f} would start a signal."
    if is_candle(s['pattern']):
        # Bearish candles (Hanging Man, Topping Tail, Evening Star, ...) confirm on a close BELOW.
        side = 'above' if s['direction'] == 'up' else 'below'
        return f"Auto-detected {p} on the {tf} chart. A {tf} close {side} ${s['confirm']:,.2f} would confirm it."
    return f"Auto-detected {p} on the {tf} chart. No break yet."


FIELD_ORDER = ['pattern', 'timeframe', 'flag', 'direction', 'stage', 'stageDate', 'signal', 'confirm',
               'invalidation', 'target', 'breakUp', 'breakDown', 'goalUp', 'goalDown', 'lines', 'note']


def _ts_setup(s, indent):
    out = []
    for k in FIELD_ORDER:
        if k not in s:
            continue
        v = s[k]
        if k == 'lines':
            out.append(f"{indent}lines: {pl._lines_ts(v, indent)},")
        else:
            out.append(f"{indent}{k}: {json.dumps(v)},")
    return out


def _more_ts(setups, auto=False):
    """`more: [...]` lines for extra setups (marked auto individually when added to a posted stock)."""
    out = ["    more: ["]
    for s in setups:
        s = dict(s)
        s.setdefault('note', _note(s))
        out.append("      {")
        if auto:
            out.append("        auto: true,")
        out += _ts_setup(s, '        ')
        out.append("      },")
    out.append("    ],")
    return out


def _alt_ts(s, auto=False):
    s = dict(s)
    s.setdefault('note', _note(s))
    return ["    alt: {"] + (["      auto: true,"] if auto else []) + _ts_setup(s, '      ') + ["    },"]


def _ts_entry(ticker, name, price, price_date, setups, keep=((), ())):
    shown, second, rest = split_display(setups) if setups else (None, None, [])
    setups = [x for x in (shown,) if x] + ([second] if second else []) + rest
    main = dict(setups[0]) if setups else {'pattern': 'No clear pattern', 'timeframe': 'daily',
                                            'direction': 'both', 'stage': 'forming',
                                            'note': 'Auto-scan found no clear channel, wedge or reversal candle yet.'}
    if setups:
        main.setdefault('note', _note(main))
    lines = ["  {", f"    ticker: {json.dumps(ticker)},", f"    name: {json.dumps(name)},", "    auto: true,"]
    body = _ts_setup(main, '    ')
    # price / priceDate go after stageDate, like the posted setups
    at = next((i for i, x in enumerate(body) if x.strip().startswith(('signal', 'confirm', 'invalidation', 'target', 'breakUp', 'lines', 'note'))), len(body))
    body[at:at] = [f"    price: {pw._fmt_price(price)},", f"    priceDate: {json.dumps(price_date)},"] + list(keep[0])
    lines += body
    # Every setup here is detector output, so every one carries the flag -- not only the
    # entry. With the flag on the entry alone, any later pass that moved a setup into the
    # main slot read the setup's own (missing) flag and wrote the stock back as posted by
    # hand: 158 rows between Oct 20 and Nov 26. The panel's per-setup red dot reads the
    # setup's own flag too, so it now shows on these.
    if second:
        lines += _alt_ts(second, auto=True)
    if rest:
        lines += _more_ts(rest, auto=True)
    lines += list(keep[1])                         # history / keyLevel survive a re-detection
    lines.append("  },")
    return "\n".join(lines) + "\n"


def stock_universe():
    """Our valued stocks: {ticker: name} from stocks/*.ts."""
    out = {}
    for path in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'stocks', '*.ts'))):
        src = open(path).read()
        m, n = re.search(r"ticker:\s*'([^']+)'", src), re.search(r"name:\s*'([^']+)'", src)
        if m and n:
            out[m.group(1)] = n.group(1)
    return out


def get_bars(ticker, tf, refresh):
    path = os.path.join(pw.BARS_DIR, f"{ticker}_{tf}.json")
    if refresh or not os.path.exists(path):
        bars = pw.fetch_chart_bars(ticker, tf, HEADERS)
        data = {"t": [b[0] for b in bars], "o": [_r(b[1]) for b in bars], "h": [_r(b[2]) for b in bars],
                "l": [_r(b[3]) for b in bars], "c": [_r(b[4]) for b in bars]}
        os.makedirs(pw.BARS_DIR, exist_ok=True)
        with open(path, 'w') as fh:
            json.dump(data, fh, separators=(',', ':'))
    with open(path) as fh:
        return json.load(fh)


def compare(now_et):
    """How often the detector agrees with the setups posted from the source tool."""
    text = open(pw.WATCHLIST_FILE).read()
    same_pattern = same_dir = total = in_pool = 0
    for e in pw.parse_watchlist(text):
        main = {k: v[2] for k, v in e['fields'].items()}
        if main.get('auto'):
            continue
        posted = [dict(s, pattern=s.get('pattern') or main.get('pattern'), timeframe=s.get('timeframe') or main.get('timeframe'))
                  for _, s, _ in pw._setups(e) if not s.get('auto')]
        found = detect(main['ticker'], {tf: pl.load_bars(main['ticker'], tf) for tf in TIMEFRAMES}, now_et)
        for p in posted:
            if p['timeframe'] not in TIMEFRAMES:
                continue
            total += 1
            f = next((x for x in found if x['timeframe'] == p['timeframe']), None)
            ok_p = f and f['pattern'] == p['pattern']
            ok_d = f and f['direction'] == p['direction'] and f['stage'] == (p.get('prevStage') if p['stage'] == 'update' else p['stage'])
            same_pattern += bool(ok_p)
            same_dir += bool(ok_p and ok_d)
            # Is the posted setup among every valid setup the rules produce (not just the top pick)?
            pool = []
            b = pl.load_bars(main['ticker'], p['timeframe'])
            if b:
                b['tf'] = p['timeframe']
                detect_lines(b, p['timeframe'], pw._completed_count(b['t'], p['timeframe'], now_et), pool)
            ps = p.get('prevStage') if p['stage'] == 'update' else p['stage']
            lvl = p.get('signal') or p.get('breakUp')
            inpool = any(x['pattern'] == p['pattern'] and x['direction'] == p['direction'] and x['stage'] == ps
                         and (lvl is None or abs((x.get('signal') or x.get('breakUp') or 0) - lvl) <= 0.03 * lvl) for x in pool)
            in_pool += inpool
            mark = 'OK  ' if ok_p and ok_d else ('POOL' if inpool else ('PAT ' if ok_p else 'DIFF'))
            got = f"{f['pattern']} {f['direction']} {f['stage']}" if f else 'nothing'
            print(f"{mark} {main['ticker']:<5} {p['timeframe']:<6} posted: {p['pattern']} {p['direction']} {p['stage']:<9} | detected: {got}")
    ref_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pattern_reference.json')
    if os.path.exists(ref_path):
        print("\nScreenshot references (pattern_reference.json):")
        for p in json.load(open(ref_path))['setups']:
            b = pl.load_bars(p['ticker'], p['timeframe'])
            if b is None:
                # Newly posted symbol: its candles arrive with the next price run.
                try:
                    b = get_bars(p['ticker'], p['timeframe'], False)
                except Exception as exc:
                    print(f"SKIP {p['ticker']:<5} {p['timeframe']:<6} {p['pattern']} — no candles yet ({exc.__class__.__name__})")
                    continue
            b['tf'] = p['timeframe']
            n = pw._completed_count(b['t'], p['timeframe'], now_et)
            pool = []
            detect_lines(b, p['timeframe'], n, pool)
            h = detect_hammer(b, p['timeframe'], n)
            if h:
                pool.append(h)
            lvl = None if is_candle(p['pattern']) else (p.get('signal') or p.get('breakUp') or p.get('confirm'))
            hits = [x for x in pool if x['pattern'] == p['pattern'] and x['direction'] == p['direction'] and x['stage'] == p['stage']
                    and (lvl is None or abs((x.get('signal') or x.get('breakUp') or 0) - lvl) <= 0.03 * lvl)]
            total += 1
            in_pool += bool(hits)
            if hits and p.get('target') is not None:
                best = min(hits, key=lambda x: abs(x.get('target', 0) - p['target']))
                detail = f"ours: signal {best.get('signal')} inv {best.get('invalidation')} target {best.get('target')} | theirs: {p.get('signal')} / {p.get('invalidation')} / {p['target']}"
            elif hits and p.get('goalUp') is not None:
                best = min(hits, key=lambda x: abs(x.get('goalUp', 0) - p['goalUp']))
                detail = f"ours: {best.get('breakUp')} / {best.get('breakDown')} / {best.get('goalUp')} / {best.get('goalDown')} | theirs: {p['breakUp']} / {p['breakDown']} / {p['goalUp']} / {p['goalDown']}"
            else:
                detail = ''
            print(f"{'POOL' if hits else 'MISS'} {p['ticker']:<5} {p['timeframe']:<6} {p['pattern']} {p['direction']} {p['stage']}  {detail}")
    print(f"\nTop pick same pattern: {same_pattern}/{total}; same pattern + direction + stage: {same_dir}/{total}")
    print(f"Posted setup found among all valid detections (pattern, direction, stage, signal within 3%): {in_pool}/{total}")


def fetch_name(ticker):
    """Company name from Yahoo's chart metadata (for watchlist-only symbols)."""
    import urllib.request
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{ticker}?range=5d&interval=1d"
    try:
        meta = json.loads(urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=10).read())["chart"]["result"][0]["meta"]
        return meta.get("longName") or meta.get("shortName") or ticker
    except Exception:
        return ticker


# Entry-level fields that survive a re-detection: they are not the detector's to write.
# `rsi` / `trend` come from the price run, `history` holds finished calls (a target we posted
# and hit) and `keyLevel` is hand-written prose. Rewriting an entry used to drop all four.
KEEP_HEAD = ('rsi', 'trend', 'checkedOn')   # scalars, kept beside price
KEEP_TAIL = ('keyLevel', 'history')  # blocks, kept at the end


def _carry(text, e):
    """Source lines for the kept fields of an entry, as (beside price, at the end)."""
    def lines(keys):
        out = []
        for k in keys:
            if k in e['fields']:
                v0, v1, _ = e['fields'][k]
                out.append(f"    {k}: " + text[v0:v1] + ",")
        return out
    return lines(KEEP_HEAD), lines(KEEP_TAIL)


def scan_targets(text, redo_auto=False):
    """{ticker: (name, entry span or None, lines to keep)}: our stocks without a setup, plus
    placeholder entries (and, with redo_auto, every unreviewed auto entry)."""
    todo = {}
    have = set()
    for e in pw.parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        have.add(m['ticker'])
        if m.get('pattern') == pw.NO_PATTERN or (redo_auto and m.get('auto')):
            todo[m['ticker']] = (m.get('name', m['ticker']), e['span'], _carry(text, e))
    for t, n in stock_universe().items():
        if t not in have:
            todo[t] = (n, None, ([], []))
    return todo


def _strip_stored(text):
    """Remove `more` lists from posted (non-auto) entries."""
    cuts = []
    for e in pw.parse_watchlist(text):
        f = e['fields']
        if f.get('auto', (0, 0, None))[2] or 'more' not in f:
            continue
        v0, v1, _ = f['more']
        a = text.rfind('\n', 0, text.rfind('more', 0, v0))
        b = v1 + (1 if text[v1:v1 + 1] == ',' else 0)
        cuts.append((a, b))
    for a, b in sorted(cuts, reverse=True):
        text = text[:a] + text[b:]
    return text


def _extras_edit(text, e, setups):
    """Auto-detected setups for a posted entry, stored (hidden) in `more`. Returns (position, text) or None."""
    have = {((s.get('timeframe') or e['fields'].get('timeframe', (0, 0, 'daily'))[2]),
             s.get('pattern') or e['fields']['pattern'][2], s.get('direction')) for _, s, _ in pw._setups(e)}
    new = [x for x in setups if (x['timeframe'], x['pattern'], x['direction']) not in have]
    per_tf = {}
    for tf, _, _ in have:
        per_tf[tf] = per_tf.get(tf, 0) + 1
    kept = []
    for x in new:                                  # up to MAX_PER_TF stored per timeframe
        if per_tf.get(x['timeframe'], 0) < MAX_PER_TF:
            per_tf[x['timeframe']] = per_tf.get(x['timeframe'], 0) + 1
            kept.append(x)
    if not kept:
        return None
    rows = []
    # Posted setups are never replaced or joined on screen: detected ones are only stored
    # (they feed the "agree" badge).
    if kept:
        if 'more' in e['fields'] and not rows:
            close = e['fields']['more'][1] - 1        # append to the existing list
            line_start = text.rfind('\n', 0, close) + 1
            return line_start, '\n'.join(_more_ts(kept, auto=True)[1:-1]) + '\n'
        rows += _more_ts(kept, auto=True)
    if not rows:
        return None
    last = max(v[1] for k, v in e['fields'].items())
    if text[last:last + 1] == ',':
        return last + 1, '\n' + '\n'.join(rows)
    return last, ',\n' + '\n'.join(rows)[:-1]


def run(apply=False, refresh=False, bulk=False, extra=None, verbose=True, redo_auto=False, extras=False):
    """Detect setups for stocks that have none (or only a placeholder).

    bulk: post one summary News item instead of one per stock (first big scan).
    extra: {ticker: name} of watchlist-only symbols to (re)add, e.g. after a closed setup.
    """
    now_et = pw._now_et()
    text = open(pw.WATCHLIST_FILE).read()
    if redo_auto and extras:
        text = _strip_stored(text)             # posted stocks: re-detect their stored setups too
    todo = scan_targets(text, redo_auto)
    for t, n in (extra or {}).items():
        todo.setdefault(t, (n, None, ([], [])))
    if verbose:
        print(f"Scanning {len(todo)} stocks without a setup...\n")
    # A redrawn entry takes its price from the daily candles, so a stale daily file would
    # roll the row back to the day the fetch last worked (SNDK's stopped on Nov 19, eight
    # days behind the ledger) and draw on a chart that no longer exists. Leave those rows
    # as they are; `stale_bars` already lists them.
    dated = {({k: v[2] for k, v in e['fields'].items()}).get('ticker'):
             e['fields'].get('priceDate', (0, 0, None))[2] for e in pw.parse_watchlist(text)}
    cuts, block, summary = [], '', []
    for ticker, (name, span, keep) in sorted(todo.items()):
        try:
            bars = {tf: get_bars(ticker, tf, refresh) for tf in TIMEFRAMES}
        except Exception as e:
            if verbose:
                print(f"  {ticker}: candles failed ({e})")
            continue
        if span is not None and not all(bars_current(bars[tf], tf, dated.get(ticker))
                                        for tf in TIMEFRAMES):
            if verbose:
                print(f"  {ticker}: candles behind the ledger, left as is")
            continue
        if name == ticker:
            name = fetch_name(ticker)
        found = detect(ticker, bars, now_et)
        d = bars['daily']
        if span is not None and not found:
            continue                              # still nothing: leave the placeholder
        entry = _ts_entry(ticker, name, d['c'][-1], d['t'][-1], found, keep)
        if span is not None:
            cuts.append((span[0], span[1] + 1, entry.strip().rstrip(',')))
        else:
            block += entry
        desc = '; '.join(f"{s['timeframe']} {s['pattern']} {s['direction']} {s['stage']}" for s in found) or 'no clear pattern'
        summary.append((ticker, desc))
        if verbose:
            print(f"  {ticker:<5} {desc}")
    if extras:
        # Posted stocks keep their setups; detected ones that aren't there yet are added
        # as extra setups, each marked auto (red dot) until checked.
        for e in pw.parse_watchlist(text):
            m = {k: v[2] for k, v in e['fields'].items()}
            if m.get('auto') or m['ticker'] in todo:
                continue
            try:
                bars = {tf: get_bars(m['ticker'], tf, refresh) for tf in TIMEFRAMES}
            except Exception:
                continue
            ed = _extras_edit(text, e, detect(m['ticker'], bars, now_et))
            if ed:
                cuts.append((ed[0], ed[0], ed[1]))
                summary.append((m['ticker'], 'extra setups added'))
                if verbose:
                    print(f"  {m['ticker']:<5} + extra setups")
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    new_text = pw.annotate_agreement(new_text)
    if block:
        end = new_text.rindex('\n];')
        head = new_text[:end].rstrip()
        new_text = head + (',' if head.endswith('}') else '') + '\n' + block.rstrip(',\n') + '\n' + new_text[end + 1:]
    if not apply or new_text == text:
        return summary
    today = now_et.date().isoformat()
    if bulk:
        with open(pw.WATCHLIST_FILE, 'w') as fh:
            fh.write(new_text)
        with open(pw.SNAPSHOT_FILE, 'w') as fh:
            json.dump(pw.status_map(new_text), fh, indent=1, sort_keys=True)
            fh.write('\n')
        n_setups = len(pw.status_map(new_text)) - len(pw.status_map(text))
        pw._prepend_news([{
            'id': f"{today}-auto-scan-{len(summary)}", 'date': pw._display_date(today), 'tickers': [],
            'title': f"Auto-detected setups updated for {len(summary)} stocks",
            'text': f"Every valid pattern per stock is now listed (weekly and daily); {max(n_setups, 0)} setups added. "
                    "Auto-detected ones carry a red dot until checked by hand.",
        }], pw.NEWS_FILE)
    else:
        pw.sync_news(text, new_text, {}, today, apply=True)
        with open(pw.WATCHLIST_FILE, 'w') as fh:
            fh.write(new_text)
    return summary


# ---------------------------------------------------------------------------
# Stored setups on hand-posted stocks
# ---------------------------------------------------------------------------

ARCHIVE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'archive')
ARCHIVE_KEEP = 8                             # weekly runs, so about two months of copies


DISCOVER_MOVE = 0.08      # a close this far from the last one is "something happened here"
DISCOVER_TOP = 8          # the whole list, per run -- the point is a list you read, not a queue


def discover(text, movers, churned, now_et, top=DISCOVER_TOP):
    """New readings on stocks where something happened today. REPORTS, never writes.

    The detector only ever fills an empty row or redraws its own work (scan_targets), so a
    stock carrying a hand-posted setup is never looked at again -- 159 of 173 entries. DASH's
    bearish channel, MSFT's daily channel and VST's rising wedge all formed on candles we
    already had and none of them could have been found here; they came from the source tool.

    The obvious fix is to scan those stocks daily and store what turns up as `auto`. Measured
    first: on 2026-11-04 the trigger below caught 48 stocks and the detector drew 178 patterns
    their rows did not carry, 121 of them already confirmed or signalled. That is not a
    discovery pass, it is the red dot losing its meaning in two days -- CLAUDE.md already
    records the same thing being tried and backed out, because a dot that fires on almost
    every row stops discriminating. Several were also the same break drawn twice (CLS
    confirming an ascending AND a descending channel at $231.48) or the too-tall shape
    (NFLX weekly to $20.45 from $64.10).

    So it reports, like every other judgement call here -- stranded, failing, thin, too-tall
    all report and never edit -- and it is filtered hard enough to stay readable:

      * only `confirmed` or `signal`: a forming pattern is a drawing, not news;
      * dropped when the row already makes that call (same direction, target within DUPE),
        which is the test `_same_call` applies -- a second way of saying it is corroboration
        the agreement badge already counts;
      * deduped against each other on the same rule, so one chart cannot send three;
      * one per stock, and `top` for the whole run.
    """
    out = []
    trig = set(movers) | set(churned)
    for e in pw.parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk = m['ticker']
        if tk not in trig or m.get('pattern') == pw.NO_PATTERN or m.get('auto'):
            continue                                    # placeholders and auto rows are scanned already
        have, calls = set(), []
        for lb, s, pos in pw._setups(e):
            tf = s.get('timeframe') or m.get('timeframe')
            have.add((s.get('pattern') or m.get('pattern'), tf, s.get('direction')))
            if s.get('target') and s.get('direction') in ('up', 'down') and s.get('stage') not in ('failed', 'target'):
                calls.append((s['direction'], s['target']))
        # The candle files, not get_bars: write_chart_bars has already refreshed them earlier
        # in the same run, which avoids a Yahoo fetch per stock on a pass that exists only to
        # print a list. It does NOT make them current -- that refresh fails per symbol and per
        # timeframe, so `bars_current` is what decides whether a chart may be drawn on.
        bars = {}
        for tf in TIMEFRAMES:
            path = os.path.join('public', 'bars', f'{tk}_{tf}.json')
            if not os.path.exists(path):
                continue
            try:
                with open(path) as fh:
                    b = json.load(fh)
            except Exception:
                continue
            if b.get('t') and bars_current(b, tf, m.get('priceDate')):
                bars[tf] = b
        if not bars:
            continue
        try:
            found = detect(tk, bars, now_et)
        except Exception:
            continue
        kept = []
        for s in rank_setups(found):
            if s['stage'] not in ('confirmed', 'signal'):
                continue
            if (s['pattern'], s['timeframe'], s['direction']) in have:
                continue
            tgt = s.get('target')
            if not tgt:
                continue
            if any(d == s['direction'] and abs(c - tgt) <= pw.DUPE * abs(c) for d, c in calls):
                continue                                 # the row already says this
            if any(k['direction'] == s['direction'] and abs(k['target'] - tgt) <= pw.DUPE * abs(k['target'])
                   for k in kept):
                continue                                 # one chart, one claim
            kept.append(s)
        if kept:
            out.append((tk, m.get('price'), kept[0]))     # one per stock
    # `score` is a tuple on a line setup and a bare number on a candle one, so sort on its
    # first element the way rank_setups does rather than on the raw value.
    def _rank(row):
        sc = row[2].get('score') or (0, 0)
        return (row[2]['stage'] != 'confirmed', -(sc[0] if isinstance(sc, tuple) else sc))
    out.sort(key=_rank)
    return out[:top]


def refresh_stale(apply=False, trigger=None, verbose=True, now_et=None):
    """Drop `update` setups on triggered stocks and take the detector's current reading.

    `update` is the ledger's own word for "post a new setup", and 106 of them had piled up
    because nobody ever did. RULEBOOK.md already allows the detector to replace a stale
    hand-posted setup rather than wait on a human -- that wait is what stranded them.

    Only `update` is dropped. A confirmed break that is working, a signal that is live, a
    forming drawing that has not been overtaken: none of those are stale and none are
    touched. The trigger is the same one `discover` uses, so this only runs where price
    actually moved or a setup actually came apart.

    What comes back is a REPLACEMENT, not a refresh: on NFLX three stale setups collapse to
    one rising wedge pointing DOWN where the old ones pointed up, and GEV's descending
    channel flips down to up. That is the point -- the old reading is stale precisely
    because price left it -- but it means the new ones are machine drawings and are written
    `auto: true`, red-dotted until someone reads them.

    The entry's own setups are archived verbatim first (archive_hand_setups), so the prose
    on a dropped setup is recoverable.
    """
    now_et = now_et or pw._now_et()
    with open(pw.WATCHLIST_FILE) as fh:
        text = fh.read()
    trigger = set(trigger or ())
    dropped, added, cuts, unchecked = [], [], [], []
    for e in pw.parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        tk = m['ticker']
        if tk not in trigger or m.get('auto') or m.get('pattern') == pw.NO_PATTERN:
            continue
        setups = pw._setups(e)
        if not any(s.get('stage') == 'update' for _, s, _ in setups):
            continue
        tfs = _entry_tfs(tk, setups, m)
        bars = {}
        for tf in tfs:
            path = os.path.join('public', 'bars', f'{tk}_{tf}.json')
            if os.path.exists(path):
                try:
                    with open(path) as fh:
                        b = json.load(fh)
                except Exception:
                    continue
                if b.get('t') and bars_current(b, tf, m.get('priceDate')):
                    bars[tf] = b
        tfs = tuple(tf for tf in tfs if tf in bars)
        if not bars:
            continue
        try:
            found = rank_setups(detect(tk, bars, now_et, timeframes=tfs))
        except Exception:
            continue
        keep_main = keep_alt = None
        keep_stored, stale = [], []
        for lb, s, pos in setups:
            if s.get('stage') == 'update':
                stale.append((tk, lb, s.get('pattern') or m.get('pattern'),
                              s.get('timeframe') or m.get('timeframe'), s.get('direction')))
                continue
            if lb == 'main':
                keep_main = e['fields']
            elif lb.endswith('alt') and e['alt'] is not None and keep_alt is None:
                keep_alt = e['alt']
            else:
                keep_stored.append(pos)
        have = {(s.get('pattern') or m.get('pattern'), s.get('timeframe') or m.get('timeframe'),
                 s.get('direction')) for lb, s, _ in setups if s.get('stage') != 'update'}
        fresh = []
        for s in found:
            if (s['pattern'], s['timeframe'], s['direction']) in have:
                continue
            if any(f['timeframe'] == s['timeframe'] for f in fresh):
                continue                                  # one per timeframe
            fresh.append(s)
        live = [p for p in keep_stored if not p.get('dormant', (0, 0, None))[2]]
        a, b = e['span']
        if keep_main is None and keep_alt is None and not live:
            # Every live reading on the row is stale. The promotion below needs a survivor
            # to put in the main slot, so these rows used to be skipped however many fresh
            # readings the detector had: VAL, VEEV, IBM, CRWD, MLM, FTNT and NFLX sat on
            # `update` from late October with 4-10 current readings each. What is left is
            # entirely the detector's, so the row is rebuilt as a machine-drawn entry --
            # the same thing `--redo-auto` writes -- keeping the stock's key level, and
            # dropping its green dot, which vouched for setups that are no longer there.
            if not found or keep_stored:                  # nothing to draw / shelved setups it would delete
                continue
            head, tail = _carry(text, e)
            head = [ln for ln in head if not ln.strip().startswith('checkedOn')]
            body = _ts_entry(tk, m.get('name', tk), m.get('price'), m.get('priceDate'),
                             found, (head, tail)).strip().rstrip(',')
            dropped += stale
            added += [(tk, s['pattern'], s['timeframe'], s['direction'], s['stage']) for s in found]
            if m.get('checkedOn'):
                unchecked.append(tk)
            cuts.append((a, b + 1, body))
            continue
        if not fresh and keep_main is None:
            continue                                      # nothing to put there yet
        if keep_main is None:                             # the main was stale: promote a survivor
            keep_main = keep_alt or (live[0] if live else None)
            if keep_main is e['alt']:
                keep_alt = None
            else:
                keep_stored.remove(keep_main)
        dropped += stale                                  # only once a cut is actually made
        body = pw.rebuild_entry(text, e, keep_main, keep_alt, keep_stored, False, False, ())
        extra = _more_ts(fresh, auto=True) if fresh else []
        if extra:
            # Anchor on `more:` itself and walk its brackets. The first version took the last
            # '\n    ]' in the body, which on an entry with no `more` is the close of its
            # entry-level `lines` array -- three stocks got setup objects spliced inside
            # `lines`, and tsc caught it as `auto` not existing on PatternLine.
            at = body.find('\n    more: [')
            if at == -1:                                  # no `more` yet: open one before the final brace
                last = body.rfind('\n  }')
                sep = '' if body[:last].rstrip().endswith(',') else ','
                body = (body[:last] + sep + '\n    more: [\n' + '\n'.join(extra[1:-1])
                        + '\n    ],' + body[last:])
            else:
                depth, i = 0, body.index('[', at)
                while i < len(body):
                    if body[i] == '[':
                        depth += 1
                    elif body[i] == ']':
                        depth -= 1
                        if depth == 0:
                            break
                    i += 1
                line_start = body.rfind('\n', 0, i)
                # The item before the closing bracket already ends in a comma, so adding one
                # here produced `},,` on 23 entries and tsc lost sync a thousand lines later.
                sep = '' if body[:line_start].rstrip().endswith(',') else ','
                body = body[:line_start] + sep + '\n' + '\n'.join(extra[1:-1]) + body[line_start:]
            added += [(tk, s['pattern'], s['timeframe'], s['direction'], s['stage']) for s in fresh]
            # A green dot says somebody read this stock's setups against the charts. Replacing
            # one of them with a machine drawing is RULEBOOK.md's own expiry condition -- the
            # dot would otherwise vouch for a reading made after the person stopped looking --
            # and it is the one expiry a script can cause, so it is the one that is wired.
            drop = re.search(r'\n[ \t]*checkedOn: *"[^"]*",?', body)
            if drop:
                body = body[:drop.start()] + body[drop.end():]
                unchecked.append(tk)
        cuts.append((a, b + 1, body))
    if verbose:
        print(f"\n♻ Stale readings replaced ({'' if apply else 'would be '}dropped {len(dropped)}, "
              f"drawn {len(added)}) on {len(set(d[0] for d in dropped))} stocks:")
        for tk, lb, pat, tf, d in dropped:
            print(f"  - {tk:<6}{pat[:20]:<21}{tf:<8}{str(d):<5} (was `update`)")
        for tk, pat, tf, d, st in added:
            print(f"  + {tk:<6}{pat[:20]:<21}{tf:<8}{str(d):<5}{st}  (auto, red dot)")
        if unchecked:
            print(f"  green dot cleared (a setup was replaced): {', '.join(sorted(set(unchecked)))}")
    if apply and cuts:
        archive_hand_setups(text, verbose=False)
        for a, b, body in sorted(cuts, key=lambda c: -c[0]):
            text = text[:a] + body + text[b:]
        with open(pw.WATCHLIST_FILE, 'w') as fh:
            fh.write(text)
    return dropped, added


def _trim_archive(keep=None):
    """Drop all but the newest ARCHIVE_KEEP copies: the Friday job writes one a week.

    Runs *after* the new copy is written, not before: trimming first leaves ARCHIVE_KEEP
    older files plus the one about to be created, which is one more than it says.
    """
    old = sorted(glob.glob(os.path.join(ARCHIVE_DIR, 'handSetups-*.json')))[:-(keep or ARCHIVE_KEEP)]
    for f in old:
        os.remove(f)
    return old


def _item_text(text, span):
    """Source text of one `more` item, braces included."""
    return text[span[0]:span[1] + 1]


def _entry_parts(text, e):
    """Every setup on an entry as (label, is_auto, source text, span)."""
    out = []
    f = e['fields']
    if 'alt' in f:
        a0, a1, _ = f['alt']
        out.append(('alt', bool((e['alt'] or {}).get('auto', (0, 0, None))[2]), text[a0:a1], (a0, a1 - 1)))
    for i, item in enumerate(e['more']):
        sp = item['_span']
        out.append((f'more[{i}]', bool(item.get('auto', (0, 0, None))[2]), _item_text(text, sp), (sp[0], sp[1])))
    return out


def archive_hand_setups(text, path=None, verbose=True):
    """Write every setup on a hand-posted stock to a dated JSON file, verbatim.

    A re-scan rewrites stored setups, and the only thing standing between a hand-written
    one and the detector is its missing `auto` flag. This is the copy to splice back from
    if that judgement turns out wrong: source text, not parsed values, so it goes back in
    exactly as it was.

    A second run on the same day gets its own `-2`, `-3`, ... file rather than overwriting
    the first. The name is only a date, so without that the copy taken *before* the day's
    rewrite is replaced by one taken after it -- destroying the only thing worth keeping
    at the exact moment it is needed.
    """
    today = date.today().isoformat()
    if path is None:
        path = os.path.join(ARCHIVE_DIR, f'handSetups-{today}.json')
        n = 2
        while os.path.exists(path):
            path = os.path.join(ARCHIVE_DIR, f'handSetups-{today}-{n}.json')
            n += 1
    out = {}
    for e in pw.parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        if m.get('auto'):
            continue                                   # the whole entry is machine-drawn
        # The main setup's own fields, verbatim. This was always None, so the setup most
        # likely to be replaced -- `refresh_stale` replaces a stale main, and on Nov 28 it
        # replaced FTNT's, CRWD's, IBM's and VEEV's -- was the one the archive never held.
        skip = set(pw.HEADER_KEYS) | {'alt', 'more', 'keyLevel', 'history', 'agree'}
        rec = {'name': m.get('name'), 'setups': [],
               'main': '\n'.join(f"{k}: {text[v[0]:v[1]]}," for k, v in
                                 sorted(e['fields'].items(), key=lambda kv: kv[1][0])
                                 if k not in skip) or None}
        for k in ('keyLevel', 'history'):
            if k in e['fields']:
                v0, v1, _ = e['fields'][k]
                rec[k] = text[v0:v1]
        for label, auto, src, _ in _entry_parts(text, e):
            rec['setups'].append({'label': label, 'auto': auto, 'text': src})
        out[m['ticker']] = rec
    os.makedirs(os.path.dirname(path), exist_ok=True)
    hand = sum(1 for r in out.values() for s in r['setups'] if not s['auto'])
    auto = sum(1 for r in out.values() for s in r['setups'] if s['auto'])
    with open(path, 'w') as fh:
        json.dump({'generated': today,
                   'note': 'Verbatim source of every stored setup on a hand-posted stock, '
                           'taken before a re-scan. `auto: false` entries are the hand-written ones.',
                   'stocks': out}, fh, indent=1, sort_keys=True)
        fh.write('\n')
    _trim_archive()
    if verbose:
        print(f"Archived {hand} hand-written and {auto} auto setups across {len(out)} stocks -> {path}")
    return path


def redo_stored(apply=False, refresh=False, verbose=True):
    """Re-detect the stored (hidden) setups on hand-posted stocks, in place.

    Only setups carrying `auto: true` are rewritten, and only where the fresh scan still
    finds the same pattern on the same timeframe in the same direction — the levels are
    replaced, the setup is not. Anything without the flag is left exactly as written:
    `--extras` deletes the whole `more` list and rebuilds it, which takes the hand-written
    setups with it.
    """
    now_et = pw._now_et()
    text = open(pw.WATCHLIST_FILE).read()
    cuts, n_hit, n_miss, n_hand = [], 0, 0, 0
    for e in pw.parse_watchlist(text):
        m = {k: v[2] for k, v in e['fields'].items()}
        if m.get('auto'):
            continue
        parts = _entry_parts(text, e)
        if not any(auto for _, auto, _, _ in parts):
            n_hand += len(parts)
            continue
        tfs = _entry_tfs(m['ticker'], pw._setups(e), m)
        try:
            bars = {tf: get_bars(m['ticker'], tf, refresh) for tf in tfs}
        except Exception as ex:
            if verbose:
                print(f"  {m['ticker']}: candles failed ({ex})")
            continue
        fresh = {(x['timeframe'], x['pattern'], x['direction']): x
                 for x in detect(m['ticker'], bars, now_et, timeframes=tfs)}
        for label, auto, src, span in parts:
            if not auto:
                n_hand += 1
                continue
            old = _parse_item(src)
            key = (old.get('timeframe'), old.get('pattern'), old.get('direction'))
            new = fresh.get(key)
            if not new:
                n_miss += 1
                if verbose:
                    print(f"  {m['ticker']:<5} {label:<9} {' '.join(str(x) for x in key)}: gone from the fresh scan, left as is")
                continue
            indent = '      ' if label == 'alt' else '        '
            body = ([f"{indent}auto: true,"] + _ts_setup(dict(new, note=new.get('note') or _note(new)), indent))
            repl = '{\n' + '\n'.join(body) + '\n' + indent[:-2] + '}'
            if repl != src:
                cuts.append((span[0], span[1] + 1, repl))
                n_hit += 1
    if verbose:
        print(f"\n{n_hit} stored setups re-detected, {n_miss} no longer found (left alone), "
              f"{n_hand} hand-written (untouched).")
    new_text = text
    for a, b, repl in sorted(cuts, reverse=True):
        new_text = new_text[:a] + repl + new_text[b:]
    new_text = pw.annotate_agreement(new_text)
    if not apply or new_text == text:
        return n_hit
    # Only now, with something actually about to be rewritten. Archiving on a dry run both
    # writes a file the run promised not to and trims the older copies away.
    archive_hand_setups(text, verbose=verbose)
    pw.sync_news(text, new_text, {}, now_et.date().isoformat(), apply=True)
    with open(pw.WATCHLIST_FILE, 'w') as fh:
        fh.write(new_text)
    return n_hit


def _parse_item(src):
    """The scalar fields of one stored setup, from its source text."""
    masked = pw._mask_strings(src)
    depth = pw._depths(masked)
    f = pw._fields(src, masked, depth, 1, len(src) - 1, 1)
    return {k: v[2] for k, v in f.items()}


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    ap.add_argument('--apply', action='store_true', help='add the detected setups to the watchlist')
    ap.add_argument('--bulk', action='store_true', help='one summary News post instead of one per stock')
    ap.add_argument('--compare', action='store_true', help='compare against the posted setups (no changes)')
    ap.add_argument('--refresh', action='store_true', help='re-download candles even if cached')
    ap.add_argument('--add', nargs='*', default=[], help='extra watchlist-only tickers to scan (e.g. CBRS LIFE)')
    ap.add_argument('--redo-auto', action='store_true', help='re-detect every unreviewed auto entry')
    ap.add_argument('--extras', action='store_true', help='add detected extra setups to posted stocks (red dot)')
    ap.add_argument('--redo-stored', action='store_true',
                    help="re-detect the auto setups stored on hand-posted stocks, in place")
    ap.add_argument('--archive', action='store_true', help='write archive/handSetups-<date>.json and stop')
    args = ap.parse_args()
    if args.archive:
        archive_hand_setups(open(pw.WATCHLIST_FILE).read())
        return
    if args.redo_stored:
        redo_stored(apply=args.apply, refresh=args.refresh)
        return
    if args.compare:
        compare(pw._now_et())
        return
    run(apply=args.apply, refresh=args.refresh, bulk=args.bulk, extra={t: t for t in args.add},
        redo_auto=args.redo_auto, extras=args.extras)
    if not args.apply:
        print("\nDry run. Use --apply to add these setups.")


if __name__ == '__main__':
    main()
