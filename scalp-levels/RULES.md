# Scalp Levels — working rules

## Hard rule: never alter the levels the user provides

Levels the user pastes or reads off the GOAT indicator are **data, not drafts**.

- Never edit, round, recompute, reorder or drop a level the user gave.
- Never remove a ticker's line because it looks stale — say it looks stale and let the user decide.
- Computed levels may only ever fill in a ticker that has **nothing** pasted for it.
- If a change to the pasted block seems warranted, ask first. Do not do it and report it afterwards.

This is enforced in `scalp-levels.pine`:
- `useSetups = setups.size() > 0` — pasted setups always win.
- `useAuto = levelMode == M_FALLBACK and not hasManual` — computed levels only where nothing is pasted.
- There is no "Auto" levels mode. It was removed so no setting can override pasted levels.
- Computed levels draw in gray (`autoBullCol` / `autoBearCol`) so they are never mistaken for pasted ones.

## Hard rule: Scalp Levels and Swing Levels stay separate

They are **two indicators, two scripts, two folders** (`scalp-levels/`, `swing-levels/`), and
they are never mixed or merged. The owner, 21 Dec 2026: *"they should not be mixed and merged,
but you can reuse swing levels code to calibrate scalp levels"*.

- Never put Swing Levels' code, plan or levels into `scalp-levels.pine`, or Scalp's into
  `swing-levels.pine`. That includes the `^` swing-line prefix the parser still reads: the
  ^TSLA line of 15 Dec came off the same day, *"it was for a different indicator"*.
- Never put both in one deliverable. A .txt for the owner holds one script, or one settings box
  of one script. On 21 Dec an "all levels" .txt carried the Scalp box and both Swing plan boxes,
  and the owner said no; the Scalp box alone replaced it.
- **Allowed: reuse Swing Levels' code to calibrate or test Scalp Levels.** Port the piece needed
  into a tool under `scalp-levels/tools/` and measure with it, as `compare_swing.py` does with the
  swing map, value area and Fibonacci ladders. That is measurement: it reads Swing's logic and
  writes nothing into either script. What it finds goes in this file, and any change to the
  Scalp box it seems to call for still goes through the rule above - ask first.

## Verifying a levels edit

After changing `levelsText`, re-run the parser replay before reporting done — it lives in the
repo now, as `tools/verify.py`, run with `SCALP_PINE=pine/scalp-levels.pine`. It unescapes the
Pine string literal and re-implements the token loop, so it catches a mis-parse that would
silently drop a ticker's setups.

**It catches the opposite too, and that one is easy to walk into.** The parser reads *rejection*,
*breakdown*, *breakout* and *bounce* as setup keywords wherever they appear — the prose inside a
`(...)` note included. On 7 Dec a note explaining why SPY had been moved to a computed ladder
named all four beside their prices, and the replay showed SPY's old numbers hanging off TSLA as
six phantom setups. Write a note about a ticker's setups without using those four words; say
"triggers and targets", or "the up side" and "the down side". The lint names the line and the
word, so a FAIL here is almost always this.

## Don't flag far-out rungs

Levels that sit a long way from the rest of their ladder are deliberate. Flush targets, an outsized
T1, a T3 twenty units out — the user confirmed on 4 Nov that these are intentional, and they recur
most days. Enter them as given and say nothing.

Examples already confirmed as deliberate, so that none of these is ever raised again: SPY's bear T1
at 8.96 u (23 Oct), SPY 741.51 and QQQ 687.79 flush targets (23 Oct), TSLA's T1 at 393.27 (4 Nov),
TSLA's T3 at 331.54 (5 Nov).

Only raise a level when something is genuinely wrong rather than merely unusual: a ladder whose
triggers are inverted, a duplicated or missing ticker, a number off by an order of magnitude, or
anything that fails the parse. "Unusual compared with the other rungs" is not a reason.

## This container is ephemeral

It has already been reclaimed once, losing every file here plus an unpushed commit. The published
artifact is the durable copy: `scalp-levels.pine`, `mean-reversion.pine` and
`README-mean-reversion.md` are embedded in it verbatim and can be extracted back out by stripping
the `<span class="c">` wrappers and unescaping HTML entities. Republish after every levels edit.

## Retiring expired trade plans

A trade plan posted in chat (an "Intraday Trade Plan", a "Technical Analysis & Trade Plan") is a
one-day document unless it says otherwise. **When a new A+ Scalp Setups message arrives, drop any
intraday trade plan from a previous day at the same time**, without asking — the user settled this
on 1 Dec. Say in the report exactly which prices were removed, and archive the block first.

What this rule does NOT cover:
- `^` swing lines. A swing plan is multi-day by design and stays until the user replaces it.
- A plan posted the same day as the A+ message. Both are current; the A+ setups win where they
  overlap, and the plan goes on the `+` line.
- Published levels read off the GOAT indicator. Those are not plans; they follow the daily cycle.

## Watch the line count

Two intraday sources on one ticker is how the chart gets unreadable. TSLA carried 29 lines on 5m on
1 Dec — 8 from the A+ message and 21 from a stale plan, four of which sat within 0.3 u of a solid
line already drawn (its 419 was 0.01 from the A+ trigger at 418.99). The dashboard's "levels drawn"
row is the cheap check. Past about 20 on a fast chart, say so.

## Model accuracy, measured 2 Dec over 14 real ladders

**Read the section after this one before trusting any of it.** These are measurements of how close a fitted ladder lands. They are not evidence that the construction models anything, because it does not: the GOAT indicator reads volume clusters off the 1h chart.

After the anchor offset went to 0, the computed up-trigger lands a **median 0.36 u** from the real
one across every published ladder on record (25 Nov: SPY TSLA NVDA QQQ META MSFT PLTR NFLX AAPL;
2 Dec: SPY TSLA NVDA QQQ AMD). Thirteen of fourteen are inside 0.5 u. That is roughly half the
~0.8 u RMS the old fitted offset carried.

Two things that audit established, worth not rediscovering:

- **MSFT 25 Nov is the one bad miss, at -2.68 u, and it is the trigger gap, not u or the anchor.**
  Its real gap was 4.79 u where all thirteen others sit between 1.20 and 2.51. Nothing observable
  predicted it. `u` was within 2% that day. When a computed ladder is badly out and `u` looks
  right, suspect the gap.
- **u/ATR drifts with the volatility regime, so 0.165 is a snapshot, not a constant.** On the four
  names present on both dates it rose on every one: SPY +7.8%, TSLA +10.1%, NVDA +11.8%, QQQ +8.6%.
  It is not ticker character. Re-measure when a batch of real ladders arrives rather than assuming
  the number still holds; the `Calibration` setting reads u and the multiples straight off pasted
  levels for exactly this.

The trigger gap was left at 2.33 deliberately. The 14-ladder median is 2.20 and the difference moves
a trigger by 0.065 u, which is inside the noise - not worth chasing a number that varies 1.20 to 4.79.

## What GOAT actually does, and what that costs the model above

**The GOAT indicator derives its levels from volume clusters on the 1h chart.** The owner said so
on 6 Dec. Everything above that treats those levels as rungs of an arithmetic ladder — an anchor,
`u = 0.165 x ATR`, a trigger gap, T1/T2/T3 multiples — is therefore a **fit to the output, not a
model of the mechanism**. The accuracy figures stand as measurements; what they are not is evidence
that the construction is right.

This resolves three things the section above records as unexplained, and the cause is the same each
time:

- *"the trigger gap varies 1.20 to 4.79 and nothing observable predicts where a given day lands."*
  There is no trigger gap. It is the distance between two volume clusters, set by where people
  traded, not by ATR.
- *"MSFT 25 Nov is the one bad miss at -2.68 u. Nothing observable predicted it. `u` was within 2%."*
  A cluster was not where the model put it. Nothing observable could have been.
- *"u/ATR drifts with the volatility regime."* `u` is not a parameter of anything. Cluster spacing
  scales loosely with range, which is the whole reason ATR ever correlated.

**Reproducing it from price data was tried on 6 Dec and failed. Do not redo this without better
data.** Yahoo 1h bars, volume-by-price profile, peaks scored against MU's eight real levels and
TSLA's four: best p = 0.021 on MU across 24 window/bin/count combinations, which does not survive
24 tries, and TSLA's best was 0.416. A swing-pivot hypothesis failed the same null. MU's 760.01
sits 0.01 from the 19 Nov 1h high and that is chance — with 117 candidate pivots in range the null
expects a match that close, and it nearly got reported as proof. The likely reason is the data: the
owner's chart reads "Indicative data / Get primary feed", and real volume is what that lacks.

### Re-measured 6 Dec, over the seven complete real ladders on record

SPY, TSLA, NVDA, QQQ for Fri 4 Dec (A+ message); MU and AMD for Thu 3 Dec; MU read 6 Dec. Both
sides of each, so `u` is read twice per ladder.

| | median | range |
|---|---|---|
| u / ATR14 | **0.1586** | 0.1443 – 0.1917 |
| trigger gap, in u | **2.74** | 1.80 – 3.73 |
| breakout trigger vs prior close, in ATR | −0.115 | −0.655 to +0.418 |

Three corrections follow, all to claims made earlier the same day:

- **Do not retune `autoUnit`.** Two ladders read 0.170 on 6 Dec and that was nearly taken as reason
  to move the generator off 0.1569. Across all seven the median is **0.1586** and the spread is
  33%; 0.170 is near the top of it. The generator's number is already within 1% of the median —
  leave it. `Calibration` reads one ladder; it is not grounds for concluding the constant moved.
- **`T2 = T1 + exactly 1 u` has an exception.** It is recorded as the one relationship with none,
  and it is what `u` gets derived from when fitting a real ladder. Six of seven agree to 0.1% or
  better. **NVDA on 4 Dec splits 15.8%** — 1.81 u bull side, 2.12 bear. A `u` read off one side of
  one ladder can be wrong by that much.
- **The trigger's placement carries no visible signal.** The model puts the breakout trigger a
  constant `(gap/2) x unit` = 0.183 ATR above the anchor. Measured against the prior close the real
  one spans **1.073 ATR**, median −0.115 — below the prior close as often as above. Part of that is
  the overnight gap, which a pre-market anchor does capture and this test does not, so it is not a
  direct refutation of the 0.36 u figure. MU on 6 Dec is not explained away that way: at −0.655 ATR
  the whole ladder sits far from price, four bear levels at 607–645 where MU traded 24–27 Nov and
  four bull levels at 686–760 where it traded in early December. That is where the volume is, and
  it is not a ladder around anything.

**What changes operationally: nothing.** A computed ladder was already a fallback that only fills a
ticker with nothing pasted, already draws gray, and already reads "computed" on the dashboard. What
changes is how much to claim for it. It is a plausible spread of levels near price, not a
prediction of where the real ones will be, and on a day when price has left recent volume behind it
will not be close. Paste the real levels.

### Backtest, 6 Dec: can volume clusters make the computed ladder more precise?

Asked after AMD on 4 Dec, where GOAT's 441.11 sat 0.24 under the 441.35 session low and price
reversed +5.01 in that 15m bar, while our 443.63 held for an hour (lows 443.30, 443.40, 443.60)
and then broke clean through. The observation is real. **It does not generalise, and volume is
not the reason.**

- **Volume density does not explain it.** 441.11 sits at the 43rd–68th percentile of
  volume-at-price depending on window. Our 443.63 scores *higher*, 48th–85th. The level that
  worked was at thinner volume than the one that failed.
- **441.11 is within 0.01 of the 1 Dec 09:45 low (441.12)**, the opening-range low of the gap-up
  day that began the move. That was the promising lead and it was tested, not assumed.

Scored over **88 symbol-days** (AMD, MU, TSLA, NVDA, SPY, QQQ; one month of 15m bars), every
scheme given exactly 8 levels built only from data before the day, measuring the median distance
from each intraday turning point to the nearest level in ATR14:

| scheme | median | beats random | p |
|---|---|---|---|
| **ATR ladder (ours)** | **0.0738** | **55/88 (62%)** | **0.025** |
| prior day H/L/C | 0.1394 | 35/88 (40%) | 0.069 |
| opening ranges | 0.1605 | 24/88 (27%) | <0.0001 *worse* |
| volume peaks | 0.1758 | 27/82 (33%) | 0.0026 *worse* |

**Both candidate replacements are significantly worse than random.** Snapping our levels to volume
clusters, or to opening ranges, would make the ladder less precise, not more. The honest answer to
"what is on volume that helps" is: nothing findable from this data.

**And the ladder earns a defence it did not have.** This is the first positive evidence it does
anything — best of the five, p = 0.025 — and it came from a test built to replace it. That does
not resurrect the arithmetic as a *mechanism*; GOAT still reads volume clusters and the ladder is
still a fit. It means the fit is a better bet than the obvious alternatives.

**Do not retune the gap on this.** Variants scored gap 1.80 at 0.0690 against the current 2.33 at
0.0738 and gap 2.74 at 0.0803. Three variants were tried, the spread between them is the same size
as the random baseline's run-to-run noise (0.0957 to 0.1065 across two runs), and a narrower ladder
mechanically sits closer to price — the metric rewards that whether or not the market does.

*Method note: the first run of this backtest reported three schemes at a perfect 0.0000 median.
That was timestamps being passed into `atr14` as highs, so every distance was divided by ~86400.
A scheme scoring exactly zero is a bug, not a finding.*

### Second backtest, 6 Dec: do the levels mark where price RESTS?

Prompted by GOOGL on 4 Dec, where price consolidated around GOAT's 288.26 — true: 8 of the 27 15m
bars contained it, 29.6% of the session, and the 12:00 bar opened on it to the cent. Our 287.43
caught the same 8 bars, but **16.0M shares traded at GOAT's level against 6.0M at ours**, because
the high-volume opening bars straddled 288.26 and not 287.43. That is a different question from
the turning-point test above, so it was tested as one.

Metric: share of the day's volume that traded in bars touching a level, averaged over 8 levels,
128 symbol-days (AMD, MU, TSLA, NVDA, SPY, QQQ, GOOGL, META), every set built before the day.

| scheme | mean | beats random | p |
|---|---|---|---|
| random (in the ladder's span) | 0.092 | — | — |
| ATR ladder | 0.081 | 50/128 (39%) | 0.017 *worse* |
| prior day H/L/C | 0.077 | 51/128 (40%) | 0.027 *worse* |
| volume peaks near price | 0.053 | 37/108 (34%) | 0.0014 *worse* |
| volume peaks, top 8 anywhere | 0.047 | 30/122 (25%) | <0.0001 *worse* |

**Volume clusters lose on this metric too**, which is the one that should have suited them: they
are derived from volume, so marking where volume goes is their home ground. Restricting them to
clusters near price — closer to what GOAT would do for a scalp ladder — improves them from 25% to
34% and they still lose. Two metrics, two losses. **Do not put volume clusters in the indicator.**

**But read the table carefully: random wins it, and that is the metric failing, not random being
clever.** Random levels drawn across the ladder's span land near the middle on average, and the
middle is where price spends the day. The metric mostly measures "are your levels near price".

**The one real finding is why the ATR ladder loses it.** The ladder leaves `2.33 u` empty between
its triggers by construction and price rests in exactly that gap, so a scheme that puts levels
there scores better on resting while scoring worse on turns. That is independent corroboration of
the dead zone — found first on MU as 23.06 points with nothing drawn in them, and now as a measured
deficit against random on 128 symbol-days. It is the argument for the centre line, arrived at from
a completely different direction.

**What the two backtests leave standing:** the ladder marks *turns* better than anything else tried
(p = 0.025) and marks *rest* worse than nothing at all. Those are consistent — it is a ladder of
triggers, and a trigger is where price turns, not where it sits. GOAT's levels do the other job.
Neither test says GOAT's levels are better; the turning-point test had them at median 0.49 u against
our 0.62 u over six published ladders, with neither beating its own null.

### Seven attempts to improve the generation, 6 Dec. None worked.

Logged so the same ground is not covered again. Metric A is distance from an intraday turning
point to the nearest level; metric B is volume-weighted time at price. Both out of sample.

| attempt | result |
|---|---|
| volume clusters as levels, metric A | 27% vs random, p<0.0001 **worse** |
| volume clusters, metric B (their home ground) | 25%, p<0.0001 **worse**; 34% near price, p=0.0014 |
| opening ranges of recent days | 27%, p<0.0001 **worse** |
| prior day H/L/C | 40%, p=0.069 worse |
| trigger gap 1.80 / 2.74 vs 2.33 | inside the random baseline's run-to-run noise |
| `autoUnit` 0.1586 / 0.170 vs 0.1569 | inside a 33% spread; 0.170 was two cherry-picked ladders |
| anchor x ATR length, 9 combinations | train winner **failed the holdout** |

**The parameter sweep is the one worth reading.** Three anchors (prior close, prior mid (H+L)/2,
prior typical (H+L+C)/3) by three ATR lengths (7, 14, 21), chosen on AMD/MU/TSLA/NVDA and reported
on SPY/QQQ/GOOGL/META. On train, typical price with ATR14 beat the current prior close with ATR14,
0.0689 against 0.0748 — an 8% gain, third place for the incumbent out of nine. On the holdout it
**reversed**: 0.0853 against 0.0758, 12.5% worse, better on 29 of 57 days, p = 1.000.

Swept without a holdout that would have shipped as an 8% improvement. It is the clearest example
in this file of why a table is not a finding, and it belongs beside the "n is 23" section in the
main CLAUDE.md, which says the same thing about the detector's tuning.

**So the generator is unchanged and that is the result, not a failure to find one.** Seven
attempts, zero improvements, and the incumbent settings survived a sweep built to beat them. The
only shipped change of the day is the centre line, which draws a level rather than generating one.

### The arrows disagree, and what that exposed (6 Dec)

AMZN for 7 Dec. GOAT draws **down** at 256.00 where we draw **up** at 256.28 - 0.28 apart,
opposite glyphs. Not an arrow bug: that price is GOAT's breakdown trigger and our breakout
trigger, because the ladders are centred 2.9 apart (GOAT 257.43, ours 254.52, which is Friday's
close). GOAT's u is 1.755, confirmed on both sides at 1.76 and 1.75; ours is 1.51, **14% low**.

**The consequence is not cosmetic.** Price at 254.42 sat *below* GOAT's bear trigger - breakdown
already in play - and inside our dead zone with nothing triggered. Two opposite readings of the
same chart, and nothing on our chart said which one we were giving.

Our glyph comes from which array a level is in, so the bull trigger draws up whether price is
above it or far below. **Added: a `ladder state` row** reading *breakout in play* / *breakdown in
play* / *between triggers*, with how far across the gap price sits. Derived from the two triggers,
touching no level. It is the third thing the dead zone has forced into the dashboard, after the
centre line and the resting-metric deficit.

### u/ATR, corrected tally - the median moved when two readings were added

Earlier the same day this file recorded a median of **0.1586 over seven ladders** and a
recommendation not to retune. Adding TSLA and AMZN read on 6 Dec makes it nine:

| ticker | date | u/ATR |
|---|---|---|
| TSLA | 4 Dec | 0.1443 |
| SPY | 4 Dec | 0.1476 |
| QQQ | 4 Dec | 0.1511 |
| MU | 3 Dec | 0.1586 |
| TSLA | 6 Dec | 0.1703 |
| MU | 6 Dec | 0.1712 |
| NVDA | 4 Dec | 0.1729 |
| AMZN | 6 Dec | 0.1782 |
| AMD | 3 Dec | 0.1917 |

**Median 0.1703, range 0.1443-0.1917.** The seven-ladder figure was not wrong, it was smaller - and
the correction matters because the generator's 0.1569 now sits about 8% *below* the nine-reading
median rather than on top of it.

**Still do not retune, and the reason is not the median.** The readings cluster by date: 4 Dec's
four are the lowest four (median 0.1494), 3 and 6 Dec's five the highest (0.1712). That is a few
days of regime, not a constant measured wrong. The holdout sweep the same day showed parameter
changes chosen on one sample reversing on another. Monday's real ladders are the proper batch.
**If they also read high, that is three dates running and the number should move.**

### The condition was met and the answer was no — 28 ladders, 9 Dec

The section above left a standing test: *"Monday's real ladders are the proper batch. If they
also read high, that is three dates running and the number should move."* Monday's arrived, and
two more days with them. **Monday read low, so the number does not move for that reason** — but
`autoUnit` moved anyway, for a different one.

Measured over **every real A+ ladder on record**: SPY, TSLA, NVDA and QQQ for each of 1, 2, 3, 4,
7, 8 and 9 Dec, both sides of all 28, `u = T2 - T1` against Wilder ATR14 on bars strictly before
the day. The 1-4 Dec messages came out of the session transcript; 7 Dec's arrived mid-turn and
survives only in `docs/levels_dec07_pre_aplus_archive.txt` (SPY, the block that was swapped for a
computed ladder) and `docs/levels_dec08_pre_aplus_archive.txt` (the other three).

| | median | range |
|---|---|---|
| u / ATR14, 56 readings | **0.1591** | 0.1275 - 0.1866 |

| date | median | | ticker | median |
|---|---|---|---|---|
| Tue 1 Dec | 0.1716 | | SPY | 0.1549 |
| Wed 2 Dec | 0.1704 | | TSLA | 0.1576 |
| Thu 3 Dec | 0.1575 | | NVDA | 0.1592 |
| Fri 4 Dec | 0.1493 | | QQQ | 0.1602 |
| **Mon 7 Dec** | **0.1503** | | | |
| Tue 8 Dec | 0.1520 | | | |
| Wed 9 Dec | 0.1656 | | | |

**The two columns are the finding.** Across seven sessions the daily medians span 15%; across the
four tickers they span 3.4%. `u/ATR` is a property of the day, not of the name — which is what
"drifts with the volatility regime" above was reaching for, now with the ticker axis controlled.
It also kills the idea that any constant is right: on 1 Dec every ladder read above 0.159 and on
4 Dec every one read below 0.160.

**Why the nine-reading median of 0.1703 was high.** It drew five of its nine from 3 and 6 Dec, the
top of this stretch, and three of those were MU and AMD rather than the four core names. Seven
consecutive sessions of the same four tickers is the sample that answers the question; 0.1591 is
where it lands, and the five days either side of 6 Dec do not support 0.1703.

**What changed: `autoUnit` 0.165 -> 0.1569, so the project has one number.** This is not a retune.
The Pine's input and both generators had disagreed by 5% for as long as anyone looked, which is how
two sessions came to generate ladders for the same ten tickers on 7 Dec that differed by up to
0.61% on the outermost rungs, with whichever published the artifact last deciding what the chart
showed. 0.1569 was chosen over 0.165 because it sits 1.4% under the 28-ladder median against
0.165's 3.7% over, and because two files already carried it against the Pine's one. **Having one
number is the point; which of the two it is barely matters** — both sit inside a spread running
0.1275 to 0.1866.

**Both generators now refuse to run if the three disagree.** `check_constants()` in
`tools/gen_pm.py` and `tools/gen_close_yf.py` reads the other generator's tuple and the Pine's
`autoUnit`, and exits non-zero naming the gap. Verified three ways: passing as the files stand,
failing on a Pine flipped back to 0.165, failing on one generator's `UNIT` changed alone. It
cannot catch a session that runs neither generator — what catches that one is the Pine now
carrying the right number, since a session reading the indicator's default gets 0.1569.

**Two corroborations worth keeping:**

- **The method reproduces this file's own numbers.** TSLA 0.1443, SPY 0.1476 and QQQ 0.1511 for
  4 Dec come back to the digit. NVDA's recorded 0.1729 is the *mean* of its two sides that day
  (0.1866 bear, 0.1593 bull) - the 15.8% split already recorded two sections above, which is worth
  knowing because it means the earlier table mixes per-side and averaged readings.
- **`T2 = T1 + 1u` holds on 25 of 28 ladders exactly.** The three exceptions are NVDA on 4 Dec
  (17.1%), NVDA on 7 Dec (16.6%) and TSLA on 7 Dec (16.5%); TSLA on 2 Dec splits 0.4%. So a `u`
  read off one side of one ladder is usually right and occasionally 17% wrong, and the exceptions
  cluster on consecutive days rather than on a ticker.

**The first run of this measurement returned n=6 and a median of 0.1570 — "-0.0% from the
generators' number".** The block extractor truncated at the first line beginning `(`, and every
ticker's `(after 10:00)` bias line begins with one, so only the first ticker of each block
survived. A broken parse produced an answer that looked like a perfect confirmation of what the
project already did. It belongs beside the note that *a scheme scoring exactly zero is a bug, not
a finding*: **check the n before reading the number.** The A+ block also has to be bounded
explicitly, because the prose around it names Breakout and Breakdown beside prices and an
unbounded scan invents ladders out of the commentary - the same keyword trap the parser has.

**The collision recurred while this was being written, which is the clearest argument for the
change.** At 14:22 on 9 Dec the other session published again: it regenerated all nine computed
ladders with `u = 0.165` - its note says so, and says they replace "this morning's earlier set of
nine, which used u = 0.1569" - and reverted `autoUnit` to 0.165 along with them. Third collision in
three days. The merge carried **its** nine ladders verbatim, because computed or not they are
levels in the box and recomputing them is not this task's business, and kept **0.1569** in
`autoUnit`. So the nine `~` lines are 0.165-derived and the indicator's own constant is 0.1569
until tomorrow's refresh; they draw gray, they are a fallback, and the gap is 5% in u.

**A guard in the generators cannot reach another session — only the Pine's default can.** That is
the whole reason the number had to move in the indicator rather than in the tools: a session that
runs neither generator reads `autoUnit` and now gets 0.1569. If ladders built on 0.165 keep
appearing, something outside this checkout still carries the old number.

### Thu 10 Dec: an eighth date, and where the 0.165 is still coming from

Today's four A+ ladders read, both sides each, against ATR14 as of the Wed 9 Dec close:

| ticker | u | ATR14 | u/ATR |
|---|---|---|---|
| TSLA | 3.43 | 19.90 | 0.1723 |
| QQQ | 3.07 | 17.33 | 0.1772 |
| SPY | 2.24 | 12.47 | 0.1796 |
| NVDA | 1.92 | 10.69 | 0.1797 |

**Median 0.1784, the highest of the eight dates** (the others run 0.1493 to 0.1716), and all four
sides agree exactly, so `T2 = T1 + 1u` holds on every one. **It is not grounds for retuning, and
the reason is specific rather than the usual caution.** The denominator is ATR14 as of yesterday's
close, and today is a large down day that has not entered it yet - SPY fell from 721.54 to 705.42
through the session. A ratio whose denominator is a day behind a volatility expansion reads high by
construction. Re-measuring these same four ladders tomorrow, against an ATR that includes today,
would be the honest test, and it would bring the number down rather than up.

**All four ladders were overtaken intraday.** By 14:12 ET price sat under the lower trigger on
every one, by 11.2 points on SPY and 9.7 on QQQ. The levels went in exactly as published - the
`ladder state` row added on 6 Dec is what reads the position, which is the case it was built for.

**The nine computed ladders are the other half of the same move.** Anchored on the 09:15 pre-market
as the convention says, and by 14:12 seven of the nine sat entirely above price, centres 2.2 to
4.4 u away (GOOGL -4.43, AAPL -4.31); AVGO and NFLX the other way. They were left on the stated
anchor rather than re-centred mid-session, which is a reproducibility choice, not a claim that they
are useful this afternoon. **A pre-market anchor is only good for the morning.** If a ladder is
wanted mid-session on a trending day it has to be re-anchored, and that is a decision to take
deliberately rather than by editing a note.

**Where the 0.165 lives is now narrowed, and it is not the indicator.** The concurrent session
published at 14:22 today with a second set of nine for the same date and the same 09:15 anchor,
its note saying `u = 0.165 x ATR14`. Its copy of the Pine carries **autoUnit 0.1569** - the two
files differ in `levelsText` and nothing else. So that session is not reading the number off the
indicator: it holds 0.165 somewhere else, a generator or a constant of its own outside this
checkout. Yesterday's guard cannot see it, and neither can the Pine's default. Its prices are in
`docs/levels_dec10_pre_aplus_archive.txt`.

### The pre-market anchor is 09:20, not 09:15 (found 10 Dec)

Asked whether the pre-market read had been checked, the nine reads were verified against raw
Yahoo bars: every prior close matches the 9 Dec daily close and every 09:15 value matches the
last pre-market bar on today's date, so the date guard added after the 27 Nov failure is doing
its job. **But the bar it picks is not the one the name claims.**

Yahoo stamps a 5m bar with its **start** - the pre-market series opens at 04:00, which is when
the session opens, not 04:05 - so `(t.hour,t.minute) <= (9,15)` matches the bar running 09:15 to
09:20 and takes its close. The anchor is the 09:20 price. `pm915`'s docstring said "at or before
09:15", and every archive note says "anchored on that ticker's 09:15 ET pre-market price".

Sized on today's nine: median **0.29 u**, worst **0.58 u** (AVGO 319.49 at 09:10 against 317.90
at 09:15), and all nine moved the same way, because on a trending morning five minutes is
direction rather than noise. For scale, this file records the computed trigger landing a median
**0.36 u** from the real one - so the mislabelled offset is the same size as the accuracy being
claimed.

**Nothing in this file is invalidated, and that is why the behaviour was not changed.** Every
ladder ever measured was built on this same bar, so the 0.36 u figure and the u/ATR series are
self-consistent with a 09:20 anchor. Tightening the cutoff to `< (9,15)` would make the name
true and put every recorded measurement on a different anchor from the code that produced it.
The docstring was corrected to describe what the function does; the cutoff is untouched and
moving it is a decision for the owner.

**The general lesson is the one the 27 Nov failure already taught in a louder way.** That time
the read was stale and nothing said so. This time the read is correct and the *description* is
wrong, which is quieter and survived longer - the function has been right about what it fetches
and wrong about what it is called since it was written. Check what a number is, not just that it
is there.

### Which anchor time is most accurate — swept 10 Dec, 32 ladders, with a holdout

Asked straight out, so measured straight out. Metric: `|anchor - (real up trigger + real down
trigger)/2|` in the real ladder's own u. The anchor's only job is to sit at the ladder centre, so
this isolates it from the gap constant, unlike the 0.36 u trigger figure which mixes the two.
All 32 real A+ ladders: SPY, TSLA, NVDA, QQQ for each of 1, 2, 3, 4, 7, 8, 9, 10 Dec.
Train = 1-4 Dec, holdout = 7-10 Dec, fixed before looking.

| anchor | all 32 | train | holdout |
|---|---|---|---|
| prior close | 1.438 | 1.403 | 1.472 |
| 04:00 | 0.560 | 0.541 | 0.600 |
| 07:00 | 0.429 | 0.415 | 0.429 |
| **08:00** | **0.305** | **0.304** | **0.305** |
| 08:30 | 0.441 | 0.633 | 0.380 |
| 09:00 | 0.466 | 0.359 | 0.494 |
| 09:15 bar (current) | 0.528 | 0.426 | 0.718 |
| 09:20 bar | 0.534 | 0.390 | 0.554 |

**08:00 is best on all three columns - rank 1 of 11 on the holdout as well as on train.** That is
the test the 6 Dec anchor x ATR sweep failed, where the train winner came 12.5% worse out of
sample. Closer on 7 of the 8 dates. Paired bootstrap, 4000 resamples: **+0.223 u, 95% CI [0.020,
0.437]**, excluding zero - stronger than all three changes in the "n is 23" table, every one of
which touched it.

**Three reasons it is still not a decision:**

- **The exact minute is noise.** The 15-minute grid reads 07:45 0.337, 08:00 0.305, 08:15 0.409,
  and wobbles on the way up (06:45 0.381, 07:15 0.478). What is real is a **basin of roughly
  07:45-08:15** below everything from 08:45 on. 08:00 is the centre of that basin, not a minimum
  worth trusting to the minute.
- **Thu 3 Dec goes the other way hard**, 1.388 u at 08:00 against 0.683 at 09:15.
- **n is 32 over eight consecutive December sessions**, four tickers, one volatility regime.

**The owner answered within the hour: the A+ message is published at 16:15 Kyiv time, which in
December is EET (UTC+2) = 14:15 UTC = 09:15 ET exactly.** So `pm915` was named for the right
reason, and by the test set out immediately above, **the 08:00 dip is luck.** It is a sweep
minimum that survived a holdout and still means nothing, which is the sharpest example in this
file of why a holdout is necessary but not sufficient: the mechanism has to agree, and here it
does not. Do not move the anchor to 08:00.

The publication time also settles the 09:15-vs-09:20 question from the section above, though it
barely matters: a 09:15 publication means the current bar close uses five minutes of price the
publisher had not seen. The two measure the same (0.520 against 0.528, holdout 0.721 against
0.718), so there is nothing to gain either way; the next section replaces both anyway.

**Keep it in proportion: the pre-market anchor already won the big fight.** Prior close is
1.438 u, nearly five times worse than any pre-market time. Everything above is a refinement
inside a choice that is already right, which is why nothing was changed on the strength of it.

### The anchor should be the pre-market RANGE MIDPOINT, not a price at a clock time

Publication is 09:15 ET, so the 08:00 result is dead (above). But the question it was asking has
a better answer, and this one has a mechanism behind it rather than a sweep.

**GOAT reads volume clusters off the 1h chart**, so the centre of its ladder is not the spot price
at publication - it is where the session has actually traded. By 09:15 price has usually drifted
to an edge of the pre-market range, which is exactly why a 09:15 spot anchor sits off-centre and
why an earlier spot sometimes accidentally does better. The quantity to use is a centre of mass,
not a timestamp.

Same metric, same 32 ladders, same train/holdout split, every anchor using only bars before 09:15:

| anchor | all 32 | train | holdout |
|---|---|---|---|
| 09:15 bar close (current) | 0.528 | 0.426 | 0.718 |
| 09:15 spot, true cutoff | 0.520 | 0.345 | 0.721 |
| 08:00 spot (rejected, see above) | 0.305 | 0.304 | 0.305 |
| **pre-market range mid** | **0.241** | **0.234** | **0.251** |

**Range mid vs the current anchor: +0.288 u, 95% CI [+0.074, +0.502], closer on 6 of 8 dates and
on 21 of 32 ladders.** Consistent across names - NVDA 0.237, QQQ 0.269, SPY 0.245, TSLA 0.194 -
so it is not one ticker carrying it. Against the 08:00 spot it is +0.065 u with the CI touching
zero, i.e. **statistically indistinguishable from 08:00 - and it should still be preferred,
because it has no free parameter.** 08:00 was chosen as the best of eleven swept clock times;
the range midpoint is a defined quantity with nothing to tune, so it cannot be overfitted the way
a swept constant can.

Two dates go the other way, Fri 4 Dec (1.059 against 0.464) and Mon 7 Dec (0.858 against 0.674).
n is 32 over one regime. And a midpoint of a high and a low is sensitive to a single thin-session
spike; a trimmed or quartile-based centre might be steadier, but that reintroduces a parameter.

**A warning that nearly became a false finding: Yahoo reports ZERO volume on every pre-market
bar - all 32 ladders, total volume 0.** The "pre-market VWAP" row in the first run of this test
was never a VWAP: the divide-by-zero guard fell through to an unweighted mean, which is why VWAP
and TWAP came out identical to the last decimal on all 32. It would have been reported as "a
volume-weighted anchor works" if the diagnostic had not been printed. It also confirms from a
second direction what this file already suspected of the owner's feed - the "Indicative data"
warning - and it is the reason the 6 Dec volume-cluster work had nothing to find.

**Implemented 10 Dec on the owner's instruction.** `pm915` became `pm_mid` in
`tools/gen_pm.py`: it returns `(high + low)/2` over every 5m bar stamped before 09:15 ET, with
the 27 Nov date guard kept intact and a strict `< (9,15)` cutoff, so no bar the publisher had
not seen enters it. The old 09:15 spot is still printed beside each ladder, so a surprising set
can be read against the anchor this tool used until today.

**End-to-end check on today's four, after the switch:** median **0.150 u** against the old
anchor's **0.905**, reproducing the sweep's prediction for 10 Dec to the digit. Per ticker
NVDA 0.006, TSLA 0.060, QQQ 0.239 - and **SPY 0.789, no better than the spot's 0.783**. One name
in four got nothing today, which is the shape of the 6-of-8-dates result seen close up, and is
worth remembering before quoting the median as if it were a guarantee.

**The changeover date matters for anything measured later.** Every accuracy figure recorded in
this file above - the 0.36 u trigger distance, the u/ATR series, the two backtests - was taken
with ladders built on the 09:15 spot anchor. Computed ladders from 11 Dec 2026 onward are built
on the range midpoint and are not the same object. Re-measure rather than compare across the
boundary.

### Fri 11 Dec: the stale-ATR prediction was right in direction, and the regime is still high

Yesterday's note set a test: 10 Dec's ladders read 0.1784, the highest of eight dates, and the
reason offered was that ATR14 as of the 9 Dec close did not yet contain 10 Dec's large down day,
so the ratio read high by construction - *"re-measuring these same four ladders tomorrow, against
an ATR that includes today, would bring the number down rather than up."*

Done, both ways:

| | median u/ATR | range |
|---|---|---|
| Thu 10 Dec ladders, ATR as published (excl. 10 Dec) | 0.1784 | 0.1723 - 0.1797 |
| **the same four ladders, 10 Dec now in the ATR** | **0.1728** | 0.1695 - 0.1832 |
| Fri 11 Dec ladders, ATR as of the 10 Dec close | **0.1698** | 0.1673 - 0.1992 |

**Right in direction, too small to be the whole story.** The stale denominator was worth 0.0056,
about a third of the gap to the 28-ladder median of 0.1591. What is left is regime: 9, 10 and 11
Dec read 0.1656, 0.1728 and 0.1698, all above 0.159, against 4, 7 and 8 Dec at 0.1493, 0.1503 and
0.1520. **Three consecutive sessions high, which is the condition the 6 Dec section set for
moving the number** - and `autoUnit` still is not moved, for a reason that has nothing to do with
the median: the daily medians across nine dates now span 0.1493 to 0.1784, a 19% spread, so no
constant is right on a given day and chasing the trailing three is how the 0.1703 nine-reading
figure went wrong a week ago. The 6 Dec sweep's holdout lesson stands.

**`T2 = T1 + 1u` broke on TSLA, the fourth instance.** 3.36 u on the up side against 3.92 on the
down, a **14.3% split**, with SPY, NVDA and QQQ exact to 0.3% or better. Running tally of the
exceptions: NVDA 4 Dec (17.1%), NVDA 7 Dec (16.6%), TSLA 7 Dec (16.5%), TSLA 11 Dec (14.3%) - all
on SPY/TSLA/NVDA/QQQ days where the other three ladders agree exactly. A `u` read off one side of
one ladder is still usually right and occasionally ~15% wrong.

**A QQQ shape that looks wrong and is not.** Its 🔄 trigger sits 8.63 **below** its 🔻 one, where
the other three ladders put the pair within 0.67. Checked against every archived A+ message
before raising it: the same inversion appears on SPY 20 Nov (-22.56), TSLA 8 Dec (-8.59), NVDA
1 Dec (-4.79), TSLA 30 Nov and 1 Dec (-3.99), NVDA 27 Nov (-2.09), SPY 4 Dec (-1.18) and SPY 3
Dec (-0.25) - 8 of 48. Entered as given and nothing said, per the "don't flag far-out rungs"
rule. **The check is the point, not the result**: the rule bans flagging the merely unusual, and
the way to obey it is to measure how unusual before deciding, not to guess.

### The fourth collision, and the first one where the other session's levels were dropped

At 09:18 ET the other session published again: its A+ block was still **Thu 10 Dec's** - it had
not received this morning's message - with nine computed ladders for 11 Dec on the old anchor and
`u = 0.165`. Its copy of the Pine carries `autoUnit` **0.1569** and its own note says so, adding
that the dashboard u row therefore runs ~5% under its rung spacing. So the 0.165 is still held
somewhere outside this checkout, a fourth day running, and it now knowingly disagrees with the
indicator it publishes.

**This merge published this session's box instead of carrying theirs, which is a departure from
9 and 10 Dec** and worth stating plainly:

- its A+ block is a day old and the one entered here is today's published message;
- its nine are anchored on the 09:15 **price** and scaled with 0.165, both of which the owner
  replaced on 10 Dec ("switch it to range midpoint") and 9 Dec (`autoUnit` 0.1569).

The hard rule protects **levels the owner gave**. Both sets are computed fallbacks for tickers
with nothing pasted, drawing gray, so neither is one - and when two computed sets compete, the
one built the way the owner last asked for wins. Theirs is archived verbatim with its provenance
in `docs/levels_dec11_pre_aplus_archive.txt`. The two centres differ by a median **0.35 u** and by
up to **2.30 u** (META, then AVGO 1.96, GOOGL -1.32); AMD, AAPL, MSFT, NFLX and PLTR are inside
0.9 u. Almost all of that is the anchor rather than u, which is the anchor change showing up at
production scale for the first time.

### The 0.165 was in a scheduled task's prompt. Found and fixed 11 Dec.

Three sections above narrow the search for "where the 0.165 is still coming from" and all three
guess wrong, because all three assume a *session* with a checkout. It is neither.

**`Scalp levels - pre-market refresh`**, a scheduled task on the owner's account:
`CRON_TZ=America/New_York 20 9 * * 1-5`, created 29 Nov, prompt last edited 2 Dec. Every weekday
at 09:20 ET it starts a **fresh container with nothing on disk**, reads the artifact, extracts the
three embedded files, regenerates the `~` lines and republishes. It has no repository, no memory
and no previous turn. Its entire world is its stored prompt — and step 4 of that prompt said
`u = 0.165 x ATR14`, anchored on `the 09:15 ET pre-market price`, under a paragraph headed
*"On the two constants, so they are not 'corrected' back"*.

**So the fresh session was being told every morning not to pick up the project's number.** That
is why nothing reached it: `check_constants()` guards generators it never runs, the Pine's
`autoUnit` default reaches a session that reads the indicator rather than a prompt, and a note in
this file reaches a session that has this file. It had none of the three. The 10 Dec entry above
says *"a generator or a constant of its own outside this checkout"* — right that it was outside,
wrong about what it was, and the difference matters because only one of the two is fixable from
here.

**It also explains the stale A+ blocks.** The task fires at 09:20 and the A+ message publishes at
09:15, so on a morning when this session has not yet entered the new block the task reads the old
one and republishes it. That is what happened on 11 Dec and is the mechanism behind the 9 and
10 Dec collisions too — not a session ignoring the new message, a cron reading the page five
minutes into a five-minute window.

**Changed, on the owner's instruction, in the task's prompt (the only place it can be changed):**

- `u = 0.1569`, with the four-day collision history and the 28-ladder spread written in, and an
  instruction to **report rather than act** if it ever thinks the number should move.
- the anchor is the pre-market **range midpoint**, with the strict `< (9,15)` cutoff and the
  Yahoo bar-start trap spelled out, and the mechanism (publication at 09:15 Kyiv time, GOAT
  reading volume clusters) given so it is not re-swept into a clock time.
- a pre-publish check: if `autoUnit` in the Pine does not read 0.1569, **stop and report**, change
  neither and publish nothing.
- a race warning: on a refused publish, re-read the live page and if its A+ block is newer,
  regenerate against that version. **Never carry a stale A+ block over a fresher one.**

Everything else was left exactly as it was: the hard rule about pasted levels, the 27 Nov date
guard, the zero offset, the three verification checks and the "do not flag far-out rungs" rule.

**The general lesson, and it is the third time this file has had to learn a version of it.** A
constant is not under control because every file in the repository agrees about it. The question
is who *reads* it, and an unattended job reading a prompt is a reader no file-level guard can
see. Before concluding a number is reconciled, enumerate the things that consume it — here that
was two generators, one Pine input and one cron prompt, and only the first three were ever
counted.

### The range-midpoint anchor's first bad day — META, 11 Dec, and what not to do about it

The owner's 1h META chart showed the GOAT ladder a long way from ours. Measured against it:

| | computed 09:25 | real (GOAT) | out by |
|---|---|---|---|
| u | 3.92 | **4.07** | 3.7% low |
| centre | 650.17 | **660.91** | **-10.74 = -2.64 u** |

**u was nearly right and the anchor was badly wrong**, which is the diagnosis to reach for first
every time: `u` is read off ATR and is usually within a few percent, so a ladder that is visibly
displaced is almost always the centre. META's real u/ATR was 0.1627 against the 0.1569 used - well
inside the recorded band, and no reason to touch anything.

**The cause is the weakness `pm_mid`'s own docstring names.** META's pre-market range was 636.30 to
664.03 - **27.73 points, 1.11x the whole ATR14** - and the midpoint of a range that wide is dragged
a long way by one spike. The 09:15 spot would have been 2.86 out (0.70 u) against the midpoint's
10.74.

**Scored across all five real ladders available today** (the A+ four plus META read off the chart):

| anchor | median err | won |
|---|---|---|
| 09:15 spot (the old one) | **0.574 u** | NVDA, QQQ, META |
| pre-market range mid (current) | 0.830 u | SPY, TSLA |

**So the new anchor lost today, 3-2, and lost the median.** Both numbers are also far worse than
their long-run figures of 0.528 and 0.241, so this was a bad morning for anchoring generally - a
gap-up day after a large down day, with pre-market ranges running 0.44 to 1.11 ATR.

**Nothing was changed on the strength of it, and that is the point of writing it down.** n is 5,
on one day, against 32 ladders over eight days with a train/holdout split fixed in advance that
the midpoint won on both halves. Reverting an anchor on one session is the exact move the 6 Dec
parameter sweep and the 0.1703 u/ATR episode are both recorded here as warnings against. What
today earns is a **hypothesis worth testing on the next batch**: the midpoint's error looks like
it scales with the pre-market range, so a range wider than ~0.8 ATR may be where it should fall
back to the spot. That is a conditional rule with a free parameter in it, so it needs measuring
over many days before it goes anywhere near the generator.

**What to do on the day instead: paste the real ladder.** META's went in as a published line and
the computed one was archived. That is the system working as designed - a computed ladder is a
fallback for a ticker with nothing pasted, and the moment the real levels are visible they win.

**AMZN and NVDA, read off two more screenshots the same morning, make it six ladders.** AMZN's
GOAT ladder is 252.25, 253.55, 254.92, 257.84 up and 250.26, 249.05, 247.67, 245.31 down: both
sides give u = 1.37 and 1.38, a 0.7% split, and the pair of triggers sits 1.99 apart = 1.45 u
against the generator's 2.33. Our computed u was 1.39, 1.1% high, and the centre 1.58 low = 1.15
u - **the same diagnosis as META, u nearly right and the anchor out.** AMZN went in published and
its computed line was archived.

**NVDA is the control, and it is the reassuring one: the pasted A+ ladder matches GOAT on the
screen to the cent, all eight levels.** Checked programmatically against the box rather than by
eye. So the 11 Dec entry pass is confirmed correct from a second source, and what is wrong today
is confined to the computed fallbacks.

| | range-mid err | 09:15 spot err | pre-market range |
|---|---|---|---|
| TSLA | 0.02 u | 0.48 u | 9.22 |
| SPY | 0.53 | 0.99 | 8.89 |
| NVDA | 0.83 | 0.21 | 4.58 |
| AMZN | 1.15 | 0.42 | - |
| QQQ | 1.52 | 0.57 | 12.65 |
| META | 2.64 | 0.70 | 27.73 |
| **median** | **0.990** | **0.525** | |

**Spot closer on 4 of 6, and the median gap widened from the five-ladder table above.** Still
nothing changed: n is 6 on one day against 32 over eight days with a split fixed in advance that
the midpoint won on both halves, and both columns are far worse today than their long-run 0.241
and 0.528, which says the morning was bad for anchoring rather than that the anchor is wrong.
**The ordering does support the hypothesis the section above records** - META's 27.73-point
pre-market range is the widest and its error the largest, TSLA's error the smallest - but with
six points and one of them (AMZN) having no measured range, that is a shape to test on the next
batch, not a rule.

### The pre-market-width hypothesis, tested the same afternoon on eight ladders

AAPL and PLTR arrived as two more 15m screenshots, which makes **eight real ladders for one
day** - enough to put a number on the shape the section above only eyeballed. Both read cleanly:
u identical on both sides to the cent (AAPL 1.16, PLTR 1.38), so the reads are sound.

Sorted by pre-market range width in ATR, which is the quantity the hypothesis says should
predict the midpoint's error:

| | pm width (ATR) | range-mid err | 09:15 spot err | closer |
|---|---|---|---|---|
| AAPL | 0.39 | **0.073 u** | 0.366 | mid |
| NVDA | 0.44 | 0.809 | 0.206 | spot |
| TSLA | 0.47 | **0.017** | 0.504 | mid |
| AMZN | 0.57 | 1.149 | 0.418 | spot |
| PLTR | 0.57 | 0.551 | 0.344 | spot |
| SPY | 0.67 | 0.531 | 0.984 | mid |
| QQQ | 0.71 | 1.486 | 0.562 | spot |
| META | 1.11 | **2.640** | 0.703 | spot |
| **median** | | **0.680** | **0.461** | **mid 3 of 8** |

**Spearman +0.667, exact permutation p = 0.0415 one-sided.** Pearson is +0.899, and that is the
number not to quote: META sits far out on both axes, and dropping it takes Pearson to +0.661 and
Spearman to +0.500. The effect survives without its leverage point but halves.

**Three reasons this is weaker than the table looks, and all three matter:**

- **It is not out of sample.** The hypothesis was formed from META this morning and is being
  tested on a sample that contains META. Dropping META is the nearest thing to a holdout
  available, and it is not one - the other seven were already in view when the idea was written
  down.
- **One day, so width is confounded with everything else about the day** - the ticker, the
  regime, the gap-up after a large down day. The clean test is the same measurement over the
  32 ladders already on record, where width varies across dates as well as names.
- **The two best results are at the two narrowest ranges and the worst at the widest**, which is
  the shape predicted - but AMZN and PLTR sit at the same 0.57 and differ by a factor of two in
  error, so width is nowhere near sufficient on its own.

**Nothing changed in the generator, and the conditional rule stays unwritten.** "Fall back to
the spot when the pre-market range exceeds X" has a free parameter in it, and this file records
two separate episodes - the 6 Dec anchor x ATR sweep and the 0.1703 u/ATR tally - of a number
chosen on one sample reversing on the next. What today earns is that the hypothesis is worth the
cost of measuring properly over the eight dates on record. That is the next piece of work, not
a change.

### u/ATR split by source on 11 Dec, and it is not noise

The four A+ ladders read a median **0.1698** today. The four read off the owner's charts read
**much lower**:

| ticker | u | u/ATR14 |
|---|---|---|
| AMZN | 1.375 | 0.1388 |
| AAPL | 1.16 | 0.1532 |
| PLTR | 1.38 | 0.1547 |
| META | 4.07 | 0.1627 |

All four below the generator's 0.1569 or at it, against all four A+ names above it. **Same day,
same indicator, same owner's screen.** The file's own finding from 28 ladders is that `u/ATR` is
a property of the day rather than of the name, with daily medians spanning 15% while ticker
medians span 3.4% - and eight ladders on one day spanning 0.1388 to 0.1992 does not fit that.

What differs is not the ticker, it is **which four were in the A+ message**. SPY, TSLA, NVDA and
QQQ are the four the message always carries, so every u/ATR series in this file above is built
from those four and no others. If the message's names run systematically higher than the rest of
the board, the 28-ladder median of 0.1591 is a median of the A+ four and not of GOAT's output,
and `autoUnit` is tuned to the wrong population for the nine tickers it actually generates.

**That is a hypothesis with one day behind it and it is not grounds for moving anything.** It is
also cheap to check: every archived screenshot read is in `docs/levels_dec*_pre_aplus_archive.txt`
with its date. Measure the non-A+ reads against their own ATRs and see whether the gap holds on
other dates before touching the constant.

### Measured, and the answer is the opposite - 29 chart readings over 6 dates

The check above was run the same afternoon. **Every A+ message on record carries exactly SPY,
TSLA, NVDA and QQQ** - checked, all eight saved messages - so the split is clean: the message
gives the core four and everything else on record was read off the owner's chart.

Sources: `docs/msg_*.txt` for 20, 25, 27 Nov and 1-4 Dec; the A+ blocks inside
`docs/levels_dec08..11_pre_aplus_archive.txt` for 7-10 Dec; the live box for 11 Dec. Chart reads
with the dates their own archive notes give them: META, MSFT, PLTR, NFLX, AAPL on 25 Nov; AMD on
2 and 3 Dec; MU on 3 Dec; GOOGL on 4 Dec; MU and AMZN read 6 Dec for Mon 7 Dec; META, AMZN, AAPL
and PLTR on 11 Dec. **102 A+ readings against 29 chart readings**, both sides of each ladder,
ATR14 strictly before the date in every case.

| | n | median u/ATR | range |
|---|---|---|---|
| A+ message (SPY, TSLA, NVDA, QQQ) | 102 | 0.1596 | 0.1275 - 0.1992 |
| read off the chart (everything else) | 29 | 0.1633 | 0.1402 - 0.2010 |

Paired by date, which is the comparison that matters, because `u/ATR` is a property of the day:

| date | A+ median | chart median | diff | chart tickers |
|---|---|---|---|---|
| 25 Nov | 0.1566 | 0.1679 | **+0.0113** | AAPL META MSFT NFLX PLTR |
| 2 Dec | 0.1704 | 0.2010 | **+0.0307** | AMD |
| 3 Dec | 0.1575 | 0.1752 | **+0.0177** | AMD MU |
| 4 Dec | 0.1493 | 0.1547 | **+0.0054** | GOOGL |
| 7 Dec | 0.1534 | 0.1763 | **+0.0228** | AMZN MU |
| 11 Dec | 0.1698 | 0.1545 | **-0.0153** | AAPL AMZN META PLTR |

**Five of six go the other way.** The non-core tickers read *higher* than the A+ four, median
**+0.0145**, and the one date that reads lower is 11 Dec - the date the hypothesis was built on.
Sign test 5 of 6, exact two-sided **p = 0.219**; paired bootstrap median **+0.0145, 95% CI
[-0.0050, +0.0267]**, which crosses zero. So there is no significant difference either way, and
what signal there is points opposite to the claim.

**The 11 Dec observation was a one-day artifact and the concern it raised is dismissed.** The
worry was that `autoUnit` is tuned to a population that runs high, so the nine computed ladders
would come out too wide. The data says the non-core names run *high* if anything, so a constant
fitted to the A+ four is, if biased at all, biased the harmless way.

**Two things worth keeping out of this.** AMD carries the top per-ticker median at 0.1964 over
four readings and is the single biggest contributor to the positive sign - 2 and 3 Dec are both
AMD dates. Drop AMD and the effect is small. And the chart reads happen on days the owner chose
to look, which is not a random sample of days; pairing by date controls the day but not that.

**The method is the reusable part.** `docs/msg_*.txt` plus the archive A+ blocks plus the dated
chart reads is a 131-reading corpus that answers questions like this in one run. It also
reproduces the file's own recorded figures - AMD 3 Dec 0.1918 against a recorded 0.1917, MU 3 Dec
0.1586 exactly, MU 6 Dec 0.1712 exactly, AMZN 6 Dec 0.1824/0.1813 against a recorded 0.1782 which
is the mean of the two sides.

### Two things the 11 Dec screenshots showed that are not levels

- **`Scalp Lvls` is hidden on every chart in all four screenshots** (the eye-slash in the legend),
  on META, AMZN, NVDA, AAPL and PLTR alike, while `GOAT Scalps Alpha` is the one drawing. So
  nothing in this file about what our indicator draws has been seen on the owner's screen today,
  the reference levels added this morning included. Worth knowing before concluding a feature
  works or does not.
- **Something else already draws `PrevD Low`**, labelled in words, on both the AAPL and PLTR
  charts - and on PLTR an `OR 30 High` beside it. Those are two of the three reference-level
  families added this morning. **Turning ours on would double them**, which is the line-count
  rule's exact failure mode: two sources on one ticker. The `Reference levels` group's three
  toggles are the control for this and they default to on, so the right move on a chart that
  already carries another tool's prior-day lines is to switch ours off rather than to accept
  two lines a few cents apart.

### A feed discrepancy claimed, then withdrawn the same day

**The claim, as it was first written here, was that the owner's chart and Yahoo disagree about
META's previous close by exactly 10.00.** It came from one screenshot: the header read
`674.22  +14.88 (+2.26%)`, and `14.88 / 0.0226 = 658.41` with a rounding band of 656.9-659.9,
against Yahoo's 10 Dec close of 649.34. A round 10.00 gap looked like a feed offset.

**Two more screenshots arrived within the hour and the same method gives three different
offsets:**

| ticker | header | implied prior close | Yahoo prior close | gap |
|---|---|---|---|---|
| META | 674.22  +14.88 (+2.26%) | 658.41 | 649.34 | **+9.07** |
| AMZN | 253.26  +2.39 (+0.95%) | 251.58 | 249.89 | **+1.69** |
| NVDA | 126.33  +0.91 (+0.73%) | 124.66 | 125.57 | **-0.91** |

Different in size and in sign, so it is not an offset. Run the other way - assume Yahoo's prior
close is right and ask what percentage the header should then show - NVDA reproduces
(+0.725% against a header reading +0.73%), AMZN is out by 0.01pp and META by 0.03pp. **A stale
or lagging header fits all three; a feed offset fits one.**

**Withdrawn, and the two places that repeated it as fact were corrected:** this section, and a
comment above the `Reference levels` inputs in the Pine.

What survives is smaller and still worth having. The only clean 10.00 in the data is between
META's *displayed quote* (674.22) and the quote its own change implies (664.22), which is a
disagreement inside one screenshot rather than between two sources, and an image cannot settle
it. **So the right response is not a correction factor, it is a number on the chart:** the
dashboard now prints `prior close (this chart)`, read with `request.security(syminfo.tickerid,
"D", close[1])`, so a disagreement with whatever a generator used is read off rather than
inferred from a rounded header.

**The reference levels were already built the right way and stay that way** - from the chart's
own series, never from Yahoo. That was argued from "these are reference lines for this chart"
and not from the offset, so the withdrawal costs it nothing.

**The lesson is the one two sections below about the 09:15 anchor already states in another
form: check what a number is, not just that it is there.** Here a quantity was inferred from
two rounded fields in a screenshot, landed on a suspiciously round value, and was written up
as established within the same turn. The cheap test - apply the method to another ticker - was
available immediately and was only run because two more screenshots happened to arrive.

### Reference levels: prior day, prior month, pre-market (added 11 Dec)

Asked for after the same screenshot - the chart's other tools draw them and ours did not. New
`Reference levels` group: previous day high / low (and close, off by default), previous month
high / low, today's pre-market high / low. Dotted, each in its own colour, **named rather than
arrowed** ("PrevD H 673.42") because they have no direction and are not rungs.

Three decisions worth keeping:

- **They are read from the CHART's own data, never from an outside feed**, for the reason the
  section above gives. `request.security(syminfo.tickerid, "D" / "M", [high[1], low[1], ...])`.
- **Nothing is projected off them and they suppress nothing.** They sit outside the tfScalp /
  tfSwing split and behave like the `+extras`: additional to a ladder, never instead of one.
- **The pre-market range is requested from the extended-hours session at 5m, not read off the
  chart.** Reading it off the chart fails twice over: the chart may have extended hours switched
  off, and above 15m its bars straddle the open - a 1h bar running 09:00-10:00 is a market bar, so
  the last half hour of pre-market would silently drop out of the range. The accumulator resets on
  the day change, which inside the extended session is 04:00 ET rather than 09:30, and shuts at
  the first regular bar so the afternoon's post-market cannot reopen it.

They are counted in the dashboard's `levels drawn` row and named in its note. That row is the
cheap check for a chart going unreadable, so a line it cannot see is a line it cannot warn about.

**Previous week added, and on a fast chart only two of the six draw (11 Dec, on the owner's
instruction).** Six prior boundaries within a few ticks of each other is the pile the line-count
rule is about, and the owner asked for the day pair to take priority, the week to take over once
the day levels are crossed and the month once the week's are - and, of the day pair itself, for
the nearest to show unless price sits between them.

Both of those are one rule: **the nearest boundary above price and the nearest below.** A level
on the wrong side of price is not a candidate, which is what makes a tier drop out once price has
moved past it. Active at or below `scalpMaxTf` (15m by default), so on 5m and 15m; above that
every enabled line draws as before. `refCascade` turns it off.

**The two sides rank differently, and that asymmetry is deliberate - it was the first version's
one real mistake.** Above price is what price has *not* taken out, so the owner's priority
applies: day first, then week, then month, nearest within a tier. Below price is what price has
*already crossed*, and there the first level a pullback meets is the only one that matters, so it
is simply the nearest whatever period it belongs to.

The first version used tier-first on both sides. With price at 352 and PrevW H at 350 just under
it, that drew PrevD H at 346 as the support line and skipped the nearer level - "prioritise
prev d" applied in a direction it was never about. Corrected on the owner's instruction the same
hour: *nearest regardless of tier below price*.

Simulated both times before anything went near a chart, with day 346.00/340.40, week
350.00/335.00, month 360.00/330.00:

| price | above | below (now) | below (first version) |
|---|---|---|---|
| inside yesterday's range | PrevD H | PrevD L | PrevD L |
| above PrevD H | PrevW H | PrevD H | PrevD H |
| above PrevD H and PrevW H | PrevM H | **PrevW H** | PrevD H |
| above everything | - | **PrevM H** | PrevD H |
| below PrevD L | PrevD L | PrevW L | PrevW L |
| below PrevD L and PrevW L | PrevD L | PrevM L | PrevM L |
| below everything | PrevD L | - | - |

Two lines everywhere except the two rows where price has left every level on one side behind.

**The symmetric edge is left as it is, and knowingly.** On the last row price is under all six,
so the *above* side is also entirely crossed levels, and tier-first picks PrevD L at 340.40 over
the nearer PrevM L at 330. That is not the same mistake: it is "prioritise prev d" working as
asked, with the day level named as the first reference overhead. It is only worth revisiting if
a day on which price breaks the prior month low ever makes it look wrong on a real chart.

The dashboard's note names the pair it picked (`2 reference (PrevW H / PrevD H)`), so what is on
the chart can be read without counting lines.

**Not yet confirmed against TradingView's compiler.** `check-pine.py` and `preflight-pine.py` pass
(405 declarations, 30 functions, no unresolved identifiers) and the parser replay is clean, but
those are static checks. `ticker.new` with `session.extended`, and a stateful accumulator function
called inside `request.security`, are both new to this file - paste it in once and confirm it
compiles before relying on the lines.

### Mon 14 Dec: the fifth collision, and the first clean one

The scheduled task published at 09:22 ET, four minutes before this session tried to. Same
shape as the four before it - its A+ block was still **Friday's**, because it fires at 09:20
and the message publishes at 09:15, so on a morning when this session has not yet entered the
new block the cron reads the old one and republishes it.

**What is new is the other half: its five computed ladders are identical to this session's,
all forty prices, to the cent.** AMD, AVGO, GOOGL, MSFT and NFLX, same anchor, same `u`.
That is the 11 Dec prompt fix confirmed from the outside - `u = 0.1569` and the pre-market
range midpoint reached the unattended job, and the two generators now agree without either
being able to see the other.

So the thread that ran from 9 to 11 Dec - *"where is the 0.165 still coming from"* - is closed
by evidence rather than by inference. Three sections of this file narrowed it to the wrong
places (another session, a generator outside the checkout, a constant of its own) before the
answer turned out to be a cron prompt. **The confirmation that it is fixed is two independent
runs landing on the same forty numbers, not a file saying the right thing.**

The merge kept today's A+ block over the cron's older one, per the race rule written into its
own prompt: *never carry a stale A+ block over a fresher one.* Its five were taken as they
stand, since they are the same numbers anyway.

### u/ATR, the tenth date - and the corpus median moved again

| | n | median | range |
|---|---|---|---|
| every core A+ ladder on record, 1-14 Dec | **80** | **0.1646** | 0.1275 - 0.1992 |

| date | median | | ticker | median |
|---|---|---|---|---|
| Tue 1 Dec | 0.1716 | | SPY | 0.1591 |
| Wed 2 Dec | 0.1704 | | QQQ | 0.1638 |
| Thu 3 Dec | 0.1575 | | TSLA | 0.1658 |
| Fri 4 Dec | 0.1493 | | NVDA | 0.1660 |
| Mon 7 Dec | 0.1503 | | | |
| Tue 8 Dec | 0.1520 | | | |
| Wed 9 Dec | 0.1656 | | | |
| Thu 10 Dec | 0.1784 | | | |
| Fri 11 Dec | 0.1698 | | | |
| **Mon 14 Dec** | **0.1604** | | | |

Today's four are exact on both sides - SPY 1.99, TSLA 3.14, NVDA 1.69, QQQ 2.73, every one
giving the same `u` up and down to the cent, so `T2 = T1 + 1u` holds on all four after
breaking on TSLA by 14.3% on Friday.

**The day-versus-ticker finding holds and strengthens.** Daily medians span **19.5%** across
ten sessions; ticker medians span **4.3%** across four names over the same ten. `u/ATR` is a
property of the day.

**The condition has now been met four sessions running, and this is the fourth time the file
has declined to act on it.** 9, 10, 11 and 14 Dec read 0.1656, 0.1784, 0.1698 and 0.1604 -
every one above the 0.1591 the 28-ladder measurement settled on, and above the generator's
0.1569. The 6 Dec section set "three dates running" as the trigger; it is past that.

**The reason for still not moving is not the usual caution, it is this:** the corpus median
itself moved. It was 0.1496 in October, 0.1591 over 1-9 Dec, and 0.1646 over 1-14 Dec - up
3.5% from adding three sessions to a sample that was already the largest on record. A target
that drifts that much as data arrives is not a constant being measured more precisely; it is
the regime drift this file has recorded three times, now visible in the summary statistic
itself. Chasing it is exactly the 0.1703 episode, and 0.1569 against 0.1646 is 4.7%, well
inside a daily spread of 19.5%.

**But four sessions is enough that it is the owner's call rather than this file's.** Moving it
means `tools/gen_pm.py`, `tools/gen_close_yf.py`, `autoUnit` in the Pine and the scheduled
task's stored prompt - four readers, which is the count the 11 Dec entry had to learn the hard
way. Flagged, not done.

**The method reproduces every figure this file already records.** All seven dates from the
9 Dec measurement come back to the digit, 7 Dec included - and that one only after a parse bug
was fixed. The extractor took a 4000-character window from the **first** `A+ Scalp Setups` in
a file, and SPY's 7 Dec block sits at line 105 of its archive, below a note that mentions the
phrase earlier. It read n=78 and 0.1534 for that date against the recorded 0.1503. Same family
as the `(after 10:00)` truncation on 9 Dec: **check the n before reading the number**, and
scan for every block rather than the first.

### TSLA's trigger gap is 1.13 u, and that is not worth raising

Today's TSLA ladder puts its two triggers 3.55 apart on a `u` of 3.14 - **1.13 u**, against a
generator constant of 2.33. Checked before saying anything, across all 55 core A+ ladders on
record: it is the **5th narrowest**, the distribution runs **0.78 to 3.96 with a median of
1.98**, and TSLA itself has printed 0.78 (7 Dec) and 1.04 (8 Dec). NVDA's 1.58 today is equally
ordinary against its own 1.10-3.96.

Entered as given and nothing said, per the rule. Recorded only because the rule bans flagging
the merely unusual and the way to obey it is to **measure how unusual before deciding** - the
same move the 11 Dec QQQ inversion check made. The check is the point, not the result.

### META is the first carried read that price has completely left behind

META's published ladder, read off the owner's chart on Fri 11 Dec, is 640.74-679.71. META
opened this morning at **684.68** - 19.86 clear of the highest rung, **4.9 u** at that ladder's
own `u` of 4.07. Nothing in the set is near price.

It stays. The hard rule is explicit that a stale line is said and not removed, and five
sessions of MU and eight of the +AMD / +GOOGL partials are the precedent.

**What is worth noticing is the second-order cost, which no entry here had hit before.** A
pasted ladder suppresses the computed one - `useAuto = levelMode == M_FALLBACK and not
hasManual` - so META draws eight levels that are all behind price **and no gray fallback fills
in near it**, where a ticker with nothing pasted would get one. On AMZN, AAPL and PLTR, one
session old and price inside all three, this costs nothing. On META it means the chart is worse
off than if the read had never been taken.

That is the rule working as designed and it is still a real gap. **The fix is not a code
change - it is a fresh read off the chart**, which is the owner's to take; a computed ladder
for META would be a worse answer than the stale real one for every ticker where price has
not run away, and no rule can tell those apart without looking. Flagged on the dashboard by
the `ladder state` row and in the box's own note.

### META and AAPL re-read on 14 Dec - the range-midpoint anchor's best day on record

META's Friday ladder had been left 4.9 u behind price, so the owner sent a fresh 15m chart;
AAPL arrived with it. Both read cleanly - META 4.08 up against 4.09 down (0.24% split), AAPL
1.06 and 1.06 to the cent - which is the check that each was read correctly off the screen.

| | u | u/ATR | gap | centre, vs 11 Dec |
|---|---|---|---|---|
| META | 4.085 | 0.1571 | 2.02 u | +24.69 = **+6.05 u** in one session |
| AAPL | 1.060 | 0.1445 | 2.08 u | -1.66 = -1.56 u |

**META's centre moved 6 u in a session**, which is what "the ladder was left behind" looks like
measured rather than described, and it is the argument for re-reading rather than waiting.

**The anchor result is the finding, and it is large.** Scoring all six of today's real ladders -
the A+ four plus these two - against what `tools/gen_pm.py` anchored on this morning:

| | source | pm width | range-mid | 09:15 spot | closer |
|---|---|---|---|---|---|
| NVDA | A+ | 0.19 ATR | **0.003 u** | 0.328 u | mid |
| AAPL | chart | 0.24 | **0.019** | 0.132 | mid |
| META | chart | 0.28 | **0.040** | 0.124 | mid |
| QQQ | A+ | 0.31 | **0.022** | 0.168 | mid |
| SPY | A+ | 0.33 | **0.000** | 0.181 | mid |
| TSLA | A+ | 0.42 | 0.817 | 0.024 | spot |
| **median** | | | **0.020 u** | **0.150 u** | **mid 5 of 6** |

Against long-run figures of 0.241 u and 0.528 u, this is an order of magnitude better than the
anchor's own average, on five of six names.

**SPY reads exactly 0.000 u and that is a coincidence, not a bug.** This file's own rule is that
a scheme scoring exactly zero is a bug, so it was checked: the pre-market midpoint is
(706.08 + 710.38)/2 = 708.23 from Yahoo 5m bars, and the ladder centre is (710.56 + 705.90)/2 =
708.23 from the A+ message. Two independent sources agreeing to the cent. With six ladders and
typical errors of a few hundredths of a u, one landing on the cent is unremarkable.

**The pre-market-width hypothesis survives its first out-of-sample day.** It was written on
11 Dec from META and explicitly flagged as not out of sample. Today is:

| | widths | range-mid median error |
|---|---|---|
| Fri 11 Dec, 8 ladders | 0.39 - 1.11 ATR | 0.680 u |
| **Mon 14 Dec, 6 ladders** | **0.19 - 0.42 ATR** | **0.020 u** |

A narrow-range morning and the anchor is near-exact; a wide-range morning and it is poor. The
extremes fit on both days - today's widest (TSLA, 0.42) is the only loss and today's narrowest
(NVDA, 0.19) is the best, exactly as 11 Dec had META widest and worst.

**Three reasons it still does not go in the generator:**

- **Within today the ordering is noise.** Spearman over the six is **+0.371**, against +0.667 on
  11 Dec's eight. The four names between 0.24 and 0.33 ATR do not order by error at all. What is
  carrying the result is the comparison *between* days, which is n = 2.
- **Width is confounded with the day.** Today was quiet - META closed the morning at -0.02% and
  AAPL at -0.00% - and a quiet morning produces both a narrow pre-market range and a centre that
  has not moved. Nothing here separates the two.
- **The rule still has a free parameter** ("fall back to the spot above X ATR"), and this file
  records the 6 Dec sweep and the 0.1703 tally as two cases of a number chosen on one sample
  reversing on the next.

The proper test remains the one 11 Dec named: run it over the 32 ladders already on record,
where width varies across dates as well as names. Today raises the prior; it does not finish it.

**Two tally items, neither a finding:**

- **The rung multiples are wildly asymmetric again**, which is what volume clusters look like
  when something tries to read them as a ladder. META's rungs sit 2.00 / 3.00 / 5.21 u above its
  trigger and 1.01 / 2.01 / 4.50 below; AAPL's 0.97 / 1.97 / 5.03 above and 4.05 / 5.05 below,
  against generator constants of 1.14 / 2.14 / 3.95 and 1.51 / 2.51 / 5.69. `T2 = T1 + 1u` holds
  on both sides of both ladders, which is the one relationship that keeps surviving.
- **Chart reads came in under the A+ four for a second day running** - META 0.1571 and AAPL
  0.1445 against today's A+ median of 0.1604. That is the same direction as 11 Dec, and the
  opposite of the 29-reading measurement that settled the question over six dates (five of six
  the other way, CI crossing zero). Two days is not a reason to reopen it; it is a reason to
  keep counting.

**AAPL is seven levels for the second read running.** Its lowest rung on the down side is below
the chart's visible range, and with the two readable ones already 4.05 u and 5.05 u under the
trigger, the missing one is further still. Not invented, same as 11 Dec.

### A third-party level set, and the first levels in the box that expire (15 Dec)

A TSLA video transcript was pasted in for interpretation - Wicked Stocks, recorded Tue 15 Dec.
All eleven of its levels went in on the owner's instruction as `^TSLA` - six first,
then 297.38, then the 269.49 / 231.35 band, and last the 435.58 ceiling and the 345.84
speed line, each asked for in turn across the same morning -, drawing from 4h up so the A+
ladder keeps 5m and 15m. They are the first levels in the box from neither the owner nor GOAT;
every other note on the board reads *A+ message*, *read off the GOAT indicator* or *computed*.

**Four of the eleven reproduce off the tape to the cent, and that is what made them enterable.**
The transcript is speech-to-text and its numbers are mangled throughout - `34584 to 4823`,
`31.35 and 69.49`, `321 ninety six`, `42017`. Checking is what separates a real level from a
transcription artifact:

| level | what it is | check |
|---|---|---|
| 397.30 | 0.618 of 430.50 -> 343.60 | exact |
| 376.79 | 0.382 of the same | 376.80 |
| 348.23 | 0.618 of 297.38 -> 430.50 | exact |
| 297.38 | the July low, 29 Jul 2026 | exact |
| 352.94 | Fri 11 Dec high | 352.95 |

430.50 is the 3 Dec high and 343.60 the 11 Dec low, both verified. So the two Fibonacci labels
the transcript destroyed - `348-2358` and `a 5.8s Fibonacci` - are **both the 0.618**, of
different swings.

**The restraint that mattered: the first reconstruction was abandoned.** Working from the
garbled text alone, two different swings each produced 348.23 to within a few cents - a 0.618
off a 430.50 high and a 0.586 off a 420.2 high - and neither reproduced 397.30. That is the
META feed-offset episode again: a quantity inferred from rounded fields, landing on a clean
value, nearly written up inside one turn. The tape settled it in two commands and neither guess
was needed.

**What is new and has no rule yet: six of the eleven are sloping lines quoted at one morning's
value** - a majority of the set, once the whole transcript was in. 420.17 and 435.58 are the
floor and ceiling of the same rising channel, 345.84 a rising two-thirds speed line, 321.96 a
rising daily trendline, and 269.49 / 231.35 a long-term support band whose two lines *converge*; the author says so himself - *"presently
around 435.58"*, *"269.49, dropping weekly, converging this spring with 231.35"*. Every other
price in the box is static. A GOAT level is a price, and a stale one is merely in the wrong
place. A trendline value is a price **with an expiry**, wrong by a predictable amount a week
later - and a converging pair is worse again, because what goes stale is the band's *width*
and not only where it sits.

Nothing is dropped and the hard rule still holds - a stale line is said, not removed. But
"looks stale" is a judgement for a GOAT level and a certainty for these six, so the line's note
names which six move and says to re-read rather than trust them. If a second set like this ever
arrives, the question to settle is whether sloping lines belong in a box with no way to age them.

**346.78 is in both the video and our own TSLA ladder, to the cent** - the author's weekly-close
sell trigger, and the T2 target of Monday's A+ Breakdown setup. Null stated before raising it,
per the rule: 13 unique prices in our TSLA set over a 33-point span against 4 of his in range is
roughly a 1-in-60 chance of an exact cent match, and it was noticed after the fact. His 352.94
is also 4 cents off our Rejection T2 at 352.98. The duller reading is the likelier one - both
are marking Friday's extremes, and GOAT's rejection targets landing on Friday's high is what
"volume clusters on the 1h" should produce. Recorded, not claimed.

### Reference levels off on TSLA, as a list in the source (15 Dec)

Asked for after the ^TSLA swing line reached eleven levels. New `Skip these tickers` input in the
`Reference levels` group, defaulting to **TSLA**: a chart whose ticker is named there draws no
prior-day / week / month / pre-market lines, whatever the six toggles say. `refSkipped()` matches
`syminfo.ticker` case-insensitively against the comma-separated list; the guard is ANDed onto each
`show*` branch and onto the cascade, so nothing else changes.

**The first version justified it with a claim that was false, and it nearly shipped.** The tooltip
said the toggles are global and "cannot express off on this one chart". They are not global -
TradingView gives every chart's instance its own inputs, so unticking them on the TSLA chart
already works and already leaves META alone. The cheap check was to ask what the toggles actually
are before writing a sentence about what they cannot do. Same family as the META feed-offset
episode and the 09:15 anchor docstring: **check what a thing is, not just that it is there.**

**What the list does add, which is real but smaller:** it moves the choice from one chart's saved
settings into the indicator, so it is the default on any fresh copy and it travels with the
published artifact - which this project treats as the durable record, the container being
ephemeral. Per-chart unticking is invisible to everything here; a line in the source is not.

Two things worth keeping:

- **The dashboard says so.** `levels drawn` previously appended a reference count only when
  `nRef > 0`, so a suppressed chart was indistinguishable from a broken one. It now reads
  `reference levels off for TSLA` in the note. The row exists as the cheap check for a chart going
  unreadable, and a deliberate absence it cannot report is the same blind spot as a line it cannot
  count.
- **Simulated before it went near a chart**, as the cascade was: `TSLA` matches TSLA and not META
  or SPY, `TSLA, META` matches both, `tsla` matches (case-folded), and an **empty box matches
  nothing** - which is the case to get right, since `str.split("", ",")` returns one empty token
  and a careless comparison would suppress every chart.

The reason TSLA in particular: eleven swing levels on 4h and up, plus up to eight reference lines,
is about nineteen on one chart - and the 11 Dec screenshots show another tool already drawing
`PrevD High` and `OR 15 High` on the owner's charts. Both halves of the line-count rule at once.

### Tue 15 Dec: the eleventh date answered the question the tenth flagged

The 14 Dec entry ended with `autoUnit` flagged to the owner rather than moved: 9, 10, 11 and
14 Dec had all read above both the 0.1591 the 28-ladder measurement settled on and the
generator's 0.1569, which is four sessions running past the "three dates" trigger the 6 Dec
section set. **Today reads 0.1348 — the lowest daily median of the eleven dates on record,
14% UNDER the generator's number.** Had the streak been acted on, the change would have been
one session old and pointing the wrong way.

| | n | median | range |
|---|---|---|---|
| every core A+ ladder, 1-15 Dec | **88** | **0.1602** | 0.1275 - 0.1992 |

| date | median | | ticker | median |
|---|---|---|---|---|
| Tue 1 Dec | 0.1716 | | SPY | 0.1549 |
| Wed 2 Dec | 0.1704 | | QQQ | 0.1602 |
| Thu 3 Dec | 0.1575 | | TSLA | 0.1625 |
| Fri 4 Dec | 0.1493 | | NVDA | 0.1646 |
| Mon 7 Dec | 0.1503 | | | |
| Tue 8 Dec | 0.1520 | | | |
| Wed 9 Dec | 0.1656 | | | |
| Thu 10 Dec | 0.1784 | | | |
| Fri 11 Dec | 0.1698 | | | |
| Mon 14 Dec | 0.1604 | | | |
| **Tue 15 Dec** | **0.1348** | | | |

No one ladder carries today's reading - NVDA 0.1296, SPY 0.1331, QQQ 0.1362, TSLA 0.1494 -
and all four give the same `u` on both sides bar TSLA's 0.35% split, so this is not a bad
read of one ladder.

**The corpus median is the sharper evidence, because it moved again and in the other
direction.** It was 0.1591 over 1-9 Dec, 0.1646 over 1-14 Dec, and **0.1602 over 1-15 Dec**:
up 3.5% from adding three sessions, then down 2.7% from adding one. The 14 Dec entry declined
to move the constant on the grounds that *"a target that drifts that much as data arrives is
not a constant being measured more precisely"*, and one more date has now demonstrated it
rather than argued it. 0.1569 against 0.1602 is 2.1%, inside a daily spread that today runs
0.1348 to 0.1784 - **32% across eleven dates, against 6.3% across the four tickers.** The
day-versus-ticker finding is now five times over.

**So the flag is withdrawn rather than escalated.** Nothing is changed, and the reason is no
longer "four sessions is not enough" - it is that the fifth session went the other way by
more than the four went this way.

### The anchor and the width hypothesis, third day

Scored against what `tools/gen_pm.py` anchored on this morning:

| | pm width | range-mid | 09:15 spot |
|---|---|---|---|
| NVDA | 0.15 ATR | **0.024 u** | 0.205 u |
| SPY | 0.31 | **0.078** | 0.324 |
| QQQ | 0.49 | 0.882 | 0.226 |
| TSLA | 0.61 | **0.510** | 1.147 |
| **median** | | **0.294** | **0.275** |

**Closer on 3 of 4 and it loses the median anyway**, because QQQ's 0.882 is worse than any
spot error. Both columns sit either side of their long-run figures (0.241 and 0.528), so
this is an ordinary morning rather than a good or a bad one.

Within the day the width ordering is **Spearman +0.80 on n = 4**, which is one swap away from
perfect and worth nothing on its own. Between days is where the hypothesis keeps earning
attention, and it now has three points:

| | ladders | median pm width | median range-mid error |
|---|---|---|---|
| Mon 14 Dec | 6 | 0.295 ATR | 0.020 u |
| **Tue 15 Dec** | **4** | **0.40** | **0.294** |
| Fri 11 Dec | 8 | 0.57 | 0.680 |

Monotone on three days, on the median width as well as the widest. **It still does not go in
the generator**: three days is three points, the rule has a free parameter in it ("fall back
to the spot above X ATR"), and this file records two separate cases of a number chosen on one
sample reversing on the next. The proper test is the one 11 Dec named and nobody has run -
all 32 ladders on record, where width varies across dates as well as names.

### What else today's entry touched, and what it did not

- **TSLA's trigger gap is 3.35 u**, against SPY 2.50, NVDA 1.54 and QQQ 2.14. Checked against
  the 55-ladder distribution recorded on 14 Dec (0.78 to 3.96, median 1.98) before saying
  anything: it is high and ordinary. Entered as given, nothing raised - and recorded only
  because the rule bans flagging the merely unusual and the way to obey it is to measure.
- **No intraday trade plan was in the box**, so the retirement rule had nothing to drop. The
  `^TSLA` swing line stays, a swing plan being multi-day by design.
- **Three pasted ladders now sit a whisker outside price**: AAPL 332.00 against a lowest rung
  of 333.24, AMZN 258.12 against a highest of 257.84, MU 760.29 against 760.01. All three are
  within a fifth of their own `u` of the edge, which is price at the boundary rather than a
  set left behind - nothing like META's 4.9 u on 14 Dec. Said, not touched.

### The sixth collision, and the second clean one

The scheduled task published at 09:22 ET, four minutes before this session tried to, and the
publish was refused with its version handed back to merge - which is the protocol working.
Same shape as the five before it: **its A+ block was still Monday's**, because it fires at
09:20 and the message publishes at 09:15, so on a morning when this session has not yet
entered the new block the cron reads the old one and republishes it.

**Its five computed ladders are identical to this session's, all forty prices, to the cent** -
AMD, AVGO, GOOGL, MSFT, NFLX, same anchor, same `u`. That is the second session running, after
14 Dec, and it is the 11 Dec prompt fix confirmed from outside twice rather than once. Two
unattended runs with no sight of each other landing on the same forty numbers is the evidence;
a file saying the right thing is not.

The merge kept today's A+ block over the cron's older one, per the race rule written into its
own prompt: *never carry a stale A+ block over a fresher one.* Its five were taken as they
stand, being the same numbers.

### The ^TSLA swing line was retired the same day it went in

*"kill the swing lines we added for tsla it was for a different indicator"* - the owner, a few
hours after asking for all eleven. The eleven levels came off the box, the note with them, and
the block is archived verbatim in `docs/swing_tsla_retired_dec15.txt` with the eleven prices
listed separately so they can go back without re-reading the transcript.

**This is not the hard rule being bent.** That rule protects levels from being dropped by
*this* side of the conversation - "never remove a ticker's line because it looks stale; say it
looks stale and let the owner decide". The owner deciding is the mechanism the rule exists to
preserve, so an explicit instruction to remove is the rule working, not an exception to it.
The ^ prefix also had no retirement rule of its own: the trade-plan cycle explicitly exempts
swing lines, *"a swing plan is multi-day by design and stays until the user replaces it"* - and
"until the user replaces it" is what happened, with nothing put in its place.

**What stands from the section above, and what does not.** The analysis is still worth having:
the Fibonacci verification against real daily bars, the abandoned first reconstruction, the
observation that six of the eleven were sloping lines with an expiry. What is no longer true is
anything in this file that describes the box as containing them - and the open question it
raised, *"whether sloping lines belong in a box with no way to age them"*, is now moot for this
set and still live for the next one.

**One loose end, flagged and not acted on.** `refSkip` defaults to `TSLA`, and the 15 Dec entry
justifies that with two reasons: eleven swing levels on 4h-and-up plus eight reference lines on
one chart, and another tool already drawing `PrevD High` / `OR 15 High` on the owner's charts.
**The first reason has just gone.** The second has not, and it is the one the owner's own
screenshots evidence, so the default is left alone rather than quietly reverted on half an
argument. It is a one-word change if she wants it back.

**`refSkip` cleared the same hour, on the owner's instruction** - *"yes turn the reference
levels back on for tsla"*. The input now defaults to empty, so reference levels draw on every
chart, and the tooltip and the code comment both say why it is empty and what it is for rather
than naming TSLA. The mechanism is untouched: `refSkipped()`, the six guards and the dashboard's
`reference levels off for X` note all still work, so putting a ticker back is typing one word.

The **empty-box case is the one that had to be right**, since `str.split("", ",")` returns a
single empty token and a careless comparison would suppress every chart. Re-simulated after the
change: empty matches nothing (TSLA, META, SPY all draw), `TSLA` matches TSLA alone, `tsla, meta`
matches both case-folded. Same three cases the input was built against on 15 Dec, re-run because
the default changing is exactly when the empty case starts mattering in production.

### The TSLA 5m chart, midday 15 Dec: the A+ ladder confirmed, and the PrevD collision found

A 5m screenshot arrived with no text. Three things on it, all checked against Yahoo rather than
read off the picture.

**GOAT draws exactly the A+ message's two break ladders, eight levels, to the cent.** Up
373.71 / 378.39 / 381.24 / 384.10 and down 364.14 / 361.67 / 358.81 / 352.96 - the Breakout
trigger with its three targets and the Breakdown trigger with its three. Identical to what went
in the box this morning. That is the second independent confirmation of the entry pass after
NVDA on 11 Dec, and it also says plainly **which** eight of the message's sixteen prices GOAT
considers the ladder: the two break setups. The Rejection and Bounce triggers are in the message
and are not drawn.

**The levels worked and are now back in the dead zone.** TSLA opened at 375.72, above the 373.71
trigger, ran to 379.02 - through the 378.39 first target by 0.63 - and faded all morning to a
368.71 last, **48% across the gap** with the 364.14 trigger untouched (session low 367.19, 3.05
clear of it). So the up side triggered, paid its first target and gave it back inside one
session. The `ladder state` row is what reads that position.

**The PrevD collision is no longer hypothetical.** Something on that chart draws a labelled
`PrevD High`, and it sits at **370.58 - Monday's high, matching Yahoo to the cent.** Our own
reference levels went back on for TSLA an hour earlier at the owner's instruction, so working out
what the cascade would actually put on a 5m chart at 368.71:

| | |
|---|---|
| above (day first, then week, then month) | **PrevD H 370.58** |
| below (nearest, whatever tier) | PreMkt L 361.66 |

Candidates were PrevD 370.58 / 349.03, PrevW 371.60 / 343.60, PrevM 417.00 / 338.15 and today's
pre-market 376.18 / 361.66.

**So it is two lines, one of them an exact duplicate** - not the pile of six the line-count rule
is about. That is worth stating precisely rather than as "they would double up": the cascade is
doing its job, and what it leaves is one redundant line and one the other tool does not draw.
Reported to the owner as a choice rather than acted on, since she had just asked for these on.

**A fourth thing, and it is the one that limits all of the above.** The legend reads Vol, A+ Dash,
LUOF and Swing all hidden, with `GOAT Scalps Alpha` the only indicator drawing - and **`Scalp
Lvls` is not in the list at all.** The list may be cut off below the visible area, so this is not
proof it is absent; what it is, is a second screenshot in five days on which nothing this project
builds can be seen. Before concluding a feature of ours works or does not, check it is switched
on - the 11 Dec entry says the same thing and the evidence has not changed since.

**Settled: the owner left them on**, after being shown the measurement rather than the worry -
*"yes leave them on"*. So the TSLA reference levels stay, the duplicate `PrevD H` at 370.58 is
accepted, and `refSkip` stays empty. **Do not reopen this** on a future screenshot showing the
same two lines a cent apart; it is a decision taken with the number in view.

The reusable part is how the question got answered. The first telling of it was *"turning ours
on would double them"* - true, vague, and the shape of a thing that sounds like a reason. What
settled it was computing what the cascade would actually draw at the actual price: two lines,
one duplicate. **A line-count worry is cheap to turn into a line count**, and the cascade's own
logic is sitting right there to run.

### Wed 16 Dec: the corpus median came back to exactly where it started

Today's four read `u` identical on both sides to the cent on every one - SPY 1.77, TSLA 2.88,
NVDA 1.16, QQQ 2.33 - so `T2 = T1 + 1u` holds on all four for the third session running.

| | n | median | range |
|---|---|---|---|
| every core A+ ladder, 1-16 Dec | **96** | **0.1591** | 0.1230 - 0.1992 |

| date | median | | ticker | median |
|---|---|---|---|---|
| Tue 1 Dec | 0.1716 | | SPY | 0.1542 |
| Wed 2 Dec | 0.1704 | | QQQ | 0.1576 |
| Thu 3 Dec | 0.1575 | | TSLA | 0.1592 |
| Fri 4 Dec | 0.1493 | | NVDA | 0.1620 |
| Mon 7 Dec | 0.1503 | | | |
| Tue 8 Dec | 0.1520 | | | |
| Wed 9 Dec | 0.1656 | | | |
| Thu 10 Dec | 0.1784 | | | |
| Fri 11 Dec | 0.1698 | | | |
| Mon 14 Dec | 0.1604 | | | |
| Tue 15 Dec | 0.1348 | | | |
| **Wed 16 Dec** | **0.1348** | | | |

Today reads 0.13485 against yesterday's 0.13481 - the same to the digit, and the two lowest
of the twelve dates. Per ticker NVDA 0.1232, QQQ 0.1343, SPY 0.1353, TSLA 0.1522, so no one
ladder is carrying it, for the second day running.

**The finding is the corpus median, and it is the clearest vindication in this file of
refusing to retune.** Tracked as the sample grew:

| measured | n | corpus median |
|---|---|---|
| 9 Dec | 56 | **0.1591** |
| 14 Dec | 80 | 0.1646 |
| 15 Dec | 88 | 0.1602 |
| **16 Dec** | **96** | **0.1591** |

Forty readings later it is back on the number the 28-ladder measurement settled on, having
gone up 3.5% and come back down. The 14 Dec entry declined to move `autoUnit` on the grounds
that *"a target that drifts that much as data arrives is not a constant being measured more
precisely"* - that was an argument then and it is a demonstration now.

**The streak argument has reversed, which is the other half of it.** On 9, 10, 11 and 14 Dec
every daily median read above both 0.1591 and the generator's 0.1569, four sessions running
past the "three dates" trigger the 6 Dec section set, and the 14 Dec entry put the change to
the owner as a decision. Two sessions have now read about **14% under** 0.1569. A rule that
followed the trailing streak would have moved the number up a week ago and want to move it
down today, and the correct number would have been 0.1569 throughout.

Daily medians span **32%** across twelve sessions; ticker medians span **5.1%** across the
four names. `u/ATR` is a property of the day - the sixth time this file has measured it.

Trigger gaps today are SPY 1.89 u, TSLA 1.81, NVDA 1.97, QQQ 2.23, against the 55-ladder
distribution of 0.78 to 3.96 with a median of 1.98. All four ordinary; measured anyway,
because the rule bans flagging the merely unusual and the way to obey it is to measure.

### The anchor, fourth day - and the between-day shape is not monotone after all

Scored against what `tools/gen_pm.py` anchored on this morning:

| | pm width | range-mid | 09:15 spot |
|---|---|---|---|
| NVDA | 0.19 ATR | **0.009 u** | 0.625 u |
| TSLA | 0.21 | **0.019** | 0.155 |
| SPY | 0.22 | **0.028** | 0.206 |
| QQQ | 0.57 | 1.159 | 0.755 |
| **median** | | **0.024** | **0.416** |

Closer on 3 of 4 and it wins the median by a factor of **17**, which is the range midpoint's
second-best day on record after 14 Dec's 0.020. Within the day the width ordering is
**perfect** - the three narrow ladders rank exactly by width and the one wide one is an order
of magnitude worse - but Spearman +1.00 on n = 4 is one swap from meaningless and is recorded
only to be counted.

Between days now has four points, and **adding today breaks the monotone run the 15 Dec entry
recorded**:

| | ladders | median pm width | median range-mid error |
|---|---|---|---|
| **Wed 16 Dec** | 4 | **0.218 ATR** | **0.024 u** |
| Mon 14 Dec | 6 | 0.295 | 0.020 |
| Tue 15 Dec | 4 | 0.40 | 0.294 |
| Fri 11 Dec | 8 | 0.57 | 0.680 |

Today is the narrowest morning of the four and lands *above* 14 Dec, which is 35% wider. So
the between-day shape is **"narrow days are accurate, wide days are not"**, a step rather than
a smooth function of width - and the two narrow days are tied inside their own noise. That is
worth having before anyone writes the conditional rule, because a smooth relationship would
invite fitting a coefficient and a step only needs a threshold.

Still nothing in the generator. The rule has a free parameter in it, the proper test is the
one 11 Dec named and nobody has run - all 32 ladders on record, where width varies across
dates as well as names - and this file records two cases of a number chosen on one sample
reversing on the next.

### The seventh collision, and the first where the two computed sets were NOT identical

The scheduled task published at 09:22:13 ET, two minutes before this session tried to, and
the publish was refused with its version handed back. Same shape as the six before it: **its
A+ block was still Tuesday's**, because it fires at 09:20 and the message publishes at 09:15.
The merge kept today's block over the stale one, per the race rule in its own prompt.

**What is new is that its five computed ladders no longer match this session's exactly.** On
14 and 15 Dec all forty prices agreed to the cent. Today **34 of 40 agree and six differ by
exactly 0.01**:

| | rung | this session | the cron's, carried |
|---|---|---|---|
| AMD | up T3 (3.95 u) | 465.50 | **465.49** |
| AMD | dn T1 (1.51 u) | 421.92 | **421.93** |
| AMD | dn T3 (5.69 u) | 398.54 | **398.55** |
| GOOGL | dn T2 (2.51 u) | 258.06 | **258.07** |
| GOOGL | dn T3 (5.69 u) | 253.03 | **253.04** |
| MSFT | dn T3 (5.69 u) | 407.46 | **407.47** |

**It is ATR's last decimals, not the anchor and not the constant, and the arithmetic says
so.** All ten triggers agree to the cent on all five ladders - a trigger sits `1.165 u` from
the anchor, so a different anchor or a different `u/ATR` would move it first. Every one of
the six differences instead moves in the direction a marginally smaller `u` moves it, and
three of the six sit on the 5.69 u rung, the one that magnifies `u` most. ATR is the only
input that can change between two fetches four minutes apart, and it demonstrably did: the
corpus measurement run twice this morning returned a daily median of 0.13481 once and
0.13485 the next time, from the same code on the same ladders.

So the thing the forty-price match was evidence *for* - that the 11 Dec prompt fix reached
the unattended job - is untouched. **Do not read a one-cent spread as the constants drifting
apart again**; read a trigger that has moved, or a `u` that differs by a percent rather than
a hundredth of one.

The cron's five were carried verbatim, as on 9, 14 and 15 Dec: they were in the box first,
both sets are built the way the owner last asked for, and recomputing a ladder already in the
box is not a merge's business. This session's own five are archived beside them in
`docs/levels_dec16_pre_aplus_archive.txt` so the pair can be compared later.

### AAPL is the second ladder price has completely left behind, and MU the third

| | pasted range | price 09:22 | clear of it | its own u |
|---|---|---|---|---|
| **AAPL** | 333.24 - 346.12 | 327.66 | **-5.58 = -5.26 u** | 1.06 |
| **MU** | 607.43 - 760.01 | 790.00 | **+29.99 = +2.77 u** | 10.82 |

AAPL's is **worse than META's 4.9 u on 14 Dec**, which is the case this file wrote the rule
up against, and it carries the same second-order cost: a pasted ladder suppresses the
computed one, so AAPL draws seven levels all above price and **no gray fallback fills in near
it**, where a ticker with nothing pasted would get one. Yesterday it was "a whisker outside",
at 332.00 against a lowest rung of 333.24; a 4.99 fall overnight turned a boundary into a
gap. MU is the same shape the other way and milder, and was also a whisker outside yesterday.

Both stay, both are said. The hard rule is explicit that a stale line is named and not
removed, and the fix is a fresh read off the chart rather than a code change - a computed
ladder would be a worse answer than a stale real one for every ticker where price has not run
away, and no rule can tell those apart without looking. META, AMZN and PLTR all sit inside
their sets this morning.

### Fri 18 Dec: the A+ triggers BRACKET the pre-market range, and that is the mechanism

The best single finding in this file since the anchor changed, and it started as a bug hunt.
Scoring this morning's anchor gave range-mid errors of **0.000 u on SPY, 0.000 on TSLA, 0.002
on QQQ and 0.052 on NVDA**. This file's own rule is that *a scheme scoring exactly zero is a
bug, not a finding*, so it was checked - and the check turned up something better than the
coincidence it was looking for.

**All four of today's published ladders put both of their break triggers just OUTSIDE the
pre-market range:**

| | pre-market range | the two triggers | outside by |
|---|---|---|---|
| SPY | 713.31 - 716.04 | 713.03 / 716.32 | 0.28 / 0.28 |
| TSLA | 373.21 - 375.95 | 372.67 / 376.49 | 0.54 / 0.54 |
| NVDA | 134.50 - 137.63 | 134.39 / 137.86 | 0.11 / 0.23 |
| QQQ | 662.02 - 666.89 | 661.64 / 667.26 | 0.38 / 0.37 |

SPY's and TSLA's are symmetric to the cent, which is why their centres land on the pre-market
midpoint exactly. Two of the four also put the 🔄 trigger **on the pre-market low to the cent**
- SPY 713.31 and TSLA 373.21 - though NVDA and QQQ do not, so that part is not a rule.

**Measured across all 52 real A+ ladders on record** (SPY, TSLA, NVDA, QQQ for each of the
thirteen dates, pre-market high and low from Yahoo 5m bars strictly before 09:15 ET):

| | n | median \|centre - pm mid\| | worst | median pm width |
|---|---|---|---|---|
| **both triggers outside the pre-market range** | **20** | **0.017 u** | **0.078 u** | 0.24 ATR |
| not | 32 | 0.522 u | 4.584 u | 0.54 ATR |

**Not one of the twenty exceeds 0.078 u.** That is a different kind of number from anything
else in this file: the anchor's long-run figure is 0.241 u and its best previously recorded
day was 0.020 u as a median, with individual ladders still missing by 0.8 u on the same day.

**Pre-market width predicts which group a ladder is in, almost perfectly:**

| threshold | brackets caught | false alarms | accuracy |
|---|---|---|---|
| width < 0.25 ATR | 10/20 | 0/32 | 80.8% |
| width < 0.30 ATR | 14/20 | 0/32 | 88.5% |
| **width < 0.35 ATR** | **19/20** | **0/32** | **98.1%** |
| width < 0.40 ATR | 19/20 | 6/32 | 86.5% |
| width < 0.50 ATR | 20/20 | 15/32 | 71.2% |

Bracketing ladders run 0.15 - 0.47 ATR wide and non-bracketing ones 0.35 - 2.78, so the one
error at 0.35 is TSLA on 11 Dec, which brackets at 0.47.

**This is the mechanism under the width hypothesis**, which this file has now recorded over
four sessions (11, 14, 15, 16 Dec) as a shape with no explanation and a free parameter. There
is an explanation: on a quiet pre-market GOAT places its two break triggers a little outside
the range the session has already traded, so the midpoint of that range *is* the ladder's
centre by construction. On a wide pre-market it places them somewhere else and the midpoint
means nothing. The 15 Dec entry worried that a smooth relationship would invite fitting a
coefficient; it is not smooth and not a relationship - it is a condition that either holds or
does not.

**It also dissolves the trigger-gap puzzle, which has been open since 2 Dec.** That entry says
the real gap *"varies 1.20 to 4.79 and nothing observable predicts where a given day lands"*,
and 6 Dec answered *"there is no trigger gap, it is the distance between two volume clusters"*.
On a bracketing day it is narrower than that: **the gap is the pre-market range plus a small
margin.** Today, pre-market range plus 0.56 (SPY), 1.08 (TSLA), 0.34 (NVDA), 0.75 (QQQ). Across
the twenty, that margin runs 0.27 to 1.28 in price and sits near 0.73 - and it barely scales
with the share price, being much the same on NFLX-sized numbers as on SPY's, which is itself
unexplained. So the quantity to predict was never `gap x ATR`; it is the pre-market range.

**Four reasons nothing was changed in the generator on the strength of it:**

- **It is in sample, and badly so.** The width hypothesis was formed on 11 Dec, watched on 14,
  15 and 16, and is now tested on a corpus containing all four of those dates. The 0.35
  threshold is chosen on the same 52 ladders it is scored against.
- **The threshold sits on the edge of the other distribution, not in a gap.** The narrowest
  non-bracketing ladder is 0.35 ATR and at 0.40 there are already six false alarms. This is
  *not* the "the gap does the work, not the number" case the cascade and `STRANDED_UNDONE`
  were argued from - move it by 0.05 and it degrades at once.
- **Bracketing is concentrated in the last five sessions** - 12 of 16 on 14, 15, 16 and 18 Dec
  against 8 of 36 before - so date and width are confounded. *The within-date evidence is the
  answer to that and it is good*: on 2, 8, 10, 14, 15 and 16 Dec the four ladders split exactly
  by width, the narrow two bracketing and the wide two not, which no date effect can produce.
  11 Dec is the one date where the ordering fails.
- **n is 52, four tickers, thirteen December sessions, one regime.**

**What it does earn, and this part is actionable without a parameter:** the generator already
computes the pre-market range, so it can *report* the width in ATR beside each ladder and the
dashboard can say so. That is a confidence label on a number already being drawn, not a change
to the number - the computed ladder stays gray, stays a fallback, and stays exactly where it
is. Proposed, not done; the owner decides whether the indicator says it.

The proper test is still the one 11 Dec named and this does not replace it: run it forward, on
dates not yet seen, and see whether width under 0.35 ATR keeps predicting a bracketing ladder.

### The thirteenth date, and the corpus median settles

Today's four read `u` identical on both sides to the cent - SPY 1.75, TSLA 2.69, NVDA 1.16,
QQQ 2.29 - so `T2 = T1 + 1u` holds on all four, the fourth session running.

| | n | median | range |
|---|---|---|---|
| every core A+ ladder, 1-18 Dec | **104** | **0.1578** | 0.1205 - 0.1992 |

| date | median | | ticker | median |
|---|---|---|---|---|
| Tue 1 Dec | 0.1716 | | SPY | 0.1536 |
| Wed 2 Dec | 0.1704 | | QQQ | 0.1549 |
| Thu 3 Dec | 0.1575 | | TSLA | 0.1576 |
| Fri 4 Dec | 0.1493 | | NVDA | 0.1592 |
| Mon 7 Dec | 0.1503 | | | |
| Tue 8 Dec | 0.1520 | | | |
| Wed 9 Dec | 0.1656 | | | |
| Thu 10 Dec | 0.1784 | | | |
| Fri 11 Dec | 0.1698 | | | |
| Mon 14 Dec | 0.1604 | | | |
| Tue 15 Dec | 0.1348 | | | |
| Wed 16 Dec | 0.1348 | | | |
| **Fri 18 Dec** | **0.1276** | | | |

There is **no 17 Dec row**: no session ran that day and no A+ message reached this project, so
Wednesday's four stood on the chart through Thursday. Nothing was dropped - the scheduled job
republishes but cannot receive the message.

Today is the lowest of the thirteen, **19% under the generator's 0.1569**, with NVDA 0.1206,
QQQ 0.1270, SPY 0.1282 and TSLA 0.1462. Three sessions running now read well under the
constant where four ran over it a week ago, so the streak test has fired in both directions
inside eight sessions.

**The corpus median is the number to watch and it has stopped moving:** 0.1591 at n=56,
0.1646 at 80, 0.1602 at 88, 0.1591 at 96, **0.1578 at 104** - now within **0.6%** of the
generator's constant. Daily medians span **40%** across thirteen sessions against **3.7%**
across the four tickers, which is the day-versus-ticker finding for the seventh time and the
widest the daily spread has been.

**A note on direction, because it is the opposite of 10 Dec's case.** That day the ratio read
high and the reason offered was a denominator that did not yet contain a volatility expansion.
This week the expansion is *in* the denominator - NVDA went 119 to 137 and AMD 415 to 507 in
three sessions - while GOAT's `u` did not grow with it, so the ratio reads low. Both are the
same fact seen from either side: `u` tracks something slower than ATR does.

### The eighth collision, and the cent-difference recurs

The scheduled task published at 09:22:15 ET, three minutes before this session, and the
publish was refused with its version handed back. **Its A+ block was Wednesday's**, two
sessions stale rather than one, because it had no 17 Dec message either. The merge kept
today's block per the race rule.

Its five computed ladders are today's and again **not identical to this session's: 32 of 40
match, eight differ by exactly 0.01**, where six did on 16 Dec. AMD's three lower rungs,
GOOGL's up T2, and MSFT's three upper rungs and lowest one. **All ten triggers agree on all
five ladders**, which is the test that says it is ATR's last decimals rather than the anchor
or the constant - a rung whose unrounded value sits near the half-cent flips when the sixth
decimal of ATR moves between two fetches minutes apart. Carried verbatim, as on 9, 14, 15 and
16 Dec, with this session's own five archived beside them.

**One thing worth noticing in its note:** it reported the pre-market widths itself and picked
AMD out as the loosest of the five, from the same numbers this session used. Two unattended
runs with no sight of each other reaching the same reading is the same kind of evidence as the
forty-price match was on 14 Dec.

### Four pasted ladders are now behind price, after a hard three-session rally

| | pasted range | price 09:19 | clear of it | its own u |
|---|---|---|---|---|
| **PLTR** | 172.34 - 187.02 | 195.54 | **+8.52 = +6.17 u** | 1.38 |
| **MU** | 607.43 - 760.01 | 805.25 | **+45.24 = +4.18 u** | 10.82 |
| **AAPL** | 333.24 - 346.12 | 329.95 | **-3.29 = -3.10 u** | 1.06 |
| **AMZN** | 245.31 - 257.84 | 259.52 | **+1.68 = +1.23 u** | 1.37 |
| META | 663.09 - 711.00 | 708.32 | inside, 0.66 u under the top | 4.08 |

**PLTR's 6.17 u is the worst any carried read has been**, past AAPL's 5.26 u on 16 Dec and
META's 4.9 u on 14 Dec, and four of the five pasted ladders are now outside price rather than
one. The cause is the market, not the entries: PLTR went 178 to 196, MU 790 to 805, META 666
to 708 and AMD 445 to 502 across Wednesday, Thursday and this morning.

All five stay and all five are said, per the hard rule. The second-order cost recorded on
14 Dec applies to all four: a pasted ladder suppresses the computed fallback, so each draws its
rungs where price is not and gets no gray ladder where price is. The fix is a fresh read off
the chart, which is the owner's to take - a computed ladder would be the worse answer for any
ticker where price has not actually run away, and nothing can tell those apart without looking.

### Mon 21 Dec: the container was reclaimed, and the artifact was the only copy

The failure this file has warned about twice happened a second time. Over the weekend the
container was reclaimed; `/home/user` came back empty, with no checkout at all. Commit
`eaa5ac17` - Friday's whole entry - had never been pushed, because GitHub refuses pushes from
this session (403, gate `push_denied`, scope `identity`). So it is gone, and what survived is
exactly what the "This container is ephemeral" rule says survives.

**The recovery worked, and it worked by the stated mechanism.** `pine/scalp-levels.pine` was
extracted back out of the published artifact by stripping the `<span class="c">` wrappers and
unescaping the HTML entities - the inverse of `tools/build_page.py`'s `embed()`. The proof it
is byte-exact is better than a size match: diffed against the repo's own 16 Dec copy, the
recovered file differs **on line 41 and nowhere else**, line 41 being `levelsText`, and
`mean-reversion.pine` and `README-mean-reversion.md` came back identical to the repo.

**What the artifact does NOT carry is the rest of the repository**, and that is the gap this
cost. Friday's commit touched five files; the page embeds three, and only one of them had
changed. Lost and rebuilt by hand this morning:

| | how it came back |
|---|---|
| `pine/scalp-levels.pine` | extracted from the artifact, byte-exact |
| `RULES.md`, four 18 Dec sections | retyped from the session transcript; the result is **113418 bytes, the size Friday recorded**, so the restoration is byte-identical |
| `docs/levels_dec18_pre_aplus_archive.txt` | **not recovered.** The 16 Dec A+ block it held was recoverable from commit `35d36856`'s Pine, which is what the corpus measurement used, so nothing downstream is missing - but the file itself is gone |
| `tools/measure_bracket.py` | rewritten from its description in RULES.md |

**The operational lesson is narrow and worth acting on: three files are durable and the
repository is not.** "Republish after every levels edit" protected the levels perfectly and
protected nothing else. Either the page should carry `RULES.md` as a fourth card, or the push
has to work. Both are the owner's call; flagged, not done.

**A method trap, found by the lint and worth not repeating.** Rewriting `levelsText` means
unescaping the Pine string literal, and the obvious way to do it -
`s.encode().decode('unicode_escape')` - **silently mangles every emoji**, because
`unicode_escape` treats non-escape bytes as latin-1. The A+ block is full of ❌ 🔻 🔼 🔄, so
the whole box came back as mojibake and the parser then read the real setup lines as *prose*,
flagging four phantom-setup warnings per ticker. The lint caught it immediately, which is what
it is for. Unescape by hand - walk the string and map `\n \t \\ \" \'` - and round-trip the
result back through the escaper before writing.

### The width rule failed its first out-of-sample test. The bracketing condition did not.

Friday's entry ended by naming the proper test: *"run it forward, on dates not yet seen, and
see whether width under 0.35 ATR keeps predicting a bracketing ladder."* Today is that date,
and it is the cleanest possible answer, because the two halves of Friday's finding came apart.

**The condition held, and held hard:**

| | pm range | the two triggers | outside by | \|centre - pm mid\| |
|---|---|---|---|---|
| **QQQ** | 677.39 - 681.88 | 677.02 / 682.27 | +0.37 / +0.39 | **0.004 u** |
| **TSLA** | 397.55 - 404.12 | 396.98 / 404.54 | +0.57 / +0.42 | **0.028 u** |
| SPY | 727.39 - 731.75 | 729.51 / 732.04 | **-2.12** / +0.29 | 0.662 u |
| NVDA | 142.50 - 146.25 | 142.24 / 144.30 | +0.26 / **-1.95** | 0.944 u |

Two ladders bracket and are centred on the pre-market midpoint to within three hundredths of a
u; two do not and are out by two thirds and a whole u. Friday's 52-ladder split was 0.017 u
against 0.522 u, and today reproduces it on four ladders it was not fitted to.

**The predictor failed.** Width was supposed to say *which* group a ladder falls in - 19 of 20
with no false alarms, in sample. Today:

| | pm width | predicted | actual | |
|---|---|---|---|---|
| QQQ | 0.25 ATR | brackets | brackets | correct |
| SPY | 0.32 | brackets | **does not** | **false alarm** |
| TSLA | 0.36 | does not | **brackets** | **miss** |
| NVDA | 0.40 | does not | does not | correct |

**2 of 4, one error of each kind - a coin flip, against 19/20 and zero false alarms in
sample.** Friday's entry named the reason this was likely before it happened: *"the threshold
sits on the edge of the other distribution, not in a gap... move it by 0.05 and it degrades at
once."* Today's four all sit inside 0.25-0.40 ATR, which is precisely the stretch where the
two distributions overlap, so the test landed on the hardest possible day for the threshold
and no threshold in that range would have done better - 0.30 scores 1/4, 0.40 scores 3/4 only
by accepting every ladder.

**So the finding splits in two, and the halves have different standing.** The *condition* -
triggers outside the pre-market range means the midpoint is the centre - is now corroborated
out of sample and is the real mechanism. The *width threshold* is an in-sample artifact and
should not be used to decide anything. That is the shape the 6 Dec anchor sweep had, and the
0.1703 u/ATR tally, and this file's own warning that a holdout is necessary and not
sufficient.

**It also closes the proposal Friday left open.** The suggestion was that the generator report
pre-market width beside each ladder as a confidence label. **Withdraw it.** A label whose
predictive content is a coin flip on the one day it was tested is worse than no label, because
it would read as a measurement. What *is* worth reporting - and cannot be, for a computed
ladder - is whether the triggers bracket the range, and that needs the real ladder you do not
have. The honest position is that a computed ladder comes with no confidence label at all.

### The fourteenth date, and the corpus median crossed the constant

Today's four read `u` identical on both sides to the cent - SPY 1.82, TSLA 2.71, NVDA 1.17,
QQQ 2.33 - so `T2 = T1 + 1u` holds on all four, the **fifth** session running.

| | n | median | range |
|---|---|---|---|
| every core A+ ladder, 1-21 Dec | **112** | **0.1559** | 0.1205 - 0.1992 |

| date | median | | ticker | median |
|---|---|---|---|---|
| Tue 1 Dec | 0.1716 | | SPY | 0.1521 |
| Wed 2 Dec | 0.1704 | | QQQ | 0.1542 |
| Thu 3 Dec | 0.1575 | | TSLA | 0.1560 |
| Fri 4 Dec | 0.1493 | | NVDA | 0.1591 |
| Mon 7 Dec | 0.1503 | | | |
| Tue 8 Dec | 0.1520 | | | |
| Wed 9 Dec | 0.1656 | | | |
| Thu 10 Dec | 0.1784 | | | |
| Fri 11 Dec | 0.1698 | | | |
| Mon 14 Dec | 0.1604 | | | |
| Tue 15 Dec | 0.1348 | | | |
| Wed 16 Dec | 0.1349 | | | |
| Fri 18 Dec | 0.1276 | | | |
| **Mon 21 Dec** | **0.1321** | | | |

Per ticker today NVDA 0.1238, QQQ 0.1311, SPY 0.1333, TSLA 0.1467 - second lowest of the
fourteen after Friday, and no one ladder carries it.

**The corpus median has crossed the generator's constant for the first time.** Tracked as the
sample grew: 0.1591 at n=56, 0.1646 at 80, 0.1602 at 88, 0.1591 at 96, 0.1578 at 104,
**0.1559 at 112** - now 0.6% *under* 0.1569 where it has always been over. It has been within
1.5% of the constant at every one of those six measurements while wandering 5.6% in total, so
the crossing means nothing beyond that the constant is sitting in the middle of the
distribution, which is the most that can be asked of it.

**The streak test is now four-and-four and that is the whole argument.** 9, 10, 11 and 14 Dec
all read above 0.1569; 15, 16, 18 and 21 Dec all read below it. The 6 Dec section set "three
dates running" as the trigger to move the number, the 14 Dec entry put the change to the owner
as a decision on the strength of the first four, and the second four point the other way by
about as much. A rule that followed the trailing streak would have raised the constant a week
ago and want to lower it today, and 0.1569 would have been right throughout.

Daily medians span **40%** across fourteen sessions; ticker medians span **4.6%** across the
four names. `u/ATR` is a property of the day - the eighth time this file has measured it.

**The measurement reproduces every date this file already records**, 1 through 18 Dec, to the
digit, including the 16 Dec reading of 0.1349 against a recorded 0.1348 (the same Yahoo
last-decimal revision that entry describes). Every date contributes n=8, checked before the
number was read.

### The ninth collision, and a centre resting on one print

The scheduled task published at 09:22:52 ET, a minute before this session, and the publish was
refused with its version handed back. Same shape as the eight before it: **its A+ block was
Friday's**, because it fires at 09:20 and the message publishes at 09:15. The merge kept
today's block per the race rule in its own prompt.

Its five computed ladders are today's. **32 of 40 prices match this session's to the cent;
eight differ** - six on AMD by 0.01 to 0.02 and two on MSFT by 0.01. **All ten triggers agree
on all five ladders**, which is the test that says the anchor and the constant agree between
the two runs and what differs is ATR in its last decimals. AMD carries the largest `u` of the
five at 5.75, so a hundredth of a percent on its ATR moves its 5.69 u rung two cents, and
AMD's are the only differences bigger than a cent. Fourth collision running with this
signature. Carried verbatim, this session's own five archived beside them.

**Its note earned its keep, and checking it earned more.** It picked GOOGL out as the loosest
of the five from the pre-market widths - AVGO 0.25, NFLX 0.29, AMD 0.37, MSFT 0.58, GOOGL 1.09
ATR - and said GOOGL's and MSFT's ranges were each widened by one stray low print. Checked
against the bars rather than carried on trust:

| | lowest pm low | next lowest | gap | centre moves if dropped |
|---|---|---|---|---|
| **GOOGL** | 283.20 at 08:05 | 291.10 | **7.90** | **3.96 = 2.5 u** |
| MSFT | 452.15 at 09:00 | 453.28 | 1.13 | 0.57 = 0.23 u |
| AMD | 504.90 at 08:45 | 505.01 | 0.11 | - |

**GOOGL's claim is right and larger than stated; MSFT's is overstated.** One print 7.90 below
anything else in the session takes GOOGL's range from 0.30 ATR to 1.09 and moves its ladder
centre two and a half u. MSFT's low is Friday's close to the cent, which does look like a feed
artifact rather than a trade, but 453.28 sits just above it so dropping it barely moves
anything. AMD has no outlier at all.

**So the range midpoint rests on exactly two ticks**, which is the weakness `pm_mid`'s own
docstring names and which the 11 Dec META case established at production scale. The 10 Dec
entry already considered the fix - *"a trimmed or quartile-based centre might be steadier, but
that reintroduces a parameter"* - and declined it. Nothing changed today either. What is new
is a number for the exposure: on a morning with one bad print, 2.5 u.

### Four pasted ladders behind price, and PLTR at 13.75 u is a new worst

| | pasted range | price 09:22 | clear of it | its own u |
|---|---|---|---|---|
| **PLTR** | 172.34 - 187.02 | 206.00 | **+18.98 = +13.75 u** | 1.38 |
| **AMZN** | 245.31 - 257.84 | 269.56 | **+11.72 = +8.55 u** | 1.37 |
| **MU** | 607.43 - 760.01 | 807.62 | **+47.61 = +4.40 u** | 10.82 |
| **META** | 663.09 - 711.00 | 725.71 | **+14.71 = +3.61 u** | 4.08 |
| AAPL | 333.24 - 346.12 | 338.73 | **inside** | 1.06 |

**PLTR's 13.75 u is more than double the previous worst**, its own 6.17 u on Friday, and the
rally that did it is the same one: PLTR has gone 172 to 206 since the 11 Dec read, AMZN 245 to
270. Both +AMD and +GOOGL sit entirely under price too.

**AAPL is the one that came back**, from 3.10 u below its set on Friday to inside it this
morning, and it is the counter-example worth keeping: a ladder that looks abandoned on one
session can be the right ladder on the next, which is exactly why a stale set is named and not
removed and why no rule can tell the two apart without looking.

All five stay, all five are said. The fix for the four is a fresh read off the chart.

### Mon 21 Dec: the indicator's own computed ladder was not the generator's ladder

Asked to check the levels, this session re-derived every one. **Everything in the box was right:**
`gen_pm.py` re-run against Yahoo rebuilt the five `~` ladders (AVGO, GOOGL and NFLX to the cent,
AMD and MSFT within 0.02 on 8 of 40 prices, the ATR-decimal shape the ninth-collision entry
describes); every rung of each sits on `centre ± k·u` to within rounding; and every figure the
notes quote reproduces from the bars - u/ATR, how far across the gap price sat at 09:22, the
pre-market widths, the bracket offsets, how far each pasted set sits clear of price. ATR from 3
months of bars against 2 years differs by 0.4% at worst (NFLX), so the generator's short history
costs nothing.

**What was wrong is `autoLadder`, the gray ladder the Pine draws for a ticker with nothing
pasted.** No ticker on today's box uses it, which is how it went unseen. Three faults:

- **Its multipliers were the 23 Oct calibration**, never updated when the generators froze the
  medians on 7 Dec: gap 2.3 against 2.33, one T1 of 1.2 for both sides against 1.14 up / 1.51
  down, T3 4.2 / 5.8 against 3.95 / 5.69. On the same anchor that alone put rungs 0.33 u off,
  the bear T1 and T2 too close to their trigger. `check_constants()` compared `autoUnit` and
  nothing else, so the other five could drift with no guard - the 11 Dec lesson again: a
  constant is under control only once every reader of it is checked.
- **Its anchor was the last print before the bell**, which the generators dropped on 10 Dec for
  the pre-market range midpoint. On today's data the two anchors sat 1.00 to 3.69 u apart on four
  of the five computed names (NFLX 0.13), and with the old multipliers the gray ladder would have
  missed the published one by 1.09 / 1.47 / 4.02 / 1.71 / 0.22 u (AMD, AVGO, GOOGL, MSFT, NFLX).
- **That anchor was never cleared at the day change.** `var float preMkt` and `sessOpen` carried
  over, so through pre-market - the hours the ladder matters most - it was the PREVIOUS session's
  09:29 print with TODAY's ATR: 1.6 to 5.9 u under today's midpoint on these five, GOOGL worst.
  The previous-close fallback the comment promised could only ever run on a chart's first day.

**Fixed:** the five defaults now carry the generator's constants, with a separate `autoT1Dn`;
the anchor is the midpoint of today's pre-market range over 5m extended bars opening before
09:15 ET, the same cut `pm_mid` makes, reset every day and falling back to today's open and then
the previous close; and `check_constants()` in both generators now checks all six numbers.

`autoT1Dn` is declared **after every other input** rather than beside `autoT1`: TradingView keeps
a chart's saved settings in declaration order, so an input inserted mid-list hands each later
input the value saved for the one before it. It still renders under Computed levels.

**The dashboard measured distance in the wrong u for a published ladder.** "Next level up /
down" divided by `0.1569 × ATR`, and today's A+ ladders run at 0.124 to 0.147 × ATR, so those
readings were 7-21% short. They now use the drawn ladder's own T2 - T1 (the Breakout set's for
A+), and the u row says which; ATR-u remains the fallback where nothing is drawn.

The levels box was not touched.

### Mon 21 Dec, mid-morning: GOOGL and AAPL read off the chart

Two 5m screenshots of the GOAT indicator, about 10:20 ET. The owner asked for both to be
entered: GOOGL in place of its computed ladder, AAPL in place of its 14 Dec read. Both old
lines are in `docs/levels_dec21_intraday_archive.txt`; the `+GOOGL` partial from 4 Dec stays.

| | GOOGL | AAPL |
|---|---|---|
| up side | 294.40 / 295.43 / 296.71 / 308.44 | 339.23 / 341.55 / 342.57 / 344.57 |
| down side | 292.55 / 291.00 / 289.73 / 283.34 | 336.40 / 335.50 / 334.48 / 330.70 |
| u, up / down | 1.28 / 1.27 (0.8% split) | 1.02 / 1.02 |
| u / ATR14 (Fri 18 Dec close) | 0.1268 | 0.1373 |
| trigger gap | 1.45 u | 2.77 u |
| T1 / T2 / T3, up | 0.81 / 1.81 / 11.01 u | 2.27 / 3.27 / 5.24 u |
| T1 / T2 / T3, down | 1.22 / 2.21 / 7.22 u | 0.88 / 1.88 / 5.59 u |
| pre-market range to 09:15 | 283.20 - 294.15, 1.09 ATR | 335.91 - 338.80, 0.39 ATR |
| centre - pre-market mid | **+3.77 u** | +0.45 u |
| centre - 09:15 price | +0.52 u | -0.72 u |
| centre - 09:30 open | -0.77 u | +1.57 u |
| centre - Friday's close | +8.62 u | +0.05 u |

**GOOGL's 3.77 u is the worst anchor miss on record**, past META's 2.64 u on 11 Dec, and it is
the single print the 09:22 note had already named: drop the 283.20 bar at 08:05 (the next
lowest is 291.10) and the miss is 0.67 u. A trimmed centre would have fixed this one. It also
puts back a free parameter, which is the trade the 10 Dec entry declined, and one chart is not
the sample to reopen it on. This is the first measured cost of that decision, and it is large:
the computed triggers sat 3.9-5.7 points under the real ones, with price above all but the top
rung by 10:17.

**The straddle condition held again; the width threshold did not.** Neither ladder's triggers
straddle its pre-market range, and both are off-centre (3.77 u and 0.45 u), so the condition
the 09:22 note found - straddling ladders centred to hundredths of a u, the rest out by more -
now reads six of six on today's real ladders. The 0.35-ATR width threshold called both right
as well (1.09 and 0.39 are both over it), which takes it to four of six today. AAPL's 0.45 u is
smaller than either of this morning's non-straddling A+ ladders (SPY 0.662, NVDA 0.944).

AAPL's centre landing on Friday's close to 0.05 u is one ladder and is not a finding. Its far
first target on the up side, 2.27 u, has precedent (QQQ 5.71 u this morning, SPY 8.96 u on
23 Oct) and both sets ascend in order with u exact, so both were entered as read.

Today now carries twelve readings of u/ATR (six ladders, two sides each), median **0.1322**
against 0.1321 on the A+ eight alone; all six ladders read under the generator's 0.1569. The
corpus figures in `tools/measure_u_atr.py` stop at 11 Dec and were not re-run.

**MSFT followed at about 10:50 ET** ("also update msft"), in place of its computed ladder, which
is archived in the same file.

| | MSFT |
|---|---|
| up side | 461.48 / 466.32 / 468.59 / 475.55 |
| down side | 458.05 / 453.28 / 451.01 / 446.13 |
| u, up / down | 2.27 / 2.27 |
| u / ATR14 (Fri 18 Dec close) | 0.1465 |
| trigger gap | 1.51 u |
| T1 / T2 / T3, up | 2.13 / 3.13 / 6.20 u |
| T1 / T2 / T3, down | 2.10 / 3.10 / 5.25 u |
| pre-market range to 09:15 | 452.15 - 461.10, 0.58 ATR |
| centre - pre-market mid | +1.38 u (+1.13 u without the 452.15 print) |
| centre - 09:15 price / 09:30 open / Friday's close | -0.49 / -1.08 / +3.35 u |

Its triggers do not straddle the pre-market range either and it is off-centre, so the straddle
condition reads **seven of seven** today; the width threshold called it right too (0.58 ATR),
five of seven. The 452.15 low is Friday's close to the cent, the shape the 09:22 note described,
and dropping it moves the centre only 0.25 u, as that note predicted. With MSFT today carries
fourteen u/ATR readings over seven ladders, median **0.1333**, every one under 0.1569.

### Mon 21 Dec: the hand-pasted ladders against the Swing Levels indicator's levels

Asked: "use the swing indicator to calibrate our levels for today ... check which ones make more
sense, these hand pasted or from our swing levels indicator". `tools/compare_swing.py` ports the
parts of the Swing script (as pasted 21 Dec, now in `../swing-levels/pine/`) that are fixed before
the bell: the swing map (decision and two targets either way, daily swing of 1.5 daily ATR, as of
the day before), the previous day's value area (VAH / POC / VAL, 70%, extended hours) and the two
5m Fibonacci ladders (regular-session swings of 3 and 5 ATR, three levels either side of the open).
The VWAP, today's developing profile, the anchored VWAPs and the trendlines move during the
session and are not in it.

**The test is turning points, not touches.** A touch count rewards a set for being dense: a
first bar that sweeps three rungs credits all three. So each session's 5m regular-hours turning
points are found (an extreme price then leaves by R = 0.15 daily ATR, about one u), a set hits one
with a level within TOL = 0.05 daily ATR, and the hits are set against chance: the share of the
day's range the set covers at that tolerance, times the turning points. **Lift 1 is a random
price.** Checked the test can see an edge: the session's own high and low, known afterwards,
score **1.85**.

67 ticker-days of the A+ core four, 20 Nov - 18 Dec, 657 turning points:

| set | hits | chance | lift |
|---|---|---|---|
| A+ ladders (hand-pasted) | 391 | 405.6 | **0.96** |
| Swing, all three parts | 297 | 321.1 | **0.93** |
| Swing map | 101 | 114.9 | 0.88 |
| previous day's value area | 104 | 120.0 | 0.87 |
| 5m Fibonacci | 185 | 203.1 | 0.91 |
| A+ levels a Swing level agrees with | 236 | 233.5 | 1.01 |
| control: prior day H / L / C, pre-market H / L | 169 | 181.9 | 0.93 |
| oracle: the session's own high and low | 161 | 87.1 | 1.85 |

Bootstrap over ticker-days, 95%: A+ [0.90, 1.03], Swing [0.87, 0.99], the difference
[-0.04, +0.12]. The same at TOL 0.02 / 0.05 and R 0.10 / 0.25: every set between 0.80 and 1.14,
every interval across 1, and no setting where one set leads the other outside noise.

**Neither set marks where price turns better than a random price drawn as densely, and they
cannot be told apart.** Agreement between them buys nothing either (1.01), so a level both draw
is not a stronger level. The A+ ladders look better on any chart for a reason that is not skill:
fifteen levels inside about one ATR cover ~60% of a day's range at this tolerance, so something
is always near a turn. The control lands at chance too, so this is not a defect of either
source - at this scale intraday turns simply are not level-driven in a way this sample can see.

Today, to 10:45 ET on seven tickers (the A+ four and the three GOAT reads), 22 turning points: hand
9 hits against 13.5 by chance, Swing 9 against 8.0. Twenty-two points is not a sample and is
recorded only so the morning is not quoted later as evidence either way.

What follows: **nothing in the levels box was changed on the strength of the Swing indicator**,
and there is no case for calibrating one set to the other. The two do different jobs - the A+ and
GOAT ladders are the published intraday plan of triggers and targets, and the Swing plan is the
weekly framework - and this test scores neither as a plan. Whether a ladder's first target is
reached after its trigger fires is the test that would, and it has not been run. The previous
day's value area reads 1m bars where Yahoo still has them (7 days) and 5m before that, so a re-run
moves the numbers a little.

### Mon 21 Dec: once a setup triggers, does price reach its first target? The break pair does.

The test the entry above said had not been run. `tools/target_test.py` takes every A+ block in the
archives (67 ticker-days on 17 dates, SPY / QQQ / NVDA / TSLA, 20 Nov to 18 Dec, the 27 Nov half
session included; today is still open and is left out) and replays each of its four setups on
5m regular-session bars with the indicator's own firing rules: Breakout on a close above the
trigger after a close at or under it, Breakdown the mirror, Rejection when the high reaches the
trigger and the whole body stays under it, Bounce the mirror, each once a session, targets counted
from the next bar.

The indicator's own ★ only asks whether T1 was reached by the close, and a trade with no stop says
yes to that more than it deserves. So the scored test is symmetric: **from the firing bar's close,
did price reach T1 before it moved the same distance the other way?** A random walk wins that half
the time. The control is the same ladder shifted up and down in half-u steps out to 4 u, sixteen
copies a day, so that drift and intraday mean reversion are not credited to where the ladder sits.
A bar that touched both counts half; a trade that reached neither by the close is left out.

| setup | fired | T1 by close | T2 | T3 | T1 first | shifted copies |
|---|---|---|---|---|---|---|
| Breakout | 42 | 67% | 36% | 10% | 19.0 / 33 = 58% | 50% |
| Breakdown | 43 | 70% | 42% | 12% | 23.5 / 33 = 71% | 49% |
| Rejection | 23 | 35% | 22% | 17% | 5.0 / 12 = 42% | 51% |
| Bounce | 39 | 56% | 36% | 10% | 14.0 / 29 = 48% | 56% |
| **break pair** | 85 | 68% | 39% | 11% | **42.5 / 66 = 64%** | **50%** |
| all four | 147 | 60% | 35% | 12% | 61.5 / 107 = 57% | 52% |

Bootstrap over **dates**, not ticker-days - the four tickers on one day move together, and a
ticker-day bootstrap counts one market move four times. Break pair 64%, 95% [53%, 77%]; **real
minus shifted +15 points, [+4, +27]**. All four +6, [-4, +17].

**The Breakout and Breakdown setups carry real information about the next move; the Rejection
and Bounce setups carry none.** The break pair reaches T1 first 64% of the time against 50% for
the same ladder anywhere else, and that holds the ways it could have failed: counting a bar that
touched both as a loss (61% against 48%), either half of the sample (58% before 7 Dec, 69% from
it), the near copies against the far ones (52% at 0.5-1.5 u, 47% at 2-4 u, so it is not one
distant shift dragging the control down), and every ticker (NVDA 11.5 / 15, QQQ 10.5 / 19, SPY
11.0 / 18, TSLA 9.5 / 14). It is the pair GOAT draws and the indicator shows by default
(`showRB` off), and it was the grouping chosen before the run, not after it. The other two sit at
or under chance on small samples, which is consistent with the default and says nothing stronger.

This is the first test in this file that the ladders pass, and it squares with the turning-point
test above rather than contradicting it. That one asked whether price **turns at** a level and
found it does not, any more than at a random price. This asks whether price **keeps going** once
it has closed through a trigger, and it does. Triggers that work as break levels rather than as
walls are what a breakout ladder is for.

What it does not say. T1 is a small move - about 1.1 to 1.5 u, a fifth of a day's ATR - so this
is a statement about the first leg and nothing beyond it. T2 comes in 39% of the time and T3 11%,
both by the close, with no stop, so neither is a trading result. Seven of the 85 fires closed past
T1 on the firing bar itself, which is a target nobody could have traded for. And 66 decided trades
is enough to tell 64% from 50% and not enough to tell 64% from 58%.

Three splits, each of them post hoc and on a third of the sample or less, recorded so that they
are not later quoted as findings: fired before 10:00 62% (39), after it 69% (27); a setup in the
direction of the message's bias for its half of the day 77% (35), against it 53% (18), bias
neutral 46% (13). The bias split is the one worth re-testing as blocks accumulate. It is not a
reason to skip a setup yet.

Nothing in the levels box was changed by this.

### Tue 22 Dec: the A+ ladders were drawn before the overnight gap

Entered exactly as published; Monday's block and the three computed ladders archived in
`docs/levels_dec22_pre_aplus_archive.txt`, and AMD, AVGO and NFLX regenerated at 09:23 ET.
SPY's sixteen prices are Monday's to the cent, with new bias text and a counter-trend tag on the
down side. u is exact on both sides of all four ladders, and u/ATR14 reads NVDA 0.1275, QQQ
0.1361, SPY 0.1388, TSLA 0.1488, the fifth session running under the constant.

| | prev close | 09:23 ET | centre | centre - pm mid | centre - prev close | straddles pm range |
|---|---|---|---|---|---|---|
| SPY | 731.48 | 728.54 | 730.78 | +0.91 u | -0.39 u | no |
| QQQ | 677.99 | 670.07 | 677.83 | +3.58 u | -0.07 u | no |
| TSLA | 391.54 | 389.98 | 400.76 | +4.92 u | +3.40 u | no |
| NVDA | 141.44 | 134.70 | 142.73 | +6.68 u | +1.10 u | no |

The bracketing condition holds again, four of four: no ladder straddles the pre-market range and
every one is off its midpoint. SPY's and QQQ's centres sit on Monday's close, which says the
message was built before most of the move. By 09:23 price was under all four down triggers,
QQQ past its first target, TSLA and NVDA past their first two. A down trigger fires on the first
regular-session close under it, so on these the first leg was gone before the bell: the
`past` case the 21 Dec target test counts apart. Nothing was raised with the owner; the levels
are theirs as given.

### Tue 22 Dec, 11:47 ET: four reads price had left, replaced by computed ladders

The owner: *"we don't have levels for MU and many stocks it seems"*. The box did carry MU, META,
AMZN and PLTR, as chart reads from 6, 11 and 14 Dec, and each sat entirely below price - PLTR 2.0
ATR over its highest rung, AMZN 1.7, META 0.9, MU 0.2. A pasted line keeps the indicator from
computing a ladder for its ticker, so on those four charts nothing was drawn where price was.
That is the second-order cost the carried notes had been naming for a week.

Asked rather than done, per the hard rule; the owner chose computed ladders for now. The four
reads and their notes are archived word for word in `docs/levels_dec22_intraday_archive.txt`
and today's `~MU`, `~META`, `~AMZN`, `~PLTR` from `tools/gen_pm.py` stand in their place,
drawing gray. The anchor is the pre-market range before 09:15, so generating at 11:47 gives the
same ladder as at 09:23. A fresh read off the GOAT indicator replaces any of them.

Every other ticker on a chart is already covered: with nothing pasted the indicator computes the
same ladder itself (`Pasted, compute the rest` is the default), so a stock missing from the box
is not a stock without levels. Only a stale pasted line produces a blank chart. What is left of
that shape is `+AMD` and `+GOOGL`, partial reads from 4 Dec at the top of their range, which
draw beside a live ladder and suppress nothing.

### Tue 22 Dec: which levels to day-trade - GOAT's; our computed ladder has no edge in any shape

The owner: *"calibrate our levels and define which one to use for day trading"*, in the GOAT
format - an up trigger with three targets and a down trigger with three. `tools/computed_test.py`
rebuilds our computed ladder for every morning in Yahoo's 60-day 5m window from what was known
before 09:15 (pre-market range midpoint, ATR14 at the prior close, the frozen constants) on 14
stocks, and scores its break pair with the same test the A+ ladders passed on 21 Dec: from the
firing close, T1 before an equal move against, against the same ladder shifted in half-u steps.

| ladder | tickers | fired | T1 first | shifted | real minus shifted, date-clustered 95% |
|---|---|---|---|---|---|
| **A+ / GOAT break pair** (21 Dec) | SPY QQQ NVDA TSLA | 85 | **64%** | 50% | **+15 [+4, +27]** |
| computed, pre-market mid | the same four | 271 | 50% | 53% | -3 [-11, +4] |
| computed, pre-market mid | the other ten | 690 | 53% | 51% | +2 [-3, +7] |
| computed, previous close | all 14 | 914 | 52% | 52% | -0 [-4, +4] |
| computed, shape refitted (below) | all 14 | 766 | 52% | 50% | - |

**GOAT's levels carry information about the next move and ours do not, whatever the anchor or
shape.** On the same four tickers over the same weeks GOAT's ladder is 14 points clear of chance
and ours sits on it. So the rule for day trading: **trade GOAT's ladder** - from an A+ message or
read off GOAT Scalps Alpha - and treat a `~` line as a placeholder in the same format that marks
where a ladder of the right size would sit, not as a level with an edge. Where a GOAT read is
available it replaces the computed line, which the box already does by design.

**Calibrated against GOAT's own ladders, ours is close in size and placement and still not the
same levels.** Over 75 A+ ladders: u/ATR reads a median 0.1560 against the constant's 0.1569, so
the unit is right. The centre sits a median 0.33 u from the pre-market range midpoint and 0.32 u
from the last pre-market print, against 1.63 u from the previous close, so the anchor is right
too - 0.06 u in the second half of December. The shape is where it differs: GOAT's medians are a
trigger gap of 1.98 u and T1 1.38 / 1.14, T3 4.90 / 4.84, against our 2.33, 1.14 / 1.51, 3.95 /
5.69. Refitted on the 43 ladders before 10 Dec and tested on the 32 after, the median rung miss
falls from 0.80 u to 0.70 u, and the ladders whose rungs typically sit within 0.5 u of GOAT's from
7 of 32 to 12. That is a real improvement in looking like GOAT and no improvement in trading
like it: 52% against 50%. What is left is each ladder's own placement, which an ATR multiple
cannot reproduce, and that placement is where the 14 points are. The constants are not changed.

**Today was the anchor's worst day, and it was GOAT's ladder that moved, not price.** All four A+
ladders and MU's read off the chart sat well above the pre-market range: centre minus pre-market
mid +0.91 u SPY, +3.58 QQQ, +4.92 TSLA, +6.68 NVDA, +5.03 MU, where the previous four sessions
read 0.00 to 0.94. SPY's sixteen prices were Monday's to the cent, and MU's centre at 809.74
sits 1.06 u over Monday's 800.00 close. On a gap like today's, GOAT's ladder was drawn before the
move and ours where price is. TSLA traded 382.68 to 393.13 under its 396.98 down trigger all day,
so none of its setups could fire, and MU traded around its 772.25 second target.

MU's ladder read off GOAT Scalps Alpha, Tue 22 Dec: `822.67, 833.00, 842.20, 866.00 | 796.80,
781.45, 772.25, 751.25`, u 9.20 on both sides, u/ATR 0.1483, trigger gap 2.81 u. Not entered in the
box: the owner sent it as the reference for today, after the close.

### Tue 22 Dec, evening: GOAT's u and triggers are rules, and the computed ladder now follows them

The owner: *"i need the pine script that auto generates these levels"* and *"pasted levels are
for you to calibrate the logic and check the math if we align with this levels"*. So the pasted
GOAT ladders are the calibration set, and the indicator draws its own ladder on every chart.
`tools/goat_calibrate.py` reruns all of this against 32 GOAT ladders from 10 to 21 Dec: the A+
four plus four chart reads (META 14 Dec; GOOGL, AAPL and MSFT 21 Dec).

**u is 0.15 x the simple 14-day ATR, exactly.** The ATR is the plain average of the last 14 daily
true ranges up to yesterday's close, Pine's `ta.sma(ta.tr(true), 14)`, not Wilder's `ta.atr`. On
every ladder from 10 Dec on, T2 - T1 is 0.15 of it to within 0.5%, which is cents rounding.
Wilder's at 0.1569 was a median 12% off. Before 10 Dec the ratio wanders between 0.79 and 1.19, so
GOAT changed something around then, and those ladders are left out. Of the ATR flavours tried
(simple, Wilder and exponential, lengths 5 to 40), simple 14 is the only one that is exact.

**The triggers sit on the pre-market high and low.** On 49 of 64 triggers the up trigger is 0 to
0.22 u above the pre-market high and the down trigger the same below the low, median 0.16 u, the
range taken over 5m bars opening 04:00 to before 09:15 ET. A 09:00 cut fits the same, a later one
worse, and starting after 04:00 worse. The other 15 sit inside the range, by 0.1 to 7 u, and
neither prior-day levels nor a width cap explains them. The old pre-market midpoint was the right
centre only on the days GOAT's triggers bracketed the range, which is what this now does directly.

**The targets are not a rule found yet.** T2 = T1 + 1 u holds on every ladder. T1 runs 0.8 to 5.7
u past its trigger and T3 2.9 to 13.4 u, and about half of the T1s sit near a prior-day high, low
or close, which is close to what chance gives with that many candidate levels. The medians are
used: T1 1.35 u up and 1.27 u down, T3 5.23 u and 4.99 u. That would fit the note that GOAT reads
volume clusters, but only for the targets: the unit and the triggers are arithmetic.

| computed ladder against GOAT's, 10-21 Dec | u off | triggers off | triggers within 0.10 u | targets off |
|---|---|---|---|---|
| until 22 Dec: Wilder ATR x 0.1569, pre-market midpoint +/- 1.165 u | 12% | 0.39 u | 11 of 64 | 0.90 u |
| **now** | **0.1%** | **0.05 u** | **45 of 64** | 0.64 u |
| now, fitted on 10-15 Dec only, scored on 16-21 Dec | 0.1% | 0.05 u | 23 of 30 | 0.88 u |

TSLA on 21 Dec reads 404.55 | 397.12 against GOAT's 404.54 | 396.98, and SPY on 18 Dec 716.32 |
713.03, to the cent. **This is a match on GOAT's levels, not on GOAT's results.** Through the same
target test, the new computed ladder reaches T1 first 54% of the time against 51% shifted, +2
[-2, +7] over 14 stocks and 59 sessions, where GOAT's A+ break pairs scored 64% against 50%. What
separates them is presumably the targets and the 15 triggers the rule does not place.

**Today's GOAT ladders are not on today's data.** Every A+ u and MU's chart u equal 0.15 x the ATR
through Fri 18 Dec, Monday's input; SPY's sixteen prices are Monday's to the cent, and none of the
five centres sits on today's pre-market (+0.9 to +6.7 u off). So on 22 Dec GOAT published from
Monday's state, and the computed ladder, which reads today's pre-market, cannot match it.

What changed, in the indicator and in both generators together (`check_constants()` now also
checks `autoBuf`):
- `autoUnit` 0.1569 -> 0.15, on `ta.sma(ta.tr(true), 14)` instead of `ta.atr(14)`, in the ladder,
  the dashboard and the watchlist rows;
- triggers at pre-market high + `autoBuf` u and low - `autoBuf` u, `autoBuf` = 0.16, a new input
  declared last; `autoTrigGap` (now 1.98, GOAT's median) is only the no-pre-market fallback, split
  around today's open or the previous close;
- T1 1.14 / 1.51 -> 1.35 / 1.27, T3 3.95 / 5.69 -> 5.23 / 4.99;
- **Levels source defaults to "Computed on every ticker"**: the box is no longer drawn, only parsed,
  and the calibration panel compares it with the settings (pasted value beside setting for u/ATR,
  trigger offsets from the pre-market range, T1 and T3). "Pasted, compute the rest" and "Pasted
  only" are still there. The box itself is unchanged.
- `tools/computed_test.py` pins the old constants, so it still reproduces the 22 Dec afternoon
  result above it.

A chart that already carries the indicator keeps its saved inputs, so the new defaults only arrive
with Settings -> Defaults -> Reset settings, or by adding the indicator again.

### Tue 22 Dec: a narrower dashboard, and the pre-market high / low in place of a level beside it

Two display changes, both from the owner, with no effect on any level or check.

**The dashboard is narrower** (*"can you make the dashboard more narrow at the top?"*). Keys are
short (`ATR 14`, `prev close`, `u`, `next up`, `centre`, `state`, `drawn`, `fired`) and the third
column carries only a number - `7.7%`, `0.150 ATR`, `+0.71 u`, `65%`, `4 ref`. Everything that used
to be spelled out there is in the row's tooltip. With MU's numbers the widest cells went from 86
characters to 27.

**The pre-market high and low take the place of a level within 50 cents of them** (*"when we
have prev m high or low close to the level like within 50 cents they should take priority we
don't need to display both"*, on an NVDA chart showing ▲ 136.67 beside PreM H 136.49 and ▼ 133.17
beside PreM L 133.35). New input `premGap`, $0.50, declared last: any ladder level, A+ setup level
or +extra within that of a drawn PreM line is not drawn, and the dashboard's next up / next down
name the PreM price instead. Alerts, the ladder state and the setups still use the level itself.
With the computed ladder this is most days, because its triggers sit only 0.16 u outside the
pre-market range: 0.19 on NVDA, 0.29 on SPY, 0.43 on TSLA, but 1.47 on MU, where both stay. 0
draws both.

**And the previous day takes priority over the previous month** (the owner: *"if we have prev day
low or high within month low or high it should also take priority we don't need to show both"*).
On the same `premGap`, now labelled "Within $ of each other, draw one line": a PrevM H or L within
$0.50 of a drawn PrevD H or L is not drawn. It is taken out before the fast-chart cascade picks
the nearest level each side, so it holds on 5m as well. The previous week is not part of it: the
owner named the day and the month.

### Wed 23 Dec: the week joins the rule, the A+ message repeats Tuesday's, the computed seven refreshed

**The previous week takes part in the one-line rule** (the owner: *"also apply it to prev week
high or low"*). Among the previous day, week and month highs and lows, two within `premGap`
($0.50) of each other draw as one line, the shorter period's: the day over the week and the
month, the week over the month. Each line is compared only with lines still standing, so a
month line $0.80 from the day's stays even when a week line between them gave way.

**The A+ Scalp Setups message for Wed 23 Dec is Tuesday's again**, word for word: the same
sixteen prices on SPY, TSLA, NVDA and QQQ, the same tags and bias lines, only the date changed.
Entered as published, Tuesday's block archived in `docs/levels_dec23_archive.txt`. It adds
nothing to calibrate against, since Tuesday's ladders were built on Monday's data (u = 0.15 x
ATR through 18 Dec) and do not sit on today's pre-market. At 09:15 ET SPY 728.83 was 0.68 under
its down trigger and TSLA, NVDA and QQQ were already past the second level under theirs.

**The seven computed lines were refreshed** (AMD, AVGO, NFLX, MU, META, AMZN, PLTR) on the
constants merged 22 Dec. The GOAT reads for GOOGL, AAPL and MSFT (21 Dec) were left as read: all
three still bracket price, MSFT between its triggers.

**Yahoo's daily feed can hold yesterday's bar with no close the next morning.** At 09:18 ET its
22 Dec bar was still null, so `atr14` silently stopped at 21 Dec and a ~line disagreed with the
chart, whose daily bar was complete. `gen_pm.py` and `gen_close_yf.py` now rebuild any completed
session missing from the daily feed from its regular-hours 5m bars (a whole session, 70 bars or
more), and say so on stderr.

**One bad print can move a computed trigger a long way.** SPY's 08:30 bar today ran 730.05,
730.78, **718.35**, 729.58: a low 9.76 (5.3 u) under the next lowest pre-market low, in a five
minutes when QQQ moved 0.2%. With it the computed SPY down trigger reads 718.06 instead of about
727.8. GOAT ignored the same shape on GOOGL on 21 Dec (283.20 at 08:05, 6.2 u under the next low,
recorded in that day's box note). Across the 72 calibration triggers every other extreme bar sits
within 1.52 u of the next, so any cut between about 2 u and 5 u changes only these two cases.
Whether TradingView's feed carries a print Yahoo does is not something this sandbox can see. The
owner asked for a guard the same morning; it is the next section.

### Wed 23 Dec: one bad pre-market print is skipped (`spikeCut`, 3 u)

The owner: *"Add the spike guard"*. Where the most extreme pre-market high or low sits more than
`spikeCut` u (3.0, declared last) past the next one from another 5m bar, the next one is used.
That holds for the computed triggers and for the PreM H / L lines, which are then labelled
`PreM H*` / `PreM L*`; the calibration panel marks the range the same way. `gen_pm.py` (`SPIKE`,
checked against the Pine by `check_constants`) and `goat_calibrate.py` make the same cut. The
guard needs a u, so with Levels source on Pasted only and the dashboard and calibration panel
both off it does nothing.

3 u is not fitted. The cut changes nothing between about 2 u and 5 u on the calibration data,
and 3 sits in that gap with room either side. Rerun on the 36 GOAT ladders of 10-22 Dec, it moves
exactly one trigger: GOOGL's 21 Dec down trigger, from a 7.47 u miss to 1.29 u. GOAT's trigger
there sits above the next low, so it skipped the print too. The other 71 triggers are unchanged
(45 of 72 within 0.10 u, as before), and so is the target test: 54% against 51% shifted, +3
[-1, +7]. Today's SPY down trigger moves from 718.06 to 727.95.

### Mon 28 Dec: the computed seven refreshed for the day

The owner: *"refresh the computed lines in the box for today"*. AMD, AVGO, NFLX, MU, META, AMZN
and PLTR were recomputed at 09:26 ET on today's pre-market and the ATR through Thursday 24 Dec,
the half-day session before the holiday; Yahoo's daily feed had that bar, so nothing was rebuilt,
and no print was skipped. Wednesday's seven are archived in `docs/levels_dec28_archive.txt`. The
published lines (the 23 Dec A+ block, the 21 Dec GOOGL / AAPL / MSFT reads and the +lines) are
unchanged. With Levels source on its default these lines are not drawn; they matter for the
calibration panel and for Pasted, compute the rest.
