import { defineStock } from './defineStock';

export const ACHR = defineStock({
  ticker: 'ACHR',
  name: 'Archer Aviation',
  sector: 'eVTOL Aircraft / Defense Aviation',
  themeColor: '#2dd4bf',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 2.99,
  fairPriceRange: '$7 - $18',  // S&P Global via stockanalysis.com, average $10.89, page dated Oct 2026, before the Boeing deal closed
  analystConsensus: { rating: 'Buy', targetLow: 7, targetMedian: 11, targetHigh: 18, numAnalysts: 9 },  // same source, Oct 2026, before the Boeing deal closed
  shares0: 1190,  // ~949M after the Dec 2 Boeing close (793.4M Q3 average + 155.3M issued) plus 25% est. dilution allowance
  rev25: 200,  // PRO FORMA: Archer reported $0.3M in FY25; >$200M a year came with the Boeing units. revGrowth[0] = FY26 pro forma
  fcfMargin25: -2.6,  // est. pro forma
  taxRate: 0.21,
  cash: 1353.6,  // Sep 30 2026, before Q4 burn
  debt: 92.3,  // Sep 30 2026
  beta: 2.5,  // est.; the published figure is 3.27
  costDebt: 0.08,  // est.
  modelType: 'DCF_ADVANCED',  // pre-commercial and burning cash
  rsRating: 20,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // aircraft developer

  // Q3 2026 (reported Nov 9): revenue $5.1M, net loss $274.6M, adj. EBITDA -$178.5M, nine-month
  // operating cash use $470M plus $101M capex. Q4 guide: adj. EBITDA -$185M to -$205M.
  // Dec 2 2026: bought Wisk, Insitu and SkyGrid from Boeing for 155.3M shares and two warrants for
  // 32.3M shares each (strikes $13.00 and $17.88). Consensus revenue before the deal: FY27 $138M.
  // FY26 cash flow below covers Q4 only, since the cash balance is already as of Sep 30.

  prob: [40, 40, 20],
  revGrowth: [
    [0.05, 0.08, 0.1, 0.1, 0.1],
    [0.08, 0.45, 0.6, 0.55, 0.45],
    [0.08, 0.7, 1.0, 0.8, 0.6],
  ],
  fcfMargin: [
    [-0.95, -2.6, -1.4, -0.35, 0.02],
    [-0.95, -2.0, -1.0, -0.35, 0.04],
    [-0.95, -1.6, -0.55, -0.05, 0.1],
  ],
  exitMultiple: [10, 18, 20],
  ebitdaProxy: [0.08, 0.16, 0.24],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'Certification slips again and passenger service stays a demonstration. Archer burns most of its cash before cutting back to the acquired defense drone business, which is worth far less than the current company. 5-year target {target}, or {cagr} a year.',
    'Passenger flights start small around 2028 while Insitu gives a real but modest defense base. Revenue passes the billion mark only near the end of the period, after most of the cash is spent and more shares are issued. 5-year target {target}, or {cagr} a year.',
    'Certification arrives on schedule, city networks and defense aircraft both scale, and Boeing supports production. Margins improve quickly once aircraft leave the line in volume. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 323,  // est.: nine months $242.5M annualised
    gaapNi: -799.7,  // TTM Jun 2026; Q3 alone -$274.6M
    epsBasis: 'GAAP',
    fy: 'TTM 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'The company loses money and pays heavily in stock, so the overstatement measure does not apply. Set to the maximum.',
  },
  debtSafety: {
    netDebt: -1261.3,
    ebitda: -905.8,  // TTM Jun 2026
    fy: 'TTM 2026',
    note: 'Net cash of about $1.26B, but roughly two years of burn at the current pace. The risk here is dilution, not debt.',
  },
});
