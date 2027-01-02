import { defineStock } from './defineStock';

export const SNPS = defineStock({
  ticker: 'SNPS',
  name: 'Synopsys',
  sector: 'EDA Software / Chip Design',
  themeColor: '#7b2cbf',
  currentPrice: 405.27,
  fairPriceRange: '$475 - $700',  // stockanalysis.com analyst target range, Dec 14 2026
  shares0: 192,
  rev25: 9774,         // FY26A (Oct 2026), +39% incl. Ansys — base year; revGrowth[0] = FY27 (guide $11.1-11.2B, +14%). Prior base: FY25 $7,054M
  fcfMargin25: 0.31,   // FY26A FCF $3.04B (helped by early customer payments); FY27 guide ~$3.1B = ~28%
  taxRate: 0.18,
  cash: 3599,          // Oct 31 2026 cash + short-term investments (the old $14B was pre-Ansys-closing)
  debt: 10029,         // Oct 31 2026: $1.02B short-term + $9.01B long-term
  beta: 1.30,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 19.08,      // FY27E (Oct 2027) non-GAAP EPS = company guide midpoint ($19.04-19.12). Rolled from FY26E $15.07 now that FY26 is reported ($15.43 actual).
  rsRating: 67,  // estimated by rs_rating.py, 2026-12-31 (IBD 96 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // ratingOverride 'HOLD' removed 10/11/2026: it was conditional on weak RS; RS has turned (38 → 96), so the model's BUY (~10% base CAGR, quality-boosted) stands.
  updatedOn: '01/01',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',

  // Q4 FY26 UPDATE (Dec 8, 2026) — read off the earnings call
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2.612B (~+16%), above guidance; non-GAAP EPS $4.42 (+50%+), GAAP
  // $0.84. Design Automation $2.089B (organic EDA +14%, Ansys ~+17%), Design
  // IP $523M (+29%). FY26: revenue $9.774B, non-GAAP EPS $15.43 (GAAP $4.11),
  // non-GAAP op margin 41.8%, FCF $3.04B. Backlog ~$14B, up $3.1B in a quarter.
  // FY27 GUIDE: revenue $11.1-11.2B, non-GAAP EPS $19.04-19.12 (GAAP $8.16-
  // 8.61), op margin ~44%, FCF ~$3.1B. Q1: $2.825-2.875B, EPS $5.24-5.30.
  // CALL: the guide repeats the Investor Day numbers despite the beat, which
  // analysts pressed on; management called it pragmatic given China export
  // rules. Amazon leads a new IP model (multiyear, $1B+; royalties from FY28
  // at the earliest). Ansys cost synergies now due in 2027, a year early.
  // BEAR POINT: FY27 FCF is guided flat, as customers paid early in FY26, and
  // GAAP earnings are under half of non-GAAP.
  // Street after the print: FY27E EPS $19.20 / revenue $11.18B.
  // MODEL: rolled to FY27. epsCagr 9/15/22 -> 5/12/20 because the old rates
  // already contained FY27's jump; the implied FY31 EPS is about unchanged.
  // Sources: SEC 8-K Ex. 99.1 (Dec 8 2026); Benzinga call transcript;
  // stockanalysis.com (Dec 14).
  // ─────────────────────────────────────────────────────────────────────────

  // Q3 FY26 UPDATE (Aug 26, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2.477B (vs $1.740B; Ansys now consolidated), above the top of
  // guidance. Non-GAAP EPS $3.91, GAAP $2.84. Strong Ansys quarter. FY26
  // guide raised: revenue ~$9.715B, non-GAAP EPS ~$15.07, non-GAAP op margin
  // ~41.5%, cash flow raised; double-digit EDA growth expected. Street:
  // Strong Buy (25), PT $415-700 (median $580); FY26E EPS $15.14 / rev
  // $9.72B, FY27E $18.58 / $11.03B. Stock $510 (~34× FY26E / ~27× FY27E).
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Strong Buy', targetLow: 475, targetMedian: 600, targetHigh: 700, numAnalysts: 26 },  // stockanalysis.com, Dec 14 2026

  revGrowth: [
    [0.12, 0.06, 0.05, 0.05, 0.04],   // Bear: FY27 misses the guide; EDA demand cools after
    [0.14, 0.11, 0.10, 0.09, 0.08],   // Base: FY27 ≈ $11.15B guide midpoint, then the old path shifted a year
    [0.15, 0.15, 0.13, 0.11, 0.10],   // Bull: AI design intensity + Ansys cross-sell
  ],
  fcfMargin: [                        // year 1 = FY27, guided to ~28% (~$3.1B on ~$11.15B)
    [0.27, 0.28, 0.28, 0.28, 0.28],
    [0.28, 0.31, 0.32, 0.33, 0.33],
    [0.29, 0.34, 0.36, 0.37, 0.38],
  ],
  exitMultiple: [16, 22, 28],

  desc: [
    'AI-chip design demand cools as hyperscaler custom-silicon programs consolidate. Cadence wins share in advanced-node verification and export controls on China tighten. ' +
      'FY27 lands short of the $11.1-11.2B guide, EPS compounds only ~5% from the $19.08 FY27E base, and the market values SNPS as a mature software cyclical at 20x. 5yr target {target} ({cagr} annualized).',
    'FY27 meets the guide ($11.1-11.2B revenue, ~$19.08 EPS), backed by a record ~$14B backlog after a strong Q4 in which organic EDA grew 14% and Design IP recovered 29%. ' +
      'Ansys cost synergies arrive in 2027, a year early. EPS compounds ~12% and the stock earns a 27x multiple, in line with a durable EDA franchise. 5yr target {target} ({cagr} annualized).',
    'Synopsys becomes the indispensable AI-chip design platform: every advanced node and multiphysics workflow runs through Synopsys plus Ansys. ' +
      'AI agents are monetized on top of core tools and royalties from the new IP model start in FY28. EPS compounds ~20% and the multiple reaches a premium 35x. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Hyperscalers consolidate custom-silicon programs, meaning fewer designs and lower IP attach. Cadence wins share at the advanced node and in verification, and US export rules constrain China. ' +
      'Management held its FY27 guide after a beat, and FY27 free cash flow is guided roughly flat. ' +
      'GAAP earnings are less than half of non-GAAP, so the real multiple is much higher than the headline one, and about $10B of debt remains from Ansys.',
    'AI-chip design demand expands structurally: every hyperscaler runs custom silicon, every advanced node needs more verification, and every multiphysics workflow needs simulation. ' +
      'The ~$14B backlog provides multi-year visibility, and operating margin is guided to ~44% in FY27. ' +
      'The base case rests on two things: low-teens EPS growth after FY27, and the market paying 27x for it.',
    'AI infrastructure buildout drives years of advanced-node design intensity, and Synopsys plus Ansys becomes the silicon-to-system standard. ' +
      'The Amazon-led IP model turns one-off licenses into royalties, and agentic tools add a new revenue line on top of subscriptions. ' +
      'EPS compounds ~20% and the market accepts a 35x multiple for the AI-design platform.',
  ],

  termGrowth: [0.020, 0.030, 0.035],
  bbRate: [0.005, 0.010, 0.015],
  ebitdaProxy: [0.34, 0.40, 0.45],
  bullMaOptVal: false,

  epsCagr: [5, 12, 20],   // Was [9, 15, 22] off FY26E $15.07; re-based to FY27E $19.08 (+27%) so that jump is not counted twice
  exitPE: [20, 27, 35],
  prob: [20, 50, 30],

  burry: {
    sbc: 945,
    gaapNi: 790,
    buyback: 1150,
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 31,
    overstatementSource: 'burry-published',
    note: 'Critical per Burry — 31% overstatement (published before the Ansys deal fully flowed through). FY26 actuals: SBC $945M (9.7% of revenue) exceeds GAAP net income of $790M, which is depressed by Ansys amortization and interest; buybacks of $1.15B covered SBC for the first time since the deal. The FY26 ratio looks worse than the published figure, so treat 31% as a floor.',
  },
  debtSafety: {
    netDebt: 6430,         // Oct 31 2026: $10.03B debt − $3.60B cash and short-term investments
    ebitda: 2850,          // FY26: GAAP operating income $1,027M + D&A $1,822M
    capexToOcf: 0.08,      // $258M / $3,294M
    interestCoverage: 1.8, // $1,027M / $562M
    fy: 'FY26',
    note: 'Net debt is ~2.3× GAAP EBITDA after the Ansys deal, and GAAP operating income covers interest only ~1.8×, which fails the coverage test. That operating income is after heavy Ansys amortization: on adjusted operating income (~$4.1B) coverage is ~7×, and FY26 free cash flow was ~$3.0B. Leverage is real but being serviced comfortably from cash flow.',
  },
});
