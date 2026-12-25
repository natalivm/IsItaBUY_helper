import { defineStock } from './defineStock';

export const VEEV = defineStock({
  ticker: 'VEEV',
  name: 'Veeva Systems',
  sector: 'Software · Life Sciences Cloud',
  themeColor: '#f7981d',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 274.38,
  fairPriceRange: '$314.75 avg',  // 26 analysts, MarketBeat, Dec 7 2026
  analystConsensus: { rating: 'Buy', targetAvg: 314.75, numAnalysts: 26, asOf: 'Dec 7, 2026' },  // MarketBeat, 19 Buy / 6 Hold / 1 Sell, after the latest report. Before it: $180-360, median $300
  shares0: 167.7,  // diluted, Q3 FY27; basic 162.7M
  rev25: 3200,  // FY26 (Jan 2026); revGrowth[0] = FY27, guided $3,714-3,717M
  fcfMargin25: 0.42,  // est.; FY26 cash flow not found
  taxRate: 0.21,  // est., US statutory
  cash: 7727,  // cash $1,869M + short-term investments $5,858M, Oct 31 2026
  debt: 0,  // none reported
  beta: 1.0,  // est., not found
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 9.28,  // FY27 company guide, non-GAAP (FY26 $8.10). FY28E $10.25 (+11%) dates from Oct 19, before the Q3 report
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI revenue figure in the release

  // Q3 FY27 (reported Dec 3, 2026): revenue $953M (+18%), subscription $792M (+16%),
  // non-GAAP EPS $2.40 vs $2.04, GAAP $1.82. Nine-month OCF $1.60B, buybacks $546M.
  // GUIDE: Q4 revenue $950-953M (flat QoQ) and EPS ~$2.29; FY27 revenue $3,714-3,717M,
  // op income ~$1,662M, EPS ~$9.28.

  epsCagr: [6, 12, 15],  // base: +12% in FY28 after ~+15% in FY27, fading to about 10%
  exitPE: [18, 24, 29],  // premium for retention and a cash pile worth ~$46 a share
  prob: [25, 50, 25],
  revGrowth: [
    [0.16, 0.08, 0.07, 0.06, 0.05],
    [0.16, 0.12, 0.11, 0.1, 0.09],
    [0.16, 0.15, 0.14, 0.13, 0.12],
  ],
  fcfMargin: [
    [0.38, 0.37, 0.36, 0.36, 0.36],
    [0.41, 0.41, 0.42, 0.42, 0.42],
    [0.42, 0.43, 0.44, 0.45, 0.45],
  ],
  exitMultiple: [13, 18, 22],
  ebitdaProxy: [0.4, 0.45, 0.48],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'The CRM market splits as Salesforce wins some large pharma accounts and drug makers trim software budgets. Growth falls to single digits and the premium multiple shrinks. 5-yr target: {target} ({cagr} annualized).',
    'Development and quality software keep growing in the low teens while CRM customers complete their move to Veeva\'s own platform. EPS compounds around 12% with modest margin gains and buybacks. 5-yr target: {target} ({cagr} annualized).',
    'Crossix, clinical data and AI agents add new growth layers, and most of the largest pharma companies standardize on Veeva. EPS compounds in the mid teens at a premium multiple. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 515,
    gaapNi: 1140,
    buyback: 725,
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 65,
    overstatementSource: 'estimated',
    note: 'SBC, net income and buyback annualized from nine months (est.). SBC is ~45% of GAAP net income; a ~1.4x three-year share price gives a ~1.5 amplifier. Critical.',
  },
  debtSafety: {
    netDebt: -7727,
    ebitda: 1700,
    fy: 'FY27E',
    note: 'Net cash of about $7.7B and no debt. EBITDA est. from non-GAAP operating income. Step 1 GREEN.',
  },
});
