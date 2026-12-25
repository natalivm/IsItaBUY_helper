import { defineStock } from './defineStock';

export const GCT = defineStock({
  ticker: 'GCT',
  name: 'GigaCloud Technology Inc.',
  sector: 'Internet · B2B Large-Parcel Marketplace',
  themeColor: '#1d4ed8',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 65.32,
  fairPriceRange: '$73.67 avg',  // 3 analysts, stockanalysis.com, Dec 13 2026; the last full range found was $53-73 in Oct
  shares0: 35.7,  // Sep 30 2026: 29.26M Class A + 6.46M Class B
  rev25: 1290,  // FY2025 actual; revGrowth[0] = FY26 (nine months $1,194.7M + Q4 guide $425-450M)
  fcfMargin25: 0.087,  // TTM FCF $136M on $1.56B
  taxRate: 0.2,  // est.
  cash: 418,  // Sep 30 2026, cash + restricted cash + investments
  debt: 0.7,  // finance leases only, no bank loans; ~$476M of warehouse leases excluded
  beta: 1.52,
  costDebt: 0.07,  // est.
  modelType: 'EPS_PE',
  baseEps: 5.4,  // est. FY26 adjusted. Consensus was $4.92 (Oct) before a Q3 of $1.73 adjusted; the 12.07x forward P/E on Dec 11 implies ~$5.90 for the next 12 months. FY27 consensus not found
  rsRating: 95,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // furniture logistics

  // Q3 2026 (reported Nov 5, 2026): revenue $423.6M (+27.4%), gross margin
  // 24.9% (23.2% a year ago), net income $50.6M (+36%), diluted EPS $1.41, adj.
  // EPS $1.73 (+49%), adj. EBITDA $61.8M.
  // Q4 guide: revenue $425-450M. $60M of buybacks in nine months, $115M left.
  // Press coverage points to strong Europe and to freight lifting service margin.

  epsCagr: [-6, 8, 13],  // Base: year one $5.83, close to the implied forward estimate, then high single digits
  exitPE: [7, 11, 14],  // ~12x today; import-heavy marketplace with cyclical freight margins
  prob: [25, 50, 25],
  revGrowth: [
    [0.26, 0.0, -0.02, 0.01, 0.02],  // Bear
    [0.265, 0.1, 0.08, 0.07, 0.06],  // Base
    [0.27, 0.17, 0.14, 0.12, 0.1],  // Bull
  ],
  fcfMargin: [
    [0.07, 0.04, 0.04, 0.04, 0.04],  // Bear
    [0.08, 0.08, 0.08, 0.08, 0.08],  // Base
    [0.09, 0.09, 0.1, 0.1, 0.1],  // Bull
  ],
  exitMultiple: [4, 7, 9],
  ebitdaProxy: [0.07, 0.12, 0.14],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.025, 0.03],
  bullMaOptVal: false,

  desc: [
    'Freight margins normalize, tariffs hit furniture imports and big retailers squeeze sellers. Earnings shrink about 6% a year and the multiple falls to 7x. 5-yr target: {target}, {cagr} annualized.',
    'The marketplace keeps adding buyers and sellers, with Europe the faster part, but the unusual freight gain fades. Earnings grow about 8% a year with help from buybacks and the multiple stays near 11x. 5-yr target: {target}, {cagr} annualized.',
    'Europe repeats the US build-out, acquisitions are absorbed well and margins hold. Earnings grow about 13% a year and investors accept a 14x multiple. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 17,  // est.: $12.5M in nine months, annualized
    gaapNi: 169.6,  // TTM
    buyback: 60,  // nine months of 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is about 10% of net income. Buybacks at several times SBC absorb most of the uplift from the stock tripling. About 5% estimated.',
  },

  debtSafety: {
    netDebt: -417.3,
    ebitda: 198.4,  // TTM, stockanalysis.com
    fy: 'TTM Q3 2026',
    note: 'No bank debt and about $418M of cash and investments. Warehouse leases are the real fixed obligation. GREEN.',
  },
});
