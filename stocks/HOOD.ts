import { defineStock } from './defineStock';

export const HOOD = defineStock({
  ticker: 'HOOD',
  name: 'Robinhood Markets',
  sector: 'Retail Brokerage & Fintech',
  themeColor: '#00c805',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 76.64,
  fairPriceRange: '$119.79 avg',  // 32 analysts, MarketBeat, Dec 24 2026
  shares0: 911,  // Q3 2026 diluted average; 900.5M outstanding
  rev25: 4470,  // FY2025A; revGrowth[0] = FY26
  fcfMargin25: 0.363,  // FY2025: FCF $1,623M; swings with customer balances
  taxRate: 0.24,
  cash: 5800,  // Sep 30 2026 corporate cash only; customer cash excluded
  debt: 2660,  // Sep 30 2026 long-term borrowings; funding for customer balances excluded
  beta: 2,  // est.; measured 5Y 2.57
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 2.17,  // TTM GAAP: $1.98B / 911M. FY26 consensus is $2.00 (MarketBeat, Dec 24; was $2.54 before the Q3 miss); Dec forward P/E of 27.4 implies ~$2.67 next year
  rsRating: 54,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // no AI-driven revenue in results
  analystConsensus: { rating: 'Buy', targetAvg: 119.79, numAnalysts: 32, asOf: 'Dec 24, 2026' },  // MarketBeat, after the latest report. Earlier: $57-170, median $138 (Oct)

  // Q3 2026 (reported Oct 27, 2026): revenue $1,424M (+12%): transactions $867M, net
  // interest $415M, other $142M. Diluted EPS $0.51 (-16%), adj. EBITDA $808M (+9%). Platform
  // assets $396B (+19%), net deposits $15.7B, Gold subscribers 5.2M (+34%), funded customers
  // 28.7M (+7%). FY26 adj. opex plus SBC outlook $2.675-2.75B. Crypto revenue fell sharply.
  // FY26 consensus revenue $5.33B; FY27 consensus not found.

  epsCagr: [4, 17, 25],  // Base: year one $2.54 vs ~$2.67 implied, faster at first and slower later
  exitPE: [15, 24, 29],
  prob: [30, 45, 25],
  revGrowth: [
    [0.17, 0.02, 0.05, 0.06, 0.06],
    [0.19, 0.16, 0.14, 0.13, 0.12],
    [0.2, 0.24, 0.2, 0.18, 0.16],
  ],
  fcfMargin: [
    [0.3, 0.27, 0.28, 0.28, 0.28],
    [0.36, 0.38, 0.4, 0.41, 0.42],
    [0.38, 0.42, 0.44, 0.46, 0.47],
  ],
  exitMultiple: [10, 16, 20],
  ebitdaProxy: [0.42, 0.54, 0.6],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.002, 0.008, 0.012],
  bullMaOptVal: false,
  desc: [
    'Retail trading cools, crypto stays weak and lower rates trim interest income just as spending rises. The multiple falls to that of an ordinary broker. 5-yr target: {target} ({cagr} annualized).',
    'Deposits and Gold subscribers keep growing and newer products offset weak crypto fees. Earnings compound in the teens while the multiple eases. 5-yr target: {target} ({cagr} annualized).',
    'Customers move their main accounts over, and retirement, banking and prediction markets scale worldwide. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 351,
    gaapNi: 2072,
    buyback: 959,
    epsBasis: 'GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 50,
    overstatementSource: 'estimated',
    note: 'SBC ~17% of net income, times 4 for a ~6x three-year stock gain, less a buyback offset (~17 pts). Buybacks slowed to $25M in Q3.',
  },
  debtSafety: {
    netDebt: -3140,
    ebitda: 2900,
    fy: 'est. TTM',
    note: 'Corporate cash exceeds corporate borrowings. Customer cash and margin funding are excluded. EBITDA is an estimate.',
  },
});
