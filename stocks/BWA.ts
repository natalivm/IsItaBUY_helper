import { defineStock } from './defineStock';

export const BWA = defineStock({
  ticker: 'BWA',
  name: 'BorgWarner Inc.',
  sector: 'Auto Parts · Turbine Generators',
  themeColor: '#1d4ed8',
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 49.06,
  fairPriceRange: '$60 - $95',
  shares0: 200.8,
  rev25: 14320,
  fcfMargin25: 0.08,
  taxRate: 0.24,
  cash: 1580,
  debt: 3200,
  beta: 1.17,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 5.28,  // FY26 guide midpoint $5.20-5.35 (raised Oct 29 2026); FY27E consensus $5.90
  rsRating: 60,  // estimated by rs_rating.py, 2026-12-29
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 60, targetMedian: 79, targetHigh: 95, numAnalysts: 15, asOf: 'Oct 30, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 29, 2026): sales $3.49B (-3%, organic -3.1%), adj. operating margin 10.9%, adj.
  // EPS $1.39 (+12%). FY26 adj. EPS raised to $5.20-5.35, helped by buybacks and a lower tax
  // rate; sales narrowed to $14.0-14.2B; FCF $0.9-1.1B. Data center power products are still
  // being readied, with no order in the release. BEAR: sales are shrinking; EPS is not from growth.

  prob: [25, 50, 25],
  revGrowth: [
    [-0.02, -0.01, 0.0, 0.01, 0.01],
    [-0.014, 0.041, 0.04, 0.04, 0.03],
    [-0.01, 0.06, 0.07, 0.06, 0.05],
  ],
  fcfMargin: [
    [0.07, 0.06, 0.06, 0.06, 0.06],
    [0.07, 0.075, 0.08, 0.08, 0.08],
    [0.07, 0.08, 0.085, 0.09, 0.09],
  ],
  exitMultiple: [4.9, 6.5, 8.5],
  epsCagr: [2, 7, 10],
  exitPE: [7.5, 10, 13],
  bullMaOptVal: false,
  desc: [
    'Vehicle output falls and the data center product stays small. EPS grows ~2% and the P/E falls to 7.5x. 5yr target {target} ({cagr} annualized).',
    'Car parts hold steady, buybacks shrink the share count and turbine generators start to contribute. EPS compounds ~7% at 10x. 5yr target {target} ({cagr} annualized).',
    'Data center generators become a real second business and investors stop pricing it as a car-parts maker. EPS compounds ~10% at 13x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 1620,
    ebitda: 2030,
    fy: 'TTM Q3 2026',
    note: 'About 0.8x EBITDA. Comfortable.',
  },
});
