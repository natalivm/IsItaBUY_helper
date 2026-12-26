import { defineStock } from './defineStock';

export const WWD = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  ticker: 'WWD',
  name: 'Woodward, Inc.',
  sector: 'Aerospace & Defense',
  themeColor: '#3b82f6',
  currentPrice: 377.28,
  fairPriceRange: '$380 – $487',  // stockanalysis.com analyst target range (Dec 4 2026)
  shares0: 59.05,       // 59.05M (stockanalysis, Oct 2026) — buybacks
  rev25: 4357,          // FY26A (Sep 2026) base year, was FY25 $3,570M; revGrowth[0] = FY27 (guide +6-10%; consensus $4.74B, +8.8%)
  fcfMargin25: 0.075,   // FY26A FCF $327M / $4,357M after $319M capex
  taxRate: 0.22,
  cash: 522,            // Sep 30 2026 (Q4 release)
  debt: 1422,
  beta: 1.18,
  costDebt: 0.052,
  modelType: 'EPS_PE',
  baseEps: 10.73,       // FY27E (Sep 2027) adj. EPS consensus, Dec 4 2026 (guide $10.20-10.70; FY26A $9.78). Rolled from FY26E $9.48 once FY26 was reported.
  rsRating: 87,  // estimated by rs_rating.py, 2026-12-24 (IBD 67 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q4 FY26 UPDATE (Nov 18, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 sales $1.16B (+17%), adj. EPS $2.83 (+35%). FY26: sales $4.36B (+22%),
  // adj. EPS $9.78 (+42%, above the $9.30-9.50 guide), FCF $327M after $319M
  // capex. Segment margins: aerospace 23.6%, industrial 19.6%. $711M of buybacks.
  // FY27 GUIDE: sales +6-10% (aerospace +8-13%, industrial +1-5%), adj. EPS
  // $10.20-10.70, FCF $400-450M, capex ~$290M.
  // CALL (full transcript): data-center power demand shifts industrial mix toward lower-margin
  // OE; the China on-highway wind-down is a $110M headwind (industrial ~+11% without it). Two
  // plant closures, six work transfers and the Spartanburg start cost aerospace ~150 bps of 2027
  // margin, against ~$50M a year of benefit from 2028. Price adds ~4%. Legacy CFM56/V2500 volume
  // and spare-unit sales are guided flat, and management conceded airlines could defer.
  // BEAR: growth steps down from +22%, industrial margin guided BELOW FY26
  // (18.2-18.7%), interest cost rises to ~$75M from ~$50M.
  // Street (Dec 4): Strong Buy (12), PT $380-487 (median $423); FY27E $4.74B / $10.73.
  // MODEL: base year rolled to FY26A, baseEps to FY27E, growth/margin paths
  // shifted a year; epsCagr [7,13,20] -> [6,12,18] so FY27 is not counted twice.
  // Sources: 8-K Ex. 99.1, Motley Fool transcript,
  // stockanalysis.com forecast page.
  // ─────────────────────────────────────────────────────────────────────────
  // Q3 FY26 UPDATE (Jul 29, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales ~$1.1B (+21%; aerospace +19%, industrial +26%), adj. EPS $2.52
  // (+43%). YTD sales $3.2B (+24%), adj. EPS $6.96 (+45%). FY26 adj. EPS
  // guide RAISED to $9.30-9.50; sales growth held at +20-23%; industrial
  // margin ~19%; FCF $300-350M and capex ~$290M unchanged; ~$700M to be
  // returned to holders. Street: Buy (13), PT $380-502 (median $421.50);
  // FY26E rev $4.34B / EPS $9.48, FY27E $4.71B / $10.76. Stock $335.51 (~35×
  // FY26E, ~31× FY27E). Q4 FY26 reports mid-November.
  // ─────────────────────────────────────────────────────────────────────────


  // EPS_PE model: epsCagr and exitPE are the primary valuation drivers.
  // revGrowth and fcfMargin are kept for display/yield calculations.
  epsCagr: [6, 12, 18],  // from the FY27E base (was [7, 13, 20] from FY26E)
  exitPE: [22, 30, 40],
  prob: [25, 50, 25],


  analystConsensus: { rating: 'Strong Buy', targetLow: 380, targetMedian: 423, targetHigh: 487, numAnalysts: 12 },  // stockanalysis.com (Dec 4 2026)
  revGrowth: [
    [0.06, 0.06, 0.05, 0.04, 0.04],  // Bear: FY27 at the guidance low end, then decelerates
    [0.088, 0.10, 0.10, 0.09, 0.08], // Base: FY27 ≈ consensus, then aero + data center once China wind-down laps
    [0.10, 0.15, 0.14, 0.12, 0.11],  // Bull: FY27 top end + data center capacity expansion upside
  ],
  fcfMargin: [
    [0.085, 0.075, 0.075, 0.08, 0.08], // FY27 at the FCF guide ($400-450M)
    [0.09, 0.09, 0.095, 0.10, 0.10],
    [0.095, 0.10, 0.11, 0.12, 0.12],
  ],
  exitMultiple: [12, 17, 22],
  desc: [
    'FY2027 lands at the low end of guidance as plant moves and a less profitable industrial mix absorb the growth, and the aftermarket softens as airlines cut capacity. ' +
      'Data center capacity expansion does not materialize and industrial growth normalizes. Earnings CAGR decelerates to 6%. ' +
      'Multiple compresses from the mid-30s to 22x as market re-rates from compounder to cyclical. 5yr target {target} ({cagr} annualized).',
    'FY2026 closed at $9.78 adj. EPS on 22% sales growth; FY2027 is guided slower (sales +6-10%, EPS $10.20-10.70) as Woodward pays for new capacity and plant moves that lift margins from 2028. ' +
      'LEAP/GTF MRO partnerships (LHT, Air France KLM, AAR) ramp and expand the service franchise. Earnings compound at 12% annually from the FY27E $10.73. ' +
      'Multiple settles to 30x as FCF conversion improves from inventory normalization. 5yr target {target} ({cagr} annualized).',
    'Data center power gen demand triggers a Woodward capacity expansion that extends the industrial growth cycle. ' +
      'Aerospace supercycle continues — LEAP/GTF aftermarket crossover drives margin-rich services mix. ' +
      'New single-aisle content wins at Airbus/Boeing add a decade-long growth vector. Earnings compound at 18%; market sustains 40x. 5yr target {target} ({cagr} annualized).',
  ],

  bbRate: [0.005, 0.02, 0.03],
  bullMaOptVal: 370.25 * 61.5 * 0.07,
  driverOverrides: [
    {},
    {},
    { fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.02] },
  ],

  debtSafety: {
    netDebt: 900,          // Sep 30 2026 (Q4 release): $1,422M debt − $522M cash
    ebitda: 916,           // FY26 EBITDA (adjusted $939M)
    fy: 'FY26',
    note: 'GREEN (~1.0× net; company cites 1.6× gross). Debt rose with buybacks and the VRM acquisition but remains modest against fast-growing EBITDA.',
  },
});
