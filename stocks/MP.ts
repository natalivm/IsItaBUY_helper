import { defineStock } from './defineStock';

export const MP = defineStock({
  ticker: 'MP',
  name: 'MP Materials',
  sector: 'Rare Earths & Magnets',
  themeColor: '#b45309',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 41.56,
  fairPriceRange: '$40 - $100',  // stockanalysis.com, 19 analysts (Nov 21 2026)
  analystConsensus: { rating: 'Strong Buy', targetLow: 40, targetMedian: 62.5, targetHigh: 100, numAnalysts: 19 },  // stockanalysis.com (Nov 21 2026)
  shares0: 205,           // Q3 adjusted diluted 197.8M (178.2M outstanding + preferred, warrant, awards) + ~4% allowance (est.) for notes and new stock
  rev25: 275.46,          // FY2025 revenue; revGrowth[0] = FY26 (consensus $467.1M, +70%)
  fcfMargin25: -1.04,     // TTM: -$537.3M FCF / $518.5M revenue. FY25 alone not found
  taxRate: 0.21,          // est. statutory
  cash: 1340,             // stockanalysis (Dec 22 2026)
  debt: 983.62,
  beta: 2.11,
  costDebt: 0.05,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 54,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026): revenue $147.7M (+176%) plus $8.1M of price-
  // protection income, adjusted EBITDA $41.1M (vs -$12.6M), net loss $20.7M, adjusted
  // EPS $0.04. NdPr output 1,018 tonnes (+41%). GM magnet revenue begins in Q4. No
  // numeric guidance in the release. Nine-month capex $420M; cash and short-term
  // investments $1,338M, down from $1,830M at year-end. FY26 consensus EPS -$0.05.

  // Paths past FY26 are assumptions. Year one's margin charges only the rest of FY26's
  // burn, since the cash balance above already reflects the first nine months.
  revGrowth: [
    [0.68, 0.25, 0.20, 0.15, 0.10],     // Bear: ~$0.9B in year five
    [0.70, 0.45, 0.45, 0.35, 0.25],     // Base: ~$1.7B in year five as magnet capacity fills
    [0.74, 0.60, 0.55, 0.42, 0.30],     // Bull: ~$2.2B in year five
  ],
  fcfMargin: [
    [-0.30, -0.70, -0.25, 0.02, 0.10],
    [-0.28, -0.55, -0.15, 0.10, 0.20],
    [-0.27, -0.45, -0.08, 0.17, 0.26],
  ],
  exitMultiple: [11, 17, 20],
  ebitdaProxy: [0.28, 0.40, 0.46],
  prob: [30, 45, 25],
  desc: [
    'Magnet production ramps slowly and rare earth prices fall back. Construction spending eats most of the cash before the new plants earn much. 5yr target {target} ({cagr} annualized).',
    'Mining and refining keep growing and the magnet plants fill over five years. Heavy spending ends in 2028 and free cash flow turns positive, but {spot} already pays for that. 5yr target {target} ({cagr} annualized).',
    'Western buyers sign up quickly to avoid Chinese supply and the magnet plants run full early. Margins widen and new contracts extend the growth. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 48,                // est.: nine-month SBC of $35.7M annualized
    gaapNi: -39.55,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Still a GAAP loss, so the ratio breaks down and 100% is a placeholder. Stock pay itself is modest next to revenue.',
  },

  debtSafety: {
    netDebt: -356.38,
    ebitda: 62,
    interestCoverage: -1.7,
    altmanZ: 4.99,
    fy: 'TTM Q3 2026',
    note: 'Net cash of about $356M (GREEN) today. The trailing cash burn is larger than that, so the balance flips to net debt if spending holds at this pace.',
  },
});
