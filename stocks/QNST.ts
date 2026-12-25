import { defineStock } from './defineStock';

export const QNST = defineStock({
  ticker: 'QNST',
  name: 'QuinStreet',
  sector: 'Performance Marketing · Financial & Home Services',
  themeColor: '#ea580c',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 20.99,
  fairPriceRange: '$23.20 avg',  // 5 analysts, MarketBeat, Dec 24 2026 (after Q1); Stephens $22. Full range not found
  analystConsensus: { rating: 'Buy', targetAvg: 23.2, numAnalysts: 5, asOf: 'Dec 24, 2026' },  // MarketBeat, after the latest report. Before it: $21-24, median $23
  shares0: 57.29,  // stockanalysis, Dec 2026; Q1 diluted average 58.85M
  rev25: 1293,  // FY26 (Jun 2026) revenue ~$1.29B; revGrowth[0] = FY27 (guide raised to $1.5-1.6B, +20% at midpoint, partly the HomeBuddy acquisition)
  fcfMargin25: 0.093,  // TTM FCF $132.6M on $1.42B (Dec 2026)
  taxRate: 0.25,
  cash: 141.5,  // Sep 30 2026
  debt: 70,  // Sep 30 2026; excludes $81.2M of post-closing acquisition payments still owed
  beta: 0.81,
  costDebt: 0.07,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.59,  // FY27E adjusted consensus $1.59 (1.44-1.70), dated Oct 2026, BEFORE the raised guide; Q1 alone was $0.50. FY28E $1.87 (+17.6%); FY26A $1.27
  rsRating: 95,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q1 FY27 (quarter to Sep 30, reported Nov 4, 2026)
  // Record revenue $416.7M (+46%): Financial Services $271.0M (+31%), Home
  // Services $145.7M (+86%, with HomeBuddy). Adjusted EPS $0.50 vs $0.22, GAAP
  // $0.29 vs $0.08, adjusted EBITDA $42.7M (10.2% margin vs 7.2%). GUIDE raised:
  // FY27 revenue $1.5-1.6B, adjusted EBITDA $155-165M; Q2 revenue $360-380M,
  // EBITDA $32-33M. A forward P/E of 16.4x on one data site implies EPS nearer
  // $1.20, so estimate bases differ; $1.59 is the figure published as adjusted consensus.
  // Street after the print (Dec 24): Moderate Buy (5), average target $23.20. Q1
  // beat the $0.39 consensus by $0.11. MarketBeat's $1.09 for the year is on a
  // different basis (two more quarters like Q1 would exceed it), so it is not used.

  epsCagr: [-3, 9, 14],  // FY28 consensus is +17.6%, then a fade from 8% to 5%, as carrier ad budgets are cyclical
  exitPE: [9, 13, 16],  // ~13x today; adjusted EPS leaves out ~$44M/yr of SBC, so 13x is already near 20x on GAAP-like earnings
  prob: [25, 50, 25],
  revGrowth: [
    [0.16, -0.05, -0.03, 0.03, 0.04],
    [0.2, 0.085, 0.07, 0.06, 0.06],
    [0.22, 0.13, 0.12, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.06, 0.04, 0.04, 0.045, 0.045],
    [0.075, 0.075, 0.08, 0.08, 0.08],
    [0.085, 0.09, 0.095, 0.1, 0.1],
  ],
  exitMultiple: [5, 8, 10],

  desc: [
    'Auto insurers cut marketing as pricing softens, and AI search diverts the traffic it buys. EPS shrinks about 3% a year from the FY27 level and the multiple drops to 9x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Insurance demand stays healthy through FY28 and then grows modestly, while home services adds a second engine. EPS compounds at about 9% and the multiple holds near 13x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Carriers shift more budget to performance channels, HomeBuddy scales nationally and margins expand. EPS compounds at about 14% with a 16x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0.005, 0.01],
  ebitdaProxy: [0.06, 0.105, 0.125],
  bullMaOptVal: false,

  burry: {
    sbc: 44,  // est. annualized from $11.0M in Q1
    gaapNi: 60,  // est. FY27 from $17.0M in Q1 and softer guided quarters; TTM $93.7M looks lifted by a one-off
    buyback: 0,  // none in Q1 FY27
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is about 73% of estimated GAAP net income with a 1.5x amplifier and no current buyback, which caps the estimate at 100%. Adjusted EPS leaves it out. Tragic.',
  },

  debtSafety: {
    netDebt: -71.5,
    ebitda: 160,  // FY27 adjusted EBITDA guide midpoint
    fy: 'FY27E',
    note: 'Net cash of about $72M on borrowings alone (Step 1 GREEN). Counting $81M of acquisition payments still owed, it is roughly break-even.',
  },
});
