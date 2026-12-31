import { defineStock } from './defineStock';

export const GPI = defineStock({
  ticker: 'GPI',
  name: 'Group 1 Automotive, Inc.',
  sector: 'Car Dealerships',
  themeColor: '#475569',
  updatedOn: '12/31',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 250.63,
  fairPriceRange: '$232 - $450',
  shares0: 11.95,
  rev25: 22570,
  fcfMargin25: 0.01,
  taxRate: 0.25,
  cash: 169,
  debt: 3886,
  beta: 0.92,
  costDebt: 0.06,
  modelType: 'EPS_PE',
  baseEps: 36.7,  // FY26 est.: nine-month adj. EPS $27.63 plus ~$9 for Q4. Consensus was $37.34 before the Q3 miss; FY27E $40.97 is also from before it
  rsRating: 74,  // estimated by rs_rating.py, 2026-12-29
  rsTrend: 'rising',
  aiImpact: 'DISRUPTION_RISK',
  analystConsensus: { rating: 'Buy', targetLow: 232, targetMedian: 326.5, targetHigh: 450, numAnalysts: 12, asOf: 'Oct 16, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 28, 2026): revenue $5.4B (-6.7%), gross profit $854.8M (-7.1%), adj. EPS $9.36
  // (from $10.45). Costs rose to 71.4% of gross profit. Bought ~10 Hennessy dealerships in Atlanta
  // on Oct 19 (~$1.7B sales) with new notes; no buybacks in Q3. BEAR: sales, margins and cost
  // ratio are all going the wrong way. Morgan Stanley lists it among names it doubts.

  prob: [30, 45, 25],
  revGrowth: [
    [-0.03, 0.0, 0.0, 0.01, 0.01],
    [-0.02, 0.05, 0.03, 0.03, 0.03],
    [-0.01, 0.07, 0.05, 0.04, 0.04],
  ],
  fcfMargin: [
    [0.01, 0.01, 0.01, 0.01, 0.01],
    [0.012, 0.015, 0.016, 0.017, 0.018],
    [0.013, 0.018, 0.02, 0.021, 0.022],
  ],
  exitMultiple: [3.9, 5.5, 7.2],
  epsCagr: [-1, 6, 10],
  exitPE: [6, 8.5, 11],
  bullMaOptVal: false,
  desc: [
    'Car buying moves to AI-led direct sales and margins fall. EPS shrinks slightly and the P/E falls to 6x. 5yr target {target} ({cagr} annualized).',
    'Margins settle, Hennessy adds profit and buybacks resume. EPS compounds ~6% at 8.5x. 5yr target {target} ({cagr} annualized).',
    'Rates fall, volumes recover and repair work grows. EPS compounds ~10% at 11x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 3005,
    ebitda: 1030,
    capexToOcf: 0.49,
    interestCoverage: 3.12,
    altmanZ: 3.47,
    fy: 'Q3 2026',
    note: 'Debt excludes $2.1B of floorplan loans, which are secured by cars in stock. About 2.9x EBITDA before Hennessy, and higher after it.',
  },
});
