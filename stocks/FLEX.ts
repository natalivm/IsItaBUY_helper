import { defineStock } from './defineStock';

export const FLEX = defineStock({
  ticker: 'FLEX',
  name: 'Flex Ltd.',
  sector: 'Electronics Manufacturing Services (EMS)',
  themeColor: '#0072CE',
  currentPrice: 85.31,
  updatedOn: '12/25',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$84 - $180',  // stockanalysis.com analyst target range (Nov 24 2026)
  shares0: 374,        // Q2 FY27 diluted (8-K); no buybacks in H1 FY27
  rev25: 27930,        // FY26A (Mar 2026), implied by FY27E $35.5B / +27.1% (stockanalysis) — base year; the old 25800 was the FY25 figure. revGrowth[0] = FY27 (guide $34.9-35.9B)
  fcfMargin25: 0.04,
  taxRate: 0.21,
  cash: 3083,          // Sep 25 2026 (8-K)
  debt: 5213,          // long-term debt, Sep 25 2026 (8-K; excludes current portion and acquisition debt for EPC Power, closed Oct 14)
  beta: 1.24,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 5.00,       // FY27E (Mar 2027) adj. EPS = guide midpoint $4.84-5.16 (raised again at Q2 FY27; consensus $5.04, Nov 24 2026). Prior $4.58.
  rsRating: 59,  // estimated by rs_rating.py, 2026-12-24 (IBD 88 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q2 FY27 UPDATE (Oct 28, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales $8.49B (+25%), adj. op margin 7.1% (+110 bps), adj. EPS $1.18
  // (+49%; guide $1.00-1.07), GAAP $0.70. Cloud & Power (CPI) $2.5B (+54%) at
  // 10.7% margin; ITS $3.3B (+22%), 5.5%; RMS $2.7B (+9%), 6.4%. FY27 GUIDE
  // RAISED: sales $34.9-35.9B, adj. EPS $4.84-5.16, CPI sales +75-85% (~10 pts
  // acquired). Q3: sales $8.87-9.17B, EPS $1.19-1.25.
  // CALL (transcript): CPI spins off as Axiom in "early 2027" (Form 10 filed);
  // EPC Power closed Oct 14; FY27 capex $1.5-1.6B, two-thirds for CPI; FCF
  // conversion ~40%; component shortages to last "a few years".
  // BEAR POINT: capex, acquisition debt and no buybacks in H1 while analysts
  // press on two customers making up most of the CPI business.
  // Street (Nov 24): Strong Buy (12), PT $84-180 (median $150, was $160);
  // FY27E rev $35.5B / EPS $5.04. Innovation Day was Nov 10 (not read).
  // MODEL: baseEps 4.58 → 5.00, epsCagr 1 pt lower; base-year revenue corrected
  // from the FY25 figure to FY26A; shares, cash and debt from the 8-K.
  // Sources: SEC 8-K, company transcript, stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q1 FY27 UPDATE (Jul 29, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales ~$7.9B (+21%); record adj. EPS $1.00 (vs ~$0.90), GAAP $0.76.
  // FY27 GUIDE RAISED: revenue $33.7-35.2B, adj. EPS $4.42-4.74. Q2 guide:
  // sales $7.95-8.25B, adj. EPS $1.00-1.07 (above consensus). Cloud & Power
  // Infrastructure capex up to $236M (from $133M) to add data-center
  // capacity. Investor Day Nov 10, 2026. Street: Strong Buy (11), PT
  // $142-180 (median $160); FY27E EPS $4.71 / rev $34.6B, FY28E $7.06 /
  // $45.0B. Stock $119.83 (~26× FY27E / ~17× FY28E) — BELOW the low PT.
  // (No split — the old $73-85 PTs and $2.65 EPS base were simply stale.)
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [5, 12, 19],   // 1 pt lower Dec 2026: the higher FY27 base already takes some of the ramp, part of it acquired
  exitPE: [13, 18, 22],
  prob: [25, 50, 25],

  analystConsensus: { rating: 'Strong Buy', targetLow: 84, targetMedian: 150, targetHigh: 180, numAnalysts: 12 },  // stockanalysis.com (Nov 24 2026)

  revGrowth: [
    [0.25, 0.05, 0.00, 0.01, 0.01],   // Bear: FY27 at low end of guide; AI ramp stalls, EMS cycle turns
    [0.27, 0.25, 0.10, 0.06, 0.05],   // Base: FY27 ≈ $35.5B consensus, FY28 +25%, then fade
    [0.285, 0.30, 0.15, 0.08, 0.06],   // Bull: data-center power leadership compounds
  ],
  fcfMargin: [
    [0.030, 0.030, 0.035, 0.035, 0.035],
    [0.040, 0.045, 0.045, 0.050, 0.050],
    [0.045, 0.050, 0.055, 0.060, 0.060],
  ],
  exitMultiple: [10, 13, 16],
  desc: [
    'The AI ramp proves short-lived: after FY27, revenue stalls and margins revert. EPS compounds only ~5% from the $5.00 FY27 guide midpoint and P/E compresses to 13x (historical EMS trough). 5yr target {target} ({cagr} annualized).',
    'Q2 sales rose 25% and FY27 guidance was raised again, to ~$35.4B of sales; the Cloud and Power unit is growing 75-85%. FY28 grows ~25%, then growth fades. EPS compounds ~12% from $5.00; P/E settles at 18x. The model values Flex whole: the planned early-2027 spin-off of that unit (Axiom) would split these earnings in two. 5yr target {target} ({cagr} annualized).',
    'AI server/power buildout sustains: revenue heads well past $45B, margins expand on embedded-power leadership and high-mix shift; EPS compounds ~19%. Premium 22x multiple. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.01, 0.025, 0.035],
  ebitdaProxy: [0.07, 0.09, 0.11],

  debtSafety: {
    netDebt: 2130,         // Sep 25 2026 (8-K): $5.21B long-term debt − $3.08B cash
    ebitda: 2700,          // FY27E adj. operating income: ~$35.4B × ~7.7% guide — conservative, before D&A
    fy: 'FY27E',
    note: 'GREEN (~0.8× at September), but rising: about $4.4B of acquisition debt was taken on for EPC Power, roughly $2B of it due to be repaid from a convertible preferred sale at Axiom. Buybacks are paused; the risk is EMS cyclicality and AI-customer concentration.',
  },
});
