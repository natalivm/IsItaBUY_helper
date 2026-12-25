import { defineStock } from './defineStock';

export const CAR = defineStock({
  ticker: 'CAR',
  name: 'Avis Budget Group',
  sector: 'Travel · Car Rental',
  themeColor: '#d4002a',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 144.66,
  fairPriceRange: '$119.71 avg',  // 7 analysts, MarketBeat, Dec 21 2026
  analystConsensus: { rating: 'Sell', targetAvg: 119.71, numAnalysts: 7, asOf: 'Dec 21, 2026' },  // MarketBeat, "Reduce": 5 Hold / 2 Sell, after the latest report. Before it: $94-160, median $130
  shares0: 35.33,
  rev25: 11650,  // FY2025A; revGrowth[0] = FY26 (consensus $11.6B)
  fcfMargin25: 0.015,  // TTM FCF $173M
  taxRate: 0.25,  // est.
  cash: 561,  // Sep 30 2026; excludes $650M received Oct 5 from the Pentwater settlement
  debt: 6011,  // corporate only; $18.9B of vehicle debt is backed by the fleet and excluded
  beta: 2.11,
  costDebt: 0.072,  // $108M a quarter of interest on $6.0B
  modelType: 'EPS_PE',  // heavy debt on a tiny share count and thin FCF
  baseEps: 5.33,  // FY27E adjusted consensus, used as the base because FY26E ($3.08, range $1.83-4.70) is depressed. FY25A $3.84
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 3, 2026): revenue $3.44B (-2%), adjusted EBITDA $513M
  // (-8%), diluted EPS $5.15 in the seasonal peak quarter; nine-month EPS -$1.83.
  // Utilization 74.0% (+2.0 pts), fleet cost $316 per unit a month (+4%), revenue
  // per day about flat. No full-year outlook in the release. Settlement: $650M
  // cash received Oct 5 from Pentwater Capital, booked in Q4 (about $18 a share
  // before tax); $350M of 2027 notes being redeemed.

  epsCagr: [-2, 14, 25],  // Base: recovery to ~$10 a share, i.e. mid-cycle EBITDA a little above $1B with lower interest
  exitPE: [8, 12, 13],  // a leveraged cyclical at mid-cycle earnings
  prob: [30, 50, 20],
  revGrowth: [
    [-0.01, -0.02, 0, 0.01, 0.01],
    [-0.003, 0.016, 0.025, 0.025, 0.025],
    [0, 0.03, 0.04, 0.04, 0.04],
  ],
  fcfMargin: [
    [0.005, 0.005, 0.01, 0.01, 0.01],
    [0.015, 0.02, 0.025, 0.03, 0.03],
    [0.02, 0.03, 0.04, 0.045, 0.045],
  ],
  exitMultiple: [5, 6.5, 7],
  ebitdaProxy: [0.05, 0.09, 0.115],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0, 0.01, 0.03],
  bullMaOptVal: false,
  desc: [
    'Travel demand softens, used-car prices fall and fleet costs rise together, leaving little after interest. High debt turns a mild downturn into a severe hit for shareholders. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Better utilization and lower interest return earnings to a mid-cycle level over several years. That recovery is real, but the shares already discount more than it delivers at an ordinary multiple for a cyclical. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Tighter fleets across the industry restore pricing, the settlement cash cuts debt, and leverage magnifies the improvement in earnings. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 49,  // est.: $37M for nine months, annualized
    gaapNi: -636,  // TTM
    buyback: 9,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss over the last twelve months, so the ratio breaks down and is set to the maximum. SBC itself is small.',
  },
  debtSafety: {
    netDebt: 5450,
    ebitda: 750,  // est. adjusted EBITDA: $686M for nine months plus a small Q4
    capexToOcf: 0.94,  // includes net fleet spending
    interestCoverage: 1.01,
    altmanZ: 0.62,
    fy: 'est. FY26',
    note: 'Corporate net debt is about 7x adjusted EBITDA before the settlement cash, with interest barely covered. RED.',
  },
});
