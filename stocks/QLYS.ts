import { defineStock } from './defineStock';

export const QLYS = defineStock({
  ticker: 'QLYS',
  name: 'Qualys',
  sector: 'Software · Vulnerability & Compliance',
  themeColor: '#ed2e26',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 237.87,
  fairPriceRange: '$197.00 avg',  // MarketBeat, Nov 29 2026
  analystConsensus: { rating: 'Hold', targetAvg: 197, asOf: 'Nov 29, 2026' },  // MarketBeat, after the latest report. Rating still Hold on Dec 21; targets raised since (Canaccord $265, Wedbush $245). Before it: $130-220, median $181.27
  shares0: 35.3,  // diluted, Q3 2026; basic 34.8M
  rev25: 669.1,  // FY2025; revGrowth[0] = FY26, guided $736.9-738.9M
  fcfMargin25: 0.41,  // est.; nine-month 2025 was 46%, full year not found
  taxRate: 0.21,  // est., US statutory
  cash: 808,  // cash $357M + short and long-term securities $451M, Sep 30 2026
  debt: 0,  // none reported
  beta: 0.8,  // est., not found
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 8.1,  // FY26 guide midpoint, non-GAAP (FY25 $7.07; October consensus was $7.81). FY27E $8.45 (+8%) dates from Oct 13, before the raise
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI revenue figure in the release

  // Q3 2026 (reported Nov 9, 2026): revenue $188.0M (+11%), adj. EBITDA $89.9M (48%),
  // non-GAAP EPS $2.12, GAAP $1.62. Nine-month FCF $249.5M (46%), buybacks $186M.
  // GUIDE: Q4 revenue $191-193M (+9-10%), EPS $2.05-2.12; FY26 revenue $736.9-738.9M,
  // non-GAAP EPS $8.07-8.14, GAAP $6.08-6.15.

  epsCagr: [4, 9, 13],  // base: ~8% revenue on a margin already near its ceiling, plus ~1-2% buyback
  exitPE: [15, 21, 26],  // 21x for an 8% grower with cash worth ~$23 a share; today ~29x
  prob: [25, 50, 25],
  revGrowth: [
    [0.1, 0.05, 0.04, 0.03, 0.03],
    [0.103, 0.09, 0.08, 0.07, 0.07],
    [0.104, 0.12, 0.11, 0.1, 0.1],
  ],
  fcfMargin: [
    [0.41, 0.39, 0.38, 0.37, 0.36],
    [0.42, 0.42, 0.42, 0.42, 0.42],
    [0.43, 0.43, 0.44, 0.44, 0.45],
  ],
  exitMultiple: [11, 15, 19],
  ebitdaProxy: [0.41, 0.46, 0.49],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Platform vendors fold vulnerability management into bundles and growth drops to low single digits. Margins slip as Qualys spends to defend its base. 5-yr target: {target} ({cagr} annualized).',
    'Growth holds in the high single digits on risk management and patching products, with margins already near their ceiling. EPS grows around 9% while the multiple normalizes. 5-yr target: {target} ({cagr} annualized).',
    'Federal wins and automated remediation keep growth in double digits, and the high margin holds. The market keeps paying a premium for that quality. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 78,
    gaapNi: 217,
    buyback: 248,
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC and buyback annualized (est.); net income from the GAAP EPS guide. SBC is ~36% of GAAP net income, ~1.5 amplifier, less ~20 points for buybacks over 3x SBC. Critical.',
  },
  debtSafety: {
    netDebt: -808,
    ebitda: 350,
    fy: 'FY26E',
    note: 'Net cash of about $0.8B and no debt. Adjusted EBITDA est. from nine-month results. Step 1 GREEN.',
  },
});
