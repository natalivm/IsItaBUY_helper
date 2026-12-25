import { defineStock } from './defineStock';

export const GE = defineStock({
  ticker: 'GE',
  name: 'GE Aerospace',
  sector: 'Aerospace & Defense',
  themeColor: '#5a3ec8',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-01-21',  // stockanalysis.com
  currentPrice: 360.12,
  fairPriceRange: '$369.90 avg',  // 20 analysts, MarketBeat, Dec 24 2026
  analystConsensus: { rating: 'Buy', targetAvg: 369.9, numAnalysts: 20, asOf: 'Dec 24, 2026' },  // MarketBeat, after the latest report. Earlier: $280-435, median $380 (Oct 23, days after the report)
  shares0: 1030,  // stockanalysis.com, Dec 2026 (rounded there to 1.03B)
  rev25: 45860,  // FY2025; revGrowth[0] = FY26 (consensus $50.9B), then FY27E $56.8B
  fcfMargin25: 0.158,  // FY25 FCF $7.26B
  taxRate: 0.18,  // est.; TTM effective 13.5%
  cash: 9800,  // Sep 30 2026
  debt: 20590,  // Sep 30 2026
  beta: 1.36,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 8.14,  // FY26E adjusted consensus; guide raised to 8.00-8.10 on Oct 20. FY27E 9.30 (+14%)
  rsRating: 89,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // growth comes from engine services, not AI

  // Q3 2026 (reported Oct 20): orders $19.0B (+49%), adjusted revenue $13.3B (+18%), operating
  // profit $3.0B (+30%), adj. EPS $2.25 (+36%), FCF $2.0B (-14%). Commercial engines $10.3B (+21%),
  // defense $3.5B (+7%). FY26 guide raised: adjusted revenue +19-20%, operating profit
  // $10.9-11.0B, adj. EPS $8.00-8.10, FCF $9.1-9.4B. TTM buybacks $8.5B.

  epsCagr: [8, 13, 17],  // Base: FY27 near consensus (+14%), then ~12-13% on shop visits, pricing and buybacks
  exitPE: [22, 30, 34],  // est. Down from ~44x now; a long-duration services franchise still earns a premium
  prob: [25, 50, 25],
  revGrowth: [
    [0.11, 0.07, 0.05, 0.04, 0.04],
    [0.11, 0.115, 0.1, 0.09, 0.08],
    [0.12, 0.14, 0.12, 0.11, 0.1],
  ],
  fcfMargin: [
    [0.17, 0.17, 0.17, 0.17, 0.17],
    [0.18, 0.185, 0.19, 0.195, 0.2],
    [0.19, 0.2, 0.21, 0.22, 0.22],
  ],
  exitMultiple: [16, 21, 25],
  ebitdaProxy: [0.22, 0.26, 0.29],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.015, 0.02],
  bullMaOptVal: false,

  desc: [
    'Air traffic slows, airlines defer shop visits and new-engine deliveries at low margins weigh on the mix. Earnings still grow, but the premium multiple goes with the acceleration. 5-year target {target}, or {cagr} a year.',
    'The installed base keeps ageing, so shop visits and spare parts grow at a double-digit pace and buybacks add to it. Growth gradually slows and the multiple comes down from today\'s high level. 5-year target {target}, or {cagr} a year.',
    'Supply constraints ease, LEAP services become clearly profitable and defense adds a second leg. Margins expand further and investors keep paying a scarce-asset multiple. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 300,  // est., not on the pages fetched
    gaapNi: 9103,  // TTM Sep 2026
    buyback: 8503,  // TTM Sep 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Stock compensation is a small share of net income and buybacks are many times larger. The SBC dollar figure is an estimate.',
  },
  debtSafety: {
    netDebt: 10790,
    ebitda: 11620,  // TTM Sep 2026
    fy: 'TTM Q3 2026',
    note: 'Net debt is about one year of EBITDA, with interest covered roughly eleven times.',
  },
});
