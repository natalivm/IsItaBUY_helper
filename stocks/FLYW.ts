import { defineStock } from './defineStock';

export const FLYW = defineStock({
  ticker: 'FLYW',
  name: 'Flywire',
  sector: 'Financials · Cross-Border Payments',
  themeColor: '#0ea5e9',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 22.22,
  fairPriceRange: '$22.58 avg',  // MarketBeat consensus, Nov 17 2026 (headline figure), after the latest report
  shares0: 130.7,         // Q3 diluted, implied by $74.5M net income / $0.57; 122.5M basic at Sep 30 2026 (~$2.72B market cap)
  rev25: 623,             // FY2025A; revGrowth[0] = FY26 (~$790M est.: nine months ~$606M plus Q4 on the guided growth)
  fcfMargin25: 0.12,      // est., after stock comp. Reported TTM FCF of $165M (~23%) includes swings in client funds
  taxRate: 0.21,          // est.
  cash: 410,              // cash + short-term investments, Sep 30 2026
  debt: 0,                // no borrowings shown at Sep 30 2026
  beta: 1.35,
  costDebt: 0.06,         // est., not in use with no debt
  modelType: 'DCF_ADVANCED',
  rsRating: 94,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 3, 2026)
  // Revenue $250.3M (+25%), revenue less ancillary services $244.5M (+26%),
  // adjusted EBITDA $79.5M (32.5% margin; Q3 is the seasonal peak). GAAP net income
  // $74.5M includes a $22.2M tax benefit. FY26 guide: FX-neutral RLAS +25-27%,
  // adjusted EBITDA margin +300-360 bps. Q4 guide slows to +14-20%.
  // Consensus (Oct): FY26E revenue $761M, adjusted EPS $1.08. FY27 not found.

  analystConsensus: { rating: 'Buy', targetLow: 18, targetMedian: 21, targetHigh: 25, numAnalysts: 15 },  // stockanalysis.com, Oct 15 2026, before the latest report. After it: average $22.58 (MarketBeat, Nov 17); rating not seen

  // Margins below are AFTER stock comp (~9% of revenue today), so they sit under the
  // adjusted figures the company reports.
  revGrowth: [
    [0.26, 0.10, 0.08, 0.07, 0.06],
    [0.27, 0.17, 0.15, 0.13, 0.11],  // FY27 from the Q4 guide midpoint
    [0.275, 0.21, 0.19, 0.17, 0.15],
  ],
  fcfMargin: [
    [0.13, 0.11, 0.11, 0.12, 0.12],
    [0.15, 0.155, 0.16, 0.17, 0.18],
    [0.16, 0.18, 0.20, 0.22, 0.23],
  ],
  exitMultiple: [9, 13, 16],
  ebitdaProxy: [0.14, 0.21, 0.27],

  desc: [
    'Visa limits cut international student numbers in several destination countries at once, and travel and business payments cannot fill the gap. Growth falls to single digits, margins stall and the exit multiple is 9x EBITDA. 5-yr target {target} ({cagr} annualized).',
    'Education growth normalizes while travel, healthcare and business payments keep adding clients. Revenue growth fades from the high teens to low double digits, and margins after stock comp rise steadily to a 13x EBITDA exit. 5-yr target {target} ({cagr} annualized).',
    'Student volumes hold up, travel and business payments scale faster than education ever did, and operating leverage continues. Growth stays in the mid to high teens with a 16x EBITDA exit. 5-yr target {target} ({cagr} annualized).',
  ],

  prob: [30, 45, 25],
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0.005, 0.01],
  bullMaOptVal: false,

  burry: {
    sbc: 69,                // est.: $52.1M over nine months, annualized
    gaapNi: 79,             // TTM to Sep 30 2026, derived; includes a $22M tax benefit
    buyback: 60,            // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is ~87% of GAAP net income, and buybacks only about offset it. Tragic: most of the adjusted profit is stock comp added back, which is why the DCF margins are set after it.',
  },

  debtSafety: {
    netDebt: -410,
    ebitda: 100,            // est.: TTM Jun $63M plus the Q3 improvement
    fy: 'TTM Q3 2026',
    note: 'Net cash ~$0.41B with no borrowings shown. GREEN. Part of the cash is timing on client payments.',
  },
});
