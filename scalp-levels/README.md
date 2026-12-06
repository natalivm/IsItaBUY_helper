# Scalp Levels — TradingView indicators and tooling

Swing Levels, the companion indicator for the swing timeframes, has its own folder and README:
`../swing-levels/`.

Self-contained; nothing here is part of the IsItaBUY site build. Parked on a branch
because the cloud container it was built in is ephemeral and has been reclaimed once
already, taking an unpushed commit with it.

| | |
|---|---|
| `pine/scalp-levels.pine` | the main indicator. Pasted A+ Scalp Setups in `levelsText`, computed fallback ladders, per-ticker timeframe split, dashboard |
| `pine/mean-reversion.pine` | the z-score / half-life panel, with `README-mean-reversion.md` |
| `RULES.md` | **read first.** Working rules — above all: never alter the levels the user provides |
| `animation/mu-candles.html` | candle-formation animation, TradingView-styled: 2m/5m/15m, EMA5/EMA9/VWAP, RSI pane and live MTF table, opening range, signal markers |
| `animation/*.json` | per-symbol replay data, 390 one-minute bars plus per-minute RSI on six timeframes |
| `animation/gen_anim.py` | builds those files from Yahoo |
| `tools/verify.py` | parser replay + lints. **Run after every `levelsText` edit** |
| `tools/build_page.py` | re-embeds the sources into the published artifact |
| `tools/gen_pm.py` | computed ladders anchored on the pre-market print |
| `tools/check-pine.py` | static checks for the Pine sources, the mistakes this project has actually made. Shared with `../swing-levels/` |
| `tools/preflight-pine.py` | undefined names and use-before-definition. Also shared |
| `docs/` | the manual, the Ukrainian 0DTE rulebook, and archived level blocks |

The published artifact is the other durable copy: the three source files are embedded in
it verbatim and can be recovered by stripping the `<span class="c">` wrappers and
unescaping HTML entities.

## What `check-pine.py` found here

It found two in `pine/scalp-levels.pine`, both since fixed. Neither was a compile error — Pine leaves
an unknown escape's "meaning unchanged" rather than rejecting it, so they compiled and then meant
something other than what they looked like, which is harder to notice than a failure:

- a tooltip carried `\u26a0` and `\u2014`, which reached the screen as those eight characters
  rather than as ⚠ and —. Now written as the characters themselves, as the rest of the file does.
- `str.replace_all(levelsText, "\r", "")` stripped no carriage returns, `\r` being no more an
  escape than `\u`. Pine cannot express a carriage return at all, so the wrapper was dropped and
  `parseSide` now matches the number out of each token instead of converting the whole token.
  Whether a trailing CR would really have cost a level depends on how `str.tonumber` treats
  trailing whitespace, which is undocumented; matching the digits settles it either way.
