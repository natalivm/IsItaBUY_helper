import { defineStock } from './defineStock';

export const COIN = defineStock({
  ticker: 'COIN',
  name: 'Coinbase Global',
  sector: 'Crypto Exchange & Financial Services',
  themeColor: '#0052ff',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 101.72,
  fairPriceRange: '$110 - $280, median $186',  // 39 analysts, stockanalysis.com, Dec 2026
  shares0: 285,  // 264.8M outstanding + ~8% est. for RSUs, options and converts
  rev25: 6880,  // FY2025A; revGrowth[0] = FY26
  fcfMargin25: 0.353,  // FY2025: FCF $2,426M, before SBC
  taxRate: 0.22,
  cash: 8820,  // corporate cash (stockanalysis); customer funds and crypto investments excluded
  debt: 6890,  // corporate borrowings, mostly notes
  beta: 2,  // est.; measured 5Y 3.41
  costDebt: 0.03,  // est.; low-coupon notes
  modelType: 'DCF_ADVANCED',
  rsRating: 21,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // no AI-driven revenue in results
  analystConsensus: { rating: 'Buy', targetLow: 110, targetMedian: 186, targetHigh: 280, numAnalysts: 39 },  // stockanalysis.com, Dec 6 2026

  // Q3 2026 (reported Oct 29, 2026): total revenue $1,215.6M (-35%), transaction $590.2M
  // (-44%), subscription and services $570.2M (-20%). GAAP net income $718.7M came mainly
  // from crypto investment gains; adj. net income $77.7M, adj. EBITDA $332.9M. Q4 guide:
  // subscription and services $550-630M, adj. expenses $1,007-1,157M; transaction revenue
  // ~$165M through Oct 25. FY26 consensus revenue $5.16B, EPS -$0.27; FY27 consensus not
  // found (forward P/E of 62.9 implies ~$1.55). Bitcoin fell to about $46,500 in late
  // December, so base 2027 revenue is flat. DCF because adj. EPS is near zero. FCF margins
  // are set after an est. SBC charge, well below the reported 26%.

  prob: [30, 45, 25],
  revGrowth: [
    [-0.26, -0.15, 0.08, 0.05, 0.05],
    [-0.25, 0, 0.18, 0.15, 0.12],
    [-0.24, 0.15, 0.25, 0.18, 0.14],
  ],
  fcfMargin: [
    [0.08, 0.05, 0.09, 0.12, 0.13],
    [0.12, 0.12, 0.18, 0.22, 0.24],
    [0.14, 0.2, 0.26, 0.28, 0.3],
  ],
  exitMultiple: [11, 15, 19],
  ebitdaProxy: [0.2, 0.32, 0.4],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'The crypto downturn lasts, fees keep compressing and lower rates shrink stablecoin income. Costs fall more slowly than revenue. 5-yr target: {target} ({cagr} annualized).',
    'Volumes stay weak through 2027 and then recover in a normal crypto cycle, with subscriptions and stablecoin income softening the swings. 5-yr target: {target} ({cagr} annualized).',
    'A new crypto upcycle arrives alongside growth in derivatives, prediction markets and stablecoin payments, and margins rebuild. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 939,
    gaapNi: -988,
    buyback: 2459,
    epsBasis: 'GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is ~15% of revenue. $2.5B of buybacks covered it over the year, but the TTM GAAP result is a loss on crypto marks: 100% placeholder.',
  },
  debtSafety: {
    netDebt: -1930,
    ebitda: 272,
    fy: 'TTM Q3 2026',
    note: 'Corporate cash exceeds borrowings, so net cash. Customer assets are excluded.',
  },
});
