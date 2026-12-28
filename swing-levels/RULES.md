# Swing Levels: working rules

These are Swing's own rules, copied from `scalp-levels/RULES.md` when the two were split on 6 Dec
2026 and kept here so that nothing in this folder depends on that one. Where they differ, this
file is the one that applies to `pine/swing-levels.pine`.

## Hard rule: never alter the levels the user provides

Levels the user pastes, or gives in a transcript or on a chart, are **data, not drafts**.

- Never edit, round, recompute, reorder or drop a level the user gave.
- Never remove a ticker's block because it looks stale. Say it looks stale and let the user decide.
- Computed levels may only ever fill in a ticker that has **nothing** pasted for it.
- If a change to the pasted block seems warranted, ask first. Do not do it and report it afterwards.

This is enforced in `swing-levels.pine`:
- `useAuto = showLv and active and levelMode == M_FALLBACK and not hasPasted`: computed levels
  only where nothing is pasted.
- `onlyPlan` (default on): a chart whose ticker has no block in the plan draws nothing at all.
- Pasted prices are never clustered, ranked or merged with the computed ones.

**Four layers are drawn on every chart, pasted levels or not**, because none is a level filled
in for a ticker: the **trendlines** (no published list contains one), since 11 Dec at the
user's request the **Fibonacci layer**, two ladders built from the chart's own swings, since
12 Dec at the user's request the **VWAP and volume profile**, the period's VWAP with its band,
the POC and value area of this period and the one before, and the two swing-anchored VWAPs, and
since 17 Dec at the user's request the **swing map**, a decision zone and two targets either way
off the latest daily swing, on charts of 1D and under. Each is switched off by its own input
(`showTl`, `showFib`, `showVwap`, `showVp`, `showSw` and `showMap`). The trendlines are also gated by `tlOn`. The
Fibonacci layer is not: since 11 Dec it stays apart from the trendline settings. Its lines are dotted and every one of their tags starts `Fib`, so a computed fib can never be read as
a published level. The profile's tags are `VAH`, `POC`, `VAL` and `VWAP`, the finished period's led
by `PD`, `PW`, `PM`, `PQ` or `PY`, and the swing-anchored ones start `AVWAP from`, in colours no
pasted level takes. The swing map's lines are dashed and every tag starts `Map`, its decision zone a
faint band. None of them touches the
pasted arrays: no pasted level is moved, hidden, merged or re-rated by them. A fib, a swing-map or a
profile level beside a pasted line adds its name to the end of that line's label and nothing else.
A swing map worked out by the script never replaces one the user drew: the user's lines are drawn as
pasted, and a computed level near one of them is named on it rather than drawn. Anything else computed still stands down wherever something is pasted.

## Hard rule: Swing Levels and Scalp Levels stay separate

They are **two indicators, two scripts, two folders** (`swing-levels/`, `scalp-levels/`), and
they are never mixed or merged. The owner, 21 Dec 2026: *"they should not be mixed and merged,
but you can reuse swing levels code to calibrate scalp levels"*.

- Never put Swing Levels' code, plan or levels into `scalp-levels.pine`, or Scalp's into
  `swing-levels.pine`.
- Never put both in one deliverable. A .txt for the owner holds one script, or one settings box
  of one script.
- **Allowed: Swing's code reused to calibrate or test Scalp Levels**, ported into a tool under
  `scalp-levels/tools/` (`compare_swing.py` is the first). That reads this script's logic and
  changes nothing here. A change to this script still comes only from its own work.

## A block's own day

A line `from 2026-12-12` on its own, above a block's calls, says when those calls were made
(12 Dec, on request). Their clocks start no earlier than the first session on or after that day,
and a call the close is already through that session is in force from its close. The line is the
only thing added to a pasted block for this; levels, notes, calls and bias stay as given. A new
block of calls gets one, dated the day the calls were made.

## A line read twice

A line `was 451.13 on 2026-12-06` directly under a level says what the same line read the time
before (12 Dec, on request), and the level then draws as the line through both readings. It is
the only thing added to a pasted block for this, and it only counts in a block that has a `from`
line. The price given is never changed: the script works out a price for any other day and says
so wherever it shows one. A level that is also a trigger stays flat at the call's price.

When a new reading of the line comes in, the level takes the new price and note as given, the
reading it replaces becomes its `was` line, and the older `was` reading goes to an archive first.
Which older level a new one pairs with is a judgement: where it is not plain, ask.

## Two paste boxes

One Pine string holds at most 40,960 characters and the first box reached 93% on 11 Dec, so a
second box, `planText2`, was opened. **New tickers go in the second box.** The Pine reads the first
box, then the second, and a block ends where its box ends. A ticker with blocks in both gets all of
them; **a `bias` line in the second box replaces the first box's**, so a ticker's second-box block
carries no bias line unless it is meant to take over. The replay, the shortener and the size check
read both boxes.

## The script's size

TradingView refuses a script whose compiled form is over **100,256 tokens**, and it counts the
text inside the script as well as the code: every character of the two paste boxes, and long
strings anywhere else. On 12 Dec the script reached 102,414 and stopped compiling. The user said
to delete the description text, so:

- **The paste boxes hold only what the script reads**: ticker headers, levels with their notes,
  calls, bias lines and `from` lines. The comments that stood there are in `docs/plan_notes.txt`,
  word for word, and new ones go there.
- **Settings tooltips are one short line or nothing.** The explanation of a setting is in the
  README.
- **The replay estimates the size** from the code and the text and fails before the limit is
  near. The estimate is rough, since TradingView only shows the count when the limit is broken,
  so treat a failure as a reason to trim, and tell the user the size when it grows.
- **The script cannot be compiled from here.** The user pastes it into TradingView and reports
  what the editor says. Say so plainly whenever a change has not been through that.

## Computed levels beside pasted ones

A ticker with anything pasted draws no computed levels, unless its block has a line that is nothing
but `auto`; then it draws its pivot clusters as well, as a ticker with nothing pasted does. Add
`auto` only at the owner's word: since 28 Dec only MU carries it, asked for with "auto generated like
on all other stocks ... with major support and resistance levels from the video". It does not change
a pasted level, a call or how either draws.

## Entering a transcript or a chart

- **Enter what was said or printed, exactly.** A spoken whole number goes in as that number
  (META's `327`), and a number recalled loosely goes in as said, with a note saying it is not
  exact (MU's `725`, "725 and change").
- **Everything the commentary names goes in**, chart or no chart (settled 6 Dec).
- **A garbled number is read from context only when the context settles it.** "3355" is 335.55
  when 335.55 is also said in full, and "30841" is 308.41 when the chart prints 308.41. Say which
  numbers were read this way in the block's note in `docs/plan_notes.txt`.
- **Readout boxes are not levels.** The H / L / delta box at the top left of a chart, a yellow
  cursor or channel readout, the last-price tag on the axis: none of these is entered.
- **Where the transcript says one level two ways**, enter both and say in the note which one fits
  (SPCX's 139.83 and 149.83). The user decides which to delete.
- **Check against `public/bars/`** when a level should be a candle print, an all-time high or a
  weekly close. Say in the plan notes when it matches. `public/bars/` on this branch stops on 4 Dec;
  for later candles fetch them from Yahoo and keep what the check needs as a fixture in
  `tools/fixtures/`, as `fib_bars_dec11.json` does.
- **A level read off a fib printed on the chart goes in as printed**, the spoken rounding in its
  note (SPY's 708.95, spoken 709). A number only spoken goes in as spoken.
- **No comments in the paste boxes** (12 Dec). Where a block came from, how its chart was read
  and what was left out goes in `docs/plan_notes.txt`, under the ticker. See The script's size.

## Verifying a change

From this folder, after every edit to the script:

    python3 tools/replay-swing-plan.py
    python3 tools/check-pine.py pine/swing-levels.pine
    python3 tools/preflight-pine.py pine/swing-levels.pine

Then commit, run `python3 tools/build_swing_page.py`, commit the page and republish it. The page
footer names the last commit that touched the script, so build it **after** committing the script.

## Don't flag far-out levels

A level a long way from the rest of its block is deliberate: a long-term channel bottom, a
six-month objective. Enter it as given and say nothing. Only raise a level when something is
genuinely wrong: a trigger and target on the wrong side of each other, a duplicated or missing
ticker, a number off by an order of magnitude, or anything that fails the parse.

## This container is ephemeral

The published page is the durable copy: the script and the README are embedded in it byte for
byte and can be extracted back out. Republish after every edit.

## Watch the line count

The dashboard's `drawn` row is the cheap check. Past about 20 on a fast chart, say so.

## Work on its own branch

Swing work goes on its own branch, not on one the Scalp Levels session pushes to (6 Dec), so a
pull request carries Swing changes only.
