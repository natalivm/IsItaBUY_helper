import { defineStock } from './defineStock';

export const HLT = defineStock({
  ticker: 'HLT',
  name: 'Hilton Worldwide Holdings Inc.',
  sector: 'Hotels',
  themeColor: '#104c97',
  updatedOn: '12/30',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 358.21,
  fairPriceRange: '$270 - $390',
  shares0: 221,
  rev25: 12040,
  fcfMargin25: 0.16,
  taxRate: 0.25,
  cash: 830,
  debt: 13500,
  beta: 1.07,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 9.1,  // FY26 guide midpoint $9.07-9.13 (Oct 27 2026); FY27E $10.42
  rsRating: 91,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 270, targetMedian: 360, targetHigh: 390, numAnalysts: 29, asOf: 'Oct 22, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 27, 2026): revenue per room +5.8%, adj. EBITDA $1.058B, adj. EPS $2.45 (from
  // $2.11), rooms +6.0%, pipeline 543,100 rooms. FY26: revenue per room +4.0-4.5%, adj. EPS $9.07-
  // 9.13, $3.5B returned to holders. BEAR: Q4 growth is guided slower (+3.0-3.5%), the price is near
  // 40x earnings, and the shares already trade around the average analyst target.

  prob: [25, 50, 25],
  revGrowth: [
    [0.07, 0.04, 0.04, 0.04, 0.04],
    [0.08, 0.085, 0.08, 0.07, 0.07],
    [0.085, 0.1, 0.09, 0.09, 0.08],
  ],
  fcfMargin: [
    [0.15, 0.15, 0.15, 0.15, 0.15],
    [0.16, 0.17, 0.18, 0.18, 0.19],
    [0.17, 0.18, 0.19, 0.2, 0.21],
  ],
  exitMultiple: [15.0, 19.5, 22.1],
  epsCagr: [7, 12, 15],
  exitPE: [23, 30, 34],
  bullMaOptVal: false,
  desc: [
    'Travel slows and the premium multiple shrinks. EPS grows ~7% and the P/E falls to 23x. 5yr target {target} ({cagr} annualized).',
    'Rooms grow 6% a year and buybacks add the rest. EPS compounds ~12% and the P/E eases to 30x. 5yr target {target} ({cagr} annualized).',
    'A strong events calendar and faster openings. EPS compounds ~15% at 34x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 12600,
    ebitda: 4070,
    capexToOcf: 0.04,
    interestCoverage: 4.36,
    altmanZ: 2.53,
    fy: 'Q3 2026',
    note: 'Net debt 3.2x adj. EBITDA by the company\'s own figure. It borrows on purpose to buy back stock; fees make it manageable, but interest cover and Z miss this framework\'s limits.',
  },
});
