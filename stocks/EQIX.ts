import { defineStock } from './defineStock';

export const EQIX = defineStock({
  ticker: 'EQIX',
  name: 'Equinix, Inc.',
  sector: 'Data Center REIT',
  themeColor: '#ef4444',
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 1064.84,
  fairPriceRange: '$1100 - $1380',
  shares0: 99,
  rev25: 9260,
  fcfMargin25: 0.1,
  taxRate: 0.1,
  cash: 2360,
  debt: 26410,
  beta: 0.97,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 43.91,  // FY26 guide midpoint for AFFO PER SHARE ($43.71-44.11, raised Oct 28 2026), not EPS. REIT EPS ($18.74) is distorted by depreciation, so exitPE here is a price/AFFO multiple
  rsRating: 88,  // estimated by rs_rating.py, 2026-12-29
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 1100, targetMedian: 1225, targetHigh: 1380, numAnalysts: 33, asOf: 'Dec 15, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 28, 2026): revenue $2.571B (+11%), adj. EBITDA margin 51%, AFFO per share
  // $11.64 (+18%), record annualized gross bookings $533M (+35%). FY26 guide raised a third time:
  // revenue $10.325-10.365B, AFFO per share $43.71-44.11, capex $5-6B.
  // BEAR: capex far above operating cash flow means steady debt and share issuance.

  prob: [25, 50, 25],
  revGrowth: [
    [0.115, 0.07, 0.06, 0.06, 0.05],
    [0.118, 0.112, 0.1, 0.09, 0.08],
    [0.12, 0.13, 0.12, 0.11, 0.1],
  ],
  fcfMargin: [
    [-0.24, -0.15, -0.05, 0.05, 0.1],
    [-0.24, -0.18, -0.08, 0.05, 0.12],
    [-0.24, -0.2, -0.1, 0.06, 0.15],
  ],
  exitMultiple: [11.7, 15.0, 16.9],
  epsCagr: [5, 9, 11],
  exitPE: [18, 23, 26],
  bullMaOptVal: false,
  desc: [
    'Hyperscalers build their own, pricing softens and debt costs rise. AFFO per share grows ~5% and the multiple falls to 18x. 5yr target {target} ({cagr} annualized).',
    'Bookings stay strong and AI inference needs well-connected sites. AFFO per share compounds ~9% at 23x, plus a dividend. 5yr target {target} ({cagr} annualized).',
    'Record bookings turn into faster growth with firm pricing. AFFO per share compounds ~11% at 26x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 24050,
    ebitda: 4690,
    capexToOcf: 1.25,
    interestCoverage: 4.65,
    fy: 'TTM Q3 2026',
    note: 'About 5.1x EBITDA, normal for a data center REIT with long-dated debt, but outside this framework\'s limits. Capex/OCF uses the FY26 capex guide.',
  },
});
