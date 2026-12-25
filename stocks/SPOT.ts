import { defineStock } from './defineStock';

export const SPOT = defineStock({
  updatedOn: '12/25',
  ticker: 'SPOT',
  name: 'Spotify Technology S.A.',
  sector: 'Interactive Media / Audio',
  themeColor: '#C5A572',
  currentPrice: 621.6,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$620.07 avg',  // MarketBeat consensus, Nov 26 2026; targets raised since, Jefferies $750
  shares0: 205.5,      // Sep 30 2026: 210.74M issued less 5.22M treasury (6-K)
  rev25: 19940,        // FY2025A €17.19B × ~1.16 USD/EUR (was entered in EUR against a USD price); revGrowth[0] = FY26 (consensus €19.5B, +14%), FY27E €22.3B (+14%)
  fcfMargin25: 0.167,
  taxRate: 0.17,
  cash: 11470,         // Sep 30 2026: €9,888M cash + short-term investments (6-K) × ~1.16 USD/EUR; was $7,980M (stockanalysis)
  debt: 524,           // €452M leases × ~1.16; exchangeable notes repaid Mar 2026, no borrowings
  beta: 1.35,
  costDebt: 0.042,
  rsRating: 94,        // IBD RS per user, 10/11/2026 (was 16)
  rsTrend: 'rising',
  aiImpact: 'DISRUPTION_RISK',
  // Q3 2026 UPDATE (Oct 22, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue €5.0B (+16%, +14% cc): premium €4,487M (+17%), ads €482M (+10%, +9% cc
  // vs +3% in Q1 and Q2). MAU 788M (+11%, on guide), subs 306M (+9%, 1M above).
  // Gross margin 33.0% (+136bps), op income €672M (13.5%, guide €670M). Diluted
  // EPS €2.48 (€3.28 a year ago, investment/FX swings). FCF €735M, TTM ~€3.2B.
  // Q4 GUIDE: MAU 818M (+30M), subs 316M (+10M), revenue €5.2B, GM 33.8%, op
  // income €820M — which makes FY26 op income ~€2.9B. CALL: ads expected back to
  // double-digit growth in Q4; audiobooks expanding from 22 to 180+ markets;
  // Spotify now runs inside ChatGPT and Meta glasses, and mgmt sees no listening
  // moving away; opex growth moderating into 2027 (no 2027 guide). UMG and WMG
  // deals hit their two-year mark in Q1 2027 — the label-cost risk to watch.
  // Bought back 2.2M shares (~$1.1B) YTD, which only offsets staff dilution.
  // Model: cash refreshed to the 6-K. Growth and margin paths HELD: 9M + the Q4
  // guide = ~€19.5B for FY26, exactly the stored +14%.
  // Sources: Spotify 6-K and newsroom (Oct 22 2026); Earnings Whispers transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 4, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Premium subs 300M (+9%), MAU 777M (+12%). Revenue ~€4.8B (+15%, accel.
  // from 14%); premium +16% (ARPU +7%), ads +3%. Record GM 33.4%, op income
  // €655M (13.7%, beat €630M guide). FCF €797M; TTM FCF €3.3B. Q3 GUIDE:
  // MAU 788M (below ~793M consensus), subs 305M, revenue €5.0B, op income
  // €670M, GM 32.9% — stock fell. 2030 targets reaffirmed: GM 35-40%, op
  // margin >20%, 1B subscribers. Street: Buy (40), PT $409-701 (median
  // $593); FY26E rev €19.5B / EPS €12.23, FY27E €22.3B / €15.37. Stock
  // $529.14 (~29× TTM EPS), down ~22% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetLow: 409, targetMedian: 593, targetHigh: 701, numAnalysts: 40, asOf: 'Oct 8, 2026' },  // before the latest report. After it: average $620.07 (MarketBeat, Nov 26), rating not found
  revGrowth: [
    [0.12, 0.09, 0.08, 0.07, 0.07],   // Bear: ads stall, subscriber growth slows, price hikes hit churn
    [0.14, 0.13, 0.12, 0.10, 0.10],   // Base: FY26 ≈ €19.5B consensus, FY27 slight haircut vs +14%
    [0.15, 0.16, 0.15, 0.13, 0.13],   // Bull: audiobooks/video + ads re-accelerate, 1B-sub path
  ],
  fcfMargin: [
    [0.16, 0.17, 0.17, 0.19, 0.20],
    [0.183, 0.197, 0.206, 0.227, 0.233],
    [0.20, 0.22, 0.23, 0.25, 0.26],
  ],
  exitMultiple: [20, 25, 30],
  desc: [
    'The Q3 2026 ads recovery fades, user growth slows and label costs (two of the big music deals reach their two-year mark in early 2027) cap gross margin; FCF margins plateau at ~20% and the market values Spotify as a mature media streamer at ~20x. 5yr target {target} ({cagr} annualized).',
    'Consensus path holds: after a Q3 with 306M subscribers, 16% revenue growth and ads growing again, revenue grows low-teens on price increases and subscriber growth, gross margin climbs from 33% toward the 35-40% 2030 target and FCF margin expands to ~23%; valued as a quality compounder at 25x. 5yr target {target} ({cagr} annualized).',
    'Premium platform with runway — personalization, audiobooks and video plus pricing power push toward 1B subscribers and mid-20s FCF margins at 30x. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  ebitdaProxy: [0.17, 0.25, 0.38],
  bullMaOptVal: 496 * 206 * 0.07,

  debtSafety: {
    netDebt: -10950,       // Sep 30 2026: ~$11.5B cash and short-term investments − ~$0.5B leases
    ebitda: 3070,          // TTM EBITDA
    fy: 'Sep 2026',
    note: 'Net cash ~$10.9B, no borrowings. Step 1 GREEN — asset-light, cash-generative platform.',
  },
});
