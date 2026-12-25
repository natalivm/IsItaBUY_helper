import { defineStock } from './defineStock';

export const LIVN = defineStock({
  ticker: 'LIVN',
  name: 'LivaNova',
  sector: 'Medical Devices · Cardiopulmonary & Neuromodulation',
  themeColor: '#0f766e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 96.04,
  fairPriceRange: '$101.89 avg',  // 11 analysts, MarketBeat, Dec 22 2026
  analystConsensus: { rating: 'Buy', targetAvg: 101.89, numAnalysts: 11, asOf: 'Dec 22, 2026' },  // MarketBeat, 9 Buy / 2 Hold, after the latest report. Before it: $75-100, median $91.50
  shares0: 55.1,  // Oct 2026; diluted ~56M
  rev25: 1387,  // FY2025A ~$1.39B; revGrowth[0] = FY26 (guide +9-10% constant currency, ~+1% FX)
  fcfMargin25: 0.125,  // $173M FCF
  taxRate: 0.22,  // est.
  cash: 563.5,  // Sep 30 2026
  debt: 299.1,  // Sep 30 2026; excludes the $383.6M SNIA environmental liability
  beta: 0.88,
  costDebt: 0.06,
  modelType: 'EPS_PE',
  baseEps: 4.45,  // FY26 adjusted EPS guide midpoint ($4.40-4.50); consensus was $4.36 before the raise, FY27E $4.68 (+7%)
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Revenue $393.1M (+9.9%): cardiopulmonary $225.3M (+10.9%), neuromodulation
  // $166.1M (+11.1%). Adjusted EPS $1.23 (vs $1.11), GAAP $0.11. Adjusted
  // operating income $92.3M. GUIDE RAISED: revenue +9-10% constant currency
  // (from 8-9%), adjusted EPS $4.40-4.50 (from $4.30-4.40), adjusted FCF
  // $140-160M unchanged. Sleep apnea therapy gets its own CPT codes on Jan 1
  // 2028. SNIA: $383.6M environmental liability (~$7/share) still to be settled,
  // which would use most of the cash.

  epsCagr: [4, 10, 14],  // Base: ~7-8% sales growth plus some margin gain, and sleep apnea from 2028
  exitPE: [13, 19, 23],  // mid-size device company growing high single digits
  prob: [25, 50, 25],
  revGrowth: [
    [0.095, 0.05, 0.04, 0.03, 0.03],
    [0.105, 0.075, 0.075, 0.08, 0.075],
    [0.11, 0.1, 0.1, 0.11, 0.1],
  ],
  fcfMargin: [
    [0.1, 0.1, 0.1, 0.1, 0.1],
    [0.1, 0.12, 0.13, 0.14, 0.15],
    [0.11, 0.14, 0.16, 0.17, 0.18],
  ],
  exitMultiple: [8, 12, 15],
  ebitdaProxy: [0.2, 0.25, 0.28],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0, 0.005],
  bullMaOptVal: false,

  desc: [
    'The heart-lung machine upgrade cycle ends, oxygenator supply from rivals returns and epilepsy growth fades. The sleep apnea launch costs more than it earns, and the SNIA bill uses up the cash. 5-yr target: {target} ({cagr} annualized).',
    'Oxygenators keep taking share as new capacity opens and epilepsy implants grow modestly on better reimbursement. Sleep apnea begins to contribute after the new billing codes start, and margins edge higher. 5-yr target: {target} ({cagr} annualized).',
    'Sleep apnea becomes a real third business against a single entrenched rival, while cardiopulmonary keeps its share gains. The SNIA liability is settled for no more than is reserved. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 54,  // est.: 9M $39.7M + Q4 ~$14.6M
    gaapNi: 200,  // est. FY26: 9M $165.2M + ~$35M
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 40,
    overstatementSource: 'estimated',
    note: 'SBC is about 27% of GAAP net income, scaled 1.5x for a stock that has nearly doubled in three years, with no buyback to offset it. Critical by the repo thresholds.',
  },
  debtSafety: {
    netDebt: -264.4,
    ebitda: 260,  // TTM Jun 30 2026
    fy: 'TTM Q2 2026',
    note: 'Net cash on borrowings, so GREEN, but the $383.6M SNIA environmental liability is not counted here. Including it, the company would be in modest net debt.',
  },
});
