import { defineStock } from './defineStock';

export const DUK = defineStock({
  ticker: 'DUK',
  name: 'Duke Energy',
  sector: 'Regulated Electric & Gas Utility',
  themeColor: '#00789e',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 129.14,
  fairPriceRange: '$135.39 avg',  // 23 analysts, stockanalysis.com, Dec 2026; low and high not found
  analystConsensus: { rating: 'Buy', targetAvg: 135.39, numAnalysts: 23, asOf: 'Dec 2026' },  // same source, after the latest report
  shares0: 780,  // Sep 30 2026
  rev25: 31795,  // FY2025, derived: TTM $33.37B less the 9M 2026 increase ($25,874M vs $24,299M). revGrowth[0] = FY26
  fcfMargin25: -0.155,  // TTM
  taxRate: 0.12,
  cash: 451,  // Sep 30 2026
  debt: 93780,  // total debt incl. leases (stockanalysis)
  beta: 0.3,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 6.75,  // FY2026E adjusted EPS = midpoint of the $6.70-6.80 guide (narrowed Nov 5). FY27 consensus not found; forward P/E of 18.1 implies ~$6.95 NTM
  rsRating: 86,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026)
  // Reported and adjusted EPS $1.99 (vs $1.81). 9M revenue $25.87B (vs $24.30B),
  // 9M net income to common $4.16B. FY26 adjusted EPS guide narrowed to $6.70-6.80.
  // Reaffirmed 5-7% EPS growth through 2030 off the $6.30 2025 midpoint.
  // Piedmont Tennessee sale closed Mar 31 2026 (~$368M gains). TTM OCF $11.55B,
  // capex $16.71B.

  epsCagr: [4, 6, 7],  // Company target is 5-7% a year through 2030; consensus 3-year growth ~6.8%
  exitPE: [15, 18, 20],  // 18 is slightly under the current multiple
  prob: [25, 50, 25],

  revGrowth: [
    [0.05, 0.03, 0.03, 0.03, 0.03],
    [0.06, 0.05, 0.05, 0.05, 0.05],
    [0.06, 0.07, 0.06, 0.06, 0.06],
  ],
  fcfMargin: [
    [-0.17, -0.16, -0.15, -0.13, -0.1],
    [-0.16, -0.14, -0.12, -0.09, -0.06],
    [-0.15, -0.12, -0.09, -0.05, -0.02],
  ],
  exitMultiple: [9, 11, 12],
  ebitdaProxy: [0.48, 0.52, 0.54],

  desc: [
    'Rate cases in the Carolinas and Florida come in below request as customer bills become a political issue, and higher rates raise the cost of a large debt load. EPS grows ~4% and the multiple falls to 15x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Duke delivers the middle of its 5-7% growth range as population and data-center load expand the rate base. The multiple eases to a normal 18x. 5yr target {target} ({cagr} annualized), with the dividend adding roughly three and a half points a year.',
    'Large-load contracts convert faster than planned and keep growth at the top of the range, with new generation earning timely recovery. EPS compounds at ~7% and the stock earns 20x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 90,
    gaapNi: 5330,
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is est. (dollar figure not found); immaterial against ~$5.3B of net income. No meaningful buybacks. Pristine.',
  },
  debtSafety: {
    netDebt: 93329,
    ebitda: 16760,
    capexToOcf: 1.45,
    interestCoverage: 2.41,
    fy: 'TTM Q3 2026',
    note: 'About 5.6x net debt to EBITDA. Capex exceeds operating cash flow, which is normal in a build cycle recovered through rates. Altman Z not published for it. RED is partly the framework not fitting regulated utilities.',
  },
});
