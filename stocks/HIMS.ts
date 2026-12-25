import { defineStock } from './defineStock';

export const HIMS = defineStock({
  ticker: 'HIMS',
  name: 'Hims & Hers Health',
  sector: 'Healthcare · Telehealth',
  themeColor: '#a0714f',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 13.26,
  fairPriceRange: '$14 - $32',  // stockanalysis.com (Dec 14 2026): median $23
  analystConsensus: { rating: 'Hold', targetLow: 14, targetMedian: 23, targetHigh: 32, numAnalysts: 15 },  // stockanalysis.com (Dec 14 2026)
  shares0: 253,  // 234.4M outstanding + ~8% dilution allowance (est.) for heavy stock pay
  rev25: 2350,  // FY2025A; revGrowth[0] = FY26 (guide $3.13-3.15B, partly acquired); FY27E $3.85B
  fcfMargin25: 0.011,  // TTM FCF $32M
  taxRate: 0.24,  // est.
  cash: 712.2,  // cash + short-term investments
  debt: 1560,  // mostly convertible notes ($1,367M carrying)
  beta: 2.64,
  costDebt: 0.05,  // est.; the convertibles pay little cash interest
  modelType: 'DCF_ADVANCED',  // GAAP losses; FY26E adjusted EPS is about zero
  rsRating: 7,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 9, 2026): revenue $890M (+49%; US +21%, rest of world
  // +321%, partly from acquisitions), subscribers 2.79M (+13%), gross margin 57% vs
  // 74%, net loss $33M, adjusted EBITDA $82M (9%). Q4 guide: revenue $875-895M,
  // about flat on the quarter; adjusted EBITDA $70-90M. Nine months: FCF $10.8M,
  // SBC $143.5M, $318M spent on acquisitions. FY27E adjusted EPS $0.30.

  prob: [25, 50, 25],
  revGrowth: [
    [0.33, 0.1, 0.06, 0.05, 0.04],
    [0.335, 0.2, 0.14, 0.11, 0.09],
    [0.34, 0.25, 0.2, 0.16, 0.13],
  ],
  fcfMargin: [
    [0.005, 0.015, 0.025, 0.035, 0.04],
    [0.01, 0.03, 0.05, 0.07, 0.08],
    [0.015, 0.045, 0.08, 0.1, 0.115],
  ],
  exitMultiple: [8, 10, 13],
  ebitdaProxy: [0.08, 0.12, 0.17],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,
  desc: [
    'Weight-loss drugs become a low-margin commodity, marketing costs stay high and subscriber growth stalls. Cash flow barely covers stock pay, and the convertible debt weighs on what is left for shareholders. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Revenue growth slows as acquisitions are absorbed, and gross margin settles well below its former level. Marketing leverage still lifts free cash flow to a high single-digit margin. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'International expansion and new treatments such as hormones and diagnostics deepen each customer relationship. Marketing falls as a share of sales and margins recover strongly. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 191,  // est.: $143.5M for nine months, annualized
    gaapNi: -190.8,  // TTM
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the ratio breaks down and is set to the maximum. SBC is several times free cash flow, with no buybacks this year.',
  },
  debtSafety: {
    netDebt: 847.8,
    ebitda: -75.5,  // TTM GAAP; FY26 adjusted guide $257-277M
    capexToOcf: 0.82,
    interestCoverage: -14.06,
    altmanZ: 1.81,
    fy: 'TTM Q3 2026',
    note: 'Net debt with negative GAAP EBITDA. RED. The notes are convertible and carry little cash interest, which eases near-term pressure.',
  },
});
