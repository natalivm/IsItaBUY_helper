import { defineStock } from './defineStock';

export const CRDO = defineStock({
  ticker: 'CRDO',
  name: 'Credo Technology Group Holding',
  sector: 'Semiconductors · AI Interconnect',
  themeColor: '#d4af37',
  updatedOn: '12/25',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 94.15,
  fairPriceRange: '$105 - $310',  // stockanalysis.com analyst target range, Dec 14 2026
  shares0: 199.3,      // Q2 FY27 non-GAAP diluted
  rev25: 1311,         // FY26A (Apr 2026) ≈ $1.31B (approx.) — base year; revGrowth[0] = FY27 (consensus $2.50B, FY28E $3.87B)
  fcfMargin25: 0.35,
  taxRate: 0.08,
  cash: 873,           // Oct 31 2026 cash + ST investments
  debt: 0,             // none on the Oct 31 2026 balance sheet
  beta: 2.58,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 6.32,       // FY27E (Apr 2027) non-GAAP EPS — stockanalysis consensus (Dec 14 2026; range $6.03-6.50). Q1 $1.20 + Q2 $1.36, so H2 must earn ~$3.76. Prior $3.12 was the FY26 basis.
  rsRating: 31,  // estimated by rs_rating.py, 2026-12-24 (IBD 93 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // Q2 FY27 UPDATE (Dec 1, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $540.2M (+101.5% y/y, +12.8% q/q), above the $525-535M guide.
  // Non-GAAP GM 67.6% (GAAP 63.9%). Non-GAAP EPS $1.36, GAAP $0.80. Cash + ST
  // investments $872.6M, no debt. Q3 GUIDE: revenue $645-655M (~+20% q/q),
  // non-GAAP GM 65-67%, opex $100-105M. BEAR POINT: gross margin guided down
  // again as the mix shifts, and SBC was $102M in the quarter (19% of revenue).
  // Stock fell ~3% the next day and further that week.
  // CALL: @@CRDO@@
  // MODEL: baseEps $6.31 -> $6.32 (consensus barely moved); paths unchanged. Q3
  // guidance is consistent with ~$2.5B for FY27 but needs a strong Q4. The burry
  // block is not refreshed. Street: Strong Buy (21), PT $105-310, median $200
  // (was $288.50).
  // Sources: Credo 8-K press release (SEC); stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q1 FY27 UPDATE (Sep 1, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $479.0M (+115% y/y, +9.6% q/q) vs ~$471.8M consensus. Non-GAAP
  // GM 68.0% (GAAP 64.5%). Non-GAAP EPS $1.20 (vs ~$1.17), GAAP $0.67. Cash
  // + ST investments $764M. Q2 GUIDE: revenue $525-535M, non-GAAP GM 67-69%.
  // Stock fell ~8% on margin concerns despite the beat. Street: Strong Buy
  // (20), PT $185-315 (median $288.50); FY27E EPS $6.31 / rev $2.50B, FY28E
  // $9.69 / $3.87B. Stock $216.55 (~34× FY27E / ~22× FY28E).
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Strong Buy', targetLow: 105, targetMedian: 200, targetHigh: 310, numAnalysts: 21 },  // stockanalysis.com, Dec 14 2026
  revGrowth: [
    [0.75, 0.20, 0.08, 0.05, 0.05],   // Bear: FY27 below consensus; AI capex cools, top customers pause
    [0.91, 0.45, 0.22, 0.15, 0.12],   // Base: FY27 ≈ consensus $2.50B, FY28 +45% (haircut vs +55% consensus), then fade
    [0.95, 0.60, 0.35, 0.25, 0.18],   // Bull: ZeroFlap/SiPho/ALC all ramp
  ],
  fcfMargin: [
    [0.20, 0.19, 0.18, 0.17, 0.17],
    [0.30, 0.30, 0.28, 0.27, 0.26],
    [0.35, 0.36, 0.37, 0.38, 0.38],
  ],
  exitMultiple: [12, 16, 19],
  desc: [
    'AI capex cools sharply after the current demand surge. The top three customers, still the large majority of revenue, pause or slow orders, ' +
      'and the AEC market matures faster than expected as CPO gains traction. ZeroFlap Optics and ALC ramps disappoint. ' +
      'Gross margins compress to the low 60s. The binding visibility delays the pain but does not prevent it. ' +
      'EPS compounds only ~10% from the $6.32 FY27E base and the multiple compresses to 18×. 5yr target {target} ({cagr} annualized).',
    'The core AEC and IC business grows steadily as AI infrastructure buildout continues. Q2 FY27 revenue doubled to $540M and Q3 is guided to ~$650M, though gross margin is guided down to 65-67%. FY27 roughly doubles revenue (~$2.5B consensus), FY28 grows ~45%, ' +
      'with combined optical >$500M, but growth decelerates more quickly in FY28-29 as the initial hyperscaler deployment wave matures. ZeroFlap Optics contributes meaningfully ' +
      'but ALC, OmniConnect, and stand-alone SiPho PICs ramp slower than hoped. Gross margins normalize to the 63-65% range as Dust integration creates short-term cost noise. ' +
      'Customer diversification improves but top-3 concentration remains above 70%. EPS compounds ~18% from $6.32 at a ~25× exit. 5yr target {target} ({cagr} annualized).',
    'AEC longevity holds as copper remains the reliability and power-efficiency winner through the 200G-per-lane transition. ' +
      'ZeroFlap Optics ramps strongly in FY27 with 4+ customers, proving reliability-first optical is a new category, and the DustPhotonics PIC integration drives margin uplift through vertical integration. ' +
      'Stand-alone SiPho PIC business compounds against a $6B-by-2030 TAM with hyperscaler design wins and a 3.2T roadmap. ' +
      'ALCs bridge the gap to mid-reach optical in FY28, and OmniConnect Weaver unlocks $1,000+ content per GPU in the inference market. ' +
      'The Chimera acquisition accelerates protocol IP across UALink, ESUN, and Ethernet, while Dust positions Credo for CPO/NPO scale-up alongside the micro-LED bet. ' +
      'AI infrastructure spending proves to be a decade-long megatrend. EPS compounds ~28% at a ~30× exit. 5yr target {target} ({cagr} annualized).',
  ],

  epsCagr: [10, 18, 28],   // Q1 FY27: base 20→18 — now compounding off the FY27E base ($6.31): FY28 +54% consensus, then a fade
  exitPE: [18, 25, 30],
  prob: [15, 45, 40],

  bbRate: [0, 0, 0],
  ebitdaProxy: [0.15, 0.25, 0.38],

  debtSafety: {
    netDebt: -873,         // no debt, $873M cash & ST investments (Oct 31 2026)
    ebitda: 1150,          // FY27E: ~46% non-GAAP op margin × ~$2.5B — approximate
    fy: 'FY27E',
    note: 'GREEN by Step 1 — net cash, essentially no debt. The balance-sheet issue is SBC dilution (Tragic Burry tier).',
  },

  burry: {
    sbc: 161,
    gaapNi: 250,
    buyback: 16,
    epsBasis: 'NON_GAAP',
    fy: 'FY25 LTM',
    overstatementPct: 80,
    overstatementSource: 'estimated',
    note: 'Tragic — TIKR LTM actuals: SBC $161M (15.1% of revenue), buybacks just $16M (covers 10% of SBC). Operating leverage just inflected dramatically: -19% margin FY24 → +30% LTM. GAAP NI ~$250M LTM (improving fast). The catch: diluted shares 155M (FY24) → 186M (LTM) = +20% in ONE year, on top of post-IPO baseline of 88M (FY22). SBC = 47% of CFO, 57% of FCF — half of reported FCF is SBC addback (true owner FCF ~11.5% margin vs headline 26.6%). 4y MTM extreme (~13-15× since IPO) breaks the formula. The 80% estimate places CRDO between PLTR (70%, more mature buyback) and the deeply broken cohort. CRDO\'s operational excellence (68% gross margin, 30% operating margin, 107% revenue CAGR) is genuine; the question is whether SBC will normalize as growth matures, or remain structurally elevated. Watch FY27 share count trajectory.',
  },
});
