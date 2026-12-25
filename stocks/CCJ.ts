import { defineStock } from './defineStock';

export const CCJ = defineStock({
  ticker: 'CCJ',
  name: 'Cameco',
  sector: 'Uranium & Nuclear Fuel',
  themeColor: '#0f766e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 67.65,
  fairPriceRange: '$82 - $169',  // stockanalysis.com, 21 analysts, USD (Dec 5 2026)
  analystConsensus: { rating: 'Buy', targetLow: 82.11, targetMedian: 112.76, targetHigh: 168.81, numAnalysts: 21 },  // stockanalysis.com, USD (Dec 5 2026)
  // Cameco reports in CAD. Everything here is USD: balance sheet and TTM figures were
  // read in USD, consensus is converted at 0.704 USD per CAD (implied by C$860M of cash shown as $605.7M).
  shares0: 435.53,        // stockanalysis (Dec 13 2026)
  rev25: 2450,            // FY2025 C$3.48B x 0.704; revGrowth[0] = FY26 (consensus C$3.43B, -1.5%)
  fcfMargin25: 0.102,     // TTM: $249.6M FCF / $2.45B revenue. FY25 alone not found
  taxRate: 0.25,          // est.
  cash: 605.66,
  debt: 710.77,
  beta: 1.17,
  costDebt: 0.05,         // est.
  modelType: 'EPS_PE',
  baseEps: 0.76,          // FY26E adjusted EPS C$1.08 (range 0.90-1.51) x 0.704; FY25A was C$1.44, so this is a soft year
  rsRating: 28,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 30, 2026, CAD): revenue C$619M (flat), adjusted net loss C$2M
  // (vs +C$32M), adjusted EBITDA C$267M (-14%), Westinghouse share C$143M (+15%).
  // 2026 production guide narrowed to 19.5-20.5M lb, deliveries 29.5-30.5M lb. A US$1B
  // at-the-market share program was signed in November (no dilution assumed here).
  // TTM (stockanalysis, USD): revenue $2.45B, net income $280M, EBITDA $548M, FCF
  // $250M. FY27 consensus: revenue C$3.96B (+15.6%), EPS C$2.35 (+117%, ~$1.65).

  epsCagr: [18, 31, 40],  // Base: FY27 at consensus (~$1.65), then 22/18/14/10% gives ~$2.95, or 31%/yr off a depressed base
  exitPE: [18, 25, 30],   // 25x is high for a miner and allows for long contracts and Westinghouse
  prob: [25, 50, 25],

  revGrowth: [
    [-0.03, 0.08, 0.03, 0.02, 0.02],
    [-0.015, 0.156, 0.10, 0.08, 0.07],
    [0.01, 0.20, 0.15, 0.12, 0.10],
  ],
  fcfMargin: [
    [0.09, 0.12, 0.13, 0.14, 0.14],
    [0.10, 0.17, 0.20, 0.23, 0.25],
    [0.11, 0.20, 0.25, 0.29, 0.31],
  ],
  exitMultiple: [11, 17, 21],
  desc: [
    'Uranium prices soften and reactor orders at Westinghouse arrive slowly. Earnings recover from a weak year but fall short of estimates, and the shares trade like a miner again. 5yr target {target} ({cagr} annualized).',
    'Earnings double next year as estimates expect, then grow at a slowing pace as older contracts reprice. The business does well, but the multiple comes down from a very high level. 5yr target {target} ({cagr} annualized).',
    'A real reactor building cycle starts, uranium stays tight and Westinghouse wins several projects. Earnings compound quickly and the premium multiple partly holds. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.26, 0.38, 0.44],
  bullMaOptVal: false,

  burry: {
    sbc: 7.7,               // C$11M x 0.704
    gaapNi: 250,             // C$354.9M x 0.704
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 2026 (USD)',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock pay is about 3% of net income, so the haircut stays small even after a rising share price. Pristine.',
  },

  debtSafety: {
    netDebt: 105.11,
    ebitda: 548,
    interestCoverage: 8.63,
    altmanZ: 12.98,
    fy: 'TTM Q3 2026 (USD)',
    note: 'Net debt is a small fraction of trailing EBITDA (GREEN), a conservative position for a mining company.',
  },
});
