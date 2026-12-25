import { defineStock } from './defineStock';

export const GDYN = defineStock({
  ticker: 'GDYN',
  name: 'Grid Dynamics Holdings, Inc.',
  sector: 'IT Services · AI & Digital Engineering',
  themeColor: '#0f62ac',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 15.37,
  fairPriceRange: '$12.83 avg',  // 6 analysts, MarketBeat, Dec 18 2026
  analystConsensus: { rating: 'Buy', targetAvg: 12.83, numAnalysts: 6, asOf: 'Dec 18, 2026' },  // MarketBeat, 5 Buy / 1 Hold, after the latest report.
  shares0: 82.5,          // Q4 2026 diluted guide 82-83M; market cap not cross-checked
  rev25: 412,             // est.: 9M 2025 $305.7M actual + ~$106M for Q4 2025 (not found). revGrowth[0] = FY26 (~$441M on Q4 guide)
  fcfMargin25: 0.07,      // est., not found
  taxRate: 0.25,          // est.
  cash: 304.3,            // Sep 30 2026
  debt: 0,                // no borrowings line on the balance sheet
  beta: 1.3,              // est.: published beta not found; 5-year weekly beta vs SPY from our candles, shrunk toward 1
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 0.54,          // est. FY26 non-GAAP: 9M actual $0.37 + ~$0.17 for Q4 (EBITDA guide just below Q3). Consensus not found
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',   // AI is 31% of reported revenue and grew over 45% for three straight quarters

  // Q3 2026 (reported Oct 29, 2026), first data review
  // Revenue $114.3M (+9.7%, +5.7% QoQ), AI 31% of revenue. Non-GAAP EBITDA
  // $22.9M (20.0% margin vs 12.2%), EPS $0.18 non-GAAP / $0.08 GAAP. 9M
  // revenue $326.6M (+6.8%), OCF $30.5M, SBC $18.2M, buybacks $35.5M.
  // GUIDE: Q4 revenue $113.5-115.5M (flat QoQ), non-GAAP EBITDA $20-22M.

  epsCagr: [5, 16, 22],   // Base: Q3's $0.18 run-rate alone puts FY27 ~30% above FY26, then ~13%/yr
  exitPE: [12, 18, 22],   // ~28x now; 18x is a normal multiple for a growing mid-size IT services firm

  revGrowth: [
    [0.07, 0.04, 0.03, 0.03, 0.03],
    [0.07, 0.10, 0.10, 0.09, 0.09],
    [0.07, 0.15, 0.15, 0.14, 0.13],
  ],
  fcfMargin: [
    [0.08, 0.08, 0.07, 0.07, 0.07],
    [0.09, 0.11, 0.12, 0.12, 0.13],
    [0.09, 0.13, 0.14, 0.15, 0.16],
  ],
  exitMultiple: [7, 11, 14],
  ebitdaProxy: [0.14, 0.20, 0.22],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  prob: [25, 50, 25],

  desc: [
    'AI coding tools shrink project sizes faster than they create new work, and clients insist on sharing the savings. Margins slip back and the shares trade like an ordinary outsourcer. 5-yr target: {target}, or {cagr} annualized.',
    'AI projects keep growing faster than traditional work and lift the total to about ten percent growth. Most of the recent margin step-up holds, while the multiple returns to a normal services level. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Outcome-based AI delivery separates revenue from headcount, so margins keep rising. Large enterprise clients expand and the cash balance funds useful acquisitions. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 24.3,
    gaapNi: 7.5,            // 9M 2026 actual; sbc is 9M $18.2M annualized (est.); buyback is 9M
    buyback: 35.5,
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is more than twice GAAP net income over nine months, so the estimate hits its cap. SBC is falling and buybacks now exceed it.',
  },

  debtSafety: {
    netDebt: -304.3,
    ebitda: 71.1,           // est. FY26 non-GAAP EBITDA: 9M $50.1M + Q4 guide midpoint
    fy: 'FY26E',
    note: 'Net cash of about $0.3B with no borrowings line, GREEN. Cash is roughly a quarter of the market value.',
  },
});
