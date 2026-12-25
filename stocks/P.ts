import { defineStock } from './defineStock';

export const P = defineStock({
  ticker: 'P',
  name: 'Everpure (formerly Pure Storage)',
  sector: 'Data Storage · All-Flash & Data Management',
  themeColor: '#fe5000',
  updatedOn: '12/25',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-21',
  currentPrice: 140.69,
  fairPriceRange: '$89 - $215',  // analyst range; average ~$151, "Moderate Buy" (Dec 2026)
  analystConsensus: { rating: 'Buy', targetAvg: 148.4, asOf: 'Nov 26, 2026' },  // MarketBeat, after the latest report. Rating still Moderate Buy on Dec 21
  shares0: 351,           // Q3 FY27 diluted weighted-average 350.8M
  rev25: 3600,            // FY2026A (FYE ~Feb 1 2026), approximate; revGrowth[0] = FY27 (guide $5.20-5.21B)
  fcfMargin25: 0.14,
  taxRate: 0.20,
  cash: 1136,             // Q3 FY27: cash + marketable securities
  debt: 0,                // no funded debt believed outstanding — verify against the 10-Q
  beta: 1.4,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 2.70,          // FY2027E non-GAAP EPS — DERIVED, not a published consensus: op-income guide $1.08-1.09B × Q3's non-GAAP NI / op-income ratio (~0.87) ÷ 351M shares. Q3 actual $0.86. Replace with consensus when available.
  rsRating: 95,           // ESTIMATED 12/21/2026 from candles — on the IBD 50 (Dec 18); replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',

  // Q3 FY27 (reported Nov 18, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Pure Storage renamed itself Everpure in 2026 and moved its ticker from
  // PSTG to P in April. Q3 revenue $1.46B (+51%): product $948M (+77%),
  // subscription services $512M (+19%). ARR >$2.2B, RPO ~$4.2B. Non-GAAP
  // operating margin 23.6%; non-GAAP EPS $0.86, GAAP $0.29 (GAAP NI $100.4M).
  // GAAP gross margin 68.0% — hyperscale mix. OCF $443M, FCF $265M (18.1%).
  // SBC $188.5M in the quarter. FY27 guide raised: revenue $5.20-5.21B,
  // non-GAAP op income $1.08-1.09B, FCF $600-800M. ~50× derived FY27 EPS.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [8, 20, 28],   // Base: FY27 is a +44% revenue year; after it, mid-teens growth with operating leverage ≈ 20% EPS
  exitPE: [20, 28, 35],
  prob: [25, 50, 25],

  revGrowth: [
    [0.42, 0.06, 0.05, 0.05, 0.05],   // Bear: FY27 guide met, then hyperscale orders pause and enterprise flash commoditizes
    [0.44, 0.18, 0.15, 0.13, 0.12],   // Base: hyperscale ramps continue at a slower pace, subscription compounds high-teens
    [0.44, 0.25, 0.20, 0.17, 0.15],   // Bull: hyperscale becomes a second core business, flash displaces disk in AI data lakes
  ],
  fcfMargin: [
    [0.12, 0.10, 0.11, 0.12, 0.12],
    [0.14, 0.17, 0.19, 0.20, 0.21],
    [0.15, 0.20, 0.23, 0.25, 0.26],
  ],
  exitMultiple: [14, 20, 26],

  desc: [
    'FY27 proves to be a hyperscale deployment year rather than a new run-rate: orders from large cloud customers are lumpy and pause after the build, enterprise flash pricing tightens, and gross margin keeps sliding with the mix. ' +
      'Non-GAAP EPS compounds at ~8% and the market stops paying a growth multiple: 20×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Hyperscale keeps ramping at a slower pace while the subscription base compounds underneath it. Operating leverage lifts non-GAAP margin from the mid-20s toward 28-30%, offset in part by SBC and the lower-margin hyperscale mix. ' +
      'Non-GAAP EPS compounds at ~20% from the FY27 base and the multiple compresses from ~50× to 28×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Flash displaces disk in AI data lakes on power and density, and Everpure\'s hyperscale design wins become a second core business alongside enterprise. Revenue compounds near 20% after FY27 and margins expand on scale. ' +
      'EPS compounds at ~28% and the market pays 35× for a durable AI infrastructure grower. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  thesis: [
    'Bear mechanics: product revenue +77% is a hyperscale build, and hyperscale builds come in waves. ' +
      'GAAP earnings are about a third of non-GAAP because stock compensation runs ~$700M+ a year, so on a GAAP basis the stock trades far above its headline multiple. At {spot}, any pause in large-customer orders resets the multiple and the growth rate at the same time.',
    'The quarter was the best in the company\'s history: revenue +51%, record operating margin, full-year revenue and operating-income guidance raised, RPO $4.2B. ' +
      'The business is executing; the question is price. Near 50× a derived FY27 EPS, the base case — strong growth, multiple compressing to a normal level — returns roughly the market, not more. Strong momentum, fully valued.',
    'If AI storage tiers move to flash the way compute moved to GPUs, Everpure is one of very few vendors with the software, the hyperscale design wins and the balance sheet to take it: net cash and FCF funding buybacks. ' +
      'The bull case needs hyperscale to be a franchise rather than a cycle; subscription revenue growing high-teens underneath it is the evidence to watch.',
  ],

  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0.0, 0.005, 0.01],
  ebitdaProxy: [0.18, 0.24, 0.30],
  bullMaOptVal: false,

  burry: {
    sbc: 720,               // est. FY27: Q3 $188.5M; earlier quarters lower
    gaapNi: 350,            // est. FY27: Q3 GAAP NI $100.4M
    buyback: 270,           // est. FY27: Q3 $67M annualized
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC (~$720M est.) is about twice GAAP net income (~$350M est.), so the naive ratio alone exceeds 100%. Non-GAAP EPS roughly triples GAAP; owner earnings are far below the headline figure. Tragic.',
  },

  debtSafety: {
    netDebt: -1136,         // Q3 FY27: $1.14B cash & marketable securities, no funded debt believed outstanding
    ebitda: 1300,           // est. FY27: non-GAAP op income ~$1.085B + D&A
    fy: 'FY27E',
    note: 'Net cash ~$1.1B — GREEN at step 1.',
  },
});
