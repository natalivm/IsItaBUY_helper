import { defineStock } from './defineStock';

export const GM = defineStock({
  ticker: 'GM',
  name: 'General Motors',
  sector: 'Autos',
  themeColor: '#0170ce',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 91.67,
  fairPriceRange: '$101.44 avg',  // MarketBeat, Dec 2 2026; rating from its Nov 7 headline
  analystConsensus: { rating: 'Buy', targetAvg: 101.44, asOf: 'Dec 2, 2026' },  // MarketBeat, after the latest report. Earlier: $75-132, median $100 (Oct)
  shares0: 843.55,  // stockanalysis.com (Nov 29 2026); was 904M at the end of 2025
  rev25: 185020,  // FY2025A; revGrowth[0] = FY26 (consensus $186.4B)
  fcfMargin25: 0.06,  // est.: adjusted automotive FCF guide $11.5-12.5B on ~$186B
  taxRate: 0.2,  // est.
  cash: 23116,  // automotive only, Sep 30 2026: cash $18.8B + securities $4.4B
  debt: 16148,  // automotive only; $130.7B including GM Financial, which funds loans and leases
  beta: 1.42,
  costDebt: 0.055,  // est.
  modelType: 'EPS_PE',  // GM Financial debt is operational, so a DCF would mislead
  baseEps: 13.36,  // FY26E consensus ($12.01-13.71), inside guidance of $12.75-13.75. FY27E $14.81 (+11%); FY25A $10.60
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 20, 2026): revenue $50.0B (+2.9%), EBIT-adjusted $4.1B
  // (+22%), adjusted EPS $3.70, North America margin 8.7%. FY26 GUIDE NARROWED UP:
  // EBIT-adjusted $14.5-15.5B, adjusted EPS $12.75-13.75, adjusted automotive FCF
  // $11.5-12.5B. New $20B buyback authorization. EV realignment charges were $3.6B
  // in nine months and are excluded from adjusted EPS (GAAP guide $9.72-10.72).

  epsCagr: [-6, 5, 10],  // Base: total profit drifts slightly down from a strong year, buybacks lift EPS. Below FY27 consensus because this is near-peak earnings
  exitPE: [5.5, 7, 8.5],  // today ~7x; autos earn a single-digit multiple at the top of a cycle
  prob: [25, 50, 25],
  revGrowth: [
    [0, -0.05, -0.04, 0.02, 0.02],
    [0.007, 0.017, 0.0, 0.01, 0.02],
    [0.01, 0.03, 0.03, 0.03, 0.03],
  ],
  fcfMargin: [
    [0.05, 0.02, 0.02, 0.03, 0.03],
    [0.064, 0.055, 0.05, 0.05, 0.05],
    [0.065, 0.065, 0.065, 0.065, 0.065],
  ],
  exitMultiple: [2, 3, 4],
  ebitdaProxy: [0.065, 0.09, 0.10],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.03, 0.06, 0.08],
  bullMaOptVal: false,
  desc: [
    'A recession or price war hits truck profits, the source of most of the earnings, just as tariffs and new models raise costs. Earnings fall and buybacks slow. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Truck and SUV pricing eases from a strong year, so total profit slips a little, but heavy buybacks keep EPS rising. The market still values the shares as a cyclical. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'North American margins hold, EV losses shrink quickly, and the buyback retires a large part of the company at a low multiple. Investors begin to accept the higher earnings as normal. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 334,  // FY2025, edgar.tools summary of the 10-K note
    gaapNi: 4093,  // TTM, after large EV charges
    buyback: 7801,
    epsBasis: 'NON_GAAP',
    fy: 'FY25 SBC, TTM Q3 2026 NI',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is about 8% of net income, amplified 2.5x and then offset by buybacks many times larger. Pristine.',
  },
  debtSafety: {
    netDebt: -6968,
    ebitda: 18820,  // TTM, consolidated
    fy: 'Q3 2026, automotive',
    note: 'The automotive business holds net cash. GREEN. GM Financial borrowings fund customer loans and leases and are excluded; the company-wide Z-score is 1.28.',
  },
});
