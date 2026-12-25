import { defineStock } from './defineStock';

export const RELY = defineStock({
  ticker: 'RELY',
  name: 'Remitly',
  sector: 'Financials · Digital Remittances',
  themeColor: '#3b82f6',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 27.39,
  fairPriceRange: '$29.10 avg',  // 11 analysts, MarketBeat, Dec 10 2026
  shares0: 225,           // Q3 diluted, est. from ~$67.6M net income / $0.30; 211.7M basic in Oct 2026 (~$5.8B market cap)
  rev25: 1640,            // FY2025A; revGrowth[0] = FY26 (~$1.99B: consensus, and the sum of reported quarters plus the Q4 guide)
  fcfMargin25: 0.10,      // est., after stock comp. Reported TTM FCF of $388M (~21%) moves with settlement timing
  taxRate: 0.21,          // est. normal rate; Q3 paid only ~3%
  cash: 669,              // Sep 30 2026
  debt: 0,                // long-term debt paid to zero in Q3; small leases excluded
  beta: 1.1,              // published 0.39 would give a ~6% discount rate, too low for this risk; model default used instead
  costDebt: 0.06,         // est., not in use with no debt
  modelType: 'DCF_ADVANCED',
  rsRating: 94,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 4, 2026)
  // Revenue $509.8M (+21.5%), diluted EPS $0.30, operating income $69.4M vs $11.8M,
  // adjusted EBITDA $120.8M (24%). Active customers 10.3M (+17%), send volume +25%.
  // Q4 guide: revenue $531-533M (+20-21%), adjusted EBITDA margin near 20%.
  // Street after the print (Dec 18): average target $29.10.
  // FY27 preview: growth at the lower end of the high teens, margin broadly flat.
  // Buyback authorization raised to $500M. Consensus (Oct) adjusted EPS FY26E $1.85;
  // that adds back stock comp and carries almost no tax, so it is not used here.

  analystConsensus: { rating: 'Buy', targetAvg: 29.1, numAnalysts: 11, asOf: 'Dec 10, 2026' },  // MarketBeat, 1 Strong Buy / 10 Buy, average unchanged on Dec 18. Before the latest report: $29-36, median $32

  // Margins below are AFTER stock comp and move toward a normal tax rate.
  revGrowth: [
    [0.21, 0.13, 0.09, 0.07, 0.05],
    [0.214, 0.17, 0.14, 0.12, 0.10],  // FY27 = management's preview
    [0.215, 0.19, 0.17, 0.15, 0.13],
  ],
  fcfMargin: [
    [0.12, 0.10, 0.09, 0.09, 0.09],
    [0.13, 0.13, 0.13, 0.14, 0.15],
    [0.14, 0.15, 0.16, 0.18, 0.19],
  ],
  exitMultiple: [7, 11, 14],
  ebitdaProxy: [0.12, 0.19, 0.24],

  desc: [
    'Stablecoins and low-fee rivals push remittance pricing down while immigration policy shrinks the US sender base. Growth fades to single digits, margins slip and the exit multiple is 7x EBITDA. 5-yr target {target} ({cagr} annualized).',
    'Growth slows from the high teens to about 10% as the customer base matures, helped by larger transfers and small-business senders. Margins after stock comp improve gradually, with an 11x EBITDA exit. 5-yr target {target} ({cagr} annualized).',
    'High-amount and business senders extend the growth runway, new products raise revenue per customer and marketing efficiency keeps improving. Growth holds in the mid to high teens with a 14x EBITDA exit. 5-yr target {target} ({cagr} annualized).',
  ],

  prob: [30, 45, 25],
  termGrowth: [0.01, 0.025, 0.03],
  bbRate: [0, 0.01, 0.02],
  bullMaOptVal: false,

  burry: {
    sbc: 170,               // est.: Q3 adjusted EBITDA less operating income and D&A, annualized; the reported figure was not found
    gaapNi: 364,            // est. TTM to Sep 30 2026; lifted by unusually low tax
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 70,
    overstatementSource: 'estimated',
    note: 'SBC is roughly 47% of GAAP net income on an estimated SBC figure, times ~1.5 for the share price rise. Tragic on that estimate, right at the boundary with Critical. Buyback dollars were not found.',
  },

  debtSafety: {
    netDebt: -669,
    ebitda: 257,            // est.: TTM Jun $199M plus the Q3 gain in operating income
    fy: 'TTM Q3 2026',
    note: 'Net cash ~$0.67B after paying long-term debt to zero, with a $1B revolver available. GREEN. Some cash is needed to prefund transfers.',
  },
});
