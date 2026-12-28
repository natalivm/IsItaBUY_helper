# Swing Levels — what it computes and why

Companion to Scalp Levels, for the timeframes that script deliberately stays off. Scalp Levels
draws prices somebody published that morning. This one derives its levels from the chart in front
of it, because a swing plan is written once a week and the structure it is read against moves
every day.

Everything below was checked by porting the algorithm to Python and running it against real daily
bars for TSLA, MU, SPY and QQQ, then drawing the result. Two of the findings came from that run,
not from reasoning, and both are recorded here because they are the kind of thing that looks fine
in source and is obviously wrong on a chart.

## This folder

| | |
|---|---|
| `pine/swing-levels.pine` | the indicator: pivots, clustered levels, trendlines and channels, the Fibonacci layer, the swing map, the VWAP and volume profile, the pasted plan in `planText` and `planText2`, trade hints and the dashboard |
| `tools/replay-swing-plan.py` | parser replay for both paste boxes. **Run after every edit to the script** |
| `tools/swing_plan.py` | the Pine's reading of the plan, mirrored once: the two boxes, the parser, and what the daily closes do to the calls and the levels. The replay checks it and the morning brief runs it |
| `tools/morning-brief.py` | the morning brief: what the last daily close did to the plan, on fresh candles from Yahoo. It only reads |
| `tools/ledger-brief.py` | the same brief for the stocks outside the plan, read off the IsItaBUY ledger as committed on `main`. It only reads, and only through `git show` |
| `tools/fib-check.py` | the Fibonacci layer ported to Python and replayed on the candles in `tools/fixtures/fib_bars_dec11.json`, and the swing map, checked against the user's three Friday maps on `tools/fixtures/map_bars_dec17.json`; the replay runs it |
| `tools/fixtures/map_bars_dec17.json` | Yahoo's daily bars of QQQ, NVDA and SNDK from 17 Dec 2025 to the close of 17 Dec 2026, agreeing with `maps_daily_dec16.json` on every candle they share |
| `tools/fixtures/leaders_daily_dec11.json` | Yahoo's daily bars, 1 Sep to 11 Dec, for the ten tickers the fib fixture lacks (MSFT, MU, SPCX, GOOGL, TSM, PLTR, INTC, AMD, and SNDK and AKAM from 14 Sep); the replay runs the calls' own days on them |
| `tools/fixtures/leaders_daily_dec24.json` | Yahoo's daily bars, 1 Sep to Thu 24 Dec, for the eleven Market Leaders tickers, agreeing with `leaders_daily_dec11.json` on every candle both hold; the replay checks how the 19 Dec calls stood on them when they were retired and that the 26 Dec calls wait for Monday's close |
| `tools/fixtures/tsla_daily_dec15.json` | Yahoo's TSLA daily bars, 1 to 15 Dec: the fib fixture's to 11 Dec, then Mon 14 and Tue 15 Dec; the 16 Dec block's calls were checked on them until it was retired |
| `tools/fixtures/tsla_daily_dec16.json` | the same to Wed 16 Dec, agreeing with the 15 Dec file on every candle it holds; the 17 Dec calls were checked on them until that block was retired |
| `tools/fixtures/tsla_daily_dec18.json` | the same to Fri 18 Dec, agreeing with the 16 Dec file on every candle it holds; the replay checks the 21 Dec calls, the steep daily channel drawn from the candles and how the 17 Dec calls stood on them |
| `tools/fixtures/tsla_daily_dec22.json` | the same to Tue 22 Dec, agreeing with the 18 Dec file on every candle it holds; the replay checks how the 21 Dec calls stood on them |
| `tools/fixtures/tsla_daily_dec23.json` | the same to Wed 23 Dec, agreeing with the 22 Dec file on every candle it holds (Yahoo now gives 22 Dec's open as 387.29, a cent under the 387.30 kept, which no call reads); the replay checks how the 23 Dec calls stood on them and the 24 Dec review's Fibonacci levels |
| `tools/fixtures/tsla_daily_dec24.json` | the same to Thu 24 Dec, agreeing with the 23 Dec file on every candle it holds; the replay checks how the 24 Dec calls stood on them and the 28 Dec calls waiting for Monday's close |
| `tools/fixtures/maps_daily_dec16.json` | Yahoo's daily bars of QQQ, NVDA and SNDK, 1 to 16 Dec: the replay checks the swing each of the user's Friday maps of 17 Dec draws on them |
| `tools/fast-check.py` | the fast-chart rules of 17 Dec ported to Python: the trendline search replayed bar by bar, the ladders counted in daily ATR, and the lines a 5 or 15 minute chart labels with the larger chunks (MU) and without them (every other ticker), on `tools/fixtures/fast_bars_dec16.json`; the replay runs it |
| `tools/fixtures/nvda_fast_dec22.json` | NVDA's 5 and 15 minute bars to 14:17 ET on 22 Dec, regular hours and with extended hours, and its daily bars; `tools/fast-check.py` replays the trendline fallback on them |
| `tools/fixtures/ext_bars_dec17.json` | TSLA's 5 minute bars with extended hours from 19 Nov to 12:10 ET on 17 Dec, prices only, and its daily bars; `tools/fast-check.py` reads them |
| `tools/fixtures/fast_bars_dec16.json` | Yahoo's bars to the close of Wed 16 Dec, rounded to the cent: MU at 5 minutes and TSLA and QQQ at 15 from 24 Sep, their daily bars from 29 Jun, and their 1-minute bars of 15 and 16 Dec |
| `tools/vp-check.py` | the VWAP and volume profile ported to Python, checked on a profile worked by hand and on AVGO's 30 minute bars in `tools/fixtures/vp_bars_dec11.json`; the replay runs it |
| `tools/shorten-notes.py` | writes the notes of both boxes in short form; the replay fails while any is in longhand |
| `tools/build_swing_page.py` | builds `docs/swing-levels.html`, the page with the Copy button. **Rebuild and republish after every edit** |
| `tools/swing-algo.py`, `tools/swing-render.py` | the pivot, cluster and trendline logic ported to Python, and an SVG of what it draws |
| `tools/check-pine.py`, `tools/preflight-pine.py` | static checks for the Pine source: escapes, indents, loop guards, undefined names. **Run both after every edit** |
| `RULES.md` | the working rules, above all that a level the user provides is never altered |
| `docs/plan_notes.txt` | the notes on where each pasted block came from and how its chart was read. They stood as comments inside the two paste boxes until 12 Dec, when the script went over TradingView's size limit; they are here word for word, each under the line it stood after |
| `docs/tsla_swing_plan_retired_dec06.txt` | the retired `^TSLA` swing plan, all 20 prices |
| `docs/tsla_plan_retired_dec11.txt` | TSLA's 4 Dec calls and bias, 428.79 and 352.71, retired 11 Dec, all 8 lines verbatim |
| `docs/tsla_video_level_removed_dec11.txt` | the 10 Dec video's TSLA 344.3, removed 11 Dec on request, the line verbatim |
| `docs/mu_levels_retired_dec13.txt` | MU's 786.26 and 727.08 of 6 Dec, retired 13 Dec at the owner's request, each beside a line of the weekend video's: both lines verbatim. Both came back on 28 Dec and went again the same day (`docs/mu_levels_retired_dec28.txt`) |
| `docs/mu_video_retired_dec14.txt` | MU's trading-video block of 13 Dec, retired 14 Dec at the owner's request once the user's 14 Dec plan was in: its date line, 10 levels and 7 calls verbatim, with where each call stood. Its date line and 10 levels came back on 28 Dec and went again the same day (`docs/mu_levels_retired_dec28.txt`) |
| `docs/mu_weekly_retired_dec14.txt` | MU's Market Leaders block of 12 Dec, retired 14 Dec at the owner's request after its video block, the user's 14 Dec plan being in: its date line, 3 levels with 992.50's was line, bias and 1 call verbatim, with where the call stood. 752.30 came back on 28 Dec and went again the same day (`docs/mu_levels_retired_dec28.txt`) |
| `docs/avgo_weekly_retired_dec14.txt` | AVGO's Market Leaders block of 12 Dec, retired 14 Dec at the owner's request once the user's 14 Dec update was in: its date line, bias, 6 levels and 5 calls verbatim, with where each call stood |
| `docs/levels_retired_dec13.txt` | META's 640.70 and MU's 725 of 6 Dec and the 10 Dec video's AMZN 239.5 and TSLA 352, retired 13 Dec at the owner's request after a check of the stocks that had bounced, each within 3.70 of a newer line for the same thing: the 4 lines verbatim, under their header. MU's 725 came back on 28 Dec and went again the same day (`docs/mu_levels_retired_dec28.txt`)s |
| `docs/tsla_levels_retired_dec13.txt` | TSLA's 231.16 of 4 Dec and 398.12, 378.12 and 297.83 of 11 Dec, retired 13 Dec at the owner's request, each beside a 14 Dec line for the same thing: the 4 lines verbatim |
| `docs/tsla_plan_retired_dec13.txt` | TSLA's 11 Dec bias and nine calls, and 270.88, 344.84 and 321.46, retired 13 Dec when the 14 Dec commentary replaced them: all 13 lines and the block's date line verbatim, with why each went |
| `docs/tsla_plan_retired_dec15.txt` | TSLA's 14 Dec block, retired 15 Dec at the owner's instruction when the review of Tue 15 Dec replaced it: its date line, bias, 8 levels with their 3 `was` lines and 9 calls verbatim, with where each call stood |
| `docs/tsla_plan_retired_dec16.txt` | TSLA's 15 Dec block, retired 16 Dec at the owner's instruction when the review of Wed 16 Dec replaced it: its date line, bias, 10 levels with their 4 `was` lines and 11 calls verbatim, with where each call stood on the candles of 14 and 15 Dec |
| `docs/tsla_panel_minors_retired_dec16.txt` | the 16 one-star levels of TSLA's 4 Dec panel, retired 16 Dec at the owner's instruction when TSLA's labels overlapped: the 16 lines verbatim, under their header |
| `docs/tsla_plan_retired_dec17.txt` | TSLA's 16 Dec block, retired 17 Dec at the owner's instruction when the review of Thu 17 Dec replaced it: its date line, bias, 9 levels with their 3 `was` lines and 9 calls verbatim, with where each call stood on the candle of 16 Dec |
| `docs/spy_call_retired_dec22.txt` | SPY's call below 696.49 for 687.63, retired 22 Dec at the owner's instruction: fired 15 Dec, missed 687.63 by 13 cents on 16 Dec, and SPY closed back above it from 17 Dec; with where each SPY call stood |
| `docs/tsla_plan_retired_dec26.txt` | TSLA's 24 Dec block, retired 26 Dec at the owner's instruction when the daily report for Mon 28 Dec replaced it: its date line, bias, 10 levels with their 6 `was` lines and 7 calls verbatim, with where each call stood on the candles to Thu 24 Dec and what its weekly lines read on Thu 31 Dec |
| `docs/tsla_plan_retired_dec24.txt` | TSLA's 23 Dec block, retired 24 Dec at the owner's instruction when the review of Thu 24 Dec replaced it: its date line, bias, 9 levels with their 5 `was` lines and 6 calls verbatim, with where each call stood on the candles to Wed 23 Dec and the correction to the 22 Dec Fibonacci note |
| `docs/tsla_plan_retired_dec22.txt` | TSLA's 21 Dec block, retired 22 Dec at the owner's instruction when the daily report for Wed 23 Dec replaced it: its date line, bias, 10 levels with their 8 `was` lines and 4 calls verbatim, with where each call and the steep channel stood on the candles to Tue 22 Dec |
| `docs/tsla_plan_retired_dec21.txt` | TSLA's 17 Dec block, retired 21 Dec at the owner's instruction when the commentary of Mon 21 Dec replaced it: its date line, bias, 9 levels with their 3 `was` lines and 9 calls verbatim, with where each call stood on the candles to Fri 18 Dec and Mon 21 Dec's morning |
| `docs/qqq_nvda_sndk_retired_dec17.txt` | QQQ's and NVDA's blocks from the 10 Dec video and SNDK's two blocks of 8 Dec, retired 17 Dec at the owner's instruction once the user's Friday swing maps were in: 22 levels, 10 calls and 3 biases verbatim, with where each call stood on the candles to 16 Dec |
| `docs/mu_plan_retired_dec16.txt` | MU's trading plan of 14 Dec, retired 16 Dec at the owner's instruction (too many levels on MU) after it played out on its day: its date line, bias, 28 levels and 12 calls verbatim, with where each call stood on the candles of 14 and 15 Dec. Its date line and 28 levels came back on 28 Dec and went again the same day (`docs/mu_levels_retired_dec28.txt`) |
| `docs/tsla_levels_retired_dec15.txt` | TSLA's 433.16 of 11 Dec, the channel top, retired 15 Dec at the owner's instruction once the 15 Dec review read it at 435.58: the line verbatim, under its header |
| `docs/avgo_weekly_retired_dec11.txt` | AVGO's 6 Dec weekly read, retired 11 Dec when the trade plan replaced it, all 11 lines and their comments verbatim |
| `docs/market_leaders_calls_retired_dec12.txt` | the 6 Dec calls and bias of MSFT, META, MU, SPCX, GOOGL, AMZN, TSM, PLTR, INTC and AMD, retired 12 Dec when the Market Leaders weekly of 12 Dec replaced them: all 50 lines and their headers verbatim, with why each went |
| `docs/market_leaders_levels_retired_dec12.txt` | 23 of the 6 Dec levels of MSFT, MU, SPCX, GOOGL, AMZN, TSM, PLTR, INTC and AMD, retired 12 Dec at the user's request: each a sloped line or a zone the weekly of 12 Dec read again a week on. Every line verbatim, beside the 12 Dec reading that took its place and how far the line moved in the week |
| `docs/avgo_plan_retired_dec12.txt` | AVGO's trade plan as it stood after its trims, replaced 12 Dec at the user's request by the Market Leaders weekly of 12 Dec: its 7 levels, 6 calls, bias and 3 comments verbatim |
| `docs/market_leaders_retired_dec19.txt` | the Market Leaders blocks of 12 Dec for MSFT, META, SPCX, GOOGL, AMZN, TSM, PLTR, INTC and AMD, AVGO's update of 14 Dec, META's and AMZN's 10 Dec video blocks and five 6 Dec levels of the first box (META 543.58 and 509.77, MU 538.38, SPCX 180.97, GOOGL 181.70), retired 19 Dec at the owner's instruction when the Market Leaders weekly of 19 Dec went in: the 12 blocks and the 5 lines verbatim, which prices were read again, which were not carried, and where each call stood at the close of 18 Dec |
| `docs/market_leaders_retired_dec27.txt` | the Market Leaders blocks of 19 Dec for MSFT, META, MU, SPCX, GOOGL, AMZN, TSM, PLTR, INTC, AVGO and AMD, retired 27 Dec at the owner's instruction when the weekly for the week of 28 Dec went in: the 11 blocks verbatim, 136 lines and 28 calls, which prices were read again, which were not carried, and where each call stood at the close of Thu 24 Dec. MU's 718.35 came back on 28 Dec and went again the same day (`docs/mu_levels_retired_dec28.txt`) |
| `docs/mu_levels_retired_dec28.txt` | MU's levels retired the second time on 28 Dec, at the owner's word, when MU went to the video chart's major levels and `auto`: the first box's 786.26, 727.08, 725 and 691.75, and the four blocks brought back that morning, levels only, 44 levels verbatim with their date lines |
| `docs/googl_level_retired_dec27.txt` | GOOGL's last first-box level, the steep rising line read 363.23 on 6 Dec, retired 27 Dec at the owner's instruction when the GOOGL weekly chart printed the same line at 371.43: the line verbatim, and why it went. It is 371.43's `was` line now |
| `docs/avgo_plan_trimmed_dec12.txt` | the AVGO trade plan of 11 Dec as entered, before it was trimmed on 12 Dec: all 33 lines and its comment verbatim, then the 12-level first trim |

Split out of `scalp-levels/` on 6 Dec 2026 and detached from it the same day: nothing in this
folder reads, runs or links to `scalp-levels/` any more. The static checks were copied into
`tools/` and the working rules into `RULES.md`, so a change to Scalp Levels cannot break a check
here and the reverse. Like that folder, nothing here is part of the IsItaBUY site build:
`tsconfig.json` and `eslint.config.js` exclude both.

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

For resistance: candidate pairs are anchored on one of the three most recent pivot highs (two
until 17 Dec), reaching back up to `Pivots to search back` for the partner. A trendline that does
not touch recent price is history, not structure. Each candidate is then:

1. **Disqualified if a closed bar traded through it** since the first anchor. With the default,
   bodies break a line and wicks do not — the trader's convention, and the same distinction Scalp
   Levels makes between a rejection and a break. The bar still trading is judged once it closes
   (17 Dec).
2. **Disqualified if it sits further than `Ignore a line further than × ATR from price`**, or under
   1D further than `…or × daily ATR`, **1.5** by default, whichever is wider (17 Dec).
3. **Scored** by how many other pivots fall within `A pivot touches within × ATR` of it.

Highest score wins. **The line already drawn is a candidate too while it holds, and a new line has
to touch more pivots to take its place** (17 Dec). Support is the mirror. Why the three changes of
17 Dec were made, and what they did on the 5 and 15 minute charts, is under Fast charts below.

**Rule 2 exists because rule 1 is not enough, and the chart is what showed it.** A *rising* line
drawn above a market that has since pulled back can never be closed through — price never goes
near it again — so it passes validity untouched and gets drawn miles overhead. On MU's daily that
line sat at **1235 against a close of 727**: eight ATR up, unbreakable, worthless. QQQ had the same
line at 6.2 ATR. Both are now rejected, and both symbols honestly report "no valid line" for that
side rather than drawing something unreachable.

Reporting nothing is a real outcome here, not a failure. Across the four test symbols three of the
eight line slots came back empty, each because the only valid candidates were too far away. **On a
fast chart, since 22 Dec, an empty side falls back to the nearest swings instead**: see Fallback to
the nearest swings, under Fast charts. A daily or 1h chart still reports nothing.

## The channel

Each trendline's parallel, offset to the furthest pivot on the other side, drawn dotted at
`Parallel line width` (default **3**; it was 1 and faint enough to pass for a grid line). A
descending trendline alone tells you where to sell; the channel tells you where that trade is
finished. This is the half that usually gets left off a chart, and it is what the TSLA swing plan
on file means by "daily and weekly descending channel".

**Only pivots at or after the line's own first anchor set the width.** Measured over all stored
history instead, TSLA's channel was offset by a selloff that happened long before the line existed
and came out wider than the chart panel.

## Fibonacci levels — the breakdown point

Added 11 Dec on request, from a trading video recorded after the close of Thu 10 Dec 2026 that
reads SPY, QQQ, NVDA, IWM, TSLA, META and AMZN off Fibonacci ladders. His ladders were rebuilt from
Yahoo's daily candles before a line of Pine was written, and the method is his:

- **A ladder runs from a swing low up to the swing high that followed it.** 0 sits at the high and
  1 at the low, the retracements 0.236, 0.382, 0.5, 0.618 and 0.786 between them, and the
  extensions 1.236, 1.382, 1.5, 1.618, 1.786 and 2 below the low. The extensions are where a
  breakdown is expected to run.
- **The breakdown point is the level price has just closed below.** Bearish below it, and it
  should hold as resistance on a backtest. The next level down is the follow-through. Turning
  bullish takes recapturing the lost levels in order, not just one of them.
- **Two ladders on one chart, and where they agree is where he leans**: SPY's 708.87 on one ladder
  beside 708.95 on the other, which he speaks as one number, 709.

| chart | his ladder | on the candles | what it prints |
|---|---|---|---|
| QQQ | 20 Nov low → 3 Dec high | 606.23 → 675.47, both to the cent | 649.02, 640.85, 632.68, 621.05; 632.68 lost on the 10 Dec close of 632.60, his "632.6" |
| SPY, small | 5 Nov low → 12 Nov high | 732.71 → 763.04, both to the cent | 725.55, 713.97, 708.87, 702.38 at 1.236, 1.618, 1.786, 2 |
| SPY, large | 29 Jul low → the all-time high | 729.10 to the cent; Yahoo's high is 781.62, his chart's 781.86 | 708.95, 702.72, 696.49, 687.63 from 781.86 |
| NVDA | 20 Nov low → 23 Nov high | 124.50 → 171.50 | 134.56 at 0.786 (his 134.5), 113.41 at 1.236 (his 113.4) |
| TSLA | 20 Nov low → 3 Dec high | 344.33 → 430.50 | 344.33 at 1, his critical 344.3 |

One finding came out of the candles rather than the video: **TSLA's 29 Jul low 297.38 to the 3 Dec
high 430.50 puts the 0.618 at 348.23 to the cent**, the level Wicked Stocks calls the 5/8
Fibonacci. That also says the Jul low is 297.38, as the candles have it; the 11 Dec commentary
spoke 297.83, and that is what was entered. The 14 Dec commentary spoke 297.38, and on 13 Dec the
owner retired 297.83 for it.

**What the script draws**, in the `Fibonacci` group, on every chart (RULES.md). It has its own
switch and answers to nothing in the trendline group: asked on 11 Dec to keep the two apart.

- **Swings, not windows (11 Dec).** A high is a swing high once price has come down `fibRev` ATR
  from it, a low a swing low once price has gone `fibRev` ATR up from it, the ATR being the one on
  the bar that does it. The **recent ladder** runs from the last swing low to the high after it,
  with `fibRev` **3**. The **major ladder** is the same rule with `fibMajRev` **5**. While the leg up
  from the last swing low is still rising, the ladder's 0 is the highest high so far.
- **Confluence**: a recent level within `fibConf` ATR (default **0.10**) of a major one is one line,
  named for both (`Fib major 0.5 = recent 0.786`).
- **On a chart under 1h of a ticker in `Larger chunks on these tickers`, MU by default, the ATR is the
  day's (17 Dec).** The turns and the confluence are counted in the daily ATR as of the day before,
  so the ladders are the daily chart's. Every other ticker counts them in its own ATR, as it always
  did. See Fast charts below.
- **With extended hours on the chart, the swings come from the regular session (17 Dec, on
  request).** `With extended hours, swings from regular hours`, on by default, skips the pre- and
  post-market bars when the swings are read, and counts a turn in `ta.atr(14)` kept on the regular
  bars alone. The ladders are then the ones the regular-hours chart draws, to the bar, while the
  candles, trendlines, VWAP and profile still read every bar. The quiet bars outside the session had
  made swings of their own: TSLA's 5m at 12:10 ET ran 374.87 to 378.58, a swing inside the morning
  with its levels 40 to 60 cents apart, and four of the six drawn landed within 0.10 daily ATR of
  the pasted 376.79 and were named on it. Read off the regular bars it runs 363.21, the last bar of
  16 Dec, to 381.11 at 10:00, as the regular-hours chart's does, and only the 0.236 at 376.89 lands on
  376.79. The swing-anchored VWAPs start from these swings too. `tools/fast-check.py` replays it on
  `tools/fixtures/ext_bars_dec17.json`. A daily chart has no extended hours, so it reads as before.
- **A fib on a pasted line is named on it, not drawn beside it (12 Dec, on request).** Within
  `fibConf` of the **daily** ATR of a pasted level or trigger, the fib draws no line and no label;
  the pasted line's label gets `· Fib major 0.618` added. AVGO's 355 trigger with the 353.22 fib a
  point and a half under it read as two levels saying one thing. The daily ATR keeps the fold the
  same on every chart. On AVGO's daily chart at the 11 Dec close four of the six nearest fibs land
  on the plan's lines (368.29 on 370, 392.48 on 392, 333.84 on 335, 324.49 on 326) and only 353.22
  and 315.61 draw. The dashboard's `drawn` row counts them as `fib on levels`. The hover names each
  folded fib and says what a fib is once, after the last of them (17 Dec, on request: six fibs folded
  onto TSLA's 376.79 on the 5m repeated the explanation six times).
- **Only the `fibNear` levels nearest the close on each side** (default **3**), dotted, from the
  ladder's low to the right edge, red under the close and green at or above it like every level
  (see the colours below); the tag says which ladder. The nearest
  above is the **breakdown point** (`▼ breakdown point, lost 2b ago. Bearish below, recapture to
  turn`) when a close at or above it came within `fibRecent` bars (default **10**), and plain
  resistance otherwise; the ones above it are `recapture next`. The nearest below is `support, a
  close below is follow-through ▼` and the rest `next down`. The two nearest are drawn heavier.
- **The dashboard's `fib` row** reads `▼ lost 640.85 2b · next 637.13`, or `637.13 – 640.85` when
  nothing was lost lately; the anchors and their dates are on its hover.

Both sizes rebuild his recent ladders: 3 ATR finds the 20 Nov low under QQQ, TSLA and NVDA, and so
do 2.5 and 3.5. A fixed percentage cannot do that, since SPY's swing needs 5% and NVDA's 15%. 5 ATR
runs TSLA's major ladder from the 29 Jul low, which is where the 348.23 above comes from, and 5.5
gives the same major ladders on all seven charts.

### When a ladder moves

A swing never moves once it is confirmed, so **a ladder changes on two events only**, both judged
on a closed bar:

1. **A new swing low is confirmed**: price rallies `fibRev` ATR (`fibMajRev` for the major) off the
   lowest low since the last swing high. A new ladder starts from that low.
2. **The leg up from the last swing low is still rising and makes a new high.** The 0 moves up to
   it and the levels move with it. This stops once price falls `fibRev` ATR off the high, which
   confirms it as the top. Confirming the top changes nothing on the chart.

Nothing else moves a ladder. That includes the bars going by and price breaking under the 1: NVDA's
20 Nov ladder survives the 11 Dec undercut of 124.50 (low 123.88), because its extensions are where
that break is aimed. While a bar is still trading the ladder is the last close's, so it cannot jump
intraday and jump back. Colours and the breakdown read still follow the live price.

**This replaced fixed windows**, which drifted. Before 11 Dec the recent ladder was the lowest low of
the last 20 bars and the major one the highest high of the last 100 with the lowest low before it.
SPY, QQQ, NVDA, TSLA and AMZN's major low was 29 Jul, 95 bars back on 11 Dec, so from about 18 Dec
it would have left the window. The low would then have crept forward a bar a day with no new swing
behind it, and the levels with it; the recent ladders would have done the same from about 21 Dec.
`tools/fib-check.py` checks all of this on two years of daily candles for seven charts:

- across the two years every change of ladder is one of the two events: 98 new ladders and 980
  rises of a leg still going up, and nothing else;
- twenty more sessions like Fri 11 Dec move no ladder on any chart, where the old window rule
  moves the major low on all seven;
- starting the candles a year later, on 1 Dec 2025, gives every chart the same ladders, so it does
  not matter where a chart's history begins.

What would move each one next, from the close of Fri 11 Dec. Rise prices are at Friday's ATR, so
they shift a little as it changes, and move down with the low if price makes a lower one first:

| chart | recent ladder | moves when | major ladder | moves when |
|---|---|---|---|---|
| SPY | 686.75 (20 Nov) → 741.32 (2 Dec) | a rise to 740.67 starts one from the 701.80 low | 629.28 (30 Mar) → 781.62 (6 Oct) | a rise to 751.54 starts one from 686.75 |
| QQQ | 606.23 (20 Nov) → 675.47 (3 Dec), still rising | a high above 675.47 lifts it | 661.14 (29 Jul) → 762.86 (6 Oct) | a rise to 694.33 starts one from 606.23 |
| NVDA | 124.50 (20 Nov) → 171.50 (23 Nov) | a rise to 154.16 starts one from 123.88 | 189.80 (29 Jun) → 243.37 (6 Oct) | a rise to 174.34 starts one from 123.88 |
| TSLA | 344.33 (20 Nov) → 430.50 (3 Dec) | a rise to 400.41 starts one from 343.60 | 297.38 (29 Jul) → 430.50 (3 Dec), still rising | a high above 430.50 lifts it |
| IWM | 256.32 (20 Nov) → 278.25 (4 Dec) | a rise to 277.59 starts one from 262.33 | 238.69 (30 Mar) → 305.18 (14 Aug) | a rise to 281.75 starts one from 256.32 |
| META | 558.68 (20 Nov) → 687.93 (11 Dec), still rising | a high above 687.93 lifts it | 524.49 (30 Jul) → 779.82 (24 Sep) | a rise to 688.19 starts one from 558.68 |
| AMZN | 235.96 (25 Nov) → 267.00 (2 Dec), still rising | a high above 267.00 lifts it | 225.55 (25 Jun) → 287.20 (3 Aug) | a rise to 272.77 starts one from 229.36 |

META's major ladder is the one about to change: Friday's high of 687.93 came 0.26 short of the
688.19 that makes 558.68 a major swing low, and it would then run 558.68 → 687.93 like the recent
one. A swing is judged against the ATR of the day, so a quieter tape can also tip a turn that was
just short. That is one step to a new fixed ladder, never a slide.

`tools/fib-check.py` ports the layer line for line and replays it on two years of daily candles to
11 Dec in `tools/fixtures/fib_bars_dec11.json`; the replay runs it and checks the Pine's inputs and
ratios match the port. At the close of Fri 11 Dec it reads:

| chart | close | nearest above | nearest below |
|---|---|---|---|
| SPY | 705.29 | 705.45, major 0.5, lost 2 bars ago | 698.43, recent 0.786 |
| QQQ | 640.57 | 640.85, recent 0.5, lost 2 bars ago | 637.13, major 1.236 |
| NVDA | 127.53 | 134.56, recent 0.786, lost 5 bars ago | 124.50, recent 1 |
| TSLA | 349.17 | 363.94, major 0.5 = recent 0.786, lost 3 bars ago | 348.23, major 0.618 |
| IWM | 263.25 | 264.09, major 0.618, lost 1 bar ago | 261.01, recent 0.786 |
| META | 687.34 | 687.93, recent 0, the day's high | 682.28, major 0.382 |
| AMZN | 252.39 | 255.14, recent 0.382, lost 2 bars ago | 251.48, recent 0.5 |

**It is a method, not his chart.** Neither of his SPY ladders is a single swing on these candles.
His small one (5 Nov to 12 Nov) sits inside the leg down into 20 Nov, so the recent swing is
20 Nov to 2 Dec. His large one (29 Jul to 6 Oct) is two legs to any rule: the dip into 29 Jul,
755.58 to 729.10, was 26.48 points, smaller than the 29.77 of the dip in the middle of the leg up,
779.37 to 749.60. No swing size counts the first as a turn and not the second, so the major swing
is 30 Mar to 6 Oct. Until 11 Dec the 100-bar window happened to land on his 29 Jul low, but only
because SPY's lower 26 Jun low, 716.58, sat just outside it. His levels are in the paste box,
702.38 and 696.49 included. The layer is what the same rule finds on any chart.

## The swing map — decision points worked out, 17 Dec

Asked for on 17 Dec, after the user's Friday maps of QQQ, SNDK and NVDA: "can you figure out a fib
retracement - decision points for other stocks like we did on QQQ", and then "maybe some auto mode
can do it ? so it's not hand written". The script now works a map like those out for any ticker, on
charts of 1D and under. It is a computed layer like the Fibonacci one: its tags start `Map`, its
lines are dashed, its decision zone is a faint band, and it never touches the paste boxes.

**The rule**, read off the three maps:

1. The swing is the latest one on the daily chart, either way. A high is a swing high once price
   has come down 1.5 daily ATR from it, a low a swing low once price has gone 1.5 up from it
   (`A swing: a turn of at least × daily ATR`). The swing still running goes from the last of those
   to the extreme since.
2. Its fibs are measured from that extreme: 0% at it, 100% at the swing it started from, and past
   the ends 127.2% and 161.8%, called `ext` on the side where the swing runs on.
3. The fib nearest price is the **decision**, with a zone 0.15 daily ATR either side
   (`Decision zone, × daily ATR either side`).
4. Holding above the zone, the next two fibs up are the targets, `▲1st` and `▲2nd`; a close below
   it, the next two down, `▼1st` and `▼2nd`.
5. Where price has not given back the first rung, 23.6%, of the swing still running, it is pushing
   that swing on, and the map reads the swing before it, the one price is taking back, as long as
   price is inside it.

The swings are read off the daily bars as of the day before, as the day's ATR is, so a bar still
trading cannot move them and take it back. A level within `fibConf` daily ATR of a pasted line, or of
a Fibonacci line drawn, is named on that line's label with its own price (`650  · Map 50% ▲2nd
650.90`), the decision anywhere in its zone; the rest draw from where the swing began. The
dashboard's `map` row reads the decision and the first target either way, `664.96 ▲675.47 ▼656.70`,
green with price above the zone, red below it and amber inside; the swing and the whole plan are on
its hover.

**Against the user's three maps**, on the daily bars to 16 Dec at the prices each was drawn at
(`tools/fib-check.py`):

| map | swing | decision | the user's zone | up | down |
|---|---|---|---|---|---|
| QQQ at 664.05 | 675.47 (3 Dec) → 626.34 (15 Dec) | 664.96, the 78.6% | 664–666 | 675.47, 688.83 | 656.70, 650.90 |
| SNDK at 97.69 | 106.48 (4 Dec) → 82.11 (15 Dec) | 97.17, the 61.8% | 97–98.50 | 101.26, 106.48 | 94.30, 91.42 |
| NVDA at 135.83 | 159.98 (1 Dec) → 118.25 (16 Dec) | 134.19, the 38.2% | 134–138 | 139.12, 144.04 | 128.10, 118.25 |

Every decision is inside the zone the user drew. 8 of the 12 targets fall on one of the user's,
inside a zone named that way or within 0.1 daily ATR of a single price: NVDA's and SNDK's two up,
QQQ's 675.47 and 650.90, SNDK's 91.42 and NVDA's 128.10. The four that do not are QQQ's 688.83 and
656.70, SNDK's 94.30, and NVDA's 118.25, which the user's map has as the level where the rebound
base breaks rather than a target. The user also draws levels no fib makes, QQQ's 670.95 and 659 and
SNDK's 87.20, so a map the user draws stays the call, and the computed one is named on its lines.

**Why 1.5.** All three swings come out at every turn from 1.1 to 1.55 daily ATR and at none outside
it: under 1.1 SNDK's swing starts from its 14 Dec high, 94.48, and under 1.05 QQQ's does too, from
650.16, while from 1.6 NVDA's 1 Dec high is no longer a swing and its leg runs from 171.50 on 23 Nov. The Fibonacci layer's 3 finds none of the
three. 1.5 was kept over the middle of that range because at 1.3, on Yahoo's bars to 16 Dec, META's
swing is the one day's drop from 692.65 on 14 Dec to 657.71 on 15 Dec, where at 1.5 it is the leg up
from 558.68 on 20 Nov.

**Why the swing before.** At the close of 17 Dec the bounce off each of the three lows had run 1.5
daily ATR and become a swing up of its own. Read on it alone, each decision would sit at the day's
high, 667.68, 98.44 and 138.46, with nothing above it but extensions. None of the three closed a rung
below that high (QQQ 0.7% given back, NVDA 3.4%, SNDK 11.6%), so each map reads the swing it was
drawn on: QQQ 664.96 and SNDK 97.17 again, and NVDA 139.12, the 50% and its map's first target,
reached. Without step 5 the map would have jumped to the new swing the day it was confirmed.

**What it reads for Fri 18 Dec**, at the close of Thu 17 Dec on Yahoo's daily bars (only QQQ's,
SNDK's and NVDA's are in the fixture; VIX was not fetched):

| ticker | close | swing | decision | up, 1st and 2nd | down, 1st and 2nd |
|---|---|---|---|---|---|
| TSLA | 376.03 | down 430.50 (3 Dec) → 343.60 (11 Dec) | 376.80 (38.2%) | 387.05 (50%), 397.30 (61.8%) | 364.11 (23.6%), 343.60 (0%) |
| MSFT | 439.20 | down 477.83 (8 Dec) → 418.67 (16 Dec) | 441.27 (38.2%) | 448.25 (50%), 455.23 (61.8%) | 432.63 (23.6%), 418.67 (0%) |
| META | 703.80 | up 558.68 (20 Nov) → 712.45 (17 Dec) | 712.45 (0%) | 754.28 (ext 127.2%), 807.48 (ext 161.8%) | 676.16 (23.6%), 653.71 (38.2%) |
| MU | 859.81 | up 653.88 (7 Dec) → 863.67 (17 Dec) | 863.67 (0%) | 920.73 (ext 127.2%), 993.32 (ext 161.8%) | 814.16 (23.6%), 783.53 (38.2%) |
| SPCX | 152.41 | up 126.88 (7 Dec) → 152.71 (17 Dec) | 152.71 (0%) | 159.74 (ext 127.2%), 168.67 (ext 161.8%) | 146.61 (23.6%), 142.84 (38.2%) |
| GOOGL | 279.92 | down 301.68 (1 Dec) → 259.00 (16 Dec) | 280.34 (50%) | 285.38 (61.8%), 292.55 (78.6%) | 275.30 (38.2%), 269.07 (23.6%) |
| AMZN | 259.43 | down 267.00 (2 Dec) → 245.56 (16 Dec) | 258.81 (61.8%) | 262.41 (78.6%), 267.00 (100%) | 256.28 (50%), 253.75 (38.2%) |
| TSM | 357.11 | down 381.87 (3 Dec) → 317.30 (15 Dec) | 357.20 (61.8%) | 368.05 (78.6%), 381.87 (100%) | 349.59 (50%), 341.97 (38.2%) |
| PLTR | 194.80 | up 173.11 (11 Dec) → 195.95 (17 Dec) | 195.95 (0%) | 202.16 (ext 127.2%), 210.07 (ext 161.8%) | 190.56 (23.6%), 187.23 (38.2%) |
| INTC | 58.59 | down 63.92 (3 Dec) → 51.28 (15 Dec) | 59.09 (61.8%) | 61.22 (78.6%), 63.92 (100%) | 57.60 (50%), 56.11 (38.2%) |
| AMD | 507.18 | up 402.69 (11 Dec) → 509.38 (17 Dec) | 509.38 (0%) | 538.40 (ext 127.2%), 575.31 (ext 161.8%) | 484.20 (23.6%), 468.62 (38.2%) |
| AKAM | 112.42 | down 114.84 (9 Dec) → 105.44 (15 Dec) | 112.83 (78.6%) | 114.84 (100%), 117.40 (127.2%) | 111.25 (61.8%), 110.14 (50%) |
| SPY | 719.05 | down 741.32 (2 Dec) → 687.76 (16 Dec) | 720.86 (61.8%) | 729.86 (78.6%), 741.32 (100%) | 714.54 (50%), 708.22 (38.2%) |
| IWM | 264.86 | down 278.25 (4 Dec) → 255.45 (16 Dec) | 264.16 (38.2%) | 266.85 (50%), 269.54 (61.8%) | 260.83 (23.6%), 255.45 (0%) |
| AVGO | 389.05 | up 300.75 (7 Dec) → 389.64 (17 Dec) | 389.64 (0%) | 413.82 (ext 127.2%), 444.57 (ext 161.8%) | 368.66 (23.6%), 355.68 (38.2%) |
| QQQ | 667.39 | down 675.47 (3 Dec) → 626.34 (15 Dec) | 664.96 (78.6%) | 675.47 (100%), 688.83 (127.2%) | 656.70 (61.8%), 650.90 (50%) |
| SNDK | 96.55 | down 106.48 (4 Dec) → 82.11 (15 Dec) | 97.17 (61.8%) | 101.26 (78.6%), 106.48 (100%) | 94.30 (50%), 91.42 (38.2%) |
| NVDA | 137.77 | down 159.98 (1 Dec) → 118.25 (16 Dec) | 139.12 (50%) | 144.04 (61.8%), 151.05 (78.6%) | 134.19 (38.2%), 128.10 (23.6%) |

TSLA's decision, 376.80, sits a cent from the pasted 376.79. Six tickers closed at or near a new
high of a swing that has passed the one before it (META, MU, SPCX, PLTR, AMD and AVGO), so their
decision is that high and the targets above it are extensions, prices no chart has traded at. The
map is one swing's fibs and nothing else: it knows no volume, no earlier level and no news.

On the 15 minute charts at the 16 Dec close it draws two lines on TSLA's and two on QQQ's and names
its other levels on lines already there (`tools/fast-check.py`), so they show 22 and 18 lines in view
where they showed 20 and 16. On MU's 5 minute with the larger chunks the count stays at 5: the map's
770.36 is drawn where the previous day's POC was, and the POC, 0.35 away, is named on it.

## VWAP and the volume profile — where the period's volume traded

Added 12 Dec at the user's request, from a reference that asked for a VWAP with a single deviation
band and the value area and POC of the current and the previous session, the previous dashed,
every line named at its right end. That reference is a one minute gold chart. This is the same
picture made to work on a swing chart.

**What is drawn**

| | | |
|---|---|---|
| `VWAP` | orange, with a shaded band | the volume-weighted average price since the period began, and one standard deviation of price around it, weighted by volume |
| `POC` | magenta, solid, heavier | the point of control: the price row with the most volume in the period |
| `VAH`, `VAL` | blue, solid | the top and bottom of the value area, the rows around the POC holding 70% of the period's volume |
| `PM POC`, `PM VAH`, `PM VAL` | grey, dashed | the same three for the finished period, which no longer move. `PD` day, `PW` week, `PM` month, `PQ` quarter, `PY` year |

Each line starts where its period began and runs to its label at the right edge, in the same
column as every other label. The POC is not red, as it is on most profiles, because red here
already means a level under the close.

**How to read it.** Above the VWAP the period's buyers are in profit and tend to defend a pullback
to it. Below it they are under water and tend to sell a bounce into it. Inside the value area
price is accepted and rotates between VAL and VAH around the POC. A close outside it that holds is
the market looking for a new value, and the edge it left is the first test on the way back. A
finished period's POC that price has not returned to is a level it often does return to.

**One period for both, picked from the chart.** The reference uses the session, which on a daily
chart is a single bar. `Period` on Auto reads:

| chart | period | the profile is cut from |
|---|---|---|
| under 1h | the day | 1 minute bars |
| 1h up to the daily | the week | 5 minute bars |
| the daily | the month | 30 minute bars |
| 2 days up to the weekly | the quarter | 60 minute bars |
| the weekly and above | the year | daily bars |

Session on intraday charts and the month on the daily is TradingView's own Auto rule for its
anchored profile. The week on 1h and 4h charts is this script's: a swing is read against the month
and timed against the week, and a single session says little about either. Any period can be set
by hand; one no longer than a bar of the chart draws nothing, and the dashboard says so.

**Why smaller bars.** A daily bar says nothing about where inside its range the volume traded, so
a monthly profile cut from 21 daily bars is mostly an assumption. `request.security_lower_tf`
hands the script each chart bar's smaller bars, about 250 to 450 of them to a period, and each
one's volume is spread evenly over the rows its range covers. Where TradingView has no smaller
bars that far back, or the chart's own bar is the smaller, the chart's bars are used. The VWAP
runs on the chart's own bars, as TradingView's does.

**Only the last two periods are gathered** (15 Dec, on request). The small bars are kept from three
periods and two weeks before the chart's last bar on: on the daily, the month, that is about 105
days, so AVGO's chart at 11 Dec keeps them from 28 Aug and November is whole. Before that every
period in the chart's history was gathered and thrown away a period later. `tools/vp-check.py`
checks the cut falls before the previous period began on every day from 2000 to 2030, for every
period, with weekends, a week shut and a 28-day month allowed for, and that two periods and two
weeks would do but one period would not. The intraday data itself is still requested for every bar:
Pine has no way to ask for less of it.

**The profile.** The period's range is cut into `Profile rows`, 50. The POC is the middle of the
fullest row. The value area grows from it one row at a time, taking whichever neighbour holds
more volume, the upper on a tie, until it holds `Value area, %`, 70. A level cannot be finer than
the range divided by the rows: AVGO's December, 300.75 to 353.22, has rows of 1.05.

**Kept off the pasted levels.** A profile level within the Fibonacci confluence distance of a
pasted line, 0.10 of a daily ATR, is named on that line's label, `· POC`, and draws no line of its
own, exactly as a fib does. The VWAP always draws, since it moves.

**The profile itself** is a switch, off as shipped: the current period's rows as bars growing
right from where the period began, the value area's in blue. The three levels say most of it, and
the chart already carries a plan.

**AVGO on the daily chart at the 11 Dec close**, from Yahoo's 30 minute bars, so TradingView's
will differ by a row here and there:

| | VAH | POC | VAL |
|---|---|---|---|
| December so far | 340.63 | 312.82 | 300.75 |
| November, dashed | 356.97 | 332.17 | 303.71 |

December's VWAP is 328.87 on the daily bars, its band 315.59 to 342.16. The close, 350.80, is
above the month's value and above its VWAP, a stretch over the band's top, which fits the plan's
own bias not to chase it there. November's POC, 332.17, sits 3 under the plan's 335 pullback buy,
and the band's top and December's VAH bracket 341. None of the six is within 1.93 of a pasted
line, so on that chart all six draw.

`tools/vp-check.py` ports the profile and the band and holds them to their definition: every
share lands in a row, the POC is the fullest row, the value area holds at least its share and
stopped as soon as it did.

### Swing-anchored VWAPs — who is winning since the turn

Added the same day, on request. A calendar VWAP forgets the swing on the first of the month. These
two start at a swing instead, and each is the average price paid by everyone who has traded since
it, weighted by volume:

| | | |
|---|---|---|
| `AVWAP from high` | pink curve | the average buyer since the last swing high. Under it they are losing, and a rally up to it meets their selling. Reclaiming it is what a recovery has to do |
| `AVWAP from low` | cyan curve | the average buyer since the last swing low. Above it they are winning, and a pullback to it is where they defend. Losing it says the bounce has failed |

Each is drawn as a curve from its anchor bar to the last bar, then a dotted stub to its label,
which carries the anchor's date. No bands: the two lines are the levels.

**The anchors are the Fibonacci layer's swings**, the major ones as shipped, a turn of 5 ATR, so
they hold still until price makes a new swing and never slide. The high is the major ladder's 0.
The low is the latest one: the confirmed swing low while a leg up runs, and while a leg down is
still falling its lowest low so far, since the low price is bouncing from is the one whose buyers
matter. `Anchored at the` switches to the recent swings, 3 ATR, which on a trending chart often
puts one anchor on the bar price is at; an anchor under 2 bars old is not drawn.

**How it is computed.** A swing is confirmed bars after it happened, so nothing can be summed
forward from it. The script keeps the running sums of price times volume and of volume for every
bar, and the VWAP from an anchor is the difference of two entries over the difference of two
others. It runs on the chart's own bars, typical price `hlc3`, the anchor bar included.

**AVGO on the daily chart at the 11 Dec close.** The anchors are the 495.00 high of 3 Jun and the
278.00 low of 25 Nov, the leg down from 495 not yet confirmed as over.

| | VWAP | against the plan |
|---|---|---|
| from the 3 Jun high, 134 bars | 361.85 | 8 under the 370 breakout. A daily close above 370 has also reclaimed the average buyer since the top |
| from the 25 Nov low, 12 bars | 324.22 | 1.78 under the 326 ✕ and beside the recent 0.382, 324.49. A close under the plan's stop is also a close under everyone who bought the bounce |

The close, 350.80, is between the two: above the buyers since the low, under the buyers since the
top. Neither number was fitted to the plan. That the stop and the breakout each have one beside
them is the plan's levels and the volume agreeing.

## Fast charts, 17 Dec

Asked for on Thu 17 Dec: the trendlines on the 5 and 15 minute charts came and went, and MU's levels
sat every $2 to $3 where larger chunks were wanted. The trendline code had not changed since 6 Dec;
it had always done this on a fast chart, and the daily charts' lines came and went as well. Three
changes, each replayed by `tools/fast-check.py` on the bars to the 16 Dec close. A **fast chart** is
one under `A fast chart is one under (minutes)`, **60** by default, the same line the volume
profile's Auto period draws between a day and a week. The settings are in the `Fast charts` group.

**The same day the larger chunks were taken back everywhere but MU** ("bring everything back except
mu"). The Fibonacci and Spacing rules below hold only on a fast chart of a ticker listed in `Larger
chunks on these tickers`, **MU** by default, comma-separated. On every other ticker the levels are
drawn exactly as before 17 Dec: the ladders in the chart's own ATR, every line on its own, the
VWAP's stub before the value area's lines and those in the order VAH, POC, VAL, and the
swing-anchored VWAPs on the major swings only. `tools/fast-check.py` replays TSLA's and QQQ's 15m
and finds every line as before, in the same order. **The trendline rules hold on every chart.**

**Trendlines.** Three things took a line away that was still good:

- **Its anchors aged out.** A line had to be anchored on one of the two latest pivots, so two new
  pivots that stayed clear of it removed it with nothing through it. The line drawn is now a
  candidate itself while it holds, a new one has to touch more pivots to replace it, and candidates
  are anchored on the three latest pivots.
- **The bar still trading broke it.** Recomputed on every tick, a line was gone the moment the live
  bar's body poked through and back the moment it closed inside. Only closed bars count now.
- **The reach was in the chart's own ATR.** Six ATR of a 5 minute bar is under half a day's range
  (MU's 5m ATR was 3.63 at the 16 Dec close, its daily 61.58), so a line price was still trading
  toward was dropped.
  Under 1D a line is now in play within 1.5 daily ATR as well, whichever is wider. On a daily chart
  that is the six ATR it always was.

The last 300 bars of each chart replayed as a live chart sees them, each bar in turn the one still
trading:

| chart | before: resistance / support drawn | came or went | now | came or went |
|---|---|---|---|---|
| MU 5m | 62% / 39% | 31 | 97% / 97% | 4 |
| TSLA 15m | 55% / 57% | 34 | 77% / 77% | 15 |
| QQQ 15m | 57% / 69% | 29 | 79% / 81% | 13 |

On the daily charts, two years to 11 Dec, no side is drawn on fewer bars than before: QQQ goes from
68% / 36% to 82% / 61%, TSLA 64% / 74% to 67% / 81%, NVDA 60% / 65% to 61% / 72%. Lines come and go
about as often there as before: QQQ 30 times before and 38 now, TSLA 47 and 44, NVDA 39 and 39. A
line that goes now has been broken by a closed bar, or left behind by price by more than the reach.

**Fibonacci.** Counted in a 5 or 15 minute chart's own ATR, a swing was a few hours of trade and its
ladder's rungs $2 to $4 apart: QQQ's 15m recent ladder at the 16 Dec close ran from 626.34 in the
last bar of 15 Dec to 641.92 the next afternoon. On a listed ticker under 1h, with `Their Fibonacci
swings in daily ATR` on (the default), the turns are counted in the day's ATR as of the day before,
and the ladders are the daily chart's, give or take where inside a day a turn is confirmed. With
QQQ on the list its 15m ladder runs from 606.23 on 20 Nov to 675.47 on 3 Dec, the one the video of
10 Dec drew, and its 0.382 and 0.5 are 649.02 and 640.85 to the cent, which fold onto the pasted
lines at those prices. QQQ is not on the list, so its 15m keeps its own ladder. A chart's history may be too short to
hold a major swing of five daily ATR; the swing-anchored VWAPs then anchor on the recent swings.

**Spacing.** On a listed ticker under 1h a computed line within `Computed lines closer than × daily ATR share one`,
**0.15** by default, of a line already drawn draws nothing of its own and is named on that line's
label with its own price: `797.08  VAH · VWAP 792.85`. The fold distance from a pasted line widens
from `fibConf` to the same 0.15 daily ATR. Pasted lines and triggers are drawn as they always were
and never merge with each other. The order the lines are placed in decides which one keeps its line:
pasted lines and triggers first, then the Fibonacci levels, the day's POC and then its value area's
edges, the previous day's in the same order, the VWAP and the AVWAPs last. The VWAP and the AVWAPs
are curves drawn in full whatever happens to their names, so they are the ones folded onto a fixed
line rather than a fixed line onto them. The lines labelled within the last 150 bars' range at the
16 Dec close:

| chart | a day's ATR | 0.15 of it | lines before | lines with the larger chunks |
|---|---|---|---|---|
| MU 5m | 61.58 | 9.24 | 15, from 748.10 to 811.11 | 5: 811.11, 797.08, 782.71, 770.36, 749.05, as drawn |
| TSLA 15m | 18.49 | 2.77 | 22 | 9, five of them pasted lines and triggers; not listed, so 22 |
| QQQ 15m | 17.20 | 2.58 | 18 | 8; not listed, so 18 |

QQQ's count before read 7 when this section was first written: the port then let the VWAP and the
AVWAPs fold onto pasted lines without the larger chunks, which the script never did. It holds them
apart now, and the count is 10. With QQQ listed, its pasted 634 would carry five folded names, the
VWAP and four profile levels, all within 1.72 of it. That is the chunk the setting makes; 0 turns
it off and the lines come back one by one. Since 17 Dec QQQ's chart holds the user's Friday map in
place of the video's block, 634 included, so the count is 16, and 7 were QQQ listed; the map's 650
and 640 then carry the recent 0.382 and 0.5, 649.02 and 640.85. The dashboard's `drawn` row counts a folded level under
`on levels` as before. The counts in the table take in the swing map of 17 Dec: before it they read
13 and 5 for MU, 20 and 7 for TSLA, 16 and 7 for QQQ.

### Fallback to the nearest swings, 22 Dec

Asked for on Tue 22 Dec, on NVDA: *"i need line on 5 min and 15 min intraday so it could fall back
to nearest swing points"*. NVDA fell from 243.37 on 6 Oct to 118.25 on 16 Dec and jumped 11.5% in
the two sessions after, and its fast charts went without a trendline on one side for hours at a
time: every line through the 10-bar swings had been closed through, or sat past the reach.

**On a fast chart** (under `A fast chart is one under (minutes)`, 60 by default, so the 5 and 15
minute charts and the 1, 3 and 30 as well), **where no trendline holds on a side**, the script
searches the nearer swings, by the same rules:

1. The swings are pivots of `…their pivot strength` bars either side, **3** by default, against the
   10 of the trendlines proper, and a line is anchored on one of their **10** latest (`FB_ANCH`).
2. **No line a closed body has gone through**, the same `Allow a breach of × ATR`, and scored by
   touches. A line price has already broken would say the wrong thing about which way it is
   going, so a side can still come up empty when every swing beyond price makes one.
3. Within the usual reach first. Only if that finds nothing, within `…and their reach after a gap,
   × daily ATR`, **3** by default: after an opening gap every line that holds can sit further off
   than 1.5 daily ATR. Tried in that order so the line drawn is the nearest one that holds rather
   than the one touching most swings. Searching the wide reach straight away put NVDA's 5m line a
   median 2.28 daily ATR from price against 0.82.

The fallback line is **thinner** (width 1 against 2), tagged `R near` or `S near`, with its channel,
offset to the furthest of the other side's near swings since its first anchor, dotted at width 1.
The dashboard's resistance or support row reads `…, near swings` and says why on hover. **The break
marks and the two trendline alerts stay on the trendline proper**: the fallback is searched on the
last bar alone, the one drawn, so it costs one search a tick, and has no history to mark breaks on.
It is let go the moment the side's trendline holds again. Off with `On a fast chart, fall back to
the nearest swings`.

`tools/fast-check.py` replays it on NVDA's 5 and 15 minute bars to 14:17 ET on 22 Dec, regular hours
and with extended hours (`fixtures/nvda_fast_dec22.json`), and on the MU, TSLA and QQQ bars of 16 Dec.
The last 300 bars of each, each in turn the bar still trading, bars per side:

| chart | resistance: trendline / near / after a gap | support: trendline / near / after a gap | empty before | now |
|---|---|---|---|---|
| NVDA 5m | 281 / 19 / 0 | 198 / 102 / 0 | 6% / 34% | none |
| NVDA 5m, extended hours | 285 / 15 / 0 | 239 / 61 / 0 | 5% / 20% | none |
| NVDA 15m | 240 / 60 / 0 | 181 / 87 / 32 | 20% / 40% | none |
| NVDA 15m, extended hours | 162 / 138 / 0 | 267 / 33 / 0 | 46% / 11% | none |
| MU 5m | 290 / 10 / 0 | 291 / 9 / 0 | 3% / 3% | none |
| TSLA 15m | 230 / 55 / 15 | 231 / 69 / 0 | 23% / 23% | none |
| QQQ 15m | 237 / 63 / 0 | 244 / 56 / 0 | 21% / 19% | none |

The trendline proper is drawn on exactly the bars it was before. The wider reach was needed on gap
days alone: NVDA's 15m on 17 Dec (open up 7.3%) and the morning after, and on 22 Dec (down 5.0%), and
TSLA's 15m on 7 Dec (down 9.7%). Over the seven charts, pivot strength 2 left a side empty on 4
bars and 5 on 3, and 5 needed the wider reach on 179 against 3's 47, so 3 is the default.

## Label collisions

### Short labels, the long notes on hover (12 Dec)

On request: the long notes did not fit, wrapped two and three lines tall, and pushed the labels
under them off their own lines. Every label is now one line:

| on the chart | on hover |
|---|---|
| `350.13  *** wkly containment DP`, a note of 26 characters or fewer, whole | nothing, the label says it all |
| `352.00  …`, a longer note | the note, word for word, with its stars and window |
| `362.45  ▲ → 378.12 / 398.12 / 417.83 / 433.16`, a trigger's targets | the time each target gives itself, then every call's own sentence |
| `Fib recent 0.236  support`, a fib's role in a word | the sentence: support, a close below is follow-through ▼ |
| `AVWAP from low 11 Dec 26` | its anchor price and which side of it the close is |

A note is never cut: it is either on the chart whole or on hover whole. `Notes on the chart up to`
sets the 26; 0 puts every note on hover, 200 brings them all back. `Wrap labels at` now ships at 0,
one line each; set it to 50 for the old wrapping. A fib or profile level folded onto a pasted line
adds its name to both the label and the hover.

Of the 126 pasted levels with a note, 102 are on hover and 24 stay on the chart. The longest label
is 45 characters. The furthest a label sits from its own line, in rows of text, wrapped against
one line each: TSLA 7.0 → 2.6, SPY 7.7 → 2.5, META 4.1 → 1.3, MU 2.3 → 0.7, AMZN 1.4 → 0.4. What is
left is levels that really are that close together, TSLA's 350.13, 348.23, 344.84 and 344.31 among
them, and they still stack in price order.

**Rows were measured on the bars in view from 12 to 15 Dec.** KO's daily, zoomed out to a year,
printed 94.67 over 94.39 and 90.58 over 90.45: the height of a row of text was taken from the last
100 bars, a third of what was on screen. Reading the chart's zoom fixed that, but it made the whole
script run again, every bar of it, whenever the chart was scrolled or zoomed. On 15 Dec it was taken
out on request, and rows were measured on the last 100 bars again. On 16 Dec TSLA's daily labels
printed into each other: its range over 100 bars is 297–430 and over 150 it is 297–453, so rows came
out about a sixth short. At the owner's word rows are now measured on the last 150 bars, the span
every level's line is drawn over. Zoomed far out, raise `Label spacing ×`: KO's year needs about 3. Pine cannot read the price scale either, so a scale
stretched by something other than the bars, a line far from price or another indicator, makes
rows taller than measured the same way. `Label spacing ×` scales the row, 1 as shipped, up to 4.

**A price axis dragged by hand is the case the script cannot see** (12 Dec). On QQQ's 4h chart
seventy bars were in view, spanning 120 points, and the axis had been stretched to show 42 of
them. Rows came out 54 pixels apart for text 20 pixels tall, so a dozen labels stood up to 100
pixels off their lines, every line itself in the right place. Two things answer it:

- **Each label has a leader.** Every line now ends three bars before its label and a thin line in
  the label's colour joins the two, flat where the label was not moved and slanted where the
  stack moved it. Whatever the axis does, a label points at its own line. The labels stand on the
  bar they always stood on.
- **`Label spacing ×` goes down to 0.1**, in steps of 0.05; it stopped at 0.5. The value that
  closes the stack up is the share of the bars' range the axis shows: 42 of 120 is 0.35 for that
  chart. Double-clicking the price axis puts it back on auto, where 1 is right.

### What the short names stand for, on hover (12 Dec)

On request: the short names were not remembered from one day to the next. Each now says what it
is when the pointer rests on it.

| on the chart | hover |
|---|---|
| `HH` `LH` `HL` `LL` `H` `L` at a pivot | higher high, lower high, higher low, lower low, each with "a swing high above the one before it" and its like; a first swing is a swing high or low |
| `VWAP week` | volume-weighted average price, the average price paid this week, each trade counted by its size |
| `AVWAP from high …` | anchored VWAP, the average price paid by everyone who traded since that swing, weighted by volume, and which side the close is on |
| `VAH` `POC` `VAL` | value area high and low, the top and bottom of the prices that held the set share of the volume (70% as shipped, read from the setting), and point of control, the price with the most volume |
| `PW VAH` and its like | the same, said of the previous day, week, month, quarter or year |
| `Fib major 0.618` | what the line is to the close, as before, then: Fibonacci retracement, 0.618 is 61.8% of the swing given back from its high, major is the larger swing and recent the latest |

A name folded onto a pasted level's label (`· POC`, `· Fib recent 0.5`) carries its words onto
that label's hover. A label that showed all of its text had no hover before; it now gets its own
words as one, so the folded name has somewhere to be explained.

On the dashboard the words are on each row's name: `fib` and `value` open with the same
explanations, the three rows that count in ATR say it is the average true range, the size of a
typical bar on this chart, `last signal` says `12b` is 12 bars ago, and `drawn` says what each
count is. A phone has no hover, so none of this replaces anything a label shows.

### Stacking

**Every price label sits in one column, number first.** They all start on the same bar, 20 bars
past the last candle, and every label leads with its line's price: `431.66  R` rather than
`R 431.66`, `415  ▲` rather than `▲ 415`. The prices therefore line up down the right edge. The
number is written by `addTag` itself rather than by each caller, so it is always the price of
the label's own line.

**Labels that would overlap are stacked, never moved sideways.** Overlapping labels form a group,
laid out one text row apart and centred on the average of their prices. A group that grows into
its neighbour absorbs it, and that repeats until no two groups touch. Order never changes, so a
stack reads top to bottom in the same order as its lines, and each label stays within a row or so
of its own line. On TSLA's 1h chart that moves six of 27 labels, each by under a point. On the
daily, the 14 levels between 394 and 448 have about 13 rows of room, so they become one evenly
spaced stack, and the furthest any label moves is 428.14, drawn at 422.75.

**Long labels wrap onto two or three lines.** A note on one line ran most of the way across the
chart. Now a label longer than `Wrap labels at` (default **50** characters) breaks at the spaces
between words, with the price leading the first line and the lines under it indented to start
beneath the words:

```
104.83  The August low, the all-time low of the
             short-lived stock. The objective, and the
             top of the 98.11 to 104.83 area
```

A note that would need more than `Lines per label, at most` (default **3**) is given longer lines
instead, so no word is ever dropped to keep a label short; the longest note in the plan (234
characters) reads on three lines of about 80. Labels of 50 characters or fewer, which is every
trigger label and the S, R and × tags, stay on one line. Set the width to 0 to put everything back
on one line. Pine cannot measure text, so the indent counts a digit as two spaces and anything
else as one, which is close to the chart font's proportions without being exact.

The stack gives each label as many rows as it has lines, so a three-line label pushes the next one
three rows down rather than one, and places the stack so labels sit as close to their own prices
as the room allows (the least-squares fit, which for one-line labels is exactly the old centring
on their average). The replay checks that the wrapping loses no word on any of the 110 labels the
plan draws, that no stack prints a label over the next, and that with every label on one line the
positions match the old stacking exactly. Wrapping does cost some distance on crowded charts: at a
row of 1.2% of price the furthest label from its line goes from 0.7 rows to 2.3 on MU and from
0.6 to 1.6 on MSFT, and stays put on TSLA, whose notes are mostly short.

**The row height is `(highest − lowest of the last 150 bars) ÷ rows`**, with rows 48 / 38 / 30 /
22 for Tiny / Small / Normal / Large text. It assumes the pane shows the last 150 bars, the span
every level's line is drawn over (100 until 16 Dec, which left TSLA's daily rows a sixth short). That is a proxy: Pine cannot read the pane's height in pixels,
and reading its zoom makes the script run again on every scroll (see How often the script runs),
yet those are what overlap actually depends on. Zoomed far out, stacked labels can touch: raise
`Label spacing ×`. Zoomed far in, a stack is spaced wider than it needs to be: lower it.

It replaced two proxies that both got this wrong:

- **The drawn span ÷ 12**, with a four-column sideways stagger. The span includes levels far
  off-screen. TSLA's runs from 231.16 to 557.42, which put the gap at 27 points on a 1h chart
  where one row of text is about 2 points tall. Nearly every label counted as a collision, and the
  labels were scattered across four columns 8 bars apart.
- **ATR**, which Scalp Levels uses. It shrinks relative to the pane on slow charts, and on 4h
  that sent its swing labels 21 bars right for prices that were never touching on screen.

## Which charts it draws on

**The whole board: only the tickers in the plan, TSLA, MSFT, META, MU, SPCX, GOOGL, AMZN, TSM,
PLTR, INTC, AMD, SNDK, AKAM, SPY, QQQ, NVDA, IWM, VIX and AVGO as shipped. The trendlines and the
Fibonacci layer: every chart, each on its own switch.** The trendlines, their dotted
channel and the triangles on closes through them are built from the chart's own pivots and ATR,
with nothing tuned to a ticker and nothing pasted, so they draw on any stock the script is added
to (asked for on 8 Dec). On a chart outside the plan that is all it draws: no pivot tags and no
computed levels, as asked on 6 Dec. The Fibonacci layer draws there too, on `Draw Fibonacci
levels` alone; since 11 Dec it no longer follows `Trendlines on every chart`. The dashboard says
`this chart  XYZ not in the plan: trendlines & fib only`, then the resistance, support and channel
rows exactly as a covered chart shows them, the `fib` row, then the ⓘ list. With one of the two off
it says `trendlines only` or `fib only` and leaves that one's rows out. A chart gets the rest the moment a `TICKER:` block for it goes into the
paste box; there is no other list to keep.

`Trendlines on every chart` (in the trendline group, default **on**) is that switch. Off, a chart
outside the plan stays blank, as it did from 6 to 8 Dec, and the dashboard shows only the
not-covered line and the ⓘ list.

The ⓘ row reads that list from the box with the same rule the parser uses (`planTickers()`), so the
dashboard and what gets drawn cannot disagree. The list is the visible text rather than only a
hover, because a phone cannot hover. A heading that happens to carry a colon is not a ticker: a
name has to be at most 12 characters of letters, digits and `._!`.

`Only draw on tickers in the plan` (in the plan group, default **on**) is the switch for the rest.
Off, every chart gets the whole computed swing structure, which is how the script behaved before
6 Dec.

The note under the ⓘ of `Show the dashboard` in the settings lists the same tickers, but an input's
tooltip has to be a constant, so it cannot read the box. **Add a ticker to the plan and add it
there too**; `tools/replay-swing-plan.py` compares the two and fails until they match.

## Pasted levels

Two formats. **Both draw on every timeframe by default**, because this script is read intraday as
well as on the swing charts — the name is just a name. Scalp Levels gates the same paste at 4h to
keep a hundred-point swing ladder off a 5m chart; that gate earned its place against a `^`swing
plan whose rungs crowded the intraday ladder. A published support-and-resistance list is a
different animal: its own labels say *session containment* and *intra-day containment*, and the
prices far from the open sit off-screen on a fast chart rather than cluttering it. `Show pasted
levels from this timeframe up` restores the old behaviour at 240.

**A published support-and-resistance list**, pasted as it comes. Open a block with the ticker and
a colon on its own line, then one price per line with the author's stars and note:

    TSLA:
    453.40 *  session containment
    428.14 ****  multi-week contain
    350.13 ***  wkly containment  DP

Anything that does not parse — the "Support and Resistance" heading, blank lines, your own notes —
is skipped, so the panel can go in whole without tidying it first. Keep colons out of note lines:
a colon is what opens a block.

**Strength is the star count, and it is drawn.** Width runs 1 to 3 and transparency fades with it,
so a `****` multi-week containment reads as the heavier line it is and a `*` minor does not
pretend to be one. `Draw list levels of at least this many stars` thins a twenty-odd price list
down to the ones the author marked as significant without removing anything.

**Colour is the side of the close: the bear case red, the bull case green** (11 Dec, on request,
on every chart). The video of 10 Dec reads a chart from its breakdown point: under it is bearish,
the levels a breakdown runs to; over it is what a bounce has to recapture before it turns bullish.
So a pasted level under the close draws **red** and one at or above it **green**, and the same
`levCol()` colours the triggers and the Fibonacci lines, so a fib and a pasted level at one price
never disagree. The breakdown point is then the first green level over a run of red. At the close
of Fri 11 Dec:

| | close | green, the bull case | red, the bear case |
|---|---|---|---|
| SPY | 705.29 | 708.87, ▲708.95, 713.97, 725.55, 729.10, 732.71 | ▼702.38, 701, 699, ▼696.49, 687.63 |
| QQQ | 640.57 | ▲640.85, 649.02 | 634, ▼632.68, 621.05 |
| NVDA | 127.53 | 129, 131, 133, ▲134.5 | ▼124.5, 113.4 |
| IWM | 263.25 | ▼265 (lost 10 Dec), 266 | 260 |
| VIX | 23.25 | 24, 26, 28.3, 31 | 22.8 |

QQQ's and NVDA's rows are the 10 Dec video's lines, retired on 17 Dec when the user's Friday maps
replaced them; the maps' lines take the same rule. SPY's ▼696.49 went on 22 Dec with its call, the
twenty-first retirement, and draws no line now.

Until 11 Dec the colours meant the opposite, red resistance above and green support below.
`Level colours` in the plan group (`Resistance above, support below`) restores that, and
`Bullish` / `Bearish` set the two colours. Trigger lines took the level colours too: the trigger
colour, amber, is left for a time window still open and the dashboard's bias and last-signal rows.
The trendlines keep their own resistance and support colours.

**The preferred side in colour, the other side gray (27 Dec).** A block can carry a line saying
which way the report leans, `prefer up` or `prefer down`, at the owner's word: "mark preferred
direction he mentions on stocks in color, and opposite direction in gray". Calls on the preferred
side keep the colours above. Calls on the other side draw gray: the trigger's dashed line, its label
and the arrow when a close fires it, and the trigger's hover says why ("Gray: the report prefers
▲."). The dashboard's bias row leads with "prefers ▲." or "prefers ▼." in green or red. Nothing else
changes: an off-side call still fires, starts its window and counts in the brief. A block with no
`prefer` line, or one naming neither side ("prefer sideways"), draws as before, and the line is
neither a level nor a call. `tools/swing_plan.py` reads it as `rules.prefer` (1, -1 or 0) and
`off_side()` mirrors the Pine's `offSide()`. Since 27 Dec ten of the eleven Market Leaders blocks carry
one: `prefer down` on TSM, `prefer up` on the rest. INTC's has none, the weekly reading it sideways.
TSLA's 28 Dec block carries `prefer down` since the same day, at the owner's word, for "all of this
bearish talk I've emphasized": its four calls up (above 397.30, 351.72 and 440.22 twice) draw gray.

**`auto`: computed levels beside the pasted ones (28 Dec).** A ticker with anything pasted drew no
computed levels, the house rule carried over from Scalp Levels. A block can now carry a line that is
nothing but `auto`, at the owner's word for MU: "can you make to be auto generated like on all other
stocks ? with major support and resistance levels from the video". That ticker then draws its pivot
clusters, the `×N` lines, as one with nothing pasted does, under the same settings (clusters within
`Cluster pivots within × ATR`, at least `Minimum pivots in a cluster`, at most `Most levels to draw`,
none beyond `Ignore levels further than × ATR from price`), drawn first, so the pasted lines still
draw in full. A cluster within half the chart's ATR of a pasted level or a trigger, or within the
fold distance where that is wider, is left to the pasted line, since a 5m chart's ATR is a few
dollars. With larger chunks the clusters fold onto each other as before, and the Fibonacci, profile
and VWAP lines fold onto them. `tools/swing_plan.py` reads the line as `rules.auto`, and
`tools/fast-check.py` models the clusters for a ticker that carries it. Only MU's 26 Dec block does.

A chart outside the plan draws the trendlines and the Fibonacci layer and, with `Only draw on
tickers in the plan` off, the clusters too, so `auto` gives MU what that setting gives any other
chart. Measured on Yahoo's candles at Monday's open, 744.30, not pinned in a fixture:

| MU chart | clusters drawn | why so few or so far |
|---|---|---|
| daily, 2 years | 360.79 ×2, 463.42 ×2 | only two clusters of two pivots within 8 ATR (439.60) of price, both from the spring's base |
| weekly, 10 years | 63.49 ×6, 49.91 ×5, 27.62, 31.63, 43.55, 83.83, 97.70 ×2 each | 8 weekly ATR is 978.72, which reaches back to the prices before 2026's run; nothing above 500 clusters |
| 5m, 16 Dec fixture | 775.01 ×4, 788.91 ×2, 799.35 ×2 | the day's VAH, POC, VWAP and VAL fold onto them |

**Minor levels are ticks, not lines.** On TSLA's daily the sixteen single-star minors, each drawn
across the last 150 bars, buried the candles and the trendlines between 350 and 453. A level rated
below `Full-width lines from this many stars` (default **2**) now draws as a short tick that ends
where its label starts, at the right edge. The label, price and note are untouched and sit where
they always did; only the line across the chart is gone. On TSLA that kept full lines for the two
`****` multi-week containments and the `***` weekly containment, and made all 16 single-star
minors ticks. (Until 11 Dec three of them, 432.42, 404.11 and 388.02, were also triggers and drew
full; those calls are retired.) The 16 were retired on 16 Dec, when TSLA's labels overlapped, so no
level in the plan is a tick now; the rule stands for any rated level pasted later. **Unrated levels keep their full lines.** A dash means the source gave no grade, so treating
it as minor would be inventing one, and it is why MSFT, META, MU, SPCX, GOOGL, AMZN, TSM, PLTR, INTC, AVGO, AMD, SNDK and AKAM look exactly
as before. The dashboard's `drawn` row counts the ticks separately (`N + 16 ticks` on TSLA until 16 Dec), and only full
lines count towards `crowded`. Set it to 1 for every list level as a full line.

**A `^TICKER: up | down` line** in the format Scalp Levels uses. The `^` is optional here.

Either way, pasted prices are drawn exactly as given: never rounded, reordered, clustered, merged
with the computed levels, or dropped for sitting a long way from the rest. They are data, not
candidates, and they go through none of the ranking or distance filters above.

**Computed levels stand down wherever something is pasted for that ticker** — the same rule as
`useAuto` in Scalp Levels, so a number the script worked out is never mixed in among published
ones. Trendlines are exempt, since no published list contains one, and so is the Fibonacci layer
(11 Dec, on request): dotted, tagged `Fib`, and never mixed into the pasted arrays.

**An unrated level is not a one-star level.** Where a source publishes prices without a star
panel, they go in with a `-` marker and come back with zero stars, drawn at base weight. Inventing
a rating is the same class of mistake as dropping a price, so the replay asserts that not one of
them acquired a star. The cost is that `Draw list levels of at least this many stars` hides every
unrated level at any setting above 0, which is why it defaults to 0.

The defaults carry nineteen tickers. SPY, QQQ, NVDA, IWM, VIX, SNDK and AVGO are in the second box
only. The Market Leaders tickers have their 6 Dec levels in the first and, since 27 Dec, their block
of the weekly for the week of 28 Dec, dated 26 Dec, at the end of the second, MU and AVGO among them;
the 19 Dec blocks went that day, as the 12 Dec ones had on 19 Dec. GOOGL's last first-box level went
the same day, read again on its weekly chart, so like AVGO it has only its second-box block. QQQ, SNDK and NVDA have only the user's Friday maps of 17 Dec, before them:

| ticker | source | levels | triggers |
|---|---|---|---|
| TSLA | Wicked Stocks, Fri 4 Dec 2026 (the panel), its commentary of Fri 11 Dec (levels) and its daily report for Mon 28 Dec (levels, calls and bias, written as short trading notes at the owner's word), which replaced the block of its 24 Dec review on 26 Dec, as that had replaced its 23 Dec report's, that its 21 Dec commentary's and that its 17 Dec review's | 3 star-rated left of the 19-level panel, its 16 minors retired 16 Dec + 2 unrated from the 4 Dec report + 1 unrated from 11 Dec + 10 unrated from 28 Dec | 8 |
| MSFT | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec | 13, all unrated: 6 from 6 Dec, 7 from 26 Dec | 5 |
| META | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec | 9, all unrated: 4 from 6 Dec, 5 from 26 Dec | 3 |
| MU | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec. The trading video and weekly of 12 Dec were retired 14 Dec and the user's trading plan of 14 Dec on 16 Dec, each at the user's request; on 28 Dec they came back at the owner's word and went again the same day, with 691.75 of 6 Dec, when the owner asked for the video chart's major levels and computed levels beside them: the 26 Dec block carries `auto` | 6, all unrated: 1255.00, 720.69 and 311.49 from 6 Dec, 962.90, 684.39 and 506.88 from 26 Dec | 2 |
| SPCX | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec | 10, all unrated: 7 from 6 Dec, 3 from 26 Dec | 3 |
| GOOGL | Wicked Market Leaders weekly for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec, and the weekly chart the user sent that day (two levels drawn, not spoken, one of them the 6 Dec first-box line it replaced) | 5, all unrated, from 26 Dec | 2 |
| AMZN | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec, and the weekly chart the user sent that day (two levels drawn, not spoken) | 9, all unrated: 2 from 6 Dec, 7 from 26 Dec | 2 |
| TSM | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer down`, second box, short notes), which replaced the 19 Dec block on 27 Dec | 6, all unrated: 2 from 6 Dec, 4 from 26 Dec | 3 |
| PLTR | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec, and the weekly chart the user sent that day (two levels drawn, the low 140s he spoke of) | 13, all unrated: 8 from 6 Dec, 5 from 26 Dec | 3 |
| INTC | Wicked Market Leaders weekly, 6 Dec 2026 (levels, first box) and for the week of 28 Dec 2026 (levels, calls and bias, second box, short notes, no `prefer` line: he reads it sideways), which replaced the 19 Dec block on 27 Dec | 9, all unrated: 4 from 6 Dec, 5 from 26 Dec | 3 |
| AVGO | Wicked Market Leaders weekly for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec, as that had replaced the user's update of 14 Dec | 7, all unrated | 5 |
| AMD | Wicked Market Leaders weekly, 6 Dec 2026 (levels and one restored call, first box) and for the week of 28 Dec 2026 (levels, calls, bias and `prefer up`, second box, short notes), which replaced the 19 Dec block on 27 Dec | 8, all unrated: 4 from 6 Dec, 4 from 26 Dec | 4 |
| SNDK | the user's Friday swing map of 17 Dec 2026 (levels, calls and bias, second box); the blocks of 8 Dec, from the user's daily chart of 4 Dec, were retired the same day at the user's request | 11, all unrated | 3 |
| AKAM | a trade plan the user sent, 8 Dec 2026; the other targets and the calls are Claude's | 10, all unrated: the plan's entry, stop and first target, and 7 candle prints | 4 |
| SPY | a trading video of Thu 10 Dec 2026 and the daily chart in it, entered 11 Dec | 8, all unrated: 6 fibs as printed, 701 and 699 as spoken | 3 |
| QQQ | the user's Friday swing map of 17 Dec 2026; the 10 Dec video's block was retired the same day at the user's request | 10, all unrated | 2 |
| NVDA | the user's Friday swing map of 17 Dec 2026; the 10 Dec video's block was retired the same day at the user's request | 13, all unrated | 2 |
| IWM | the same video, spoken, no chart | 2, all unrated | 1 |
| VIX | the same video, spoken, no chart | 5, all unrated | 0 |

The round trip of all nineteen is checked by `tools/replay-swing-plan.py`, down to the star counts
and the note text.

**Two paste boxes, because one Pine string holds at most 40,960 characters.** The first,
`planText`, is 35,263 characters with its thirteen tickers (35,680 as the source writes it, each
line break two characters, and 36,031 UTF-8 bytes), 86% of the limit in TradingView's Pine
documentation, 88% in bytes. It was 39,241 (97%) before the notes were shortened on 8 Dec, which
freed about 3,100; TSLA's 11 Dec block took about 2,350 of that back and the retirement the same day
returned about 530, leaving it at 38,088 (93%). So the second box, `Swing plan, more tickers`
(`planText2`), was opened on 11 Dec and **new tickers go there**. Retiring AVGO's 6 Dec read later
that day returned another 2,825 to the first box. The second holds 11,462 characters (11,662 UTF-8
bytes, 28%). The Pine reads the first box and then the second, a block ending where its box does. A
ticker can have blocks in both and gets all of them; a `bias` line in the second box replaces the
first box's, which is why the second box's video blocks for TSLA, META and AMZN carried none. The
Market Leaders blocks of 19 Dec carry theirs, AVGO's among them: since 11 Dec its only block is there. The replay fails if either box reaches the limit counted
any of the three ways. After the retirements of 12 Dec the first box held 24,600 characters, 60% of
the limit, and the second 27,649, 68%. With the comments out, later the same day, they hold 11,837
and 19,471 (see The size limit, below). After the 19 Dec weekly went in and the 12 Dec blocks
went, they held 9,504 and 16,586 (9,632 and 16,886 UTF-8 bytes), 23% and 40% of the limit. With
TSLA's 21 Dec block in place of its 17 Dec one they hold 7,751 and 16,586 (8,009 and 17,119 UTF-8
bytes as written), 20% and 42%. With TSLA's 28 Dec block and the leaders' 26 Dec blocks, in short
notes, they hold 8,156 and 15,391 (8,427 and 15,984 UTF-8 bytes as written), 21% and 39%. With the
six lines of the weekly charts, and GOOGL's first-box line gone, 8,052 and 15,824 (8,320 and 16,430),
20% and 40%. With MU's retired levels back, 8,366 and 18,125 (8,516 and 18,529), 21% and 45%; with
MU down to the video's major levels and `auto`, 7,973 and 15,829 (8,121 and 16,175), 20% and 40%.

**Notes are written short, with symbols.** Prices, call syntax and the TSLA star panel's printed
labels are untouched. Only the words around them are shortened, by `tools/shorten-notes.py`
(dry run, or `--apply` to write it into the Pine), over both boxes. It refuses to write if any line would lose or
change a price, marker or call, and the replay fails while any note is still in longhand, so a new
ticker's block is entered as given and then shortened by the tool:

| symbol | means |
|---|---|
| `▲ 141.87` / `▼ 238.79` | a close above / below it; `Daily ▲`, `wkly ▼`, `mthly ▲` name the timeframe of the close |
| `> 495.90` / `< 538.38` | trading above / below it, not a close |
| `99.25–101.04`, `3–5 wk`, `1–2 mo` | a range of prices or of time |
| `→` | leads to, from one price to another |
| `↑ 127` / `↓ 82–93` | up to / down to it |
| `✕` | the stop |
| `~2 wk`, `6¢`, `47%`, `5.5×` | about, cents, percent, times |
| `wk`, `mo`, `wkly`, `mthly`, `avg`, `ATH`, `HH/HL`, `w/`, `w/o`, `&` | the words they stand for |

A price range is already a band, so "the 82–93 band" (or zone, or area) is written `82–93`, except
in an aside after a comma. "The next stop" as a destination stays in words.
`▲` and `▼` stand only before a price or "the", so a close that names no level stays in words. A
number word right after a comparison stays a word ("the close below three weeks ago"), and a
comment line that would then begin with a digit, `<`, `>`, `▲`, `▼`, `↑`, `↓` or `✕` keeps its original wording.

**Everything the commentary names is entered, chart or no chart.** META's 327 is spoken as
long-term support where the market can be bought, with no decimals and no matching print on the
chart, so it goes in as `327`, a whole number, exactly as said. It was first held back as a
possible mis-hearing and added on 6 Dec on request.

**MU carried two spoken numbers that are not on its chart.** 727.08 was last week's close (retired
13 Dec, with 786.26, for the weekend video's 726.97 and 782.69), and 725 is
the channel top as the commentary recalls it from memory: "725 and change". It was entered as `725`,
the number said, its note saying it is not exact, and retired later on 13 Dec, 1.97 under the
video's 726.97 (`docs/levels_retired_dec13.txt`). The
yellow box reading 487.89 is the one number left out: it is the charting tool's cursor readout on
the channel line, never spoken and not a published level, and the replay asserts it stays out.

MU's first call also carries a condition the script cannot express: 786.26 is "in reach especially
if we open Monday above 720.69 or 691.75". Triggers here fire on closes, so it is entered as the
close above 720.69 that already happened last week, with the open condition kept in its note.

**SPCX is SpaceX.** The weekly chart prints 225.64 (the all-time high), 185.00 (that week's close),
165.15 (an arrow at the rising channel's lower line, which the sell signal came below the week of
October 26) and 104.83 (the August low, the all-time low). The commentary then moves to a second
chart that was not shared, and its numbers go in as spoken: 139.83 and 141.87, a zone that can
contain weekly buying; 98.11, the bottom of the 98.11 to 104.83 target three to five weeks out; and
180.97, the low 180s expected by the end of January after a close above 141.87. 141.87, 185.00,
225.64 and 104.83 each match a print in `public/bars/SPCX_*.json` to the cent.

**One number is given two ways.** The descending channel top is spoken first as 139.83 and later as
149.83, in the same breath as a close above 141.87 being "of course above" it. Only 139.83 fits
that, and the "upper 130s, low 140s" zone, so 149.83 is probably a slip. Both are entered as said,
and 149.83's note names the other; delete that line if it is the slip. The H, L and delta box at
the top left of the chart is the charting tool's readout for the last bar and is not entered.

**GOOGL is Alphabet's class A share**, the ticker on both charts. A GOOG (class C) chart does not
match it and stays blank; the two trade a little apart, so the levels would not carry across
anyway. The commentary's "lower 180s" is the three-year trend line the second chart prints as
181.70, so the call below 252.48 targets that number rather than the words. 363.23 is printed and
not discussed. 295.14 carries a call each way, sell below it for 252.48 and a close above it for
335.55, so it draws two trigger lines at one price. The call above 335.55 names a zone, the 450s,
entered as the word. The transcript garbles two numbers, an early "1 to be 248" (most likely 252.48)
and "3355" for 335.55, which is also said in full; neither adds a level.

**AMZN's 274.48 is the all-time high weekly close**, which the commentary names only as "the high
settlement price"; the chart prints it and `public/bars/AMZN_weekly.json` agrees (week of 3 Aug).
307.04 is printed on the second chart and not discussed. The transcript's "1184" and "30841" are
211.84 and 308.41, both printed. The readout boxes at the top left of every chart are the tool's
data for the last bar, and GOOGL's yellow box is its channel readout; none of them is entered.

**TSM is Taiwan Semiconductor's US listing.** The transcript garbles its first two numbers as "3D422"
and "3D546"; the charts print them as 384.22 (an arrow at the rising channel's bottom) and 385.46 (a
horizontal, the high of the low), the sellable resistance zone. 318.48 is the low settlement three weeks
ago, 290.82 an arrow at the former three-year channel top, and 456.96 an arrow at the descending channel
top. 191.44, the long-term channel bottom, is printed and not discussed. The yellow box reading 384.24
is the tool's channel readout and is not entered. There is no `public/bars/TSM_*.json`, so these are
the charts' prints, not checked against candles. The two calls below 384.22 give different times, so the
line reads `384.22 ▼ → 318.48 (1–2 wk) / 290.82 (3–5 wk)`.

**PLTR's horizontals all match its weekly candles to the cent**: 207.52 the high of the week of 3 Nov
2025, 184.45 the low of the week of 12 Oct (the low of the high), 167.13 the high of the week of 16 Nov
(the high of the low), 128.87 and 126.23 a high in June and a low in February (the commentary's "mid to
upper 120s"), and 66.12 and 63.40 the April and January 2025 lows, printed and not discussed. 147.94 is
an arrow at the descending channel top on one chart and a horizontal on the other; 109.02 an arrow at the
rising channel bottom. Two things are entered as said and flagged:

- **209.58** is called "the high settlement price on the weekly chart". In the candles it is the
  *high* of the week of 5 Oct; the highest weekly close is 209.05. The price is the one printed and
  spoken, so it stays.
- **127.94** is said once: 109.02 "within a couple of months of closing back below 127.94". It is on
  neither chart, 147.94 is said everywhere else, and the same sentence sets up both downside targets
  ("not only the mid to upper 120s … but ultimately 109.02") from the close below 147.94. It was
  entered as said at first, then **read as a slip on 6 Dec, on request**: the call moved to 147.94 and
  the 127.94 line was deleted. The call's note still says it was said as 127.94.

The close above 184.45 carries three calls (207.52 and 209.58 by the end of December, and the low 200s
within two to three weeks), so its line reads `184.45 ▲ → 207.52 / 209.58 (by 31 Dec) / low-200s
(2–3 wk)`, and the close below 147.94 reads `128.87 / 126.23 (2–3 wk) / 109.02 (≤2 mo)`. The low 200s is a zone in words, kept as `low-200s`.

**INTC's 84.75 comes from the chart, not the transcript.** The transcript reads "847838 subside
Fibonacci"; the weekly chart prints `84.75 = 3/8`, so the level is 84.75, the 3/8 upside Fibonacci.
The monthly chart adds 71.69 (the long-term rising channel top) and 41.76 (the former descending
channel top); both charts print 139.57, the A-B+A 26-year wave count, which is not discussed. Two
spoken numbers stay unsettled and are entered as said:

- **"1690"**, the channel top that is the aggressive up pivot through December and well into
  January, could be the monthly 71.69 or the weekly 60.90. Both are entered, so nothing is lost.
- **"5818"**, the former channel bottom pushed through last week without a close above it, is
  entered as 58.18. It is on neither chart, and the candles close last week at 58.51, above it.
  Last week did trade through 60.90 and close back below it, which fits the sentence better.

**AVGO's prints match the spoken prices once the decimals go back in.** 289.96 is the low of the
week of 30 Mar and 251.88 the high of the week of 16 Dec 2024. The commentary ties 251.88 to "the
settlement below this area a few months ago", underscored by a hold below 357.50; the call is put on
357.50, the level it says to sell, which also carries the close above for the 394.16 to 404.37 area
within a week, two at the most. This read was retired on 11 Dec, when the user's trade plan
replaced it; it is archived whole (see Retiring a plan).

**AMD's 382.61 is garbled four ways** (38261, 3D 261, 3261, 38.261) and printed on two charts as the
rising channel bottom. 606.00 is the low of the week of the high (5 Oct), "the low of the high". 267.07
is printed half under a yellow readout box; the candles have that week's high (27 Oct 2025) a cent
higher, at 267.08, and the printed number is what is entered. The close above 633.46 "over the next
month or so" is significantly bullish for Q1 but names no target, so it lives in the 633.46 note and
the bias rather than as a call.

**SNDK is the first block whose calls are not an author's.** The user sent the eight levels on a
daily chart of 4 Dec with no commentary and asked for a strategy, so the five calls and the bias are
Claude's, drawn on 8 Dec from those levels, the daily candles and their volume, and the block says
so. They are written on daily closes and carry no time, since no one named one. The levels are
entered as given and every one checks against the candles: 126.99 is the close of 29 Jul to the cent,
121.02 and 100.44 are the high and low of 5 Nov within six cents, 101.04 sits between the closes of
16 Nov and 3 Dec, and the 7 Dec low of 88.28 held six cents above 88.22. (It has held on closes
since, not intraday: 8 Dec traded down to 86.01 and 9 Dec to 87.79, and both closed back above, so
the call to 88.22 counts as reached on 8 Dec and the call below it has not fired.) The volume, fetched from
Yahoo for this because the bar files did not keep it then (the price job on `main` writes it as `v`
from the 8 Dec run on), agrees with the levels: 29 Jul and 5 Nov were
volume spikes (1.9 and 3.3 times the 50-day average), since 1 Oct the most traded price is 100 to
101 and the next most 88 to 94, and 121 to 127 is nearly empty. The calls follow from that: the
99.25 to 101.04 zone is the pivot (above 101.04 to 110.28, then 121.02, then through the empty pocket
to 126.99; below 99.25 to 88.22), and below 88.22 the next heavy volume is the February base, 72 to
81. **Three levels were then added from the volume, on request**, and each note opens "From the
volume, added 8 Dec": 106.48, the 4 Dec high where the break stopped (1.7 times average volume);
78.25, the point of control of the last twelve months' volume, which is also the 20 Nov low to the
cent; and 67.02, the 25 Nov low, sitting on the 30 Jan low of 66.62 made on the heaviest volume of the
year. The call below 88.22 now names 78.25 rather than the zone, and a close below 78.25 names 67.02.
This is the one block where computed levels sit beside pasted ones, and only because the user asked;
the replay checks that the three, and only they, carry the note.

**AKAM came as a trade plan, not a chart.** The user sent a long entry at 113.61 with a stop at
102.25 and targets at 10, 20 and 30 percent (124.97, 136.33, 147.69), asked whether it agreed with
the volume and the candles, and then for the chart with targets that fit. AKAM is not in the ledger,
so its candles and volume were fetched from Yahoo on 8 Dec for this, and the replay cannot check
them against `public/bars/`; every print was checked by hand that day. The entry, the stop and the
first target go in as given and their notes say "from the plan". 124.97 sits just under the summer
ceiling (125.23 to 128.46, the top of 25 Sep, the heaviest volume day of the year), so it stays.
136.33 is no level on the chart, so the second target is the 131.08 July high, and above that
almost nothing traded up to the May highs, so the third is 147.71, the close of the 8 May earnings
gap, two cents over the plan's 147.69. The stop agrees with the volume: the profile of the last
three months puts one at 103.95, the bottom of the 104 to 110.66 band, and 102.25 is just under it.
The plan's weakness is the entry, after a 47% run from the 5 Nov low with RSI at 71, so the block
adds 108.84 (the low of 8 Dec and of 26 Jun) as a better one, inside that band. The four calls are
Claude's, on daily closes, with no time: the entry to 124.97, then 131.08, then 147.71, and the stop
to 93.53, the top of the 82 to 93 band below.

## Trade hints — the report's own if-then calls

A daily report is mostly conditional: *close below this and expect that by Wednesday*. Each of
those is a trigger, and they go in as one line each, inside a ticker block:

    bias Bearish. Path of least resistance is down.
    < 404.11 => 388.02  Close below today and 388.02 is likely Tuesday or Wednesday
    > 432.42 => 453.40  1 percent violation threshold. Close above Tue or Wed, 453.40 by Friday

These three, and the other TSLA examples in this section, are from the 4 Dec report. They were
retired from the paste box on 11 Dec and are kept whole in `docs/tsla_plan_retired_dec11.txt`;
they stay here because they show the syntax well.

`<` means a close below it fires; `>` means a close above. The text after the target is kept whole
and becomes the arrow's tooltip, so the reasoning stays attached to the level instead of living in
a separate document nobody opens mid-session.

**On the chart**, triggers draw dashed and heavier than anything else, labelled with their
consequence (`404.11 ▼ → 388.02`). When a **day** closes through one, an arrow goes on the bar
that ends that day, with what it means on hover. The marker is **only the arrow**, sitting against the candle the way a
`plotshape` does; hover it for `▼ 139.83 → 104.83 / 98.11` and each call's own sentence under that.
On a 15m chart price crosses a weekly trigger again and again, and any text on the bar — first one
line, then a stack — ran each marker into the next until none could be read. The dashboard's
`last signal` row still shows the latest one in words. On history this marks where each call
would have fired — it is the report's own sentence placed where its condition came true, not a
prediction and not an entry.

**One price, several calls.** (The calls in this paragraph and the next were retired on 12 Dec; the
mechanism is unchanged, and MSFT's 428.40 now carries two calls the same way.) MSFT's report hangs three separate calls off a close below 448.98
— 428.40 on a Monday close, then 398.01 and 350.55 on a weekly close, one to three weeks out.
Drawn literally that is three identical lines and three stacked arrows at one price. Instead the
trigger draws **once** and names every target it leads to (`448.98 ▼ → 428.40 / 398.01 / 350.55`),
with each call's own sentence on its own line in the tooltip. The dashboard's next-up and next-down
rows list them the same way. The replay checks the collapse loses nothing: four rules become two
drawn triggers, and every one of the four targets is still named.

**A zone for a target.** Sometimes a call names a zone and no price. META's commentary says a close
above 679.60 points to the old structure "in the 780s, 810s", with the objective not yet mapped.
That goes in as the words, `> 679.60 => 780s-810s`, and draws as `679.60 ▲ → 780s-810s`. Picking a
number from inside the zone would put a level on the chart that nobody published, and dropping the
call would lose it. Either is worse than a label in words. A word target must contain a digit, so a
stray word after `=>` is still rejected rather than taken for a target. The zone draws no line of
its own and never fires anything: only the trigger price does.

**Only a daily close fires a trigger, on every chart (12 Dec, on request).** A call says *close
below 344.31* and means the day's close. Fired on the chart's own bars, a 1h chart drew an arrow
for an hour that closed under 344.31 on a day, 11 Dec, that traded 343.60 and closed 349.17 above
it. Now every chart reads the same daily closes, from the daily chart, and fires on the same days:

| chart | where the day's close is read | where the arrow goes |
|---|---|---|
| under 1D | the bar that ends the day, once it has closed | on that bar |
| under 1D, the day ending between bars (a half day, a gap) | the first bar after it | back on the day's last bar |
| 1D | the bar, once it has closed | on that bar |
| over 1D | each day inside the bar, as it closes | on the bar holding the day |

Nothing fires on a bar still open, so a live 5m chart shows no arrow until the last bar of the
session closes, and a live daily bar none until the close. The time windows start at the day's
close on every chart, so a window reads the same on the 1h and the weekly. On an intraday chart
the day's close is the daily bar's as the last bar of the session closes; the official closing
print can land a few cents from it, which only matters for a close within cents of a trigger.

Each trigger fires once and then stays quiet until a daily close has moved `Re-arm after a daily
close this far away` (default **0.75**) daily ATR away, so every chart re-arms on the same day too.
Without that, closes either side of 404.11 day after day print an arrow each and bury the one that
mattered. Same idea as the re-arm on Scalp Levels' rejection warnings. A target counts as reached
on a day after the day that fired it, on every chart. A weekly or monthly chart reads the days
inside each of its bars for this, the same way it reads their closes, so a fire on Tuesday and a
target reached on Thursday is `target hit` there too. (Until the review of 12 Dec it read its own
bars, and that target showed as open, then missed, unless the next week reached it again.)

**Trigger lines are not timeframe-gated.** The pasted lists are, at 4h and up, because a swing
ladder is noise on a 5m chart. A trigger is a price to watch on any chart — 404.11 and 388.02 are
inside a single day's range — so the lines draw everywhere; only the arrows wait for the day. Where a trigger sits at exactly the same price as a
level in a pasted list, only the trigger draws: it carries strictly more information, and two
lines at one price is just a thicker line.

### Time windows — when a call says it should play out

Most calls give themselves a time: *388.02 is likely Tuesday or Wednesday*, *a three to five week
sell signal*, *the low 180s by the end of January or sooner*. That goes in as a tag straight after
the target:

    < 388.02 => 350.13 @1-2w  Close below over 3 to 5 days and 350.13 is expected within 1 to 2 weeks
    > 141.87 => 180.97 @2027-01-31  Close above 141.87 ... by the end of January or sooner

| tag | means | shown as |
|---|---|---|
| `@1-2d` | one to two days after the close that fires it | `1–2 d` |
| `@2-3w` | two to three weeks | `2–3 wk` |
| `@2-3m` | two to three months (a month is 30.44 days) | `2–3 mo` |
| `@1w` | within a week: a single number is an upper bound | `≤1 wk` |
| `@2027-01-31` | by that date | `by 31 Jan` |

The time shows beside the target wherever the target does: the trigger's label, the arrow's
tooltip, the dashboard (`104.83 / 98.11 (3–5 wk)`). Where calls at one trigger give different times,
each time is said once after the run of targets that share it: `428.40 / 398.01 (1–3 wk) / 350.55`,
`128.87 / 126.23 (2–3 wk) / 109.02 (≤2 mo)`. Once the trigger **fires**, a
shaded box goes on the target price across the window: the trigger colour while it is open,
**green** when price trades through the target, **gray** if the window closes first. Windows are
calendar time, counted from the **close** of the firing bar (a weekly close is Friday, not Monday's
open).

The box carries no text. Its words go on the label at the target's price, right after the price:
`104.83  target (3–5 wk)  The August low…`, then `target hit` or `target missed`. A target that is
also a trigger carries them on the trigger's label (`388.02  target (1–2 d)  ▼ → 350.13 (1–2 wk)`),
and one with no row of its own gets a row saying only that. The box used to carry `104.83  3–5 wk`
itself, and sat out in the future exactly where the long notes run: on SPCX's 1h the 104.83 note
printed straight through it. A dotted line also ran from the bar that fired to the box, and across
the empty side of the chart it read as one more trendline; the arrow on that bar already marks it.

`Start the clocks from` (default **30 Nov 2026**, the week these calls were made) stops a close
through the same price *before* anyone made the call from opening a window: that would grade the
author on a call they never made. Its arrow still shows. Move the date forward when the plan is
replaced with a new week of calls.

**A block can give its calls their own day** (12 Dec, on request), because one date cannot be
right for calls made a week apart. A line of its own above the calls says when they were made:

    AMD:
    from 2026-12-12
    > 519.56 => 606.00 @3-5w  ...

It covers every call after it in that block, and a block without one answers to
`Start the clocks from` alone. Three things follow, all on **the first session on or after that
day**. Days the market is shut never count: a call dated Sat 12 Dec starts on Mon 14 Dec.

- A close through the trigger before the call's day still draws its arrow and starts no clock.
- The trigger is ready again that session, whatever it did before. PLTR closed above 184.45 on
  9 Dec and went quiet; the 12 Dec call on 184.45 fires on the next close above it all the same.
- A call whose trigger the close is **already through**, the session before and that session
  both, is **in force as made**: the *holding above 382.61* kind. Nothing crosses, so there is no
  arrow, and its clock starts at that session's close. Without this a trigger fires only on a close
  *through* its price, and such a call never fired unless price first went back.

A trigger's label reads `▼ in force → 291.48` while its call is running, the close is still
through the trigger and a target is still ahead, whether it began on a cross or in force. A chart whose history begins after
the call's day cannot tell how the call stood then, and starts nothing for it. A mistyped tag opens no window rather than a guessed one, and
the replay checks that every tag parses to the time its call's words give.

How each call's words became a tag, so any can be corrected:

| call | words | tag |
|---|---|---|
| TSLA > 397.30 → 424.85 | a settlement today above 397.30 for you to go long on a three to five day basis to 424.85, up to 440.22 | `@3-5d` |
| TSLA < 382.29 → 367.51 | if we do close today below 382.29, I would expect 367.51 within one to three days | `@1-3d` |
| TSLA < 367.51 → 348.23-349.25 | closing below 367.51, another three to five day sell signal into this upper 340s | `@3-5d` |
| TSLA > 351.72 → 424.85 | coming off of the upper 340s we can round up into the 420s again within three to five weeks | `@3-5w` |
| TSLA < 351.72 → 297.38 | closing below the upper 340s over the next few weeks, within two or three weeks a return to that July 297.38 low | `@2-3w` |
| TSLA < 351.72 → 266.70 | a one to two month target if we were to close this week below 351.72 | `@1-2m` |
| TSLA > 440.22 → 498.83 | over the next week, two or three a settlement above 440.22, within a couple of months 498.83 | `@2m` |
| TSLA > 440.22 → 550s | I would consider that a three to five month objective were we to close above 440.22 | `@3-5m` |
| MSFT > 453.76 → 505.49 | holding above 453.76 and again above 461.46, the low 500 region over the next three to five weeks, by the end of February at the latest | `@3-5w` |
| MSFT > 505.49 → 555.45 | if we can close above 505.49, the 555.45 high area again within another three to five weeks | `@3-5w` |
| MSFT < 453.76 → 428.40 | near term within one to three weeks, the 428.45, its Fibonacci again | `@1-3w` |
| MSFT < 453.76 → 398.01 | this upper 390s within a couple of months | `@2m` |
| MSFT < 453.76 → 350.66 | the 350.66 formation within two to three months of closing this week back below 453.76 | `@2-3m` |
| META > 679.60 → 796.25-809.73 | the range that begins at 796.25 and ends with this rising channel top at 809.73, our three to five-week objective | `@3-5w` |
| META > 809.73 → 950s-960s | a long-term channel top presently in the 950s, 960s and climbing, our next two to three month target | `@2-3m` |
| META < 679.60 → 508.92-549.97 | within two or three months, the zone of long-term support that begins at 549.97 and this horizontal 508.92 | `@2-3m` |
| MU > 720.69 → 962.90 | 962.90 still in play by the end of January, holding above 720.69 | `@2027-01-31` |
| MU < 684.39 → 506.88 | over the next three to five weeks play the short side back to 506.88, the upper 400s later in the month | `@3-5w` |
| SPCX > 146.57 → 182.49 | by the end of January we can find ourselves at 182.49 | `@2027-01-31` |
| SPCX < 146.57 → 132.37 | 132.37 would be in reach within three to five days | `@3-5d` |
| SPCX < 132.37 → low-100s | a three to five week sell signal back into the low 100 region | `@3-5w` |
| GOOGL > 296.46 → 326.61 | with a settlement above 296.46, within about three to five weeks this descending channel top at 326.61 | `@3-5w` |
| GOOGL > 326.61 → 450s | within, let's just call it six months or so, presently in the 450s and climbing | `@6m` |
| AMZN > 262.48 → 286.89-292.37 | by the end of January, I suspect, we'll push into this mid-280s, low 290s | `@2027-01-31` |
| TSM > 318.48 → 385.43 | a two to three week, three to five week timeframe, two-sided between 318.48 and the mid 380s | `@2-5w` |
| TSM < 318.48 → 292.79 | if we close below 318.48 this week, that opportunity will come next week | `@1w` |
| TSM > 385.43 → 446.79 | a one to two month target, could play out within three to five weeks, by the end of February or sooner | `@1-2m` |
| PLTR > 209.58 → 231.74 | if we do close above 209.58, this 231.74 formation becomes a two to three week objective | `@2-3w` |
| PLTR > 209.58 → 259.65 | within two to three months of closing above 209.58 | `@2-3m` |
| PLTR < 202 → 167.13 | I wouldn't be surprised to see 167.13 within three to five weeks of doing so | `@3-5w` |
| INTC > 66.75 → 97.88 | closing above 66.75, expect 97.88, this descending channel top, within one to two months | `@1-2m` |
| AVGO > 382.96 → 495 | what I anticipate within two or three months, 495 even | `@2-3m` |
| AVGO > 382.96 → 544.38 | within three to five months, this 544.38 channel top | `@3-5m` |
| AVGO < 382.96 → 345.74 | if we close below 382.96 this week, expect 345.74 within one to two weeks | `@1-2w` |
| AVGO < 345.74 → 251.88 | by the end of February we could find ourselves in the low 250s | `@2027-02-28` |
| AMD > 382.61 → 514.29 | should test it over the next week or two (the 6 Dec call, restored 12 Dec) | `@1-2w` |
| AMD > 530.10 → 625.11 | if we close this week above 530.10, I would expect that 625 area within about two to three weeks | `@2-3w` |
| AMD > 530.10 → 721.70 | closing above 530.10, the 720s and climbing: I'm going to call that a two to three month likelihood | `@2-3m` |

TSLA's 11 Dec, 14 Dec, 15 Dec and 16 Dec calls had their own tags, and they are in
`docs/tsla_plan_retired_dec13.txt`, `docs/tsla_plan_retired_dec15.txt`,
`docs/tsla_plan_retired_dec16.txt` and `docs/tsla_plan_retired_dec17.txt`. Its > 397.30 of 17 Dec,
for 420.17-435.58, names no time, as on 16 Dec. 25 Dec, the end of next week, is Christmas, so Thu
24 Dec is the last session either call dated that day can be met on.

The rest name no time and carry no tag. AVGO's three timed calls of 6 Dec (`@1-2m`, `@2w` and
`@2-3w`) went with its retirement on 11 Dec, and its two of 12 Dec (`@2-3m` and `@3-5m`, > 390.43 for
495 and the 550s) with that block on 14 Dec. MU's one of 12 Dec (`@2027-01-31`, > 752.30 for 992.50
by the end of January) went with its block the same day. Each archive keeps its tags, as
`docs/market_leaders_calls_retired_dec12.txt` keeps the 30 tags of the 6 Dec calls retired on 12 Dec (one of them, AMD's `@1-2w`, is back in the box)
and `docs/market_leaders_retired_dec19.txt` the 25 tags of the 12 Dec calls retired on 19 Dec, and
`docs/market_leaders_retired_dec27.txt` the 21 of the 19 Dec calls retired on 27 Dec.
META's 950s-960s, SPCX's low 100s and GOOGL's 450s are zones in words, so they get the
time on their label and no box: there is no price to put one on. AMZN's 310.47 above 292.37, INTC's
mid 80s to mid 90s ("within several months") and 41.76 ("within several weeks"), AVGO's 289.96 and
AMD's 267.07 name no time and carry no tag.

## The dashboard

Sixteen rows, answering where we are and what happens next either way.

| row | what it tells you |
|---|---|
| structure | up / down / range, from the HH-HL-LH-LL reading |
| bias | the `bias` line from the paste, verbatim |
| next up | the nearest up call above the close: its price and every target it leads to |
| next down | the nearest down call below the close, the same way |
| last signal | which trigger last fired, and how many bars ago |
| key pivots | the levels rated at or above `Key pivots: at least this many stars` |
| swing high / swing low | the most recent confirmed pivots |
| resistance / support | the trendline's value now and its distance in ATR |
| channel | width, in price and in ATR |
| fib | the nearest Fibonacci levels either side, `▼ lost` when the one above was lost lately; the anchors on hover |
| map | the swing map's decision and its first target either way, coloured by the side of the decision zone price is on; the swing and the whole plan on hover |
| value | the period, and where the close sits against its value area and its VWAP: `month · above value · above VWAP`. Every level of both periods on hover |
| drawn | the crowding check, flagged past 20, with the Fibonacci lines, the swing map's, the profile's levels and the swing-anchored VWAPs counted after a `+` |
| ⓘ | last row: the tickers the plan covers, read live from the paste box; the full note is on the cell's hover |

### Making it readable

Three settings, because the first two pull against each other and the right answer depends on the
screen rather than on the script.

`Text size` sets the dashboard (Tiny / Small / Normal / Large, default **Normal**) and
`Chart label text size` sets the price labels, pivot tags and trigger arrows (default **Small**).
Bigger text is wider text, so `Trim values to this many characters` (default **24**) is what keeps
the table narrow: a value past the limit is cut with an ellipsis and the **whole** value is on the
cell's hover, so trimming never costs information. Row labels are terse for the same reason.

The two trendline break markers stay at `size.tiny`. `plotshape` takes a compile-time constant for
its size, so an input cannot drive it — and they are triangles rather than text.

### Retiring a plan

The `^TSLA` swing plan of Mon 30 Nov was retired from this script on 6 Dec, replaced by the Wicked
Stocks framework. It was removed because it was the bulk of the crowding, not because it looked
stale — the distinction matters, and the project rule is that a plan stays until it is replaced.

The order is: **archive first, then remove, then say exactly what went.** All 20 prices are in
`docs/tsla_swing_plan_retired_dec06.txt`, restorable by pasting one line back. The replay asserts
the archive holds all 20 to the cent, so the retirement cannot quietly lose a price.

Scope was deliberately narrow: removed from **this script only**. Scalp Levels kept its copy until
its own full reset later the same day; that is Scalp's record and is no longer checked from here.

| | before | after |
|---|---|---|
| horizontal lines on TSLA | 45 | 25 |
| closest pair of drawn lines | 0.02 | 0.65 |

The 0.65 is 428.14 against 428.79 — two different channel tops, not a duplicate. Everything that
was genuinely stacked (354 on 354.02, 428 on 428.14, 360 on 359.86, 445 on 445.27) is gone.

**The second retirement, 11 Dec.** Once the 11 Dec commentary was in, eight TSLA lines from the 4 Dec
report were retired at the user's instruction, archived first in `docs/tsla_plan_retired_dec11.txt`:

| line | why it went |
|---|---|
| bias Bearish … hold for the lower 350s | played out, 350.13 traded on 9 Dec; the 11 Dec bias replaces it |
| < 404.11 → 388.02 | fired on the 7 Dec close of 368.12, the gap having already taken price through 388.02 |
| < 388.02 → 350.13 | fired on the same close; 350.13 reached 9 Dec |
| < 350.13 → 270.88 | fired on the 9 Dec close of 349.02; replaced by the close below 344.31, with 270.88 by end of February |
| > 432.42 → 453.40 | never fired, and its window, the week of 30 Nov, has passed |
| > 428.79 → 498.83 | never fired, and not repeated on 11 Dec |
| 428.79, the weekly channel top | now quoted at 433.16 |
| 352.71, the weekly two-thirds speed line | now quoted at 344.31; a rising line cannot fall 8.40 in a week, so it was redrawn |

The 4 Dec star panel stays, as do 557.42, 498.83, 270.88 and 231.16. 498.83's note still names
428.79, as the report wrote it. The replay checks the archive parses back into the same two
levels, five calls and bias, and that none of the eight is still in the box.

**The fourth retirement, the Market Leaders calls, 12 Dec.** Once the Market Leaders weekly of
12 Dec was in, the 6 Dec calls and bias of ten tickers were retired at the user's instruction, 50
lines with the comment that headed each, archived first, verbatim, in
`docs/market_leaders_calls_retired_dec12.txt`, which gives the reason for each line against the
candles of the week of 7 Dec. In short:

| ticker | what the 6 Dec calls did | what replaced them |
|---|---|---|
| MSFT | < 448.98 fired on 10 Dec and on the weekly close of 439.91, 428.40 not reached; > 495.90 never fired | short below 453.14 for 350.60 by end of Q1, < 428.40 → 398.01, > 477.83 → 550s |
| META | > 640.70 → 679.60 played out on 11 Dec; > 679.60 fired that close; < 509.77 never fired | > 679.60 → 805.45 in 2–3 mo, > 691.52 → 790s-800s |
| MU | > 720.69 → 786.26's week passed short of it (high 776.73); the rest never fired on a weekly close | > 752.30 → 992.50 by end of Jan, retired 14 Dec with its block |
| SPCX | > 141.87 fired on the 11 Dec close of 144.76; the < 139.83 targets were not reached | > 137.34 and > 151.54 → low-180s, < 137.34 → 104.83 |
| GOOGL | < 295.14 fired before 6 Dec, 252.48 not reached; the rest never fired | < 292.63 → 252.95, > 292.63 → 332.57, < 252.95 → low-180s |
| AMZN | none fired | > 271.10 → 283.59 / 291.88, > 291.88 → 309.10, < 239.45 → 212.41 / 199.43, and holding > 239.45 → 309.10 |
| TSM | below 384.22 all week, 318.48 not reached; > 385.46 never fired | < 384.82 → 291.48, < 291.48 → 192.10, > 385.46 → 453.57 |
| PLTR | > 147.94 fired the week of 23 Nov, low 200s not reached; > 184.45 closed above on 9 Dec but not on the week; < 147.94 never fired | > 146.89 → low-200s, > 184.45 → 207.52 / 209.58, < 167.13 → 146.89 / 143.49, < 143.49 → upper-120s / 109.13 |
| INTC | > 60.90 closed above on 1 and 3 Dec, not on the week, targets not reached; < 60.90 → 41.76 not reached | < 56.94 → 51.28 / 41.76, < 51.28 → 41.76, > 60.12 → 84.75 / 102.21 |
| AMD | none fired since 6 Dec; 514.29 not reached | < 387.88 → 267.07, > 519.56 → 606.00 / 630.67 |

Every 6 Dec level stayed in the first box at that point, notes unchanged (23 of them went later the
same day, the sixth retirement below), and a price already there is not entered
again in the second (428.40, 398.01, 679.60, 640.70, 720.69, 104.83, 141.87, 181.70, 385.46, 167.13,
184.45, 207.52, 209.58, 84.75, 41.76, 606.00, 267.07). Some
of those notes still name the retired calls, as the reports wrote them. Two retired calls have no
successor, which is worth knowing: GOOGL's > 335.55 → 450s (the 12 Dec commentary calls a close
above 332.57 a long-term buy signal and names no target) and TSM's < 384.22 → 318.48 (not repeated).
MU's < 538.38 → 311.49 also has none: the 12 Dec commentary gives MU no sell call. AMD's
> 382.61 → 514.29 had none either, the 12 Dec commentary seeing trade inside 387.88–519.56 through
January instead, and **the user asked for it back the same day**: it is in the first box again,
exactly as it stood, in an AMD block of its own with no bias line, and its archived line stays as
the record. The replay checks
each ticker's levels from both boxes, the new calls and their tags, and that no retired trigger is
left.

**The fifth retirement, AVGO's trade plan, 12 Dec.** With the Market Leaders weekly of 12 Dec in,
the user asked for AVGO to be replaced with that plan. The trade plan as it stood after its two
trims, its 7 levels (410, 400, 392, 380, 370, 335 and 326), its 6 calls, its bias and its three
comments, went to `docs/avgo_plan_retired_dec12.txt` first, verbatim, and left the second box. At
the 11 Dec close its ▲ 335 had fired on 1 Dec and again on 11 Dec, the ▼ 326 on 4 Dec, and nothing
else; 370 was not reached (high 353.22). AVGO's block is now the commentary's: 495, 407.55, 390.43,
353.58, 289.96 and 228.87, five calls and its bias. 495 and 289.96, the 3 Jun high and the 30 Mar
low, are spoken prices again, so they are levels; they are also the major fib ladder's ends, which
the fib layer still draws. The replay checks the archive parses back into the 7 levels, 6 calls and
bias, that the risk multiples its notes quote are the arithmetic, and that none of its 14 lines or
its comments is left in a box.

**The sixth retirement, last week's readings of the same lines, 12 Dec.** The setup review of
12 Dec found the chart drawing one line twice on nine tickers: the 6 Dec levels had stayed in the
first box when the 12 Dec blocks went in, and 23 of them are a sloped line or a zone the 12 Dec
commentary read again a week on, a few cents or a few dollars away, the older one's note often
naming a call retired the same day. They are levels the user gave, so it was asked first, and the
user said to retire them. All 23 went to `docs/market_leaders_levels_retired_dec12.txt` first,
verbatim, each beside the reading that took its place, and then left the first box:

| ticker | 6 Dec reading, retired → 12 Dec reading, in the second box | moved in the week |
|---|---|---|
| MSFT | 451.13 → 453.14, 448.98 → 450.58, 350.55 → 350.60 | +2.01, +1.60, +0.05 |
| MU | 996.38 → 992.50, which went with its block on 14 Dec | −3.88 |
| SPCX | 139.83 → 137.34 | −2.49 |
| GOOGL | 335.55 → 332.57, 295.14 → 292.63, 252.48 → 252.95 | −2.98, −2.51, +0.47 |
| AMZN | 308.41 → 309.10, 281.94 → 283.59, 238.79 → 239.45, 211.84 → 212.41, 198.29 → 199.43 | +0.69, +1.65, +0.66, +0.57, +1.14 |
| TSM | 456.96 → 453.57, 384.22 → 384.82, 290.82 → 291.48, 191.44 → 192.10 | −3.39, +0.60, +0.66, +0.66 |
| PLTR | 147.94 → 146.89, 109.02 → 109.13 | −1.05, +0.11 |
| INTC | 104.37 → 102.21, 60.90 → 60.12, 58.18 → 56.94 | −2.16, −0.78, −1.24 |
| AMD | 633.46 → 630.67 | −2.79 |

The pairing is read from the notes and from the way each line slopes; the commentary does not
state it. The least certain are MSFT's 448.98 and 451.13, SPCX's 139.83 and INTC's three, the
widest pair being INTC's 58.18 and 56.94, 2.13% apart. AMD's 382.61 and 514.29 pair with 387.88
and 519.56 the same way and stay: the 6 Dec call above 382.61 for 514.29, put back at the user's
request, stands on them. Every other 6 Dec level stays, its note unchanged, and eight of those
notes still name a retired reading, as the reports wrote them: MU 786.26 (996.38), SPCX 149.83
(139.83), TSM 385.46 and 318.48 (384.22), PLTR 128.87 (147.94) and INTC 84.75, 71.69 and 41.76
(60.90). The chart comments in the first box still describe the 6 Dec charts, retired prints
included. No call changes: none of the 23 was a trigger or a target of a call still in a box. The
replay checks that the archive holds the 23 lines in the order they stood, that none is left in
either box, that each 12 Dec reading is a level in the second box, and that AMD's two stay.

**The seventh retirement, TSLA's 11 Dec calls, 13 Dec.** The Wicked Stocks TSLA commentary for
Mon 14 Dec came in as a pasted transcript, and the user said to enter it: a block dated 2026-12-14
in the first box with its bias, eight levels and nine calls, the 11 Dec bias and calls retired, and
the three lines it read again drawn sloped. 13 lines and the 11 Dec block's date line went to
`docs/tsla_plan_retired_dec13.txt` first, verbatim, with why each went against Fri 11 Dec's candle
(343.60–352.95, close 349.17):

| line | why it went |
|---|---|
| bias Sitting just above support … | replaced by the 14 Dec bias |
| > 362.45 → 378.12, 398.12, 417.83, 433.16 | never fired. The go-long close is now 352.94, Fri's high, for 376.79 in 3–5 d, 397.30 in about 2 wk and 420.17 in 3–5 wk |
| < 344.31 → 321.46, 297.83, 270.88 | never fired. The close that ends longs is now 345.34, the rising two-thirds speed line, for 321.71 by Fri 18 Dec, 297.38 in 2–3 wk and 269.49 by the end of Feb |
| > 344.31 → 417.83, 433.16 | in force from the 11 Dec close, neither target reached; the same long now holds above 345.34 |
| 344.84, 321.46, 270.88 | read again at 345.34, 321.71 and 269.49, and now each new level's `was` line |

His fibs moved because Friday's low did: 343.60 to the 3 Dec high 430.50 puts the 0.382 at 376.80
and the 0.618 at 397.30, where Thursday's 345.75 put them at 378.12 and 398.13. The judgement calls,
each also in `docs/plan_notes.txt`:

- **420.17 is not paired with 417.83.** He calls 420.17 the former two-year channel bottom, but the
  4 Dec panel rates 417.83 **** and the 4 Dec note reads it as a true horizontal, so 420.17 is
  entered flat beside it. His call above 345.34 says 417.83 and to call it 420 and change, so it
  targets 420.17.
- **270.88's `was` line is dated 7 Dec**, the Monday of the weekly bar he read it on, not 11 Dec. A
  weekly line steps once a week. Dated 7 Dec it falls 1.39 a week and meets 231.35 on 25 Jun 2027,
  where he says the two converge; dated 11 Dec it would fall 3.24 a week and meet it in March.
- **345.34 is also a trigger**, so it draws flat at the call's price, its two readings on the hover.
- **The two daily lines slope too slowly.** They were read Fri 11 Dec and Mon 14 Dec, one session
  apart but three calendar days, and the script steps by calendar day: 345.34 rises 1.17 a week and
  321.71 0.58, about half what the same move a session would give.
- **The 269.49 call also needs the week to settle below 346.78**, which a daily close cannot test,
  so that condition is in its note.
- `> 376.79 → 397.30` has no time tag: "just a few more days" after a midweek close is not a window.

**Four older levels went the same day**, asked first, the owner saying to remove them and to keep
420.17 flat. Each sat beside a 14 Dec line for the same thing, so the chart drew two where the
reports mean one, and the notes of the first three named the retired 362.45 and 344.31. All four
went to `docs/tsla_levels_retired_dec13.txt` first, verbatim:

| retired | replaced by | apart | why |
|---|---|---|---|
| 378.12 (11 Dec) | 376.79, a trigger | 1.33 | his 0.382 from Thursday's 345.75; from Friday's 343.60 it is 376.80 |
| 398.12 (11 Dec) | 397.30 | 0.82 | his 0.618 from 345.75; from 343.60 it is 397.30 |
| 297.83 (11 Dec) | 297.38 | 0.45 | the Jul low as spoken on 11 Dec; 297.38 is the candle low, spoken on 14 Dec |
| 231.16 (4 Dec) | 231.35 | 0.19 | converging next spring; 231.35 is the horizontal channel bottom, his objective by spring |

The replay checks that each archive parses back whole, the first into the three levels, nine calls
with their times and the bias, the second into the four levels in the order they stood, that none
of their lines is left in either box, that the three new levels carry the readings they replaced,
and that no line in either box carries a colon: a colon anywhere makes the line a ticker's header,
and one in a note, "376.79: the 420s", cut this block to four calls while it was being entered.

**The eighth retirement, four levels beside newer ones, 13 Dec.** After MU's 727.08 and 786.26 went
for the weekend video's lines, the owner asked which other stocks that had already bounced carried
the same fault: an older line within a few dollars of a newer one for the same thing, so the chart
drew two where the reports mean one. Four were found and, asked first, the owner said to remove all
four. They went to `docs/levels_retired_dec13.txt` first, verbatim, each under its block's header:

| retired | box | beside | apart | why |
|---|---|---|---|---|
| META 640.70 (6 Dec) | first | 640, the 10 Dec video | 0.70 | "▲ this week & 679.60 is likely next week": Mon 7 Dec closed 650.60 and 679.60 was reached on Fri 11 Dec |
| MU 725 (6 Dec) | first | 726.97, the weekend video | 1.97 | the channel top from memory, "725 and change", not exact |
| AMZN 239.5 (10 Dec video) | second | 239.45, the 12 Dec channel bottom and trigger | 0.05 | the video's call below 246.8 for 239.5 stays, so the target still draws |
| TSLA 352 (10 Dec video) | second | 352.94, the 14 Dec trigger | 0.94 | the only line of its block, so the block's `TSLA:` header went with it |

The replay checks that the archive parses back into the four levels, unrated with their notes and
no call or bias, that none of its lines is left in either box, that each newer line is still there
at the distance given, and that AMZN's call to 239.5 still stands. Notes in `docs/plan_notes.txt`
that name the four are left as written.

**The ninth retirement, AVGO's Market Leaders block, 14 Dec.** With the user's AVGO update of 14
Dec in the second box after it, the 12 Dec block drew a second set of lines beside it: 353.58 0.58
over the update's 353, and 390.43 and 407.55 inside its 388–392 and 407–414. Asked first, the owner
said to remove the whole 12 Dec block. Its date line, bias, 6 levels (495, 407.55, 390.43, 353.58,
289.96 and 228.87) and 5 calls went to `docs/avgo_weekly_retired_dec14.txt` first, verbatim. At the
11 Dec close none of its calls had fired: Fri's high was 353.22, under 353.58. Its < 353.58 would
have stood in force from Mon 14 Dec's close if that held under it. The replay checks the archive
parses back whole, that none of its lines or prices is left in AVGO, and that the update's bias,
already the one read, is the only AVGO bias left.

**The tenth retirement, MU's trading-video block, 14 Dec.** With the user's MU plan of 14 Dec in
the second box after it, six of the video's ten lines sat on or near the plan's: 776.73 inside
776–778, 799.70 inside 798–800, 782.69 1.31 under 784, 807.84 2.16 under 810–811 and 827.54 0.54
over 822–827. Asked first, the owner said to remove the whole 13 Dec video block. Its date line, 10
levels (856.80, 845.83, 827.54, 807.84, 799.70, 782.69, 776.73, 726.97, 705 and 665) and 7 calls
went to `docs/mu_video_retired_dec14.txt` first, verbatim; it had no bias. At the 11 Dec close none
of its calls had fired since its day: Fri's high was 764.42, under 776.73, and its < 726.97 was
crossed by the 10 Dec close, before the call was made. The 6 Dec 727.08 and 786.26 it replaced on
13 Dec stay retired. The replay checks the archive parses back whole and that none of its lines or
prices is left in MU. Its check that a call made after its trigger last crossed is not called quiet
now runs on the plan's < 734, crossed 4 and 10 Dec, the same shape.

**The eleventh retirement, MU's Market Leaders block, 14 Dec.** With the video block gone, the
owner said to remove MU's 12 Dec block too. Its date line, 3 levels (992.50, with its was line
reading 996.38 on 6 Dec, 752.30 and 527.88), its bias and its one call, > 752.30 for 992.50 by the
end of January, went to `docs/mu_weekly_retired_dec14.txt` first, verbatim. Beside the 14 Dec plan,
752.30 sat 1.30 over its 751; 992.50 and 527.88 have nothing near them there, and the 6 Dec 538.38,
which stays in the first box, sits 10.50 over 527.88. At the 11 Dec close the call had not fired
since its day: that close, 756.75, was already above 752.30 before the call was made, so it started
no clock, and would have stood in force from Mon 14 Dec's close if that held above. 992.50 was not
reached, the high since 30 Nov being 776.73. 996.38 stays retired, so the channel line the two
readings drew is no longer on the chart. MU now has the 6 Dec levels in the first box and the 14 Dec
plan in the second, whose bias, already the one read, is the only MU bias left. The replay checks
the archive parses back whole, was line included, that none of its lines or prices is left in MU,
and its checks of a sloped line between readings, which ran on 992.50, now run on TSM's 453.57.

**The twelfth retirement, TSLA's 14 Dec block, 15 Dec.** The Wicked Stocks review of Tue 15 Dec
came in as a pasted transcript, and the user said to enter it in place of the 14 Dec block. Its date
line, bias, 8 levels with their 3 `was` lines and 9 calls went to `docs/tsla_plan_retired_dec15.txt`
first, verbatim. Where its calls stood, by the review's account of Monday, the candles here ending
Fri 11 Dec: Monday closed above 352.94, Friday's high, so the three calls above it were in force from
that close, none said to be reached. The review gives the same three targets from its 345.84–348.23
buy area, so they stand as calls above 345.84. The calls below 345.34 did not fire, and the review
moves that close to 345.84. The replay checks the archive parses back whole, `was` lines included,
that no 14 Dec call is left, and that 345.34 and 321.71 are only `was` lines now.

**The thirteenth retirement, TSLA's 433.16, 15 Dec.** The 15 Dec review reads the channel top at
435.58, taken as the 11 Dec 433.16 a weekly bar later, so 433.16 went in as the `was` line of 435.58.
It also stood listed in the 11 Dec block, so the chart drew it flat 2.42 under the sloped line. Asked,
the owner said to remove it. The line went to `docs/tsla_levels_retired_dec15.txt` first, verbatim;
it was no trigger or target of a call still in the box, and it stays the `was` line of 435.58. Its
block keeps 348.23. The replay checks the archive parses back into the one level, that it is gone
from the list and from every call, and that 435.58 still slopes from it.

**The fourteenth retirement, TSLA's 15 Dec block, 16 Dec.** The Wicked Stocks review of Wed 16 Dec
came in as a pasted transcript, after a second TSLA video of 15 Dec, and the user said to enter the
review in place of the 15 Dec block and to leave that video out. The block's date line, bias, 10
levels with their 4 `was` lines and 11 calls went to `docs/tsla_plan_retired_dec16.txt` first,
verbatim. Where its calls stood, on Yahoo's candles of Mon 14 Dec (close 362.57) and Tue 15 Dec
(high 379.02, close 366.18): the three above 345.84 were in force from Tuesday's close, their first
session, and Tuesday's high traded through 376.79 the same day, which the review calls the 3–5 d
target met; no other call fired. What went with it: 352.94, 321.96 with its `was` line 321.71, the
550s call above 420.17, the 230s, and 345.34, which was the `was` line of 345.84. 345.84 itself is
now the `was` line of 346.34. The replay checks the archive parses back whole, `was` lines included,
that no 15 Dec call is left, and that no price or trigger of the video left out is in the box.

**The fifteenth retirement, TSLA's 16 panel minors, 16 Dec.** With the 16 Dec review in, the user
found TSLA's labels overlapping. 29 of its 33 level labels sat between 297 and 453, more than a
daily pane has rows of text for, and rows were measured on 100 bars where the lines span 150.
Asked, the owner chose both fixes: rows on 150 bars, and the 4 Dec panel's 16 one-star levels
retired. They went to `docs/tsla_panel_minors_retired_dec16.txt` first, verbatim: 453.40, 445.27,
440.22, 435.52, 432.42, 410.65, 407.46, 404.11, 397.45, 394.22, 388.02, 377.58, 372.50, 368.27,
359.86 and 354.02, each a minor, session or intra-day containment drawn as a tick, none a trigger
or target of a call in the box. 435.52, 397.45 and 377.58 sat within 0.79 of a 16 Dec line. The
panel keeps 428.14 and 417.83 (`****`) and 350.13 (`***`). The replay checks the archive parses
back into the 16, each one star, that none is left, and that each would be a tick again if restored.

**The sixteenth retirement, MU's 14 Dec plan, 16 Dec.** The user said MU had too many levels: 33,
28 of them the 14 Dec plan's, each zone entered by both ends. Asked, the owner chose to retire the
whole plan, which had played out on its day. Its date line, bias, 28 levels and 12 calls went to
`docs/mu_plan_retired_dec16.txt` first, verbatim. On the closes the calls above 772 never fired,
14 Dec's session trading through it to 806.34 and closing 739.65; the two below 750 fired at that
close, the calls' own day, for zones in words the script does not test, and Tue's low 742.00 was
inside 743–738; the two below 734 did not fire. MU keeps the five levels of the 6 Dec weekly,
1255.00, 720.69, 691.75, 538.38 and 311.49, with no calls or bias. The replay checks the archive
parses back whole and that nothing of it is left in MU.

**The seventeenth retirement, TSLA's 16 Dec block, 17 Dec.** The Wicked Stocks review of Thu 17 Dec
came in as a pasted transcript. Asked what had changed, the answer was not much: the same framework a
day on, with 322.47 new, 397.30 given until the end of next week, the bullish case above 420.17–435.58
back, and 357.13 not named. The user said to replace the block. Its date line, bias, 9 levels with
their 3 `was` lines and 9 calls went to `docs/tsla_plan_retired_dec17.txt` first, verbatim. Where its
calls stood, on Yahoo's candle of Wed 16 Dec (high 371.63, low 358.93, close 363.56): the holding call
above 346.34 for the 420s was in force from that close, its first session; 357.13 held, 1.80 under
the low, so no retest Thursday was called for; no other call fired. What went with it: 357.13, the
calls for the 420s, 346.34-348.23 and the 260s, and 345.84, which was the `was` line of 346.34.
346.34 itself is now the `was` line of 346.84. The replay checks the archive parses back whole, `was`
lines included, and that no 16 Dec call is left.

**The eighteenth retirement, QQQ, NVDA and SNDK, 17 Dec.** With the user's Friday swing maps in, the
older blocks of the three still drew their levels and calls, several within a dollar of the maps'
lines, SNDK 22 lines in all. Asked, the owner said to remove them. QQQ's and NVDA's blocks from the
10 Dec video and SNDK's two of 8 Dec, its 11 levels and its calls and bias, went to
`docs/qqq_nvda_sndk_retired_dec17.txt` first, verbatim. Where the calls stood on the candles to Wed 16
Dec: QQQ's < 632.68 fired on the 10 Dec close and its low, 626.34, stopped 5.29 short of 621.05, and
its > 640.85 never fired on a close, 11 Dec's 640.57 being 28 cents short; NVDA's < 124.5 fired on
the 14 Dec close and its low, 118.25, stopped 4.85 short of 113.4, and its > 134.5 never fired on a
close; SNDK's < 99.25 had reached 88.22 on 9 Dec, its < 88.22 fired on the 10 Dec close and its low,
82.11, stopped 3.86 short of 78.25, and nothing above 101.04 fired after 8 Dec. Thu 17 Dec traded
through QQQ's 640.85 and 649.02 and NVDA's 134.5 before the close. What went: QQQ's 649.02, 634 and
621.05 with its triggers 632.68 and 640.85; NVDA's 133, 131, 129 and 113.4 with 124.5 and 134.5;
SNDK's 126.99, 121.02, 110.28, 106.48, 101.04, 100.44, 99.25, 91.10, 88.22, 78.25 and 67.02 with its
six calls. Each ticker keeps only its map. The replay checks the archive parses back whole, that
nothing of it is left in either box, and runs the morning brief's checks written on these calls,
a quiet trigger and a close back through one among them, on the plan as it stood before.

**The nineteenth retirement, the Market Leaders weekly of 12 Dec, 19 Dec.** The weekly of 19 Dec,
for the week of 21 Dec, came in as two pasted transcripts, one for ten tickers and one for MSFT,
with weekly charts of MSFT, META, AVGO, AMZN and MU. Asked, the owner chose all four retirements
offered: the nine 12 Dec blocks (MSFT, META, SPCX, GOOGL, AMZN, TSM, PLTR, INTC, AMD), AVGO's update
of 14 Dec, META's and AMZN's 10 Dec video blocks, and the five 6 Dec levels of the first box the
weekly read again (META 543.58 and 509.77, MU 538.38, SPCX 180.97, GOOGL 181.70). All of it went to
`docs/market_leaders_retired_dec19.txt` first, verbatim, with where each call stood at the close of
Fri 18 Dec: INTC's < 56.94 reached 51.28 on 15 Dec inside its 3–5 d; AVGO's > 370 reached 380 and
388-392 on 17 Dec, 399-402 not reached (high 395.00); its < 353 was in force from 14 Dec and its low
that day, 348.07, stopped short of 346-343; MSFT's < 453.14 and < 428.40 were in force from 14 Dec
and 398.01 was not reached (low 418.67), the week closing back above 428.40; META's > 679.60 was in
force from 17 Dec, 805.45 not reached (high 716.38); GOOGL's < 292.63 was in force from 14 Dec, its
low 259.00 about 2% off 252.95; nothing else reached a target. The weekly of 19 Dec went in at the end
of the second box, a block each for MSFT, META, MU, SPCX, GOOGL, AMZN, TSM, PLTR, INTC, AVGO and AMD:
51 levels, 28 calls and their biases, every block dated `from 2026-12-19`, so no clock starts before
the close of Mon 21 Dec. 24 of its levels are lines the weekly read again, and each carries the older
reading as its `was` line: 19 read on 12 Dec and the 5 first-box lines read on 6 Dec. Fourteen of
those lines have now been read on 6, 12 and 19 Dec, and the line through the first two readings stood
on Mon 21 Dec within a cent of the third, INTC's 100.05 aside, which was read from the spoken "1.05"
by that very step. The sloped lines were where the weekly said they were. Four triggers are 6 Dec levels of the first box (META 679.60, MU 720.69, TSM 318.48, PLTR 209.58)
and are not entered twice. Prices that needed a reading off a chart or the candles rather than the
words are in `docs/plan_notes.txt`. The replay checks the archive parses back whole, that nothing of
it is left in either box but as a `was` line, and runs the checks written on the 12 Dec calls on the
plan as it stood before.

**The twentieth retirement, TSLA's 17 Dec block, 21 Dec.** The Wicked Stocks commentary of Mon 21 Dec
came in as a pasted transcript, with day lows for day trading. The user said to replace the block,
to slope the day trade lines from the candles, and not to copy his words: tradable, visible on the
chart, making sense. Its date line, bias, 9 levels with their 3 `was` lines and 9 calls went to
`docs/tsla_plan_retired_dec21.txt` first, verbatim. Where its calls stood: the call above 376.79 for
397.30 fired on the Fri 18 Dec close, 393.33, and 397.30 was reached on Mon 21 Dec, high 406.20 in its
first five minutes; the holding call above 346.84 for 420.17 was in force from Thursday's close and
420.17 was not reached; nothing else fired. The 21 Dec block is ten levels and four calls, every note
26 characters or fewer, so each shows on the chart at the default rather than as … with its words on
hover. The day trade is the steep daily channel, 373.20 to 399.46 on 21 Dec: buy the bottom, sell the
top, a daily close through either a 3–5 d signal, said in each line's note. He gave the channel only
for that day, so its earlier reading is worked out from the candles at the user's word: the bottom
through the 11 Dec low, 343.60, and 373.20, 4.93 a session, the top parallel, every candle of 11 to
18 Dec inside it. Each line's `was` line is its value on Mon 14 Dec, 348.53 and 374.79, the steepest
real reading a script that counts calendar days can take, so the lines are exact Monday to Monday and
run about 1.4 a session under the channel midweek, 4.23 by Thursday. The two lines are not
triggers: a level on a trigger's price draws as the flat trigger, which would lose the slope, and a
fixed 399.46 would fire on a close inside the channel from Tuesday on. 437.79, 422.51, 349.25, 347.83,
268.09 and 231.55 are the same lines as 435.58, 420.17, 346.78, 346.84, 269.49 and 231.35 read again,
and carry them as their `was` lines; 433.16, 346.34 and 270.88 went with the archive, and 322.47 and
297.38 are not given. The replay checks the archive parses back whole, the channel fit against the
candles, and runs the checks written on the 17 Dec calls on the plan as it stood before.

**The twenty-first retirement, SPY's call below 696.49, 22 Dec.** After the close of Tue 22 Dec the
user asked for SPY's short call to go: `< 696.49 => 687.63`, from the 10 Dec video. It fired on the
15 Dec close, 688.57, and missed 687.63 by 13 cents on 16 Dec, low 687.76. SPY closed back above
696.49 from 17 Dec and was 32.21 above it at the 22 Dec close, 728.70. Having no window, the call
stayed in force with nothing to retire it, the morning brief listing it every day. It went to
`docs/spy_call_retired_dec22.txt` first, verbatim, with where each SPY call stood. The other two had
played out: below 702.38 reached 696.49 on 15 Dec, above 708.95 reached 713.97 on 18 Dec. Both
stay, as do the eight levels and the bias. 696.49 drew only as this call's trigger, so it is no
longer a line on SPY's chart; the 702.38 trigger still names it as its target, and 699's note
still names it. The replay checks the archive holds the line to the character, that no call has
696.49 as a trigger, and replays the plans before 17 and 19 Dec with the call back where it stood.

**The twenty-second retirement, TSLA's 21 Dec block, 22 Dec.** After the close of Tue 22 Dec the
user pasted the Wicked Stocks daily Tesla report for Wed 23 Dec and said yes to replacing the 21 Dec
block with it, written as short trading notes as before. Its date line, bias, 10 levels with their
8 `was` lines and 4 calls went to `docs/tsla_plan_retired_dec22.txt` first, verbatim. Where they
stood on the candles to Tue 22 Dec: the call above 349.25 for 422.51 was in force from Monday's
close, 391.54, and 422.51 was not reached, the high since 406.20; the calls below 349.25 and above
437.79 fired nothing. Monday traded through the steep channel's top intraday and both days closed
inside it, so neither of its 3–5 d signals fired. What changed in the report:

| | 21 Dec block | 23 Dec block |
|---|---|---|
| 3–5 d buy | daily close above the steep channel top, 399.46 that day, rising | daily close above **397.30**, the 5/8 of the early Dec high to the low, for 422.51 by the end of next week, 408.35 on the way |
| 3–5 d sell | daily close below the channel bottom, 373.20 that day | daily close below **367.51**, for the upper 340s; until then sell 397.30, buy 367.51 |
| day trade | buy the channel bottom, sell its top | buy **382.29**, the 3/8, tested Tue, sell 397.30; a break or open below 382.29 puts 367.51 in play |
| swing | above 349.25 for 422.51 in 2–3 wk | the same, in **3–5 wk**; 422.51–437.79 can cap buying through Jan, then the upper 340s again in 3–5 wk |
| below 349.25 | a weekly close, 268.09 by the end of Feb | a settlement, **the 260s in 1–2 mo**; 268.09 in reach over ~6 mo while under 422.51 |
| above 437.79 | in the next 1–3 wk, 498.83 in ~2 mo, the 550s in 3–5 mo | in weeks 2–4, 498.83 in 1–2 mo, the 550s in 3–5 mo |

Both 3–5 d signals are on fixed prices now, so they are calls, and 397.30, 367.51, 349.25 and 437.79
draw flat as triggers with their notes on hover. 408.35 is the 4 Dec low to the cent, the top of
the 7 Dec gap, and 382.29 and 367.51 are the 0.382 and 0.618 pullbacks of 343.60 to 406.20 on
Yahoo's candles, to the cent (corrected 24 Dec: this said within 45 cents, taken at 0.375 and 0.625). The weekly lines given again keep their `was` lines, dated 16 Dec, a
weekly bar before the block's Wednesday. 348.83 is the daily speed line read a third time, 346.84,
347.83 and 348.83, 0.50 a session: its `was` line is 346.84 of 17 Dec rather than 347.83 of 21 Dec,
because the script counts calendar days and from two days back it would climb 3.50 a week, 4.00 over
the chart by 12 Jan, against 0.81 at most from the reading that spans a weekend. The channel,
376.79 and 231.55 are not given this time and went with the archive. The replay checks the archive
parses back whole, how the 21 Dec calls stood on the candles to 22 Dec, that the six new calls wait
for Wednesday's close, and that a close either side of 397.30 or 367.51 fires the right one.

**The twenty-third retirement, TSLA's 23 Dec block, 24 Dec.** Before the open of Thu 24 Dec the
user pasted the Wicked Stocks Tesla review for that day, with his weekly chart, and asked to replace
the 23 Dec block with it, written as short trading notes as before. Its date line, bias, 9 levels
with their 5 `was` lines and 6 calls went to `docs/tsla_plan_retired_dec24.txt` first, verbatim.
Where they stood on the candles to Wed 23 Dec: the call above 349.25 for 422.51 was in force from
Wednesday's close, 394.02, and 422.51 was not reached; nothing else fired, the session staying inside
the day range, 385.16 to 394.99. What changed in the review:

| | 23 Dec block | 24 Dec block |
|---|---|---|
| until a 3–5 d signal | sell 397.30, buy 367.51 | **sell 397.30 for 367.51 in 3–5 d**, 382.29 again within a day or two |
| below 382.29 | the day's buy; a break or open below puts 367.51 in play | **a call**: a daily close below for 367.51 by Mon or Tue, 29 Dec; broken early, by the close |
| below 349.25 | a settlement, the 260s in 1–2 mo | a close in the next few weeks, **268.09 in 1–2 mo**, a range to 231.55 that can absorb selling through 2027 |
| above 437.79 | in weeks 2–4, 498.83 in 1–2 mo, the 550s in 3–5 mo | **498.83 in 2–3 mo**, the 550s within 6 mo of a weekly settlement |
| swing sell | 422.51–437.79, a cap through Jan | the same, through Jan and Q1, **in two parts**: some at 422.51, the rest at 437.79 |
| daily speed line | 348.83 | read again at **349.33**, 0.50 a session on |

The daily close above 397.30 for 422.51, below 367.51 for the upper 340s and the holding call above
349.25 for 422.51 in 3–5 wk are given again in the same words, and so is 408.35, the top of the gap.
382.29 is a trigger now, so it draws flat with its note on hover beside 397.30, 367.51, 349.25 and
437.79. 231.55 is back, sloped from its 17 Dec reading, 231.35, as on 21 Dec. Every weekly line given
again keeps its 17 Dec reading as its `was` line, now dated where it was read, a weekly bar before the
block's Thursday; measured on his chart, 349.25 rises 2.51 a week, 268.09 falls 1.39 and 231.55 rises
0.20, against 2.47, 1.40 and 0.20 drawn. 349.33 keeps 346.84 of 17 Dec, the earliest of the four
readings, which runs within 1.27 of the speed line's 0.50 a session through 12 Jan; from 348.83 a day
earlier it would be 4.00 over. His "three to five week timeframe is more like one to two weeks" is not
read into the windows, his daily chart still giving 3–5 weeks for the move into the 420s.

The review's levels check on Yahoo's candles to the cent: 397.30 is the 0.618 of the 11 Dec low,
343.60, to the 3 Dec high, 430.50, and 382.29 and 367.51 the 0.382 and 0.618 pullbacks of 343.60 to
the 21 Dec high, 406.20. The 22 Dec notes had them within 45 cents of the 3/8 and 5/8, taken at 0.375
and 0.625; that is corrected where it was written, and the archive's header says so. The replay checks
the archive parses back whole, how the 23 Dec calls stood on the candles to 23 Dec, the Fibonacci
arithmetic, that the seven new calls wait for Thursday's close, and that a close below 382.29, below
367.51 or above 397.30 fires the right ones.

**The twenty-fourth retirement, TSLA's 24 Dec block, 26 Dec.** Over the Christmas weekend the user
pasted the Wicked Stocks daily Tesla report for Mon 28 Dec, asked whether it was new, and then asked to
replace the 24 Dec block with it, written as short trading notes as before. Its date line, bias, 10
levels with their 6 `was` lines and 7 calls went to `docs/tsla_plan_retired_dec26.txt` first, verbatim.
Where they stood on the candles to Thu 24 Dec: the call above 349.25 for 422.51 was in force from
Thursday's close, 393.52, and nothing else fired; Thursday opened at 399.25, over 397.30, and closed 3.78
under it, the second open above it in a week to close below.

Most of the report is the 24 Dec plan a week on. His weekly lines move a weekly step, and the 24 Dec
block's sloped lines, drawn from their 17 Dec readings, read on Thu 31 Dec, the week's last session,
what he gives for the week: 424.85 and 351.72 to the cent, 266.69 and 231.75 for his 266.70 and 231.74,
and 440.00 for his 440.22. The calls are what changed, because a trigger draws flat:

| | 24 Dec block | 28 Dec block |
|---|---|---|
| above 397.30, daily | 422.51 in 3–5 d | **424.85** in 3–5 d, up to 440.22 |
| below 382.29, daily | 367.51 by Tue 29 Dec | 367.51 in **1–3 d**, where it can bottom for the week |
| 367.51 | cover | **buy** again; a 3–5 d range 367.51–397.30 through next week |
| swing long | above 349.25 for 422.51 in 3–5 wk | above **351.72** for **424.85** in 3–5 wk |
| down pivot | below 349.25, 268.09 in 1–2 mo | a **weekly** close below **351.72**: **297.38**, the July low, in 2–3 wk, then **266.70** in 1–2 mo, investment-grade support |
| breakout | above 437.79, 498.83 in 2–3 mo, the 550s in 6 mo | a **weekly** close above **440.22**: 498.83 in about **2 mo**, the 550s in **3–5 mo** |

The script reads daily closes only, so the two weekly calls fire on a daily close and their notes say
weekly; a close on the week's last session is the one he means. The five weekly lines keep the 24 Dec
block's readings as `was` lines, dated a weekly bar before the block's Monday, 21 Dec, so each reads his
price on Monday and steps its own weekly move. 440.22 is the price of one of the 4 Dec panel's one-star
minors retired 16 Dec; the line is the report's, in its own words, and the minor stays archived. 297.38
is back, flat, as on 14–17 Dec. 349.33, the daily speed line, went with the archive: the report places
it in the upper 340s and gives it no price. The replay checks the archive parses back whole, how the
24 Dec calls stood on the candles to 24 Dec, what its lines read on 31 Dec, that the eight new calls wait
for Monday's close, and that a close below 382.29, below 367.51, below 351.72 or above 397.30 fires the
right ones.

**The twenty-fifth retirement, the Market Leaders weekly of 19 Dec, 27 Dec.** The user pasted the
Wicked Market Leaders weekly for the four-day week of Mon 28 Dec (he dates it "September 28th"), asked
what it said, and added mid-turn that the side he prefers should draw in colour and the other in gray.
The owner then said to replace the 11 blocks. The 19 Dec blocks of MSFT, META, MU, SPCX, GOOGL, AMZN,
TSM, PLTR, INTC, AVGO and AMD, 136 lines and 28 calls, went to `docs/market_leaders_retired_dec27.txt`
first, verbatim. Where they stood on the candles to Thu 24 Dec, the week's last session: META's,
MU's, SPCX's, AMZN's two and TSM's calls above were in force from the close of Mon 21 Dec; MSFT's two
above 457.30 and AVGO's two above 391.05 fired on it, 458.76 up from 452.15 and 399.79 up from 391.05;
none reached its target and nothing below fired.

The new blocks went in where the old ones stood, in the same order, each dated `from 2026-12-26`, the
weekend it was made, and written as short trading notes, as TSLA's are. Most of the weekly is the
19 Dec plan a week on, and the sloped lines read it: 21 of its readings are the third of their line,
and each lands within a cent of where the line through the two before stood on Mon 28 Dec. 27 levels
carry a `was` line dated 19 Dec, MSFT's rising channel bottom among them, drawn flat at 457.30 on
19 Dec and 461.46 a week on. What changed is mostly the calls:

| | 19 Dec | 26 Dec |
|---|---|---|
| MSFT | above 457.30, 505.49 and the 540s-550s; below it 350.66 by the end of Q1 | above **453.76**, 505.49 in 3–5 wk, then **555.45**; below it 428.40 in 1–3 wk, 398.01 in 2 mo, 350.66 in 2–3 mo |
| META | above 679.60, 807.59 in 2–3 mo; above that, 1000 | above 679.60, **796.25-809.73 in 3–5 wk**; above 809.73, the **950s-960s** in 2–3 mo; below 679.60, **508.92-549.97** in 2–3 mo |
| MU | above 720.69, 974.06 in 2–3 mo | above 720.69, **962.90 by the end of Jan**; new, below **684.39**, 506.88 in 3–5 wk |
| SPCX | above 149.06, 181.98 by the end of Jan; below 134.86, the very low 100s | above **146.57**, 182.49 by the end of Jan; below it **132.37 in 3–5 d**; below that the low 100s in 3–5 wk |
| GOOGL | above 297.77, 329.59 in 2–3 wk; below 253.43, 207.05 and 182.65 | above **296.46**, 326.61 in **3–5 wk**; above that the **450s** in 6 mo; 253.90 is a long-term buy, no call below |
| AMZN | above 262.48, 285.24-292.12 and 309.78; below 240.12, 200-212 | above 262.48, 286.89-292.37 by the end of Jan, a place to take profits; above **292.37**, 310.47 |
| TSM | above 318.48, the mid 380s; below, 292.13; above 385.72, 450.18 | the same pair, 292.79; above **385.43**, a new falling channel top, 446.79 in 1–2 mo |
| PLTR | above 209.58, 258.78 in 1–2 mo | above 209.58, **231.74 in 2–3 wk** and 259.65 in 2–3 mo; new, below **202**, last week's low, 167.13 in 3–5 wk |
| INTC | above 59.77, 100.05 in 3–8 wk | above 59.77 only constructive, the mid 80s to mid 90s; the breakout is above **66.75**, 97.88 in 1–2 mo; new, below **51.28**, 41.76 |
| AVGO | above 391.05, 495 and 542.73; below 386.69, 349.66 in 3–5 d | above **382.96**, 495 in **2–3 mo** and 544.38 in 3–5 mo; 413.91 a 3–5 d sell; below 382.96, 345.74 in 1–2 wk; below that, 289.96 and 251.88 by the end of Feb |
| AMD | above 524.83, 627.89 in 1–3 wk and the 720s by the end of May | above **530.10**, 625.11 in **2–3 wk** and **721.70** in 2–3 mo; below 398.42, 267.07 |

Each block but INTC's says which side he leans with a `prefer` line, the feature the user asked for
the same day (see "The preferred side in colour" above): up on nine, down on TSM, none on INTC, which he
reads as sideways. On the candles to Thu 24 Dec none of the 34 new calls has a session yet; eight are
through on Thursday's close, all above (MSFT 453.76, META 679.60, MU 720.69, SPCX 146.57, AMZN 262.48,
TSM 318.48 and AVGO 382.96 twice), so each is in force from the close of Mon 28 Dec if that holds.
Prices read off the words that are not as spoken are in `docs/plan_notes.txt`. The replay checks the
archive parses back whole, that nothing of it is left in either box, how the 19 Dec calls stood on the
candles to 24 Dec, that the 26 Dec calls wait for Monday's close, and each block's preferred side.

**The twenty-sixth retirement, GOOGL's 363.23, 27 Dec, and six lines off the weekly charts.** Once the
26 Dec blocks were in, the user sent the weekly charts behind that weekly, PLTR, AMZN, GOOGL, MU twice,
META and MSFT, asking whether they helped. Each chart's readout is Yahoo's candle of Thu 24 Dec to the
cent, and every price entered from the words for those six tickers is on them. MSFT's prints
"428.40 = 5/8", the first box's 428.40, where he said 428.45. They also carry six prices he drew and did
not speak, and the owner said to add them, as levels with no calls:

| ticker | line | on the chart | read before | the line through those on Mon 28 Dec |
|---|---|---|---|---|
| PLTR | the old falling channel top, his "low 140s" | 144.80 | 147.94 (6 Dec), 146.89 (12 Dec) | 144.79 |
| PLTR | November's lowest close, 20 Nov, flat | 143.49 | 143.49 (12 Dec) | the same |
| AMZN | top of the four-year support band | 213.55 | 211.84 (6 Dec), 212.41 (12 Dec) | 213.55 |
| AMZN | bottom of that band | 200.58 | 198.29 (6 Dec), 199.43 (12 Dec) | 201.71: the 6 Dec reading is the odd one, the chart showing the two lines parallel |
| GOOGL | the 3–4 yr trend line | 183.12 | 181.70 (6 Dec), 182.65 (19 Dec) | 183.13 |
| GOOGL | the steep rising line, broken in October | 371.43 | 363.23 (6 Dec), in the first box, flat | 2.73 a week, its slope on the chart |

Each sloped one carries its last reading as its `was` line, dated that reading's day, so it steps the
difference over the weeks between: two for PLTR's and AMZN's, one for 183.12, three for 371.43. The
first box's 363.23, GOOGL's last line there, went to `docs/googl_level_retired_dec27.txt` first,
verbatim, to become 371.43's `was` line, so GOOGL now lists after VIX, as AVGO has since 11 Dec.
Already drawn and not entered again: MU's 1255.00 and 311.49 and PLTR's 63.40–66.12, in the first box.
META's chart adds no price. MU's 684.39 is the top of a steep falling channel, roughly 30–35 a week
read off the chart; it stays a flat trigger, so a close below it says what he means this week only.
The replay checks each chart readout against the candles, the six lines and their steps, that
143.49 is November's lowest close, and that the archive parses back and GOOGL has no first-box block.

**MU's retired levels back, 28 Dec.** MU had drawn 7 levels since 19 Dec, against 46 at its fullest on
14 Dec; the 14 Dec plan's 28 went on 16 Dec at the owner's word ("too many levels on MU"). Asked to
bring them all back, every MU level retired since 6 Dec came back from its archive word for word:

| from | back | where |
|---|---|---|
| `docs/mu_plan_retired_dec16.txt` | the 14 Dec plan's 28, 832 to 711 | second box, under `from 2026-12-14` |
| `docs/mu_video_retired_dec14.txt` | the 13 Dec video's 10, 856.80 to 665 | second box, under `from 2026-12-13` |
| `docs/mu_levels_retired_dec13.txt` | 727.08 | first box, after 1255.00, as it stood |
| `docs/levels_retired_dec13.txt` | 725 | first box, after 727.08, as it stood |
| `docs/mu_levels_retired_dec13.txt` | 786.26 | first box, before 727.08, as it stood, at the owner's word on a second ask |
| `docs/mu_weekly_retired_dec14.txt` | 752.30 | second box, under `from 2026-12-12`, at the same word |
| `docs/market_leaders_retired_dec27.txt` | 718.35 | second box, under `from 2026-12-19`, at the same word |

Levels only: the plan's bias and 12 calls and the video's 7 calls were made for their own days, which
are over, and the 26 Dec block's two calls and `prefer up` stand as they were. MU draws 50 levels.
786.26, 752.30 and 718.35 were held back at first: they are the steep falling channel top read on
6, 12 and 19 Dec, 33.96 lower each week, which is 684.39 on 26 Dec, so drawn flat they mark prices
that line has left. The owner asked for them too, and they draw flat as written. 684.39 is a call's
trigger, so it draws flat at the call's price and carries no `was` line. Not back, being lines
already drawn: 996.38, 992.50 and 974.06 and 538.38, 527.88 and 517.38, the channel top and bottom
read on 6, 12 and 19 Dec, which 962.90 and 506.88 draw sloped through those readings.
`fast-check.py`'s MU 5m check, written while MU had no pasted line between 742 and 811, read the
day's VAH with the VWAP and the POC with the VAL; each of the four is now named on a pasted line
beside it, 798, 791, 782.69 and 778.

**MU down to the video's major levels, 28 Dec, and `auto`.** Later the same day the owner found 50 too
many: "there are too many levels now, can you make to be auto generated like on all other stocks ?
with major support and resistance levels from the video", sending the video's weekly chart, which
marks 1255.00, 962.90, 720.69, 506.88 and 311.49. Those stay, with the 26 Dec block whole, whose
684.39 is the trigger of its sell call and draws as that trigger whatever the level lines say, and
the block now carries `auto` (above). Everything else went to `docs/mu_levels_retired_dec28.txt`
first, verbatim: the first box's 786.26, 727.08 and 725, back since that morning, and 691.75, the
6 Dec short-term descending channel top, in the first box since 6 Dec and not on the chart; and the
four second-box blocks brought back that morning, 44 levels in all. MU draws 6 pasted levels and its
two calls. The replay checks the six, that only MU says `auto`, the Pine's switch and its gap, that
the tools read the line the same way, and that every archived line is word for word the line of the
archive it came back from, 691.75 aside. `fast-check.py`'s MU 5m check now reads the clusters: three
drawn, largest first, with the day's VAH on 799.35, the POC and VWAP on 788.91 and the VAL on 775.01.

**The third retirement, AVGO, 11 Dec.** Once the user's AVGO trade plan was in, its 6 Dec weekly
read was retired at the user's instruction: six levels, four calls, the bias and the three comments
that went with them, archived first, verbatim, in `docs/avgo_weekly_retired_dec11.txt`.

| line | why it went |
|---|---|
| bias, the weekly chart read bearish | replaced by the plan's bullish bias, already the one read since a second-box bias wins |
| < 357.50 → 251.88, > 357.50 → 394.16 / 404.37 | never fired: AVGO last closed at or above 357.50 on 12 Nov, and since 30 Nov it traded 300.75–353.22. The plan's 355 entry and 356.64 resistance now mark that area |
| < 289.96 → 234.11 | never fired; the lowest close since 30 Nov is 310.22 |
| 404.37, 394.16 | sloped lines read in the week of 30 Nov, so they have moved since |
| 357.50, 289.96, 251.88, 234.11 | horizontals no longer part of the read being traded |

AVGO now has no block in the first box, so it is listed last among the tickers, after VIX. The
replay checks the archive parses back into the same six levels, four calls with their tags and the
bias, and that none of its lines or comments is left in either box.

**AVGO trimmed, 12 Dec.** The user found the 11 Dec plan's 24 levels too many and asked for half of
them gone and a logical swing plan by the fibs. That is a trim, not a retirement: the plan stays,
12 of its own prices stay at the prices it gave, and the rest of the block, the 12 dropped levels,
its 8 calls, its bias and its comment, went to `docs/avgo_plan_trimmed_dec12.txt` first, verbatim,
33 lines in all. The kept levels' notes were rewritten for the new plan. Dropped: 402, 399, 397,
385, 382, 376, 372, 369, 361, 359.49, 356.64 and 352, the inside ends of zones and the entries the
fib plan does not use. The same day the user found the 12 still crowded, the lines a few points
apart unnecessary, so each zone now keeps one line: 412, 388, 367, 355 and 328 went too, and the
355 call with them, the first trim appended to the same archive first. 7 levels are left, no two
closer than 8. The replay checks the archive parses back into all 24 levels, the 8 calls and the
bias, and the first trim into its 12 levels and 8 calls, and that none of the lines that left is
still in a box.

### Two sources on one ticker

With the `^`swing plan retired, TSLA carries the published list, the report's extra levels and the
triggers — **25 horizontal lines**, at the edge of the ~20 the project notes call readable. The
dashboard's `levels drawn` row flags the count. `srMinStars` thins it further without removing
anything:

| setting | lines drawn |
|---|---|
| as entered | 25 |
| `srMinStars` 1 — hides the unrated report levels | 20 |
| `srMinStars` 2 — panel drops to the `****` and `***` levels | 7 |

On a fast chart the count overstates the crowding: most of these span 231 to 557 and simply sit
off-screen. What matters is how many land near the open, and after the retirement nothing is
stacked.

**Since 16 Dec TSLA draws 17**: the panel's 428.14, 417.83 and 350.13, its 16 minors having been
retired that day (the fifteenth retirement), 2 unrated levels left from the 4 Dec report, 1 left of
the 11 Dec commentary's 7, 348.23, the 17 Dec review's 9 less 435.58, 397.30, 346.84 and 346.78,
which draw as their triggers, and six triggers: 346.84 above with one call and below with three,
376.79 and 397.30 above with one each, 435.58 above with two, and 346.78 below with one. That is 9
at `srMinStars` 1 or 2. The 17 Dec block swapped 357.13 and 346.34 for 322.47 and 346.84, so the
count held. It drew 33 before the minors went, well past the 20 or so a fast chart
holds. The video's 344.3, its fib 1 at the 20 Nov low 344.33, was
entered too and removed on 11 Dec on request; the line is archived in
`docs/tsla_video_level_removed_dec11.txt`. The Fibonacci layer adds up to six dotted lines on top.
417.83 and 348.23, which a later report named again, are listed once, and 433.16 is only the `was`
line of 435.58 since its flat line was retired on 15 Dec (the thirteenth retirement). The closest
pair is 346.84 and 346.78, 0.06 apart, both triggers, the daily and the weekly speed line as he gives
them, with 348.23 1.39 above and 350.13 1.90 above that; until 17 Dec it was 346.34 and 346.78, 0.44
apart. Until 16 Dec 435.58 sat 0.06 over the panel's 435.52, 397.30 0.15 under its
397.45 and 376.79 0.79 under its 377.58, all three minors retired that day. The four older levels that sat beside a
14 Dec one, 378.12, 398.12, 297.83 and 231.16, were retired on 13 Dec (the seventh retirement), and
so was the 10 Dec video's 352, 0.94 under 352.94 (the eighth). No close since 30 Nov has fired a
17 Dec trigger. Fri 11 Dec traded through 346.84 and 346.78, down to 343.60, and closed above both at
349.17; Tue 15 Dec traded through 376.79, up to 379.02, and closed under it at 366.18.

MSFT adds **9**: nine levels and two triggers, but both trigger prices are in its level list, and a
level that is also a trigger draws only once, as the trigger. The three calls on 448.98 collapse
into one line. META adds **6** the same way: six levels, three of them (509.77, 640.70, 679.60) drawn
as triggers, with the two calls on 509.77 sharing one line. MSFT's closest pair was 451.13 and 448.98, 2.15 apart, which the source itself describes as
one sitting "right on top of" the other. That is the published reading rather than a duplicate, so
both are drawn. MU adds **5** since 16 Dec: the five unrated levels of 6 Dec, none a trigger, its
14 Dec plan, which drew 28 lines, having been retired that day (the sixteenth retirement).

### 428.14 against 428.79

Two numbers 0.65 apart, and they were not a duplicate: **428.14 is the daily rising channel top**
and **428.79 was the weekly one**. On the daily chart 428.14, 388.02 and 350.13 are arrows pointing
at channel lines rather than horizontals, so those three advance as the channels do and the printed
number is only today's value. 417.83 is a true horizontal. 428.79 was retired on 11 Dec, when the
commentary quoted the weekly channel top at 433.16; the replay now asserts 428.14 kept its four
stars and was not taken with it.

### The 10 Dec video: SPY, QQQ, NVDA, IWM and VIX, and more for TSLA, META and AMZN

Entered 11 Dec, after that day's close, in the second paste box. Every block's comment says what
Friday did to it, checked against the candle by the replay.

- **Printed fibs go in as printed, spoken ones as spoken.** SPY's and QQQ's levels were read off
  ladders on the charts he showed, so 713.97, 708.87, 708.95, 696.49, 687.63, 649.02, 640.85,
  632.68 and 621.05 go in as printed and the number he spoke (714, 709, 696.5, 687.6, 649, 640.8,
  632.6, 621) is in each note. His 709 is two prints 8 cents apart, the small ladder's 1.786 and the
  large one's 1.382, and both are entered. NVDA, IWM and VIX had no chart, so 134.5, 124.5, 113.4,
  265, 260 and the VIX levels go in as said.
- **Read from context, and said so in the notes**: AMZN's "39.5" is 239.5, the only reading near the
  price; IWM's words after 265 are garbled and read as "below 265 the next level is 260". TSLA's
  size of bounce is garbled and no number is entered for it.
- **Said two ways**: META's 648.4 and 648.5, both for the 11 Nov high of 648.45, both entered.
- **A moving average is a word, not a price.** NVDA's call above 134.5 targets `20DMA` (147.64 on
  10 Dec) because the average moves every day; META's 655 and 627 and AMZN's 248 are entered as the
  round numbers he said, with the day's 50 and 200 DMA in the comments.
- **No bias line for TSLA, META or AMZN in the second box**, so the first box's bias stays the one
  read. TSLA's 344.3, his fib 1, was entered and then removed on request, a cent from the Wicked
  trigger 344.31 that marks the same low; the line is archived.

What Fri 11 Dec did, a day after the video:

| | close | against his levels |
|---|---|---|
| SPY | 705.29 | tested 702.38 and closed above it; traded through 708.87 and 708.95 and closed under both. No call fired |
| QQQ | 640.57 | the close below 632.68 fired on 10 Dec; Friday closed back above 632.68 and 634, 28 cents under 640.85 |
| NVDA | 127.53 | under 124.5 intraday (123.88), back above it on the close, so the call did not fire |
| IWM | 263.25 | the close below 265 fired on 10 Dec; Friday traded to 266.39 and closed under 265 again |
| VIX | 23.25 | failed under 28.3 (high 27.95) and closed back under 26 and 24, his bearish-VIX case |
| META | 687.34 | gapped to 668.05 and closed above 648.5 and 655; the after-hours gap down did not hold |
| AMZN | 252.39 | at 252.3, still above 248 and 246.8 |
| TSLA | 349.17 | under 344.31 intraday (343.60), back above it on the close |

**Every call of the video answers to 10 Dec**, by a `from 2026-12-10` line in its block (12 Dec;
until then it was 30 Nov, the same `winFrom` as the rest). A cross before 10 Dec still shows:
META closed under 637 on 3 Dec, a week before the video named the level. That arrow predates the
call and starts no clock. IWM's close below 265 on 10 Dec itself is a fire.

### MU from a trading video, 13 Dec

**Retired whole on 14 Dec** at the user's request, once the user's MU plan of 14 Dec was in after
it (the tenth retirement, under Retiring a plan); the block is archived verbatim in
`docs/mu_video_retired_dec14.txt`. What follows is how it was entered and read.

On request, a trading video's MU plan for the week of 14 Dec, from its transcript and a screenshot
of his daily chart, went into the second box as a block dated 2026-12-13, after the Market Leaders
block. It was recorded over the weekend, after Friday's close; either weekend day holds from Mon
14 Dec. It is not the Wicked Stocks series and carries no bias line, so the 12 Dec bias stays the
one read. Prices are entered as his chart prints them, the spoken number in the note:

- **Up:** a close above 776.73, his key trigger, for 782.69, 799.70 ("call it 800"), 807.84 (the
  order block's center, a gap fill) and 827.54 (its top); a close above 827.54 for 845.83. He warns
  that the first break of 776.73 may only wick a few dollars above.
- **Down:** a close below 726.97, his fib support, for 705 and 665.
- 856.80 is drawn on his chart and not spoken. No call names a time: MU reports on Thursday.

Against Yahoo's daily candles:

| his line | on the candles |
|---|---|
| 776.73, rejected 3 Dec and 10 Dec | the 10 Dec high to the cent; 3 Dec topped at 774.80 |
| 705, the next daily candle down | the 10 Dec low to the cent |
| 799.70, the near-doji's wick raised on the 1h | the 12 Nov high to the cent |
| 782.69, which he calls a fib | the 13 Nov open to the cent, the near-doji (782.69 to 778.31, wick 796.18) |
| 827.54, back to the highs | 4 cents under the 11 Nov high, 827.58 |
| 845.83, the 3 Nov lows | 58 cents over the 3 Nov low, 845.25 |
| 807.84, the order block's center | no daily price; the gap runs from the 12 Nov high 799.70 to the 11 Nov close 811.30 |
| 665, the lows | near the 9 Dec low 664.01 and the 8 Dec close 665.15 |

**How he drew his fib.** It retraces the October–November fall, measured up from its low: 0 at
547.93 and 1 at 1016.63, which puts 0.236 at 658.54, 0.382 at 726.97, 0.5 at 782.28, 0.618 at 837.59
and 0.786 at 916.33, the prices his chart prints. On Yahoo the low is 548.13 (25 Nov) and his 1 is
the 9 Oct low, 1017.00, the top of the 12 Oct gap down, not the swing high of 1108.72 on 25 Sep. He
spoke 727.17, which is the same 0.382 measured from 548.13. The line he calls a fib at 782.69 is 0.41
over his printed 0.5.

This script's own ladder is built the other way: from the swing low, 548.13, up to the high after
it, 776.73 on 10 Dec, measured down from the high, so 722.78, 689.40 and 662.43. Its 0 is his
trigger, and its 0.236 and 0.5 land on pasted lines, so neither draws a line of its own. It draws no
ladder of a fall, which is what his is.

Two of his lines sat on older ones: 726.97 was 0.11 under 727.08, the 4 Dec close in the first box,
and 782.69 3.57 under 786.26, "in reach" in a week that topped at 776.73 and naming the retired
996.38. Asked first, the owner said to remove both, and they went to
`docs/mu_levels_retired_dec13.txt` first, verbatim. The replay checks every price and call, the
candle matches above and his fib's arithmetic.

### TSLA, the review of 15 Dec

The Wicked Stocks TSLA review of Tue 15 Dec came in as a pasted transcript. Read beside the 14 Dec
block it is mostly the same map: 420.17, 397.30, 376.79, 348.23, 346.78, 297.38, 269.49 and 231.35
are unchanged, and so is the sell signal, a Friday close below 346.78. What changed:

- **Monday closed above Friday's high, 352.94**, a mini reversal after Friday's new low and higher
  close. He now calls 352.94 an intraday support level, so it is a level and no longer a trigger.
- **Three lines read again**: the speed line at 345.84 (345.34 on Monday), the trend line on the
  daily chart at 321.96 (321.71) and the channel top at 435.58 (433.16 on 11 Dec).
- **Calls:** holding above 345.84, the bottom of a 345.84–348.23 buy area, for 376.79 in 3–5 d,
  397.30 in 1–2 wk and 420.17 in 3–5 wk; a close above 376.79 for 397.30 in 3–5 d; a settle above
  397.30 for the 420s-430s in 1–2 wk; a weekly settle above 420.17 for the 550s within about six
  months; a close below 345.84 for 321.96 by Fri 18 Dec, 297.38 in 2–3 wk and 269.49 by the end of
  Feb; a close below 346.78 for the 260s and the 230s by the end of Q1.
- **The bias:** near-term strength, but 420.17–435.58 is a short sale zone on 3–5 wk and 3–5 mo,
  it could trade 346.78–420.17 through January, and the likelier outcome is a close below 346.78.

It went into the first box as a block dated 2026-12-15, in the 14 Dec block's place (the twelfth
retirement). The judgement calls, each also in `docs/plan_notes.txt`:

- **The 550s call is on 420.17.** He gives it two ways, a weekly settlement above 420.17 and closing
  back above the 420.17–435.58 region; the owner chose 420.17.
- **435.58 is read as the 11 Dec 433.16 a weekly bar later**, the channel top, 2.42 higher, so 433.16
  is its `was` line, dated 8 Dec, a week before the block's Tuesday, the way 270.88 was dated a week
  before the 14 Dec block's Monday. 433.16 stood listed in the 11 Dec block too, so it drew flat
  beside the sloped 435.58; asked, the owner said to remove it, the thirteenth retirement. The
  panel's 435.52 is 0.06 away.
- **269.49 keeps 270.88 as its `was` line, now dated 8 Dec**, for the same reason: dated 7 Dec under
  a Tuesday block it would fall 1.22 a week rather than 1.39. It meets 231.35 on 26 Jun 2027.
- **The two daily lines now run fast across a weekend.** They were read a session and a calendar day
  apart, and the script steps by calendar day, so a week on 345.84 reads 349.34 where five sessions
  draw about 348.34. 345.84 is a trigger and draws flat at the call's price; 321.96 is a target and
  the target test uses the price given.
- **348.23 is listed once**, in the 11 Dec block; the review names it as the top of the buy area, and
  that is in the notes.
- **Selling on a test of 376.79, or in 420.17–435.58, is not a close**, so those are notes, not calls.
- **The call below 346.78 is for a Friday close**, which a daily close cannot test, so that is in its
  note, as with AVGO's < 289.96 of 12 Dec.

The morning brief said every call waiting for its first session would be in force from "the next
close". As of Friday's candles that was wrong for calls dated Tuesday, so it now names the call's
first session when that comes after the next close.

### TSLA, the review of 16 Dec

The Wicked Stocks TSLA review of Wed 16 Dec came in as a pasted transcript, beside a second video of
15 Dec, a next-day setup in round numbers (resistance 378–379, long above 385, short below 362).
Asked which was better, the review: the video's zones sit on the review's own lines, its prices are
rounded off recent candles, and it gives no time. The user said to enter the review in place of the
15 Dec block and leave the video out (the fourteenth retirement). What the review says:

- **Long term, 3–5 months and beyond**, no reason to be long until back over 420.17, the two-year
  channel bottom closed below in July; a case to be short for the 260s, probable on a close this
  week below 346.78.
- **Near term**, Friday, Monday and Tuesday sprang out of 346.34–348.23 to the 3–5 d target 376.79 on
  Tuesday, a ceiling that held. 346.34 is the speed line read again, 345.84 a session before.
- **357.13**, a 5/8 Fibonacci down over only the last three days, can contain intraday selling. A
  close today below it, a retest Thursday of 346.34–348.23.
- **Calls:** above 346.34, buy 346.34–348.23 for the 420s on a 3–5 wk basis; above 376.79, 397.30
  within 2–3 d; a settlement above 397.30, a retest of 420.17–435.58; below 346.34 today, or below
  346.78 this week, exit longs and go short for 297.38 in 2–3 wk and 269.49 by the end of February;
  below 346.78, the 260s over the next few months.

It went into the first box as a block dated 2026-12-16. The judgement calls, each also in
`docs/plan_notes.txt`:

- **"367.79" is read as 376.79.** He says the 3–5 d target met on Tuesday was 367.79. The target he
  gave on 15 Dec was 376.79, Tuesday's high of 379.02 traded through it, he says 376.79 in full twice
  later, and he corrects the same slip himself ("above 367, sorry, 376.79").
- **357.13 checks to the cent**: Tuesday's high 379.02 less 0.618 of the move from the 11 Dec low
  343.60, 35.42, is 357.13.
- **The weekly `was` lines are dated 9 Dec**, a week before the block's Wednesday: 435.58 keeps 433.16
  and 269.49 keeps 270.88, so they keep 2.42 and 1.39 a week, and 269.49 meets 231.35 on 27 Jun 2027.
  346.34 keeps 345.84, dated 15 Dec, and runs ahead of five sessions a week by calendar days as
  345.84 did; it is a trigger and draws flat at the call's price.
- **Both closes carry both targets.** He gives 297.38 and 269.49 for "the week below 346.78 or today
  below 346.34", so each close has both calls; the one below 346.78 wants a Friday close, which a
  daily close cannot test, so that is in its note, as before.
- **Shorting the 370s or the 420s is not a close**, so it is in the bias, not a call. 420.17 is a
  level only now.

On Friday's candles, where the other checks stop, the close of 349.17 is already under 357.13 and
above 346.34, so the morning brief lists both of those calls as starting at Wednesday's close, the
calls' first session, if it holds there. On the real candles Tuesday closed 366.18, above 357.13, so
that call waits for a close below it; the replay checks both on the TSLA fixture to 15 Dec.

### TSLA, the review of 17 Dec

The Wicked Stocks TSLA review of Thu 17 Dec came in as a pasted transcript. Read against the 16 Dec
block it changes little, and the user said to replace that block with it (the seventeenth
retirement). What the review says:

- **Long term**, 420.17, the two-year channel bottom, held the April lows and closed below in July;
  holding below it allows a fall into the narrowing 231.35–269.49 zone, and a close this week,
  Friday, below 346.78 tips its hand, with 269.49 by the end of February. The 230s and 260s are
  "investment grade support", to buy and tuck away.
- **Near term**, the rising speed line, 346.78 on the weekly chart this week and 346.84 on the daily
  today, with 348.23, the 5/8 down, tested last week. The 3–5 d swing from the 340s played out at
  376.79, which may be sold as a 3–5 d swing down. Buy the mid to upper 340s, sell the 420s and 430s,
  through January and beyond.
- **Calls:** above 346.84, 420.17 in 3–5 wk or less; a settle above 376.79, 397.30 by the end of next
  week; a close above 397.30, 420.17–435.58, where it could top out through Q1; a settle above that,
  498.83 within a couple of months and the 550s in 3–5 months, "a long way from that"; a close below
  346.84, 322.47 by the end of next week, 297.38 in 2–3 wk and 269.49 by the end of February; a close
  this week below 346.78, 269.49 by the end of February.

It went into the first box as a block dated 2026-12-17. The judgement calls, each also in
`docs/plan_notes.txt`:

- **346.84 is the speed line read a session on.** Read 346.34 on Wednesday, it is 346.84 on Thursday,
  exactly the 0.50 a day the 16 Dec block's line was already stepping, so 346.34 is its `was` line,
  dated 16 Dec. 346.78 is the same line on the weekly chart, given beside it, so both stand.
- **The weekly `was` lines are dated 10 Dec**, a week before the block's Thursday: 435.58 keeps 433.16
  and 269.49 keeps 270.88, at 2.42 and 1.39 a week, and 269.49 meets 231.35 on 28 Jun 2027, a day
  later than under the 16 Dec block.
- **"If settled above" is read as above 435.58**, the top of the 420.17–435.58 region he names just
  before. 435.58 is then a trigger, so it draws flat at 435.58 as 346.84 does, its `was` line kept.
  On 15 Dec the 550s came from a weekly settle above 420.17. 498.83 is already listed from the 4 Dec
  report and is not listed again.
- **"Yesterday, Tuesday"**: the run to 376.79 was Tuesday's, high 379.02. Wednesday's high was 371.63.
- **The end of next week is Fri 25 Dec**, Christmas, so Thu 24 Dec is the last session for 397.30 and
  322.47.
- **Selling 376.79 or the 420s and 430s names no close and no target**, so it is in the bias.

The garbled numbers are read as on 16 Dec, the context settling each: 4823 as 348.23, 7679 and
"376-7938s" as 376.79, 42017 as 420.17, 34678 as 346.78, "230,1.35" as 231.35, 5.8 as 5/8.

On Friday's candles, where the other checks stop, the close of 349.17 is already above 346.84, so the
morning brief lists the call for 420.17 as starting at Thursday's close, the call's first session, if
it holds there; 346.84 and 346.78 below are the second and third nearest triggers. On the real
candles Wednesday closed 363.56, so it starts Thursday if that close holds above 346.84; the replay
checks it on the TSLA fixture to 16 Dec, and that a close under 346.78 would fire both speed lines'
calls, a daily close being all the script reads.

### MU, the user's trading plan of 14 Dec

The user sent a MU trading plan on Mon 14 Dec. It went into the second box as a block dated
2026-12-14, after the 13 Dec video block, entered as given, the way AVGO's update was: each zone
by both ends, every level unrated, a zone target kept in words in the order written. Its bias is
the last MU bias, so it is the one read; the 12 Dec bias stayed in the box until that block went
the same day, the eleventh retirement.

- **Calls:** a close above 772, the ideal entry (770 the aggressive one, in its note), for
  776–778, the first resistance where some profit is taken, then 784, the main target, and if
  momentum stays strong 787–789, 791–795, 798–800, 810–811, 822–827 and a stretch to 832. Scale
  out approaching 787–789.
- **Puts:** a close below 750, the bottom of 751–750 where the bears take control (entry
  750–749), for 743–738 and minor support 734–735; a close below 734 for 721–719 and 711. Price may
  pause or bounce in 758–745 on the way.
- No stop price is given, so none is entered.

772 carried eight targets, so its label was the longest on any chart, 81 characters; the replay's
limit went from 75 to 81 for it rather than the label dropping any of them. With it gone on 16 Dec
the longest is 45.

Against Yahoo's daily candles to Fri 11 Dec (719.56–764.42, close 756.75): 776–778 holds the 10 Dec
high 776.73, 751–750 sits on the 13 Nov low 750.25, 743 and 738 are the 4 Dec and 1 Dec highs to
the dollar, and 721–719 holds Friday's low 719.56. Friday closed between the two triggers, inside
758–745, so 750 is 0.11 ATR away and 772 0.24.

Several lines sat on the video's: 776–778 held its trigger 776.73 and 798–800 its 799.70; 784 was
1.31 over its 782.69, 810–811 2.16 over its 807.84 and 822–827 0.54 under its 827.54. Asked, the
owner said to remove the whole video block, the tenth retirement. Two older lines stood beside
this plan's: 751 1.30 under the 12 Dec trigger 752.30, which went with its block the same day, the
eleventh retirement, and 721–719 holding the 6 Dec 720.69, which stays.

**Retired 16 Dec** (the sixteenth retirement). The plan played out on its day: Mon 14 Dec traded
from 765.26 to 806.34, through 772 and every call target up to 798–800, then fell through 751–750 to
738.27 and closed 739.65. The user found MU carrying too many levels and said to retire the whole
plan, so it is in `docs/mu_plan_retired_dec16.txt`.

### AVGO, the user's update of 14 Dec

The user sent an AVGO update on Mon 14 Dec. It went into the second box as a block dated
2026-12-14, after the Market Leaders block of 12 Dec, entered as given: each zone by both ends,
every level unrated, a zone target kept in words in the order written. Its bias is the last
AVGO bias, so it is the one read. The 12 Dec block, its bias and its five calls stay in the box.

- **Down:** a daily close below 353 for 346–343, 337–334 and even 329–332, with 350 a major floor
  in between. The swing long bought on 14 Dec to hold a few days works only on a close above 353,
  and names no target, so it is a level and part of the bias, not a call.
- **Up:** past 370 for call options, the ideal buy-in 372, a small speed bump at 375–376, then 380
  (the first small goal, in 380–385), 388–392, 399–402 and 407–414. Below 370 on 15 Dec, his
  "tomorrow", it is scalps only, which is in the 370 note.

Against Yahoo's daily candles to Fri 11 Dec (329.50–353.22, close 350.80):

| his line | on the candles |
|---|---|
| 353, finish the day above it | 0.22 under Fri's high, 353.22, the top of the leg from the 25 Nov low |
| 370, push past it | just over the Nov double top, 369.82 on 12 Nov, and the major fib 0.618 at 368.29 |
| 375–376, the speed bump | the 6 and 7 Oct closes, 375.81 and 376.51 |
| 380, the first goal | under the 6 Oct high, 380.84 |
| 346–343 | the 3 and 10 Dec highs, 345.67 and 345.70 |
| 337–334 | the 3 Dec low 337.81 and the 2 Dec low 334.93, with the major 0.786 at 333.84 |
| 329–332 | holds Fri's low, 329.50 |

The fib layer folds four of its six nearest fibs onto these lines, 353.22 on 353, 368.29 on 370,
392.48 on 392 and 333.84 on 334, so they draw no line of their own. Nine of the prices are the 11
Dec plan's again (402, 399, 392, 388, 385, 380, 376, 372 and 370). The replay had held them out
of both boxes since that plan was retired; given anew, they are levels again, and the rest of that
plan's prices stay out. Three lines sat near the 12 Dec block's: 353 was 0.58 under 353.58, which
carried a call each way, and 388–392 and 407–414 held 390.43 and 407.55. Asked, the owner said to
remove the whole 12 Dec block, the ninth retirement, so this block is AVGO's only one.

### QQQ, SNDK and NVDA, the user's Friday swing maps of 17 Dec

The user sent three charts on Thu 17 Dec, each a swing map for Fri 18 Dec drawn on the daily candles
to 16 Dec, with a 1H snapshot of 17 Dec. They went into the second box as three blocks dated
2026-12-17, after everything else, entered as the user's own plans are: each zone by both ends,
every level unrated, a zone target kept in words. Each bias is the map's own words, so it is the
last bias of its ticker and the one read. The same day, asked, the owner retired the older QQQ, NVDA
and SNDK blocks (the eighteenth retirement, under Retiring a plan), so each map is its ticker's only
block.

| map | up, on a 1H close above and hold | down | decision |
|---|---|---|---|
| QQQ (664.05) | 666 → 670.95 first, then the 675.47–677.74 stretch | < 659 → 650–652, then 640–642; a failed reclaim of 659 favours the pullback | 664–666 |
| SNDK (97.69) | 98.50 → 100–101.30 first, then the 103–106.50 stretch; 101.26 is the 78.6% | < 95 → 92–93; < 92, 87.20 comes into view | 97–98.50 |
| NVDA (135.83) | 138 → 139–141 first, then the 144–146 stretch, the 61.8%; 139.12 is the 50% | < 132 → 128–130, then 123–125; < 118.25 the rebound base breaks | 134–138 |

The script reads a call on the day's close, not on a 1H close, so each fires on the close of the
day that ends through its trigger. NVDA's 118.25 names no target, so it is a level and part of the
bias, not a call. The swing each map draws is printed on Yahoo's daily candles to the cent (QQQ's
3 Dec high 675.47, 10 Dec high 657.43 and 15 Dec low 626.34; NVDA's 1 Dec high 159.98, 9 Dec high
134.39 and 16 Dec low 118.25; SNDK's 4 Dec high 106.48, 10 Dec high 96.30 and 15 Dec low 82.11), and
the two fibs are the swing's own: 139.12 the 50% of 159.98 to 118.25, 101.26 the 78.6% of 106.48 to
82.11. The swing points that only mark the drawn swing are not targets and stay out; 675.47 the QQQ
map names, so it went in, the replay having held it out as the video's ladder top until then.

Beside the older lines, before they went: QQQ's 650–652 sat 0.98 over the video's 649.02 and 640–642
held its 640.85; NVDA's 134–138 held the video's 134.5; SNDK's 106.50 was 0.02 over the 106.48 of 8
Dec, and its map put 11 lines among that block's 11, for 22 in all.

### AVGO: the 11 Dec trade plan, as a fib swing plan, 12 Dec

**Replaced the same day** by the Market Leaders weekly of 12 Dec at the user's request (see the
fifth retirement under Retiring a plan); the plan below is archived whole in
`docs/avgo_plan_retired_dec12.txt` and is kept here as the record of how it was built.

A trade plan the user sent on 11 Dec, entered as given in the second box; it replaced the 6 Dec
weekly read (see Retiring a plan). On 12 Dec the user asked for half its 24 levels gone and a
logical plan for a swing trader according to the fibs, and then for the levels close to each other
gone as well. Seven are left, the plan's own prices unchanged and one line per zone: its entry 370,
its final support 335, its ✕ 326 and its targets 380, 392 (388–392), 400 (400–402) and 410
(410–412). The calls and bias are Claude's, read off the fib layer's two ladders on the daily chart
at the 11 Dec close (ATR 19.28). No fib price was added as a level: the dotted fib lines draw them,
and a computed number may only fill a ticker with nothing pasted.

| ladder | swing | fibs the plan uses |
|---|---|---|
| recent (3 ATR) | 278.00 on 25 Nov → 353.22 on 11 Dec, still rising | 0.236 335.47, 0.382 324.49, 0.618 306.73, 0.786 294.10 |
| major (5 ATR) | 289.96 on 30 Mar → 495.00 on 3 Jun, the decline from it at 278.00 | 0.786 333.84, 0.618 368.29, 0.5 392.48, 0.382 416.67 |

The plan's levels land on them: **335** on the recent 0.236 and the major 0.786 together, **326**
just over the recent 0.382, **370** over the major 0.618 and the November double top (369.82 on
12 Nov, 369.26 on 19 Nov), **392** on the major 0.5 and **410** under the major 0.382. The swings
say the rest: lower highs at 432.73, 380.84 and 369.82, a lower low at 278.00 and a higher low at
300.75 on 7 Dec, so a close over 369.82 is the first higher high. A shorter chart runs its ladders
off its own swings, so its fibs are not these.

| call | what it is | risk |
|---|---|---|
| ▲ 335 → 370 | the pullback buy: a daily close back over 335 after a dip under it. Take profit into 367–370 | ✕ a close under 326, about 9: 370 is 3.9R |
| ▲ 370 → 380 / 392 | the breakout: back over the major 0.618 and the first higher high | ✕ a close back under 353.22, the high of the leg, about 17: 392 is 1.3R |
| ▲ 392 → 400 / 410 | over the major 0.5, to 400–402 and 410–412 | 410 is 2.4R from the 370 entry |
| ▼ 326 → 300s | ✕ for the long plan: the recent 0.618 and 0.786, with the 300.75 higher low between | |

- **Don't chase 350.80.** Friday closed 19 under 370, where the 0.618 and the double top sit, with
  25 of risk to 326. The edge is at 335 on a pullback or over 370 on a breakout, not in between.
- **The ▲ 335 has fired twice**: on 1 Dec, stopped by the ▼ 326 on the 4 Dec close, and on
  11 Dec, the close from 322.66 to 350.80. It re-arms on the first later close more than 0.75 ATR,
  about 14.5, from 335, so over about 349.5, and the next dip that closes back over 335 then fires
  it again; that is the entry it is there for.
- **The fibs will move.** A new high of the leg lifts the recent ladder, so the pullback buy then
  sits higher on the dotted lines than 335. A rise to about 374 (278.00 + 5 ATR) confirms 278.00
  as a major low and redraws the major ladder from it, so 392.48 and 416.67 leave the chart; 392
  and 410 stay, as the plan's own levels. The notes quote the 11 Dec values and say so.
- **The ✕ target is words.** Under 326 the plan names nothing, so `300s` names the area the recent
  fibs and the 7 Dec low point to, without putting a computed price on the chart.
- **AVGO drew 7 lines** while the plan stood: 3 levels and 4 triggers, each trigger on a kept level, plus the
  Fibonacci lines. It was 12 at the first trim, 24 with the full plan and 31 with the 6 Dec read.

## A line read twice draws sloped, 12 Dec

A channel bottom or a trend line is not flat, and the weekly reads show it: the same line is
given at one price one week and at another the next. Until 12 Dec the newer reading replaced the
older and the level drew flat. On request it now draws as the line through both.

The only thing added to a pasted block is a `was` line directly under the level:

```
  453.57 -  ...the note as given...
  was 456.96 on 2026-12-06
```

It says what the same line read the time before. The 23 levels retired on 12 Dec are the 23 that
carried one, 22 since MU's 992.50 went with its block on 14 Dec, its was line kept in
`docs/mu_weekly_retired_dec14.txt`; the pairings are the ones listed under the sixth retirement, and the retired lines
are still word for word in `docs/market_leaders_levels_retired_dec12.txt`.

How a day's price is worked out:

- A reading made on a day the market is shut holds from the Monday after: the 12 Dec reads from
  Mon 14 Dec, the 6 Dec reads from Mon 7 Dec.
- On its own day each reading is exactly the price given. Any other day is the newer price plus
  a seventh of the week's difference for each calendar day from it, stepped once a day, so a
  Monday takes the weekend's three days at once. TSM's 453.57, was 456.96: 455.02 on Fri 11 Dec,
  453.57 on Mon 14 Dec, 451.63 on Fri 18 Dec, 450.18 on Mon 21 Dec. (MU's 992.50, was 996.38, the
  example here until its block went on 14 Dec, read 994.16 on Fri 11 Dec and 990.28 on Fri 18 Dec.)
- **Only the two readings are given. Every other day's price is worked out**, and the hover says
  so in those words. The price given is never changed in the script.

On the chart the line runs sloped from the older reading's day to the last bar, then flat to its
label. The label leads with the price on the last day the chart shows and what the line moves in
a week, `↗ 2.01/wk` or `↘ 3.39/wk`.

Three things stay at the stated price on purpose:

- **A level that is also a trigger is not sloped.** MSFT's call says "a close below 453.14", so the
  trigger line, the fire test and the target test all use 453.14. Its hover carries the two
  readings.
- Targets and time windows.
- The dashboard's list of key levels.

`Slope a line that has two readings` in the settings turns it off, and every level draws flat at
the newer reading as before.

Next week's reading replaces the level and the current one becomes its `was` line; the older
reading goes to an archive first, as any retirement does.

## The days each level was tested, 12 Dec

On request each pasted level counts its tests. On every daily close, from the day its block was
made (its `from` line), or from 30 Nov where the block has none:

- a day whose low came within 0.10 of the daily ATR of the level, after a close above it, tested
  it from above; a day whose high came that near after a close below it, from below;
- the day's own close decides it: back on the side it came from is **held**, through the level is
  **closed through**. A day is one test however long it stayed there.

The label carries `held 3/5`, three of five tests held, and the hover the days: "Tested on 5
days since 30 Nov: held 3, closed through 2. Last on 4 Dec, closed through." A sloped line is
tested at its price on that day. Checked on Yahoo's daily candles to 11 Dec:

| level | held | closed through | last |
|---|---|---|---|
| TSLA 428.14 | 2 | 0 | 3 Dec |
| TSLA 417.83 | 3 | 2 | 4 Dec |
| TSLA 350.13 | 3 | 1 | 11 Dec |
| SNDK 88.22 | 6 | 2 | the close through on 10 Dec the setup review found by hand |
| SPY 708.87, from 10 Dec | 1 | 1 | |

`held` counts a hold as support and a hold as resistance alike: TSLA's 350.13 held from above on
8 Dec, was closed through on the 9th, and held from below on the 10th and 11th. The hover's
last line says which way the last one went, the count does not. The 12 Dec blocks show nothing
yet, their first session being 14 Dec. The settings can turn the count off or change the 0.10.

## Alerts on a call's two ends, 12 Dec

On request the script raises an alert on the bar a call's target is reached, and on the first
bar after its time window has ended without it. One alert a bar names every call it is true
of. AMD's call above 382.61 would read `AMD: 514.29 (1–2 wk) reached, from ▲ 382.61`, or
`AMD: 514.29 (1–2 wk) not reached in its time, from ▲ 382.61`. A target reached only after its
window says `reached, after its time`.

The script cannot create the alert; that is done once per chart in TradingView: Alert, Condition
`Swing Levels`, then `Any alert() function call`. It fires only while the chart's symbol has an
alert set, on whatever timeframe that chart was on when the alert was made. Nothing alerts on a
trigger firing; that was idea 1 on the list and was not asked for. The two trendline alerts are
as they were.

## The morning brief, 12 Dec

On request, `tools/morning-brief.py` says each trading morning what the last daily close did to
the plan. It takes every ticker in the two paste boxes, reads a year of Yahoo's daily candles
for each, leaves out a session still trading, and reports five things as of the last finished
session:

| section | what is in it |
|---|---|
| Fired at the close | calls whose trigger was crossed on that close, with the call's own note; calls that came into force on it; and a cross that started no clock because its call is dated later |
| Targets reached or out of time | a target traded through that day, with the day's low or high; a window whose time ended that day without its target |
| In force | every call whose clock is running and whose target is still ahead: trigger, target, window dates, how far the close is from the target, and whether the close has gone back through the trigger |
| Start at the next close | calls of a block dated after the last candle whose trigger the close is already through: they are in force from the next close if that holds |
| Within reach of the next close | triggers the close has not crossed that sit within half a daily ATR of it, nearest first, and whether a trigger is quiet after its last cross. A call dated after the last candle is never quiet: the Pine arms it again on its first session, whatever its trigger did before (fixed 13 Dec, when MU's 726.97, crossed on 10 Dec, read as quiet) |

It reads the plan and applies the rules with `tools/swing_plan.py`, the same code the replay
checks against the Pine, so the brief cannot read a call another way than the checks do. The
parser, the fire rule and the test count moved there from the replay on 12 Dec; the replay's
output was identical before and after the move. On the stored candles to 11 Dec the brief
gives what the replay had already established: AMD's 382.61 for 514.29 in force since 7 Dec with
its window 14 to 21 Dec, SNDK's 88.22 reached on 9 Dec, the fires of 10 Dec, and the eleven
calls of 12 Dec that start at Monday's close if it holds. Run live from Yahoo on 12 Dec it gave
the same brief as the stored candles, line for line.

```
python3 tools/morning-brief.py                  # fresh candles from Yahoo
python3 tools/morning-brief.py --fixtures       # the stored candles, to 11 Dec
python3 tools/morning-brief.py --asof 2026-12-10
python3 tools/morning-brief.py --near 1         # triggers within a whole daily ATR
```

A scheduled task ran it Monday to Friday at 08:43 Kyiv time from 12 Dec. The same day, on
request, that task was given the ledger brief below instead, for the stocks not followed so
closely. This one still runs by hand with the commands above.

What it cannot know:

- **It reads Yahoo, the chart reads TradingView.** The two can differ by a cent, and a close
  that near a trigger can fire on one and not the other. The chart is what counts.
- **It follows the script as committed**: the plan in the two boxes and the settings as shipped
  (clocks from 30 Nov, re-arm at 0.75 ATR). A box or a setting changed by hand in TradingView is
  not seen.
- It runs on market holidays too and then repeats the last close.
- The in-force list only grows shorter when a target is reached or a window ends: a call with a
  price target and no time stays on it.

## The ledger brief, 12 Dec

On request: the morning brief named the tickers of the plan, which are the ones already watched.
`tools/ledger-brief.py` says the same kind of thing about the rest: every stock on the IsItaBUY
pattern ledger (`data/patternWatchlist.ts`) that the plan does not name, 175 of them on 11 Dec
with 776 setups between them.

| section | what is in it |
|---|---|
| Broke at the close | setups whose signal or confirmation is dated that close: the level it closed through, the close, the target and how far it is, the invalidation |
| Targets reached, failed or come apart | a setup the ledger held the close before and no longer holds, whose target that day's candle reached within the ledger's own 0.5%; new rows of `completedCalls.json` and `failedCalls.json`; setups newly at risk or back at their line; shown setups that came apart and need a redraw |
| Back at their entry | the site's **Near entry** filter: a shown, confirmed break back within 3% of its line and not past it |
| Fresh breaks still working | the site's **Fresh** filter less that close's own: shown breaks confirmed in the ten days before and not given back |
| Within reach of the next close | pending setups whose next trigger is within half a daily ATR of the close: a forming one against its signal level, a signalled one against its confirm, an either-way one against the nearer side |

A stock gets one line a section and side, with a count of its other setups that say the same.
Each section shows ten lines and names the tickers of the rest; `--top` changes that. The few
readings posted or checked by hand come first and are marked. Everything unmarked was drawn by
the site's detector and nobody has looked at it: 740 of the 776 on 11 Dec. A target more than
40% from the close is called a far target and sorted after the others; the ledger's own notes
have the drawings its height check flags at a median 40.7% of room against 20.6% for the rest,
and call that a long horizon, not a fault. A weekly setup is said to be judged on a Friday's
close and a monthly one on the month's last, which is the ledger's rule.

It reads only what is committed, through `git show`: the ledger, the two finished-call files
and the daily candles at `origin/main`, where the site's nightly run commits them, and the
ledger of the close before from the same history. It fetches nothing from the network and
writes nothing. The parser is the site's own `pattern_watchlist.py`. The two filters and the
target tolerance are the site's constants, and the replay fails if `setupFacets.ts` changes
them.

```
python3 tools/ledger-brief.py                # the ledger as it stands on origin/main
python3 tools/ledger-brief.py --ref HEAD     # another commit's ledger
python3 tools/ledger-brief.py --top 20       # longer lists
python3 tools/ledger-brief.py --near 1       # triggers within a whole daily ATR
python3 tools/ledger-brief.py --with-plan    # keep the plan's tickers in
```

For the close of 11 Dec it gave 34 stocks that broke, five targets reached (LQDA, XOP, TWLO,
CRM, MARA, each checked against that day's candle), three breaks failed, eleven back at their
entry, thirty fresh breaks and 53 stocks within reach. The scheduled task
`Swing Levels morning brief` runs it Monday to Friday at 08:43 Kyiv time, 01:43 in New York, in
a new session each time, and reports what the tool prints.

What it cannot know:

- **The levels are the ledger's, and nearly all of them are a machine's.** The brief repeats
  them; it does not judge them. A break on a stock nobody has looked at is a place to look, not a
  call.
- **It is as fresh as the last nightly commit on `main`.** If that run failed, the brief covers
  the close before and its heading says which.
- **A target counts as reached when the setup is gone and the candle touched it.** The site
  removes a finished setup without always recording why, so this is inferred, from the same test
  the site applies.
- It does not know market holidays: "the next close" is the next weekday's.

## How often the script runs, 12 Dec

Asked to make sure it does not refresh so often that it slows a chart. What TradingView's own
pages say, read 12 Dec:

- **Every indicator runs on every price update of the open bar**, and there is no setting that
  makes an indicator run less often; running once a bar is a strategy's setting. On the bars
  before the open one the script runs once each, when it loads.
- **The drawing cannot be skipped between updates.** Before each update TradingView removes what
  the script drew on the open bar the update before, so a script that sat one out would show the
  drawings of the last bar's close until the next one. The lines and labels are therefore redrawn
  on each update, which is what every indicator that draws on the last bar does.
- **Scrolling or zooming no longer reloads the script** (15 Dec). TradingView runs a script again,
  every bar of it, on each scroll and zoom when it reads which bars are in view. This one read them
  for one thing, the height of a label row (see Stacking), and on 15 Dec, asked, the user had it
  taken out. Rows are measured on the last 150 bars (100 until 16 Dec), the span the level lines are
  drawn over, which fits a chart showing those lines and not other zooms; `Label spacing ×` makes up
  the difference by hand.

What it already does to stay light is under Cost below: the trendline search runs only when a
pivot confirms, the daily rules run once a daily close, and the volume profile gathers its small
bars only near the end of the chart.

## Breaks

A triangle on the bar that closes through a trendline, plus an `alertcondition` for each side. The
triangle is green under a close up through the resistance line and red over a close down through
the support line, as the trigger arrows are (17 Dec, on request: it took the broken line's colour,
and a break up in red read as bearish).
Because a trendline is rebuilt whenever a new pivot confirms, a mark shows a close through the line
*as it stood at the time*. That is the honest reading, but it means old marks can sit off the line
currently drawn.

## Cost

The pair search runs only when a new pivot confirms — the one moment the answer can change — plus
on the last bar so the live chart is current. Running it every bar would be the same answer at
several thousand times the cost. Each candidate's validity scan is capped at 400 bars, which is
also why `max_bars_back` is set to 500. Since 17 Dec there are up to 15 candidates a side and the
line drawn, against 10, so a search costs about half as much again.

**Drawings far back (17 Dec, reported from the chart).** "Error on bar 20127: The requested
historical offset (695) is beyond the historical buffer's limit (694)", at `addLine` from `vpMark`:
the previous day's value area line, drawn from where that day began, 695 bars back. A drawing
placed by bar reads the time of the bar it starts on, and the script kept less of it than that.
`max_bars_back(time, 5000)` now keeps 5000 bars of it, and `addLine` starts any line further back
than 4999 bars at 4999, on the line itself, so a sloped one keeps its slope. The value area's
histogram and the AVWAP curves already stopped there; the trendlines, the clusters and the
Fibonacci lines start at a pivot or a swing and did not. The code that drew the value area lines
from the period's start is from 12 Dec; what set the limit at 694 bars on that chart cannot be seen
from here.

The volume profile gathers its small bars only from three periods and two weeks before the chart's
last bar (15 Dec). It draws the current period and the one before, and until then it gathered every
period in the chart's history and threw each away a period later. The cut is always before the
previous period began, so both are whole and draw exactly as before; see VWAP and the volume
profile.

## The size limit, 12 Dec

TradingView refused the script on 12 Dec: `Compiled code contains too many tokens: 102414. The
limit is 100256`. Its compiler counts the text inside a script as well as the code, and the
script was 39,711 characters of code, with the spaces and comments out, around 78,188 characters
of text: 52,858 in the two paste boxes and 20,582 in settings tooltips. The user said to delete
the description text, so three things went:

| what | before | after | where it is now |
|---|---|---|---|
| comments in the paste boxes, 57 of them | 20,871 characters | 0 | `docs/plan_notes.txt`, word for word, each under the line it stood after |
| settings tooltips, 54 | 20,582 characters | 8 short ones, 362 | the sections of this README |
| the header comment | 72 lines | 6 | this README; comments do not count, it was only shortened |

No level, call, bias or `from` line was touched: every ticker parses to the same levels and calls
as before, which was checked line for line when the comments were lifted out. The boxes now hold
only what the script reads, and the rule is in `RULES.md`. The colour inputs that shared a row
(`inline`) are one to a row, which removes the editor's warning CW10026.

How TradingView counts is not published beyond "the size of the translated script", and it shows
the count only when the limit is broken. The replay carries an estimate, code characters plus
text characters, and fails at 90,000; the script that broke the limit reads 117,899 by it, the
slimmed one 75,927, 80,638 with the sloped lines, the test counter and the alerts added, 82,628 with the hover explanations, 82,985 with TSLA's 14 Dec block, 84,313 with MU's video, 84,126 after two of MU's 6 Dec levels were retired, 83,720 after the eighth retirement, 85,718 with AVGO's 14 Dec update, 83,766 after its 12 Dec block was retired, 86,359 with MU's 14 Dec plan, 85,031 after MU's video block was retired, 84,227 after its 12 Dec block was, 85,110 with TSLA's 15 Dec review in place of its 14 Dec block, 84,992 after TSLA's 433.16 was retired 84,844 once the zoom reading went and the profile gathered only its last periods, 84,307 with TSLA's 16 Dec review in place of its 15 Dec block, 81,370 after TSLA's 16 panel minors and MU's 14 Dec plan were retired, 81,842 with TSLA's 17 Dec review in place of its 16 Dec block, 84,306 with the fast-chart rules of 17 Dec, 84,700 with the larger chunks kept to MU, 84,809 once no drawing starts past the bars kept, 84,901 with a folded fib's explanation said once, 85,520 with the swings read off the regular session on an extended-hours chart, 85,529 once its switch was renamed from `fibOn`, a name already taken, 88,216 with the user's Friday swing maps of 17 Dec for QQQ, SNDK and NVDA, 84,758 once the older QQQ, NVDA and SNDK blocks were retired, 89,069 with the swing map, 84,657 with the Market Leaders weekly of 19 Dec in place of the 12 Dec blocks, AVGO's 14 Dec update and META's and AMZN's 10 Dec blocks, 82,905 with TSLA's 21 Dec block, in short notes, in place of its 17 Dec one, 85,890 with the
fast charts' fallback to the nearest swings of 22 Dec, 85,742 once SPY's call below 696.49 was retired, 85,856 with TSLA's 23 Dec report in place of its 21 Dec block, 86,117 with its 24 Dec review in place of the 23 Dec report, 86,148 with its 28 Dec report in place of the 24 Dec review, 86,576 with the preferred side drawn
in colour and the other gray, and 85,545 with the Market Leaders blocks for the week of 28 Dec, in short
notes, in place of the 19 Dec ones, 85,882 with the six lines of the weekly charts, 85,895 with TSLA's `prefer down`, 88,197 with MU's retired levels back, 88,553 with its three readings of the falling line, and 86,178 with MU down to the video's major levels and `auto` (the code 327 longer), 3,822 under the limit. **The script cannot be compiled from here**, so each build is checked by
pasting it into TradingView.

## The review of 12 Dec

The script was read end to end for bugs and for places where it contradicts itself, and every
call was replayed against a year of daily closes. Three things were wrong in the code and are
fixed. Two more were in how the plan is read; closing them added lines to the paste, so they waited
for a yes, which came the same day.

**Fixed**

| what | what it did | now |
|---|---|---|
| `next up` / `next down` | took the nearest trigger by price, whichever way it pointed, then looked up its targets for the row's own direction. A down call above the close has none, so MSFT read `453.14 →` with nothing after it, and INTC `56.94 →`, TSM `384.82 →`, META `679.60 →` below, MU `752.30 →` below | the nearest **up** call at or above the close, and the nearest **down** call at or below it. MSFT reads `477.83 → 550s (by 31 Mar)` |
| target reached | tested the chart's own bar, `time > ft`. On a weekly or monthly chart the bar holding the fire was never read, so a target reached later in that week was missed. On a market that never shuts, the day after the fire opens exactly at `ft` and was skipped | read by days over 1D, and `time >= ft` under it |
| a level under a trigger | a list level at a trigger's price draws once, as the trigger, and its own note was then on the chart nowhere. 39 levels, MSFT's 453.14 `Ceiling of the broken support…` among them | the level's stars and note are on the trigger's hover, under the calls |

**Every clock started on 30 Nov** (fixed the same day, on request)

`Start the clocks from` was one date for the whole plan, and most calls in it are from 10 and
12 Dec. A close through a trigger between 30 Nov and the day the call was made started that
call's clock anyway:

| call | made | clock had started | what the chart said | now |
|---|---|---|---|---|
| INTC < 56.94 → 51.28, 3–5 d | 12 Dec | 7 Dec | window 10–12 Dec, already over: `target missed` on the first day after the call | in force from the close of Mon 14 Dec if it closes under 56.94, window 17–19 Dec |
| GOOGL < 292.63 → 252.95, 1–2 wk | 12 Dec | 2 Dec | window 9–16 Dec, ten days ahead of the call | in force from 14 Dec the same way, window 21–28 Dec |
| GOOGL > 292.63 → 332.57 by 31 Jan | 12 Dec | 30 Nov | open, at a close of 268.85, on a close above that the call still waits for | waits for that close |
| INTC > 60.12 → 84.75 / 102.21 | 12 Dec | 1 Dec | open, at a close of 54.65, the same way | waits |
| SPCX < 137.34 → 104.83, 3–5 wk | 12 Dec | 4 Dec | open, though the close has been back above 137.34 since 9 Dec | waits |

Moving the one date to 12 Dec was no cure: IWM's close below 265 on 10 Dec was a real fire of a
call made that day. Each dated block now carries a `from` line instead: `from 2026-12-12` in the
eleven Market Leaders blocks of 12 Dec, `from 2026-12-10` in the six blocks of the 10 Dec video
that hold a call (SPY, QQQ, NVDA, IWM, META, AMZN), and `from 2026-12-06` in the block of AMD's
restored call. Eighteen lines were added to the paste and nothing else in it changed. The setup
review below added three more, for TSLA's calls of 11 Dec and the SNDK and AKAM calls of 8 Dec,
so every call in the plan now has its day.
The market is shut on Sat 12 and Sun 13 Dec, so nothing dated 12 Dec starts before the close of
Mon 14 Dec. See *Time windows* for the rule.

**Calls already past their trigger** (fixed the same day, on request)

A trigger fires on a close *through* its price. Four calls are worded as holding above or below a
price the close is already beyond, so as written they never fired and their clocks never started
unless price first went back. With a day of their own they are in force as made:

| call | in force from | what it shows |
|---|---|---|
| AMD > 382.61 → 514.29, 1–2 wk | the close of Mon 7 Dec, the first session after 6 Dec | `▲ in force`, window 14–21 Dec |
| PLTR > 146.89 → low-200s | the close of Mon 14 Dec, if it closes above 146.89 | `▲ in force`; a target in words has no box |
| TSM < 384.82 → 291.48 | 14 Dec, if it closes below 384.82 | `▼ in force`; no time was given, so no box |
| AVGO < 353.58 → 289.96, retired 14 Dec with its block | 14 Dec, if it closes below 353.58 | `▼ in force`, beside the `▲` on the same price, which waits |

The same rule puts every other 12 Dec call that the close is already through in force on
14 Dec: MSFT < 453.14, META > 679.60, SPCX > 137.34 and INTC < 56.94, the ones the commentary
spoke of as already under way. MU > 752.30 was one until its block went on 14 Dec (the eleventh
retirement).

**Noted, as given**

- Levels a few cents apart, from two sources: META 648.4 and 648.5. Each draws its own line. AMZN
  239.45 and 239.5 stood here too; 239.5 went on 13 Dec (the eighth retirement), its call staying. The two pairs a week apart that stood here, MSFT 350.55 and 350.60 and PLTR
  109.02 and 109.13, lost their older reading the same day (the sixth retirement).
- AMD carries the restored 6 Dec call above 382.61 beside the 12 Dec call below 387.88. They are
  the same rising channel bottom read a week apart, 5.27 apart, and between the two both hold.
- GOOGL 292.63 and SPCX 137.34 each carry a call both ways, so each draws two trigger lines on one
  price, one label for each direction. AVGO 353.58 did too until its block went on 14 Dec.

## The setup review of 12 Dec

Every block was read against the transcript or plan it came from and against the candles to
11 Dec. Every price in the eleven Market Leaders blocks of 12 Dec matches its transcript. What was
off, and what was done:

| what | where | done |
|---|---|---|
| a tag took the hopeful reading | META > 679.60 → 805.45 was tagged by 31 Jan. The commentary says in play over the next two to three months, twice, and by the end of January only as what could happen | tag `@2-3m`, note reworded |
| a holding call was left in the bias | AMZN: holding above 239.45, 309.10 over three to five months. TSLA: until a close below 344.31, still a go-long strategy for three to five week swing traders, into the 410s up to the 430s. AMD's, INTC's, TSM's, PLTR's and AVGO's holding calls were entered as calls; these two were not, because a call the close was already through could not run | entered as calls, `> 239.45 => 309.10 @3-5m` and `> 344.31 => 417.83` / `433.16 @3-5w`. TSLA's is in force from the 11 Dec close, window 1–15 Jan |
| three blocks of calls had no day | TSLA 11 Dec, SNDK and AKAM 8 Dec | `from` lines added |
| SNDK's words were three days old | bias and the 88.22 note said 88.22 held on closes. It was lost on 10 Dec, closes of 85.43 and 85.59, low 82.62, and the call under it for 78.25 fired | bias, note and comment rewritten from the candles. The levels and calls are as they were |
| AKAM's words were three days old | bias spoke of a pullback still to come. The entry fired on the 8 Dec close, 113.62, and price closed back under it on 10 Dec, 107.94, then 109.33 | bias and comment rewritten from the candles |
| in force said of a finished call | SNDK's 99.25 for 88.22 was reached the day after it started | the label says in force only while a target is still ahead |
| two README rows in the wrong table | META's and AMZN's ticker rows had been written over their rows in the Fibonacci ladder table on 12 Dec | both tables restored |

SNDK's and AKAM's calls and notes are Claude's own, drawn on 8 Dec, so they were rewritten
without asking. Nothing the user gave was edited or removed.

**Last week's reading of a line beside this week's, asked and then done.** The 6 Dec levels
stayed in the first box when the 12 Dec blocks went in. Twenty-three of them are a sloped line or
a zone that the 12 Dec commentary read again a week on, so the chart drew the same line twice, a
few cents or a few dollars apart, and the older one's note often named a call that was retired.
They are levels the user gave, so the review listed them and waited. The user said to retire them
the same day: they are archived in `docs/market_leaders_levels_retired_dec12.txt` and out of the
first box, the sixth retirement under Retiring a plan, where the 23 pairs are listed. AMD's 382.61
and 514.29 pair with 387.88 and 519.56 the same way and stay: the restored 6 Dec call stands on
them.

**Noted, left as given**

- TSLA's calls above 362.45 and below 344.31 were for the close of Fri 11 Dec, which fired
  neither. They stay ready, and the two dated for 15 and 18 Dec show no box if they fire after
  those days.
- Most 12 Dec calls say *this week*, the week of 14 Dec. They stay ready after it until the next
  weekly replaces them.

## Honest limits

- **Nothing here is fitted.** Scalp Levels' `u` is a measured multiple of ATR with a published
  error distribution across 22 real ladders. The numbers in this script — 0.5 ATR clustering, 6
  and 8 ATR distance caps, the 100-bar, 38-row label spacing — are reasonable starting points
  that were sanity checked on four symbols. They are not calibrated and should not be quoted as
  if they were.
- **Four symbols is not a sample.** TSLA, MU, SPY and QQQ on daily bars found two real defects,
  which is evidence the checking was worth doing, not evidence that no defects remain.
- **A pivot is confirmed late, always.** See the first section.
- **The Fibonacci swing sizes are a starting point too.** 3 and 5 ATR were checked on two years
  of daily candles of seven symbols against one trader's ladders. On a 1h chart a 3 ATR turn is an
  intraday swing he would not draw.
- **"No valid line" will happen often**, and more often on noisy charts or with the strict wick
  setting. That is the design.
- **The daily close on an intraday chart is not compiled here.** The daily-close firing (12 Dec)
  rests on `request.security` with `lookahead_on`, read only on the bar that ends the day, and
  `request.security_lower_tf` over 1D. Both static checks pass and the replay mirrors the rule on
  daily candles, but only TradingView runs it: the first look at a 1h chart is the real test.

- **The VWAP and the volume profile are not compiled here either.** `ta.vwap` with a band, three
  `plot` calls and a `fill`, a second `request.security_lower_tf` for the smaller bars, and two
  `polyline` curves for the swing-anchored VWAPs. The
  arithmetic is checked in Python on Yahoo's bars; what TradingView hands back for the smaller
  bars, how far back it has them, and whether a bar still trading is counted once are only seen
  on a chart. The profile also assumes a bar's volume is spread evenly over its range, which is
  the usual approximation and still one.

- **The sloped lines, the test counter and the target alerts are not compiled here either**
  (12 Dec). The arithmetic is mirrored in the replay on Yahoo's daily candles; what TradingView
  draws, and when an alert actually arrives, is only seen there. Three of the 23 pairings behind
  the slopes are the least certain of the retirement: MSFT 448.98 with 451.13, SPCX 139.83, and
  INTC's three. A slope from two readings a week apart is also only as good as the two reads; a
  third reading will not sit exactly on it.
- **The hover explanations are not compiled here either** (12 Dec): a tooltip on the pivot
  labels, `table.cell_set_tooltip` on five dashboard rows, and one more argument to the two
  helpers that fold a name onto a label.
- **On a daily or weekly chart a sloped segment is short**: it starts at the older reading, a
  week back, so it is a bar or five long. The slope shows best on intraday charts.

## Verifying a change

Run `python3 tools/replay-swing-plan.py` after touching `planText`. It unescapes the Pine string
literal, re-implements the token loop, and checks every ticker's prices, star counts, notes and
if-then calls against what was entered, in order and to the cent. It also checks both TSLA
archives, the `^TSLA` plan retired 6 Dec and the 4 Dec calls retired 11 Dec, and the video's
344.3 removed 11 Dec. It reads both paste
boxes, checks the second box's levels and comments against the candles in
`tools/fixtures/fib_bars_dec11.json`, and runs `tools/fib-check.py`, `tools/vp-check.py` and
`tools/fast-check.py`.
It also runs `tools/morning-brief.py` on the stored candles and holds the brief to what the
checks above it establish, and runs each section of `tools/ledger-brief.py` on made-up rows.

The static checks live in `tools/`; run them from this folder:

    python3 tools/check-pine.py pine/swing-levels.pine
    python3 tools/preflight-pine.py pine/swing-levels.pine

`check-pine.py` covers the mistakes this project has actually made, each one a wasted round trip
to the TradingView editor: unknown escapes, continuation lines indented on the 4-grid, unbalanced
brackets, a non-const `table.new` position, a `table.cell` past the row count, a Pine keyword
used as a name (`int by = na` was refused with CE10150), and `for i = 0 to n - 1` without a size guard (it counts *backwards* when `n` is 0). The loop check
walks out through the enclosing scopes, since the guard is usually at the top of the function
rather than on the line above. `preflight-pine.py` finds undefined names, names used before
they are defined, and a name declared twice at the top level (17 Dec: a new `bool fibOn` met the
dashboard's `int fibOn` and TradingView refused it, CE10095, with nothing here saying so). Neither is a compiler, and there is none here: TradingView is the real test.

`tools/swing-algo.py` ports the pivot, cluster and trendline logic to Python and prints what each
symbol resolves to when run on its own (imported, it fetches nothing); `tools/swing-render.py` draws it as an SVG so the lines can be checked against
the candles. The two defects the introduction mentions were found by looking at that picture, not
at the source.

## The published page

The script is published with a Copy button at https://claude.ai/artifact/VweXSasEvj3dMUutqQqJtZ,
because a `.pine` file sent in chat opens blank in the Claude app and has no copy control. The page
is `docs/swing-levels.html`, generated by `tools/build_swing_page.py` from this README and
`pine/swing-levels.pine`, byte-exact, with the round trip checked. **Rebuild and republish it after every
edit to either file**, or the page goes on handing out the old script.
