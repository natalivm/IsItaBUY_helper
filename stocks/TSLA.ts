import { defineStock } from './defineStock';

export const TSLA = defineStock({
  ticker: 'TSLA',
  name: 'Tesla',
  sector: 'Electric Vehicles · Energy & Autonomy',
  themeColor: '#e31937',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 393.52,
  fairPriceRange: '$423.54 avg',  // 41 analysts, MarketBeat, Dec 14 2026
  analystConsensus: { rating: 'Hold', targetAvg: 423.54, numAnalysts: 41, asOf: 'Dec 14, 2026' },  // MarketBeat, after the latest report. 2 Strong Buy / 19 Buy / 17 Hold / 3 Sell
  shares0: 3950,  // 3.95B, Dec 2026
  rev25: 103570,  // TTM to Sep 2026, FY25 not fetched; revGrowth[0] = next 12 months
  fcfMargin25: 0.032,  // TTM FCF $3.30B
  taxRate: 0.21,  // est.
  cash: 45450,
  debt: 16450,
  beta: 1.71,
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 2.13,  // forward EPS implied by a 185x forward P/E at $393.33 (stockanalysis, Dec 18), taken as next-12-month non-GAAP. FY26E/FY27E not fetched. TTM GAAP EPS is $0.91
  rsRating: 80,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // autonomy is mostly a promise in reported results; revenue was flat

  // Q3 2026 (reported Oct 21, 2026), first data review
  // Revenue $28.05B (flat YoY), GAAP NI $787M (-43%), EPS $0.22 GAAP / $0.48
  // non-GAAP. Deliveries 486,532 (-2.1%), storage 13.7 GWh but energy revenue
  // $2.88B (-16%). Operating margin 2.6%, R&D +69%. Q3 FCF $1.53B, nine-month
  // capex $13.0B; 2026 capex guide of over $25B was not updated. FSD
  // subscriptions 1.74M (+67%); Cybercab joined the Austin robotaxi fleet.

  epsCagr: [8, 25, 45],  // Base already assumes a real autonomy and energy ramp
  exitPE: [25, 50, 60],  // 50x at year 5 still prices substantial growth beyond the horizon
  prob: [25, 50, 25],
  revGrowth: [
    [0.02, 0.04, 0.04, 0.04, 0.04],
    [0.08, 0.13, 0.15, 0.14, 0.13],
    [0.12, 0.22, 0.28, 0.27, 0.25],
  ],
  fcfMargin: [
    [-0.02, 0.01, 0.03, 0.04, 0.04],
    [-0.02, 0.02, 0.06, 0.08, 0.1],
    [0, 0.05, 0.1, 0.14, 0.17],
  ],
  exitMultiple: [12, 28, 36],
  desc: [
    'Robotaxi stays small, vehicle volume stagnates and heavy capex drags on returns. EPS grows ~8% a year and the multiple moves toward that of a good industrial at 25x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Autonomy and storage scale steadily while the car business grows modestly. EPS compounds at ~25% but the multiple compresses to a still rich 50x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Robotaxi and FSD scale across many cities at software-like margins and robots begin to contribute. EPS compounds at ~45% and holds 60x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.11, 0.18, 0.25],
  bullMaOptVal: false,

  burry: {
    sbc: 4680,              // est.: Q3 ($1.17B) annualized
    gaapNi: 3220,           // TTM; buyback figure not found
    fy: 'TTM Q3 2026',
    epsBasis: 'NON_GAAP',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Annualized SBC exceeds TTM GAAP net income, so the estimate is capped at 100%. Tragic: reported profit is thin and stock pay is rising fast.',
  },

  debtSafety: {
    netDebt: -29000,
    ebitda: 10230,
    fy: 'TTM Q3 2026',
    note: 'Net cash ~$29B. Step 1 GREEN, but the capital program is far larger than current free cash flow.',
  },
});
