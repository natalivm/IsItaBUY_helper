import { defineStock } from './defineStock';

export const MU = defineStock({
  ticker: 'MU',
  name: 'Micron Technology',
  sector: 'DRAM / NAND Flash Memory',
  themeColor: '#1a73e8',
  currentPrice: 680.03,
  shares0: 1150,       // Q1 FY27 non-GAAP diluted; ~25M more shares bought back since Dec 9
  rev25: 133190,       // FY26A (FYE ~Aug/Sep 2026) $133.2B — base year; revGrowth[0] = FY27 (consensus $277.6B)
  fcfMargin25: 0.44,   // FY26 FCF ~$59.0B (stockanalysis)
  taxRate: 0.138,
  cash: 119133,        // Dec 3 2026: cash, short- and long-term investments; ~$19B of buybacks have followed
  debt: 4744,          // Dec 3 2026
  beta: 1.7,
  costDebt: 0.05,
  rsRating: 66,  // estimated by rs_rating.py, 2026-12-31 (IBD 94 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  updatedOn: '01/01',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$361 - $3,000',  // stockanalysis.com analyst target range, Dec 18 2026

  // Q1 FY27 UPDATE (Dec 17, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $63.6B (+366% y/y, +17% q/q) vs the ~$61.5B guide; DRAM $46.5B,
  // NAND $16.6B. GM 87.0%, non-GAAP EPS $39.93 (GAAP $41.19), adjusted FCF
  // $36.5B. Q2 GUIDE: revenue $68.0B ±$1.5B, GM ~87%, EPS $43.50 ±$1.00.
  // CALL (transcript read): ~80% of FY27 and ~half of FY28 volume committed; 29
  // strategic customer agreements, $172B of remaining performance obligations;
  // CY27 HBM sold out at significantly higher prices. DRAM and NAND expected to
  // stay tight through CY28. ~$19B of stock repurchased since Dec 9. BEAR POINT:
  // GM was flat q/q and is guided flat, with Q2 price gains largely offset by
  // costs; DRAM price growth slowed to ~10% q/q; management declined to say how
  // long margins last. Export controls and weak PCs/phones trim bit demand.
  // Stock fell ~6% the next day. Street: Strong Buy (48), PT $361-3,000, median
  // cut to $1,200 from $1,550; FY27E EPS $180.45 / rev $277.6B.
  // MODEL: baseEps $176.15 -> $180.45 (same fiscal year); the fade-from-peak
  // CAGRs and exit multiples are unchanged. The burry block is not refreshed.
  // Sources: Micron 8-K press release (SEC); Benzinga transcript; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q4 FY26 UPDATE (Sep 30, 2026) — first data review since Q2
  // ─────────────────────────────────────────────────────────────────────────
  // An unprecedented memory super-cycle. Q4 revenue $54.23B (vs $41.46B in
  // Q3; ~$51.1B consensus). GAAP GM 86.8%. GAAP NI $37.7B ($32.87/sh);
  // non-GAAP $38.4B ($33.42/sh). Core Data Center $18.0B revenue at 90% GM /
  // 85% op margin. FY26 revenue $133.2B. Q1 FY27 GUIDE: revenue ~$61.5B
  // ±$1.5B (above consensus); one analysis puts EPS ~$38 and GM ~86%
  // (unconfirmed). Most 2027 HBM supply already contracted at significantly
  // higher prices; first custom-HBM collaboration with NVIDIA. Street:
  // Strong Buy (49), PT $361-3,000 (median $1,550); FY27E EPS $176.15 / rev
  // $275.2B, FY28E $206.33 / $320.6B. Stock $1,029 — ~6× FY27E EPS.
  // MODEL REBUILD: base = FY27E consensus EPS treated as the cycle PEAK;
  // scenarios model the earnings fade toward mid-cycle by FY32 (base
  // -10%/yr), not growth off a peak. A memory trough has always followed a
  // memory peak — the question is depth and timing, not direction.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Strong Buy', targetLow: 361, targetMedian: 1200, targetHigh: 3000, numAnalysts: 48 },  // stockanalysis.com, Dec 18 2026

  modelType: 'EPS_PE',
  baseEps: 180.45,     // FY27E (Aug 2027) non-GAAP EPS — stockanalysis consensus (Dec 18 2026; range $162.50-192.85). Q1 FY27 actual $39.93, Q2 guide $43.50. Prior $176.15 (Oct).

  revGrowth: [
    [0.80, -0.40, -0.35, 0.00, 0.08],   // Bear: FY27 below consensus, then a classic memory bust
    [1.01, -0.15, -0.25, -0.10, 0.05],  // Base: FY27 ~$268B = Q1 actual + Q2 guide, then flat (haircut vs $278B consensus; was 0.95), then the cycle normalizes
    [1.07, 0.16, 0.00, 0.05, 0.08],     // Bull: consensus FY27-28, HBM discipline holds the plateau
  ],
  fcfMargin: [
    [0.05, 0.02, -0.02, 0.05, 0.10],
    [0.22, 0.18, 0.20, 0.22, 0.22],
    [0.35, 0.38, 0.38, 0.36, 0.34],
  ],
  exitMultiple: [8, 14, 22],

  // Earlier: Q2 FY26 EPS $12.20; Q3 FY26 guidance $19.15. Old CAGRs (-8/5/18 off $55) would compound off a PEAK if left
  // unchanged on the $176 base — rebuilt as a fade from peak.
  epsCagr: [-25, -10, 5],   // FY32 EPS ≈ $43 / $107 / $230 vs FY27E $180
  exitPE: [8, 12, 14],      // Trough / mid-cycle / sustained-oligopoly multiples
  prob: [30, 45, 25],

  desc: [
    'The super-cycle ends the way memory cycles always have: Samsung and SK Hynix add HBM and commodity capacity into peak pricing, contracted volumes roll off, and ASPs collapse. EPS falls ~25%/yr from the $180 FY27E peak toward ~$40 by FY32 and the stock trades at a trough ~8×. ' +
      '5yr target {target} ({cagr} annualized).',
    'Q1 FY27 revenue was $63.6B at an 87% gross margin and Q2 is guided to ~$68B. FY27 lands near consensus (about 80% of volume is committed), FY28 holds up, then the cycle normalizes: pricing eases, margins fall from the high-80s, and EPS fades ~10%/yr to ~$107 by FY32 — still far above any prior cycle. The market pays a mid-cycle ~12×. ' +
      '5yr target {target} ({cagr} annualized) — cheap on FY27 EPS, but peak EPS is not durable EPS.',
    'AI memory demand structurally breaks the cycle: HBM oligopoly discipline holds, custom HBM and multi-year customer agreements deepen lock-in, and EPS keeps edging up from the FY27 peak (~5%/yr) as CHIPS-Act fabs cut costs. The market awards ~14× on structurally de-risked earnings. ' +
      '5yr target {target} ({cagr} annualized).',
  ],

  ebitdaProxy: [0.15, 0.40, 0.58],
  bbRate: [0.002, 0.005, 0.010],
  bullMaOptVal: false,

  burry: {
    sbc: 309,
    gaapNi: 62000,
    buyback: 528,
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Pristine — SBC ~$309M vs FY26 GAAP NI far above the old ~$62B estimate (Q4 FY26 alone $37.7B) — <1% ratio. Stock ~8× from FY23 trough amplifies unvested award values but annual SBC flow remains minimal. Watch closely — SBC may ratchet up with stock repricing at next grant cycle.',
  },

  debtSafety: {
    netDebt: -114389,      // Dec 3 2026: $4.7B debt − $119.1B cash and investments
    ebitda: 212000,        // Q1 FY27 operating income ~$53B annualized — approximate, before D&A
    fy: 'Q1 FY27',
    note: 'Net cash of ~$114B at Dec 3 2026, before ~$19B of buybacks later in the month. The FY23 trough saw net debt of ~$5B, which shows how violently cash swings with the cycle. Q1 net capex was $11.7B against $48.2B of operating cash flow.',
  },
});
