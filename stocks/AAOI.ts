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
  shares0: 100,           // 90.77M outstanding (10-Q cover, Nov 2 2026; +45% YoY) plus ~10% dilution allowance (est.) for funding the build
  rev25: 455.7,           // FY2025 revenue; revGrowth[0] = FY2026
  fcfMargin25: -0.84,     // FY2025 FCF -$384.7M
  taxRate: 0.21,
  cash: 605.4,            // Sep 30 2026 (10-Q), excludes $16.0M restricted
  debt: 298.7,            // 10-Q: term debt $96.6M + converts $128.8M + operating leases $73.3M
  beta: 2.2,              // est. cap: published 5Y beta is 3.99, which would put WACC above 25% and swamp every other input
  costDebt: 0.07,         // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,            // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',   // data-center transceivers drive the growth; RS below 30 disables the rating boost anyway

  // Q3 2026 (reported Nov 5, 2026)
  // Revenue $269.9M (+128% YoY, in line): data center $155.6M (vs $43.9M; 400G $93M,
  // 800G $47.5M, short of the ramp guided), CATV record $110.9M (vs $70.6M). GAAP net
  // income $6.3M ($0.07), helped by other income: the operating line was still a $1.4M
  // loss. Non-GAAP EPS $0.17 (vs -$0.09), gross margin 28.7%, below the 29-30.5% guide.
  // GUIDE Q4: revenue $385-420M, gross margin 29.5-31%, EPS $0.48-0.63. That puts FY26
  // near $1.015B, matching revGrowth[0]; the earlier $1.1B framework was dropped, and
  // the CEO had floated $500M+ for Q4.
  // Signed a multi-year 1.6T deal with an existing hyperscaler worth an expected
  // $1.0-1.5B through May 2029, with price cuts built in and no customer capital.
  // Bear point: the Texas expansion is ~7 months late on power and construction, so
  // end-2026 capacity is over 500K units a month, not 650K (end-2027 raised to over
  // 1M). Ten customers are 99% of sales, one CATV customer 41%. Nine-month operating
  // cash flow -$77M, capex $702M, $1.59B of stock sold.
  // The slower ramp fits the ~20% haircut already in the base FY27, so paths unchanged.
  // Consensus: FY26E revenue $1.01B / EPS $0.70 (non-GAAP); FY27E $2.41B /
  // $3.50. EPS_PE rejected: FY26 EPS is a ramp figure on a near-zero GAAP profit.
  // Sources: company press release, Q3 10-Q (SEC), post-report analysis (Finviz).
  // The call transcript itself was not read.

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
    'Data-center revenue more than tripled last quarter, but the Texas expansion is running about seven months late. The ramp stays steep and still undershoots the consensus path. Growth then fades to single digits and margins settle at a mid-cycle level for a second-tier transceiver supplier. 5-yr target {target} ({return} from current), {cagr} annualized.',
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
    note: 'Trailing GAAP loss, so the framework breaks down (100% placeholder). SBC itself is small at ~2% of sales; the real dilution is share issuance, with $1.35B raised in the year to June 2026.',
  },

  debtSafety: {
    netDebt: -306.7,        // Sep 30 2026: $605.4M cash less $298.7M debt and leases
    ebitda: -8,             // TTM
    fy: 'TTM Q3 2026',
    note: 'Net cash passes step 1, but trailing free cash outflow was ~$1.3B, several times that cushion. The tier flatters a company that still depends on outside funding.',
  },
});
