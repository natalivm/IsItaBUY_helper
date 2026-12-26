import { defineStock } from './defineStock';

export const DDOG = defineStock({
  ticker: 'DDOG',
  name: 'Datadog',
  sector: 'Observability / Cloud Monitoring',
  themeColor: '#632CA6',
  currentPrice: 196.83,
  fairPriceRange: '$277.58 avg',  // 41 analysts, MarketBeat, Dec 16 2026
  shares0: 375,        // FY26 guide (Q3 2026 update): ~375M weighted-avg diluted shares
  rev25: 3427,
  fcfMargin25: 0.29,
  taxRate: 0.18,
  cash: 5234,          // Q3 2026: $881M cash + $4.35B marketable securities
  debt: 987,           // 0% convertible notes due 2029 ($1.0B principal)
  beta: 1.45,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 2.74,       // 2026E EPS = FY26 non-GAAP EPS guide midpoint $2.73-$2.75 (raised at Q3 2026 from $2.50-$2.54; FY25 basis $2.10). FY26 revenue guide $4.515-4.525B (~32%). Still non-GAAP — GAAP EPS far lower (SBC); P/E haircut applies (see burry).
  rsRating: 70,  // estimated by rs_rating.py, 2026-12-24 (IBD 99 on 2026-10-10)
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',
  ratingOverride: 'HOLD',  // Valuation/SBC-quality driven, NOT operational. Post-Q2 2026 the EPS_PE base case lands ~at spot (~0% 5y CAGR) — model itself reads HOLD only via the TAILWIND quality boost. Stock ran ~$215 → ~$293 in Sep-Oct on accelerating growth, ~116× 2026E non-GAAP EPS. HOLD stands on the rich multiple + high SBC despite RS 94 (rising); the override keeps it out of PRIME_GROWTH if the model ever flips to BUY on a pullback.
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',

  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Beat and raise, but the stock fell ~16% on the day. Revenue $1.197B (+35%, vs
  // $1.135-1.145B guide; +36% last quarter, the first pause after four quarters of
  // acceleration). $100K+ customers ~4,860 (+20%). Non-GAAP op margin 28% (23% last
  // quarter); non-GAAP EPS $0.81 vs $0.63-0.65 guide. GAAP op income $74.7M (6%), GAAP
  // EPS $0.32. SBC $237M, 20% of revenue. FCF $251M (21%). Cash + securities $5.2B vs
  // $1.0B converts.
  // GUIDE: Q4 revenue $1.19-1.20B — FLAT on Q3 — and EPS $0.69-0.71, op income
  // $280-290M (down from $334M). FY26 raised: revenue $4.515-4.525B, op income
  // $1.095-1.105B, EPS $2.73-2.75. Bear point: the flat Q4 guide.
  // Model: baseEps 2.52 → 2.74 (guide); base epsCagr 24 → 22, back to its pre-Q2
  // level, because the margin gain is now in the base and Q4 is guided flat. FY26
  // growth moved to the guide.
  // CALL (transcript): the Q4 guide counts the largest customer only at its contractual minimum; it
  // renewed in Q3 but cut usage. Excluding it, Q4 growth is guided in the low-to-mid 30s%. Some large
  // AI customers renewed early at better unit prices, a short-term revenue drag. Non-AI growth was in
  // the high 20s%, a fifth quarter of acceleration; NRR low 120s; RPO $3.85B (+38%). No 2027 numbers.
  // Bear point: a few AI customers now swing each quarter, and the Q3 beat's share from the largest was
  // not disclosed. FY27E EPS rose to ~$3.18 (+16% on the guide). Targets below pre-date the print.
  // Sources: DDOG 8-K press release (sec.gov, Nov 4 2026); SingjuPost transcript; TIKR (Nov 18).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 6, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Another beat-and-raise. Revenue $1.12B (+36% YoY — 4th consecutive
  // quarter of acceleration: 25% → 29% → 32% → 36%), vs $1.08B consensus and
  // $1.07-1.08B guide. ARR ~$4.71B (+~36%). $100K+ ARR customers ~4,720
  // (+23% y/y). Non-GAAP gross margin 80%; non-GAAP op income $257M / 23%
  // margin (22% last Q, 20% y/y — first sign of operating leverage). GAAP op
  // income just $5.5M (~0%); GAAP NI $44.6M ($0.12/sh). SBC $220M in the
  // quarter (~20% of revenue, $417M H1). OCF $316M, FCF $279M (25% margin).
  // Cash + securities ~$5.0B vs $1.0B 0% converts due 2029. Non-GAAP EPS
  // $0.65 vs $0.58 consensus. Largest customer cut usage — mgmt says ex-that
  // customer growth is about the same, and guidance is "fully de-risked" for
  // it. Launched Bits AI agents (Code/Chat/Agent Builder) GA, AI Guard, BYOC;
  // acquired Adaptive ML (RL ops); Gartner MQ Leader 6th year.
  // GUIDE: Q3 rev $1.135-1.145B, non-GAAP op income $260-270M (23-24%), EPS
  // $0.63-0.65 on ~378M shares. FY26 rev $4.45-4.47B (from $4.30-4.34B, ~30%
  // growth), op income $1.01-1.03B, EPS $2.50-2.54 (from $2.36-2.44) on ~376M.
  // Stock fell ~17-21% on the print (high bar + largest-customer cut), then
  // rallied from ~$215 (early Sep) to ~$293 (Oct 9) — new highs. Net: the
  // operating thesis keeps strengthening; at ~116× 2026E non-GAAP EPS the
  // base case only reaches spot in 5 years, so HOLD remains a valuation call.
  // ─────────────────────────────────────────────────────────────────────────

  // Q1 2026 CALL UPDATE (May 7, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Exceptional operational quarter. Revenue $1.01B (+32% YoY — ACCELERATING
  // from 29% last Q, 25% year-ago; first $1B quarter), above guide high end.
  // QoQ +$53M (record Q1 add), +6% QoQ (best Q1 since 2022). Total ARR >$4B
  // (record sequential ARR add). Non-AI customer revenue accelerated to
  // mid-20s% (from 23%, 19%) — broad-based, not just AI. NRR low-120s (up
  // from ~120%); gross retention mid-high 90s. Customers ~33,200 (30,500
  // y/y); $100K+ ARR ~4,550 (3,770 y/y, 90% of ARR). New-logo annualized
  // bookings: all-time record, >2x y/y; avg land size record, >2x y/y.
  // Platform attach deepening: 56% use 4+ products, 35% 6+, 20% 8+. 26
  // products (5 >$100M ARR, 3 $50-100M). NEW: training market opening —
  // landed 7-fig + 8-fig annualized deals with AI research divisions at 2 of
  // the world's largest tech cos (hyperscaler super-intelligence labs) for
  // GPU/training-workload monitoring; previously inference-only. 6,500+
  // customers on AI integrations (20% of customers, 80% of ARR). FedRAMP
  // High cert; UK data center planned; bring-your-own-cloud product traction.
  // FINANCIALS (non-GAAP): gross margin 80.2% (81.4% last Q, 80.3% y/y),
  // op income $223M / 22% margin (24% last Q — OpEx +31% y/y, no leverage
  // inflection yet). FCF $289M, 29% margin. Cash $4.8B. Billings $1.03B
  // (+37%); RPO $3.48B (+51%), cRPO mid-40s%. GUIDE: Q2 rev $1.07-1.08B
  // (29-31%), non-GAAP EPS $0.57-0.59; FY26 rev $4.3-4.34B (25-27%),
  // non-GAAP op margin 22-23%, non-GAAP EPS $2.36-2.44, 21% tax, capex
  // 4-5% of rev. Extra conservatism applied to largest customer (unchanged
  // methodology). Net: thesis operationally validated; HOLD is now a
  // valuation/SBC call, not an execution doubt — stock above fair range.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 277.58, numAnalysts: 41, asOf: 'Dec 16, 2026' },  // MarketBeat, 1 Strong Buy / 38 Buy / 1 Hold / 1 Sell, after the latest report. Before it: $139-330, median $270

  revGrowth: [
    [0.315, 0.16, 0.12, 0.10, 0.08], // Bear: FY26 locked near guide (~32%), then competition + largest-customer churn + macro slowdown
    [0.31, 0.24, 0.20, 0.16, 0.13], // Base: FY26 at raised guide; continued attach + AI workload growth
    [0.31, 0.29, 0.25, 0.21, 0.17], // Bull: FY26 beat-and-raise again; observability super-cycle with AI
  ],

  fcfMargin: [
    [0.27, 0.26, 0.25, 0.25, 0.24], // Bear: margins compress as competition intensifies
    [0.30, 0.32, 0.34, 0.35, 0.36], // Base: gradual operating leverage
    [0.32, 0.35, 0.38, 0.41, 0.43], // Bull: scale benefits + SBC ratio improves
  ],

  exitMultiple: [20, 30, 45],

  desc: [
    'OpenTelemetry standardization + Splunk-Cisco bundling + Elastic price competition erode DDOG\'s premium. Customer expansion slows to mid-teens, and the flat Q4 2026 revenue guide proves the start of it. ' +
      'GAAP profitability stays thin; SBC continues at ~21% of revenue. The Q3 2026 margin jump does not hold. ' +
      'Multiple compresses from ~71× to 25×. EPS grows at ~10% from $2.74 base. 5yr target {target}, {cagr} annualized ({return} vs {spot}).',
    'Q3 2026 beat again (revenue +35%, operating margin 28%) but the company guided Q4 revenue flat on the quarter, counting its largest customer only at the contract minimum. Observability stays mission-critical and DDOG maintains its premium positioning. AI workloads drive ~22-25% revenue CAGR. Multi-product attach reaches 80%+ for enterprise accounts. ' +
      'Operating leverage gradually delivers: FCF margin expands to 35%, GAAP operating margin inflects to 8-10% by FY29. SBC ratio drops toward 15% of revenue. ' +
      'Multiple compresses ~71× → 40× through earnings growth (EPS ~22% CAGR from $2.74). 5yr target {target}, {cagr} annualized — a fair return with a thin margin of safety.',
    'Datadog becomes the default observability + security platform for the AI cloud era. AI training + inference workloads multiply telemetry per workload, structurally expanding TAM. ' +
      'Operating leverage finally inflects: FCF margin to 43%, GAAP operating margin to 15%+. SBC ratio falls below 12% as revenue outgrows comp. ' +
      'Multiple holds ~55× on AI infrastructure premium. EPS compounds at ~32%. 5yr target {target}, {cagr} annualized.',
  ],

  thesis: [
    'OpenTelemetry standardization commoditizes the bottom of the observability stack; customers move logs/metrics to open standards and only retain DDOG for APM/RUM. ' +
      'Splunk-Cisco bundling and Elastic compete aggressively on price for the bottom 50% of the market. Hyperscalers (CloudWatch, Azure Monitor, GCP Cloud Operations) capture native deployments. ' +
      'Net retention drifts from 120% to 110% as expansion slows. SBC stays at 20%+ of revenue with no buyback offset — net dilution continues at 3-4%/yr. ' +
      'At ~71× 2026E non-GAAP EPS, even modest growth deceleration combined with multiple compression delivers severe drawdown. Thin GAAP operating margins keep quality investors from owning the stock at scale.',
    'AI workloads expand observability TAM. Cloud-native enterprises continue migrating from on-prem monitoring to DDOG. Multi-product attach drives 120%+ NRR. ' +
      'Operating leverage is real but slow — 5-7 years to reach Salesforce-style margins. SBC ratio gradually improves from 21% to 14-15% of revenue. ' +
      'Buybacks start in 2027-2028 once cash position justifies it. Multiple compresses gradually as growth normalizes. ' +
      'Quality SaaS at fair price; returns mostly from EPS growth, not multiple expansion.',
    'AI super-cycle for observability: every LLM call needs traces, every model deployment needs monitoring, every agent needs telemetry. DDOG captures disproportionate share of the new AI-native workload spend. ' +
      'Cloud security expansion (CSPM, runtime, posture) creates a second growth engine. Datadog Cloud Cost Management + AI-native incident response add net-new revenue streams. ' +
      'Operating leverage inflects in FY27-28 as the existing customer base monetizes 6+ products. GAAP profitability arrives durably. SBC ratio falls below 12%. ' +
      'Market awards 50-60× premium given platform position. ~32% EPS CAGR delivers {cagr} annualized ({target}).',
  ],

  termGrowth: [0.025, 0.035, 0.040],
  bbRate: [0.000, 0.005, 0.010],
  ebitdaProxy: [0.12, 0.22, 0.32],
  bullMaOptVal: false,

  epsCagr: [10, 22, 32],   // Base 24→22 at Q3 2026: the margin gain moved into baseEps (2.52→2.74) and Q4 revenue is guided flat q/q; 22 is the pre-Q2 setting
  exitPE: [25, 40, 55],
  prob: [20, 45, 35],     // Unchanged at Q2 2026 (largest-customer usage cut offsets a 4th quarter of acceleration). Post-Q1 2026: accelerating growth (32%, broad-based) + new training/hyperscaler TAM + record new-logo bookings weaken the bear competition/decel case (25→20) and strengthen the bull AI-supercycle case (30→35); base unchanged. Display weighting only — HOLD override (valuation/SBC) is unaffected.

  driverOverrides: [
    {},
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.01, 0.015, 0.02, 0.02],
    },
    {
      revPrem: [0.02, 0.02, 0.015, 0.015, 0.01],
      fcfUplift: [0.01, 0.015, 0.02, 0.025, 0.025],
    },
  ],

  debtSafety: {
    netDebt: -4247,        // $0.99B 0% converts − $5.23B cash & securities (Sep 30 2026)
    ebitda: 1100,          // FY26 guide non-GAAP op income $1.10B, before D&A — approximate
    fy: 'FY26E',
    note: 'Net cash ~$4.2B; only debt is $1B of 0% convertible notes due 2029. Leverage is a non-issue.',
  },

  burry: {
    sbc: 751,
    gaapNi: 136,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 90,
    overstatementSource: 'estimated',
    note: 'Tragic — Burry explicitly cites DDOG in his Cassandra Unchained list. TIKR FY25 actuals: SBC $751M (21.3% of revenue — extreme), GAAP NI just $136M LTM (operating margin barely positive). Smoking-gun number: SBC = 73.8% of reported FCF, meaning ~3/4 of the "cash flow" is just adding back the cost of paying employees in stock. Zero buybacks across all years. Diluted shares +17.7% over 5y. Naive SBC/NI = 553% — formula breaks down. baseEps $2.74 (FY26 guide) is non-GAAP (FY25 GAAP EPS was ~$0.37; Q3 2026 GAAP EPS $0.32 vs non-GAAP $0.81); a meaningful P/E haircut applies. The 90% estimate reflects Burry-cited tier + extreme SBC dependence partially offset by elite gross margins and revenue growth that could eventually justify the comp structure if operating leverage inflects.',
  },
});
