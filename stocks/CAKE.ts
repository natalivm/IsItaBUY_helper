import { defineStock } from './defineStock';

export const CAKE = defineStock({
  ticker: 'CAKE',
  name: 'The Cheesecake Factory',
  sector: 'Restaurants · Casual Dining',
  themeColor: '#8a5a2b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 94.29,
  fairPriceRange: '$95.07 avg',  // 18 analysts, MarketBeat, Dec 12 2026
  analystConsensus: { rating: 'Hold', targetAvg: 95.07, numAnalysts: 18, asOf: 'Dec 12, 2026' },  // MarketBeat, 1 Strong Buy / 4 Buy / 11 Hold / 2 Sell, after the latest report. Before it: $74-128, median $110
  shares0: 49.86,  // 51.5M diluted including convertibles
  rev25: 3750,  // FY2025A; revGrowth[0] = FY26 (consensus $4.05B)
  fcfMargin25: 0.041,  // FY25A FCF $155M
  taxRate: 0.12,  // est.
  cash: 249.3,
  debt: 575,  // 2.00% convertible notes due 2030, principal; $2.15B including restaurant leases
  beta: 1.13,
  costDebt: 0.02,
  modelType: 'EPS_PE',  // FCF margin is around 5%
  baseEps: 4.69,  // FY26E adjusted consensus ($4.05-5.12), set before the Q3 report; nine months were $3.50. FY25A $3.77. FY27E $5.20 (+11%), also from before the report
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 27, 2026): revenue $1,033M (+14%), Cheesecake Factory
  // comparable sales +15.2%, North Italia -3%, adjusted EPS $1.02, GAAP $1.19.
  // Nine months: revenue $3.04B, comparable sales +7.5%, adjusted EPS $3.50. The
  // release gives no Q4 or 2027 guidance; up to 26 openings planned in 2026.
  // A 15% comparable gain is a very hard number to repeat in 2027.

  epsCagr: [2, 9, 13],  // Base: unit growth of ~6-7% a year plus small margin gains, after a hard 2027 comparison
  exitPE: [12, 17, 20],  // today ~20x; 17x suits a mature casual-dining brand with modest growth concepts
  prob: [25, 50, 25],
  revGrowth: [
    [0.075, 0.01, 0.03, 0.03, 0.03],
    [0.08, 0.045, 0.065, 0.06, 0.06],
    [0.085, 0.08, 0.09, 0.085, 0.08],
  ],
  fcfMargin: [
    [0.045, 0.035, 0.035, 0.035, 0.035],
    [0.05, 0.045, 0.045, 0.05, 0.05],
    [0.055, 0.055, 0.06, 0.06, 0.065],
  ],
  exitMultiple: [6, 9, 11],
  ebitdaProxy: [0.08, 0.10, 0.115],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.005, 0.01, 0.02],
  bullMaOptVal: false,
  desc: [
    'The surge in traffic proves temporary and comparable sales turn negative against a hard base. Wage and food costs then squeeze margins as new restaurants open. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Traffic settles down after an exceptional year, and growth comes mainly from new restaurants across the smaller brands. EPS keeps rising, but the multiple slips as sales growth normalizes. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The core brand keeps its new customers, North Italia recovers and Flower Child expands nationally with good returns. Margins improve and the premium multiple holds. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 29.6,  // TTM
    gaapNi: 208,  // TTM
    buyback: 43,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 30,
    overstatementSource: 'estimated',
    note: 'SBC is about 14% of net income. A 2.5x amplifier for a stock up almost threefold in three years, less a small buyback offset, gives about 30%. Critical, at the boundary.',
  },
  debtSafety: {
    netDebt: 325.7,
    ebitda: 380.6,  // TTM
    interestCoverage: 29.46,
    altmanZ: 2.46,
    fy: 'TTM Q3 2026',
    note: 'Net borrowings are under 1x EBITDA. GREEN. Restaurant leases are excluded and are several times larger than the notes.',
  },
});
