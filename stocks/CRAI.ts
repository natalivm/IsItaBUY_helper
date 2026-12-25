import { defineStock } from './defineStock';

export const CRAI = defineStock({
  ticker: 'CRAI',
  name: 'CRA International',
  sector: 'Professional Services · Economic & Management Consulting',
  themeColor: '#7c2d12',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 232.58,
  fairPriceRange: '$256 - $260',  // 2 analysts, avg $258 (stockanalysis, Nov 19 2026)
  analystConsensus: { rating: 'Hold', targetLow: 256, targetMedian: 258, targetHigh: 260, numAnalysts: 2 },  // same source and date
  shares0: 6.28,  // stockanalysis, Dec 2026; Q3 diluted average 6.33M
  rev25: 751.6,  // FY2025 revenue $751.6M; revGrowth[0] = FY26 (guide $830-840M, consensus $834.5M, +11%)
  fcfMargin25: 0.03,  // est.; TTM FCF only $9.6M on $823.7M because forgivable loans to recruits run through operating cash flow
  taxRate: 0.29,
  cash: 20.4,  // Oct 3 2026
  debt: 147.9,  // Oct 3 2026: $75.0M revolver + $72.9M term loan, leases excluded
  beta: 0.55,
  costDebt: 0.06,  // est.
  modelType: 'EPS_PE',
  baseEps: 8.62,  // FY2026E non-GAAP consensus $8.62 (8.51-8.82); FY27E $9.62 (+11.6%); FY25A $8.23
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 FY26 (reported Nov 5, 2026)
  // Record revenue $214.9M (+15.6%). Non-GAAP EPS $2.19 vs $2.06, GAAP $2.20 vs
  // $1.73; non-GAAP EBITDA $27.1M (12.6% margin vs 13.1%). Utilization 78%,
  // consultant headcount +6.2%. GUIDE raised: FY26 revenue $830-840M (from
  // $805-820M), EBITDA margin 12.2-12.8%. Dividend up 17.5% to $0.67 a quarter.
  // Year to date: buybacks $49.3M, operating cash flow -$43.9M (bonuses are paid
  // early in the year), borrowings up to $147.9M from $34.0M.

  epsCagr: [4, 10, 13],  // year one near the FY27 consensus of +11.6%, then 9-10% from mid single-digit revenue growth plus buybacks
  exitPE: [14, 20, 24],  // ~27x today; 20x suits a steady consultancy with cyclical antitrust and M&A work
  prob: [25, 50, 25],
  revGrowth: [
    [0.105, 0.01, 0.02, 0.03, 0.03],
    [0.11, 0.048, 0.06, 0.06, 0.06],
    [0.115, 0.09, 0.09, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.01, 0.03, 0.03, 0.03, 0.03],
    [0.02, 0.05, 0.055, 0.06, 0.06],
    [0.03, 0.06, 0.07, 0.07, 0.075],
  ],
  exitMultiple: [8, 12, 14],

  desc: [
    'Merger activity and antitrust enforcement cool, and expensive recruits are left underused while forgivable loans amortize through costs. EPS grows about 4% a year and the multiple returns to 14x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'Antitrust, IP and energy practices keep revenue growing in the mid single digits after a strong FY26, and buybacks lift EPS growth to about 10%. The multiple eases to 20x from about 27x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'Recent senior hires fill quickly, M&A stays busy and margins move toward the mid teens. EPS compounds at about 13% with a 24x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.02, 0.025, 0.03],
  ebitdaProxy: [0.105, 0.125, 0.14],
  bullMaOptVal: false,

  burry: {
    sbc: 5,  // est., NOT FOUND in the sources read; order of magnitude only
    gaapNi: 51.6,  // TTM to Oct 3 2026
    buyback: 49.3,  // year to date FY26
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 FY26',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC was not found and is a rough placeholder, so treat this tier as indicative. Pay is mostly cash bonuses and forgivable loans, and buybacks shrink the share count each year.',
  },

  debtSafety: {
    netDebt: 127.5,
    ebitda: 104,  // est. FY26: about $835M x 12.5% guided non-GAAP margin
    fy: 'TTM Q3 FY26',
    note: 'Net debt about $128M against about $104M of EBITDA (1.2x, GREEN). Borrowings peak before year end and rose this year to fund hiring loans and buybacks.',
  },
});
