import { defineStock } from './defineStock';

export const FRSH = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  ticker: 'FRSH',
  name: 'Freshworks Inc.',
  sector: 'Enterprise SaaS / ITSM & CX',
  themeColor: '#00B89C',
  currentPrice: 10.45,
  fairPriceRange: '$15.86 avg',  // 14 analysts, MarketBeat, Dec 18 2026
  shares0: 262,        // ~262M basic at Sep 30 2026 (Q3 call), down >7% YTD on buybacks; ~293M fully diluted
  rev25: 838.8,        // FY2025A; revGrowth[0] = FY26 (guide $965-966M, +15%), FY27E $1.10B (+14%)
  fcfMargin25: 0.28,
  taxRate: 0.20,
  cash: 697.3,         // Sep 30 2026 incl. marketable securities; before Torii/Robusta (closed Oct, price not found)
  debt: 34.6,          // leases (Jun 2026, stockanalysis); no borrowings
  beta: 1.40,
  costDebt: 0.05,
  rsRating: 75,  // estimated by rs_rating.py, 2026-12-24 (IBD 96 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Nov 3, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $245.4M (+14%), non-GAAP op income $73.2M (29.8% margin vs 21.0%,
  // ~$12M above the top of guidance), non-GAAP EPS $0.22 (vs $0.16; Q3 guide was
  // $0.18), GAAP EPS $0.07. Adj. FCF $73.9M (30.1%, +29%). EX (Freshservice) ARR
  // $588M (+22%, 59% of ARR); CX (Freshdesk) ARR $404M (+4%). Total ARR passed
  // $1B in October. NDR 104%; EX NDR 109% (111% in Q2).
  // GUIDE: Q4 revenue $253.5-254.5M, EPS ~$0.21. FY26 revenue $965-966M, non-GAAP
  // op income RAISED to $238-240M (from $222-228M), EPS ~$0.71 (from $0.66-0.68),
  // adj. FCF ~$265M held. CALL: smallest revenue beat in a while; analysts pressed
  // on EX slowing toward ~20% organic, and mgmt called 22% the right run-rate with
  // the $625M+ year-end EX ARR target INCLUDING acquired Torii (+$8-10M ARR with
  // Robusta). Sales cycles "elongated somewhat". 2027 outlook comes with Q4.
  // Bought back ~$27M in Q3, ~$235M YTD; $697M cash, no debt.
  // Model: cash and shares only. +15% FY26 and +14% FY27 still match the guide and
  // ARR mix (22% on 59% + 4% on 41% ≈ 15%); adj. FCF guide unchanged, so margins hold.
  // Sources: Freshworks 8-K and Q3 2026 call transcript (Nov 3 2026).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 4, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $237.4M (+16%, beat), GAAP net income $3.2M, adj. FCF $57.7M
  // (24.3%). FY26 GUIDE RAISED: revenue $963.5-966.5M (+15%), non-GAAP op
  // income $222-228M, non-GAAP EPS $0.66-0.68 (mid +8%), adj. FCF ~$265M
  // (27.5%). Q3 EPS guide $0.18. Street: Buy (17), PT $10-25 (median
  // $14.50); FY26E $965M / $0.67, FY27E $1.10B / $0.83. Stock $13.92 (~14×
  // FY26E adj. FCF; net cash ~$630M ≈ 17% of market cap).
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 15.86, numAnalysts: 14, asOf: 'Dec 18, 2026' },  // MarketBeat, 1 Strong Buy / 8 Buy / 5 Hold, after the latest report. Before it: $10-25, median $14.50

  // Targets are engine-computed from these inputs (see scenario cards); narrative uses {tokens} so it never drifts off the live price.
  // Bear: CX declines (worse than guided low-SD growth), EX decelerates below ~20%, NO re-rating — Rev CAGR ~5%, FCF margin ~22%, 6× exit
  // Base: EX ~20%+, CX low-SD (Q3 2026: +22% / +4%), FCF/share +20% (mgmt 3yr target) — Rev CAGR ~13%, FCF margin 28-30%, 14× exit
  // Bull: Freshservice captures enterprise ITSM; AI monetization scales — Rev CAGR ~18%, FCF margin 35%, 18× exit
  revGrowth: [
    [0.15, 0.06, 0.03, 0.02, 0.01],    // FY26 is effectively locked by the raised guide (+15%)
    [0.15, 0.14, 0.13, 0.12, 0.11],
    [0.15, 0.19, 0.18, 0.17, 0.16],
  ],

  // Recalibrated 10/11/2026 (targets too high): adjusted FCF (~27.5% margin) adds back ~15% of revenue in stock-based pay
  // (SBC ~$139M LTM vs ~$265M FY26 adj. FCF), so the DCF now uses SBC-adjusted FCF. Was [0.24→0.21, 0.276→0.30, 0.28→0.35]
  // → base $34-40, ~1.6× the highest analyst target, with a bear above today's price.
  fcfMargin: [
    [0.10, 0.09, 0.08, 0.08, 0.08],   // Bear: CX erodes, EX investment outruns cash
    [0.13, 0.14, 0.16, 0.18, 0.20],   // Base: ~27.5% adj. FCF less ~15% SBC, SBC intensity falls as revenue scales
    [0.14, 0.17, 0.20, 0.23, 0.25],   // Bull: platform scale + falling SBC intensity
  ],

  exitMultiple: [6, 14, 18],

  prob: [30, 50, 20],

  desc: [
    'CX (Freshdesk) ARR declines outright — worse than the prudent low-single-digit growth guide — as AI agents deflect tier-1 tickets, and EX, already slower at 22%, decelerates further as ServiceNow and Jira contest every enterprise ITSM deal. ' +
      'Revenue CAGR slows to ~5% and FCF after stock-based pay slips toward ~8% as continued EX investment outruns eroding CX cash. The market never re-rates the stock — the multiple stays distressed at ~6× EBITDA. ' +
      'Target ~{target} ({cagr} CAGR from {spot}); even this is floored mostly by ~$660M net cash plus five years of FCF, not by any re-rating.',
    'EX ARR keeps growing around 20% (22% in Q3 2026) toward $1B while CX grows low single digits (4% in Q3), with the Freshdesk Omni platform lifting ARPA ~2.5× on new customers. ' +
      'Restructuring (11% headcount cut + AI-assisted code generation) holds adjusted FCF near 28–30% (30% in Q3), and FCF after stock-based pay climbs from ~13% toward ~20% as SBC intensity falls; buybacks offset dilution. ' +
      'Revenue CAGR ~13%; exit at 14× EBITDA. Target ~{target} ({cagr} CAGR).',
    'Freshservice emerges as the genuine "affordable ServiceNow" — enterprise ITSM wins accelerate, Copilot and agentic AI (Agent Studio, MCP Gateway) scale into real monetization, and EX net dollar retention recovers above 110%. ' +
      'Adjusted FCF/share compounds well above the 20%/yr management floor as the investment cycle matures and non-GAAP operating margin expands. Revenue CAGR ~18%; FCF after stock-based pay reaches the mid-20s; 18× exit on platform premium. ' +
      'Target ~{target} ({cagr} CAGR), with ~$660M net cash cushioning the downside throughout.',
  ],

  thesis: [
    'EX deceleration is the key bear catalyst — if Freshservice growth drops toward the mid-teens, the re-rating thesis collapses. CX declines outright, worse than the guided low-single-digit ARR growth, as AI deflects tier-1 tickets. ' +
      'Freddy AI stays a low single-digit share of ARR (strong attach but thin monetization), too small to offset Freshdesk erosion. Non-GAAP margin gains stall after the jump to 30% in Q3 2026 and the stock stays at a single-digit FCF multiple — no re-rating.',
    'EX/CX divergence plays out as guided: Freshservice compounds ARR at around 20% while Freshdesk grows low single digits and lifts ARPA on Omni. Non-GAAP operating margin holds in the mid-to-high 20s (30% in Q3), validating the restructuring. ' +
      'The $400M buyback at ~{spot} retires a meaningful slice of the float while the market re-rates from a single-digit FCF multiple toward ~14×. Net cash of ~$660M covers a sizeable part of the market cap.',
    'Platform expansion into enterprise ITSM is durably underway: a second 7-figure EX deal signed, a record quarter for large EX lands, and AI is now core to the pitch in most large deals. ' +
      'Adjusted FCF/share compounding of 20%+ (management\'s explicit 2026–2028 guide) is achievable as EX re-accelerates to mid-20s growth and CX stabilizes. Rule of 40 is sustained (mid-teens growth + ~28% FCF margin), supporting an 18–20× FCF multiple.',
  ],

  bbRate: [0.01, 0.025, 0.04],
  ebitdaProxy: [0.10, 0.18, 0.25],    // EBITDA after SBC (non-GAAP op margin ~23% less ~15% SBC, rising with scale); was [0.16, 0.27, 0.35]
  bullMaOptVal: true,

  debtSafety: {
    netDebt: -663,         // Sep 2026: ~$697M cash and securities − ~$35M leases
    ebitda: 250,           // FY26E non-GAAP op income ~$239M (guide) + D&A (GAAP TTM EBITDA only ~$57M, SBC-heavy)
    fy: 'FY26E',
    note: 'Net cash ~$660M, essentially debt-free. Step 1 GREEN.',
  },

  burry: {
    sbc: 139,
    gaapNi: 180,
    buyback: 368,
    epsBasis: 'NON_GAAP',
    fy: 'FY2025',
    overstatementPct: 65,
    overstatementSource: 'estimated',
    note: 'Critical — LTM SBC $139M vs DTA-inflated GAAP NI $180M (includes $130M deferred-tax benefit; normalized NI ex-DTA ~$50M). Burry-adj (NI + SBC − buybacks) = −$49M because LTM buybacks ($368M, including large Q2-Q3 2025 ASR) dwarf SBC-adjusted earnings. This negative figure is atypical: aggressive buybacks at depressed prices are net-positive for long-term owners, not a Burry red flag. FCF lens ($237M LTM adj. FCF) is more representative — SBC/FCF = 59%, but $400M buyback authorization (spread over 2+ yrs) structurally retires dilution. Est. 65% reflects thin normalized earnings relative to SBC ($139M vs $50M ex-DTA) partially offset by buybacks exceeding SBC. Stock has declined ~76% from IPO ($36 → $8.50), so no MTM amplifier applies. Freshworks is an unusual case where buyback discipline reduces the Burry concern considerably over the next 2 years.',
  },
});
