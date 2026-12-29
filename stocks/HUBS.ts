import { defineStock } from './defineStock';

export const HUBS = defineStock({
  ticker: 'HUBS',
  name: 'HubSpot, Inc.',
  sector: 'Marketing & CRM Software',
  themeColor: '#ff7a59',
  updatedOn: '12/29',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 159.87,
  fairPriceRange: '$190 - $320',
  shares0: 49.5,
  rev25: 3130,
  fcfMargin25: 0.21,
  taxRate: 0.2,
  cash: 1300,
  debt: 237,
  beta: 1.24,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 13.6,  // FY26 guide $13.59-13.61 (Nov 4 2026); FY27E $16.85 predates the report
  rsRating: 49,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'falling',
  aiImpact: 'DISRUPTION_RISK',
  analystConsensus: { rating: 'Hold', targetLow: 190, targetMedian: 250, targetHigh: 320, numAnalysts: 35, asOf: 'Oct 23, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 4, 2026): revenue $947.6M (+17%), non-GAAP operating margin 22.6%, non-GAAP EPS
  // $3.81 (+43%). 311,704 customers (+12%). FY26: revenue $3.685-3.687B, EPS $13.59-13.61.
  // Buybacks $974M in nine months; net cash. BEAR: Q4 revenue is guided to only 12% growth,
  // customer growth is slowing, and AI answers are cutting the search traffic its customers rely
  // on. The CFO expects net new recurring revenue to fall in 2026, a rebuild and job cuts are under
  // way, and the stock is at its lowest since April 2020. Morgan Stanley lists it among names it doubts.

  prob: [30, 45, 25],
  revGrowth: [
    [0.175, 0.08, 0.06, 0.05, 0.05],
    [0.178, 0.135, 0.12, 0.1, 0.09],
    [0.18, 0.155, 0.15, 0.14, 0.13],
  ],
  fcfMargin: [
    [0.2, 0.19, 0.19, 0.19, 0.19],
    [0.21, 0.22, 0.23, 0.24, 0.25],
    [0.22, 0.24, 0.26, 0.27, 0.28],
  ],
  exitMultiple: [5.2, 9.1, 12.3],
  epsCagr: [3, 12, 16],
  exitPE: [8, 14, 19],
  bullMaOptVal: false,
  desc: [
    'Small businesses build their own tools with AI. EPS grows ~3% and the P/E falls to 8x. 5yr target {target} ({cagr} annualized).',
    'Growth slows to low double digits while margins rise. EPS compounds ~12% at 14x, a small recovery from today. 5yr target {target} ({cagr} annualized).',
    'Its agents become how small companies run sales and service. EPS compounds ~16% at 19x. 5yr target {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 495,
    gaapNi: 190,
    buyback: 974,
    epsBasis: 'NON_GAAP',
    fy: 'TTM est.',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $371M over nine months, well above GAAP net income ($159M over nine months), so it caps at 100%. Buybacks run at about twice SBC.',
  },

  debtSafety: {
    netDebt: -1063,
    ebitda: 157,
    fy: 'Q3 2026',
    note: 'Net cash; the convertible notes were repaid in 2025.',
  },
});
