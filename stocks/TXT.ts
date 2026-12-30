import { defineStock } from './defineStock';

export const TXT = defineStock({
  ticker: 'TXT',
  name: 'Textron Inc.',
  sector: 'Aerospace & Defense',
  themeColor: '#0c4a6e',
  updatedOn: '12/30',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 81.39,
  fairPriceRange: '$86 - $115',
  shares0: 169.4,
  rev25: 14800,
  fcfMargin25: 0.055,
  taxRate: 0.18,
  cash: 1610,
  debt: 3465,
  beta: 0.88,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 6.6,  // FY26 guide midpoint $6.55-6.65 (raised Oct 29 2026); FY27E $7.22
  rsRating: 80,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Hold', targetLow: 86, targetMedian: 100, targetHigh: 115, numAnalysts: 16, asOf: 'Oct 16, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 29, 2026): revenue $3.75B (+4%), adj. EPS $1.76 (from $1.55). Aviation +14% with an
  // $8.0B backlog; Bell -9% on lower MV-75 volume, backlog $7.6B. FY26 adj. EPS raised to $6.55-6.65
  // and cash flow to $800-900M. Plans to separate its Industrial segment. BEAR: Bell is shrinking for
  // now. Morgan Stanley lists it among names it doubts.

  prob: [25, 50, 25],
  revGrowth: [
    [0.04, 0.02, 0.02, 0.02, 0.02],
    [0.053, 0.041, 0.05, 0.05, 0.04],
    [0.055, 0.06, 0.07, 0.07, 0.06],
  ],
  fcfMargin: [
    [0.05, 0.05, 0.05, 0.05, 0.05],
    [0.055, 0.06, 0.065, 0.07, 0.07],
    [0.06, 0.07, 0.075, 0.08, 0.08],
  ],
  exitMultiple: [6.5, 8.5, 9.8],
  epsCagr: [2, 7, 10],
  exitPE: [10, 13, 15],
  bullMaOptVal: false,
  desc: [
    'Business-jet demand rolls over and the Army slows its new aircraft. EPS grows ~2% and the P/E falls to 10x. 5yr target {target} ({cagr} annualized).',
    'Jet deliveries grow and the MV-75 ramps later in the decade. EPS compounds ~7% at 13x. 5yr target {target} ({cagr} annualized).',
    'Splitting off Industrial earns a higher multiple. EPS compounds ~10% at 15x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 1855,
    ebitda: 1690,
    fy: 'Q3 2026',
    note: 'About 1.1x EBITDA on Q3 debt. Comfortable.',
  },
});
