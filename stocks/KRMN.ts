import { defineStock } from './defineStock';

export const KRMN = defineStock({
  ticker: 'KRMN',
  name: 'Karman Holdings Inc.',
  sector: 'Aerospace, Defense, Hypersonics & Space Systems',
  themeColor: '#0d9488',
  currentPrice: 38.33,
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$63 - $100',  // stockanalysis.com analyst target range, Oct 22 2026 (pre-Q3 print)
  shares0: 132.5,
  rev25: 471.5,        // FY2025; FY26 guide $755-760M (+61%, raised at Q3), FY27E consensus $951M (pre-print, +26%)
  fcfMargin25: 0.08,
  taxRate: 0.21,
  cash: 68,            // Sep 30 2026 (Q3 release)
  debt: 859,           // Sep 30 2026: $851.5M long-term + $7.3M current, mostly acquisition term loan
  beta: 1.27,
  costDebt: 0.060,
  rsRating: 19,         // IBD RS per user, 10/10/2026 (was 14)
  rsTrend: 'falling',
  ratingOverride: 'HOLD',  // Kept at Q2 2026: fundamentals are strong (rev +58%, record $1.3B backlog, guide raised) and the model screens BUY, but the stock kept sliding ($48 → $33) on space-launch concerns with RS in the teens — HOLD until price action stabilizes. Revisit with a fresh RS.
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Nov 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $201.6M (+66%, +25% organic), adj. EPS $0.19 (vs $0.10), GAAP $0.16,
  // adj. EBITDA $60.5M (30.0% margin vs 31.0%). Tactical missiles +52%,
  // hypersonics / strategic defense +40%, maritime $45M, space & launch -7%.
  // Backlog $1.7B (+108% vs YE25) on ~$465M of bookings incl. a $218M THAAD
  // agreement. FY26 GUIDE RAISED: revenue $755-760M (was $730-745M), adj.
  // EBITDA $225-227M (was $215-222.5M). CALL: 2027 organic growth 20-25% at
  // ~30% EBITDA margin; space & launch expected to rebound in 2027; two more
  // seven-year agreements expected in 2026, some pricing not final until 1H27.
  // BEAR: net debt $791M (+$325M this year on acquisitions), ~3.2x run-rate
  // EBITDA, <3x targeted by year-end; second-half FCF only ~$20M+; a material
  // weakness still being remediated; ULA launch slips hurt the quarter.
  // Street: no post-print consensus found; Oct 22 figures kept (FY26E EPS $0.59,
  // FY27E $0.95 / $951M). MODEL: FY26 growth to guide, FY26 FCF margin cut
  // to what second-half guidance implies, net debt updated; EPS inputs unchanged.
  // Sources: 8-K Ex. 99.1, call transcript (tradingkey.com), stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $182.1M (+58%, +24% organic). Record net income $14.0M (+106%),
  // EPS $0.11 (vs $0.05). Record adj. EBITDA $54.6M (+55%). Record backlog
  // $1.3B (+65% vs FY25 YE) on ~$500M of bookings. FY26 GUIDE RAISED:
  // revenue $730-745M, adj. EBITDA $215-222.5M. Yet the stock slid ~$48
  // (Jul 31) → $32.59; commentary flags softness in space-launch revenue
  // masked by the defense backlog. Street: Strong Buy (12), PT $63-100
  // (median $80); FY26E EPS $0.59 / rev $741M, FY27E $0.95 / $949M. ~55×
  // FY26E / ~34× FY27E. (No split — the stock simply fell.)
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Strong Buy', targetLow: 63, targetMedian: 80, targetHigh: 100, numAnalysts: 13 },  // stockanalysis.com, Oct 22 2026

  revGrowth: [
    [0.60, 0.12, 0.10, 0.08, 0.07],   // Bear: FY26 ~locked at guide; program delays + space-launch weakness after
    [0.607, 0.255, 0.20, 0.15, 0.12], // Base: FY26 ≈ $758M guide, FY27 ≈ $951M (mgmt: 20-25% organic), decelerating
    [0.612, 0.40, 0.30, 0.25, 0.20],  // Bull: hypersonic prime wins + launch recovery
  ],
  fcfMargin: [
    [0.04, 0.09, 0.10, 0.10, 0.10],   // FY26: second-half FCF guided to ~$20M+ (~5% of revenue)
    [0.05, 0.12, 0.14, 0.15, 0.16],
    [0.05, 0.15, 0.18, 0.20, 0.22],
  ],
  exitMultiple: [10, 16, 22],

  modelType: 'EPS_PE',
  baseEps: 0.59,        // FY2026E EPS — stockanalysis consensus (Oct 22 2026, before the Q3 print; FY27E $0.95, +61%). Q3 adj. EPS $0.19. Prior $0.72 overstated the base.
  epsCagr: [18, 24, 35],   // Base 26→24: FY27E +61% then decelerating
  exitPE: [20, 32, 40],    // Was [25, 40, 48] — 40× is rich for defense; 32× still a growth premium
  prob: [25, 50, 25],

  desc: [
    'Defense budget pressure, program delays and further launch slips slow growth to 7–12% per year while acquisition debt keeps cash tight. Re-rating toward normal defense multiples (~20×). 5yr target {target} ({cagr} annualized).',
    'Hypersonics and missile production ramp as contracted: FY26 revenue ~$758M (raised guide, +61%), FY27 ~$951M, backlog at a record $1.7B, decelerating to ~12% by FY30. EPS compounds ~24% from $0.59 at a ~32× exit. 5yr target {target} ({cagr} annualized).',
    'Karman becomes a Tier-1 defense systems supplier. Hypersonic prime contracts land, launch volume recovers and accelerates, FCF margins reach ~22%. 5yr target {target} ({cagr} annualized).',
  ],

  bbRate: [0, 0, 0],

  burry: {
    sbc: 30,
    gaapNi: 95,
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 27,
    overstatementSource: 'estimated',
    note: 'New IPO with short MTM history; SBC ~6% of revenue vs. $90M+ normalized GAAP NI — manageable dilution, OK tier.',
  },

  debtSafety: {
    netDebt: 791,        // Sep 30 2026 (company figure on the Q3 call)
    ebitda: 226,         // FY26E adj. EBITDA guide midpoint ($225-227M)
    capexToOcf: 0.50,    // Q3 2026: $13.4M capex / $26.7M operating cash flow
    fy: 'Q3 2026 / FY26E',
    note: 'Net leverage ~3.5× FY26E adj. EBITDA (~3.2× on management\'s Q3 run-rate) after 2026 acquisitions added ~$325M of net debt → step 3, and capex takes about half of operating cash flow → RED. Mitigant: management targets below 3× by year-end and lower in 2027, and the $150M revolver is undrawn.',
  },
});
