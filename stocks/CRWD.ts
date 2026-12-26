import { defineStock } from './defineStock';

export const CRWD = defineStock({
  ticker: 'CRWD',
  name: 'CrowdStrike Holdings',
  sector: 'Cybersecurity / Endpoint Security',
  themeColor: '#e33535',
  currentPrice: 259.64,   // post 4-for-1 split (Jul 2 2026)
  fairPriceRange: '$245.76 avg',  // 52 analysts, MarketBeat, Dec 22 2026
  shares0: 1052,        // Q3 FY27 diluted 1,052M (split-adjusted). Excludes the ~1.135 new shares per ZS share the pending Zscaler deal would issue
  rev25: 4810,          // FY26A (Jan 2026); FY27E consensus $6.01B (+25%), FY28E $7.37B (+23%)
  fcfMargin25: 0.32,
  taxRate: 0.15,
  cash: 5367,           // Oct 31 2026
  debt: 747,            // Oct 31 2026
  beta: 1.15,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 1.28,       // FY27E (Jan 2027) non-GAAP EPS, split-adjusted = company guide $1.28 (Nov 23 2026; was $1.26 consensus in Oct). Prior $4.92 was PRE-split (≈ $1.23 post-split) and was never adjusted when the price bot moved to split prices — inflating the model ~4×.
  rsRating: 97,  // estimated by rs_rating.py, 2026-12-24 (IBD 99 on 2026-10-10)
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',
  // Q3 FY27 UPDATE (Nov 23, 2026) — AND A $43.9B DEAL TO BUY ZSCALER
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1.583B (+28%), ending ARR $6.26B (+27%), record net new ARR $419M
  // (+58%). Non-GAAP op margin 26% (21% y/y); non-GAAP EPS $0.34 (from $0.24),
  // GAAP $0.02. FCF $474M (30%); 9M FCF $1.32B, 9M SBC $1.09B, 9M buybacks $176M.
  // Cash $5.37B vs $0.75B debt. GUIDE RAISED: FY27 revenue $6.078-6.084B, ending
  // ARR ~$6.71B, net new ARR growth 45% at the midpoint (from ~34%), non-GAAP EPS
  // $1.28; Q4 revenue $1.638-1.644B, EPS $0.36.
  // DEAL: all-stock purchase of Zscaler at 1.135 CRWD shares per ZS share (~$43.9B
  // at announcement), subject to regulatory and other closing conditions. Company
  // says accretive to FCF per share at close. NOT IN THE MODEL: every input here is
  // standalone CRWD. Bear point: large new share issuance and integration risk on a
  // stock already near 200× FY27E EPS.
  // Model: baseEps 1.26 → 1.28 (guide); FY27 growth set to the guide in every case
  // (+26%, three quarters reported); FY27 FCF margin to ~31% (guide); shares, cash, debt refreshed.
  // CALL (transcript): Zscaler is expected to close in 2H FY28; CRWD holders would own ~84.1%. Targets
  // $1B of revenue synergies (30 months) and $500M of cost synergies (18-24 months). FY28 standalone net
  // new ARR growth of at least 20%, versus 45% this year. Falcon Flex ARR $2.79B (+100%); Guardian (AI
  // security) passed $100M ARR after quarter end. FY27 FCF guide $1.873-1.877B (~31% of revenue). Bear
  // point: analysts pressed on integration and on Zscaler growing more slowly than CRWD. Targets below
  // are still the October set, from before the print and the deal.
  // Sources: CRWD 8-K press release (sec.gov, Nov 23 2026); SingjuPost transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 FY27 UPDATE (Aug 26, 2026) — first data review; 4-FOR-1 SPLIT FIX
  // ─────────────────────────────────────────────────────────────────────────
  // SPLIT: 4-for-1 stock dividend, split-adjusted trading from Jul 2 2026
  // (~$773 → ~$193). Per-share inputs (baseEps, shares0, PTs) are now
  // split-adjusted; the prior STRONG BUY / PRIME_GROWTH was an artifact of
  // pre-split EPS against post-split prices.
  // Q2 FY27: revenue $1.47B (+26%); ending ARR $5.84B (+25%); record net new
  // ARR $333M (+51%, accelerating); Falcon Flex ARR $2.29B (+101%). Record
  // OCF $530M, FCF $377M. FY27 net new ARR growth outlook raised to ~34% at
  // the midpoint (+630bps; +1,150bps since the start of the year). Street:
  // Buy (53), PT $132-325 (median $245); FY27E EPS $1.26 / rev $6.01B, FY28E
  // $1.61 / $7.37B. Stock $275 (~218× FY27E non-GAAP EPS) sits above the
  // median target after a ~+44% run since the split. Net: operations re-
  // accelerating; valuation is extreme.
  // ─────────────────────────────────────────────────────────────────────────


  updatedOn: '12/25',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',

  analystConsensus: { rating: 'Buy', targetAvg: 245.76, targetLow: 112.5, targetHigh: 350, numAnalysts: 52, asOf: 'Dec 22, 2026' },  // MarketBeat, 1 Strong Buy / 42 Buy / 8 Hold / 1 Sell; range $112.50-350, after the latest report. Before it: $132-325, median $245

  revGrowth: [
    [0.26, 0.12, 0.10, 0.08, 0.08], // Bear: FY27 locked by guide (+26%); integration friction, budget cuts after
    [0.264, 0.22, 0.19, 0.17, 0.14], // Base: FY27 = guide $6.08B, FY28 ≈ $7.4B; AIDR adds growth on top of core platform
    [0.27, 0.28, 0.25, 0.22, 0.20], // Bull: FY27 a touch above guide; AIDR reaches EDR scale, 90× attack surface monetizes
  ],

  fcfMargin: [
    [0.30, 0.28, 0.27, 0.27, 0.26], // Bear: margin stalls, AIDR investment drag
    [0.31, 0.37, 0.38, 0.39, 0.40], // Base: FY27 = FCF guide ~31%, then operating leverage
    [0.32, 0.40, 0.42, 0.44, 0.46], // Bull: AIDR high-margin ARR compounds FCF
  ],

  exitMultiple: [18, 24, 30],

  desc: [
    'The Q3 FY27 surge in net new ARR proves a peak, and the all-stock Zscaler purchase dilutes holders while integration distracts the sales force. AIDR monetizes as a bundled feature rather than a paid platform — enterprises treat it as included, not purchased. ' +
      'Microsoft/Palo Alto replicate AIDR within existing suites. EPS compounds ~15% from the $1.28 FY27E (split-adjusted) base; P/E compresses to 35×. 5yr target {target} ({cagr} annualized).',
    'AIDR matures into a $1.5–2B ARR product over 5 years, stacking on top of a $6.3B ARR core that grew 27% in Q3 FY27 with record net new ARR. This case is standalone CrowdStrike: the pending all-stock Zscaler deal is not included. ' +
      'Exclusive Anthropic/OpenAI partnerships open enterprise sales channels. EPS compounds ~25% from $1.28; P/E compresses from ~200× to 50×. 5yr target {target} ({cagr} annualized).',
    'AIDR reaches EDR scale ($4B+ ARR) as the 90× AI agent attack surface materializes. The Mythos moment is cybersecurity\'s platform inflection — CRWD monopolizes AI workload security. ' +
      'EPS compounds ~32% from $1.28. Market maintains 70× P/E for category-defining growth. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Growth peaks with the FY27 net new ARR surge and the Zscaler integration, paid for entirely in new shares, absorbs management attention. AI security ARR has only just passed $100M, against $6.3B in total. At ~200× FY27E non-GAAP EPS, any miss triggers severe multiple compression. SBC near a quarter of revenue still distorts true economics.',
    'AIDR structurally broadens the TAM: 90 AI agents per employee vs 1 endpoint is a mathematical 90× expansion. Falcon Flex ARR doubled to $2.8B by Q3 FY27, which validates platform stickiness. Non-GAAP operating margin reached 26% in Q3 FY27 from 21% a year earlier, so the leverage model works at scale.',
    'The Mythos moment — AI models weaponizing vulnerability discovery — is cybersecurity\'s Y2K: a non-discretionary emergency. Exclusive Anthropic + OpenAI partnerships are the enterprise credentialing mechanism no competitor can replicate. AIDR becoming larger than EDR is management\'s base case, not bull case.',
  ],

  termGrowth: [0.015, 0.025, 0.03],

  epsCagr: [15, 25, 32],
  exitPE: [35, 50, 70],
  prob: [15, 42, 43],

  bbRate: [0.00, 0.005, 0.01],
  ebitdaProxy: [0.25, 0.32, 0.38],
  bullMaOptVal: false,

  debtSafety: {
    netDebt: -4620,        // Oct 31 2026: $5.37B cash − $0.75B debt
    ebitda: 107,           // TTM GAAP EBITDA as of Q2 FY27 (SBC-heavy), not refreshed; 9M FY27 FCF $1.32B
    fy: 'Q3 FY27',
    note: 'Net cash ~$4.6B. Step 1 GREEN — GAAP EBITDA is thin only because of SBC; free cash flow is strongly positive.',
  },

  burry: {
    sbc: 1097,
    gaapNi: -162,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Burry explicitly cites CRWD. FY26 actuals (basis for this block): SBC $1,097M (22.8% of revenue — extreme), GAAP NI -$162M (loss), buybacks $0. Headline FCF $1.31B drops to TRUE OWNER FCF ~$213M treating SBC as real cost — a 6× distortion. Diluted shares +15% over 5 years (218M → 252M pre-split; ~1.01B post 4-for-1 split), zero buyback offset. Q1 FY27 UPDATE: GAAP NI turned positive (+$27.8M) for the first time — operating leverage is breaking through. Full FY27 SBC data needed before the Burry block can be updated; 100% overstatement is a placeholder until then.',
  },
});
