import { defineStock } from './defineStock';

export const OSW = defineStock({
  ticker: 'OSW',
  name: 'OneSpaWorld Holdings Limited',
  sector: 'Consumer · Cruise Ship Wellness',
  themeColor: '#0f766e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 30.34,
  fairPriceRange: '$34.00 avg',  // MarketBeat consensus, Nov 10 2026; TD Cowen and Truist raised targets in December
  analystConsensus: { rating: 'Strong Buy', targetLow: 29, targetMedian: 30, targetHigh: 36, numAnalysts: 6, asOf: 'Oct 2026' },  // before the latest report. After it: average $34.00 (MarketBeat, Nov 10), rating not found
  shares0: 101.0,  // est.: Q3 weighted basic 101.4M less late-quarter buybacks
  rev25: 961,  // FY2025 actual; revGrowth[0] = FY26 (guide $1,033-1,038M)
  fcfMargin25: 0.077,  // TTM Oct 2026 page
  taxRate: 0.05,  // est.; mostly untaxed shipboard income
  cash: 32.1,  // Sep 30 2026
  debt: 70.5,  // Sep 30 2026, net of financing costs, leases excluded
  beta: 1.0,  // published 0.90
  costDebt: 0.065,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.17,  // FY2026 adjusted: $1.14 consensus (Oct) plus ~3% est. for the raised EBITDA guide. FY27E $1.29 (Oct), base year one $1.29
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // spa operator

  // Q3 2026 (reported Oct 28, 2026): revenue $276.5M (+7%), net income $28.2M
  // (+16%), adj. EPS $0.34 ($0.30 a year ago), adj. EBITDA $39.2M (+12%).
  // Raised 2026 guide: revenue $1,033-1,038M, adj. EBITDA $138-140M (was
  // $130-140M). Q4: revenue $248-253M, adj. EBITDA $32-34M. New $100M buyback,
  // dividend up 25% to $0.0625 a quarter.

  epsCagr: [1, 10, 13],  // Base: new ships plus slow margin gains and buybacks
  exitPE: [13, 20, 23],  // ~26x today; 20x for an asset-light operator tied to cruise demand
  prob: [25, 50, 25],
  revGrowth: [
    [0.07, 0.02, 0.02, 0.03, 0.03],  // Bear
    [0.077, 0.085, 0.07, 0.06, 0.06],  // Base
    [0.08, 0.1, 0.09, 0.08, 0.07],  // Bull
  ],
  fcfMargin: [
    [0.08, 0.07, 0.07, 0.07, 0.07],  // Bear
    [0.09, 0.09, 0.1, 0.1, 0.1],  // Base
    [0.09, 0.1, 0.11, 0.11, 0.12],  // Bull
  ],
  exitMultiple: [8, 14, 16],
  ebitdaProxy: [0.11, 0.145, 0.155],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.015, 0.02],
  bullMaOptVal: false,

  desc: [
    'A recession cuts onboard spending, or a big cruise line renegotiates terms at renewal. Earnings barely grow and the multiple falls to 13x, as for other travel names. 5-yr target: {target}, {cagr} annualized before dividends.',
    'New ships arrive on schedule, medical spa services lift spending per guest and buybacks trim the share count. Earnings grow about 10% a year and the multiple eases to 20x. 5-yr target: {target}, {cagr} annualized before dividends.',
    'Higher-priced treatments spread across the fleet, technology trims costs and every major contract renews on good terms. Earnings grow about 13% a year at 23x. 5-yr target: {target}, {cagr} annualized before dividends.',
  ],

  burry: {
    sbc: 10,  // est.: $7.56M in nine months, annualized
    gaapNi: 96,  // est. FY26: $72.8M in nine months plus Q4
    buyback: 37.5,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is about 10% of net income. Buybacks at several times SBC offset most of the uplift. About 5% estimated.',
  },

  debtSafety: {
    netDebt: 38.4,
    ebitda: 139,  // FY26 adj. EBITDA guide midpoint
    fy: 'FY26E',
    note: 'Net debt of about $38M is well under half a year of EBITDA. GREEN.',
  },
});
