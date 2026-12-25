import { defineStock } from './defineStock';

export const COHR = defineStock({
  ticker: 'COHR',
  name: 'Coherent',
  sector: 'Optical Components · AI Data Center',
  themeColor: '#0891b2',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 257.4,
  fairPriceRange: '$228 - $525',  // stockanalysis.com, Nov 17 2026: median $380, average $372
  shares0: 196.96,  // stockanalysis, Dec 6 2026 (+21% YoY); diluted 202M
  rev25: 7120,  // FY2026 (Jun 2026); revGrowth[0] = FY2027
  fcfMargin25: -0.1,  // est.; TTM Sep 2026 FCF is -$1.83B on $7.91B
  taxRate: 0.19,  // midpoint of the Q2 non-GAAP guide
  cash: 1752.9,  // Sep 30 2026: $1,552.9M + $200M short-term investments
  debt: 4350,  // stockanalysis, incl. leases; borrowings alone are $4.0B
  beta: 2.16,
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',  // FCF is negative because of the capacity build
  baseEps: 10.37,  // FY27E consensus (non-GAAP); FY28E $15.78 (+52%). Base path ~+45% in FY28, then a fade
  rsRating: 68,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',  // Datacenter & Communications is 82% of revenue, +79% YoY

  // Q1 FY27 (reported Nov 4, 2026): revenue $2.37B (+50%; +56% pro forma).
  // Datacenter & Communications $1.95B vs $1.09B, Industrial $419M vs $491M.
  // Non-GAAP GM 40.6%, EPS $2.09 vs $1.16; GAAP $1.90. OCF -$93M, capex $776M.
  // Q2 GUIDE: revenue $2.55-2.75B, EPS $2.28-2.48. FY27 pro forma growth above
  // 60%, a $3B quarter by end of FY27 and a $4B quarter in FY28.

  analystConsensus: { rating: 'Strong Buy', targetLow: 228, targetMedian: 380, targetHigh: 524.96, numAnalysts: 27 },  // stockanalysis.com, Nov 17 2026
  epsCagr: [3, 14, 22],  // five-year average of a front-loaded path
  exitPE: [13, 18, 23],  // normal multiple for a cyclical optics maker after the build-out
  prob: [25, 50, 25],
  // Base: FY27 $11.2B and FY28 near the $15.6B consensus
  revGrowth: [
    [0.5, 0.12, -0.1, 0, 0.03],
    [0.57, 0.36, 0.12, 0.05, 0.05],
    [0.6, 0.45, 0.2, 0.12, 0.08],
  ],
  // est.
  fcfMargin: [
    [-0.15, -0.05, 0.05, 0.08, 0.08],
    [-0.12, 0.02, 0.1, 0.13, 0.14],
    [-0.1, 0.06, 0.14, 0.18, 0.19],
  ],
  exitMultiple: [8, 12, 15],
  ebitdaProxy: [0.2, 0.27, 0.31],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'Hyperscalers pause after the FY28 peak just as new laser and transceiver lines come on. Pricing drops, plants run underused, and debt taken on for the build weighs on earnings. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'The ramp follows company targets through FY28, then growth fades to mid single digits as industry supply catches up. Gross margin improves, but the multiple settles at a cyclical level. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'AI networks keep adding optics per server, new capacity stays full and gross margin passes the company goal. Earnings compound for longer than a normal cycle allows. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 240,  // est.: $73.2M in Q1 FY27 vs $44.7M a year ago; annual total not found
    gaapNi: 961.7,  // TTM Sep 2026
    buyback: 0,  // none found
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q1 FY27',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is ~25% of GAAP profit and the stock is up ~6x in three years, so the heuristic (4x amplifier, no buybacks) reaches its 100% cap. Treat it as a flag, not a measurement.',
  },
  debtSafety: {
    netDebt: 2597.1,
    ebitda: 1660,  // TTM
    interestCoverage: 6.27,
    altmanZ: 4.35,
    fy: 'TTM Q1 FY27',
    note: 'About 1.6x net debt to EBITDA, GREEN, but free cash flow is deeply negative during the build, so the ratio depends on EBITDA growing.',
  },
});
