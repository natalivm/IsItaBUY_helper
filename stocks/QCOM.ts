import { defineStock } from './defineStock';

export const QCOM = defineStock({
  ticker: 'QCOM',
  name: 'Qualcomm',
  sector: 'Semiconductors · Mobile, Auto & IoT',
  themeColor: '#3253dc',
  updatedOn: '12/24',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 164.86,
  fairPriceRange: '$196.39 avg',  // 33 analysts, MarketBeat, Dec 23 2026
  analystConsensus: { rating: 'Hold', targetAvg: 196.39, numAnalysts: 33, asOf: 'Dec 23, 2026' },  // MarketBeat, 2 Strong Buy / 11 Buy / 18 Hold / 2 Sell, after the latest report.
  shares0: 1070,  // 1.07B, Dec 2026
  rev25: 43120,  // FY26A (Sep 27 2026); revGrowth[0] = FY27
  fcfMargin25: 0.2,  // FY26 FCF $8.65B
  taxRate: 0.13,
  cash: 7681,  // cash + marketable securities, Sep 27 2026
  debt: 15112,
  beta: 1.73,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 9.62,  // non-GAAP EPS implied by a 17.55x forward P/E at $168.85 (stockanalysis, Dec 18), ~FY27. Compare FY26A $10.54 and a Q1 guide of $2.15-2.35. FY27E/FY28E consensus not fetched
  rsRating: 77,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // data center is a $5B FY27 target, not yet a visible reported line

  // Q4 FY26 (reported Nov 4, 2026), first data review
  // Revenue $10.3B (-8%), non-GAAP EPS $2.17 (-28%), GAAP $1.17. Handsets
  // $5.1B (-26%), automotive $2.0B (+89%), IoT $1.9B (+4%), licensing $1.3B.
  // FY26: revenue $43.1B (-3%), non-GAAP EPS $10.54; GAAP $12.70 includes a
  // $5.32 tax benefit. Q1 FY27 GUIDE: revenue $10.4-11.2B, non-GAAP EPS
  // $2.15-2.35. FY27: non-handset revenue up over 60%, data center ~$5B.

  epsCagr: [-1, 8, 14],  // Base: auto and data center outgrow the handset decline
  exitPE: [11, 15, 19],  // ~17x today; handset exposure has long kept this multiple below peers
  prob: [25, 50, 25],
  revGrowth: [
    [-0.02, -0.03, 0.01, 0.02, 0.02],
    [0.05, 0.08, 0.07, 0.06, 0.05],
    [0.1, 0.14, 0.12, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.18, 0.17, 0.17, 0.17, 0.17],
    [0.2, 0.21, 0.22, 0.23, 0.23],
    [0.21, 0.24, 0.25, 0.26, 0.27],
  ],
  exitMultiple: [8, 11, 14],
  desc: [
    'Handset losses continue as large customers use in-house chips, and data center wins stay small. EPS slips ~1% a year and the multiple falls to 11x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Automotive, IoT and data center growth more than replaces lost handset revenue. EPS compounds at ~8% with help from buybacks, at a 15x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Data center becomes a real franchise and phones stabilize at the premium end. EPS compounds at ~14% and the multiple rises to 19x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.24, 0.31, 0.35],
  bullMaOptVal: false,

  burry: {
    sbc: 3452,
    gaapNi: 13628,          // includes a $5.7B one-time tax benefit
    buyback: 7817,
    fy: 'FY26',
    epsBasis: 'NON_GAAP',
    overstatementPct: 50,
    overstatementSource: 'estimated',
    note: 'Without the tax benefit GAAP net income is ~$7.9B, so SBC is ~44% of it. A ~1.5x amplifier less a ~13-point buyback offset gives ~50%. Critical.',
  },

  debtSafety: {
    netDebt: 7431,
    ebitda: 10620,
    fy: 'FY26',
    note: 'Net debt ~$7.4B, about 0.7x EBITDA. Step 2 GREEN.',
  },
});
