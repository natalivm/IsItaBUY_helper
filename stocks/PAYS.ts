import { defineStock } from './defineStock';

export const PAYS = defineStock({
  ticker: 'PAYS',
  name: 'Paysign',
  sector: 'Financials · Prepaid Cards & Pharma Payments',
  themeColor: '#22c55e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 15.62,
  fairPriceRange: '$14.81 avg',  // MarketBeat consensus, Dec 9 2026
  shares0: 62.7,          // Q3 diluted average; x price = ~$0.98B
  rev25: 82.03,           // FY2025A; revGrowth[0] = FY26 (guide $114-117M, +39-43%)
  fcfMargin25: 0.12,      // est.; not found, and reported cash flow includes customer card balances
  taxRate: 0.24,          // est.
  cash: 34.5,             // unrestricted, Sep 30 2026; $201.8M of restricted customer funds excluded
  debt: 0,                // no bank debt
  beta: 1.1,              // est.; published figure not looked up
  costDebt: 0.07,         // est., not in use with no debt
  modelType: 'EPS_PE',
  baseEps: 0.49,          // FY26E non-GAAP consensus (Oct; range $0.43-0.55). GAAP guide is only $0.37-0.38. FY27 consensus not found
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 9, 2026)
  // Revenue $30.80M (+43%): pharma $16.62M (+110%), plasma $13.83M (+8%). Net
  // income $6.74M, diluted EPS $0.11 vs $0.04, adjusted EBITDA $10.98M (+118%),
  // gross margin 64.7%. FY26: revenue $114-117M confirmed; net income $23-24M, EPS
  // $0.37-0.38 and adjusted EBITDA $38.5-40.0M raised. A plasma customer is moving
  // 113 of 562 centers to another processor by year-end: $11.3M of trailing revenue
  // and $5.2M of gross profit.

  analystConsensus: { rating: 'Strong Buy', targetLow: 11.5, targetMedian: 15, targetHigh: 15, numAnalysts: 5, asOf: 'Oct 9, 2026' },  // before the latest report. After it: average $14.81 (MarketBeat, Dec 9), rating not found

  epsCagr: [2, 16, 25],   // Base: ~18% in FY27 (pharma growth less the lost plasma centers), fading to ~12%
  exitPE: [13, 22, 27],   // now ~32x non-GAAP, ~42x GAAP
  prob: [30, 45, 25],

  revGrowth: [
    [0.39, 0.02, 0.05, 0.05, 0.05],
    [0.41, 0.14, 0.15, 0.13, 0.11],
    [0.42, 0.22, 0.21, 0.19, 0.17],
  ],
  fcfMargin: [
    [0.18, 0.15, 0.15, 0.15, 0.15],
    [0.20, 0.21, 0.22, 0.23, 0.24],
    [0.21, 0.24, 0.26, 0.28, 0.30],
  ],
  exitMultiple: [8, 14, 18],

  desc: [
    'More plasma customers follow the first one out, and drug makers cut or insource copay programs. Earnings barely grow and the multiple falls to 13x. 5-yr target {target} ({cagr} annualized).',
    'Pharma patient-affordability programs keep expanding at a slowing pace and more than cover the lost plasma centers. EPS compounds near 16% and the multiple eases to 22x as growth matures. 5-yr target {target} ({cagr} annualized).',
    'Pharma becomes a much larger platform with new programs and services, plasma stabilizes and margins keep rising. EPS compounds near 25% and the multiple holds at 27x. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0, 0.005],
  ebitdaProxy: [0.25, 0.36, 0.42],
  bullMaOptVal: false,

  burry: {
    sbc: 5.3,               // est.: $3.89M over nine months, annualized
    gaapNi: 23.5,           // FY26 guide midpoint
    buyback: 5.2,           // est.: rise in treasury stock, mostly shares withheld for employee tax
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 90,
    overstatementSource: 'estimated',
    note: 'SBC is only ~23% of GAAP net income, but the stock is up more than 5x in three years, so the heuristic (~4x) puts the true cost near 90%. Tragic, driven by the share price rather than heavy grants.',
  },

  debtSafety: {
    netDebt: -34.5,
    ebitda: 34,             // est. FY26: adjusted EBITDA guide ~$39M less ~$5M stock comp
    fy: 'FY26E',
    note: 'No bank debt and ~$35M of unrestricted cash. GREEN.',
  },
});
