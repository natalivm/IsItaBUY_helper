import { defineStock } from './defineStock';

export const MPC = defineStock({
  ticker: 'MPC',
  name: 'Marathon Petroleum',
  sector: 'Oil Refining & Midstream',
  themeColor: '#003da5',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 366.14,
  fairPriceRange: '$236 - $560',  // stockanalysis, Oct 27 2026 (before Q3); average $458.72, $460.94 by mid-November
  shares0: 272.3,  // stockanalysis, Nov 2026
  rev25: 133170,  // FY2025; revGrowth[0] = FY26 (consensus $172.4B)
  fcfMargin25: 0.12,
  taxRate: 0.21,
  cash: 13610,  // Sep 30 2026, incl. $1.3B at MPLX
  debt: 34450,  // consolidated incl. leases; $26.6B of the borrowings sit at MPLX
  beta: 0.9,  // est.: published 5Y beta of 0.51 understates cyclicality
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 28.8,  // NORMALIZED: two-thirds FY25 actual $10.70, one-third FY26E consensus $65.07 (range $42.53-79.20). Refining booms revert fast, so FY26 gets less weight than for the oil majors. FY27 consensus not found; forward P/E of 5.7 implies ~$73 NTM
  rsRating: 94,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 236, targetMedian: 470, targetHigh: 560, numAnalysts: 19 },  // stockanalysis, Oct 27 2026

  // Q3 2026 (reported Nov 3, 2026)
  // Net income $7.45B (vs $1.37B), adjusted EPS $26.93 (vs $3.01), adjusted EBITDA
  // $11.7B (vs $3.2B). Refining margin $45.70/bbl (vs $17.60). 9M adjusted EPS $45.64.
  // Returned $3.3B in the quarter; authorization $8.1B after a new $5B. Dividend +10%.
  // MPLX distribution +12.5%, ~$3.1B a year to MPC. These are peak-cycle margins:
  // do not compound them.

  epsCagr: [0, 7, 11],  // Mostly buybacks: boom cash retires shares and MPLX distributions grow
  exitPE: [8, 11, 13],  // 11 = mid-cycle refiner multiple with a steady midstream stake
  prob: [25, 50, 25],

  revGrowth: [
    [0.27, -0.22, -0.08, 0.0, 0.01],
    [0.3, -0.14, -0.07, 0.01, 0.02],
    [0.31, -0.05, -0.03, 0.02, 0.02],
  ],
  fcfMargin: [
    [0.11, 0.03, 0.025, 0.03, 0.03],
    [0.12, 0.07, 0.05, 0.05, 0.05],
    [0.12, 0.1, 0.08, 0.07, 0.07],
  ],
  exitMultiple: [5, 6.5, 7.5],
  ebitdaProxy: [0.06, 0.09, 0.11],

  desc: [
    'Refining margins collapse as disrupted supply returns and new plants start up abroad. Normalized EPS does not grow and the market pays 8x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Record margins fade over two years to a level above 2025. Cash from the boom retires a large share of the stock and MPLX distributions keep rising, so normalized EPS grows ~7% a year at 11x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Refining capacity stays short for several years and buybacks run at boom levels. Normalized EPS grows ~11% a year and earns 13x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 200,
    gaapNi: 14620,
    buyback: 6000,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC and buybacks are est. (the release combines dividends and buybacks; share count is falling ~6% a year). SBC is immaterial. Pristine.',
  },
  debtSafety: {
    netDebt: 20840,
    ebitda: 23750,
    fy: 'TTM Q3 2026',
    note: 'About 0.9x net debt to EBITDA at peak earnings. On mid-cycle EBITDA it would be about 2x or more, mostly MPLX debt backed by fee income.',
  },
});
