import { defineStock } from './defineStock';

export const BB = defineStock({
  ticker: 'BB',
  name: 'BlackBerry Limited',
  sector: 'Software · Embedded & Secure Communications',
  themeColor: '#5b6770',
  updatedOn: '12/24',
  lastReportTag: 'Q3 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 13.06,
  fairPriceRange: '$11.81 avg',  // 8 analysts, MarketBeat, Dec 22 2026
  analystConsensus: { rating: 'Buy', targetAvg: 11.81, numAnalysts: 8, asOf: 'Dec 22, 2026' },  // MarketBeat, 4 Buy / 4 Hold, after the latest report. Before it: average $9.80
  shares0: 596.8,         // Q3 FY27 diluted average; 584.0M outstanding Nov 30 2026
  rev25: 549,             // FY26 (Feb 2026), derived: TTM $614.0M - H1 FY27 $316.2M + H1 FY26 $251.3M. revGrowth[0] = FY27
  fcfMargin25: 0.08,      // est., not found
  taxRate: 0.21,          // est.
  cash: 461.8,            // Nov 30 2026: cash + short- and long-term investments
  debt: 197.4,            // Nov 30 2026: long-term notes
  beta: 1.3,
  costDebt: 0.03,         // est.
  modelType: 'EPS_PE',
  baseEps: 0.255,         // FY27 adjusted basic EPS guide $0.25-0.26. FY28 consensus not found
  rsRating: 96,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 FY27 (reported Dec 17, 2026), first data review
  // Revenue $163.7M (+15%): QNX $92.7M (+35%, 43% segment margin), Secure
  // Communications $60.7M (-9%, retention 87%), Licensing $10.3M. Adj. EBITDA
  // $52.6M (+81%), adjusted EPS $0.09, GAAP $0.03. 9M FCF $82.0M, buybacks
  // $45.0M. GUIDE: Q4 revenue $155-163M, EPS $0.05-0.06; FY27 revenue
  // $635-643M (QNX $330-334M), adj. EBITDA $171-179M, EPS $0.25-0.26.

  epsCagr: [8, 18, 26],   // Base: QNX growing in the mid-to-high teens with leverage, Secure Comms roughly flat
  exitPE: [18, 26, 32],   // ~51x now; 26x for a business still growing earnings near mid-teens in year five

  revGrowth: [
    [0.16, 0.05, 0.05, 0.04, 0.04],
    [0.16, 0.11, 0.11, 0.10, 0.09],
    [0.16, 0.16, 0.15, 0.14, 0.13],
  ],
  fcfMargin: [
    [0.15, 0.15, 0.16, 0.16, 0.17],
    [0.16, 0.18, 0.20, 0.22, 0.24],
    [0.17, 0.21, 0.24, 0.27, 0.29],
  ],
  exitMultiple: [12, 18, 23],
  ebitdaProxy: [0.26, 0.33, 0.38],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.003, 0.008, 0.01],
  prob: [25, 50, 25],

  desc: [
    'Car production softens and automakers push harder on royalty terms, while Secure Communications keeps losing customers. Earnings grow slowly and the premium multiple disappears. 5-yr target: {target}, or {cagr} annualized.',
    'QNX turns its design-win backlog into royalties and moves into robotics and medical devices. Secure Communications holds steady, and earnings rise well ahead of sales, but the multiple roughly halves. 5-yr target: {target} ({return} from {spot}), or {cagr} annualized.',
    'QNX becomes the default safety layer for software-defined vehicles and physical AI, with more revenue per device. Royalties carry very high margins, so earnings compound quickly. 5-yr target: {target}, or {cagr} annualized.',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 28.5,
    gaapNi: 80.4,           // TTM Aug 2026; sbc is 9M $21.4M annualized (est.); buyback is 9M
    buyback: 45,
    epsBasis: 'NON_GAAP',
    fy: 'TTM / 9M FY27',
    overstatementPct: 75,
    overstatementSource: 'estimated',
    note: 'SBC is about a third of GAAP net income. The shares have risen strongly over three years, which raises the estimate; buybacks above SBC lower it.',
  },

  debtSafety: {
    netDebt: -264.4,
    ebitda: 114.1,          // TTM Aug 2026 GAAP EBITDA (stockanalysis)
    fy: 'TTM Q2 FY27',
    note: 'Net cash of about $0.26B on Nov 30 2026, GREEN. The business now generates cash while buying back stock.',
  },
});
