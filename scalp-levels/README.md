# Scalp Levels — TradingView indicators and tooling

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
| `docs/` | the manual, the Ukrainian 0DTE rulebook, and archived level blocks |

The published artifact is the other durable copy: the three source files are embedded in
it verbatim and can be recovered by stripping the `<span class="c">` wrappers and
unescaping HTML entities.
