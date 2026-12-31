import { defineStock } from './defineStock';

export const UBER = defineStock({
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  ticker: 'UBER',
  name: 'Uber Technologies',
  sector: 'Mobility & Delivery Platform',
  themeColor: '#22c55e',
  currentPrice: 58.27,
  fairPriceRange: '$46 - $150',  // stockanalysis.com analyst target range (Dec 14 2026)
  shares0: 2040,           // 2.04B (stockanalysis, Oct 2026) — buybacks continue
  rev25: 52020,            // FY2025 actual $52.0B; revGrowth[0] = FY26 (consensus $57.8B, +11% — business-model changes cut ~8pts vs GB growth), FY27E $66.8B (+15%, Oct 2026)
  fcfMargin25: 0.19,       // FY2025 FCF $9.8B / $52.0B rev = 18.8% (TTM Q2 2026 FCF $10.1B)
  taxRate: 0.21,
  cash: 10100,             // Sep 30 2026 unrestricted cash + ST investments (8-K; excludes $8.0B of long-term equity stakes)
  debt: 15700,             // Sep 30 2026 long-term debt (8-K; $10.5B at YE25)
  beta: 1.35,
  costDebt: 0.065,
  rsRating: 58,  // estimated by rs_rating.py, 2026-12-29 (IBD 46 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Bookings solid, Mobility revenue shrinking on accounting, AV capital plan
  // growing. Gross bookings $59.8B (+20% cc; Mobility +18%, Delivery +22%),
  // trips 4.1B (+16%, from +18%), revenue $14.8B (+10%; model changes cost
  // 8pts, Mobility revenue -2%). Adj. EBITDA $2.96B (+31%), non-GAAP EPS
  // $0.88 (+35%, top of the guide), GAAP $0.25 after a $476M equity-stake
  // loss. FCF $2.5B (+14%), $7.6B over 9M. Buybacks $750M, down from $3.6B in
  // H1. Q4 GUIDE: GB $63.25-65.25B (+18-22% cc), EPS $0.95-0.99, adj. EBITDA
  // $3.13-3.23B - received as tepid. CALL (full transcript): ~700 driverless
  // vehicles by year-end, 2,000+ by end-2027; a $10B AV commitment across
  // partner stakes and fleets, some held on Uber's own balance sheet until
  // third-party financing matures; capital order is organic, AV, then M&A and
  // buybacks. Uber One ~55M members, over half of bookings. Insurance savings
  // are lifting California trips. BEAR POINT: AV spending and the pending
  // Delivery Hero deal compete with buybacks, and supply is tight in some
  // international markets. Street (Dec 14): Buy (51), PT $46-150 (median
  // $99); FY26E rev $57.8B, EPS $3.38. MODEL: growth and margin paths
  // unchanged (FY26 +11% still matches consensus; 9M FCF ~18% of revenue);
  // cash and debt refreshed. Delivery Hero is not in the model. Sources: 8-K
  // press release, webull transcript, stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Gross bookings $58.0B (+24%, +22% cc), trips 3.9B (+18%), revenue $14.2B
  // (+12%; business-model changes cut ~8pts), adj. EBITDA $2.8B (+33%),
  // non-GAAP EPS $0.81 (+35%), FCF $2.8B — TTM FCF >$10B for the first time.
  // Q3 GUIDE: GB $58.25-60.25B (+18-22% cc), EPS $0.84-0.88, adj. EBITDA
  // $2.86-2.96B — slightly below consensus. Street: Buy (50), PT $70-150
  // (median $100.50); FY26E rev $57.9B / EPS $3.36, FY27E $66.8B / $4.42.
  // Stock $71.51 (~14× TTM FCF), down ~28% over 52 weeks on AV fears.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 46, targetMedian: 99, targetHigh: 150, numAnalysts: 51 },  // stockanalysis.com (Dec 14 2026)

  revGrowth: [
    [0.10, 0.07, 0.06, 0.05, 0.05],   // Bear: AV disruption + competition limits growth
    [0.11, 0.14, 0.12, 0.10, 0.09],   // Base: FY26 ≈ $57.8B consensus, FY27 slight haircut vs +15%, insurance tailwind
    [0.12, 0.17, 0.15, 0.13, 0.12],   // Bull: Uber One + hotels + AV leverage + suburban
  ],

  fcfMargin: [
    [0.15, 0.14, 0.14, 0.13, 0.13],   // Bear: competition + tech spend erode margins
    0.18,                               // Base: stable at FY2025 level; insurance savings offset AI spend
    [0.20, 0.22, 0.24, 0.25, 0.26],   // Bull: insurance + operating leverage + AV near-zero marginal cost
  ],

  exitMultiple: [11, 15, 17],

  desc: [
    'AV disruption materializes: Waymo and Tesla Robotaxi capture a meaningful share of trips in top cities by 2028, and personal AI agents abstract away app usage, eroding retention. ' +
      'Revenue growth decelerates to mid-single digits; FCF margins compress as Uber invests to defend position. Market reprices at 11× EBITDA. 5-yr target {target} ({cagr} annualized).',
    'The Q3 2026 trajectory sustains: bookings grow ~20% with trips +16%, insurance savings keep driving U.S. mobility elasticity, and Uber One deepens cross-platform frequency. ' +
      'AV adds trips rather than cannibalizing them. Revenue compounds at ~11% annually; FCF margin holds near ~18%. 5-yr target {target} ({cagr} annualized).',
    'Insurance savings, suburban expansion and hotels/travel create durable new growth legs; Uber One becomes the default membership for on-demand services. ' +
      'The AV partner network delivers high-utilization trips at structurally better margins, and FCF margins expand to the mid-20s. 5-yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Bear mechanics: AV tech improves faster than expected; Waymo price cuts draw price-sensitive segments and Tesla Robotaxi scales in key markets, eroding Uber\'s driver-supply economics. ' +
      'Personal AI agents integrate directly with rivals\' booking APIs. Regulatory changes keep suppressing revenue vs gross bookings, and AI spend compresses margins during a slowdown. Multiple contracts to ~11x EBITDA.',
    'Q3 2026 shows the base case executing: bookings +20%, trips +16%, adj. EBITDA +31%, non-GAAP EPS +35%, with free cash flow running near $10B a year. ' +
      'Uber One creates a structural retention moat, and AV has been additive in every Waymo-active market so far. At a low-teens multiple of free cash flow the stock is cheap for a platform growing bookings ~20% — the debate is AV disruption and how much capital Uber commits to it.',
    'Bull case is an operating-leverage story with three accelerants: insurance pass-through driving trip elasticity, Uber One network effects extending into planned travel, and a multi-partner AV platform with near-zero driver cost. ' +
      'FCF margins expand into the mid-20s without needing multiple expansion.',
  ],

  termGrowth: [0.015, 0.025, 0.030],
  bbRate: [0.010, 0.015, 0.025],
  ebitdaProxy: [0.17, 0.24, 0.32],
  bullMaOptVal: false,

  burry: {
    sbc: 1300,
    gaapNi: 5100,         // Normalized FY2025 NI ex. $5B one-time Netherlands DTA release
    buyback: 3000,        // FY2025 gross buybacks est. ~$3B (Q1 FY26 alone was a record $3B)
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 40,
    overstatementSource: 'estimated',
    note: 'FY2025 GAAP NI was $10.1B but includes $5.0B one-time DTA release (Netherlands); normalized NI ~$5.1B used here. SBC/normalized NI = 25.5%. 3-yr return ~2.0× ($36→$70) → MTM 2.0× amplifier → 51%. Buyback offset: $3B buyback / $1.3B SBC = 2.3× → -13% → net ~38%, rounded to 40%. Critical tier but buyback program nearly offsets SBC dilution — effective real dilution is manageable.',
  },

  debtSafety: {
    netDebt: 5600,         // Sep 30 2026 (8-K): long-term debt $15.7B − cash/ST investments $10.1B
    ebitda: 10800,         // TTM adj. EBITDA (~$2.8B/qtr run-rate; GAAP TTM EBITDA $7.5B)
    fy: 'Q3 2026',
    note: 'GREEN (~0.5× adj. EBITDA). Debt rose with buybacks and AV stakes but is small against roughly $10B a year of free cash flow. The pending Delivery Hero acquisition is not included.',
  },
});
