import { defineStock } from './defineStock';

export const NTAP = defineStock({
  ticker: 'NTAP',
  name: 'NetApp',
  sector: 'Data Storage · Enterprise & Hybrid Cloud',
  themeColor: '#0067c5',
  updatedOn: '12/18',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-21',
  currentPrice: 198.07,
  fairPriceRange: '$170 - $220',  // 28 analysts, median ~$198, consensus Hold (Dec 2026)
  shares0: 200,           // Q2 FY27 diluted ~200M
  rev25: 6800,            // FY2026A (FYE late Apr 2026), approximate; revGrowth[0] = FY27 (guide $8.925-9.175B)
  fcfMargin25: 0.20,
  taxRate: 0.19,
  cash: 3396,             // Q2 FY27 cash + short-term investments
  debt: 2488,             // Q2 FY27 senior notes
  beta: 1.2,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 11.25,         // FY2027E non-GAAP EPS — midpoint of company guidance $11.10-11.40 (Dec 2026). H1 actual: Q2 $2.84; Q3 guide $2.85-2.95.
  rsRating: 90,           // ESTIMATED 12/21/2026 from IBD-style weighted 12-month performance — replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',   // all-flash demand for AI data pipelines is driving the year; the bulk of the book is still enterprise storage

  // Q2 FY27 (reported Dec 1, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $2.30B (+35%). Non-GAAP EPS $2.84, GAAP $2.27 (GAAP NI $453M,
  // non-GAAP NI $567M). FCF $347M; returned $349M ($247M buybacks, $102M
  // dividends). Q3 guide: revenue $2.25-2.40B, EPS $2.85-2.95. FY27 guide:
  // revenue $8.925-9.175B (~+33%), non-GAAP EPS $11.10-11.40. ~17.6× the
  // guide midpoint: the market reads this year as a flash/AI upgrade cycle
  // rather than a new growth rate.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [0, 7, 13],    // Base: revenue normalizes to mid-single digits after FY27; buybacks add ~2-3% a year to EPS
  exitPE: [11, 16, 20],
  prob: [25, 50, 25],

  revGrowth: [
    [0.30, -0.08, -0.03, 0.02, 0.02],   // Bear: FY27 is a pull-forward; flash refresh digests and the cycle turns
    [0.33, 0.04, 0.04, 0.05, 0.05],     // Base: guide met, then growth settles to the enterprise-storage norm
    [0.35, 0.10, 0.08, 0.07, 0.07],     // Bull: AI data infrastructure keeps the flash upgrade cycle running
  ],
  fcfMargin: [
    [0.18, 0.17, 0.18, 0.19, 0.19],
    [0.20, 0.21, 0.22, 0.22, 0.22],
    [0.21, 0.23, 0.24, 0.25, 0.25],
  ],
  exitMultiple: [10, 13, 16],

  desc: [
    'FY27\'s +33% revenue turns out to be a refresh cycle pulled forward by AI projects. Orders digest, flash pricing pressures product margin, and growth goes negative for a year. ' +
      'EPS flatlines at the FY27 level and the multiple returns to the low end of its history: 11×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Guidance is met and growth then settles back to the mid-single digits that enterprise storage normally earns, with subscription and cloud services growing faster than product. ' +
      'Steady buybacks lift EPS ~7% a year and the market pays 16×, a little below today. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'AI data infrastructure keeps the all-flash upgrade running for years and the cloud partnerships (first-party services on the big three clouds) become a real second engine. ' +
      'EPS compounds ~13% with buybacks and the market pays 20×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  thesis: [
    'Bear mechanics: a +33% year in a business that grew low single digits for a decade is the definition of a cycle peak until proven otherwise. ' +
      'If FY28 digests, EPS stalls and the stock trades back to its old multiple; at {spot} that is a loss over five years even with the dividend.',
    'The base case is the honest one for NetApp: an excellent capital-return machine (buybacks plus dividend run near the whole of FCF) at a fair price for a mid-single-digit grower. ' +
      'The street\'s 12-month median sits at today\'s price; at {spot} the stock returns about the market over five years, and the AI tailwind is already in the guidance.',
    'The bull case needs AI-driven storage demand to be a multi-year upgrade rather than one big year. ' +
      'NetApp is the incumbent in enterprise unified storage with native services on every major cloud; if that franchise grows high-single digits, a 20× multiple and buybacks compound to a strong return from {spot}.',
  ],

  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.02, 0.03, 0.035],
  ebitdaProxy: [0.24, 0.29, 0.32],
  bullMaOptVal: false,

  burry: {
    sbc: 450,               // est. FY27: ~$0.56/share a quarter × 200M shares
    gaapNi: 1700,           // est. FY27: Q2 GAAP NI $453M
    buyback: 1000,          // est. FY27: Q2 $247M annualized
    epsBasis: 'NON_GAAP',
    fy: 'FY27E',
    overstatementPct: 25,
    overstatementSource: 'estimated',
    note: 'Naive SBC/NI ~26%, MTM amplifier ~1.5× for the 3-year return, offset by buybacks running about twice SBC. Estimated, not published. OK tier.',
  },

  debtSafety: {
    netDebt: -908,          // Q2 FY27: $3.40B cash & ST investments vs $2.49B notes
    ebitda: 2600,           // est. FY27: non-GAAP operating income + D&A
    fy: 'FY27E',
    note: 'Net cash ~$0.9B — GREEN at step 1.',
  },

  analystConsensus: { rating: 'Hold', targetLow: 170, targetMedian: 198, targetHigh: 220, numAnalysts: 28 },  // Dec 2026
});
