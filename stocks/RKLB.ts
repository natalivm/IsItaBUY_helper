import { defineStock } from './defineStock';

export const RKLB = defineStock({
  ticker: 'RKLB',
  name: 'Rocket Lab USA, Inc.',
  sector: 'Space Launch / Defense Space Infrastructure',
  themeColor: '#a855f7',
  updatedOn: '01/01',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 51.95,
  fairPriceRange: '$40 - $127',  // stockanalysis.com analyst target range (Dec 18 2026)
  shares0: 680.2,         // Sep 30 2026 (8-K): 639.2M common + 41.0M preferred — up from 534M via ATM equity sales
  rev25: 602,             // FY2025 actual revenue; revGrowth[0] = FY26 (consensus $984M, +63.5%; 9M actual $702M + Q4 guide $270-290M). Pre-Q3 FY27E was $1.36B
  fcfMargin25: -0.10,     // FY25; 9M 2026 FCF about −$211M (−30% of revenue)
  taxRate: 0.21,
  cash: 4704,             // Sep 30 2026 cash + marketable securities (8-K) — $3.9B raised via ATM in 9M; largely earmarked for the pending Iridium purchase
  debt: 17,               // converts almost fully converted (8-K)
  beta: 1.95,
  costDebt: 0.05,
  // ratingOverride 'HOLD' removed 10/11/2026: it split the difference between a deeply overvalued DCF and extreme RS momentum; RS has collapsed (98 → 25), so the model's OVERVALUED stands.

  rsRating: 47,  // estimated by rs_rating.py, 2026-12-31 (IBD 25 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Nov 9, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $267.8M (+73%, vs ~$258M consensus); non-GAAP GM 38.4% (41.9% a
  // year ago); net loss $79.7M ($0.12/sh); adj. EBITDA −$18.0M. Backlog
  // $3.57B (+52% q/q), 117 launches of which 16 Neutron. Q4 GUIDE: revenue
  // $270-290M (consensus $266M), non-GAAP GM 39-41%, adj. EBITDA −$14 to −20M.
  // NEUTRON: first launch now no earlier than 2027.
  // IRIDIUM: ~$8B purchase announced Jun 29, still pending; funded by a
  // completed ATM ($3.9B raised in 9M). Shares incl. preferred ~680M (+14% in
  // a quarter). Cash and securities ~$4.7B.
  // CALL (full transcript): the CEO tied the Neutron delay to voids found in the Stage 1
  // propellant tank's forward dome; a replacement is laminated, but tank tests, wet dress
  // rehearsals and static fires are all still ahead and he would give no date inside 2027.
  // Eight Neutron flights sold at a new $70M base price, with deposits and cancellation
  // fees. ~33% of backlog (~$1.2B) should convert within 12 months. Iridium is fully
  // financed with shareholder approval; regulators remain. Adj. EBITDA should turn positive
  // ~6 months after a successful Neutron test flight.
  // BEAR POINT: free cash outflow stays elevated until Neutron flies, and a loss reserve is
  // already booked on its second flight. The stock fell after the print.
  // Street (Dec 18): Buy (22), PT $40-127 (median $95, was $107); FY26E rev
  // $984M / EPS $0.01. FY27E not visible (paywalled).
  // MODEL: shares, cash and debt from the 8-K; FY26 growth moved to the guide;
  // later years unchanged. Standalone — Iridium is not modelled until it closes.
  // Sources: SEC 8-K, Motley Fool transcript, stockanalysis.com, Workboat (deal size).
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 10, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue ~$234M (+62%, beat; Space Systems $189.5M, Launch $44.6M),
  // record backlog ~$2.36B (+137%), non-GAAP GM 41.5%; EPS missed; FCF
  // −$110M. Q3 GUIDE: revenue $250-265M (above consensus), non-GAAP GM
  // 35-37% (satellite mix). Neutron not yet flown — CEO says the year-end
  // window "is starting to slip away". Street: Buy (22), PT $64-150 (median
  // $107); FY26E rev $961M / EPS −$0.05, FY27E $1.36B / $0.06. Stock $68.21
  // (~42× FY26E sales); ~$2.25B net cash after ATM raises.
  // ─────────────────────────────────────────────────────────────────────────




  analystConsensus: { rating: 'Buy', targetLow: 40, targetMedian: 95, targetHigh: 127, numAnalysts: 22 },  // stockanalysis.com (Dec 18 2026)

  revGrowth: [
    [0.62, 0.25, 0.22, 0.18, 0.15],  // Bear: FY26 ~locked by Q4 guide; Neutron delays, launch competition
    [0.63, 0.40, 0.33, 0.25, 0.20],  // Base: FY26 ≈ $982M, FY27 ≈ $1.37B; Neutron flies 2027
    [0.65, 0.60, 0.45, 0.35, 0.25],  // Bull: Neutron operational, SpaceX-alternative thesis confirmed
  ],

  fcfMargin: [
    [-0.35, -0.15, -0.05, 0.03, 0.07], // Bear: prolonged burn, margins slow to develop
    [-0.30, -0.05,  0.05, 0.10, 0.15], // Base: FY26 heavy Neutron burn, FCF positive by year 3
    [-0.25,  0.03,  0.12, 0.18, 0.22], // Bull: rapid FCF inflection as Neutron scales
  ],

  exitMultiple: [10, 18, 28],
  termGrowth: [0.015, 0.025, 0.030],

  ebitdaProxy: [0.40, 0.55, 0.70],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'Neutron faces repeated delays and cost overruns, and Electron share erodes as SpaceX rideshare captures more small-sat demand. Revenue growth decelerates toward ~15% by year 5, FCF barely breaks even and dilution continues. The market re-rates from infrastructure premium to launch commodity. 5yr target {target} ({cagr} annualized).',
    'Neutron, now due no earlier than 2027, flies and ramps; Q3 revenue rose 73% and the backlog reached a record ~$3.6B. The pending Iridium purchase is not in these numbers. FCF turns positive in year 3 and reaches ~15% margin by year 5 on ~$2.5B+ revenue. Even so, the DCF cannot support today\'s premium. 5yr target {target} ({cagr} annualized).',
    'Neutron becomes operational and wins major launch contracts from DoD, NASA and commercial operators; the satellite and defense businesses scale with Golden Dome-era budgets. Revenue approaches ~$4B by year 5 at a 22% FCF margin and RKLB is re-rated as a space infrastructure platform. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'At ~40× sales, a single Neutron execution miss re-rates the stock dramatically. RKLB competes with well-funded incumbents (SpaceX) in both small and medium launch. SBC on a GAAP-loss company plus ongoing ATM equity sales create persistent dilution, and a high WACC penalizes the distant FCF inflection.',
    'Defense exposure (Space Force, SDA, Anduril hypersonics) provides durable revenue with high switching costs. A record ~$3.6B backlog supports near-term visibility, Q3 revenue grew 73% and the Q4 guide was above consensus. Eight Neutron flights were sold at a new $70M base price. Neutron has the potential to multiply TAM and FCF per launch.',
    'If Neutron succeeds, RKLB becomes the only public pure-play on launch + satellites + defense space infrastructure. Space Force budgets and the Golden Dome backdrop support the SpaceX-analog thesis: one company owning the stack from launch to payload to orbit.',
  ],

  burry: {
    sbc: 135,
    gaapNi: -120,
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 65,
    overstatementSource: 'estimated',
    note: 'Critical tier: SBC $120–150M on a GAAP-loss company with zero buybacks. Recent filings introduced a potential $3B equity distribution program. Stock rose several-fold in 2025 — MTM amplifier is extreme. GAAP framework technically mandates Tragic (NI < 0), but unlike pure pre-revenue names, RKLB has real (~$1B FY26E) revenue and a visible FCF inflection path.',
  },

  debtSafety: {
    netDebt: -4690,        // Sep 2026 (8-K): ~$4.70B cash and securities − ~$0.02B debt
    ebitda: -150,          // approximate, not refreshed (negative while scaling); moot given net cash
    fy: 'Q3 2026',
    note: 'GREEN by net cash, ~$4.7B after heavy ATM equity sales. Most of it is raised to pay for the pending ~$8B Iridium acquisition, so this will change when the deal closes. No solvency risk today; dilution is the cost.',
  },
});
