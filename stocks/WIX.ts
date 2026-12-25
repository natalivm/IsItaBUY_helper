import { defineStock } from './defineStock';

export const WIX = defineStock({
  ticker: 'WIX',
  name: 'Wix.com Ltd.',
  sector: 'Software · Website Building & AI Apps',
  themeColor: '#0c6efc',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 59.17,
  fairPriceRange: '$82.25 avg',  // MarketBeat, Dec 10 2026
  analystConsensus: { rating: 'Hold', targetAvg: 82.25, asOf: 'Dec 10, 2026' },  // MarketBeat, after the latest report. Rating Hold as of Nov 15
  shares0: 44,            // est.: Q3 2026 basic average 42.3M + near-term vesting; period-end count not found. Converts counted in debt
  rev25: 1993,            // est.: 9M 2025 $1,468.8M actual + ~$524M for Q4 2025 (not found). revGrowth[0] = FY26
  fcfMargin25: 0.28,      // est.; 9M 2025 was 28%, before SBC
  taxRate: 0.21,          // est.
  cash: 1045.4,           // Sep 30 2026: cash, deposits and marketable securities
  debt: 1629.7,           // Sep 30 2026: $1,129.6M convertible notes + $500.1M credit facility
  beta: 1.21,             // est.: published beta not found; 5-year weekly beta vs SPY from our candles, shrunk toward 1
  costDebt: 0.05,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 58,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'DISRUPTION_RISK',  // AI site builders attack the core; Base44 is Wix's own answer

  // Q3 2026 (reported Nov 10, 2026), first data review
  // Revenue $570.2M (+13%), bookings $573.0M (+11%), ARR $2.02B (+15%), Base44
  // ARR near $250M. EPS -$0.32 GAAP / $1.42 non-GAAP. 9M FCF $202.1M (vs
  // $417.4M), 9M SBC $161.1M. Spent $1,623.4M on a tender offer in 2026, partly
  // with debt. OUTLOOK: FY26 revenue growth low to mid teens, FCF margin ~16%
  // before one-off costs (cut from high teens); Q4 bookings to lag revenue.
  // SBC is ~8% of market cap a year, so margins below are AFTER SBC (~9.5% of
  // revenue, easing to ~7%) and no further dilution is added to shares0.
  // FY27 consensus not found: growth from FY27 on is our own estimate.

  revGrowth: [
    [0.13, 0.04, 0.01, 0.0, 0.0],
    [0.13, 0.09, 0.07, 0.06, 0.05],
    [0.13, 0.13, 0.12, 0.10, 0.09],
  ],
  fcfMargin: [
    [0.05, 0.04, 0.05, 0.05, 0.05],
    [0.065, 0.07, 0.08, 0.09, 0.10],  // reported ~16% less SBC, rising as AI costs and SBC ease
    [0.07, 0.10, 0.12, 0.14, 0.16],
  ],
  exitMultiple: [7, 10, 13],
  ebitdaProxy: [0.07, 0.13, 0.18],    // after SBC
  termGrowth: [0.0, 0.02, 0.025],
  prob: [25, 50, 25],

  desc: [
    'AI builders make simple websites close to free, and small businesses leave the core platform. Base44 turns out to be a low-margin product, and debt taken on for the tender offer weighs on what is left. 5-yr target: {target}, or {cagr} annualized.',
    'The core business slows to modest growth while Base44 adds revenue at lower margins. Cash flow after stock-based pay recovers part of its recent drop, and the much smaller share count helps each share. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'Base44 becomes a lasting leader in AI app building and brings customers into Wix payments and business tools. AI serving costs fall, margins recover and the smaller share count magnifies the gains. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 214.8,
    gaapNi: -147.5,         // 9M 2026 actual; sbc is 9M $161.1M annualized (est.); buyback is the 2026 tender offer
    buyback: 1623.4,
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the ratio breaks down and is set to its cap. SBC is close to the size of free cash flow, but a very large debt-funded tender offer cut the share count.',
  },

  debtSafety: {
    netDebt: 584.3,
    ebitda: 150,            // est. after SBC; GAAP EBITDA not found
    capexToOcf: 0.05,       // 9M 2026
    // interestCoverage and altmanZ not found, so the panel shows its missing-data caveat
    fy: 'FY26E',
    note: 'Net debt of about $0.6B after borrowing for the tender offer. Leverage is modest on adjusted figures but high once stock-based pay is counted.',
  },
});
