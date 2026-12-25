import { defineStock } from './defineStock';

export const HTFL = defineStock({
  ticker: 'HTFL',
  name: 'Heartflow',
  sector: 'Medical Technology · AI Cardiac Imaging',
  themeColor: '#e11d48',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 44.22,
  fairPriceRange: '$39 - $64',  // 9 analysts (stockanalysis, Oct 27 2026, before the Q3 report)
  analystConsensus: { rating: 'Strong Buy', targetLow: 39, targetMedian: 50, targetHigh: 64, numAnalysts: 9 },  // stockanalysis.com, Oct 27 2026 (pre-Q3)
  shares0: 96,            // 87.2M basic weighted Q3 + ~10% est. for options, RSUs and future issuance (option count not found)
  rev25: 176.03,          // FY2025A revenue; revGrowth[0] = FY26 (guide $262-264M, +49-50%)
  fcfMargin25: -0.28,     // proxy: TTM FCF -$59.2M on $212.1M revenue at Jun 30 2026
  taxRate: 0.21,
  cash: 253,              // Sep 30 2026: cash $31.6M + ST investments $136.1M + LT investments $85.3M
  debt: 27,               // leases (Jun 30 2026, stockanalysis); term loan fully repaid Aug 2025
  beta: 1.3,              // est. - too short a trading history for a published 5-year beta
  costDebt: 0.07,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 91,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',   // the product is AI image analysis; Plaque Analysis adoption is visible in reported growth

  // Q3 2026 (reported Nov 12, 2026)
  // Revenue $72.9M (+57%; U.S. $67.9M +60%, international $4.9M +29%). GAAP
  // gross margin 83.6%. Net loss $11.5M, EPS -$0.13 (non-GAAP -$0.03),
  // adjusted EBITDA -$3.6M. Nine months: revenue $189.5M, net loss $54.6M,
  // adjusted EBITDA -$24.0M, SBC $22.0M. GUIDE RAISED: FY26 revenue
  // $262-264M (from $246-250M), non-GAAP gross margin ~82.5%.
  // FY27E consensus $308.6M dates from before the raise; Base uses ~$342M.

  revGrowth: [
    [0.49, 0.18, 0.14, 0.11, 0.09],   // Bear: FY26 per guide, then the Plaque launch bump fades
    [0.495, 0.30, 0.27, 0.24, 0.21],  // Base: Plaque ramps through the installed CT base
    [0.50, 0.37, 0.32, 0.28, 0.24],   // Bull: Plaque becomes routine and FFR-CT volume keeps compounding
  ],
  fcfMargin: [
    [-0.03, -0.05, 0.00, 0.05, 0.09],    // year 1 = Q4 2026 only; nine-month burn is already in the cash balance
    [-0.02, 0.00, 0.08, 0.14, 0.20],  // Q3 adjusted EBITDA already near breakeven
    [-0.01, 0.04, 0.13, 0.20, 0.25],
  ],
  exitMultiple: [15, 24, 28],
  ebitdaProxy: [0.14, 0.25, 0.31],    // year-5 EBITDA margins, against ~83% gross margin
  termGrowth: [0.02, 0.03, 0.035],
  prob: [30, 45, 25],
  bullMaOptVal: false,

  desc: [
    'Plaque Analysis gives a one-time lift and then growth settles near the pace of cardiac CT volume. Payers tighten or cut reimbursement for AI image reads, scanner makers bundle rival tools, and margins stall in the low teens. ' +
      '5-yr target: {target} ({cagr} annualized).',
    'FY26 lands on the raised guide and growth fades from the high-forties toward twenty percent as Plaque Analysis ramps through hospitals that already use FFR-CT. High gross margin turns into real cash flow from 2028. ' +
      'The multiple still has to come down a long way. 5-yr target: {target} ({cagr} annualized).',
    'Plaque Analysis becomes a routine part of the cardiac CT visit, volume and price per patient rise together, and Heartflow stays the default vendor. Margins reach the low thirties by year five. ' +
      '5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 29.5,              // est. FY26: $22.0M in nine months plus ~$7.5M
    gaapNi: -66,            // est. FY26: -$54.6M in nine months plus ~-$11M
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the ratio breaks down and 100% is a placeholder. SBC is about 11% of revenue and explains much of the gap between the GAAP and non-GAAP loss.',
  },

  debtSafety: {
    netDebt: -226,          // $27M leases less $253M cash and investments
    ebitda: -57,            // est. FY26 GAAP: adjusted EBITDA ~-$27M less SBC ~$30M
    fy: 'FY26E',
    note: 'Net cash, mostly short-dated investments, with no term loan. Losses are shrinking, so the balance sheet should cover the path to breakeven.',
  },
});
