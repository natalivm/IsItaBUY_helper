# Swing Levels — what it computes and why

Companion to Scalp Levels, for the timeframes that script deliberately stays off. Scalp Levels
draws prices somebody published that morning. This one derives its levels from the chart in front
of it, because a swing plan is written once a week and the structure it is read against moves
every day.

Everything below was checked by porting the algorithm to Python and running it against real daily
bars for TSLA, MU, SPY and QQQ, then drawing the result. Two of the findings came from that run,
not from reasoning, and both are recorded here because they are the kind of thing that looks fine
in source and is obviously wrong on a chart.

## Pivots — the one setting that matters

`Pivot strength` is how many bars either side must be lower for a high to count. Ten on a 4h chart
is roughly a two-day swing; ten on a daily is a two-week one. Everything else — the levels, the
trendlines, the HH/HL/LH/LL tags, the trend row — is downstream of it.

It is also the lag. A pivot cannot be confirmed until that many bars have passed, so the newest
pivot is always that far behind the right edge. Nothing here is an entry signal and the lag is
why.

## Horizontal levels — clustered pivots, ranked by touches

Every pivot, both sides, sorted by price and swept into clusters. A cluster's price is the mean of
its members and its strength is how many there are, which is the `×n` on the label. A price three
separate swings have turned at is a level; a price one swing turned at is a swing high.

Levels are ranked by cluster size, never by recency, so raising `Most levels to draw` only ever
adds weaker ones. Each is drawn from the oldest pivot in its cluster, so the line covers the
ground it actually earned.

**The tolerance is a percentage, not a fixed number of points, and that was a bug fix.** The first
version clustered within a flat 0.5 × ATR. On MU's two-year daily — the stock ran from about 80 to
over 1000 — half an ATR is 31 points, which is a quarter of the price back when MU was 114. Every
pivot from that era collapsed into one cluster six deep, and because ranking is by cluster size it
came out top of the list. The levels drawn against a close of 727 were `114.18 ×6` and `79.55 ×4`.
Scaling the band to each cluster's own price fixes it.

**Levels further than `Ignore levels further than × ATR from price` are dropped before ranking.**
Old congestion is exactly where pivots pile up, and because only the strongest few are drawn, one
level eight average days' range away costs a nearer one its place.

## Trendlines — "best" is defined, not eyeballed

For resistance: candidate pairs are anchored on one of the two most recent pivot highs, reaching
back up to `Pivots to search back` for the partner. A trendline that does not touch recent price is
history, not structure. Each candidate is then:

1. **Disqualified if anything traded through it** since the first anchor. With the default,
   bodies break a line and wicks do not — the trader's convention, and the same distinction Scalp
   Levels makes between a rejection and a break.
2. **Disqualified if it sits further than `Ignore a line further than × ATR from price`.**
3. **Scored** by how many other pivots fall within `A pivot touches within × ATR` of it.

Highest score wins. Support is the mirror.

**Rule 2 exists because rule 1 is not enough, and the chart is what showed it.** A *rising* line
drawn above a market that has since pulled back can never be closed through — price never goes
near it again — so it passes validity untouched and gets drawn miles overhead. On MU's daily that
line sat at **1235 against a close of 727**: eight ATR up, unbreakable, worthless. QQQ had the same
line at 6.2 ATR. Both are now rejected, and both symbols honestly report "no valid line" for that
side rather than drawing something unreachable.

Reporting nothing is a real outcome here, not a failure. Across the four test symbols three of the
eight line slots came back empty, each because the only valid candidates were too far away.

## The channel

Each trendline's parallel, offset to the furthest pivot on the other side, drawn dotted. A
descending trendline alone tells you where to sell; the channel tells you where that trade is
finished. This is the half that usually gets left off a chart, and it is what the TSLA swing plan
on file means by "daily and weekly descending channel".

**Only pivots at or after the line's own first anchor set the width.** Measured over all stored
history instead, TSLA's channel was offset by a selloff that happened long before the line existed
and came out wider than the chart panel.

## Label collisions

Labels are queued and emitted together, sorted by price, and one that lands within a gap of the
one above it steps right.

The gap is `max(drawn span ÷ 12, price × 0.002)`. Scalp Levels staggers on an ATR proxy, and that
proxy inverts on slow charts — on 4h its swing labels marched 21 bars right for prices that were
never touching on screen. The span of what is actually drawn scales with the chart the way ATR
does not.

The step wraps after four columns. An uncapped step is the other half of that same 4h failure: on
a dense ladder every label collides with the one above it and the offsets simply accumulate.
Wrapping bounds the march at 24 bars, and a label four places away in price is far enough not to
land back on its neighbour.

Both numbers are proxies. Pine cannot read the pane's height in pixels or its vertical zoom, which
is what collision actually depends on.

## The pasted swing plan

A `^TICKER: up | down` line in the same format Scalp Levels uses, gated to 4h and up for the same
reason — a hundred-point swing structure is noise on a 5m chart. The `^` is optional here since
everything in this script is a swing level.

Pasted prices are drawn exactly as given: never rounded, reordered, clustered, merged with the
computed levels, or dropped for sitting a long way from the rest. They are data, not candidates,
and they do not go through any of the ranking or distance filters above. The default is the TSLA
plan already carried in `scalp-levels.pine`, copied verbatim; the parser round-trip is checked by
`tools/replay-swing-plan.py`.

## Breaks

A triangle on the bar that closes through a trendline, plus an `alertcondition` for each side.
Because a trendline is rebuilt whenever a new pivot confirms, a mark shows a close through the line
*as it stood at the time*. That is the honest reading, but it means old marks can sit off the line
currently drawn.

## Cost

The pair search runs only when a new pivot confirms — the one moment the answer can change — plus
on the last bar so the live chart is current. Running it every bar would be the same answer at
several thousand times the cost. Each candidate's validity scan is capped at 400 bars, which is
also why `max_bars_back` is set to 500.

## Honest limits

- **Nothing here is fitted.** Scalp Levels' `u` is a measured multiple of ATR with a published
  error distribution across 22 real ladders. The numbers in this script — 0.5 ATR clustering, 6
  and 8 ATR distance caps, the ÷12 label gap — are reasonable starting points that were sanity
  checked on four symbols. They are not calibrated and should not be quoted as if they were.
- **Four symbols is not a sample.** TSLA, MU, SPY and QQQ on daily bars found two real defects,
  which is evidence the checking was worth doing, not evidence that no defects remain.
- **A pivot is confirmed late, always.** See the first section.
- **"No valid line" will happen often**, and more often on noisy charts or with the strict wick
  setting. That is the design.

## Verifying a change

Run `tools/replay-swing-plan.py` after touching `planText`: it unescapes the Pine string literal,
re-implements the token loop, and checks the parsed prices against the same plan line as it stands
in `scalp-levels.pine`, in order and to the cent.

`tools/swing-algo.py` ports the pivot, cluster and trendline logic to Python and prints what each
symbol resolves to; `tools/swing-render.py` draws it as an SVG so the lines can be checked against
the candles. Both defects above were found by looking at that picture, not at the source.
