import { defineStock } from './defineStock';

export const IREN = defineStock({
  ticker: 'IREN',
  name: 'IREN Limited',
  sector: 'AI Cloud · Bitcoin Mining',
  themeColor: '#7bd64a',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 13.74,
  fairPriceRange: '$62.25 avg',  // 16 analysts, MarketBeat, Dec 21 2026; over four times the price, so some targets likely predate the collapse
  analystConsensus: { rating: 'Buy', targetAvg: 62.25, numAnalysts: 16, asOf: 'Dec 21, 2026' },  // MarketBeat, after the latest report.
  shares0: 540,  // 424.4M outstanding (Dec 2026) + ~27% est. for converts and equity issuance (share sales raised $498M last quarter)
  rev25: 707,  // FY2026A (June year-end); revGrowth[0] = FY27
  fcfMargin25: -3.16,  // FY2026: FCF -$2,233M
  taxRate: 0.2,
  cash: 5778,  // Sep 30 2026: $3,522M + $2,256M restricted, as the company nets it
  debt: 10208,  // Sep 30 2026 GAAP debt incl. finance leases
  beta: 2.5,  // est.; measured 4.42 reflects the bitcoin-miner years
  costDebt: 0.07,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',  // AI Cloud was $200M of $228M Q1 revenue; RS < 30 switches the rating boost off anyway

  // Q1 FY27 (reported Nov 5, 2026): revenue $228M vs $137M in the prior quarter; AI Cloud
  // $200M (nearly tripled), bitcoin mining $28M. Adj. EBITDA $66M (29%), net loss $263M
  // after $684M. Operating ARR ~$1B; the $4B+ target is contracted and funded but slipped
  // from Dec 2026 to Jan 31, 2027, possibly end February. Remaining FY27 capex ~$15B, of
  // which ~$6B rests on market-dependent financing. Revenue consensus not found: the only
  // estimates seen were from March. FCF paths are my estimates, starting from the Sep 30
  // balance sheet. Base FY27 ~$2.3B, FY28 ~$5.2B.

  prob: [30, 45, 25],
  revGrowth: [
    [1.9, 0.9, 0.12, 0.03, 0.02],
    [2.2, 1.3, 0.3, 0.1, 0.05],
    [2.4, 1.7, 0.45, 0.18, 0.1],
  ],
  fcfMargin: [
    [-3, 0, 0.25, 0.27, 0.27],
    [-5, -0.2, 0.18, 0.23, 0.23],
    [-5, -0.3, 0.18, 0.24, 0.26],
  ],
  exitMultiple: [6, 7, 8],
  ebitdaProxy: [0.58, 0.61, 0.64],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'Capital markets stay closed to the final part of the plan, so the build stops at contracted capacity. Debt claims nearly all of the value. 5-yr target: {target} ({cagr} annualized).',
    'The contracted run rate arrives a little late, further sites fill gradually, and heavy borrowing plus share issuance offsets the growth. 5-yr target: {target} ({cagr} annualized).',
    'Remaining capacity is contracted with prepayments, GPU pricing holds and the company-owned power sites deliver high margins. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 205,
    gaapNi: -703,
    epsBasis: 'GAAP',
    fy: 'FY26',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC was running at $106M in the September quarter alone, double the FY26 pace. GAAP loss: 100% placeholder.',
  },
  debtSafety: {
    netDebt: 4430,
    ebitda: -31,
    capexToOcf: 3.57,
    interestCoverage: -4.11,
    altmanZ: 0.6,
    fy: 'TTM Q1 FY27',
    note: 'Net debt with capex over 3x an operating cash flow that is helped by prepayments, and more borrowing planned. RED.',
  },
});
