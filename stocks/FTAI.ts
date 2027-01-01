import { defineStock } from './defineStock';

export const FTAI = defineStock({
  ticker: 'FTAI',
  name: 'FTAI Aviation Ltd.',
  sector: 'Aircraft Engines · Turbine Power',
  themeColor: '#0ea5e9',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 181.34,
  fairPriceRange: '$275 - $540',
  shares0: 102,
  rev25: 2510,
  fcfMargin25: -0.3,
  taxRate: 0.18,
  cash: 386,
  debt: 3456,
  beta: 1.57,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 13.5,  // FY27E consensus (Oct 19 2026). FY26E is $5.86; 2027 is when power units and the leasing partnership step up. 2027 EBITDA guidance was reaffirmed on Oct 29
  rsRating: 81,  // estimated by rs_rating.py, 2026-12-30
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  analystConsensus: { rating: 'Buy', targetLow: 275, targetMedian: 310, targetHigh: 540, numAnalysts: 11, asOf: 'Oct 19, 2026' },  // S&P Global consensus via stockanalysis.com

  // Q3 2026 (Oct 28, 2026): revenue $977.7M (+47%, below estimates), EPS $1.43, adj. EBITDA
  // $348.3M; Aerospace Products $282.4M at a 31% margin. 2026 and 2027 EBITDA guidance
  // reaffirmed. FTAI Power: over 100 converted engines under contract for 2027-28; the first unit
  // met its test targets. $500M accelerated buyback; authorization doubled to $1.0B.
  // BEAR: cash flow has been negative, and 2027 EPS needs a doubling that rests on a new product.

  prob: [30, 45, 25],
  revGrowth: [
    [0.45, 0.35, 0.05, 0.04, 0.03],
    [0.55, 0.66, 0.12, 0.1, 0.08],
    [0.57, 0.72, 0.22, 0.15, 0.12],
  ],
  fcfMargin: [
    [0.0, 0.08, 0.1, 0.12, 0.12],
    [0.0, 0.12, 0.15, 0.17, 0.18],
    [0.0, 0.15, 0.18, 0.2, 0.21],
  ],
  exitMultiple: [7.2, 10.4, 13.0],
  epsCagr: [2, 9, 14],
  exitPE: [11, 16, 20],
  bullMaOptVal: false,
  desc: [
    'Power units arrive late and engine-module margins normalize. EPS grows ~2% from the FY27E base and the P/E falls to 11x. 5yr target {target} ({cagr} annualized).',
    'Engine modules keep taking share and the power units are delivered. EPS compounds ~9% after the 2027 jump at 16x. 5yr target {target} ({cagr} annualized).',
    'Converted engines become a standard answer to the power shortage. EPS compounds ~14% at 20x. 5yr target {target} ({cagr} annualized).',
  ],

  debtSafety: {
    netDebt: 3070,
    ebitda: 1000,
    capexToOcf: 1.5,
    interestCoverage: 3.1,
    altmanZ: 3.79,
    fy: 'Q3 2026',
    note: 'Net debt from the Q3 release over trailing EBITDA of about $1.0B, near 3.1x and falling on the Q3 run-rate. Operating cash flow was negative on the last trailing figures found.',
  },
});
