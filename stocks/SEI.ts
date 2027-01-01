import { defineStock } from './defineStock';

export const SEI = defineStock({
  ticker: 'SEI',
  name: 'Solaris Energy Infrastructure',
  sector: 'Distributed Power · Data Centers',
  themeColor: '#f97316',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 70.34,
  fairPriceRange: '$82 - $120',
  shares0: 96.4,
  rev25: 622.21,
  fcfMargin25: -1.0,
  taxRate: 0.22,
  cash: 498,
  debt: 2600,
  beta: 1.41,
  costDebt: 0.065,
  modelType: 'EPS_PE',
  baseEps: 3.52,  // FY27E consensus (Oct 21 2026), from before the Q3 guidance raise. FY26E is $1.42, a ramp year that would misstate the business
  rsRating: 88,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 82, targetMedian: 104, targetHigh: 120, numAnalysts: 14, asOf: 'Oct 21, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Nov 4, 2026): revenue $341.1M (+55% on the quarter), adj. EBITDA $136.1M, adj. EPS
  // $0.45. New ~900 MW, 15-year power contract takes long-term contracts to 3.2 GW, about 3.5 GW
  // of owned capacity by 2029. Guide raised: Q4 adj. EBITDA $165-185M, Q1 2027 $220-260M.
  // BEAR: nine-month capex $1.38B is debt-funded, and most of the 3.2 GW is not yet built.
  // Shares are the pro forma fully diluted count (Class A plus B and converts).

  prob: [25, 50, 25],
  revGrowth: [
    [0.6, 0.65, 0.15, 0.05, 0.04],
    [0.67, 0.86, 0.3, 0.12, 0.08],
    [0.7, 0.95, 0.45, 0.2, 0.12],
  ],
  fcfMargin: [
    [-1.2, -0.3, 0.05, 0.12, 0.14],
    [-1.2, -0.4, 0.05, 0.18, 0.2],
    [-1.2, -0.45, 0.05, 0.2, 0.24],
  ],
  exitMultiple: [7.2, 10.4, 13.0],
  epsCagr: [4, 11, 17],
  exitPE: [11, 16, 20],
  bullMaOptVal: false,
  desc: [
    'Turbine deliveries slip, tenants connect to the grid sooner, and interest eats the growth. EPS grows ~4% from the FY27E $3.52 base and the P/E falls to 11x. 5yr target {target} ({cagr} annualized).',
    'The contracted fleet is delivered broadly on schedule and on-site power stays scarce. EPS compounds ~11% after the 2027 step-up and the stock holds a 16x multiple. 5yr target {target} ({cagr} annualized).',
    'Further large contracts fill the pipeline and renewals price higher. EPS compounds ~17% at a 20x multiple. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 2102,
    ebitda: 316,
    capexToOcf: 2.86,
    interestCoverage: 4.4,
    altmanZ: 1.05,
    fy: 'Q3 2026',
    note: 'Net debt from the Q3 release against trailing EBITDA. The ratio falls quickly if the Q1 2027 run-rate guide ($220-260M a quarter) is met, but today it is a build funded by borrowing.',
  },
});
