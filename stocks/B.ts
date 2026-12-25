import { defineStock } from './defineStock';

export const B = defineStock({
  ticker: 'B',
  name: 'Barrick Mining',
  sector: 'Gold & Copper Mining',
  themeColor: '#c9a227',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 35.7,
  fairPriceRange: '$52.88 avg',  // 15 analysts, MarketBeat, Dec 17 2026
  analystConsensus: { rating: 'Buy', targetAvg: 52.88, numAnalysts: 15, asOf: 'Dec 17, 2026' },  // MarketBeat, 1 Strong Buy / 9 Buy / 5 Hold, after the latest report. Before it: $29-63, median $52.5
  shares0: 1632,  // $56.96B market cap, stockanalysis.com, Nov 2026 (rounded there to 1.63B)
  rev25: 16960,  // FY2025; revGrowth[0] = FY26 (consensus $21.5B), then FY27E $24.2B. Reports in USD
  fcfMargin25: 0.228,  // FY25 FCF $3.87B, before minority shares
  taxRate: 0.25,  // est.; TTM effective 23%
  cash: 5590,  // Sep 30 2026
  debt: 4680,  // Sep 30 2026
  beta: 1.2,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 3.63,  // FY26E adjusted consensus (Oct 2026); FY27E 4.36 (+20%)
  rsRating: 59,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // gold and copper

  // NYSE: B is Barrick Mining (formerly GOLD). Q3 2026 (reported Nov 9): revenue $5.07B (+22%), adj.
  // EPS $0.82 vs $0.58, 816k oz of gold at $4,243/oz realised, AISC $1,911/oz (+24%), copper 50kt,
  // FCF $1.17B (-21%), net cash $0.9B. FY26 guide: 2.90-3.25M oz at AISC $1,760-1,950.
  // American Barrick Gold (61.5% of Nevada Gold Mines, 60% of Pueblo Viejo) filed Nov 10 to list as ABGC, raising up to ~$6B (est. by Renaissance). No pricing found as of Dec 24.

  epsCagr: [-8, 2, 7],  // Base: FY27 rises on output, then flat to lower; earnings at a very high gold price are not compounded
  exitPE: [10, 12, 14],  // est. Senior gold miners at strong prices trade at low-teens or less
  prob: [30, 45, 25],
  revGrowth: [
    [0.26, -0.05, -0.1, -0.03, 0],
    [0.265, 0.08, -0.02, 0, 0.01],
    [0.27, 0.14, 0.06, 0.05, 0.05],
  ],
  fcfMargin: [
    [0.2, 0.15, 0.11, 0.1, 0.1],
    [0.22, 0.21, 0.2, 0.2, 0.2],
    [0.24, 0.25, 0.26, 0.27, 0.27],
  ],
  exitMultiple: [4, 6, 7.5],
  ebitdaProxy: [0.45, 0.55, 0.62],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.02, 0.03],
  bullMaOptVal: false,

  desc: [
    'Gold gives back a good part of its rise while mining costs stay where they are. Margins shrink from both sides and buybacks slow, leaving earnings well below today. 5-year target {target}, or {cagr} a year.',
    'Gold holds a high level without climbing further, output is steady and copper adds a little growth. Rising costs absorb most of the benefit, so buybacks are the main source of per-share growth. 5-year target {target}, or {cagr} a year.',
    'Gold keeps rising, costs flatten and new copper and Nevada projects arrive on plan. Listing the North American mines shows investors what the best assets are worth. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 263,  // TTM Jun 2026
    gaapNi: 6540,  // TTM Sep 2026
    buyback: 2298,  // TTM Jun 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock compensation is about 4% of net income and buybacks are several times larger.',
  },
  debtSafety: {
    netDebt: -910,
    ebitda: 13520,  // TTM Sep 2026
    fy: 'TTM Q3 2026',
    note: 'Net cash on a consolidated basis, with interest covered more than thirty times.',
  },
});
