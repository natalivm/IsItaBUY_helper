import { defineStock } from './defineStock';

export const TKO = defineStock({
  ticker: 'TKO',
  name: 'TKO Group Holdings, Inc.',
  sector: 'Sports & Entertainment',
  themeColor: '#b45309',
  updatedOn: '12/29',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-27',
  currentPrice: 225.37,
  fairPriceRange: '$185 - $250',
  shares0: 187,
  rev25: 4740,
  fcfMargin25: 0.3,
  taxRate: 0.22,
  cash: 631,
  debt: 4647,
  beta: 0.9,
  costDebt: 0.05,
  modelType: 'DCF_ADVANCED',
  rsRating: 93,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 185, targetMedian: 230, targetHigh: 250, numAnalysts: 22, asOf: 'Oct 23, 2026' },  // S&P Global consensus via stockanalysis.com

  // Owner of UFC and WWE. Q3 2026 (Nov 4, 2026): revenue $1.36B (+21%), adj. EBITDA $555.7M (+54%,
  // 41% margin), FCF $449.9M. FY26 raised again: revenue $5.79-5.83B, adj. EBITDA $2.295-2.315B. Over
  // $1.6B returned this year, including an $800M accelerated buyback funded with debt. BEAR: WWE
  // ticket sales were soft, and FY27E revenue is about flat after the jump in media rights. DCF because
  // reported EPS covers Class A holders only; shares are A plus B, less the buyback.

  prob: [25, 50, 25],
  revGrowth: [
    [0.21, 0.0, 0.04, 0.04, 0.03],
    [0.226, 0.01, 0.09, 0.08, 0.07],
    [0.23, 0.03, 0.12, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.27, 0.24, 0.24, 0.24, 0.24],
    [0.28, 0.26, 0.275, 0.285, 0.29],
    [0.29, 0.28, 0.3, 0.31, 0.32],
  ],
  exitMultiple: [12, 16, 18],
  ebitdaProxy: [0.39, 0.43, 0.45],
  bullMaOptVal: false,
  desc: [
    'Live gates weaken and media partners push back at renewal. 5yr target {target} ({cagr} annualized).',
    'New rights deals set a higher base, and sponsors and host cities add growth after a flat 2027. 5yr target {target} ({cagr} annualized).',
    'Boxing and more site fees widen the business while margins reach the mid-40s. 5yr target {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 160,
    gaapNi: 230,
    buyback: 885,
    epsBasis: 'GAAP',
    fy: 'TTM est.',
    overstatementPct: 50,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $119.6M over nine months. Net income is the Class A share only; on the whole company the ratio is much lower. Buybacks are over 5x SBC.',
  },

  debtSafety: {
    netDebt: 4016,
    ebitda: 2305,
    fy: 'Q3 2026',
    note: 'About 1.7x the FY26 adj. EBITDA guide. Comfortable given contracted media revenue.',
  },
});
