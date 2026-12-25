import { defineStock } from './defineStock';

export const PLMR = defineStock({
  ticker: 'PLMR',
  name: 'Palomar',
  sector: 'Financials · Specialty Insurance',
  themeColor: '#14b8a6',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 175.26,
  fairPriceRange: '$155 - $194',  // stockanalysis.com, Dec 7 2026: avg $174.17
  shares0: 26.29,         // outstanding, Q3 2026 release; x price = ~$4.6B. Diluted average 27.0M
  rev25: 876,             // FY2025A; revGrowth[0] = FY26 (consensus $1.24B, +42%, helped by the Gray surety acquisition)
  fcfMargin25: 0.30,      // est.; an insurer's cash flow is mostly premium float, not used by the EPS model
  taxRate: 0.23,          // est.
  cash: 55.6,             // Sep 30 2026; the $1.76B investment portfolio backs claims and is excluded
  debt: 315,              // term loan $294M + credit line $21M
  beta: 0.6,              // est.; published figure not looked up
  costDebt: 0.065,        // est. from $5.1M quarterly interest on $315M
  modelType: 'EPS_PE',    // insurer: earnings, not cash flow
  baseEps: 10.41,         // FY26E adjusted consensus ($10.34-10.50); matches the $280-285M adjusted income guide. FY27 consensus not found
  rsRating: 93,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Gross written premium $767.0M (+28%), net earned premium $365.4M (+62%),
  // adjusted net income $81.3M (+47%), adjusted EPS $3.01 vs $2.01, GAAP $2.42.
  // Adjusted combined ratio 76.3% vs 74.8% a year ago. FY26 adjusted net income
  // guide raised to $280-285M, including $8-12M of catastrophe losses. Equity
  // $985M. Bought Gray Casualty and Surety on Jan 31, 2026. $0.45 quarterly dividend.

  analystConsensus: { rating: 'Buy', targetLow: 155, targetMedian: 174.5, targetHigh: 194, numAnalysts: 8 },  // stockanalysis.com, Dec 7 2026

  epsCagr: [2, 12, 17],   // Base: ~15% in FY27 as premium already written is earned, fading to ~9%
  exitPE: [10, 14, 17],   // now ~17x adjusted, ~21x GAAP; a ~9% growing catastrophe-exposed insurer earns a mid-teens multiple
  prob: [25, 50, 25],

  revGrowth: [
    [0.40, 0.10, 0.05, 0.04, 0.04],
    [0.416, 0.20, 0.13, 0.11, 0.09],  // FY26 = consensus
    [0.42, 0.26, 0.19, 0.16, 0.14],
  ],
  fcfMargin: [
    [0.25, 0.20, 0.18, 0.18, 0.18],
    [0.30, 0.28, 0.26, 0.25, 0.25],
    [0.32, 0.30, 0.29, 0.28, 0.28],
  ],
  exitMultiple: [7, 10, 12],

  desc: [
    'Property rates keep softening, newer casualty lines need more reserves and a major quake or hurricane raises reinsurance costs. EPS grows about 2% a year and the multiple falls to 10x. 5-yr target {target} ({cagr} annualized).',
    'Premium already on the books earns through in 2027, then growth slows toward 10% as the newer lines mature and margins drift lower. EPS compounds near 12% and the multiple eases to 14x. 5-yr target {target} ({cagr} annualized).',
    'Crop, surety and casualty scale without reserve surprises and catastrophe losses stay light. EPS compounds near 17% and the market keeps paying 17x. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0.005, 0.01],
  ebitdaProxy: [0.22, 0.29, 0.32],
  bullMaOptVal: false,

  burry: {
    sbc: 31,                // est.: $23.2M over nine months, annualized
    gaapNi: 222.5,          // FY26E consensus
    buyback: 8.9,           // Q3 only; full-year figure not found
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is ~14% of GAAP net income, times ~2.5 because the stock has more than tripled in three years. Critical, and near the OK boundary.',
  },

  debtSafety: {
    netDebt: 259.4,
    ebitda: 385,            // est. FY26: adjusted net income ~$282M before tax, plus interest
    fy: 'FY26E',
    note: 'Corporate net debt is ~0.7x estimated EBITDA. GREEN. The real balance-sheet risk is catastrophe loss and reserves, not borrowing.',
  },
});
