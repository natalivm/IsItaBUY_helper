import { defineStock } from './defineStock';

export const CDNA = defineStock({
  ticker: 'CDNA',
  name: 'CareDx',
  sector: 'Diagnostics · Transplant Testing',
  themeColor: '#db2777',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 82.63,
  fairPriceRange: '$46 - $80',  // 7 analysts, stockanalysis, Oct 27 2026 (before Q3; average was $70.33 on Oct 31)
  analystConsensus: { rating: 'Buy', targetLow: 46, targetMedian: 69, targetHigh: 80, numAnalysts: 7 },  // stockanalysis.com, same date
  shares0: 56,  // Q3 diluted 55.0M + small est. allowance
  rev25: 379.81,  // FY2025A; revGrowth[0] = FY26 (guide $520-530M)
  fcfMargin25: 0.12,  // proxy: TTM FCF $59.8M on $497.4M
  taxRate: 0.23,
  cash: 250.5,  // Sep 30 2026, after $160M paid for Naveris
  debt: 20.3,  // leases only
  beta: 1.6,  // est.: published 2.38 reflects the 2021-23 reimbursement collapse
  costDebt: 0.06,
  modelType: 'DCF_ADVANCED',
  rsRating: 97,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 29, 2026)
  // Revenue $139.4M (+39%): testing $119.2M (+65%, incl. $15M of prior-period
  // collections and ~$12.5M from Naveris, bought Jul 1), digital $20.2M (+31%).
  // Lab Products sold Jun 30 ($113M gain). GAAP EPS $0.35, non-GAAP $0.70 with
  // ~$0.16 of tax benefit; adjusted EBITDA $30.5M (22%). GUIDE RAISED: revenue
  // $520-530M (from $490-500M), adjusted EBITDA $90-100M, which implies a softer
  // Q4. FY27E consensus $526M was before the raise; Base uses ~$571M.
  // EPS is distorted by the gain and tax items, so this is a DCF. Year-1 FCF
  // counts Q4 2026 only (nine-month cash flow is already in the cash balance).

  prob: [30, 45, 25],
  revGrowth: [
    [0.37, 0.02, 0.06, 0.05, 0.05],
    [0.38, 0.09, 0.13, 0.12, 0.11],  // FY27 laps the sold lab unit and one-off collections
    [0.39, 0.15, 0.18, 0.17, 0.15],  // AlloHeme, HistoMap and NavDx all scale
  ],
  fcfMargin: [
    [0.02, 0.1, 0.11, 0.12, 0.13],
    [0.03, 0.14, 0.17, 0.2, 0.22],
    [0.03, 0.17, 0.22, 0.25, 0.27],
  ],
  exitMultiple: [10, 17, 20],
  ebitdaProxy: [0.17, 0.28, 0.33],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,

  desc: [
    'Medicare narrows how often transplant patients can be tested, as it did before, and rivals win kidney centers. New tests stay small and margins stall. 5-yr target: {target} ({cagr} annualized).',
    'Surveillance testing keeps spreading across kidney, heart and lung programs, and NavDx adds a cancer test with room to grow. Growth slows to low double digits as one-off collections fade, while margins improve with scale. 5-yr target: {target} ({cagr} annualized).',
    'AlloHeme and HistoMap launch well, NavDx pricing moves toward the Medicare rate and electronic ordering locks in centers. Volume growth stays high and most added revenue reaches profit. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 38,  // est.: Q3 $9.7M annualized
    gaapNi: 116,  // FY26E consensus, includes the $113M gain on the lab unit
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Almost all GAAP net income this year is the gain on selling the lab unit. Without it SBC exceeds profit, so the ratio is at the cap.',
  },
  debtSafety: {
    netDebt: -230.2,
    ebitda: 21.9,  // TTM Sep 30 2026, GAAP
    fy: 'TTM Q3 2026',
    note: 'No borrowings, and cash remains after paying for Naveris. Up to $100M more is owed if Naveris meets its milestones.',
  },
});
