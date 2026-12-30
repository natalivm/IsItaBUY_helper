import { defineStock } from './defineStock';

export const CRCL = defineStock({
  ticker: 'CRCL',
  name: 'Circle Internet Group',
  sector: 'Stablecoins & Payments Infrastructure',
  themeColor: '#3e73c4',
  updatedOn: '12/30',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 45.03,
  fairPriceRange: '$81.05 avg',  // 25 analysts, MarketBeat, Dec 21 2026
  shares0: 256.6,  // 237.1M Class A + 19.1M Class B; options and RSUs would add more
  rev25: 2750,  // FY2025A total revenue and reserve income; revGrowth[0] = FY26
  fcfMargin25: 0.193,  // FY2025: FCF $530M
  taxRate: 0.24,
  cash: 1700,  // Sep 30 2026 corporate cash; $1.02B of corporate-held stablecoins and all reserves excluded
  debt: 17,  // TTM statistics page; no converts left
  beta: 2,  // est.; listed under two years
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 1.15,  // FY2026E non-GAAP consensus, Oct 2026 (range $0.94-1.92). FY27 not found; Nov forward P/E of 44.9 implies ~$1.10
  rsRating: 33,  // estimated by rs_rating.py, 2026-12-28
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI-driven revenue in results
  analystConsensus: { rating: 'Hold', targetAvg: 81.05, targetLow: 34, targetHigh: 140, numAnalysts: 25, asOf: 'Dec 21, 2026' },  // MarketBeat, 2 Strong Buy / 10 Buy / 11 Hold / 2 Sell, after the latest report (KBW cut to $50 on Dec 23 is not in it). Before it: $37-243, median $100.91

  // Q3 2026 (reported Nov 4, 2026): revenue and reserve income $865M (+17%), reserve income
  // $658M (-8%), other revenue $207M of which $182M was the ARC token presale. RLDC margin
  // 52%, net income $226M, adj. EBITDA $317M. USDC $73.9B at period end, flat year on year;
  // reserve return 3.5%, down 61 bps. FY26 guide: other revenue $310-330M, RLDC margin
  // 41.7-43.7%, adj. opex $570-585M. Presale income is not treated as recurring.

  epsCagr: [3, 16, 28],  // flat start, then USDC growth partly offset by lower rates
  exitPE: [15, 24, 30],
  prob: [30, 45, 25],
  revGrowth: [
    [0.09, -0.03, 0.05, 0.05, 0.05],
    [0.1, 0.05, 0.15, 0.16, 0.15],
    [0.12, 0.18, 0.25, 0.24, 0.22],
  ],
  fcfMargin: [
    [0.14, 0.13, 0.13, 0.13, 0.13],
    [0.18, 0.17, 0.18, 0.2, 0.21],
    [0.2, 0.21, 0.24, 0.26, 0.28],
  ],
  exitMultiple: [9, 14, 18],
  ebitdaProxy: [0.14, 0.22, 0.28],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,
  desc: [
    'Falling rates cut reserve income while USDC stays flat and banks launch rival tokens. Distribution partners keep most of the economics. 5-yr target: {target} ({cagr} annualized).',
    'USDC grows again after a flat year, well below the pace management targets, and lower yields absorb part of the benefit. Payments and network fees add a little. 5-yr target: {target} ({cagr} annualized).',
    'Stablecoins become everyday payment rails, USDC keeps its regulated lead and fee income reduces rate dependence. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 224,
    gaapNi: 451,
    buyback: 297,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 70,
    overstatementSource: 'estimated',
    note: 'SBC is ~50% of GAAP net income; x1.5 amplifier less a small buyback offset. SBC is falling after the IPO-year spike ($563M in FY25).',
  },
  debtSafety: {
    netDebt: -1683,
    ebitda: 360,
    fy: 'TTM Q3 2026',
    note: 'Practically no debt. USDC reserves back customer tokens and are not counted as corporate cash.',
  },
});
