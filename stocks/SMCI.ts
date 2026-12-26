import { defineStock } from './defineStock';

export const SMCI = defineStock({
  updatedOn: '12/25',
  ticker: 'SMCI',
  name: 'Super Micro Computer, Inc.',
  sector: 'AI Infrastructure / Servers',
  themeColor: '#eab308',
  currentPrice: 27.68,
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$18 - $65',  // stockanalysis.com analyst target range (Dec 11 2026)
  shares0: 657,        // 656.97M (stockanalysis, Oct 2026)
  rev25: 39060,        // FY26A (Jun 2026) $39.1B (+78%) — base year; revGrowth[0] = FY27 (guide raised to $72-82B; consensus $77.6B)
  fcfMargin25: -0.18,  // TTM FCF −$6.97B — working-capital build for the backlog
  taxRate: 0.20,
  cash: 6900,          // Sep 30 2026 (8-K)
  debt: 8650,          // bank debt + convertible notes, Sep 30 2026 (8-K)
  beta: 2.0,
  costDebt: 0.055,
  // Switched DCF_ADVANCED → EPS_PE at the Oct 2026 review: FCF is structurally
  // thin (and negative during the ramp on inventory/receivables), so the
  // decision tree's thin-FCF / working-capital rule applies — like CLS/FLEX.
  modelType: 'EPS_PE',
  baseEps: 6.52,       // FY27E (Jun 2027) non-GAAP EPS consensus (stockanalysis, Dec 11 2026; range $6.19-7.08; FY26A $3.63). Q1 actual $1.81, Q2 guide $1.66-1.90. Prior $4.34.
  rsRating: 54,  // estimated by rs_rating.py, 2026-12-24 (IBD 97 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q1 FY27 UPDATE (Nov 3, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales $19.9B (~4× y/y, +80% q/q, incl. ~$2.3B of catch-up revenue);
  // non-GAAP GM 12.8% (17.6% GAAP-basis in Q4), non-GAAP EPS $1.81 vs the
  // $1.01-1.10 guide. Operating cash flow −$434M; inventory $15.1B; net debt
  // ~$1.75B. GUIDE: Q2 sales $19.5-21.5B, EPS $1.66-1.90; FY27 sales RAISED to
  // $72-82B (from $65-72B).
  // CALL (transcript): FY27 GM only 11.8-12.2%, H2 below H1 on AI mix (71% of
  // sales). One customer was 44% of revenue (28% in FY26). Growth moderates in
  // H2; cash cycle 149 → 97 days; no equity raise planned.
  // BEAR POINT: on Dec 8 the DOJ widened its case over ~$2.5B of servers
  // allegedly diverted to China, against two ex-employees and an outside
  // buyer. The company is not charged; its board is reviewing related sales.
  // Street (Dec 11): Hold (18), PT $18-65 (median $45); FY27E $77.6B / $6.52.
  // MODEL: baseEps 4.34 → 6.52, epsCagr cut to [-7, 4, 10] so the same growth
  // is not counted twice; revenue paths moved to the new guide, FY28 lowered.
  // Sources: SEC 8-K, Webull call transcript, stockanalysis.com, 247wallst.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 FY26 UPDATE (Aug 11, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 net sales ~$11.1B (~2× y/y) but near the low end of the $11.0-12.5B
  // guide (customer power/cooling/networking readiness delays); non-GAAP GM
  // 17.6% (from 10.1% in Q3), non-GAAP EPS $1.70 vs $0.92 expected. FY26
  // revenue $39.1B (+78%), EPS $3.63 (+76%). FY27 GUIDE: revenue $65-72B;
  // Q1 $14.5-15.5B / EPS $1.01-1.10. >$60B of new orders, record backlog.
  // TTM FCF −$7.0B (working capital); net debt ~$1.7B. Street: Hold (18),
  // PT $15-60 (median $43); FY27E rev $67.1B / EPS $4.34, FY28E $78.8B /
  // $5.33. Stock $41.85 (~9.6× FY27E), down ~29% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [-7, 4, 10],     // From the FY27E $6.52 base. Cut from [0, 8, 15] because the base jumped 50% on pulled-forward volume: Q1+Q2 guide = ~$3.59, so consensus implies only ~$2.93 in H2 at lower margins
  exitPE: [7, 10, 14],       // Low-quality hardware multiple with a governance discount
  prob: [30, 45, 25],

  analystConsensus: { rating: 'Hold', targetLow: 18, targetMedian: 45, targetHigh: 65, numAnalysts: 18 },  // stockanalysis.com (Dec 11 2026)
  revGrowth: [
    [0.84, -0.08, -0.05, 0.03, 0.03],  // Bear: FY27 at the guide low end ($72B), then AI server digestion
    [0.95, 0.05, 0.06, 0.06, 0.05],   // Base: FY27 ≈ $76B (just under guide midpoint), FY28 ~$80B (the guide implies H2 below H1), then fade
    [1.05, 0.15, 0.12, 0.10, 0.08],   // Bull: guide high end, DCBBS + liquid cooling share gains
  ],
  fcfMargin: [
    [-0.03, 0.020, 0.025, 0.030, 0.030],
    [-0.01, 0.030, 0.035, 0.040, 0.040],
    [ 0.01, 0.035, 0.045, 0.050, 0.055],
  ],
  exitMultiple: [9, 13, 17],
  desc: [
    'Deployment delays and price competition from Dell, HPE and ODM-direct programs push gross margin, already guided to ~12% for FY27, lower still; the AI build-out pauses and earnings shrink ~7% a year from the FY27E $6.52. ' +
      'Valued as low-quality hardware at ~7x. 5yr target {target} ({cagr} annualized).',
    'Q1 sales nearly quadrupled to $19.9B and the FY27 guide rose to $72-82B, but at a ~12% gross margin and with one customer at 44% of sales. FY27 lands near $76B, then growth fades. EPS compounds ~4% from $6.52 and the multiple settles at ~10x on governance and concentration discounts. 5yr target {target} ({cagr} annualized).',
    'Backlog converts at the high end, DCBBS and direct-liquid-cooling drive share gains and client diversification, and margins recover. EPS compounds ~10% and the multiple re-rates to ~14x. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  waccAdj: [0.015, 0, -0.005],
  bbRate: [0.005, 0.01, 0.02],
  ebitdaProxy: [0.045, 0.06, 0.075],
  bullMaOptVal: false,

  driverOverrides: [
    {},
    {},
    {
      revPrem: [0.02, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.02],
    },
  ],

  debtSafety: {
    netDebt: 1750,         // Sep 2026: ~$8.65B debt − ~$6.9B cash (8-K)
    ebitda: 2820,          // TTM EBITDA at Jun 2026 (not refreshed; Q1 FY27 was far above the year-ago quarter, so this understates it)
    fy: 'Q1 FY27',
    note: 'GREEN (~0.6×). Cash burn slowed sharply (operating cash flow −$0.4B in Q1 vs −$6.8B for FY26), but inventory is ~$15B and the ramp is still funded with debt, converts and receivables sales.',
  },
});
