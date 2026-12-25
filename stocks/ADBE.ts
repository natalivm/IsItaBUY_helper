import { defineStock } from './defineStock';

export const ADBE = defineStock({
  ticker: 'ADBE',
  name: 'Adobe',
  sector: 'Software · Creative & Digital Experience',
  themeColor: '#fa0f00',
  updatedOn: '12/24',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 209.3,
  fairPriceRange: '$237.96 avg',  // 34 analysts, MarketBeat, Dec 16 2026
  analystConsensus: { rating: 'Hold', targetAvg: 237.96, numAnalysts: 34, asOf: 'Dec 16, 2026' },  // MarketBeat, 6 Buy / 22 Hold / 6 Sell, after the latest report.
  shares0: 380,  // Q1 FY27 guided diluted count; period-end count and market cap not verified
  rev25: 26642,  // FY26A (Nov 27 2026); revGrowth[0] = FY27 (guide $27.9-28.1B, +5%)
  fcfMargin25: 0.385,  // est.: FY26 OCF $10.45B less ~$0.2B capex
  taxRate: 0.185,  // est.
  cash: 5947,  // cash + short-term investments, Nov 27 2026
  debt: 6092,
  beta: 1.27,  // from an undated page, treat as approximate
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 28.1,  // FY27 non-GAAP guide midpoint ($28.00-28.20) vs FY26A $24.52 (+15%). GAAP guide $21.25-21.45. FY28E not found
  rsRating: 57,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'DISRUPTION_RISK',  // ARR growth guided to slow from 9.5% to ~3%

  // Q4 FY26 (reported Dec 2026), first data review
  // Q4 revenue $6,866M (+11%), non-GAAP EPS $6.38, GAAP $4.80. FY26: revenue
  // $26,642M (+12%), GAAP NI $7,293M, OCF $10.45B, ARR $28.10B (+9.5%).
  // FY27 GUIDE: revenue $27.9-28.1B, non-GAAP EPS $28.00-28.20, ARR growth only
  // ~3%, OCF ~$11B, diluted shares ~365M (399M in FY26). Q1: revenue
  // $7.30-7.35B, non-GAAP EPS $7.30-7.35. Buybacks drive most EPS growth.

  epsCagr: [-6, 7, 10],  // Base: flat to slightly falling profit, with share count shrinking ~7-8%/yr
  exitPE: [6, 9, 13],  // ~7.4x today (~10x GAAP); base stays a distressed-software multiple
  prob: [25, 50, 25],
  revGrowth: [
    [0.04, -0.03, -0.06, -0.06, -0.05],
    [0.05, 0.02, 0.01, 0.01, 0.01],
    [0.06, 0.06, 0.06, 0.06, 0.06],
  ],
  fcfMargin: [
    [0.36, 0.31, 0.27, 0.25, 0.24],
    [0.38, 0.37, 0.36, 0.35, 0.35],
    [0.39, 0.39, 0.39, 0.4, 0.4],
  ],
  exitMultiple: [4, 7, 10],
  desc: [
    'AI tools replace seats and ARR begins to shrink soon after the guided slowdown. Buybacks cannot offset falling profit, EPS declines ~6% a year and the multiple drops to 6x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'ARR growth stays very low and profit is roughly flat, but large repurchases at a depressed price keep EPS compounding at ~7%. The multiple stays low at 9x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Firefly and new pricing return growth to a mid single digit pace and disruption fears ease. EPS compounds at ~10% and the multiple recovers to 13x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.33, 0.43, 0.47],
  bullMaOptVal: false,

  burry: {
    sbc: 2117,              // FY26 stock-based and deferred compensation
    gaapNi: 7293,
    buyback: 8400,          // est.: 34.2M shares at the Q4 average price (~$247); dollar total not found
    fy: 'FY26',
    epsBasis: 'NON_GAAP',
    overstatementPct: 25,
    overstatementSource: 'estimated',
    note: 'SBC is ~29% of GAAP net income. A ~1.5x amplifier (conservative, since the stock has fallen) less the full 20-point buyback offset gives ~25%. OK tier.',
  },

  debtSafety: {
    netDebt: 145,
    ebitda: 10340,          // est.: operating income $9,428M + D&A ~$0.9B
    fy: 'FY26',
    note: 'Net debt is close to zero (well under 0.1x EBITDA). Step 2 GREEN.',
  },
});
