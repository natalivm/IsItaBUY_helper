import { defineStock } from './defineStock';

export const CELH = defineStock({
  ticker: 'CELH',
  name: 'Celsius Holdings',
  sector: 'Beverages · Energy Drinks',
  themeColor: '#e4002b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 34.38,
  fairPriceRange: '$29 - $64',  // stockanalysis.com (Dec 16 2026): median $40.5
  analystConsensus: { rating: 'Buy', targetLow: 29, targetMedian: 40.5, targetHigh: 64, numAnalysts: 25 },  // stockanalysis.com (Dec 16 2026)
  shares0: 251.7,  // common only; two series of convertible preferred ($1.76B carrying) would add more
  rev25: 2520,  // FY2025A; revGrowth[0] = FY26 (consensus $3.19B, helped by full-year Alani Nu and Rockstar)
  fcfMargin25: 0.085,  // TTM FCF $269M
  taxRate: 0.23,  // est.
  cash: 700.6,
  debt: 674.7,  // preferred stock not included
  beta: 0.95,
  costDebt: 0.07,  // est. from $34.7M of nine-month interest
  modelType: 'EPS_PE',  // P/E is how the Street frames it
  baseEps: 1.45,  // FY26E adjusted consensus ($1.37-1.56); FY27E $1.67 (+15%); FY25A $1.34
  rsRating: 88,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 5, 2026): revenue $847M (+17%). Alani Nu $410M (+24%)
  // passed the CELSIUS brand, $357M (-6%); Rockstar $80M; international $41M
  // (+78%). Gross margin 46.8% vs 51.3%, adjusted EBITDA $199M (23.4%), adjusted
  // EPS $0.41 vs $0.42. Bought back $169M of stock in nine months. No guidance in
  // the release.

  epsCagr: [3, 11, 18],  // Base: +15% in FY27 as consensus, fading to ~8% by year five
  exitPE: [13, 20, 25],  // today ~24x; 20x fits a high single-digit grower with a weakening lead brand
  prob: [25, 50, 25],
  revGrowth: [
    [0.26, 0.02, 0.03, 0.03, 0.03],
    [0.266, 0.08, 0.09, 0.08, 0.07],
    [0.27, 0.13, 0.13, 0.12, 0.11],
  ],
  fcfMargin: [
    [0.09, 0.1, 0.1, 0.1, 0.1],
    [0.1, 0.12, 0.14, 0.15, 0.15],
    [0.11, 0.15, 0.17, 0.18, 0.19],
  ],
  exitMultiple: [9, 13, 16],
  ebitdaProxy: [0.18, 0.24, 0.27],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0, 0.01, 0.02],
  bullMaOptVal: false,
  desc: [
    'The CELSIUS brand keeps losing shelf space, Alani Nu cools as fashions change, and promotions hold gross margin down. The company is valued as a maturing beverage maker. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Alani Nu and overseas markets carry growth while the CELSIUS brand stabilizes. Gross margin recovers part of its decline and EPS compounds at a low double-digit rate, with some pressure on the multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The CELSIUS brand returns to growth, PepsiCo distribution widens international reach, and acquisition savings restore margins. The portfolio earns a growth multiple again. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 36,  // est.: $26.9M for nine months, annualized
    gaapNi: 230,  // TTM
    buyback: 168.8,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is about 16% of net income, amplified 1.5x and then offset by buybacks several times larger. Pristine.',
  },
  debtSafety: {
    netDebt: -25.9,
    ebitda: 690.3,  // TTM
    interestCoverage: 13.76,
    altmanZ: 4.25,
    fy: 'TTM Q3 2026',
    note: 'Cash slightly exceeds debt. GREEN. Convertible preferred stock ranks ahead of common shares and is not counted here.',
  },
});
