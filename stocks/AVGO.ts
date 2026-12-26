import { defineStock } from './defineStock';

export const AVGO = defineStock({
  ticker: 'AVGO',
  name: 'Broadcom Inc.',
  sector: 'Semiconductors / Enterprise Software',
  themeColor: '#7c4dff',
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 398.38,
  fairPriceRange: '$350 - $690',  // stockanalysis.com analyst target range, Dec 10 2026
  shares0: 4932,        // Q4 FY26 non-GAAP diluted
  rev25: 106531,       // FY26A (Nov 1 2026) — base year; revGrowth[0] = FY27 (consensus $179.2B, +68%)
  fcfMargin25: 0.425,  // FY26A FCF $45.3B; Q4 $13.3B = 38% of revenue
  taxRate: 0.16,        // FY27 non-GAAP rate per the Q4 FY26 call (was 0.12)
  cash: 28624,         // Nov 1 2026
  debt: 57223,         // Nov 1 2026, all long-term
  beta: 0.80,
  costDebt: 0.035,
  rsRating: 91,  // estimated by rs_rating.py, 2026-12-24 (IBD 86 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  // Q4 FY26 UPDATE (Dec 9, 2026) — fiscal year complete
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $35.4B (+97%) vs the ~$34.8B guide: semis $26.5B, infrastructure
  // software $8.9B. AI semis $22.3B (+245%). Non-GAAP GM ~72.6% (from ~75%), op
  // margin ~66.5%, EPS $3.91 (GAAP $3.22). FCF $13.3B, 38% of revenue against
  // 46% in Q3. FY26: revenue $106.5B (+67%), non-GAAP EPS $11.72 (GAAP $9.31),
  // FCF $45.3B, SBC $8.3B, buybacks $8.5B. Dividend raised 11% to $0.72/qtr; new
  // $20B buyback through 2027. Q1 FY27 GUIDE: revenue ~$38.7B (+100%), AI semis
  // $26.0B, op margin ~66%. BEAR POINT: gross margin and FCF conversion both
  // fell as AI hardware mix rose. The stock closed up ~2%, then ~9% on Dec 11.
  // CALL (transcript read): FY27 AI revenue outlook raised to $125B from $115B;
  // XPUs ~75% of AI revenue, four in volume production in FY27; works with five
  // US frontier-model builders. Q1 GM guided to ~71% on XPU memory content. The
  // CEO would not confirm an earlier $230B FY28 figure. Residual-value guarantees
  // on customer financing were $1.5B and are expected to reach ~$50B by FY27-end.
  // ~$34B of FY27 shareholder returns planned. Tax rate 16%.
  // MODEL: rev25 moved from the FY26 estimate to the actual (same base year, so
  // the paths do not shift); bear FY27 0.25 -> 0.33 (now the reported run-rate),
  // base 0.55 -> 0.58 on the raised AI outlook;
  // FY27 FCF margin base 0.47 -> 0.43, bull 0.53 -> 0.48. Street:
  // Strong Buy (50), PT $350-690 (median $500); FY27E EPS $19.76 / rev $179.2B.
  // Sources: Broadcom 8-K press release (SEC); Benzinga transcript; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q3 FY26 UPDATE (Sep 2026) — first data review since Q1 FY26
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $29.6B (+86%): semis $20.8B (+127%), infrastructure software
  // $8.75B (+29%). AI semis $16.7B (+221% y/y, +54% q/q); XPUs >3.5x y/y, 73%
  // of AI revenue. Non-GAAP GM ~75%, op margin ~68%; non-GAAP EPS $3.32, GAAP
  // $2.68. FCF $13.7B (46%). SBC $2.0B. Cash $24.0B vs debt $59.4B (net
  // ~$35B). Dividend $0.65/qtr ($3.1B); no Q3 buyback. Q4 GUIDE: revenue
  // ~$34.8B (+93%), AI semis ~$21.7B (+236%), non-GAAP op margin ~66%; Meta
  // MTIA production shipments in Q4. Street: Strong Buy (50), PT $216-715
  // (median $535); FY26E EPS $11.66 / rev $106B, FY27E $19.39 / $174B. Stock
  // $361.54 — ~31× FY26E / ~19× FY27E, well below the median target.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Strong Buy', targetLow: 350, targetMedian: 500, targetHigh: 690, numAnalysts: 50 },  // stockanalysis.com, Dec 10 2026
  revGrowth: [
    [0.33, 0.03, 0.03, 0.03, 0.03],  // Bear: Q4 FY26 run-rate ($35.4B, ~$142B annualized; was 0.25 on the guide) holds, then hyperscaler delays/capex reversal flatten growth
    [0.58, 0.22, 0.15, 0.10, 0.08],  // Base: FY27 ~$168B (was 0.55; AI guide raised $10B; same ~6% haircut vs the $179B consensus), then normalizes
    [0.65, 0.28, 0.18, 0.13, 0.10],  // Bull (+2%/yr revPrem): FY27 at/above consensus + FY28 acceleration beyond 10GW
  ],
  fcfMargin: [
    [0.40, 0.40, 0.40, 0.40, 0.40],  // Bear: AI mix + margin pressure; FCF stalls
    [0.43, 0.49, 0.51, 0.52, 0.53],  // Base: FY27 starts at the FY26 actual of 42.5% (was 0.47; Q4 fell to 38%), then improves as debt retires
    [0.48, 0.55, 0.57, 0.58, 0.60],  // Bull: FY27 trimmed from 0.53 after FY26's 42.5%; scale + debt paydown drives expansion
  ],
  exitMultiple: [16, 23, 26],
  desc: [
    'A hyperscaler (Google, Meta, Anthropic, or OpenAI) cancels or materially delays committed ASIC orders — the reverse of the signed agreements. FY27 revenue stalls near the Q4 FY26 run-rate (~$142B), then goes flat. ' +
      'Multiple compresses toward ~16× EBITDA simultaneously — the 2022 Nvidia scenario at 4× the scale. FCF margin stalls at 40% as AI mix shift erodes gross margin without the volume to compensate. 5yr target {target} ({cagr} annualized).',
    'Committed contracts execute: AI semis reached $22.3B in Q4 FY26 (+245%) and are guided to $26B for Q1 FY27, with total revenue guided to double to ~$38.7B. Management raised its FY27 AI revenue outlook to $125B, and total revenue reaches ~$168B in FY27. Operating margin holds near the guided 66% even as AI mix pulls gross margin lower. ' +
      'FCF margin recovers from the low 40s to 53% as VMware debt retires. P/E compresses through earnings growth — execution, not multiple expansion. 5yr target {target} ({cagr} annualized).',
    'Beyond the committed 10GW FY27, Broadcom wins additional sovereign AI or next hyperscaler ASIC volumes for FY28 (the "a lot more GW" management signaled). New 200-terabit networking switch gains outside AI clusters. ' +
      'Revenue sustains a 25%+ CAGR beyond the ~$107B FY26 base. EBITDA margins reach 70%+ as software/networking mix improves. FCF reaches 58-60%. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.020, 0.030, 0.035],
  bbRate: [0.005, 0.018, 0.025],
  ebitdaProxy: [0.55, 0.65, 0.70],
  bullMaOptVal: 335 * 4700 * 0.05,

  driverOverrides: [   // base entry carries no revPrem/fcfUplift premium (removed Oct 2026 — the base view lives in revGrowth/fcfMargin)
    {},
    {},
    {
      revPrem: [0.02, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.015],
    },
  ],
  debtSafety: {
    netDebt: 28599,        // Nov 1 2026: $57.2B debt − $28.6B cash
    ebitda: 71400,         // FY26 non-GAAP operating income, a floor for EBITDA (D&A not added back)
    fy: 'FY26',
    note: 'Net debt ~$28.6B at FY26 year-end vs $71.4B of FY26 non-GAAP operating income → ~0.4×. FY26 FCF $45.3B. Down from 5×+ at the VMware deal close. One of the fastest mega-cap debt paydowns on record.',
  },
});
