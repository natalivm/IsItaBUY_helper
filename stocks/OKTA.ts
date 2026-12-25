import { defineStock } from './defineStock';

export const OKTA = defineStock({
  ticker: 'OKTA',
  name: 'Okta',
  sector: 'Software · Identity Security',
  themeColor: '#007dc1',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 230.47,
  fairPriceRange: '$211.73 avg',  // 38 analysts, MarketBeat, Dec 23 2026
  analystConsensus: { rating: 'Buy', targetAvg: 211.73, numAnalysts: 38, asOf: 'Dec 23, 2026' },  // MarketBeat, after the latest report. Earlier: $127-250, median $225 (Oct 15)
  shares0: 184.3,  // non-GAAP diluted, Q3 FY27; basic 174.9M
  rev25: 2920,  // FY26 (Jan 2026); revGrowth[0] = FY27, guided $3,241-3,245M
  fcfMargin25: 0.3,  // est.; FY27 guide is 30%
  taxRate: 0.21,  // company non-GAAP rate
  cash: 2251,  // cash + short-term investments, Oct 31 2026
  debt: 0,  // convertible notes repaid this year
  beta: 1.1,  // est., not found
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 3.99,  // FY27 guide midpoint, non-GAAP (FY26 $3.50). FY+1 consensus: not found (paywalled)
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // securing AI agents is the thesis, but revenue growth is still ~12%

  // Q3 FY27 (reported Dec 1, 2026): revenue $834M (+12%), cRPO $2,671M (+15%), RPO +17%,
  // non-GAAP EPS $1.04 vs $0.82, GAAP $0.67. FCF $225M; nine-month buybacks $432M.
  // GUIDE: Q4 revenue $837-841M (+10-11%), cRPO +12-13%, EPS $0.97-0.99; FY27 revenue
  // $3,241-3,245M, op margin 26%, EPS $3.98-4.00, FCF $960-970M (30%).

  epsCagr: [6, 14, 20],  // base: low-teens revenue, wider margin and buybacks; same +14% pace as FY27
  exitPE: [16, 24, 30],  // 24x for ~11% year-5 growth and cash flow above EPS; today is ~58x
  prob: [25, 50, 25],
  revGrowth: [
    [0.11, 0.08, 0.07, 0.06, 0.05],
    [0.11, 0.12, 0.12, 0.11, 0.1],
    [0.11, 0.16, 0.17, 0.15, 0.14],
  ],
  fcfMargin: [
    [0.29, 0.27, 0.26, 0.26, 0.26],
    [0.3, 0.3, 0.31, 0.32, 0.32],
    [0.3, 0.32, 0.33, 0.34, 0.35],
  ],
  exitMultiple: [12, 18, 23],
  ebitdaProxy: [0.27, 0.34, 0.38],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Microsoft bundling and platform security vendors cap growth in single digits, and agent identity stays a small add-on. The multiple returns to where it was before the rally. 5-yr target: {target} ({cagr} annualized).',
    'Identity for AI agents lifts growth slightly into the low teens and margins widen. EPS compounds around 14%, but the multiple falls by more than half as the excitement fades. 5-yr target: {target} ({cagr} annualized).',
    'Every AI agent needs a managed identity and Okta becomes the neutral standard. Growth reaccelerates to the mid teens and EPS compounds at about 20%. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 456,
    gaapNi: 430,
    buyback: 576,
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC, net income and buyback annualized from nine months (est.). SBC is above GAAP net income before any amplifier. Tragic.',
  },
  debtSafety: {
    netDebt: -2251,
    ebitda: 900,
    fy: 'FY27E',
    note: 'Net cash of about $2.25B and no debt. EBITDA est. from non-GAAP operating income. Step 1 GREEN.',
  },
});
