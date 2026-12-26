import { defineStock } from './defineStock';

export const NVDA = defineStock({
  ticker: 'NVDA',
  name: 'NVIDIA Corporation',
  sector: 'Semiconductors / AI Infrastructure',
  themeColor: '#76b900',
  currentPrice: 141.83,
  fairPriceRange: '$135 - $350',  // stockanalysis.com analyst target range, Dec 21 2026
  shares0: 24186,      // Q3 FY27 diluted
  rev25: 215900,       // FY26A (Jan 2026); reported quarters + the Q4 guide put FY27 at ~$423.6B (+96%)
  fcfMargin25: 0.41,
  taxRate: 0.17,
  cash: 53500,         // Oct 25 2026: $29.1B cash + $24.4B marketable debt securities; excludes $44.2B of marketable equity stakes
  debt: 32400,         // Oct 25 2026, all long-term
  beta: 1.65,
  costDebt: 0.035,
  rsRating: 45,  // estimated by rs_rating.py, 2026-12-24 (IBD 96 on 2026-10-10)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',


  updatedOn: '12/25',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',

  // Q3 FY27 UPDATE (Nov 17, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $115.8B (+103% y/y, +20% q/q), above the $108B guide. Data Center
  // $107.6B (+110%), Edge Computing $8.2B (+42%). Non-GAAP GM 74.9%, EPS $2.68
  // (GAAP $2.70). FCF $43.8B (38% of revenue); $28.1B returned, $227.3B buyback
  // authorization left. Q4 GUIDE: revenue $130.0B ±3% (includes an extra week),
  // GM 71-72%, no China data-center compute. BEAR POINT: ~3 pts of gross-margin
  // compression in one quarter, FCF conversion well below net income, and debt
  // up to $32.4B.
  // CALL (company transcript read): hyperscale $60B, AI clouds/industrial/
  // enterprise $47B, networking >$21B; Vera Rubin ~$20B in its first quarter.
  // FY28 growth outlook raised to ~75% (from ~70%); GM troughs in Q4, FY28 at
  // 72-73%. $390B of purchase commitments and $118B of guarantees, $105B of it
  // credit support for one campus leased to OpenAI. New US export controls were
  // still being assessed.
  // LEADERSHIP: Jensen Huang resigned in mid-November (Kress interim CEO) and
  // was reinstated on Nov 23 with a new national-security oversight committee;
  // a probe is reported to be continuing. The stock fell ~14% on Nov 20 and
  // rose ~31% on Nov 23.
  // MODEL: FY27 growth lifted to actuals + guide (base 0.88 -> 0.96); balance
  // sheet and share count refreshed; FY27 FCF margin cut (base 0.50 -> 0.43). FY28
  // onward unchanged: +48% was already well under management's outlook. Street:
  // Buy (65), PT $135-350, median $230 (was $315); FY27E EPS $9.65 / rev $423.2B.
  // Sources: NVIDIA press release and call transcript; NVIDIA 8-Ks (Nov 11, 23);
  // stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 FY27 UPDATE (Aug 26, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $96.2B (+106% y/y, +18% q/q) vs ~$92.1B consensus. Data Center
  // $89.0B (+117%): hyperscalers ~$48.7B, AI cloud/industrial/enterprise
  // ~$40.3B. GM 75.0%. Non-GAAP EPS $2.22 (vs ~$2.09), GAAP $2.46. Q3 GUIDE:
  // revenue $108.0B ±2%, GM ~74%, no China data-center compute assumed. CFO
  // reportedly pointed to ~70% FY28 revenue growth (single source). Vera
  // Rubin in full production (CoreWeave, Google Cloud, Azure, OCI, Nebius).
  // Street: Strong Buy (62), PT $180-515 (median $315); FY27E EPS $9.31 /
  // rev $411.7B, FY28E $15.91 / $692.2B. Stock $229 — ~25× FY27E, ~14× FY28E.
  // ─────────────────────────────────────────────────────────────────────────
  analystConsensus: { rating: 'Buy', targetLow: 135, targetMedian: 230, targetHigh: 350, numAnalysts: 65 },  // stockanalysis.com, Dec 21 2026
  revGrowth: [
    [0.94, 0.05, -0.05, 0.02, 0.01],  // Bear: FY27 = 9M actuals + low end of the Q4 guide (was 0.85); AI capex digests from FY28
    [0.96, 0.48, 0.15, 0.10, 0.08],   // Base: FY27 = 9M actuals + Q4 guide midpoint, ~$424B (was 0.88); FY28 +48%, then normalizes
    [0.94, 0.65, 0.24, 0.18, 0.13],   // Bull (+2-3%/yr revPrem): FY27 at the top of the Q4 guide; FY28 at/above the Oct consensus, Rubin super-cycle
  ],
  fcfMargin: [
    [0.42, 0.38, 0.34, 0.32, 0.30],
    [0.43, 0.49, 0.48, 0.47, 0.46],  // FY27 0.50 -> 0.43: Q3 ran at 38%, consensus is ~$179B on ~$423B
    [0.44, 0.53, 0.52, 0.52, 0.52],  // FY27 0.54 -> 0.44 for the same reason (+1pt fcfUplift)
  ],
  exitMultiple: [16, 24, 30],
  desc: [
    'FY27 delivers (~$420B), but hyperscaler AI capex digests from FY28, sovereign/enterprise AI fails to compensate, and the market re-rates NVDA as cyclical at ~16× EBITDA. 5yr target {target} ({cagr} annualized).',
    'Q3 FY27 revenue was $115.8B (+103%) and Q4 is guided to ~$130B with no China data-center compute, which puts FY27 near $424B; FY28 then grows ~48% on the Vera Rubin ramp. Management expects ~75% FY28 growth and calls the 71-72% Q4 gross margin the low point. The case needs FCF margin to recover to the high 40s from ~43% this year. P/E compresses through earnings growth. 5yr target {target} ({cagr} annualized).',
    'Rubin super-cycle accelerates content/GW expansion, sovereign AI + inference wave broadens TAM beyond hyperscalers, agentic AI / RL drive new CPU (Grace) growth, networking becomes second growth engine — FCF far exceeds $200B by FY28. 5yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.020, 0.030, 0.035],
  bbRate: [0.01, 0.02, 0.025],
  ebitdaProxy: [0.55, 0.62, 0.66],
  bullMaOptVal: 187 * 24400 * 0.04,

  driverOverrides: [   // base entry carries no revPrem/fcfUplift premium (removed Oct 2026 — the base view lives in revGrowth/fcfMargin)
    {},
    {},
    {
      revPrem: [0.03, 0.03, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.015, 0.015, 0.02, 0.02],
    },
  ],

  burry: {
    sbc: 6386,
    gaapNi: 120067,
    buyback: 48035,
    epsBasis: 'GAAP',
    fy: 'FY26',
    overstatementPct: 29,
    overstatementSource: 'burry-published',
    note: 'Elevated per Burry — real owner profit ~71% of GAAP. FY26 actuals (TIKR): SBC $6,386M, GAAP NI $120,067M, buybacks $48,035M (+18% YoY from $40,638M FY25). Naive SBC/NI is only 5.3%, but with NVDA stock 6.7× since 2022 grants, the true MTM economic cost is ~$43B/yr — buybacks ($48B) more than cover it on a cash basis, but Burry still recognizes the SBC adjustment because the dilution is real regardless of how the buybacks are spent. Calibrated 4y-MTM formula reproduces 30.5% from these inputs, within 1.5pp of Burry\'s 29%.',
  },
  debtSafety: {
    netDebt: -21100,
    ebitda: 300000,        // Q3 FY27 GAAP operating income (~$77B) annualized — approximate, before D&A
    fy: 'Q3 FY27',
    note: 'Net cash of ~$21B ($53.5B cash and marketable debt securities vs $32.4B long-term debt), plus $44.2B of marketable equity stakes not counted here. Debt has roughly tripled from $10.8B, but it is a small fraction of one year of operating income.',
  },
});
