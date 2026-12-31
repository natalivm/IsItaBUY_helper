import { defineStock } from './defineStock';

export const W = defineStock({
  ticker: 'W',
  name: 'Wayfair Inc.',
  sector: 'Online Furniture Retail',
  themeColor: '#7c3aed',
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 93.87,
  fairPriceRange: '$83 - $165',
  shares0: 137,
  rev25: 12460,
  fcfMargin25: 0.045,
  taxRate: 0.24,
  cash: 1100,
  debt: 2572,
  beta: 2.4,
  costDebt: 0.06,
  modelType: 'EPS_PE',
  baseEps: 3.07,  // FY26E non-GAAP consensus (Dec 2 2026); FY27E $4.14. GAAP is still a loss. Beta set below the measured 3.0
  rsRating: 82,  // estimated by rs_rating.py, 2026-12-29
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 83, targetMedian: 140, targetHigh: 165, numAnalysts: 34, asOf: 'Dec 2, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 4, 2026): revenue $3.4B (+9.7%; US +11.4%), active customers 22.2M (+4.7%), adj.
  // EBITDA $236M (6.9% margin), non-GAAP EPS $0.93 (from $0.70), FCF $136M. Long-term debt cut to
  // $2.57B from $3.23B at year-end. BEAR: international is shrinking, GAAP profit is thin, and
  // non-GAAP EPS leaves out stock pay worth about $1.5 a share after tax.

  prob: [30, 45, 25],
  revGrowth: [
    [0.08, 0.02, 0.02, 0.02, 0.02],
    [0.084, 0.082, 0.07, 0.06, 0.06],
    [0.09, 0.1, 0.09, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.04, 0.03, 0.03, 0.03, 0.03],
    [0.043, 0.05, 0.055, 0.06, 0.065],
    [0.045, 0.06, 0.065, 0.07, 0.075],
  ],
  exitMultiple: [8.5, 11.7, 15.0],
  epsCagr: [4, 16, 21],
  exitPE: [13, 18, 23],
  bullMaOptVal: false,
  desc: [
    'Housing stays frozen and shoppers trade down. EPS grows ~4% and the P/E falls to 13x. 5yr target {target} ({cagr} annualized).',
    'Market share gains continue in a slow housing market and fixed costs spread. EPS compounds ~16% at 18x. 5yr target {target} ({cagr} annualized).',
    'Housing turnover recovers and margins reach double digits. EPS compounds ~21% at 23x. 5yr target {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 280,
    gaapNi: -321,
    epsBasis: 'NON_GAAP',
    fy: 'TTM est.',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $209M over nine months, which includes related taxes. GAAP loss, so the framework breaks down: 100% placeholder.',
  },

  debtSafety: {
    netDebt: 1470,
    ebitda: 354,
    capexToOcf: 0.15,
    interestCoverage: 1.44,
    altmanZ: 3.21,
    fy: 'Q3 2026',
    note: 'About 4x GAAP EBITDA, but nearer 1.8x on the company\'s adjusted EBITDA. Interest cover is thin on a GAAP basis; debt fell by about $660M this year.',
  },
});
