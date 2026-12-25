import { defineStock } from './defineStock';

export const MTSI = defineStock({
  ticker: 'MTSI',
  name: 'MACOM Technology Solutions',
  sector: 'Semiconductors · RF, Optical & Analog',
  themeColor: '#1d4f91',
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-21',
  currentPrice: 245.41,
  fairPriceRange: '$313.08 avg',  // 13 analysts, MarketBeat, Dec 17 2026; Truist $310, Needham $300
  analystConsensus: { rating: 'Buy', targetAvg: 313.08, numAnalysts: 13, asOf: 'Dec 17, 2026' },  // MarketBeat, after the latest report.
  shares0: 78,            // FY26 diluted ~78M
  rev25: 1330,            // FY2026A (FYE ~Oct 2 2026) ~$1.33B (+37%); revGrowth[0] = FY27
  fcfMargin25: 0.22,      // FY26: OCF $357M − capex $64.4M ≈ $293M
  taxRate: 0.12,
  cash: 792,              // FYE 2026 cash & investments $792.4M
  debt: 341,              // 0% convertible notes due 2029, $340.7M
  beta: 1.5,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 8.40,          // FY2027E adjusted EPS, consensus range $8.23-8.54 (Dec 2026). FY26 actual $5.60; Q1 FY27 guide $2.21-2.29.
  rsRating: 60,           // ESTIMATED 12/21/2026 from IBD-style weighted 12-month performance — replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',   // data-center optical and high-speed analog for AI clusters is the fastest-growing segment

  // Q4 FY26 (reported Nov 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 revenue $424.8M, adjusted EPS $2.09. FY26 revenue ~$1.33B (+37%),
  // adjusted EPS $5.60, GAAP $4.31 (GAAP NI $335.3M). OCF $357M, capex
  // $64.4M; FY27 capex guided $100-110M as fab capacity is added. Q1 FY27
  // guide: revenue $450-460M, adjusted EPS $2.21-2.29. ~32× FY27E.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [6, 16, 24],   // Base: FY27 is a +50% EPS year already in the base; mid-teens after it
  exitPE: [18, 24, 30],
  prob: [25, 50, 25],

  revGrowth: [
    [0.30, 0.02, 0.04, 0.05, 0.05],   // Bear: FY27 strong, then data-center optical digests and telecom stays soft
    [0.40, 0.15, 0.13, 0.12, 0.10],   // Base: AI optical keeps growing, industrial/defense and telecom steady
    [0.45, 0.22, 0.18, 0.15, 0.13],   // Bull: 1.6T optics and linear-drive designs make MACOM a core AI interconnect supplier
  ],
  fcfMargin: [
    [0.18, 0.17, 0.18, 0.19, 0.20],
    [0.19, 0.22, 0.24, 0.25, 0.25],
    [0.20, 0.24, 0.27, 0.28, 0.28],
  ],
  exitMultiple: [15, 20, 25],

  desc: [
    'FY27 lands but the AI optical ramp proves lumpy: hyperscaler inventory digests after the 800G/1.6T build, and telecom and industrial stay flat. ' +
      'EPS compounds at ~6% off the FY27 base and the multiple compresses to 18×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Data-center optical and high-speed analog keep compounding while the defense and industrial book grows steadily. The added fab capacity is absorbed and margins hold. ' +
      'EPS compounds at ~16% from FY27 and the market pays 24×, below today. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'MACOM becomes a core interconnect supplier as AI clusters move to faster optics and lower-power linear designs, with its own fabs a cost and supply edge. ' +
      'EPS compounds at ~24% and the market pays 30×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  thesis: [
    'Bear mechanics: the stock is priced on a year where EPS grows ~50%, and data-center optics are among the most cyclical parts of the AI build. ' +
      'Optical component makers have a long record of order digestion after big ramps; one soft hyperscaler quarter at {spot} takes both the growth rate and the multiple down.',
    'MACOM is well run, net cash, and growing into a real AI exposure without giving up the diversified analog base underneath it. ' +
      'At ~32× FY27E the base case needs mid-teens EPS growth for five years to beat the market by a few points — a BUY, but not a margin-of-safety one at {spot}.',
    'The bull case is MACOM as an AI interconnect franchise: content per port rising with each speed generation, its own fabs, and design wins across optical modules and active cables. ' +
      'If that compounds through 2030, {spot} is an early price.',
  ],

  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0.0, 0.0, 0.005],
  ebitdaProxy: [0.28, 0.33, 0.37],
  bullMaOptVal: false,

  burry: {
    sbc: 60,                // est. FY26 — not gathered from the 10-K
    gaapNi: 335,            // FY26 GAAP net income $335.3M
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 45,
    overstatementSource: 'estimated',
    note: 'Naive SBC/NI ~18% (SBC estimated) × ~2.5 MTM amplifier for a ~3× three-year return; no buyback to offset. Estimated, not published. Critical.',
  },

  debtSafety: {
    netDebt: -451,          // FYE 2026: $792M cash & investments vs $341M convertible notes
    ebitda: 470,            // est. FY26: adjusted operating income + D&A
    fy: 'FY26',
    note: 'Net cash ~$0.45B; the only debt is a 0% convertible due 2029 — GREEN at step 1.',
  },
});
