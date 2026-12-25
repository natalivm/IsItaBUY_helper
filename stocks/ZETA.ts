import { defineStock } from './defineStock';

export const ZETA = defineStock({
  ticker: 'ZETA',
  name: 'Zeta Global Holdings Corp.',
  sector: 'Software · AI Marketing Cloud',
  themeColor: '#3b5bfd',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 37.25,
  fairPriceRange: '$41.71 avg',  // 15 analysts, MarketBeat, Dec 18 2026
  analystConsensus: { rating: 'Buy', targetAvg: 41.71, numAnalysts: 15, asOf: 'Dec 18, 2026' },  // MarketBeat, 12 Buy / 3 Hold, after the latest report.
  shares0: 280,           // Q3 2026 diluted average 269.9M + ~4% dilution allowance (est.); market cap not cross-checked
  rev25: 1305,            // FY25, derived from the FY26 guide midpoint $1,855M (+42%). revGrowth[0] = FY26
  fcfMargin25: 0.126,     // derived: FY26 FCF guide ~$271M is +64-65%
  taxRate: 0.21,          // est.
  cash: 340.1,            // Sep 30 2026
  debt: 243.9,            // Sep 30 2026 long-term borrowings
  beta: 1.7,              // est.: published beta not found; 5-year weekly beta vs SPY from our candles, shrunk toward 1
  costDebt: 0.06,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',    // AI is part of the product, but AI revenue is not reported separately

  // Q3 2026 (reported Nov 9, 2026), first data review
  // Revenue $492.7M (+46%, ~30% organic excl. Marigold and political). Adj.
  // EBITDA $121.0M (24.6%), GAAP net income $38.3M, EPS $0.14 GAAP / $0.38
  // non-GAAP. 9M FCF $181.2M, SBC $155.1M, buybacks $85.5M. GUIDE (raised): Q4
  // revenue $521-525M (+22-24% organic); FY26 revenue $1,853-1,857M (+27%
  // organic), adj. EBITDA $414-415M, FCF $271M, GAAP EPS $0.22-0.24.
  // FY27 consensus not found: growth from FY27 on is our own estimate.

  revGrowth: [
    [0.42, 0.13, 0.08, 0.06, 0.05],
    [0.42, 0.20, 0.17, 0.15, 0.13],   // FY26 = guide; Marigold leaves the comparison, organic fades from ~23%
    [0.42, 0.25, 0.22, 0.20, 0.18],
  ],
  fcfMargin: [
    [0.146, 0.14, 0.13, 0.13, 0.14],
    [0.146, 0.165, 0.18, 0.19, 0.20],
    [0.146, 0.18, 0.20, 0.22, 0.24],
  ],
  exitMultiple: [8, 14, 18],
  ebitdaProxy: [0.20, 0.27, 0.30],    // FY26 guide 22%, before SBC
  termGrowth: [0.02, 0.025, 0.03],
  prob: [25, 50, 25],

  desc: [
    'Marketing budgets tighten and privacy rules limit the value of the data set. Growth falls back once acquisitions stop adding to it, and the shares trade like an ad agency platform. 5-yr target: {target}, or {cagr} annualized.',
    'Organic growth eases gradually as large brands consolidate marketing tools on Zeta. Cash margins widen with scale, though the high-risk discount rate and stock-based pay absorb part of the benefit. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'AI agents make Zeta the main marketing system for large brands and agencies, so revenue per customer keeps climbing. Growth stays strong and margins approach those of the best software peers. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 206.8,
    gaapNi: 33.2,           // 9M 2026 actual; sbc is 9M $155.1M annualized (est.); buyback is 9M
    buyback: 85.5,
    epsBasis: 'NON_GAAP',
    fy: '9M 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is several times GAAP net income, so the estimate hits its cap. It runs near a tenth of revenue, and buybacks cover only part of it.',
  },

  debtSafety: {
    netDebt: -96.2,
    ebitda: 414.7,          // FY26 adjusted EBITDA guide midpoint (before SBC)
    fy: 'FY26E',
    note: 'Slight net cash on Sep 30 2026, GREEN. About $53M of acquisition-related liabilities are not included in debt.',
  },
});
