import { defineStock } from './defineStock';

export const STX = defineStock({
  ticker: 'STX',
  name: 'Seagate Technology Holdings',
  sector: 'Data Storage / AI Infrastructure',
  themeColor: '#00a651',
  currentPrice: 601.03,
  fairPriceRange: '$520 - $1,588',  // stockanalysis.com analyst target range, Dec 3 2026
  shares0: 232,        // Q1 FY27 diluted
  rev25: 12195,        // FY26A (FYE Jul 3 2026) $12.2B (+34%) — base year; revGrowth[0] = FY27 (consensus $20.29B)
  fcfMargin25: 0.255,  // FY26 FCF $3.1B
  taxRate: 0.15,
  cash: 1258,          // Q1 FY27 quarter-end
  debt: 2351,          // Q1 FY27 quarter-end; a further $750M was retired afterwards
  beta: 1.98,
  costDebt: 0.045,
  rsRating: 85,         // IBD RS per user, 10/10/2026 (was 98) — ~$922 (Sep 29) → $783
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // ratingOverride removed at Q4 FY26 review: after moving to the WDC-style EPS framework the model reads HOLD on its own.
  updatedOn: '12/25',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',

  // Q1 FY27 UPDATE (Oct 27, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $4.23B (+61%) vs the $4.1B guide; non-GAAP GM 57.8% (40.1% a year
  // ago), op margin 50.7%, EPS $7.68 (GAAP $7.59) vs the $7.30 guide. FCF $1.48B.
  // $1.2B of debt retired, $750M more after quarter-end; $400M buybacks, dividend
  // raised to $0.76/qtr. Q2 GUIDE: revenue $4.8B ±$0.1B, EPS $9.20 ±$0.20.
  // BEAR POINT: margins are far above any prior HDD cycle, and buybacks were done
  // near the highs.
  // CALL (transcript read): 220 EB shipped (+21%), 198 EB data center; HAMR ~50%
  // of nearline exabytes by end-2026; most nearline supply allocated under
  // long-term agreements through CY28, price and configuration locked ~12 months
  // out. Sequential growth and margin expansion expected all year; net cash by
  // end-2026. Analysts pressed on whether the price jump lasts and on slower
  // cost-per-terabyte declines.
  // MODEL: baseEps $35.94 -> $40.25; epsCagr cut 1 pt in each case; FY27
  // revenue paths lifted; exit multiples unchanged. Street: Buy (26), PT
  // $520-1,588, median $1,000 (was $1,150).
  // Sources: Seagate 8-K press release (SEC); Webull transcript; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q4 FY26 UPDATE (Jul 28, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 revenue $3.63B (vs ~$3.49B consensus); non-GAAP GM 52.7% (from 37.9%),
  // op margin 44.6%; non-GAAP EPS $5.71 (vs ~$5.09), GAAP $5.58. FY26: revenue
  // $12.2B (+34%), non-GAAP EPS $15.58 (GAAP $13.90), FCF $3.1B, $1.4B debt
  // retired, dividends $634M + buybacks $176M. SBC only $213M. Cash $1.7B vs
  // debt $3.6B. Q1 FY27 GUIDE: revenue $4.1B ±$0.1B (vs ~$3.75B consensus),
  // non-GAAP EPS $7.30 ±$0.20 (vs ~$5.87). CEO: momentum continuing into
  // 2027 on cloud demand; HAMR/Mozaic roadmap. Street: Strong Buy (25), PT
  // $700-1,600 (median $1,150); FY27E EPS $35.94 / rev $19.0B, FY28E $56.93 /
  // $25.5B. Stock $783 — ~22× FY27E / ~14× FY28E, below the low PT.
  // MODEL: switched from FCF/share × P/FCF (41-54×) to the WDC framework —
  // FY27E consensus EPS, ~12% base CAGR (FY28 surge then plateau) and a
  // mid-cycle ~11× exit — so the two HDD names are rated consistently.
  // ─────────────────────────────────────────────────────────────────────────




  analystConsensus: { rating: 'Buy', targetLow: 520, targetMedian: 1000, targetHigh: 1588, numAnalysts: 26 },  // stockanalysis.com, Dec 3 2026

  revGrowth: [
    [0.48, -0.05, -0.15, -0.05, 0.00], // Bear: FY27 = Q1 actual + Q2 guide, H2 flat to down (was 0.35), then the HDD cycle rolls over
    [0.55, 0.25, 0.08, 0.00, 0.03],    // Base: FY27 ~$18.9B (was 0.45; same ~7% haircut vs the $20.3B consensus), FY28 haircut, then plateau
    [0.65, 0.34, 0.20, 0.10, 0.06],    // Bull: consensus path; HAMR dominates hyperscale cold storage
  ],

  fcfMargin: [
    [0.16, 0.16, 0.15, 0.15, 0.15],
    [0.19, 0.20, 0.21, 0.21, 0.22],
    [0.22, 0.24, 0.25, 0.25, 0.26],
  ],

  exitMultiple: [8, 12, 16],

  modelType: 'EPS_PE',
  baseEps: 40.25,      // FY27E non-GAAP EPS — stockanalysis consensus (Dec 3 2026; range $35.84-43.84). Q1 FY27 actual $7.68, Q2 guide $9.20. Prior $35.94 (Oct). FY26A $15.58. Was FCF/share $10.60 with P/FCF exits.
  epsCagr: [3, 11, 19],  // each cut 1 pt: the FY27 base rose 12%, so part of that growth is now in the base
  exitPE: [8, 11, 15],   // Mid-cycle multiples (was P/FCF 41/46/54)
  prob: [25, 50, 25],

  termGrowth: [0.015, 0.025, 0.030],
  bbRate: [0.005, 0.012, 0.020],
  ebitdaProxy: [0.22, 0.28, 0.34],
  bullMaOptVal: false,

  desc: [
    'The HDD cycle rolls over after FY27 — AI-capex digestion and renewed supply growth return the industry to its boom-bust playbook; flash encroaches on warm storage. EPS compounds only ~3% from the $40.25 FY27E base and the market reprices STX at a trough-like ~8×. ' +
      '5yr target {target} ({cagr} annualized).',
    'AI nearline demand sustains a strong multi-year up-cycle and the disciplined HDD duopoly holds: Q1 FY27 revenue was $4.2B at a 58% gross margin and Q2 is guided to ~$4.8B; HAMR drives ASP and density gains, FCF compounds and debt keeps falling. EPS compounds ~11% from $40.25 (an FY28 surge, then a plateau) while the multiple normalizes toward a mid-cycle ~11×. ' +
      '5yr target {target} ({cagr} annualized) — the business is better and arguably structural, but the price embeds most of a peak-cycle trajectory.',
    'HAMR becomes the definitive hyperscale cold-storage standard; AI data growth keeps exabyte demand compounding for years and the market awards ~15× on near-infrastructure cash flows. EPS compounds ~19% from $40.25. ' +
      '5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Bear mechanics: HDD has always been cyclical — supply expands into strong demand, then pricing collapses. NAND cost-per-bit gains encroach on warm storage, hyperscalers over-build when flash is cheap, and the HAMR premium narrows as WD closes the gap. With a ~2.0 beta, a cycle turn de-rates the multiple to single digits from {spot}.',
    'Structural AI storage demand is genuine and FY26-27 prove it: gross margin rose from ~40% to ~58% in a year, Q1 FY27 FCF was $1.5B, Q2 is guided higher again, and debt is being paid down fast. HDD remains the cost leader for exabyte-scale storage. But on a mid-cycle multiple the 5-year math returns roughly {cagr} annualized from {spot} — HOLD, consistent with WDC.',
    'Bull mechanics: AI data creation follows a power law, HAMR at 30TB+ sustains a cost advantage, and hyperscalers treat cold storage as a perpetual capex line. If the cycle extends well beyond FY28, {target} is achievable from {spot}.',
  ],

  burry: {
    sbc: 213,
    gaapNi: 3180,        // FY26: GAAP EPS $13.90 × ~229M diluted shares
    buyback: 176,
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 45,
    overstatementSource: 'estimated',
    note: 'Critical — FY26 actuals: SBC $213M vs GAAP NI ~$3.2B = ~7% naive, but the stock is up ~8-10× over 3 years so the MTM amplifier is large (~6×), and FY26 buybacks were only $176M (capital went to $1.4B of debt paydown + $634M dividends). Estimate held at 45% pending a fuller recalc. (Earlier estimate used SBC $520M / NI $1.3B, which overstated SBC.)',
  },

  debtSafety: {
    netDebt: 1093,         // Q1 FY27: $2.35B debt − $1.26B cash
    ebitda: 8600,          // Q1 FY27 non-GAAP op income ~$2.15B annualized — approximate, before D&A
    fy: 'Q1 FY27',
    note: 'Net debt ~$1.1B / annualized EBITDA ~$8.6B ≈ 0.1×, after $1.2B of debt was retired in Q1 FY27 and a further $750M after quarter-end. HDD manufacturing CapEx is manageable at this leverage level.',
  },
});
