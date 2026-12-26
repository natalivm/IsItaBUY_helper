import { defineStock } from './defineStock';

export const LRCX = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  ticker: 'LRCX',
  name: 'Lam Research Corporation',
  sector: 'Semiconductor Equipment · Etch & Deposition',
  themeColor: '#005baa',
  currentPrice: 179.05,
  fairPriceRange: '$230 - $500',  // stockanalysis.com analyst target range (Dec 10 2026)
  shares0: 1250,           // ~1.25B shares (stockanalysis, Oct 2026); post 10:1 split (Oct 2024)
  rev25: 23230,            // FY26A (Jun 2026) $23.23B — base year; revGrowth[0] = FY27 (consensus $35.4B, +52%, Dec 2026)
  fcfMargin25: 0.21,       // TTM FCF $4.89B / rev $23.23B
  taxRate: 0.12,
  cash: 7440,             // Sep 27 2026 (8-K)
  debt: 3740,             // Sep 27 2026 (8-K), incl. finance leases
  beta: 1.35,
  costDebt: 0.035,
  modelType: 'EPS_PE',
  baseEps: 9.66,           // FY27E (Jun 2027) non-GAAP EPS consensus (stockanalysis, Dec 10 2026; range $9.20-10.30; FY26A $5.82). Q1 actual $2.20, Q2 guide $2.33 ±$0.15. Prior $9.47
  rsRating: 39,  // estimated by rs_rating.py, 2026-12-24 (IBD 92 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  // Q1 FY27 UPDATE (Oct 21, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Record revenue $8.22B (+54% y/y, +22% q/q), non-GAAP GM 52.4%, op margin
  // 40.2%, EPS $2.20. Systems $5.73B (+62%), customer support $2.49B (vs
  // $1.78B). China 35%, Korea 20%, Taiwan 18% of revenue. Operating cash flow
  // $3.5B, buybacks $1.0B. DEC-QTR GUIDE: revenue $8.60B ±$0.4B, GM 52.5%, op
  // margin 40.5%, EPS $2.33 ±$0.15.
  // CALL (full transcript): CY26 WFE mid-$150B; first look at CY27 is above $200B, led by
  // DRAM, then foundry/logic, then NAND, with clean-room space and parts limiting how much
  // ships. CY26 systems revenue up well over 40%; support revenue +30% in CY26 and +15% or
  // more in CY27. The CFO sees GM flat near term, mid-50s over several years, and China
  // "meaningfully down" as a share of December revenue.
  // BEAR POINT: 2026 WFE rose partly because customers squeezed clean rooms and pulled
  // projects forward; the NAND upgrade cycle finishes in 2027. China was still 35% of sales,
  // and the stock fell through Q4 on memory-capex and export-control worries.
  // Street (Dec 10): Strong Buy (34), PT $230-500 (median $350, was $385);
  // FY27E rev $35.4B / EPS $9.66. FY28E not visible (paywalled).
  // MODEL: baseEps 9.47 → 9.66; FY27 growth +3-5 pts in each case (H1 is
  // already ~$16.8B with the guide). epsCagr / exitPE unchanged.
  // Sources: SEC 8-K, Motley Fool transcript, stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 FY26 UPDATE (Jul 29, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // June-qtr revenue $6.72B (+15% q/q, above guide midpoint), non-GAAP GM
  // 52.0%, op margin 38.4%, EPS $1.82; NAND revenue doubled q/q. FY26:
  // revenue $23.23B (+26%), EPS $5.82 (+41%). Sep-qtr guide ~$8.1B revenue;
  // CY26 WFE raised to the low-$150B range. Street: Strong Buy (35), PT
  // $290-500 (median $385); FY27E rev $34.8B (+50%) / EPS $9.47 (+63%),
  // FY28E $41.3B / $11.76. Stock $318.84 (~34× FY27E), up ~124% in 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [4, 12, 19],    // From the FY27E $9.66 base — FY27 is a +63% surge year, so base = FY28 +20%ish then a normal cycle
  exitPE: [18, 26, 34],    // Lam's historical range is high-teens to mid-20s. Unchanged Dec 2026, but the stock has de-rated from ~34× to under 20× FY27E, so base 26× now assumes a re-rating
  prob: [20, 45, 35],

  analystConsensus: { rating: 'Strong Buy', targetLow: 230, targetMedian: 350, targetHigh: 500, numAnalysts: 34 },  // stockanalysis.com (Dec 10 2026)
  revGrowth: [
    [0.45, -0.05, -0.10, 0.05, 0.05],  // bear: FY27 ~$33.7B = no growth past the guided December quarter, then NAND/DRAM digestion and China drag
    [0.50, 0.15, 0.03, 0.07, 0.07],    // base: FY27 ~$34.8B (haircut vs $35.4B; H1 = ~$16.8B with guide), FY28 ~$40B, then a normal cycle
    [0.55, 0.22, 0.12, 0.10, 0.10],    // bull: NAND greenfield + HBM + GAA extend the upcycle
  ],
  fcfMargin: [
    [0.25, 0.25, 0.26, 0.27, 0.27],  // bear: mix headwinds persist, margin pressure from less rich product mix
    [0.28, 0.29, 0.30, 0.31, 0.32],  // base: margins recover post-mix normalization, operating leverage
    [0.30, 0.32, 0.33, 0.34, 0.35],  // bull: volume leverage + CSBG attach + advanced packaging premium
  ],
  exitMultiple: [14, 20, 26],
  desc: [
    'The memory-led surge proves a peak: after FY27, NAND and DRAM customers digest capacity, China spending fades and revenue falls for two years. ' +
      'EPS compounds only ~4% from the FY27E $9.66 base and the multiple sits at ~18x, the low end of its history. 5yr target {target} ({cagr} annualized).',
    'September-quarter revenue was a record $8.22B (+54%) and the December guide is ~$8.6B, so FY27 lands near ~$35B. Management\'s early view is 2027 wafer-fab spending above $200B; FY28 grows mid-teens, then the cycle normalizes. ' +
      'Services keep compounding and buybacks continue. EPS compounds ~12% from $9.66; P/E settles at 26x, which needs a re-rating from the current level. 5yr target {target} ({cagr} annualized).',
    'AI supercycle extends through 2028-2029: NAND greenfield, HBM stacking, GAA at 2nm and below and advanced packaging all need more etch and deposition steps. ' +
      'Share gains continue and EPS compounds ~19%; the multiple returns to a premium 34x. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Bear mechanics: WFE cycles historically run 2-3 strong years before digestion, and FY27 is shaping up as a record, memory-led surge. ' +
      'Memory spending is historically volatile; China alone was 35% of the September quarter and Asia dominates the revenue mix, so a policy shock or memory pause hits hard. ' +
      'Multiple sensitivity dominates — a normal WFE pause plus mean reversion in the P/E is enough for a large drawdown.',
    'Base case: Lam is the prime beneficiary of NAND upgrades, HBM and GAA etch intensity, with a large installed base (services) that cushions downturns. ' +
      'Margins are at record levels and buybacks add steadily to EPS. The stock has de-rated sharply while estimates kept rising: the market is pricing the next downturn, not the current quarter.',
    'Bull case requires the AI/memory capex supercycle to extend beyond 2028 and Lam to keep gaining share in a much larger WFE market. ' +
      'Key enablers: NAND greenfield, HBM stacking (deposition-heavy), backside power and 3D-IC packaging, plus higher services monetization.',
  ],


  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0.01, 0.02, 0.03],
  ebitdaProxy: [0.30, 0.38, 0.44],

  driverOverrides: [
    {},
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.005, 0.01, 0.01],
    },
    {
      revPrem: [0.02, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.015, 0.015, 0.02, 0.02],
    },
  ],

  debtSafety: {
    netDebt: -3700,        // Sep 2026: ~$3.74B debt − ~$7.44B cash (8-K)
    ebitda: 8640,          // TTM EBITDA at Jun 2026 (not refreshed; moot with net cash)
    fy: 'Q1 FY27',
    note: 'Net cash ~$3.7B. Step 1 GREEN — heavy buybacks keep the cushion modest, but leverage is negligible.',
  },

  burry: {
    sbc: 343,
    gaapNi: 5358,
    buyback: 3422,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 49,
    overstatementSource: 'burry-published',
    note: 'Critical per Burry — real owner profit ~51% of GAAP. FY25 actuals (TIKR): SBC $343M, GAAP NI $5,358M, buybacks $3,422M. Naive lens looks heroic (buybacks 13× SBC, 5y diluted share count down 12.9%), but the post-split stock has appreciated ~10× since most awards were granted — so the GAAP charge captures only ~10% of true economic SBC cost at MTM. Burry: "buybacks aren\'t returning capital — they\'re laundering SBC at 10× cost."',
  },
});
