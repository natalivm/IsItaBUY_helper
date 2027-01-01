# TradingView indicators

The Pine sources behind the panels referenced in `data/patternWatchlist.ts` notes. They
are kept here so the readings those notes quote can eventually be **computed** rather than
read off a screenshot — nothing in this repo runs them yet.

| file | panel on the charts |
|---|---|
| `matrix_trend_btr.pine` | Matrix BTR / the "MATRIX BTM" dashboard, the cloud, the yellow MA and the BUY / SELL triangles |
| `mean_reversion_zscore.pine` | MeanRev: z-score, half-life, variance ratio, Hurst, regime |
| `a_plus_scalp_dashboard.pine` | A+ Dash: the five-row scalp dashboard, ORB 1 / 2 / 3 and ARB lines, previous-day and pre-market levels, the 200 EMA marker |
| `abcd_legs.pine` | ABCD: the A-B-C-D legs with W / M, their retests, the level that fails them and two paths ahead. 15m and 1h draw their own pattern, 5m follows the 15m and 1h |
| `prime_indicator_clone.pine` | Prime: BUY / SELL / EXIT markers, Entry / SL / TP1-3 levels, and the Mode / Market / trend-by-timeframe table |
| `rs_rating.pine` | RS: IBD-style strength against the rest of the market, 1 to 99 |

## RS Rating

IBD ranks a stock's 12-month price performance against **every other stock in its database**, the
latest quarter weighted heaviest. No index and no sector is involved; the S&P 500 belongs to IBD's
separate RS *line*. IBD does not publish the formula, so this one is fitted.

`rs_rating.py` ranks ~5,500 listed US common stocks (`data/rsUniverse.txt`, from the SEC's ticker list)
and writes a yardstick into the Pine file, which cannot see the market itself. The script rides it on
SPY and IWM averaged. Replayed over four years, a yardstick a quarter old is off by 8 points if
frozen, 4.2 against SPY alone and 3.0 against the pair. Refresh it every month or two:

```bash
python3 rs_rating.py --apply   # then paste indicators/rs_rating.pine into TradingView again
python3 rs_rating.py           # today's rating for every covered stock, beside the stored rsRating
python3 rs_rating.py --check   # against the dated IBD ratings in data/ibdRatings.json
python3 rs_rating.py --stocks  # write rsRating and rsTrend into stocks/*.ts
```

- **Weights 55/25/15/5, newest quarter first.** Fitted to 95 dated IBD ratings, nearly all from one
  weekend in October 2026. The usual 40/20/20/20 missed the same ratings by more.
- **On the price chart.** A blue RS line runs under the candles on the price scale, so it pans with them, and
  the panel puts the change in RS beside the change in price over 1 week, 1 month and 3 months. `overlay` is read only when a script is first added, so an older copy has to be removed and added again.
- **Two numbers.** IBD's ratings run higher than a plain rank through the middle whichever universe is
  used, so `RS` is moved onto its scale by one constant and `Beats` is the plain rank.
- **Accuracy:** median miss against IBD 6 points, mean 9, within 10 on 59 of 95. Some miss by 20+.
- Run in PineTS on real candles, the Pine file matches the exact rank to 1 point on average (11 stocks,
  four years). It has not been through TradingView's own compiler.
- The universe is today's listings, so ratings from years back lack the stocks delisted since.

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

`abcd_legs.pine` is our own: AB=CD read as one question at each fib. Price turns there and closes past C, a W (or M);
it closes through the next fib, another leg. The swings and the ladder are Swing Levels' `fibZig` math, copied, not
shared, so a change there has to be carried over by hand. D needs no ratio of its own: it is 2 minus how much of AB the
bounce to C gave back.

- **One pattern at a time.** A W or M stays in play until its target is reached or a candle closes back past C, the
  neckline. Then it stays drawn and the next one counts.
- **A finished W or M still holds** until a candle closes back past its neckline. Until then the neckline stays on the
  chart as a retest level, and on the faster charts too. The close that breaks it turns that W into an M (or the M into a
  W) with the same neckline and a target as far past it as price had run the other way, unless another pattern is
  already in play. An M that breaks a neckline of its own does not wait for the previous W to fail.
- **Retests.** The first candle that closes against the move gives the retest level: 0.382 to 0.618 of the last drop, or
  the neckline once it is broken. A new low (a new high in a move up) means it held; a close past the start of the drop,
  or back past a broken neckline, means it failed.
- **Two paths ahead:** where the pattern goes if it holds, and the reversed one if it breaks. The levels come from the
  rules, the timing is only drawn to fit.
- **Each chart follows the slower one.** The 15m adds the target and retests of the 1h pattern. The 5m draws no pattern of
  its own: it takes the targets and retests of the 15m and 1h and the paths of the 15m (of the 1h while the 15m has none),
  always from the last closed candle of that chart.
- **Tops and bottoms 1 and 2,** numbered as in M & W Patterns, on 15m and 1h. Solid on the pattern in play and on the
  previous one that still holds, faded on what it may turn into. The tops of an M that comes from a broken W are the two
  highest swing highs since that W broke out.
- **All other text is to the right of the last candle,** in one column, spaced so no two overlap. The letters and W / M
  marks on the candles, and the longer table, are settings that start off.
- **Colors.** Green is the target and the way to it, up or down; red is every other level and the reversed path; the
  patterns are gray.

Checked Dec 31 against a separate Python version of the rules, run outside TradingView, on six tickers: the same events
on all 3,852 candles that had any on 15m and 1h, and the same slower-chart numbers on the 5m and 15m, leaving out two half
days with gaps in the 1h data. On 20 tickers, 60% (1h) to 61% (15m) of the retests before a break made a new extreme
before failing, where plain chance would give about 57-58%; at a broken neckline it was 51% on 1h and 47% on 15m, against
about 41% and 35%. The comparison leans a little toward "held", because a wick is enough for a new extreme while a fail
needs a close. After a break the target came before a close back past the neckline 36% of the time on 15m and 29% on 1h.
For the patterns that a broken W or M turns into it was 25% on 1h (39 of 155) and 23% on 15m (15 of 65), against about
13-15% by chance. A previous W or M that still holds did not make the next turn its way more likely to be confirmed: 29%
on 1h, against 30% with no previous one. In the first version the W, M and leg signals, traded mechanically, came out
near zero before costs. It is a map, not an entry rule. The third version ran in TradingView; the fourth and this fifth
one have not been confirmed there yet: paste it into the Pine Editor to check it.
