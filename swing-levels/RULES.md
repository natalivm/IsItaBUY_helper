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

## Entering a transcript or a chart

- **Enter what was said or printed, exactly.** A spoken whole number goes in as that number
  (META's `327`), and a number recalled loosely goes in as said, with a note saying it is not
  exact (MU's `725`, "725 and change").
- **Everything the commentary names goes in**, chart or no chart (settled 6 Dec).
- **A garbled number is read from context only when the context settles it.** "3355" is 335.55
  when 335.55 is also said in full, and "30841" is 308.41 when the chart prints 308.41. Say which
  numbers were read this way in the block's comment.
- **Readout boxes are not levels.** The H / L / delta box at the top left of a chart, a yellow
  cursor or channel readout, the last-price tag on the axis: none of these is entered.
- **Where the transcript says one level two ways**, enter both and say in the note which one fits
  (SPCX's 139.83 and 149.83). The user decides which to delete.
- **Check against `public/bars/`** when a level should be a candle print, an all-time high or a
  weekly close. Say in the comment when it matches.
- **Comment lines carry no colon, no `"` and no `\`.** A colon would make the line a ticker. A
  comment line that starts with a number must not contain `*` or `-` either, or it parses as a level.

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
