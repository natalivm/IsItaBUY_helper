import { defineStock } from './defineStock';

export const TEM = defineStock({
  ticker: 'TEM',
  name: 'Tempus AI',
  sector: 'Precision Medicine · AI Diagnostics & Data',
  themeColor: '#f97316',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 66.57,
  fairPriceRange: '$35 - $100',  // 20 analysts, stockanalysis, Oct 27 2026 (before Q3; average was $89.56 on Nov 22)
  analystConsensus: { rating: 'Buy', targetLow: 35, targetMedian: 75, targetHigh: 100, numAnalysts: 20 },  // stockanalysis.com, same date
  shares0: 206,  // 182.2M + ~14.4M issued for Personalis (Dec 1) + ~5% est. for RSUs and future issuance
  rev25: 1272,  // FY2025A; revGrowth[0] = FY26 (guide $1,600-1,605M, plus one month of Personalis)
  fcfMargin25: -0.19,  // -$239M FCF
  taxRate: 0.21,
  cash: 639,  // est. pro forma: $854.4M at Sep 30 2026 - ~$600M for Personalis + $385M new term loan
  debt: 1815,  // est. pro forma: $1,430M incl. converts and leases + $385M term loan
  beta: 1.6,  // est.: published 3.61 is inflated by a short, volatile history
  costDebt: 0.06,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',  // data licensing and AI applications +33%, bookings above $550M year to date

  // Q3 2026 (reported Nov 2, 2026)
  // Revenue $411.5M (+23%): diagnostics $303.5M (+20%), data and applications
  // $108.1M (+33%). Oncology volume +32%. Net loss $14.9M, EPS -$0.08 (non-GAAP
  // +$0.07), adjusted EBITDA $25.6M. Nine-month OCF -$71.6M. GUIDE: revenue
  // $1.600-1.605B (raised), adjusted EBITDA ~$65M (unchanged).
  // PERSONALIS closed Dec 1 2026: ~$600M cash + ~$900M stock. Merger-proxy
  // view for 2027: revenue $115M, adjusted EBITDA -$86M. FY27E consensus for
  // Tempus alone $1.97B (Oct); Base with Personalis ~$2.05B.

  prob: [30, 45, 25],
  revGrowth: [
    [0.26, 0.2, 0.14, 0.11, 0.09],
    [0.263, 0.275, 0.22, 0.19, 0.17],  // FY27 incl. ~7 points from Personalis
    [0.265, 0.31, 0.26, 0.24, 0.21],
  ],
  fcfMargin: [
    [-0.01, -0.05, 0.02, 0.05, 0.08],
    [0.0, -0.02, 0.05, 0.11, 0.16],
    [0.0, 0.0, 0.09, 0.16, 0.21],
  ],
  exitMultiple: [13, 22, 25],
  ebitdaProxy: [0.14, 0.22, 0.28],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,

  desc: [
    'Sequencing prices fall as rivals compete for the same oncologists, and Personalis losses last longer than planned. Large data deals prove lumpy and the debt limits options. 5-yr target: {target} ({cagr} annualized).',
    'Oncology testing keeps growing, tumor monitoring from Personalis becomes a second engine and drug makers keep paying for the data library. Margins improve steadily, but stock compensation and debt take a real share of the value. 5-yr target: {target} ({cagr} annualized).',
    'The clinical data library becomes a standard input for drug development and AI models, with high-margin licenses growing faster than testing. Monitoring tests win broad coverage. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 203,  // est.: 9M $154.9M + Q4 ~$48M
    gaapNi: -189.3,  // TTM Sep 30 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so 100% is a placeholder. SBC is about 13% of revenue and far larger than adjusted EBITDA.',
  },
  debtSafety: {
    netDebt: 1176,  // est. pro forma for Personalis and the new loan
    ebitda: -200,  // TTM Sep 30 2026, GAAP
    capexToOcf: 1,  // placeholder: operating cash flow is negative, so the ratio is undefined and fails
    interestCoverage: -5.98,
    altmanZ: 2.51,
    fy: 'TTM Q3 2026',
    note: 'RED. Converts plus a new term loan against negative GAAP EBITDA. Most of the converts are not near-term claims, but the plan needs margins to improve on schedule.',
  },
});
