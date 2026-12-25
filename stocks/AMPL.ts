import { defineStock } from './defineStock';

export const AMPL = defineStock({
  ticker: 'AMPL',
  name: 'Amplitude, Inc.',
  sector: 'Software · Product Analytics',
  themeColor: '#1e61f0',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 19.17,
  fairPriceRange: '$17.64 avg',  // 11 analysts, MarketBeat, Dec 9 2026
  analystConsensus: { rating: 'Buy', targetAvg: 17.64, numAnalysts: 11, asOf: 'Dec 9, 2026' },  // MarketBeat, 1 Strong Buy / 8 Buy / 2 Hold, after the latest report.
  shares0: 142.5,         // company guide for Q4 2026 diluted shares; Q3 basic average 126.0M
  rev25: 343,             // est.: 9M 2025 $251.8M actual + ~$91M for Q4 2025 (not found). revGrowth[0] = FY26 (guide $415.8-418.2M)
  fcfMargin25: 0.05,      // est. from the 9M 2025 margin (4.9%)
  taxRate: 0.21,          // est.
  cash: 154.3,            // Sep 30 2026: cash + marketable securities (vs ~$252.5M at Dec 31 2025)
  debt: 0,                // no borrowings on the balance sheet
  beta: 1.33,             // est.: published beta not found; 5-year weekly beta vs SPY from our candles, shrunk toward 1
  costDebt: 0.05,
  modelType: 'DCF_ADVANCED',
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026), first data review
  // Revenue $110.6M (+25%), ARR $431M (+24%), NRR 103% (105% pro forma).
  // Non-GAAP gross margin fell to 69.6% from 75.9%; non-GAAP op margin 5.1%,
  // GAAP -22.3%. EPS $0.04 non-GAAP / -$0.19 GAAP. 9M FCF $16.4M, SBC $74.5M,
  // buybacks $89.5M. GUIDE: Q4 revenue $110.8-113.2M (~flat QoQ), EPS
  // $0.05-0.06; FY26 non-GAAP op income $8.9-10.9M, EPS $0.07-0.09.
  // FY27 consensus not found: growth from FY27 on is our own estimate.

  revGrowth: [
    [0.215, 0.10, 0.07, 0.06, 0.05],
    [0.215, 0.17, 0.14, 0.12, 0.10],  // FY26 = guide; flat Q4 guide and NRR near 103% argue for a fade
    [0.215, 0.22, 0.20, 0.18, 0.16],
  ],
  fcfMargin: [
    [0.05, 0.05, 0.06, 0.08, 0.09],
    [0.05, 0.08, 0.11, 0.14, 0.17],
    [0.06, 0.11, 0.15, 0.19, 0.22],
  ],
  exitMultiple: [11, 16, 20],
  ebitdaProxy: [0.12, 0.20, 0.25],    // non-GAAP basis; FY26 op margin guide only ~2%
  termGrowth: [0.02, 0.025, 0.03],
  prob: [25, 50, 25],

  desc: [
    'AI features cost more to run than they earn, and low net retention forces Amplitude to buy its growth. Margins improve only slowly and buybacks have already used up much of the cash. 5-yr target: {target}, or {cagr} annualized.',
    'Growth eases toward the low teens as the enterprise platform matures, while scale slowly lifts cash margins from a very low base. Much of the value depends on margins that have not been shown yet. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'AI analytics agents bring in new users and larger platform deals, so net retention recovers. Growth stays high while gross margin rebuilds and cash flow scales. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 99,
    gaapNi: -82.4,          // 9M 2026 actual; sbc is 9M $74.5M annualized (est.)
    buyback: 89.5,
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the ratio breaks down and is set to its cap. SBC runs near a quarter of revenue and is several times free cash flow.',
  },

  debtSafety: {
    netDebt: -154.3,
    ebitda: 10,             // proxy: FY26 non-GAAP operating income guide; GAAP EBITDA is negative
    fy: 'FY26E',
    note: 'Net cash with no borrowings, GREEN. The cushion shrank sharply in 2026 because buybacks far exceeded free cash flow.',
  },
});
