import { defineStock } from './defineStock';

export const NET = defineStock({
  ticker: 'NET',
  name: 'Cloudflare',
  sector: 'Software · Edge Network & Security',
  themeColor: '#f6821f',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 396.92,
  fairPriceRange: '$382.50 avg',  // 27 analysts, MarketBeat, Dec 17 2026
  analystConsensus: { rating: 'Buy', targetAvg: 382.5, numAnalysts: 27, asOf: 'Dec 17, 2026' },  // MarketBeat, after the latest report. Earlier: $160-430, median $370 (Oct 22)
  nextEarningsOn: '2027-02-09',  // stockanalysis.com, Dec 20 2026
  shares0: 376,  // non-GAAP diluted, Q3 2026; basic 357.1M
  rev25: 2170,  // FY2025; revGrowth[0] = FY26, guided $2,963-2,964M. FY27E ~$3.70B before the raise
  fcfMargin25: 0.12,  // est. from nine-month 2025 FCF of $161M plus Q4
  taxRate: 0.21,  // est., US statutory
  cash: 5129,  // cash $1,970M + securities $3,159M, Sep 30 2026
  debt: 4442,  // convertible notes
  beta: 1.29,  // 5Y, stockanalysis
  costDebt: 0.05,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 94,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // AI-driven traffic is part of the story; no AI revenue figure in the release

  // Q3 2026 (reported Nov 5, 2026): revenue $782.5M (+39%), current RPO +37%, non-GAAP op
  // margin 17.5%, EPS $0.38 vs $0.27, GAAP loss $34M. FCF $82M.
  // GUIDE: Q4 revenue $845-846M, op income $156-157M; FY26 revenue $2,963-2,964M, EPS $1.35.
  // Base FY27 growth of 34% is above October consensus (~29%), given the pace. Exit multiples are high because the business would still be growing 20%+ in year five.

  prob: [25, 50, 25],
  revGrowth: [
    [0.365, 0.25, 0.21, 0.17, 0.14],
    [0.366, 0.34, 0.3, 0.27, 0.24],
    [0.368, 0.39, 0.36, 0.32, 0.29],
  ],
  fcfMargin: [
    [0.1, 0.1, 0.12, 0.14, 0.15],
    [0.105, 0.13, 0.16, 0.2, 0.23],
    [0.11, 0.16, 0.21, 0.26, 0.3],
  ],
  exitMultiple: [20, 38, 48],
  ebitdaProxy: [0.21, 0.31, 0.37],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Growth falls back to the teens as cloud giants bundle the same security and edge services. Margins improve slowly and the market stops paying for a decade of growth in advance. 5-yr target: {target} ({cagr} annualized).',
    'Revenue keeps compounding near thirty percent as large customers adopt security and developer products. Margins widen a lot, but the multiple falls from an extreme level to a merely high one. 5-yr target: {target} ({cagr} annualized).',
    'Cloudflare becomes core infrastructure for AI agents, holding growth in the thirties for years with strong operating leverage. Even then the outcome is limited by the starting valuation. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 589,
    gaapNi: -239,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Sep 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from nine months (est.); no buybacks. GAAP loss, so the framework breaks down. Tragic placeholder.',
  },
  debtSafety: {
    netDebt: -687,
    ebitda: -6,
    fy: 'TTM Sep 2026',
    note: 'Net cash of about $0.7B after $4.4B of convertibles. GAAP EBITDA is about zero. Step 1 GREEN.',
  },
});
