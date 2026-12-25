import { defineStock } from './defineStock';

export const VRT = defineStock({
  ticker: 'VRT',
  name: 'Vertiv Holdings Co',
  sector: 'Electrical Equipment / Data Center Power & Cooling',
  themeColor: '#0a9396',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 185.55,
  fairPriceRange: '$200 - $416',  // stockanalysis.com analyst target range, Dec 4 2026
  shares0: 393,           // Q2 2026 diluted shares 392.7M; mkt cap ~$95B
  rev25: 10230,           // FY2025 revenue $10,229.9M (+27.7% YoY); FY26 guide $14.45-14.85B (+43% incl. M&A, raised at Q3), FY26E consensus $14.72B; FY27E $18.27B is pre-Q3
  fcfMargin25: 0.18,      // FY2025 FCF margin ~18.5% (FCF $1,893.8M); LTM ~21%
  taxRate: 0.23,          // FY2025 effective tax ~23.5% ($409.1M / $1,741.9M pretax)
  cash: 3712,            // Sep 30 2026: $3,513M cash + $199M short-term investments
  debt: 2928,           // Sep 30 2026 ($2,925M long-term + $3M current); NET CASH ~$0.78B
  beta: 2.0,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 7.19,          // FY2026E adj EPS consensus, post-Q3 (31 analysts, range $7.13-7.32, stockanalysis Dec 4 2026); guide $7.10-7.20. GAAP EPS guide midpoint $6.29. Last FY27E consensus found is $9.18, from before Q3. Prior: $7.15 (guide midpoint). TTM GAAP EPS $3.98; adj excludes heavy intangible amortization. Analyst path: $6.49→$8.85→$11.29→$13.62→$17.25 (FY26-30, ~27% CAGR).
  rsRating: 71,           // IBD RS per user, 10/10/2026 (was 86) — stock range-bound ~$237-257 since July
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',

  // Q3 2026 UPDATE (Oct 28, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales $4,313M (+61%, organic +55%); Americas +66% organic, APAC +48%,
  // EMEA +19% (first real recovery). Adj. op profit $1,087M (+83%), margin 25.2%
  // (+290bps). Adj. EPS $2.21 (+78%) vs a $1.77-1.83 guide; GAAP $1.95. Adj. FCF
  // $652M. Cash + ST investments $3.71B vs debt $2.93B; deferred revenue $4.12B.
  // FY26 GUIDE RAISED: sales $14.45-14.85B (+$650M at mid), organic +37-39%, adj.
  // op margin 23.5-24.5%, adj. EPS $7.10-7.20 (from $6.65-6.75), adj. FCF
  // $2.6-2.8B. Q4: sales $4.31-4.51B, adj. EPS $2.22-2.28.
  // CALL: organic orders more than doubled, but management will STOP disclosing
  // order data. 2027: 'significant above-market' organic growth and more margin
  // expansion, no numbers until the Q4 print; 30-35% incremental margins. 800VDC
  // revenue starts 2027, deployment 2028. $100-150M of Q3 sales had slipped from Q2.
  // BEAR POINT: analysts pressed on compressor/UPS quality reports ('we are not
  // perfect'), Americas ramp inefficiency and inventory more than doubling.
  // Street after the print (Dec 4): Strong Buy (32), PT $200-416, median $330 (from
  // $340); FY26E sales $14.72B, adj. EPS $7.19. Baird downgraded to Hold on Nov 23, and
  // Evercore, BMO and Jefferies cut targets.
  // MODEL: baseEps 6.70 -> 7.19 (consensus, inside the guide); FY26 revGrowth to the
  // new guide; epsCagr / exitPE held. No post-print FY27E consensus was found.
  // Sources: Vertiv 8-K (Oct 28); Singju Post call transcript; stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Profit beat, sales light. Net sales $3,274M (+24%, organic +18%) — below
  // ~$3.39B consensus as supply-chain delays pushed some sales into H2.
  // Americas +21% organic, APAC +26%, EMEA -2%. Adj. op profit $738M (+51%),
  // margin 22.6% (+410bps). Adj. EPS $1.52 (+60%), GAAP $1.27 (+53%). OCF
  // $1.10B, adj. FCF $925M (+234%). Cash $3.11B vs debt $2.94B → NET CASH.
  // Deferred revenue doubled to $3.63B (from $1.81B at YE25) — strong
  // prepayments/backlog signal. $278M spent on acquisitions in Q2.
  // FY26 GUIDE RAISED: net sales $13.8-14.2B (organic +30-32%), adj. op margin
  // 23.3-24.3%, adj. EPS $6.65-6.75 (from $6.30-6.40), adj. FCF $2.4-2.6B.
  // Q3: sales $3.65-3.85B (organic +34-36%), adj. EPS $1.77-1.83 (+43-48%).
  // Street: Strong Buy (30), PT $236-427, median $340; FY27E EPS $9.18.
  // Stock ~flat at ~$243 since July (RS cooled 86→71); ~36× FY26E / ~26×
  // FY27E. Net: execution + margin story intact; H2-weighted delivery is
  // the watch item.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Strong Buy', targetLow: 200, targetMedian: 330, targetHigh: 416, numAnalysts: 32 },  // stockanalysis.com, Dec 4 2026

  epsCagr: [14, 24, 30],   // Kept at Q3 2026 (pre-Q3 FY27E +37% then decelerating). Base toward the analyst ~27% FY26-30 path, haircut for deceleration
  exitPE: [20, 28, 36],
  prob: [25, 50, 25],

  revGrowth: [
    [0.41, 0.12, 0.10, 0.08, 0.06],   // Bear: FY26 at low end of guide ($14.45B); then AI capex digestion slows orders
    [0.43, 0.28, 0.18, 0.14, 0.11],   // Base: FY26 guide mid $14.65B (+43% incl. M&A), then decelerating
    [0.45, 0.32, 0.24, 0.20, 0.16],   // Bull: liquid-cooling super-cycle, backlog compounds
  ],
  fcfMargin: [
    [0.10, 0.11, 0.12, 0.12, 0.13],
    [0.12, 0.14, 0.15, 0.16, 0.17],
    [0.14, 0.16, 0.18, 0.19, 0.20],
  ],
  exitMultiple: [16, 22, 30],
  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.18, 0.24, 0.30],
  bullMaOptVal: false,

  desc: [
    'AI data-center capex digests after a torrid build-out; hyperscalers pause orders and backlog conversion slows. Competition from Schneider and Eaton compresses pricing. ' +
      'EPS compounds ~14% from the FY2026E $7.19 base and the rich multiple re-rates toward ~20x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
    'Vertiv delivers on its FY2026 guidance, raised again after Q3 sales grew 61% (now ~$14.65B sales, organic +38%, ~$7.15 adjusted EPS) and decelerates gracefully as the backlog converts. Liquid cooling and high-density power scale with GPU deployments; margins keep expanding. ' +
      'EPS compounds ~24% from the $7.19 base while the multiple normalizes toward ~28x as growth matures. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. A premier AI-infrastructure compounder, though management has stopped publishing order data, so the backlog is harder to track from here.',
    'Liquid-cooling becomes the default for GPU racks and Vertiv captures the thermal-management standard; backlog compounds faster than expected and operating leverage drives margins higher. ' +
      'EPS compounds ~30% from the $7.19 base and the market sustains a premium ~36x multiple. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
  ],

  thesis: [
    'Bear mechanics: Vertiv is a leveraged play on hyperscaler AI capex — a derivative of a derivative. If GPU deployments enter a digestion phase, orders and backlog conversion slow fast. ' +
      'Even after its pullback the stock at {spot} assumes growth continues for years, so an air-pocket would compress the multiple, and management no longer discloses the orders that would warn of one. High beta amplifies the drawdown.',
    'The operating story is excellent: AI data centers need power and cooling, Vertiv leads in both, Q3 organic orders more than doubled, adjusted margin reached 25.2%, the balance sheet is net cash, and guidance keeps rising. ' +
      'The catch is cyclicality: earnings depend on hyperscaler spending, and analysts are asking about product quality and ramp costs. Verdict: BUY — own the AI-infrastructure leader, but size for the volatility.',
    'The bull case: liquid cooling becomes mandatory for next-gen GPU racks and Vertiv owns the thermal-and-power stack at hyperscale. The backlog compounds, operating leverage lifts margins, and the market keeps paying a premium for the clearest AI-infrastructure pure-play. ' +
      '{target} is achievable if the capex super-cycle runs for years. Probability 25% — requires AI spending to stay torrid without a digestion phase.',
  ],

  burry: {
    sbc: 45.9,
    gaapNi: 1332.8,
    buyback: 11,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 18,
    overstatementSource: 'estimated',
    note: 'OK tier (near Pristine). FY25 total stock-comp ~$45.9M (TIKR; Finviz options-only line $36.26M) vs $1,332.8M GAAP NI = ~3.4% naive — genuinely small. The extreme ~12x stock run over 3 years adds a large MTM amplifier, lifting the estimate to ~18%, but absolute SBC is tiny and modest buybacks (~$11M) partly offset. Vertiv is not a meaningful net share reducer.',
  },

  debtSafety: {
    netDebt: -784,         // Sep 30 2026: $2.93B debt − $3.71B cash & ST investments → net cash
    ebitda: 3800,          // FY26E: adj. op profit guide $3.48-3.56B + D&A — approximate
    fy: 'Q3 2026',
    note: 'GREEN by Step 1 — net cash (~$0.78B) at Q3 2026 after adj. FCF of $652M in the quarter. Earlier: net debt ~$0.72B (debt $3.27B vs cash $2.54B) vs EBITDA ~$2.4B => leverage ~0.3x at FY25. Management cited net leverage ~0.2x exiting Q1 2026 (down from 0.54x at FY25 year-end) on surging cash generation — Q1 2026 FCF $653M, +147% YoY. Balance sheet is not the risk — AI-capex cyclicality is.',
  },
});
