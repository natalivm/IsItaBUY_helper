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

## Verifying a levels edit

After changing `levelsText`, re-run the parser replay in the scratchpad before reporting done:
it unescapes the Pine string literal and re-implements the token loop, so it catches a mis-parse
that would silently drop a ticker's setups.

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
