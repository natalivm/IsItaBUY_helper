import { defineStock } from './defineStock';

export const U = defineStock({
  ticker: 'U',
  name: 'Unity Software Inc.',
  sector: 'Software · Game Engine & Advertising',
  themeColor: '#4c5bd4',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 53.49,
  fairPriceRange: '$59.29 avg',  // 22 analysts, MarketBeat, Dec 16 2026
  analystConsensus: { rating: 'Buy', targetAvg: 59.29, numAnalysts: 22, asOf: 'Dec 16, 2026' },  // MarketBeat, 1 Strong Buy / 18 Buy / 3 Hold, after the latest report.
  shares0: 465,           // 443.8M outstanding Sep 30 2026 + ~5% allowance for SBC (est.); converts are counted in debt instead
  rev25: 1850,            // est.: 9M 2025 $1,346.6M actual + ~$504M for Q4 2025 (total not found). revGrowth[0] = FY26 (~$2.37B on Q4 guide)
  fcfMargin25: 0.21,      // 9M 2025 actual
  taxRate: 0.21,          // est.
  cash: 2646.4,           // Sep 30 2026, before the planned payoff of the Nov 2026 convertible notes
  debt: 2238.4,           // Sep 30 2026: convertible notes ($557.5M current, due Nov 15 2026)
  beta: 1.96,             // est.: published beta not found; 5-year weekly beta vs SPY from our candles, shrunk toward 1
  costDebt: 0.04,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 95,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',    // Vector is an AI ad model, but it is Unity's own product and not broad AI demand

  // Q3 2026 (reported Nov 5, 2026), first data review
  // Revenue $622.1M (+32%); strategic $596.6M (+59%): Grow $431.5M (+90%),
  // Create $165.1M (+11%). Vector +126%. Adj. EBITDA $256.6M (41% margin). GAAP
  // net income $121.6M, EPS $0.25; adjusted $0.44. 9M FCF $488.1M (29%), 9M GAAP
  // loss $248.0M after a $278.7M impairment. Supersonic sold, ironSource ads shut.
  // GUIDE: Q4 strategic revenue $683-691M (+65-67%), adj. EBITDA $290-295M.
  // FY27 consensus not found: growth from FY27 on is our own estimate.

  revGrowth: [
    [0.28, 0.17, 0.05, 0.04, 0.03],   // Bear: Q4 run-rate alone gives ~+16% in FY27, then stalls
    [0.28, 0.28, 0.18, 0.14, 0.11],   // Base: ~6% sequential growth through FY27, then fades
    [0.28, 0.38, 0.25, 0.20, 0.16],
  ],
  fcfMargin: [
    [0.29, 0.25, 0.23, 0.22, 0.22],
    [0.30, 0.31, 0.32, 0.33, 0.34],
    [0.30, 0.34, 0.36, 0.38, 0.39],
  ],
  exitMultiple: [9, 15, 19],
  ebitdaProxy: [0.32, 0.42, 0.47],    // adj. EBITDA margin already 41%, before SBC
  termGrowth: [0.02, 0.025, 0.03],
  prob: [25, 50, 25],

  desc: [
    'Vector loses its edge as AppLovin and Meta respond, and ad budgets move quickly. The game engine grows slowly and AI tools lower the barrier to making games without it. 5-yr target: {target}, or {cagr} annualized.',
    'Vector keeps gaining share through next year and then slows to the pace of a mature ad network. Margins hold at a high level and the engine adds steady subscription growth. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Engine data gives Vector a lasting targeting advantage, and in-game purchases open a second growth line. Unity takes a much larger share of mobile advertising at rising margins. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 293,
    gaapNi: -248,           // 9M 2026 actual; sbc is 9M $219.9M annualized (est.)
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss over nine months, mostly from a one-time impairment, so the ratio is set to its cap. SBC is falling and Q3 was GAAP profitable. No buybacks are reported.',
  },

  debtSafety: {
    netDebt: -408,
    ebitda: 847.6,          // est. FY26 adjusted EBITDA: 9M $555.1M + Q4 guide midpoint
    fy: 'FY26E',
    note: 'Net cash of about $0.4B on Sep 30 2026, GREEN. Both cash and debt fall once the November 2026 convertible notes are repaid.',
  },
});
