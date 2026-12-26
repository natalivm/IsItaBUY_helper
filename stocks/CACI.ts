import { defineStock } from './defineStock';

export const CACI = defineStock({
  ticker: 'CACI',
  name: 'CACI International Inc.',
  sector: 'Defense IT / National Security Services',
  themeColor: '#1d4ed8',
  updatedOn: '12/25',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 705.56,
  fairPriceRange: '$725 - $925',  // stockanalysis.com, six post-Q1 analyst targets (Oct 23-27 2026)
  shares0: 22.1,
  rev25: 9570,           // FY2026A (Jun 2026) $9.57B (+10.9%) — base year; revGrowth[0] = FY27 (guide $10.7-10.9B, ~+12.9% mid; consensus $10.78B)
  fcfMargin25: 0.077,    // FY2026A FCF $735M / $9.57B
  taxRate: 0.21,
  cash: 279,             // Sep 30 2026 (8-K)
  debt: 4836,            // Sep 30 2026 (8-K) borrowings; the earlier $5,380M (stockanalysis) was a wider definition
  beta: 0.58,
  costDebt: 0.045,
  modelType: 'EPS_PE',    // Converted from DCF: low beta (0.58) made the Gordon perpetuity explode (base ~$1,616 vs ~$620 prose). Defense-IT has clean, stable adjusted EPS — EPS×P/E is the right frame and lands targets on the street.
  // ratingOverride 'BUY' dropped per user 10/11/2026 — the model's HOLD (base ~6% 5yr CAGR at 16× exit) stands.

  rsRating: 95,  // estimated by rs_rating.py, 2026-12-24 (IBD 92 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q1 FY27 UPDATE (Oct 21, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2,475M (+8.2%, but only +2.1% organic), EBITDA $329M (+22%),
  // margin 13.3% (vs 11.7%). Adj. EPS $7.66 (+11.8%), GAAP $5.84. FCF $134M
  // (-7%, working capital); net interest $73M (vs $46M). Awards $4.8B, book-
  // to-bill 2.0x, ~61% new business; backlog $34.0B, funded +15% to $6.2B.
  // FY27 GUIDE nudged up: revenue $10.70-10.90B, adj. EPS $33.18-34.08, FCF
  // at least $900M held, EBITDA margin high-12s. Debt ~$4.84B, cash $279M.
  // CALL (full transcript): organic growth and margin are weighted to the second half, but
  // the CFO now calls the margin ramp "more gradual" and Q2 consensus reasonable. 94% of
  // FY27 revenue comes from existing programs. Leverage should be in the low 3s by the March
  // 2027 quarter, two quarters early. CACI moves to a CALENDAR fiscal year on Jan 1 2027:
  // new guidance in February 2027, new three-year targets at an early-2027 investor day.
  // Bear point: organic growth (2.1% in Q1) must accelerate sharply to reach the guide, and
  // the CEO expects bookings to stay sluggish for a couple of quarters.
  // Model: baseEps stays $33.60, inside the new range (midpoint $33.63);
  // consensus found is from Oct 7, before the print. Cash and debt updated.
  // Targets: six post-print ratings (Oct 23-27), all Buy, $725-925; Jefferies upgraded. The
  // wider Oct 7 set of 16 (PT $540-892) also held three Holds and a Sell.
  // Sources: SEC 8-K; Motley Fool transcript; stockanalysis.com ratings page (Oct 27).
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 FY26 UPDATE (Aug 5, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 revenue $2.71B (+17.6%, +11.6% organic), adj. EPS $8.91 (beat
  // ~$7.26). FY26: revenue ~$9.57B (+10.9%, 7.2% organic), adj. EPS $29.83
  // (+12.7%), FCF $735M, awards $10.2B (book-to-bill 1.1). FY27 GUIDE:
  // revenue ~+12.4% at midpoint, EBITDA margin high-12%s, FCF ≥$900M; on
  // track to meet/exceed 3-year targets. Street: Buy (16), PT $540-892
  // (median $715); FY27E rev $10.78B / EPS $33.60, FY28E $11.50B / $37.67.
  // Stock $610.65 (~18× FY27E). Net debt ~$5.2B post-ARKA (~4.4× EBITDA).
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 725, targetMedian: 747.5, targetHigh: 925, numAnalysts: 6 },  // stockanalysis.com ratings page: the six targets set after Q1 FY27 (Oct 23-27 2026)

  revGrowth: [
    [0.10, 0.04, 0.04, 0.04, 0.04],  // Bear: FY27 includes ARKA; then DOGE pressure on federal IT, integration friction
    [0.125, 0.07, 0.07, 0.07, 0.06], // Base: FY27 ≈ guide (+12.4%, ARKA full year), then mid/high-single digits
    [0.14, 0.13, 0.12, 0.10, 0.09],  // Bull: cyber/AI/hypersonics acceleration, major new IC wins
  ],

  fcfMargin: [
    [0.06, 0.07, 0.07, 0.07, 0.08],  // Bear: integration costs weigh, margin pressure
    [0.08, 0.09, 0.09, 0.10, 0.10],  // Base: software-defined mix shift, scale benefits
    [0.10, 0.11, 0.12, 0.12, 0.13],  // Bull: full software premium + operating leverage
  ],

  exitMultiple: [8, 12, 16],
  ebitdaProxy: [0.10, 0.12, 0.14],

  // EPS_PE model — baseEps is FY27E (Jun 2027) adjusted EPS consensus $33.60, within the raised $33.18-34.08 guide (FY26A $29.83; FY28E $37.67 +12%). Prior $27 was an old FY26 estimate.
  baseEps: 33.6,
  epsCagr: [3, 9, 12],
  exitPE: [13, 16, 18],
  prob: [25, 50, 25],

  desc: [
    'DOGE budget pressure reaches national-security-adjacent IT contracts and ARKA integration runs over schedule, so the 2% organic growth of Q1 FY27 does not pick up. Revenue growth decelerates to ~4% after FY27 and adjusted EPS barely grows (~3%/yr from the FY27E $33.60). Post-ARKA leverage becomes a concern and the multiple compresses to ~13×. 5yr target {target} ({cagr} annualized).',
    'National security contracts remain ring-fenced; FY27 lands near the raised ~+13% guide with ARKA, helped by a 2.0x book-to-bill in Q1, then growth runs at high-single digits. FCF steps up to $900M+ and deleverages the balance sheet. Adjusted EPS compounds ~9%/yr and the multiple holds near 16×. 5yr target {target} ({cagr} annualized).',
    'DoD cyber, AI, hypersonics and space budgets accelerate; CACI wins flagship AI-enabled intelligence contracts and scales ARKA. Rapid deleveraging frees capital for buybacks; adjusted EPS compounds ~12%/yr and the market pays ~18×. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'DOGE efficiency drive hits IT modernization contracts lacking a direct warfighting nexus. Post-ARKA leverage (~3.6× EBITDA) and higher interest cost create financial fragility if FCF disappoints. Integrating a $2.6B acquisition while managing a large backlog is operationally complex.',
    'DoD and IC concentration (80%+) shields revenue from civilian-agency cuts. Q1 FY27 awards of $4.8B (book-to-bill 2.0) and a $34B backlog provide multi-year visibility. FCF guided to ≥$900M in FY27 deleverages rapidly — CACI has a clean track record of post-acquisition deleveraging.',
    'Hypersonics, EW, and space (ARKA capabilities) receive bipartisan Congressional support regardless of DOGE. CACI becomes a rare large-cap pure-play on defense AI and next-gen weapons systems. Software-defined revenue mix structurally expands margins above legacy IT services peers.',
  ],

  bbRate: [0.005, 0.012, 0.02],
  bullMaOptVal: false,

  burry: {
    sbc: 59,
    gaapNi: 500,
    buyback: 240,
    epsBasis: 'NON_GAAP',   // baseEps is FY27E adjusted EPS, so the multiple-haircut tile uses the non-GAAP basis
    fy: 'FY25',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'Pristine: SBC $59M on $500M GAAP NI (11.8% naive ratio). $240M/yr buybacks at 4× SBC nearly eliminates net dilution — share count is shrinking. Defense IT compensation culture is conservative vs. software peers.',
  },

  debtSafety: {
    netDebt: 4557,          // Sep 30 2026 (8-K): $4,836M debt − $279M cash
    ebitda: 1250,           // TTM EBITDA: $1,190M to June, + Q1 FY27 $329M − year-ago $269M (FY27E ~$1.38B at high-12% margin on ~$10.8B)
    capexToOcf: 0.05,       // Services-focused: <2% capex/revenue ≈ 5% of OCF
    interestCoverage: 3.4,  // Q1 FY27: operating income $247.5M / net interest $73.2M
    altmanZ: 3.3,           // Altman Z less reliable for asset-light services; treat as soft flag
    fy: 'TTM Q1 FY27',
    note: 'Post-ARKA leverage ~3.6× TTM EBITDA with interest coverage below 5× → RED on the strict 3-step test. Mitigant: FY27 FCF guide ≥$900M and a strong post-deal deleveraging track record; re-check after FY27 deleveraging.',
  },
});
