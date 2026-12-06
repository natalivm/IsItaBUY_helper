# Mean Reversion (z-score) — what it computes and why

## The oscillator (the "mountains")

```
z = (price − SMA(price, len)) / stdev(price, len)
```

How far price sits from its own rolling mean, in standard deviations of that same window. Plotted as
an area from zero, so stretches read as mountains above and below the line.

A raw distance from a moving average is useless across symbols and across time — $5 away means one
thing on AMD and another on SPY, and one thing in a calm week and another in a volatile one.
Dividing by the rolling standard deviation makes the reading comparable.

## Half-life — how fast it reverts

Fits an AR(1), the discrete form of an Ornstein-Uhlenbeck process:

```
Δz_t = a + b·z_{t−1}        φ = 1 + b        half-life = −ln(2) / ln(φ)
```

The answer is in bars: how long the series has historically taken to close half the gap to its mean.

This matters more than whether a series reverts at all. A name that snaps back in 5 bars and one
that grinds back over 50 are both "mean reverting", and only one is tradeable on a scalping
timeframe. It also sets the lookback — the common convention is **about 2× the half-life**, and the
table shows that number next to what you currently have set.

When φ ≥ 1 the fit found no pull toward the mean and the table says so rather than printing a number.

## Regime gate — the part that stops the losses

A z-score pins at +3 for weeks during a strong trend, and every fade against it loses. This is the
failure mode visible on the AMD chart that prompted the indicator.

The gate is a **variance ratio**:

```
VR(q) = Var(q-bar returns) / (q × Var(1-bar returns))
```

Under a random walk, variance grows linearly with horizon and VR = 1. Below 1, moves partly cancel
each other — mean reverting. Above 1, they compound — trending.

Hurst comes from the same quantity, since `Var(q)/Var(1) = q^(2H)`:

```
H = 0.5 × (1 + ln(VR) / ln(q))
```

Below 0.5 anti-persistent, 0.5 random walk, above 0.5 persistent. While H is above the threshold the
dots are hidden.

## Dots — the turn, not the extreme

Being stretched is a warning, not a signal; the signal is rolling over. Two modes:

- **At the turn** — a confirmed pivot in z. Sits on the actual peak like the chart you showed, but
  can only be drawn once `confirm` bars have passed, so it **appears late and is not a live entry**.
- **On the way back** — fires as z re-crosses the threshold. Worse price, honest timing.

## Calibration against the reference indicator

Four screenshots of IA-Mean-Reversion, read structurally. No market data was available to compare
numerically, so everything here is measured off images.

| chart | oscillator range | zone edges (measured) | dots per bar |
|---|---|---|---|
| PLTR 2h, 12 months | −3.0 to +3.5 | ~0.38 / ~0.62 | 1 per 17 |
| ALAB 1h, 5 months | −0.6 to +1.6 | ~0.21 / ~0.55 | 1 per 25 |
| MRVL 4h, 12 months | −2.5 to +2.5 | ~0.32 / ~0.75 | 1 per 23 |
| MU 4h, 10 months | −2.5 to +2.5 | ~0.25 / ~0.54 | 1 per 46 |

**Settled:**

- **Zone edges 0.382 / 0.618.** Three charts agree within reading error. ALAB looks different only
  because its oscillator spans ±1.6 rather than ±3, so the same fixed band fills more of the pane.
  That is itself the evidence the zone is a fixed value and not adaptive — adaptive bands would
  have scaled per symbol and looked proportionally alike.
- **Roughly one dot per 20 bars.** Consistent across all three. Before the fixes ours ran 1 per 4.
- **Dots fire at modest extremes**, not just deep ones — red dots appear at 0.3 as readily as 1.5.

- **It is a plain z-score.** PLTR ±3.5, MRVL ±2.5 and MU ±2.5 are all where a z-score lands. ALAB's
  ±1.6 is the exception and its own price action explains it: a sustained trend inflates the rolling
  standard deviation, which compresses z.
- **The half-life gate is timeframe-aware, as intended.** MU on 1D reads a half-life of 198.9 bars
  against a 50-bar lookback, so the gate hides every dot. MU on 4h has six times as many bars per
  unit of real time, the same drift measures as a far shorter half-life, and the reference pane is
  full of dots there. Different answers on different timeframes is the gate working.

**Not settled:**

- **The exact zone edges.** Four readings of the lower edge: 0.38, 0.21, 0.32, 0.25 — a ±45% spread
  on the value used as the dot threshold. Three of the four came in below the 0.382 default, so the
  true lower edge may be nearer 0.25–0.30, and 0.236/0.618 is as plausible a fib pair as
  0.382/0.618. Pixel measurement cannot resolve this; reading the value off a vertically stretched
  reference pane can.
- **Smoothing.** Comparing apparent smoothness across screenshots at different zoom levels is
  invalid, and doing it once already produced a wrong change (3 → 5, since reverted). Only a
  same-symbol, same-timeframe, same-zoom comparison can settle this.

## Honest limits

- **The thresholds are conventions, not optima.** ±2 entry, exit at the mean, abandon past ±3 are
  what practitioners use; nothing I found backtests them out of sample. Treat them as a starting
  point and test on your own symbols.
- **Hurst and half-life estimates are sensitive to their parameters.** Change `q` or the lookback and
  the reading moves. Don't tune them per symbol until a reading looks favourable — that's fitting.
- **Half-life from a short or non-stationary sample is unreliable.** A proper workflow would confirm
  stationarity with an ADF test, which this does not do.
- **Nothing here is predictive.** Both the regime measures describe the recent past.

## Sources

- [Mean-Reversion Half-Life [RC Tools]](https://fr.tradingview.com/scripts/statisticalarbritrage/) — half-life as a holding-period guide
- [Ornstein Uhlenbeck Regime Suite](https://www.mql5.com/en/market/product/187903) — z-score alone is ambiguous without a persistence measure
- [Claude trading skill: mean reversion](https://skillselion.com/skills/agiprolabs/claude-trading-skills/mean-reversion) — 2× half-life lookback, ±2/0/±3 defaults
- [Adaptive Hurst Exponent Regime Filter](https://it.tradingview.com/script/wWehKi0T-Adaptive-Hurst-Exponent-Regime-Filter) — Hurst as a regime gate
- [Hurst Exponent Oscillator [PhenLabs]](https://kr.tradingview.com/scripts/hurstoscillator/) — variance-ratio estimation, parameter sensitivity
- [Hurst Exponent — StrategyQuant](https://strategyquant.com/codebase/hurst-exponent/) — scaling-exponent method
