import { defineStock } from './defineStock';

export const FIGS = defineStock({
  ticker: 'FIGS',
  name: 'FIGS, Inc.',
  sector: 'Consumer · Medical Apparel',
  themeColor: '#2f4858',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 23.05,
  fairPriceRange: '$21.88 avg',  // 12 analysts, MarketBeat, Dec 5 2026
  analystConsensus: { rating: 'Buy', targetAvg: 21.88, numAnalysts: 12, asOf: 'Dec 5, 2026' },  // MarketBeat, 8 Buy / 4 Hold, after the latest report.
  shares0: 165.77,  // stockanalysis.com, Dec 2026; diluted count not found
  rev25: 631,  // FY2025, derived: ~$779M FY26 guide / 1.235; revGrowth[0] = FY26
  fcfMargin25: 0.197,  // TTM FCF $147.9M on $749M, helped by an inventory release; nine-month 2026 FCF was $51M
  taxRate: 0.27,  // est.
  cash: 331.2,  // Sep 30 2026, cash + short-term investments
  debt: 0,  // no borrowings; ~$67M of leases excluded
  beta: 1.2,  // published 1.02, est.
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 0.41,  // est. GAAP. Consensus EPS page not fetched: ~12% operating margin on ~$779M plus interest, after tax; matches the 53.56x forward P/E on Dec 5 (~$0.415). About $0.07-0.10 of it is one-time tariff refunds
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // apparel

  // Q3 2026 (reported Nov 5, 2026): revenue $190.7M (+25.7%), gross margin
  // 69.3%, operating margin 11.6% against 6.4%, adj. EBITDA margin 16.5%.
  // Raised 2026 guide: revenue ~+23.5%, adj. EBITDA margin ~15.8%, operating
  // margin ~12%, gross margin ~69.9% (~67.5% without tariff refunds). Q4 ~+15%.
  // 2027: growth slows as the January price increase laps. Figures from a
  // third-party read of the filing (finsee.ai).

  epsCagr: [5, 16, 23],  // Base: ~flat FY27 as refunds lapse, then revenue ~10%/yr and margin expansion
  exitPE: [15, 24, 28],  // versus ~56x today; a niche brand growing ~10% by year five
  prob: [25, 50, 25],
  revGrowth: [
    [0.23, 0.06, 0.04, 0.04, 0.03],  // Bear
    [0.235, 0.12, 0.1, 0.09, 0.08],  // Base
    [0.24, 0.17, 0.15, 0.13, 0.12],  // Bull
  ],
  fcfMargin: [
    [0.09, 0.08, 0.08, 0.08, 0.08],  // Bear
    [0.11, 0.11, 0.12, 0.13, 0.14],  // Base
    [0.12, 0.14, 0.16, 0.17, 0.18],  // Bull
  ],
  exitMultiple: [8, 13, 16],
  ebitdaProxy: [0.12, 0.19, 0.23],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'The price increase laps, new customer growth slows and rivals crowd the scrubs market. Earnings grow only about 5% a year once tariff refunds drop out, and the premium multiple collapses to 15x. 5-yr target: {target}, {cagr} annualized.',
    'Earnings pause in 2027 as tariff refunds and the price increase roll off, then grow with international sales, teams and better margins, about 16% a year over the period. The multiple falls by more than half to 24x as growth matures. 5-yr target: {target}, {cagr} annualized.',
    'International, institutional teams and stores all scale, and margins widen well past today. Earnings grow about 23% a year and the brand keeps a 28x multiple. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 28,  // est.: gap between ~$123M guided adj. EBITDA and GAAP EBITDA; not found directly
    gaapNi: 75,  // est. FY26; TTM $72.5M
    buyback: 60,  // 2026 YTD, includes staff share-award taxes
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 80,
    overstatementSource: 'estimated',
    note: 'SBC is estimated at over a third of net income, and the shares have more than tripled in three years. Buybacks offset only part. About 80%, low confidence.',
  },

  debtSafety: {
    netDebt: -331.2,
    ebitda: 83.5,  // TTM GAAP, stockanalysis.com Dec 2026
    fy: 'TTM Q3 2026',
    note: 'No borrowings and about $331M of cash and investments. GREEN.',
  },
});
