import { defineStock } from './defineStock';

export const HAS = defineStock({
  ticker: 'HAS',
  name: 'Hasbro, Inc.',
  sector: 'Consumer · Toys & Games',
  themeColor: '#0065a4',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 107.53,
  fairPriceRange: '$123.14 avg',  // 14 analysts, MarketBeat, Dec 22 2026
  analystConsensus: { rating: 'Buy', targetAvg: 123.14, numAnalysts: 14, asOf: 'Dec 22, 2026' },  // MarketBeat, 12 Buy / 2 Hold, after the latest report. Before it: $100-137, median $120
  shares0: 139.86,  // stockanalysis.com, Dec 12 2026
  rev25: 4700,  // FY2025 actual $4.70B; revGrowth[0] = FY26
  fcfMargin25: 0.237,  // TTM Dec 2026 (FCF $1.23B on $5.18B)
  taxRate: 0.21,  // est.
  cash: 1427,  // Sep 27 2026: $850.7M cash + $576.2M short-term investments
  debt: 3510,  // Sep 27 2026: $893.9M current + $2,616.4M long-term, leases excluded
  beta: 0.7,  // published 5Y beta is 0.38; floored for WACC, est.
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 6.7,  // FY2026E adjusted EPS consensus (Oct 2026). FY27 not found; the 17.55x forward P/E at ~$118.80 on Dec 11 implies ~$6.77 for the next 12 months. MarketBeat shows $7.19 for FY26 (Dec 22), basis not stated, so not adopted
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI demand in results

  // Q3 2026 (release Oct 19-20, 2026): revenue $1,595M (+15%), adj. operating
  // profit $541M (+52%), adj. EPS $2.90, GAAP $2.77. Wizards $747M (+31%, 49%
  // margin), Magic $616M (+34%); Consumer Products $828M (+4%).
  // Raised 2026 guide: revenue +7-9% cc, adj. operating margin 27-28%, adj.
  // EBITDA $1.575-1.625B. Buyback target doubled; $445M returned YTD.

  epsCagr: [-1, 6, 11],  // Base: near-flat FY27 implied by the forward P/E against a record Magic year, then high single digits
  exitPE: [12, 17, 20],  // today ~16x; half the profit is hit-driven Magic
  prob: [25, 50, 25],
  revGrowth: [
    [0.09, -0.03, 0.01, 0.02, 0.02],  // Bear
    [0.1, 0.04, 0.05, 0.05, 0.05],  // Base
    [0.1, 0.08, 0.08, 0.07, 0.07],  // Bull
  ],
  fcfMargin: [
    [0.2, 0.17, 0.17, 0.17, 0.17],  // Bear
    [0.22, 0.2, 0.2, 0.21, 0.21],  // Base
    [0.23, 0.22, 0.23, 0.24, 0.24],  // Bull
  ],
  exitMultiple: [9, 12, 14],
  ebitdaProxy: [0.25, 0.3, 0.33],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'Magic comes off a record release year, collectors pull back and toys keep shrinking. Earnings drift slightly lower and the multiple falls to 12x, the level of a hit-driven toy company. 5-yr target: {target}, {cagr} annualized before dividends.',
    'Magic holds its enlarged base and licensing plus cost savings carry the rest. Growth pauses in 2027 after an exceptional 2026, then runs in the high single digits with buybacks, about 6% a year over the period, at 17x. 5-yr target: {target}, {cagr} annualized before dividends.',
    'Outside-franchise Magic sets, digital games and licensing keep compounding while toys return to growth. Earnings grow about 11% a year and the market pays 20x for a games business. 5-yr target: {target}, {cagr} annualized before dividends.',
  ],

  burry: {
    sbc: 89,  // est.: $66.7M in nine months, annualized
    gaapNi: 955,  // TTM
    buyback: 149.3,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 15,
    overstatementSource: 'estimated',
    note: 'SBC is about 9% of net income; a 2.1x three-year stock move lifts that, buybacks above SBC pull it back. About 15% estimated.',
  },

  debtSafety: {
    netDebt: 2083,
    ebitda: 1550,  // TTM, stockanalysis.com
    fy: 'TTM Q3 2026',
    note: 'Net debt about $2.1B against $1.55B of EBITDA, roughly 1.3x. GREEN.',
  },
});
