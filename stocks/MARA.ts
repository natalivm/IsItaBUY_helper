import { defineStock } from './defineStock';

export const MARA = defineStock({
  ticker: 'MARA',
  name: 'MARA Holdings',
  sector: 'Bitcoin Mining · Power & AI Infrastructure',
  themeColor: '#d4a017',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 4.9,
  fairPriceRange: '$10 - $30, median $17',  // 15 analysts, stockanalysis.com, Oct 20 2026; bitcoin has since fallen sharply
  shares0: 400,  // 386.3M (Nov 2026) + ~4% est. for RSUs; converts are counted as debt, not shares
  rev25: 907.09,  // FY2025A; revGrowth[0] = FY26
  fcfMargin25: -1.5,  // FY2025: FCF -$1,363M; mined bitcoin is not counted as cash inflow
  taxRate: 0.21,
  cash: 1625,  // est. pro forma: Sep 30 cash $947M, $1.1B BTC sale, $750M loan repaid, Long Ridge equity paid, + ~20,400 BTC near $46,500
  debt: 2530,  // est. pro forma: ~$2.38B at Sep 30 (from a stated $1.4B/37% cut), less $750M, plus ~$900M with Long Ridge
  beta: 2.5,  // est.; measured 5.25 reflects bitcoin leverage
  costDebt: 0.07,  // est.; Long Ridge notes pay 8.75%
  modelType: 'DCF_ADVANCED',
  rsRating: 3,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',  // no data center lease signed yet
  analystConsensus: { rating: 'Buy', targetLow: 10, targetMedian: 17, targetHigh: 30, numAnalysts: 15 },  // stockanalysis.com, Oct 20 2026, likely stale

  // Q3 2026 (reported Nov 9, 2026): revenue $164.2M (-35%); net income $632.1M came from an
  // $885.3M bitcoin gain that has since reversed. Mined 2,247 BTC at a purchased energy cost
  // of $39,674 each, before overheads; bitcoin was near $46,500 in late December. Held
  // 34,012 BTC at Sep 30, then sold 13,597. Long Ridge (505 MW gas plant, ~$1.5B, ~$144M
  // annualized EBITDA) closed in late November. Two tenant leases targeted by year-end, may
  // slip. No numeric guidance. FY26 consensus revenue $707M, EPS -$3.54; FY27 not found.
  // Base assumes a first lease paying from 2029.

  prob: [30, 45, 25],
  revGrowth: [
    [-0.26, -0.08, -0.03, 0, 0],
    [-0.25, 0, 0.1, 0.3, 0.25],
    [-0.24, 0.08, 0.25, 0.4, 0.35],
  ],
  fcfMargin: [
    [-0.1, -0.02, 0.08, 0.15, 0.18],
    [-0.1, -0.2, -0.3, -0.02, 0.24],
    [-0.1, -0.25, -0.45, -0.15, 0.27],
  ],
  exitMultiple: [9, 11, 12.5],
  ebitdaProxy: [0.36, 0.45, 0.5],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'Bitcoin stays low, mining barely covers its power bill and no large tenant signs. The gas plant and remaining coins mostly cover the debt. 5-yr target: {target} ({cagr} annualized).',
    'Long Ridge adds steady income and one data center lease starts paying near the end of the decade, while mining shrinks. Debt limits what reaches shareholders. 5-yr target: {target} ({cagr} annualized).',
    'Several sites are leased to AI tenants on strong terms, and bitcoin recovers enough to help fund construction. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 146,
    gaapNi: -3456,
    epsBasis: 'GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss from bitcoin marks and impairments, before the Q3 gain. 100% placeholder.',
  },
  debtSafety: {
    netDebt: 905,
    ebitda: -1880,
    // capexToOcf omitted: operating cash flow is negative, so the ratio is undefined
    interestCoverage: -59.63,
    altmanZ: -1.64,
    fy: 'pro forma est.; TTM Q2 2026',
    note: 'Negative EBITDA and operating cash flow. Remaining converts can be put back to the company next year. RED.',
  },
});
