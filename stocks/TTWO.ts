import { defineStock } from './defineStock';

export const TTWO = defineStock({
  ticker: 'TTWO',
  name: 'Take-Two Interactive',
  sector: 'Video Games',
  themeColor: '#1f6feb',
  updatedOn: '12/24',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 211.25,
  fairPriceRange: '$170 - $350',  // stockanalysis.com (Nov 23 2026): median $290
  analystConsensus: { rating: 'Strong Buy', targetLow: 170, targetMedian: 290, targetHigh: 350, numAnalysts: 29 },  // stockanalysis.com (Nov 23 2026)
  shares0: 187.21,
  rev25: 6660,  // FY2026A (ended Mar 2026); revGrowth[0] = FY27 (company guide $7.98-8.18B; Street $9.08B)
  fcfMargin25: 0.01,  // TTM FCF $63M, before Grand Theft Auto VI
  taxRate: 0.18,  // management rate
  cash: 1673.6,  // Sep 30 2026, with short-term investments
  debt: 2519.8,  // Sep 30 2026, borrowings; $2.91B with leases
  beta: 0.82,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',  // adjusted EPS shows earnings power that GAAP amortization hides
  baseEps: 7.65,  // FY27E adjusted consensus, a very wide $6.00-11.20; FY26A $4.10. FY28E ~$10.38 from a summary card, year not confirmed
  rsRating: 79,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q2 FY27 (reported Nov 9, 2026): net bookings $1.60B (-18%), GAAP net loss
  // $54M. FY27 outlook: net bookings $8.0-8.2B, EBITDA $1.02-1.08B, operating
  // cash flow over $1.0B, GAAP EPS $0.57-0.75. Q3 guide: bookings $3.35-3.5B.
  // GRAND THEFT AUTO VI LAUNCHED Nov 19: company estimates $3.79B of retail sales
  // through launch day and 32.5M pre-release copies. Guidance was not raised then.

  epsCagr: [4, 12, 18],  // Base: a jump of about a third in FY28, then low growth as launch sales fade and online spending takes over
  exitPE: [16, 22, 26],  // today ~28x FY27E; 22x allows for hit-driven earnings
  prob: [25, 50, 25],
  revGrowth: [
    [0.21, 0.05, -0.08, 0.02, 0.03],
    [0.25, 0.15, -0.03, 0.05, 0.06],
    [0.36, 0.18, 0.03, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.09, 0.14, 0.12, 0.12, 0.12],
    [0.1, 0.2, 0.19, 0.2, 0.21],
    [0.14, 0.25, 0.25, 0.26, 0.27],
  ],
  exitMultiple: [11, 15, 18],
  ebitdaProxy: [0.18, 0.26, 0.31],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0, 0.005, 0.01],
  bullMaOptVal: false,
  desc: [
    'Launch sales fade quickly, the new online mode fails to hold players, and mobile games keep shrinking. Development costs for the next titles rise before new revenue arrives. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Grand Theft Auto VI lifts earnings sharply in the first full year, then online spending keeps them at a higher level. Growth slows afterwards and the multiple settles as the launch excitement passes. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The online mode becomes a lasting platform that earns more than its predecessor, a PC version extends sales, and other franchises ship on time. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 352,  // est.: $176M for six months, annualized
    gaapNi: -240.5,  // TTM
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q2 FY27',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss, so the ratio breaks down and is set to the maximum. Adjusted EPS excludes both SBC and acquisition amortization.',
  },
  debtSafety: {
    netDebt: 846.2,
    ebitda: 1053,  // FY27 guidance midpoint
    interestCoverage: -0.83,  // TTM GAAP, before the launch
    altmanZ: 4.06,
    fy: 'FY27 guide',
    note: 'Net borrowings are under 1x guided EBITDA. GREEN, and launch cash should reduce debt further.',
  },
});
