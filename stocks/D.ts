import { defineStock } from './defineStock';

export const D = defineStock({
  ticker: 'D',
  name: 'Dominion Energy',
  sector: 'Regulated Electric & Gas Utility',
  themeColor: '#0072ce',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 66.98,
  fairPriceRange: '$70.83 avg',  // 16 analysts, stockanalysis.com, Dec 2026; low and high not found
  analystConsensus: { rating: 'Hold', targetAvg: 70.83, numAnalysts: 16, asOf: 'Dec 2026' },  // same source, after the latest report
  shares0: 880,  // 879.6M outstanding (stockanalysis, Dec 2026)
  rev25: 19210,  // TTM to Sep 30 2026, used as the base because the FY2025 figure was not found; revGrowth[0] = next 12 months
  fcfMargin25: -0.33,
  taxRate: 0.2,
  cash: 435,  // Sep 30 2026
  debt: 55600,
  beta: 0.58,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 3.6,  // FY2026E operating EPS: guide $3.45-3.69, company expects the top half. FY27 consensus not found; forward P/E of 17.4 implies ~$3.67 NTM
  rsRating: 87,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  ratingOverride: 'HOLD',  // signed all-stock deal with NEE (0.8138 shares): price tracks the exchange ratio, spread ~2.6% on Dec 24

  // Q3 2026 (reported Oct 30, 2026)
  // Operating EPS $1.28 (vs $1.06), GAAP $1.30 (vs $1.16). Revenue $5.62B (vs $4.53B).
  // 9M operating EPS $3.02. FY26 guide $3.45-3.69, expected in the top half.
  // PENDING MERGER (signed May 2026): all-stock, 0.8138 NextEra (NEE) shares per D
  // share plus $360M cash in total (~$0.41/share). At NEE $83.95 (Dec 24 close) that
  // is ~$68.73, about 2.6% above D. Close expected 12-18 months after signing.
  // South Carolina settlement reached Dec 2026; Virginia approval is contested.

  epsCagr: [4, 6, 7],  // Base matches the ~6% 3-year EPS growth forecast (stockanalysis)
  exitPE: [14, 18, 20],  // 18 = about the current multiple, normal for a regulated utility
  prob: [25, 50, 25],

  revGrowth: [
    [0.04, 0.03, 0.03, 0.03, 0.03],
    [0.07, 0.06, 0.06, 0.05, 0.05],
    [0.09, 0.08, 0.07, 0.07, 0.06],
  ],
  fcfMargin: [
    [-0.35, -0.32, -0.3, -0.25, -0.2],
    [-0.33, -0.28, -0.22, -0.16, -0.1],
    [-0.3, -0.24, -0.16, -0.1, -0.05],
  ],
  exitMultiple: [9, 11, 12],
  ebitdaProxy: [0.44, 0.47, 0.49],

  desc: [
    'The NextEra merger is blocked or repriced in Virginia and Dominion returns to a standalone story with heavy borrowing and tougher rate politics. EPS grows ~4% and the multiple slips to 14x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Standalone path, shown because the deal is not closed: data-center load and rate-base growth in Virginia lift operating EPS ~6% a year and the stock keeps an 18x utility multiple. If the merger closes, holders own NextEra shares instead. 5yr target {target} ({cagr} annualized before the dividend).',
    'Virginia load growth runs ahead of plan, offshore wind settles into rates without further charges and funding costs ease. EPS compounds at ~7% and the market pays 20x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 60,
    gaapNi: 2640,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is est. (dollar figure not found); immaterial for a regulated utility. Dominion issues shares rather than buying them back. Pristine.',
  },
  debtSafety: {
    netDebt: 55165,
    ebitda: 8880,
    capexToOcf: 2.11,
    interestCoverage: 2.67,
    fy: 'TTM Q3 2026',
    note: 'About 6x net debt to EBITDA, funded by regulated rate base. Capex is roughly twice operating cash flow, so the gap is filled with new debt and equity. Altman Z not published for it. RED is partly the framework not fitting utilities.',
  },
});
