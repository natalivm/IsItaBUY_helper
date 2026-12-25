import { defineStock } from './defineStock';

export const AAOI = defineStock({
  ticker: 'AAOI',
  name: 'Applied Optoelectronics',
  sector: 'Optical Networking · Data Center & CATV',
  themeColor: '#0ea5e9',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 32.19,
  fairPriceRange: '$37 - $165',  // stockanalysis.com, Dec 15 2026: median $107.50, average $97, 7 analysts
  shares0: 100,           // 90.77M outstanding (stockanalysis, Nov 2026; +45% YoY) plus ~10% dilution allowance (est.) for funding the build
  rev25: 455.7,           // FY2025 revenue; revGrowth[0] = FY2026
  fcfMargin25: -0.84,     // FY2025 FCF -$384.7M
  taxRate: 0.21,
  cash: 605.4,            // stockanalysis, stored copy Nov 8 2026 (after the Q3 report)
  debt: 350.2,
  beta: 2.2,              // est. cap: published 5Y beta is 3.99, which would put WACC above 25% and swamp every other input
  costDebt: 0.07,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',   // data-center transceivers drive the growth; RS below 30 disables the rating boost anyway

  // Q3 2026 (reported Nov 5, 2026)
  // Revenue $269.9M (8-K figure, from a search headline). Headlines describe a
  // beat on data center and CATV, a shift to 1.6T and CAPACITY DELAYS. The
  // press release itself was not read: Q4 guidance and margins not found.
  // TTM (stockanalysis, Nov 8): revenue $747.2M, net loss $32.8M, EBITDA
  // -$8.0M, OCF -$106M, capex $1.19B, FCF -$1.30B.
  // Consensus: FY26E revenue $1.01B / EPS $0.70 (non-GAAP); FY27E $2.41B /
  // $3.50. EPS_PE rejected: FY26 EPS is a ramp figure, GAAP is still a loss.

  analystConsensus: { rating: 'Buy', targetLow: 37, targetMedian: 107.5, targetHigh: 165, numAnalysts: 7 },  // stockanalysis.com, Dec 15 2026

  revGrowth: [
    [1.22, 0.45, 0.05, -0.10, 0.03],   // Bear: capacity slips again, pricing falls, the optics cycle turns
    [1.22, 0.90, 0.25, 0.10, 0.06],    // Base: FY27 ~$1.92B, a ~20% haircut to the $2.41B consensus, then fade
    [1.22, 1.35, 0.35, 0.18, 0.10],    // Bull: FY27 ~consensus and 1.6T share gains hold
  ],
  fcfMargin: [
    [-0.30, -0.15, 0.01, 0.02, 0.03],
    [-0.30, -0.12, 0.02, 0.06, 0.08],  // est.: Year 1 covers only the burn after the Sep 30 balance sheet
    [-0.30, -0.06, 0.06, 0.10, 0.12],
  ],
  ebitdaProxy: [0.10, 0.18, 0.23],     // FY27 consensus implies ~14% net margin; TTM EBITDA is about zero
  exitMultiple: [6, 9, 12],
  termGrowth: [0.015, 0.025, 0.03],
  prob: [35, 45, 20],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'New capacity arrives late and into falling transceiver prices, customers dual-source from larger Asian rivals, and the plant runs underused. Margins stay thin and the build has to be refinanced. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Data-center revenue ramps hard but undershoots the consensus path because capacity takes longer to qualify. Growth then fades to single digits and margins settle at a mid-cycle level for a second-tier transceiver supplier. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'The 1.6T ramp lands on schedule, hyperscalers want a US-based supplier, and the new lines fill quickly. Operating leverage finally shows up in cash flow. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 15.2,              // TTM to Jun 30 2026
    gaapNi: -32.8,          // TTM (Q3 2026)
    buyback: 73.8,          // cash-flow line, TTM to Jun 30 2026; may be share withholding rather than a buyback
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the framework breaks down (100% placeholder). SBC itself is small at ~2% of sales; the real dilution is share issuance, with $1.35B raised in the year to June 2026.',
  },

  debtSafety: {
    netDebt: -255.2,        // Nov 2026: $605.4M cash less $350.2M debt
    ebitda: -8,             // TTM
    fy: 'TTM Q3 2026',
    note: 'Net cash passes step 1, but trailing free cash outflow was ~$1.3B, several times that cushion. The tier flatters a company that still depends on outside funding.',
  },
});
