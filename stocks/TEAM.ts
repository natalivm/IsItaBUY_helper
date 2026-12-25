import { defineStock } from './defineStock';

export const TEAM = defineStock({
  ticker: 'TEAM',
  name: 'Atlassian',
  sector: 'Software · Collaboration & DevOps',
  themeColor: '#2684ff',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 128.68,
  fairPriceRange: '$150 - $480',
  analystConsensus: { rating: 'Buy', targetLow: 150, targetMedian: 206.61, targetHigh: 480, numAnalysts: 34 },  // stockanalysis.com / S&P Global, Nov 19 2026
  shares0: 256.9,  // diluted, Q1 FY27; basic 252.1M
  rev25: 6570,  // FY26 (Jun 2026); revGrowth[0] = FY27, guided ~+13.75%
  fcfMargin25: 0.24,  // TTM Sep 2026: FCF $1.67B on $6.91B revenue
  taxRate: 0.21,  // est., US statutory
  cash: 1121,  // Sep 30 2026; no marketable securities reported
  debt: 990,  // long-term debt, Sep 30 2026
  beta: 1.21,  // 5Y, stockanalysis
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 5.48,  // FY27E consensus, non-GAAP (Nov 19 2026), below FY26 $5.85. FY+1 consensus: not found (paywalled)
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // cloud is accelerating, but seat-based software is also exposed to AI agents

  // Q1 FY27 (reported Nov 5, 2026): revenue $1,772M (+24%), cloud $1,303M (+31%),
  // RPO $4.75B (+44%), non-GAAP EPS $1.65 vs $1.04, GAAP $0.35. FCF $463M, buybacks $588M.
  // GUIDE: Q2 revenue $1,825-1,835M; FY27 revenue ~+13.75%, non-GAAP op margin ~25.5%,
  // GAAP ~5%. That implies a sharp slowdown from Q1.

  epsCagr: [4, 13, 18],  // base: low-teens revenue, flat-to-slightly wider margin, falling share count
  exitPE: [13, 20, 26],  // 20x suits ~10% year-5 growth once heavy SBC is considered
  prob: [25, 50, 25],
  revGrowth: [
    [0.13, 0.08, 0.07, 0.06, 0.05],
    [0.14, 0.13, 0.12, 0.1, 0.09],
    [0.16, 0.17, 0.15, 0.14, 0.12],
  ],
  fcfMargin: [
    [0.22, 0.21, 0.21, 0.2, 0.2],
    [0.24, 0.25, 0.26, 0.27, 0.27],
    [0.25, 0.27, 0.29, 0.3, 0.31],
  ],
  exitMultiple: [9, 14, 18],
  ebitdaProxy: [0.22, 0.29, 0.33],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'AI agents reduce the number of paid seats and cloud migration credits run out, so growth falls to single digits. EPS grows slowly and the multiple settles where mature software trades. 5-yr target: {target} ({cagr} annualized).',
    'Growth slows from the current pace as guided, then holds in the low teens on cloud migration and bundled tiers. Buybacks more than absorb stock grants and EPS compounds in the low teens. 5-yr target: {target} ({cagr} annualized).',
    'Cloud keeps growing fast after migrations end, because AI features lift price per user and enterprises consolidate on the platform. EPS compounds in the high teens and earns a premium multiple. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 1430,
    gaapNi: 89,
    buyback: 1850,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Sep 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC est. by annualizing Q1; buyback est., TTM not found. SBC is many times GAAP net income, so non-GAAP EPS hides nearly all of the staff cost. Tragic.',
  },
  debtSafety: {
    netDebt: -131,
    ebitda: 681,
    fy: 'TTM Sep 2026',
    note: 'Net cash of about $0.13B. Step 1 GREEN.',
  },
});
