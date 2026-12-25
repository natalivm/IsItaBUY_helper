import { defineStock } from './defineStock';

export const MOD = defineStock({
  ticker: 'MOD',
  name: 'Modexus Solutions, Inc.',
  sector: 'Industrials · Data Center Cooling & HVAC',
  themeColor: '#b91c1c',
  updatedOn: '12/24',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 252.48,
  fairPriceRange: '$267.35 cash deal',  // Samsung Electronics agreement, announced Dec 8-9 2026; street avg $254.73, Hold, 9 analysts, Dec 13
  shares0: 53.2,  // stockanalysis.com, Dec 2026
  rev25: 2066,  // est. FY26 (ended Mar 2026) CONTINUING sales: FY27 guide $3.1-3.2B is +50-55%. Reported total was $3.18B with the unit since spun off
  fcfMargin25: 0.0,  // est.; TTM FCF is about -$10M
  taxRate: 0.25,  // est.
  cash: 150.6,  // Sep 30 2026
  debt: 724.3,  // Sep 30 2026: $573.7M net debt + cash; the Oct 1 spin-off then brought $199M used to repay debt
  beta: 1.8,
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 5.5,  // est. FY27 continuing: $485M EBITDA less ~$59M D&A, $28M interest, $100M tax. The $6.51 consensus (Oct) still included the spun unit; the Dec forward P/E implies ~$8.04 for the next 12 months
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',  // data center sales +95%, orders above $1B in the quarter
  ratingOverride: 'HOLD',  // signed $267.35 cash takeover by Samsung Electronics: the price tracks the deal, not the model

  // DEAL: formerly Modine. Samsung Electronics agreed to buy it for $267.35 a
  // share in cash (~$14.5B), announced Dec 8-9, 2026. Closing date and conditions
  // not found. The stock was near $143-148 in the sessions before it began to run.
  // Q2 FY27 (Nov 3, 2026): sales $994M (+35%), data centers $440M (+95%, 15.4%
  // margin against a 19-20% goal), adj. EPS $1.35, GAAP $0.56 after spin-off tax.
  // FY27 guide, continuing: sales $3.1-3.2B, data centers +80-90%, adj. EBITDA
  // $470-500M, FCF $0-25M. Performance Technologies was spun off and merged with
  // Gentherm on Oct 1. The scenarios below are STANDALONE, if the deal failed.

  epsCagr: [8, 25, 31],  // Base: roughly +50% in FY28 as cooling capacity fills, then a fade to low teens
  exitPE: [12, 18, 23],  // standalone; it traded near 18x forward before the bid
  prob: [25, 50, 25],
  revGrowth: [
    [0.5, 0.12, 0.03, 0.03, 0.03],  // Bear
    [0.525, 0.35, 0.18, 0.13, 0.1],  // Base
    [0.55, 0.42, 0.25, 0.17, 0.13],  // Bull
  ],
  fcfMargin: [
    [0.0, 0.04, 0.05, 0.06, 0.06],  // Bear
    [0.005, 0.06, 0.08, 0.09, 0.1],  // Base
    [0.01, 0.08, 0.1, 0.11, 0.12],  // Bull
  ],
  exitMultiple: [8, 13, 16],
  ebitdaProxy: [0.14, 0.19, 0.21],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'Standalone, deal broken: data center orders slow after the current build-out and margins stay below plan. Earnings grow about 8% a year at 12x, giving a target of {target}, or {cagr} annualized from a price that reflects the bid.',
    'Standalone, deal broken: cooling capacity fills, margins reach the goal and growth then fades. Earnings grow about 25% a year at 18x, giving {target}, or {cagr} annualized. If the deal closes, holders simply receive the cash price instead.',
    'Standalone, deal broken: hyperscale demand runs for years and margins beat the goal. Earnings grow about 31% a year at 23x, giving {target}, or {cagr} annualized. A signed cash deal means holders would not see this.',
  ],

  burry: {
    sbc: 35,  // est.; not found
    gaapNi: 129.8,  // TTM, reduced by a spin-off tax charge
    buyback: 65.7,  // six months, shares withheld for employee taxes
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 FY27',
    overstatementPct: 90,
    overstatementSource: 'estimated',
    note: 'SBC is an estimate, and net income is depressed by a one-time spin-off tax. About 90% by the formula, low confidence, and moot under a cash deal.',
  },

  debtSafety: {
    netDebt: 573.7,
    ebitda: 485,  // FY27 adj. EBITDA guide midpoint, continuing
    fy: 'FY27E',
    note: 'Net debt of about $574M before the $199M received on Oct 1, roughly 1.2x EBITDA. GREEN.',
  },
});
