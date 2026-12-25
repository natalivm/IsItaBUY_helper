import { defineStock } from './defineStock';

export const ADI = defineStock({
  ticker: 'ADI',
  name: 'Analog Devices',
  sector: 'Semiconductors · Analog & Mixed-Signal',
  themeColor: '#0067b9',
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-21',
  currentPrice: 359.32,
  fairPriceRange: '$457.38 avg',  // 30 analysts, MarketBeat, Dec 16 2026
  analystConsensus: { rating: 'Buy', targetAvg: 457.38, numAnalysts: 30, asOf: 'Dec 16, 2026' },  // MarketBeat, 27 Buy / 3 Hold, after the latest report.
  shares0: 490,           // ~492M diluted in Q1 FY26, ~486M basic in Q3, net of buybacks
  rev25: 15200,           // FY2026A (FYE Oct 31 2026) $15.2B, +38% — base year; revGrowth[0] = FY27 (consensus $18.84B, FY28E $20.9B)
  fcfMargin25: 0.36,
  taxRate: 0.12,
  cash: 5200,             // Oct 31 2026: ~$4.9B cash + ~$0.3B short-term investments
  debt: 11087,            // Oct 31 2026 — sources conflict ($11.09B vs ~$11.4B incl. commercial paper); check the 10-K
  beta: 1.05,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 16.96,         // FY2027E (Oct 2027) adjusted EPS, consensus Dec 7 2026; FY28E $19.80. FY26A adjusted $13.05; Q1 FY27 guide $3.82 ±$0.20
  rsRating: 62,           // ESTIMATED 12/21/2026 from IBD-style weighted 12-month performance — replace with IBD's number
  rsTrend: 'falling',     // fell ~17% after the Nov 24 print
  aiImpact: 'NEUTRAL',

  // Q4 FY26 (reported Nov 24, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Q4 revenue $4.37B vs $4.32B consensus; adjusted EPS $4.06 vs $3.89, GAAP
  // $3.40 (vs $1.60). FY26 revenue a record $15.2B (+38%), GAAP net income
  // $5.0B, OCF $6.19B, capex $0.73B, FCF $5.5B (36% of revenue), $5.4B
  // returned. Q1 FY27 GUIDE: revenue $4.4B ±$150M, adjusted EPS $3.82 (below
  // the ~$3.88 consensus at the time), adjusted op margin 50.5%. The call
  // flagged wireless softness, auto and consumer declines, supply limits and a
  // significant FY27 capex step-up (margin pressure now, FCF growth later).
  // Stock fell ~17% on it; targets were cut while estimates went up — a
  // multiple reset, not an earnings reset. ~22× FY27E consensus.
  // ─────────────────────────────────────────────────────────────────────────

  epsCagr: [3, 10, 14],   // Base: FY28 ≈ consensus (+17%), then high-single-digit — ~10% over five years from FY27E
  exitPE: [16, 21, 25],   // ADI's 5-year forward range is roughly 18-28×; 21× is below its recent average
  prob: [25, 50, 25],

  revGrowth: [
    [0.18, -0.04, -0.06, 0.03, 0.04],  // Bear: FY27 below consensus, then the industrial/auto cycle turns down
    [0.24, 0.11, 0.07, 0.06, 0.06],    // Base: FY27/FY28 ≈ consensus $18.8B / $20.9B, then mid-single-digit growth
    [0.27, 0.15, 0.10, 0.09, 0.08],    // Bull: a long industrial upcycle plus data-center and defense content gains
  ],
  fcfMargin: [
    [0.30, 0.28, 0.27, 0.30, 0.31],
    [0.33, 0.37, 0.38, 0.38, 0.38],    // FY27 dips on the capex step-up, then recovers above FY26's 36%
    [0.35, 0.40, 0.41, 0.41, 0.41],
  ],
  exitMultiple: [14, 18, 22],

  desc: [
    'FY27 lands short of the $17 consensus as wireless, auto and consumer weaken, and the industrial upturn proves to be a single-year restock. The capex step-up lands just as volumes soften, so margin falls before the new capacity pays. ' +
      'EPS compounds at ~3% from the FY27E base and the market pays a trough-like 16×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'Consensus holds through FY28 — industrial, data center and aerospace & defense carry the book while consumer and auto stay soft — and growth then settles at high single digits on content gains. The capex step-up is a one-to-two year margin cost that rebuilds FCF above FY26\'s 36%. ' +
      'EPS compounds at ~10% from FY27E and the multiple settles at 21×, below ADI\'s recent average. 5-yr target: {target} ({return} from current), roughly {cagr} annualized plus a ~1% dividend.',
    'The industrial upcycle runs as long as the 2017-2018 and 2021-2022 ones did, with data-center power and optics and defense electronics adding structural growth. ADI\'s pricing power and hybrid manufacturing model hold adjusted operating margin above 50%. ' +
      'EPS compounds at ~14% and the market pays a premium 25×. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  thesis: [
    'Bear mechanics: ADI\'s FY26 was a +38% year, and the Q1 FY27 guide already points down sequentially in EPS. Analog upturns have historically lasted 6-8 quarters; this one started in early 2025. ' +
      'Wireless softness and expected auto/consumer declines are the first cracks, and a capex-heavy year compresses margin exactly when a cycle would. At {spot} a trough multiple on stalled EPS leaves little upside.',
    'The November sell-off was a multiple reset, not an earnings reset: estimates rose and targets fell. On the FY27 consensus the stock trades near 22×, toward the low end of where ADI has traded through a cycle. ' +
      'The base case is a business compounding high single to low double digits with best-in-class margins and a growing dividend — a fair return at {spot}, not a cheap one.',
    'ADI has the broadest high-performance analog portfolio in the industry, and its industrial book (~half of revenue) is the most profitable part. If data-center and defense content keep compounding while industrial runs a long upcycle, FY31 EPS near $33 at 25× is achievable. ' +
      'The supply constraints on the call are a demand signal as much as a cost.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.45, 0.50, 0.55],
  bullMaOptVal: false,

  burry: {
    sbc: 300,               // est. — ~$270-300M/yr in recent years; FY26 dollar figure not found
    gaapNi: 4997,           // FY26 GAAP net income
    buyback: 3130,          // first nine months of FY26 (full year not found)
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC ~6% of GAAP net income; ~1.8× 3-year stock return → ×1.5 amplifier, and buybacks run 10× SBC. ~5% estimated. Pristine. The GAAP/adjusted gap is mostly Maxim acquisition amortization, not SBC.',
  },

  debtSafety: {
    netDebt: 5887,          // Oct 31 2026: ~$11.09B debt − ~$5.2B cash & ST investments
    ebitda: 8500,           // est. FY26: adjusted op margin ~48% on $15.2B + depreciation
    fy: 'FY26',
    note: 'Net debt ~$5.9B against ~$8.5B EBITDA (~0.7×, GREEN). Debt is largely the Maxim deal financing, well covered by $5.5B of annual FCF.',
  },
});
