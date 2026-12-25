import { defineStock } from './defineStock';

export const MNDY = defineStock({
  ticker: 'MNDY',
  name: 'monday.com',
  sector: 'Software · Work Management',
  themeColor: '#ff3d57',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 67.58,
  fairPriceRange: '$102.43 avg',  // 23 analysts, MarketBeat, Dec 14 2026
  analystConsensus: { rating: 'Hold', targetAvg: 102.43, numAnalysts: 23, asOf: 'Dec 14, 2026' },  // MarketBeat, after the latest report. Earlier: Buy, $87-165, median $105 (Oct 23)
  shares0: 43.75,  // diluted, Q3 2026, down from 53.3M a year earlier; basic 42.6M
  rev25: 1230,  // FY2025; revGrowth[0] = FY26, guided $1,473-1,475M
  fcfMargin25: 0.25,  // est.; full-year 2025 FCF not found, nine months 28.7%
  taxRate: 0.2,  // est.
  cash: 1099,  // cash $870M + marketable securities $230M, Sep 30 2026
  debt: 0,  // none on the balance sheet
  beta: 1.14,  // 5Y, stockanalysis
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 5.5,  // FY26E consensus, non-GAAP (Oct 23 2026). Nine months already $4.70, but Q3 net income exceeded op income, so the normalized figure is kept. FY+1 consensus: not found (paywalled)
  rsRating: 54,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'DISRUPTION_RISK',  // AI ARR is only $36M, while AI tools threaten seat growth at small customers

  // Q3 2026 (reported Nov 9, 2026): revenue $377.5M (+19%), NRR 108%, non-GAAP EPS $2.14
  // vs $1.16, GAAP $0.80. Nine-month buybacks $735M cut the share count by about a fifth.
  // GUIDE: Q4 revenue $380-382M (~+14%), op income $68-70M; FY26 op income $268-270M
  // (18%), adjusted FCF $282-288M (19-20%, down from last year).

  epsCagr: [0, 9, 15],  // base: revenue slows from 14% to high single digits, margin flat, some buybacks
  exitPE: [9, 15, 20],  // 15x for a high-single-digit grower whose SBC is about half of adjusted profit
  prob: [25, 50, 25],
  revGrowth: [
    [0.2, 0.08, 0.05, 0.03, 0.02],
    [0.2, 0.13, 0.11, 0.09, 0.08],
    [0.2, 0.17, 0.16, 0.14, 0.13],
  ],
  fcfMargin: [
    [0.17, 0.14, 0.13, 0.13, 0.13],
    [0.19, 0.19, 0.19, 0.2, 0.2],
    [0.2, 0.22, 0.24, 0.25, 0.26],
  ],
  exitMultiple: [6, 10, 15],
  ebitdaProxy: [0.13, 0.2, 0.27],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Small customers build their own workflows with AI tools and stop adding seats. Retention falls, spending to move upmarket eats the margin, and EPS goes nowhere. 5-yr target: {target} ({cagr} annualized).',
    'Growth fades from the mid teens to high single digits as larger accounts partly replace weak small-business demand. Margins hold and buybacks help, for EPS growth near 9%. 5-yr target: {target} ({cagr} annualized).',
    'AI products become a real add-on and enterprise accounts expand, keeping growth in the mid teens. The smaller share count magnifies the profit recovery. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 134,
    gaapNi: 110,
    buyback: 735,
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized (est.), net income est., buyback is nine months. SBC exceeds GAAP net income, so adjusted EPS overstates profit heavily even after large buybacks. Tragic.',
  },
  debtSafety: {
    netDebt: -1099,
    ebitda: 51,
    fy: 'TTM Jun 2026',
    note: 'Net cash of about $1.1B and no debt. Step 1 GREEN.',
  },
});
