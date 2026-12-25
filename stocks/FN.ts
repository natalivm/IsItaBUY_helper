import { defineStock } from './defineStock';

export const FN = defineStock({
  ticker: 'FN',
  name: 'Fabrinet',
  sector: 'Optical Contract Manufacturing',
  themeColor: '#16a34a',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 348.47,
  fairPriceRange: '$548.88 avg',  // 10 analysts, MarketBeat, Dec 4 2026
  shares0: 35.72,  // stockanalysis, Dec 24 2026
  rev25: 4640,  // FY2026 (Jun 2026); revGrowth[0] = FY2027
  fcfMargin25: -0.01,  // est.; TTM Sep 2026 FCF is -$190M
  taxRate: 0.08,  // est.
  cash: 755.75,  // cash + short-term investments, Sep 25 2026
  debt: 78.3,
  beta: 1.36,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',  // contract manufacturer: thin FCF margin during expansion
  baseEps: 18.23,  // FY27E consensus from Oct 2026; Q1 ($4.34) plus the Q2 guide ($4.85) already run above it. FY28E $21.94 (+20%)
  rsRating: 49,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // optical demand is strong, but the release does not split out AI

  // Q1 FY27 (reported Nov 2, 2026): revenue $1.47B (+51%). Non-GAAP EPS $4.34
  // vs $2.92; GAAP $2.86 after a $19.9M Pillar Two tax provision and a $21.5M
  // securities revaluation. Non-GAAP operating margin 10.8%. OCF $21M, capex
  // $159M, buyback $29M. Q2 GUIDE: revenue $1.60-1.65B, non-GAAP EPS $4.77-4.92.

  analystConsensus: { rating: 'Buy', targetAvg: 548.88, numAnalysts: 10, asOf: 'Dec 4, 2026' },  // MarketBeat, 1 Strong Buy / 6 Buy / 3 Hold, after the latest report. Before it: $431-800, median $739
  epsCagr: [2, 13, 19],  // Base: ~+20% in FY28, fading to high single digits
  exitPE: [13, 18, 24],  // a premium to ordinary contract manufacturers, below optics designers
  prob: [25, 50, 25],
  // Base FY27 ~$6.36B: H1 guide run-rate, above the older $6.11B consensus
  revGrowth: [
    [0.33, 0.08, -0.05, 0.03, 0.04],
    [0.37, 0.2, 0.13, 0.1, 0.08],
    [0.4, 0.27, 0.18, 0.14, 0.1],
  ],
  // est.
  fcfMargin: [
    [-0.02, 0.02, 0.05, 0.05, 0.05],
    [-0.01, 0.03, 0.05, 0.06, 0.07],
    [0, 0.04, 0.06, 0.075, 0.08],
  ],
  exitMultiple: [8, 12, 16],
  ebitdaProxy: [0.1, 0.12, 0.13],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.005, 0.01],
  nextEarningsOn: '2027-02-01',  // stockanalysis.com, Dec 24 2026
  bullMaOptVal: false,

  desc: [
    'A major customer dual-sources or cuts orders just after new buildings open. Growth stops, thin margins slip, and the shares are valued like an ordinary contract manufacturer. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Optical demand stays strong for two more years and then normalizes. New capacity fills, operating margin holds near today\'s level, and cash flow recovers as the build ends. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Fabrinet keeps winning optical and computing programs, fills its new campus quickly and buys back stock. The market keeps a premium multiple on steady execution. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 45,  // est.: $11.2M in Q1 FY27 x 4
    gaapNi: 480.6,  // TTM Sep 2026
    buyback: 29.1,  // Q1 FY27 only; annual figure not found
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q1 FY27',
    overstatementPct: 15,
    overstatementSource: 'estimated',
    note: 'SBC is ~9% of GAAP profit; ~1.5x amplifier on a stock up ~1.8x in three years gives ~15%. The share count is about flat.',
  },
  debtSafety: {
    netDebt: -677.45,
    ebitda: 590,  // TTM
    fy: 'TTM Q1 FY27',
    note: 'Net cash of ~$0.68B. Step 1 GREEN, even while free cash flow is negative during the capacity build.',
  },
});
