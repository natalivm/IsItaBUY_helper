import { defineStock } from './defineStock';

export const LMT = defineStock({
  ticker: 'LMT',
  name: 'Lockheed Martin Corp.',
  sector: 'Aerospace & Defense',
  themeColor: '#4b8ef5',
  currentPrice: 624.79,
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$498 - $765',  // stockanalysis.com analyst target range (Dec 16 2026)
  shares0: 230.5,      // Q3 2026 basic weighted shares; no buybacks in the first nine months of 2026
  rev25: 75050,        // FY2025A (was 72,600); revGrowth[0] = FY26 (guide raised to $80-82B; consensus $81.4B, +8.5%), FY27E $87.3B (+7%)
  fcfMargin25: 0.085,
  taxRate: 0.17,
  cash: 5960,          // Sep 27 2026 (Q3 release)
  debt: 20498,         // Sep 27 2026, all long-term
  beta: 0.52,
  costDebt: 0.045,
  rsRating: 93,  // estimated by rs_rating.py, 2026-12-24 (IBD 51 on 2026-10-11)
  rsTrend: 'rising',
  // ratingOverride removed Oct 2026: re-based to FY26E EPS the model itself reads HOLD (base CAGR ~6%), matching the narrative.
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Oct 22, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Sales $20.7B (+11%), EPS $7.97 (vs $6.95), FCF $3.0B. Segment margin
  // 10.8%. MFC +24%, Aeronautics +13%, Space +4%, RMS +3%. Backlog a record
  // $292B (from $230B at Q2) on the 7-year PAC-3 MSE award. FY26 GUIDE RAISED:
  // sales $80-82B, EPS $30.35-30.75, FCF $7.8-8.0B (was $7.0-7.2B, helped by
  // IRS guidance). CALL: "clear line of sight to high single-digit revenue
  // growth" in 2027 with all four segments growing, no formal 2027 guide; ~$8B
  // of munitions investment through 2030; pension contribution above $1B next
  // year. BEAR: ~$125M of unfavorable adjustments (F-16, C-130, Heavy Lift /
  // Seahawk), F-35 Lot 20 unsigned with costs running past authorized funding,
  // final munitions profit terms still being negotiated, no buybacks in 2026.
  // Street (Dec 16): Buy (26), PT $498-765 (median $667.50); FY26E $81.4B /
  // $30.68, FY27E $87.3B / $33.33.
  // MODEL: baseEps 30.48 -> 30.68; FY26 growth and FCF margin to the new guide;
  // base FY27 growth 5.5% -> 7% (consensus). epsCagr / exitPE unchanged.
  // Sources: Q3 release (PR Newswire), call transcript (singjupost.com),
  // stockanalysis.com forecast page.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Jul 23, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Sales $20.1B (+11%), EPS $7.94 (beat ~$7.22), FCF $2.9B (vs −$0.15B).
  // Record backlog $230B incl. a 7-year, $35B THAAD contract (quadrupling
  // interceptor output); orders $65B, book-to-bill 3.2. FY26 GUIDE RAISED:
  // sales $79.75-81.75B, EPS $29.95-30.65, FCF $7.0-7.2B, segment op profit
  // $8.5-8.7B. Street: Buy (23; 13 Hold), PT $503-756 (median $620); FY26E
  // rev $81.0B / EPS $30.48, FY27E $85.6B / $32.65. Stock $509.59 (~16.7×
  // FY26E). Q3 2026 reports ~Oct 21.
  // ─────────────────────────────────────────────────────────────────────────




  modelType: 'EPS_PE',
  baseEps: 30.68,      // FY26E EPS consensus, Dec 16 2026 (guide $30.35-30.75 raised at Q3; FY27E $33.33 +9%). Prior $27.2 was LTM FCF/share.
  epsCagr: [2, 6, 9],
  exitPE: [14, 17, 19],
  prob: [25, 50, 25],

  revGrowth: [
    [0.075, 0.02, 0.02, 0.02, 0.02],
    [0.085, 0.07, 0.05, 0.04, 0.04],
    [0.09, 0.08, 0.07, 0.07, 0.06],
  ],
  fcfMargin: [
    [0.095, 0.08, 0.08, 0.08, 0.08],   // FY26 ~locked: FCF guide $7.8-8.0B on ~$81B
    [0.097, 0.09, 0.095, 0.10, 0.10],  // FY27 dips on the >$1B pension contribution
    [0.098, 0.10, 0.11, 0.11, 0.12],
  ],
  exitMultiple: [10, 13, 16],
  termGrowth: [0.015, 0.025, 0.030],
  waccAdj: [0.008, 0, -0.008],
  bbRate: [0.01, 0.02, 0.03],
  ebitdaProxy: [0.13, 0.17, 0.22],
  bullMaOptVal: false,

  desc: [
    'F-35 procurement delays, new program charges and Pentagon cost scrutiny slow LMT to ~2% growth after FY26; EPS barely grows from the FY26E $30.68 and the multiple compresses to 14×. 5yr target {target} ({cagr} annualized), before dividends.',
    'Seven-year PAC-3 and THAAD contracts lift the backlog to a record $292B and management sees high-single-digit revenue growth in 2027 before it settles into the mid-single digits; EPS compounds ~6% with buybacks and the multiple settles at 17×. 5yr target {target} ({cagr} annualized), before dividends.',
    'Defense budget acceleration and missile-defense demand (THAAD, PAC-3, next-gen interceptors) drive high-single-digit EPS growth and margin recovery; the multiple expands to 19×. 5yr target {target} ({cagr} annualized).',
  ],

  analystConsensus: { rating: 'Buy', targetLow: 498, targetMedian: 667.5, targetHigh: 765, numAnalysts: 26 },  // stockanalysis.com (Dec 16 2026)

  burry: {
    sbc: 600,
    gaapNi: 6900,
    buyback: 3000,
    epsBasis: 'GAAP',
    fy: 'LTM',
    overstatementPct: 9,
    overstatementSource: 'estimated',
    note: 'Pristine — SBC $600M is 8.7% of GAAP NI $6.9B. Buybacks ~5× SBC. One of the cleanest large-cap SBC profiles in the defense sector.',
  },

  debtSafety: {
    netDebt: 14540,        // Sep 27 2026 (Q3 release): $20.5B debt − $5.96B cash
    ebitda: 9680,          // TTM EBITDA as of Q2 2026 (not refreshed)
    fy: 'Q3 2026 net debt / TTM Q2 EBITDA',
    note: 'Net leverage ~1.5× EBITDA — manageable for a defense prime with a record backlog and highly visible multi-year government cash flows.',
  },
});
