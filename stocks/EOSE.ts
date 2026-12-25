import { defineStock } from './defineStock';

export const EOSE = defineStock({
  ticker: 'EOSE',
  name: 'Eos Energy',
  sector: 'Energy Storage · Zinc Batteries',
  themeColor: '#84cc16',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 1.72,
  fairPriceRange: '$2 - $10',  // stockanalysis.com, 11 analysts (Nov 17 2026)
  analystConsensus: { rating: 'Buy', targetLow: 2, targetMedian: 4, targetHigh: 10, numAnalysts: 11 },  // stockanalysis.com (Nov 17 2026)
  shares0: 620,  // Q3 diluted average 553.3M (361.8M basic; includes preferred and other claims) + ~12% allowance (est.)
  rev25: 114.2,  // FY2025; revGrowth[0] = FY26 (guide: lower half of $300-350M)
  fcfMargin25: -1.96,  // TTM Jun 2026: -$420.2M FCF / $214.3M revenue
  taxRate: 0.21,          // est. statutory
  cash: 371,  // Sep 30 2026: $344.1M incl. $73M restricted, + ~$27M tax-credit installment received in December
  debt: 728,  // est.: $640.8M (stockanalysis, Oct 26 2026, pre-Q3) + $87M DOE advance of Sep 14; Q3 debt total not found
  beta: 2.88,
  costDebt: 0.08,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026): revenue $82.7M (+171%), gross margin -53%,
  // adjusted EBITDA -$63.8M; the $125M net profit is non-cash fair-value gains.
  // Backlog fell to $765M from $807M; related parties were ~83% of revenue. FY26 GUIDE
  // trimmed to the lower half of $300-350M; positive adjusted gross margin moved from
  // 2H 2026 to ~10% by Q2 2027. Nine-month OCF -$261.6M, investing -$219.0M.
  // Dec 22, 2026: sale of 45X tax credits for $135-148.5M net, paid through May 2028.
  // $463.7M of preferred stock is treated as converted, through the diluted count.

  // Paths past FY26 are assumptions. Year one charges only Q4's burn.
  revGrowth: [
    [1.65, 0.25, 0.15, 0.1, 0.08],
    [1.71, 0.6, 0.5, 0.35, 0.25],
    [1.75, 0.85, 0.65, 0.45, 0.32],
  ],
  fcfMargin: [
    [-0.35, -0.6, -0.35, -0.12, 0.01],
    [-0.3, -0.45, -0.12, 0.0, 0.09],
    [-0.28, -0.3, -0.02, 0.08, 0.13],
  ],
  exitMultiple: [8, 13, 16],
  ebitdaProxy: [0.06, 0.16, 0.2],
  prob: [45, 40, 15],
  // Bear: the operating path alone leaves little or nothing for shareholders. Equity still
  // trades as an option, so $800M is added (est.), sized only to keep the bear above zero.
  driverOverrides: [{ maOptVal: 800 }, {}, {}],
  desc: [
    'Costs do not fall fast enough and lithium batteries keep getting cheaper. Eos needs repeated rescues, and lenders and preferred holders come first. 5yr target {target} ({cagr} annualized).',
    'Gross margin turns positive next year and deliveries grow quickly from the backlog and related-party projects. The business becomes viable, but debt and new shares take much of the value. 5yr target {target} ({cagr} annualized).',
    'Long-duration storage orders surge and domestic content rules favor zinc batteries. Production lines fill, margins widen and Eos pays its own way. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  burry: {
    sbc: 25,                // est.: nine-month SBC of $19.0M annualized
    gaapNi: -1020,          // TTM Jun 2026 (stockanalysis); swings with fair-value marks
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Loss-making before fair-value gains, so the ratio breaks down and 100% is a placeholder. Preferred stock and warrants dilute far more than stock pay.',
  },

  debtSafety: {
    netDebt: 357,
    ebitda: -284,
    interestCoverage: -7.9,
    altmanZ: -2.49,
    fy: 'Q3 2026',
    note: 'RED. Debt rests on a business that still loses money on each sale, and preferred stock ranks ahead of common on top of it.',
  },
});
