# TradingView indicators

The Pine sources behind the panels referenced in `data/patternWatchlist.ts` notes. They
are kept here so the readings those notes quote can eventually be **computed** rather than
read off a screenshot — nothing in this repo runs them yet.

| file | panel on the charts |
|---|---|
| `matrix_trend_btr.pine` | Matrix BTR / the "MATRIX BTM" dashboard, the cloud, the yellow MA and the BUY / SELL triangles |
| `mean_reversion_zscore.pine` | MeanRev: z-score, half-life, variance ratio, Hurst, regime |
| `a_plus_scalp_dashboard.pine` | A+ Dash: the five-row scalp dashboard, ORB 1 / 2 / 3 and ARB lines, previous-day and pre-market levels, the 200 EMA marker |
| `prime_indicator_clone.pine` | Prime: BUY / SELL / EXIT markers, Entry / SL / TP1-3 levels, and the Mode / Market / trend-by-timeframe table |
| `mw_patterns.pine` | M/W: the double top, double bottom, head and shoulders (and inverse) or cup with handle forming now, with its break level, retest zone, targets and stop, the Fibonacci levels it sits on, and a 5m / 15m / 1h / 4h / D table |

`mw_patterns.pine` draws only the current pattern, and keeps the last finished one in pale lines until a newer one forms. Its Fibonacci ladder is
`fibZig` from `swing-levels/pine/swing-levels.pine` at the major setting (5 ATR); change both together. Measured on 20
US stocks over 60 days of Yahoo candles: about one breakout per stock per day on 5m and one every two days on 15m, and
only about 37% (5m) and 35% (15m) of finished two-top shapes went on to break the neckline. A second top on a Fibonacci
level broke no more often than one off it, so the levels are labels, not a filter. A stop taken out by a wick
sends the pattern back to waiting for a retest; only a close back past the neckline ends it (23 Dec, TSLA 15m: a 2 cent
wick through the stop had hidden a W that was still holding). It runs in TradingView, and was tested in PineTS. Head and shoulders (23 Dec, on
request) follows the lesson: a higher second top that breaks at once is an M, one that bounces at the neckline and makes
a third, lower top is a head and shoulders. Its neckline runs through the two swing lows, as the M's does, not their
closes as in PATTERN_RULES.md. It is rare: 41 of 1,192 breaks on 5m and 25 of 491 on 15m, 18 stocks over 60 days. The
head and shoulders, pullback zone and 15m label versions have not been through the TradingView compiler yet.

The orange line (23 Dec, on request) marks the level where a close cancels the pattern. Since Dec 27 that is the neckline
itself (below). Until then it was 0.5 ATR past it, with an orange pullback zone in between; a setting above 0 brings the
zone back, the ATR being the one when the pattern formed.

5m entries with a 15m direction, tested 23 Dec on 77 US stocks over 60 days, 1,553 entries with a reward of at least 2,
0.03% of price as the cost. Entries where the 15m pattern had already broken the same way averaged +0.34R (489 trades),
all others -0.10R (1,064). The 95% range of that gap is +0.02 to +0.83, it was one of three readings of "direction"
tried, and it rests on a few large winners. The other two, the 15m pattern furthest along and the 15m close against its
50 EMA, made no measurable difference.

The entry label says "15m broken too" for that first group (23 Dec, on request; the timeframe is a setting). On the chart
a 5m candle only knows the 15m candle that had closed before it opened. Measured that way the gap is +0.33R (434 trades)
against -0.08R (1,119), 95% range -0.01 to +0.82, so it is a hint, not a filter: entries without it are still shown.

Exits, tested 23 Dec on the same 77 stocks (18 of them were used to choose the swing sizes), after costs, entries with a
reward of at least 2. On 15m, 492 trades: all at target 2 or the stop +0.44R (95% range +0.10 to +0.84, +0.42R on the 59
other stocks), the same plus out when the pattern is cancelled +0.42R, half at target 1 with the stop moved to the entry
+0.10R, everything closed at the end of the day 0.00R, all at target 1 -0.02R. On 5m, 1,553 trades, the first gives
+0.04R. The gain depends on holding overnight, and 8% of the 15m trades lost more than 1.2 times the planned risk, the
worst 8.6 times.

## What a Python port could reproduce

Our candles (`public/bars/TICKER_{daily,weekly,monthly}.json`) carry `t/o/h/l/c` and **no
volume**, so anything volume-based is out.

**MeanRev: verified, not just portable.** Reproduced against the live panel on CLS (NYSE,
50-bar lookback):

| | panel | port |
|---|---|---|
| variance ratio q=4 | .99 | **0.99** |
| Hurst | .50 | **0.50** |
| half-life | 118.3 | **117.0** |
| z-score | −1.56 | −2.20 raw, the gap being the 5-bar EMA |

**The half-life must be fitted to the SMOOTHED z**, not the raw one — that single choice
moves it from 11.3 bars to 117.0. Not a near-miss but an order of magnitude, and worth
knowing before porting the rest: a rolling statistic computed on the wrong series is a
different number, not an approximate one.

**Run it on the listing you trade.** CLS gives a different *verdict* on each line. TSX/CAD
reads half-life 57.7, variance ratio 1.14, Hurst .55 — "trending, fades are dangerous" —
while NYSE/USD reads 118.3, .99, .50 and says "reverting". Same company, same day, opposite
labels, because the FX layer is part of the series. Both still trip `hlGate` (half-life above
the 50-bar lookback), so neither plots a turn dot, which is why that chart shows no bottoming
signal on either.

**Matrix BTR: the daily and weekly parts.** On those timeframes `fastChart` is false, so
the profile resolves to a 9/80/160 cloud shifted 3 bars and a **55 SMA** — which is what
the APP dashboard's "Price / SMA 55" row shows. The cloud bias, the MA rows, the RSI gates
and the RSI + cloud engine's BUY / SELL all follow from OHLC.

**Not reproducible here:** every intraday timeframe (the 5m / 10m / 15m / 1H / 4H RSI
column in the screenshots), the previous-day lines, which are 15m-only, and the manual
Matrixchannel zone engine, which takes hand-entered levels rather than deriving them.

## Why port it at all

Three uses, in order of value:

1. **Backtest the signal.** `pattern_backtest.py` already replays 1,717 confirmed setups
   walk-forward. Adding a Matrix state as a filter would answer whether "no buy signal
   yet" actually improves the hit rate — right now it is a plausible-sounding confirmation
   with no measured value attached.
2. **Carry it on the ledger** beside `rsi` and `trend`, so the watchlist can sort and
   filter on it instead of checking chart by chart.
3. **Score it** in `weekly_feature.score_setup`, once (1) says what it is worth.

A port must be checked against the panels before it is trusted: reproduce the current
reading on APP, CRDO and LITE first, and only then measure anything with it.

## Provenance

The Matrix and MeanRev files are the user's own work, saved verbatim. The Matrix file's own
header states it is an approximation built from supplied instructions and not a
reconstruction of the original author's price-level engine; the MeanRev header documents
which defaults were matched to a reference pane by eye rather than fitted to data. Keep
those caveats attached to any number either one produces.

`a_plus_scalp_dashboard.pine` is a clone rebuilt from screenshots of the original's
behaviour, not from its source; the comments beside each rule name the chart it was matched
to. It is intraday-only, so nothing in this repo can reproduce it from the daily candles.
Where a comment says a choice is a guess, it has not been seen in the original. It has not
been through the Pine compiler from this repo: paste it into the Pine Editor to check a
change.

`prime_indicator_clone.pine` copies the look of an invite-only script, Prime Indicator v1.2.0: its settings, table,
markers and the spacing of its trade levels, all read off screenshots. Its source is not visible, so the rules that
fire BUY / SELL / EXIT and judge each timeframe's trend are this file's own design, marked GUESS in the code, and
its signals are not expected to land on the original's bars until they are tuned against side-by-side charts.
It follows TradingView's own guidance: signals, exits and alerts are decided on closed bars only, the 1H trend a
signal leans on is the last closed 1H bar's, and the file is laid out in the style guide's order. This version has
not been through the Pine compiler: paste it into the Pine Editor to check it.

**M/W, candle color on the retest (Dec 23).** The retest needs a green candle for a W and a red one for an M. META's
daily W dipped to its neckline on Dec 9 and 10, closed back above it on red candles both days and ran to its target, so
the rule was tested on 77 stocks: entries with a reward of 2x or more, held to target 2 or the stop, after costs.

| Chart | Matching color only | Any color | Difference per trade, 95% |
|---|---|---|---|
| 15m, 60 days | 492 trades, 31% win, +0.44R | 815 trades, 28% win, +0.43R | -0.18 to +0.18 |
| 5m, 60 days | 1,553 trades, 24% win, +0.04R | 2,393 trades, 21% win, +0.07R | -0.09 to +0.17 |
| Daily, 5 years | 534 trades, 20% win, 0.00R | 804 trades, 18% win, +0.08R | -0.12 to +0.27 |

More entries, not better ones, so it is a switch ("any candle color counts"). It was off by default until Dec 27 (below). On the daily chart
the shorts lost 0.31R on average and the buys made 0.35R, in five years that mostly rose.

**M/W, any candle color is the default (Dec 27, on request).** The rule: where the body closes against the neckline decides,
and the color is secondary. A W stays alive while no candle closes below its neckline. The sections after this one were measured with
matching colors only. The same tests again with any color, after costs, per trade:

| Test | Matching color only | Any color |
|---|---|---|
| 15m, held to target 2 or the stop | 492, +0.44R | 815, +0.43R (95% +0.11 to +0.78) |
| 15m, half at target 1 | +0.10R | +0.14R |
| 15m, closed the same day | 0.00R | +0.05R (-0.10 to +0.24) |
| 5m, held | 1,553, +0.04R | 2,393, +0.07R (-0.18 to +0.33) |
| 5m with "15m broken too", held | 434, +0.33R | 601, +0.49R (+0.06 to +1.01) |
| 5m without it, held | 1,119, -0.08R | 1,792, -0.08R (-0.34 to +0.23) |
| 5m, closed the same day | -0.12R | -0.09R (-0.21 to +0.06) |

**M/W, a close back past the neckline cancels (Dec 27, on request).** The first candle that closes below the neckline of a
broken W, or above that of an M, now ends the pattern and the trade; a wick does not. It used to take a close half an ATR
past it, which is still a setting. M and W entries with a reward of at least 2, any candle color, after costs, without
head and shoulders:

| Chart | 0.5 ATR past the neckline, out at the target or the stop | At the neckline, out on that close too | 95% range of the difference |
|---|---|---|---|
| 15m, 60 days | 752 trades, 29% win, +0.45R | 557 trades, 24% win, +0.44R | -0.14 to +0.12 |
| 5m, 60 days | 2,276 trades, 21% win, +0.02R | 1,565 trades, 17% win, -0.03R | -0.20 to +0.07 |
| Daily, 5 years | 739 trades, 18% win, +0.06R | 539 trades, 15% win, +0.01R | -0.17 to +0.08 |

About a quarter fewer entries, the same average within the noise, and a lower share of winners, because about one trade
in four is closed on the neckline, at -0.6 to -0.8R instead of a full loss. 5m with "15m broken too" is +0.38R (388
trades, -0.10 to +0.85), without it -0.17R (1,177). From the break, 60% of the 15m patterns and 75% of the daily ones are
cancelled before the target (39 stocks); about 4 in 10 of those reach the target later anyway.

**M/W, day trading (Dec 23).** The same entries with everything closed by the end of the day, after costs: 5m -0.12R
(1,553 trades, 95% range -0.23 to 0.00), 5m with "15m broken too" -0.12R (434, -0.31 to +0.09), 15m 0.00R (492, -0.15 to
+0.17). The gains above, the 15m label's included, need trades that can stay open overnight. For a day trade the
indicator gives levels, not a reason to enter.

**M/W, finished patterns and charts below 5 minutes (Dec 23).** The last finished pattern (target reached, failed, or out
of time) stays on the chart in pale lines until a newer one has both of its tops or bottoms. Below 5 minutes the average
range is scaled by the square root of time and the candle counts by time, so the same shapes are found as on 5 minutes:
on 26 stocks the 1m chart finds 67% of the 5m breakouts (39% before) with 1.3 breakouts per stock-day instead of 6.7, and
2m finds 77%. Entries there don't pay after costs, closed the same day: 1m -0.34R (132 trades), 2m -0.20R (445). A 5m
swing size of 1.5 instead of 2.0 forms about 50% more patterns, -0.15R against -0.11R. The 5m signals are unchanged.

**M/W, when the target is reached (Dec 23).** The dotted path used to be timed by half the width of the pattern. It is now
timed by the distance to the target in average daily ranges: trading days = k x distance / sqrt(candles per day), with k
by stage (quartiles: possible 1.4/2.5/3.9, forming 1.5/3.0/5.1, broken 1.4/2.8/5.5, retested 1.5/2.5/4.9). Fitted on half
the stocks and checked on the other half (5m, 15m, 1h, daily), the window holds 35-62% of the arrivals, 50% being the aim;
it is weakest on 5m. After a break the middle estimate is typically off by 1.8-2.3 times, against 2.3-3.0 for one fixed
number. The dates only cover patterns that did reach the target: about 1 in 10 possible ones, 1 in 6 forming, 1 in 3
broken. Weekends and US market holidays (to the end of 2028) are skipped; half days are not shortened.

**M/W, selling at the projected second top (Dec 23, tested, not adopted).** 77 stocks, both directions, after costs, held
to the full target or the stop. Order resting at the first top, stop just past the level that cancels the shape: 5m -0.28R
(7,634 trades), 15m -0.07R (3,498), 1h -0.02R (3,935), daily +0.03R (1,912). The retest entry on the same stocks: +0.04R,
+0.45R, +0.01R (1,100), +0.01R. Waiting for a red candle there, selling a little earlier, a stop one full height away, or
entering once the second top is confirmed all land between -0.21R and +0.05R. Holding for up to 20 days without a target
doesn't help either. Daily buys at a projected second bottom made +0.49R and daily shorts -0.32R, in five mostly rising
years. Note the retest edge on 15m comes from one 60-day window and does not show on 1h over 18 months.

**M/W, the early exit shared with Swing Levels (Dec 23).** While a pattern still waits for its second top, the "no M above"
label also says where an entry at the first top is given up: 0.15 daily ATR past that top, the far edge of Swing Levels'
decision zone when the zone sits on it (PLTR: 210.97 + 0.15 x 8.86 = 212.30). Early 1h shorts on 77 stocks over 18 months
(1,975, to the neckline, after costs, risk counted to the cancel level): stop at the cancel level -0.13R, out on a close
past the zone -0.08R. A resting stop on the zone edge won 9% and lost 0.35R of its own, smaller risk. Swing's R trendline
as the stop did no better (761 trades). All of them lose a little, so the label is a limit, not a reason to enter early.

**M/W, cup with handle (Dec 23, on request).** Found by its own tracker, so M, W and head and shoulders signals are the same
as before (AMD 5m, NVDA 15m, BA 1h, TSLA daily: 0 values differ). The definition follows O'Neil, StockCharts and Bulkowski
as quoted in search results (their pages are blocked from this environment): a U and not a V, 35 to 325 candles from rim to
rim (7 to 65 weeks on daily), rims within 25% of the depth, a handle of at least 5 candles in the upper half, and a close
above the right rim as the entry. Two measures stand for "round": the average depth of the closes (55% or more, a V gives
about 50) and how much of their movement a smooth bowl explains (60% or more). The rise before the cup has to be as tall as
the cup is deep. StockCharts asks for 2 to 3 times that, which leaves about one daily cup per 7 stocks in five years.
Target 2 is the full depth and target 1 is 61% of it, Bulkowski's scaling. The stop goes past the handle.
Tested on 77 stocks, both directions, after costs, held to target 2 or the stop:

| Chart | Trades | Won | Average |
|---|---|---|---|
| Daily, 5 years | 23 | 30% | -0.04R |
| 1h, 18 months | 85 | 31% | -0.07R |
| 15m, 60 days | 27 | 48% | +0.41R |
| 5m, 60 days | 86 | 40% | 0.00R |
| All | 221 | 36% | +0.02R, 95% range -0.27 to +0.29 |

60% of finished handles broke out, and 27% of those breaks reached the full depth. Waiting for a retest, as for an M or W,
did worse (a slightly looser cup: 1h -0.40R on 86, 15m -0.64R on 53), so the break is the entry. Inverse cups on daily won
18% of 22 trades with the looser cup, in years that mostly rose. Cups take about twice as long as an M or W to get to the
target, so their dates use k = 2.3/4.8/9.0. Only the chart's own timeframe is searched. Not yet through the TradingView
compiler.

**M/W, how big the move before the pattern has to be (Dec 24, tested, not adopted).** GE's daily W (bottoms 306.02 and
320.08, broke 349.15 on Dec 21) isn't drawn at the default 1.0, because the fall before it was 0.87 of its height; it is at
0.85. On 77 daily charts over five years, 0.75 instead of 1.0 changes the average from -0.02R (528 trades) to -0.01R (655);
the 152 added trades made +0.02R, 95% range -0.36 to +0.49. No measurable difference, so the default stays.

**M/W, the other outcome (Dec 24, on request).** While a pattern is unfinished or freshly broken, a dashed path in the
color of the other direction shows what price is likely to draw if it doesn't work. An unfinished M whose lows on both
sides of the first top are close enough (the same 35% rule) is a W with that top as its neckline: GE daily, neckline 349.15,
target 392.28. Without that, price just goes on past the "no M above" level by the height of the pattern. After a break it
is the failed break: past the pullback zone and back to the outer edge of the pattern. It is hidden once a break has gone
half way to its target, for cups, and when both an M and a W are drawn. It ignores the "move before the pattern" rule, and
it changes no signal, alert or table cell (AMD 5m, BA 1h, TSLA daily: 0 values differ).
How often it happens, 77 stocks (15m 60 days, 1h 18 months, daily 5 years), M and W, counted from the candle a pattern first
appears; head and shoulders left out:

| Stage | Neckline (or target) first | Other way first | Other target reached, of all |
|---|---|---|---|
| Before the second top | 37-50% | 49-62% | 30-42% |
| Two tops in | 48-58% | 39-50% | 20-33% |
| Broken | 30-51% | 48-68% | 27-32% |

Entering on the close that starts it, stop at the other side, reward at least the risk, after costs: between -0.18R and
+0.01R on every timeframe and stage (15m, 1h, daily; 100 to 984 trades each). So it is a warning and a map, not an entry.
Not yet through the TradingView compiler.

**M/W, no inverse cup (Dec 24, on request).** Only the bullish cup with handle is left. Split by direction, the test above
gives +0.10R for cups (99 trades, 38% won, 95% range -0.29 to +0.54; 56% of finished handles broke out, 31% of the breaks
reached the full depth) and -0.05R for inverse cups (122 trades). M and W signals are unchanged.

**M/W, a head and shoulders with a messy head (Dec 24, first test, see below for what was built).** MU's daily inverse head and shoulders
(650.00, 548.13, 653.88, broke its falling neckline on Dec 11) isn't found: the dip to its right shoulder is 1.9 ATR where
a daily swing needs 2.5, and a low of 585.25 on the way to the head is taken for the left shoulder's end. It is found with
Sensitivity on High and a left shoulder that may be followed by any low above the head. On 77 daily charts over five years
that second rule alone gives 133 instead of 92 head and shoulders breaks and +0.02R instead of -0.02R per entry (all
patterns); with a daily swing of 1.75 as well, 222 breaks and 0.00R. All within luck.

**M/W, less tidy head and shoulders (Dec 24, on request).** A second search, for head and shoulders only, on charts of 1 hour
and slower: three quarters of the swing size, and lows between the shoulder and the head count as part of the head. It finds
MU's. It runs on its own, so M and W signals don't change (AMD 5m, BA 1h, TSLA daily: 0 values differ), and its finds don't
show in the other-timeframe rows of the table. 77 stocks, after costs, reward of 2 or more, breaks and entries it adds:
daily 219 breaks, +0.09R (106 entries, 95% range -0.37 to +0.70), 1h 450 breaks, -0.05R (217, -0.43 to +0.40). The tidy ones
in the same data: daily -0.36R (48), 1h -0.50R (87). On 15m it added 114 breaks at -0.60R (45), so it is off there.

**M/W, sensitivity (Dec 24, on request).** The setting has a "Very high" step now, and High and Very high also accept a
smaller move before the pattern (0.75 and 0.5 of the setting), so GE's daily W shows on High. The table's corner shows the
level in use. 26 stocks, the last 1,600 candles at most (5m is about 20 days), M, W and tidy head and shoulders:

| Sensitivity | Daily: breaks, average | 15m | 5m |
|---|---|---|---|
| Low | 195, -0.18R | 441, +0.12R | 263, +1.07R (89 trades) |
| Normal | 424, +0.04R | 733, +0.26R | 552, +0.43R |
| High | 796, +0.04R | 1,145, +0.27R | 1,024, -0.15R |
| Very high | 1,263, 0.00R | 1,574, +0.02R | 1,629, -0.14R |

Every 95% range includes zero except Low on 5m (+0.05 to +2.19). More patterns, not better ones.
