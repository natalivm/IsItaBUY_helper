import { defineStock } from './defineStock';

export const AGCO = defineStock({
  ticker: 'AGCO',
  name: 'AGCO Corp',
  sector: 'Agriculture',
  themeColor: '#00d4aa',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 100.16,
  fairPriceRange: '$124.33 avg',  // 12 analysts, MarketBeat, Dec 21 2026
  shares0: 69.5,       // Q3 2026 diluted ($404M of buybacks in nine months)
  rev25: 10080,        // FY2025; FY26 guide $9.8-10.0B (cut again at Q3); pre-Q3 FY27E consensus $10.72B
  fcfMargin25: 0.073,
  taxRate: 0.23,
  cash: 415,           // Sep 30 2026 (seasonally low; $862M at YE25)
  debt: 2677,          // Sep 30 2026: $536M current + $2,141M long-term
  beta: 1.16,
  costDebt: 0.06,
  rsRating: 62,  // estimated by rs_rating.py, 2026-12-24 (IBD 44 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  ratingOverride: 'HOLD',  // Q2 2026: model screens BUY/STRONG BUY on a recovery-weighted DCF, but the narrative is a timing bet that just got pushed out — FY26 EPS guide CUT to $5.50-5.75 (from ~$6), NA and LatAm still loss-making, H1 FCF negative. Hold until the cycle turn shows up in orders. (Q1 2026 had reaffirmed the HOLD thesis as a confirming quarter, not an inflection.)
  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Second straight guide cut. Net sales $2,262M (-8.6%; -8.7% cc), adj. op margin
  // 6.1% (7.5%), adj. EPS $1.05 ($1.35), GAAP $0.75. The regions swapped roles: Europe/
  // Middle East -18% cc with margin down to 10.5% (15.0% in Q2), while North America
  // +35% cc returned to profit (2.8% margin), Latin America -19% cc but 2.5% margin,
  // APA +9% cc, 13.9%. 9M: sales -2.7% cc, adj. EPS $3.42, FCF about -$381M;
  // $404M of buybacks. Cash $415M vs debt $2.68B.
  // 9M industry retail: NA tractors -9% / combines -10%; Brazil tractors -17% /
  // combines -38%; W. Europe tractors -1% (Q3 alone -9%).
  // FY26 OUTLOOK CUT: net sales $9.8-10.0B (from $10.1-10.2B), adj. op margin ~7.0%
  // (from ~7.5%), adj. EPS ~$5.50 (from $5.50-5.75).
  // BEAR POINT: Europe, the profit engine, is now the region that is falling.
  // CALL (full transcript): the CEO says the industry is at its trough (~83% of mid-cycle)
  // with "some recovery" in 2027, uneven and "relatively slow" in Europe; no 2027 guide.
  // North American early orders are up high-teens to 20% in units, though he warned against
  // reading that across to tractors. NA breaks even at ~$2.2-2.3B of sales under current
  // tariffs; ~$40M of savings carry into 2027. ~$35M of tariff refunds helped 2026 so far.
  // Bear point: Latin American dealer stock is just under 5 months against a 3-month target,
  // so 2027 output there will run below retail; NA stock is near 7 months against 6.
  // MODEL: FY26 revGrowth [-1,-1,0] -> [-3,-2,-1]% (new guide low / mid / high); cash,
  // debt, shares to Sep 30. Analyst targets below are post-print (Dec 21). Sources: AGCO 8-K (Oct 29); Benzinga transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 30, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Guide cut. Net sales $2.61B (-1.0%, -3.7% cc). By region: EME $1.73B
  // (-4.7% cc), op margin 15.0% (still the profit engine); North America
  // $472M (+19.8% cc) but op margin -5.2%; Latin America $271M (-25% cc),
  // op margin -8.0%; APA $135M (-6.4% cc), 7.7%. Adj. op margin 6.6% (vs
  // 8.3%); adj. EPS $1.43 (vs $1.35), GAAP $1.08. H1: sales +0.5% cc, adj.
  // EPS $2.37, adj. op margin 5.6%, FCF ≈ -$347M (seasonal, but weak).
  // Buyback $345M in Q2; dividend $0.30/qtr. Cash $573M vs debt $2.73B.
  // H1 industry retail: NA tractors -9%/combines -7%; Brazil tractors -11%/
  // combines -39%; W. Europe tractors +3%/combines -3%.
  // FY26 OUTLOOK CUT: net sales $10.1-10.2B (from $10.5-10.7B), adj. op
  // margin ~7.5% (from 7.5-8%), adj. EPS $5.50-5.75 (from ~$6) — "weaker-
  // than-expected industry conditions, currency, more cautious outlook". NA
  // pressure continues through 2026, Brazil constrained, W. Europe flat.
  // Street: Buy (16), PT $98-151 (median $123); FY26E EPS $5.61, FY27E $7.45.
  // Stock ~$103 (round-tripped ~$121 Sep high). Net: trough is lasting
  // longer; recovery still a 2027+ bet — HOLD reinforced.
  // ─────────────────────────────────────────────────────────────────────────

  // Q1 2026 CALL UPDATE (May 5, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales ~$2.3B (+14% reported, +5% constant-currency). Op income
  // $80.7M (+60% YoY), reported margin 3.4% (+100bps); ADJ op margin 4.6%
  // (+50bps). Adj EPS $0.94 — more than doubled YoY (helped by a low 24% Q1
  // tax rate; FY ETR still guided 31-33%). Beat Street by ~$0.50. Regional
  // split is the story: EME net sales +9% cc, op margin >16% (income
  // +$104M YoY) — the profit engine; North America +9% cc sales but op
  // income -$27M YoY, BELOW breakeven (tariffs + factory underabsorption);
  // Latin America -30% cc, op income -$47M, below breakeven; APA +20%+ cc.
  // Parts ~$447M (-6% ex-FX). Dealer inventory: Europe ~4mo (target),
  // LatAm 4mo (from 5, target 3), NA ~7mo (target 6) — destocking on track.
  // CAPITAL: sold 49% of AGCO Finance US/Canada JVs to Rabobank for ~$190M;
  // +$350M buyback in Q2 (on $1B auth, $300M prior); dividend +3.4% to
  // $0.30/qtr ($1.20 annualized). FY26 GUIDE revised: net sales $10.5-10.7B,
  // adj EPS ~$6 (prior $5.50-6.00 mid $5.75 → modest raise), adj op margin
  // held 7.5-8%, FCF conv 75-100%. Bridge: +$0.50 Q1 beat, +$0.15 buyback,
  // +$0.20 cost savings; -$0.25 tariffs, -$0.20 softer LatAm/E.Europe,
  // -$0.20 freight → ~$6. Tariff cost now ~$135M (+$90M YoY, +$25M vs prior;
  // no IEEPA refund assumed). Restructuring savings raised to $60-70M
  // (run-rate >$200M). Industry ~86% of mid-cycle; NA large ag ~-15%, W.Eu
  // up modestly, Brazil/LatAm lowered (flat → modestly down). Mgmt: still
  // "around the trough", fleet age at peak, expects 2027+ migration to
  // mid-cycle. Net: structurally resilient (margin guide held through a
  // bigger tariff hit) but the cycle turn is still a 2027+ timing bet —
  // thesis confirmed, not inflected.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Hold', targetAvg: 124.33, numAnalysts: 12, asOf: 'Dec 21, 2026' },  // MarketBeat, 5 Buy / 5 Hold / 2 Sell, after the latest report. Before it: $98-151, median $123
  revGrowth: [
    [-0.03, -0.02, 0.01, 0.02, 0.02],   // Bear: FY26 at low end of cut guide; 2027 recovery fails
    [-0.02, 0.04, 0.02, 0.02, 0.03],    // Base: FY26 ≈ $9.9B guide mid, then a slow recovery
    [-0.01, 0.05, 0.06, 0.07, 0.06],     // Bull: 2027+ upcycle
  ],
  fcfMargin: [
    [0.055, 0.06, 0.065, 0.065, 0.07],
    [0.063, 0.07, 0.075, 0.08, 0.085],
    [0.068, 0.08, 0.09, 0.095, 0.10],
  ],
  exitMultiple: [7, 8, 8],
  desc: [
    'Cycle stalls: Europe keeps weakening, NA + LatAm hover near breakeven on tariffs and weak Brazil demand — EPS stuck around the ~$5.50 2026 level, multiple compresses. Bear 5yr target {target} ({cagr} annualized).',
    'Slow cycle normalization off a ~$5.50 2026 trough (guide cut at both Q2 and Q3) — EPS ~$10 by the end of the decade as Europe steadies and the NA and LatAm margins, just back above zero in Q3 2026, rebuild. Base 5yr target {target} ({cagr} annualized) — the model leans on a recovery the company keeps pushing out.',
    'Full ag upcycle + PTx scaling to $2B — EPS ~$15, share gains + buybacks. Bull 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.010, 0.025, 0.020],
  ebitdaProxy: [0.075, 0.10, 0.10],

  debtSafety: {
    netDebt: 2262,         // Sep 30 2026: $2,677M debt − $415M cash (seasonally high; ~$1.94B at YE25)
    ebitda: 990,           // approx. FY26E: adj. op income (~7.0% × $9.9B ≈ $0.69B) + D&A (~$0.3B)
    capexToOcf: 0.30,      // approximate
    fy: 'Q3 2026/FY26E',
    note: 'RED: ~2.3× EBITDA at September, up from ~1.8× at year-end, and the CapEx/OCF check (~30%) fails. Part of it is seasonal: working capital normally releases cash in Q4, which could bring it back near 2×, but two guidance cuts and heavy buybacks have removed the cushion. Partly offset by the Rabobank sale of 49% of the AGCO Finance US/Canada JVs (~$190M). Figures approximate.',
  },
  bullMaOptVal: 123.88 * 72.4 * 0.07,

  driverOverrides: [   // base entry carries no revPrem/fcfUplift premium (removed Oct 2026 — the base view lives in revGrowth/fcfMargin)
    {
      bbRate: 0.005,
    },
    {
      bbRate: 0.015,
    },
    {
      revPrem: [0.01, 0.015, 0.015, 0.015, 0.015],
      fcfUplift: [0.01, 0.01, 0.01, 0.015, 0.015],
      bbRate: 0.03,
    },
  ],
});
