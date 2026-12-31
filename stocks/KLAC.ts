import { defineStock } from './defineStock';

export const KLAC = defineStock({
  ticker: 'KLAC',
  name: 'KLA Corporation',
  sector: 'Semiconductor Equipment · Process Control & Inspection',
  themeColor: '#00539b',
  currentPrice: 137.29,
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$175 - $275',  // stockanalysis.com analyst target range (Nov 9 2026)
  shares0: 1310,             // ~1,310M shares post 10:1 split (Jun 11 2026)
  rev25: 13580,              // FY26A (Jun 2026) $13.58B — base year; revGrowth[0] = FY27 (consensus $18.9B, +39%)
  fcfMargin25: 0.28,         // TTM FCF $3.77B / rev $13.58B
  taxRate: 0.12,
  cash: 4740,                // Sep 30 2026 cash + marketable securities
  debt: 5950,                // Q1 FY27 call
  beta: 1.25,
  costDebt: 0.035,
  modelType: 'EPS_PE',
  baseEps: 5.76,             // FY27E (Jun 2027) non-GAAP EPS consensus, Nov 9 2026 (range $5.47-5.95; was $5.44). Q1 actual $1.22 + Q2 guide $1.44 = $2.66 for the first half.
  rsRating: 48,  // estimated by rs_rating.py, 2026-12-29 (IBD 88 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // Q1 FY27 UPDATE (Oct 28, 2026) — read off the earnings call
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $4.14B (+29% y/y, +13% q/q) and non-GAAP EPS $1.22 (GAAP $1.18),
  // both above the guide midpoints ($4.0B / $1.16). Gross margin 62.7%, op
  // margin 46.1%. Process control $3.75B; services $851M (+14%). FCF $1.34B;
  // $1.24B returned, $936M of it buybacks. Q2 GUIDE: revenue $4.7B ± $0.2B,
  // non-GAAP EPS $1.44 ± 0.11, gross margin 62.5% ± 1.
  // CALL: 2026 WFE raised to the mid-$150Bs and 2027 WFE expected to exceed
  // $200B; KLA's 2H26 to run ~25% above 1H26 with sequential growth into 2027.
  // Advanced packaging ~$1.1B in 2026. China 27-29% of revenue, heading to the
  // low 20s% in 2027. BEAR POINT: memory costs hold gross margin under the
  // 63-64% target until mid/late 2027, lead times are ~12 months, and customer
  // cleanroom and power delays are already deferring some deliveries.
  // MODEL: FY27E EPS $5.44 -> $5.76 and FY27 revenue growth to consensus;
  // later years, epsCagr and exitPE unchanged.
  // Sources: SEC 8-K Ex. 99.1; Benzinga call transcript (via Webull,
  // automated); stockanalysis.com (Nov 9).
  // ─────────────────────────────────────────────────────────────────────────

  // Q4 FY26 UPDATE (Jul 28, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $3.66B (+15% y/y; beat $3.6B), non-GAAP EPS $1.05 (beat
  // $1.00). FY26: revenue $13.58B, GAAP EPS $3.66. 10-for-1 split done Jun
  // 11 2026 (all figures split-adjusted). Q1 FY27 GUIDE: revenue $4.0B ±
  // $0.2B, non-GAAP EPS $1.16 ± 0.10, GM 62.5%. CY26 WFE outlook raised to
  // the low-$150B range; mgmt expects momentum to accelerate in 2H26 and
  // continue through 2027. Street: Buy (30), PT $175-325 (median $228.50);
  // FY27E rev $18.1B / EPS $5.44, FY28E $21.5B / $6.74. Stock $195.57 (~36×
  // FY27E, ~29× FY28E), up ~84% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [6, 13, 20],      // From the FY27E $5.76 base: base = FY28 +24% surge then a normal semicap cycle
  exitPE: [20, 27, 35],      // KLAC's 10-yr norm is low-to-mid 20s
  prob: [25, 55, 20],

  analystConsensus: { rating: 'Buy', targetLow: 175, targetMedian: 220, targetHigh: 275, numAnalysts: 29 },  // stockanalysis.com (Nov 9 2026)
  revGrowth: [
    [0.32, 0.00, -0.06, 0.04, 0.04],  // bear: FY27 ~$17.9B, below consensus (first half ≈ $8.8B is already reported or guided), then a WFE digestion
    [0.38, 0.15, 0.07, 0.08, 0.08],   // base: FY27 ≈ $18.7B (consensus $18.9B), then the normal cycle
    [0.42, 0.20, 0.13, 0.12, 0.10],   // bull: AI/HBM/advanced packaging supercycle extends
  ],
  fcfMargin: [
    [0.30, 0.30, 0.31, 0.31, 0.32],  // bear: margin pressure from cycle downturn
    [0.34, 0.35, 0.37, 0.38, 0.39],  // base: operating leverage drives expansion
    [0.36, 0.38, 0.40, 0.42, 0.44],  // bull: full leverage + services attach rate
  ],
  exitMultiple: [16, 22, 28],
  desc: [
    'Semicap cycle rolls over after the FY27 surge: AI capex moderates, memory and logic customers digest capacity, and China restrictions tighten. ' +
      'EPS compounds only ~6% from the FY27E $5.76 base and the multiple settles at ~20x, the low end of its historical range. 5yr target {target} ({cagr} annualized).',
    'FY27 lands near the ~$19B consensus after a record September quarter (revenue +29%); management sees 2027 WFE above $200B, up from the mid-$150Bs in 2026. FY28 grows mid-teens, then a normal cycle. ' +
      'HBM, advanced packaging and leading-edge nodes keep raising process-control intensity; services compound steadily. ' +
      'EPS compounds ~13% from $5.76; P/E settles at 27x. 5yr target {target} ({cagr} annualized).',
    'AI supercycle extends through 2028-2029: EUV layers, HBM and advanced packaging drive disproportionate inspection demand and share gains. ' +
      'Margins expand, buybacks accelerate EPS, and EPS compounds ~20%. Premium 35x multiple holds. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'The main risk is cycle, not competition. Semicap equipment follows classic 2-3 year capex cycles, and a sold-out backlog with a sharply raised WFE outlook is a classic peak-cycle signal. ' +
      'China remains a large share of revenue and export rules can tighten without warning. Customer cleanroom and power delays are already pushing out some deliveries, and memory costs are holding gross margin below target. A mid-cycle pause would hit earnings and the multiple together.',
    "KLAC's process control franchise is real — yield management is the last thing fabs cut. The data/analytics/uptime network effect creates switching costs beyond hardware. " +
      'Process-control intensity rises on leading-edge logic, HBM and advanced packaging. EPS outgrows revenue via operating leverage and buybacks, and the base case needs the market to pay a high-20s multiple for it.',
    'AI capex extends beyond 2028: HBM intensity, advanced packaging and 2nm-and-below nodes create new inspection TAM, and share gains continue in reticle, e-beam and packaging. ' +
      "Key requirements: the cycle doesn't break AND the premium multiple holds.",
  ],

  ebitdaProxy: [0.40, 0.47, 0.55],
  bbRate: [0.01, 0.02, 0.025],

  driverOverrides: [
    {},
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.01, 0.01, 0.01],
    },
    {
      revPrem: [0.02, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.015, 0.015, 0.02, 0.02],
    },
  ],

  updatedOn: '12/31',

  debtSafety: {
    netDebt: 1210,         // Sep 30 2026: ~$5.95B debt − ~$4.74B cash and securities
    ebitda: 6050,          // TTM EBITDA at FY26 year end
    fy: 'FY26',
    note: 'GREEN (~0.2×). Modest net debt against strong, high-margin cash flow.',
  },
});
