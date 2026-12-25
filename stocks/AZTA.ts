import { defineStock } from './defineStock';

export const AZTA = defineStock({
  ticker: 'AZTA',
  name: 'Azenta',
  sector: 'Life Sciences · Sample Management & Genomics',
  themeColor: '#0284c7',
  updatedOn: '12/24',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 50.76,
  fairPriceRange: '$33 - $44',  // STALE: 6 analysts as of Sep 14 2026, before the Q4 print and a ~50% rally; newer targets not found
  analystConsensus: { rating: 'Buy', targetLow: 33, targetMedian: 39.5, targetHigh: 44, numAnalysts: 6 },  // same source and date
  shares0: 43.8,  // 43.81M (stockanalysis, Oct 2026); Q4 diluted average 43.5M
  rev25: 621.7,  // FY26 (Sep 2026) revenue $621.7M; revGrowth[0] = FY27 (guide $648-660M, +5% at midpoint)
  fcfMargin25: 0.044,  // FY26 FCF $27M: OCF $57.5M less capex $30.1M
  taxRate: 0.21,
  cash: 506,  // Sep 30 2026: cash, restricted cash and marketable securities
  debt: 0,  // no borrowings on the balance sheet; $54M shown by data sites is taken as leases
  beta: 1.52,
  costDebt: 0.05,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q4 FY26 (reported Nov 10, 2026)
  // Revenue $167M (+5%, +2% organic): Sample Management $94M (+4% organic),
  // Multiomics $73M (-1% organic). Adjusted EPS $0.28 vs $0.21, adjusted EBITDA
  // $19.4M (11.6% margin vs 13.0%). FY26: revenue $621.7M, adjusted EBITDA
  // $58.3M (9.4%), adjusted EPS $0.48, net loss $167.0M after a $149.1M goodwill
  // impairment. FY27 GUIDE: revenue $648-660M, organic +3-5%, EBITDA margin up
  // 200-250bps, FCF up about 25%. FY27 consensus before the print: revenue
  // $638.8M, EPS $0.55. Bought back 4.4M shares for $118.3M in FY26.
  // DCF because EPS is far below what margin recovery and cash would imply.

  prob: [25, 50, 25],
  revGrowth: [
    [0.042, 0.03, 0.03, 0.03, 0.03],
    [0.052, 0.05, 0.055, 0.055, 0.055],
    [0.06, 0.07, 0.08, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.045, 0.05, 0.055, 0.06, 0.06],
    [0.054, 0.065, 0.08, 0.09, 0.1],
    [0.057, 0.08, 0.1, 0.12, 0.14],
  ],
  exitMultiple: [10, 14, 17],

  desc: [
    'Academic and biotech budgets stay tight, sequencing prices keep falling and the margin program stalls in the low teens. The exit multiple settles at 10x EBITDA, with net cash the main support. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'FY27 lands on guidance, organic growth settles around mid single digits and EBITDA margin climbs to about 17% as automation and storage scale. Free cash flow roughly triples from a low base. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Biopharma outsourcing of sample storage accelerates, gene synthesis investments pay off and margins pass 20%. The market values it like a quality life-science tools name at 17x EBITDA. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.13, 0.17, 0.21],  // FY26 adjusted margin 9.4%, FY27 guide about 11.6%
  bullMaOptVal: false,

  burry: {
    sbc: 12.2,  // FY26 cash flow statement (FY25 $20.9M)
    gaapNi: -167.0,  // FY26 total net loss, incl. $149.1M goodwill impairment and $9.1M discontinued ops
    buyback: 118.3,  // FY26
    epsBasis: 'GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the framework reads 100% by rule. The loss is mostly a non-cash goodwill impairment; SBC itself is only about 2% of revenue and buybacks were many times larger.',
  },

  debtSafety: {
    netDebt: -506,
    ebitda: 58.3,  // FY26 adjusted EBITDA
    fy: 'FY26',
    note: 'Net cash of about $506M and no borrowings (Step 1 GREEN). Some of it is earmarked for buybacks and small deals.',
  },
});
