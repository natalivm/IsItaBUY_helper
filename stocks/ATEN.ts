import { defineStock } from './defineStock';

export const ATEN = defineStock({
  ticker: 'ATEN',
  name: 'A10 Networks, Inc.',
  sector: 'Technology · Networking & Security',
  themeColor: '#0369a1',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 46.05,
  fairPriceRange: '$38.43 avg',  // 7 analysts, MarketBeat, Dec 23 2026
  analystConsensus: { rating: 'Buy', targetAvg: 38.43, numAnalysts: 7, asOf: 'Dec 23, 2026' },  // MarketBeat, 4 Buy / 3 Hold, after the latest report.
  shares0: 72.05,  // stockanalysis.com, Nov 2026; diluted 75.7M with the convertible
  rev25: 290.5,  // FY2025, derived from TTM and nine-month figures; revGrowth[0] = FY26 (guide ~+16%)
  fcfMargin25: 0.225,  // TTM FCF $73.5M on $327M
  taxRate: 0.18,  // est.
  cash: 360.4,  // Sep 30 2026, cash + marketable securities
  debt: 219.9,  // convertible notes, Sep 30 2026
  beta: 1.1,  // published 0.95, est.
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.09,  // FY2026 non-GAAP EPS guide $1.08-1.10. FY27 not found; the 23.84x forward P/E on Nov 13 implies ~$1.20 for the next 12 months. Base year one $1.25
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // management cites AI deployments, but no AI revenue is broken out

  // Q3 2026 (reported Nov 5, 2026): revenue $91.5M (+22.6%), products $58.5M
  // (+36%), services $33.0M, adj. EBITDA margin 32.2%, non-GAAP EPS $0.31, GAAP
  // $0.23. Demand partly from AI build-outs; supply is a constraint.
  // Raised 2026 guide: revenue ~+16%, EPS $1.08-1.10. 2029 goals: $500M revenue
  // and $2.00 EPS. The stock went from ~$29 in mid-November to $46 on Dec 24 with
  // no company announcement found.

  epsCagr: [5, 15, 21],  // Base: ~3/4 of the way to the 2029 goal of $2.00, then slower. Bull: goal met
  exitPE: [15, 22, 27],  // ~42x today
  prob: [25, 50, 25],
  revGrowth: [
    [0.155, 0.05, 0.04, 0.04, 0.03],  // Bear
    [0.16, 0.13, 0.11, 0.09, 0.08],  // Base
    [0.165, 0.17, 0.14, 0.13, 0.11],  // Bull
  ],
  fcfMargin: [
    [0.21, 0.2, 0.2, 0.2, 0.2],  // Bear
    [0.22, 0.23, 0.24, 0.25, 0.25],  // Base
    [0.23, 0.25, 0.27, 0.28, 0.29],  // Bull
  ],
  exitMultiple: [9, 14, 18],
  ebitdaProxy: [0.28, 0.34, 0.38],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'The current product cycle proves to be a one-time refresh, large carriers pause and growth slows sharply. Earnings grow about 5% a year and the multiple falls to 15x. 5-yr target: {target}, {cagr} annualized.',
    'AI and security demand keep growth in the low teens for a few years, a little short of the 2029 goals. Earnings compound at about 15% a year while the multiple halves to 22x. 5-yr target: {target}, {cagr} annualized.',
    'A10 meets its 2029 revenue and profit goals and keeps growing after that. Earnings grow about 21% a year and the stock holds 27x. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 26,  // est.: $19.6M in nine months, annualized
    gaapNi: 51,  // est. FY26; TTM $47.9M
    buyback: 27.9,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is about half of GAAP net income and the shares are up 3.5x in three years. Buybacks only match SBC. The formula hits the 100% cap.',
  },

  debtSafety: {
    netDebt: -140.5,
    ebitda: 73.4,  // TTM GAAP; adj. EBITDA is running near $100M
    fy: 'TTM Q3 2026',
    note: 'Net cash of about $140M after the convertible notes. GREEN.',
  },
});
