import { defineStock } from './defineStock';

export const RPRX = defineStock({
  ticker: 'RPRX',
  name: 'Royalty Pharma',
  sector: 'Healthcare · Drug Royalties',
  themeColor: '#1f3a68',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 67.37,
  fairPriceRange: '$65.00 avg',  // MarketBeat consensus, Dec 5 2026; another source had $72 on Nov 8
  shares0: 573.6,  // stockanalysis, Nov 2026, Class A plus B; the release cites 557M diluted Class A
  rev25: 3250,  // est. FY2025 Portfolio Receipts, backed out of the 2026 guide at ~8% growth. GAAP revenue was $2.38B; revGrowth[0] = FY26
  fcfMargin25: 0.77,  // FY2025 operating cash flow $2.49B, before royalty purchases
  taxRate: 0.0,  // est.: pays almost no corporate tax
  cash: 514,  // Sep 30 2026
  debt: 8800,  // Sep 30 2026 principal
  beta: 0.36,
  costDebt: 0.042,  // est.: ~$355M interest
  modelType: 'EPS_PE',
  baseEps: 5.32,  // FY26E adjusted consensus (Oct 2026, before the guidance raise); FY27E $5.80 (+9%). GAAP EPS is distorted by royalty accounting
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Portfolio Receipts $890M (+9%), Adjusted EBITDA $840M (+8%), Portfolio Cash
  // Flow $673M (+2%). GAAP net income $267M consolidated. GUIDE 2026 raised:
  // Portfolio Receipts $3,500-3,550M (was $3,400-3,500M), operating costs 5.5-6.0%
  // of receipts, interest $350-360M. 9M operating cash flow $2,133M; buybacks
  // $183M. Royalty purchases ran at ~$2.4B TTM to June, which is most of the cash
  // flow: growth has to be bought. FCF margins below are before those purchases.

  analystConsensus: { rating: 'Buy', targetLow: 61, targetMedian: 66, targetHigh: 70, numAnalysts: 8, asOf: 'Oct 12, 2026' },  // before the latest report. After it: average $65.00 (MarketBeat, Dec 5), rating not found
  epsCagr: [3, 8, 12],  // Base: ~+9% in FY27 per consensus, then slightly slower
  exitPE: [8.5, 11.5, 13.5],  // ~11.6x forward today; a finance-like royalty book stays near there
  prob: [25, 50, 25],
  revGrowth: [
    [0.075, 0.03, 0.02, 0.01, 0.01],  // Bear: expiries outpace new deals
    [0.085, 0.08, 0.07, 0.06, 0.06],
    [0.09, 0.11, 0.1, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.82, 0.8, 0.79, 0.78, 0.77],
    [0.83, 0.83, 0.83, 0.83, 0.83],
    [0.84, 0.84, 0.85, 0.85, 0.85],
  ],
  exitMultiple: [8, 11, 13],
  desc: [
    'Older royalties expire, competition for new deals pushes returns down, and higher borrowing costs narrow the spread. Adjusted EPS grows about 3% a year and the multiple falls to 8.5x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Royalty Pharma keeps reinvesting most of its cash in new royalties at sensible returns, so receipts grow a little faster than expiries remove them. Adjusted EPS grows about 8% a year and the multiple stays near 11.5x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Biotech funding needs send a run of large deals its way, and several development-stage royalties reach the market. Adjusted EPS compounds about 12% and the multiple rises to 13.5x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.0, 0.02, 0.025],
  bbRate: [0.0, 0.01, 0.015],
  ebitdaProxy: [0.9, 0.93, 0.94],
  bullMaOptVal: false,
  burry: {
    sbc: 428,  // TTM Jun 2026; $105M in Q3
    gaapNi: 672,  // TTM Sep 2026, attributable
    buyback: 322,  // TTM Jun 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is ~64% of attributable GAAP net income since the manager was brought in-house, ~2.5x amplified: capped at 100%. Adjusted EPS leaves it out.',
  },
  debtSafety: {
    netDebt: 8286,
    ebitda: 3300,  // est. adjusted, from the 2026 guide; GAAP EBITDA is $1.69B
    capexToOcf: 0,
    interestCoverage: 4.5,
    altmanZ: 1.93,
    fy: 'TTM Q3 2026',
    note: '~2.5x adjusted EBITDA. RED by rule on interest cover and Altman Z, though contracted royalty income makes the debt safer than the score suggests.',
  },
});
