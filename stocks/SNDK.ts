import { defineStock } from './defineStock';

export const SNDK = defineStock({
  ticker: 'SNDK',
  name: 'SanDisk Corporation',
  sector: 'NAND Flash Memory / AI Storage',
  themeColor: '#c0392b',
  currentPrice: 87.46,
  shares0: 1208,      // POST-SPLIT (8-for-1, trading adjusted from Nov 20 2026): Q2 FY27 diluted guide ~151M × 8
  rev25: 20250,       // FY26A (Jun 2026) $20.25B (+175%) — base year; revGrowth[0] = FY27 (consensus $49.3B, +143%)
  fcfMargin25: 0.57,  // FY26 FCF $11.49B / rev $20.25B
  taxRate: 0.13,
  cash: 5136,         // Oct 2 2026 cash; excludes $2.3B of marketable equity securities
  debt: 0,            // no borrowings on the Oct 2 2026 balance sheet
  beta: 1.9,
  costDebt: 0.05,
  rsRating: 34,  // estimated by rs_rating.py, 2026-12-24 (IBD 85 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  updatedOn: '12/25',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$85 - $375',  // stockanalysis.com analyst target range, Dec 11 2026 (post-split)
  // Q1 FY27 UPDATE (Oct 29, 2026) + 8-FOR-1 SPLIT (trading adjusted Nov 20, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Every per-share input in this file is now post-split; the older block below
  // quotes pre-split figures. Revenue $11.03B (+23% q/q, +378% y/y): datacenter
  // $4.80B (+61% q/q), edge $5.83B, consumer $397M (-29% q/q). Non-GAAP GM 85.1%,
  // EPS $49.51 pre-split = $6.19. Adjusted FCF $5.7B; $5.0B of buybacks. Q2
  // GUIDE: revenue $12.2-12.6B, GM 84.5-85.5%, EPS $55-57 pre-split = $6.88-7.13.
  // BEAR POINT: gross margin has stopped rising and consumer shrank; the stock
  // fell ~13% the next day and has roughly halved since October.
  // CALL (transcript read): ~50% of FY27 and ~two-thirds of FY28 bits are under
  // long-term agreements, mostly with investment-grade customers; CY27 bit demand
  // growth ~40% against its own mid-to-high-teens supply growth; only modest
  // price increases expected from here; 100% of excess cash to be returned.
  // MODEL: shares ×8; baseEps $214.82 pre-split ($26.85) -> $28.40; the
  // fade-from-peak CAGRs and exit multiples are unchanged. Street: Strong Buy
  // (25), PT $85-375 (median $243.75). The burry block is not refreshed.
  // Sources: Sandisk press release (Finviz); singjupost transcript; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q4 FY26 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $8.97B (+51% q/q; ~2/3 price, ~1/3 volume), non-GAAP EPS $39.25
  // (GAAP $43.97). FY26 revenue $20.25B (+175%), non-GAAP EPS $70.88. Q1 FY27
  // GUIDE: revenue $10.3-10.8B (slightly below consensus), EPS $44-46, adj.
  // GM 83-85% (!). New $14B buyback ($15.5B remaining). Street: Buy (25), PT
  // $1,000-3,600 (median $2,150); FY27E rev $49.1B / EPS $214.82, FY28E
  // $58.4B / $266.30. Stock $1,581.82 (~7.4× FY27E), up ~11× in 52 weeks.
  // Peak-cycle NAND pricing — modeled like MU (FY27E base, negative base CAGR).
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Strong Buy', targetLow: 85, targetMedian: 243.75, targetHigh: 375, numAnalysts: 25 },  // stockanalysis.com, Dec 11 2026 (post-split)

  modelType: 'EPS_PE',
  baseEps: 28.40,     // POST-SPLIT. FY27E (Jun 2027) non-GAAP EPS consensus (stockanalysis, Dec 11 2026; range $27.35-30.15). Q1 actual $6.19, Q2 guide ~$7.00. Prior $214.82 pre-split = $26.85.

  revGrowth: [
    [1.15, -0.25, -0.35, -0.05, 0.05],  // Bear: FY27 below consensus, then a classic NAND price collapse
    [1.40, 0.10, -0.25, -0.10, 0.05],   // Base: FY27 ≈ $48.6B, FY28 peak, then prices normalize
    [1.55, 0.20, 0.00, 0.05, 0.08],     // Bull: AI storage demand absorbs new supply; plateau, no bust
  ],
  fcfMargin: [
    [0.50, 0.30, 0.10, 0.08, 0.12],
    [0.55, 0.50, 0.35, 0.25, 0.25],
    [0.58, 0.55, 0.45, 0.38, 0.35],
  ],
  exitMultiple: [9, 14, 22],

  epsCagr: [-25, -8, 5],   // MU-consistent peak-cycle framing: FY32 EPS ≈ $6.7 / $18.7 / $36.2 vs FY27E $28.40 (split-adjusted)
  exitPE: [8, 12, 14],     // Trough / mid-cycle / sustained-tightness multiples
  prob: [30, 45, 25],

  desc: [
    'NAND oversupply returns as Samsung, SK Hynix, Kioxia and Chinese suppliers chase record margins with new bit output. Prices fall sharply from the FY27 peak, margins collapse and EPS shrinks roughly three-quarters by FY32; the stock de-rates to a trough ~8x multiple. 5yr target {target} ({cagr} annualized).',
    'Q1 FY27 revenue was $11.0B at an 85% gross margin and Q2 is guided to ~$12.4B. FY27 lands near ~$49B of revenue and ~$28 of EPS (after the 8-for-1 split) and FY28 is the peak; pricing then normalizes as supply catches up. AI enterprise-SSD demand keeps margins above prior troughs, and buybacks shrink the share count. EPS ends ~a third below the FY27 peak at a mid-cycle 12x. 5yr target {target} ({cagr} annualized).',
    'AI inference and storage become the dominant NAND demand driver; supply discipline holds and pricing plateaus rather than collapses. EPS grows modestly from the FY27 peak and the market pays ~14x for a structurally less cyclical NAND business. 5yr target {target} ({cagr} annualized).',
  ],

  ebitdaProxy: [0.12, 0.30, 0.46],
  bbRate: [0.003, 0.008, 0.015],
  bullMaOptVal: false,

  burry: {
    sbc: 54,
    gaapNi: 4507,
    buyback: 102,
    epsBasis: 'GAAP',
    fy: 'LTM Q3 FY26',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'Pristine — SBC is extraordinarily low for a company of this size ($54M LTM vs $4.5B GAAP NI = 1.2% naive ratio). Buybacks ($102M) nearly 2× SBC. The stock is still up many times over since the Feb 2025 spinoff, creating large unvested award values, but annual SBC flow remains minimal. Estimated 10% overstatement using MTM amplifier (6×) partially offset by buyback credit. Watch closely as SBC ratchets up with stock re-pricing.',
  },

  debtSafety: {
    netDebt: -5136,        // Oct 2 2026
    ebitda: 35000,         // Q1 FY27 operating income $8.8B annualized — approximate, before D&A
    fy: 'Q1 FY27',
    note: 'Net cash of $5.1B with no borrowings, after $5.0B of buybacks in one quarter; $2.3B of marketable equity is not counted. The fab-lite Kioxia joint venture keeps capex light. The risk is the NAND cycle, not leverage.',
  },
});
