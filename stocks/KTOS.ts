import { defineStock } from './defineStock';

export const KTOS = defineStock({
  ticker: 'KTOS',
  name: 'Kratos Defense & Security',
  sector: 'Defense Drones / Autonomous Systems',
  themeColor: '#0ea5a4',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 33.6,
  fairPriceRange: '$55 - $150',  // S&P Global via stockanalysis.com, average $98.33, page dated Oct 22 2026, before the Q3 report
  analystConsensus: { rating: 'Strong Buy', targetLow: 55, targetMedian: 95, targetHigh: 150, numAnalysts: 24 },  // same source, Oct 22 2026, before the Q3 report
  shares0: 197,  // 188.3M outstanding (Dec 2026) plus ~4.5% est. for stock awards
  rev25: 1350,  // FY2025; revGrowth[0] = FY26 (guide $1.78-1.81B), then FY27 outlook $2.1-2.2B
  fcfMargin25: -0.09,  // est.; FY25 cash flow not fetched
  taxRate: 0.25,  // est.
  cash: 1404.3,  // Sep 27 2026
  debt: 246,  // mostly finance leases
  beta: 1.24,
  costDebt: 0.06,  // est.
  modelType: 'DCF_ADVANCED',  // GAAP profit is near zero, and adjusted EPS (0.81 FY26E, 1.11 FY27E) leaves out ~$67M of stock pay
  rsRating: 26,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // drones and engines, no reported AI revenue

  // Q3 2026 (reported Nov 5): revenue $471.8M (+35.7%, organic +23.2%), adj. EBITDA $50.9M (10.8%),
  // adj. EPS $0.24, GAAP net loss $0.2M. Book-to-bill 2.2x, backlog $2.65B. FY26 guide: revenue
  // $1.78-1.81B, adj. EBITDA $176-180M, FCF use $110-120M. Preliminary FY27: revenue $2.1-2.2B,
  // adj. EBITDA $230-240M. On adjusted EPS at a growth multiple the answer would be higher;
  // this model charges the company for the cash it is still using.

  prob: [25, 50, 25],
  revGrowth: [
    [0.33, 0.15, 0.08, 0.06, 0.05],
    [0.33, 0.2, 0.17, 0.15, 0.13],
    [0.34, 0.24, 0.24, 0.22, 0.2],
  ],
  fcfMargin: [
    [-0.065, -0.04, 0, 0.02, 0.04],
    [-0.065, -0.02, 0.025, 0.055, 0.08],
    [-0.06, 0, 0.05, 0.09, 0.12],
  ],
  exitMultiple: [13, 20, 25],
  ebitdaProxy: [0.1, 0.145, 0.18],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'Drone programmes stay at prototype quantities, key awards go to rivals and new factories run below capacity. Growth slows to normal defense rates before margins improve, so the cash pile does most of the work. 5-year target {target}, or {cagr} a year.',
    'Hypersonics, engines and drones keep revenue growing in the teens after 2027 and the investment phase ends. Margins rise into the mid-teens, still ordinary for defense, and free cash flow turns positive. 5-year target {target}, or {cagr} a year.',
    'Affordable drones reach real production volume and propulsion becomes a standard supplier position across missiles. Fixed costs spread over a much larger base and cash flow follows quickly. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 67,  // FY26 guide $66-68M
    gaapNi: 22,  // TTM Q3 2026
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Stock compensation is about three times GAAP net income, so adjusted earnings give a much better picture than shareholders actually receive.',
  },
  debtSafety: {
    netDebt: -1158.3,
    ebitda: 89.9,  // TTM GAAP EBITDA; adj. FY26 guide $176-180M
    fy: 'TTM Q3 2026',
    note: 'Net cash of more than $1.1B after equity raises, which covers several years of the current cash use.',
  },
});
