import { defineStock } from './defineStock';

export const RDWR = defineStock({
  ticker: 'RDWR',
  name: 'Radware',
  sector: 'Cybersecurity · Application & DDoS Protection',
  themeColor: '#0891b2',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 48.29,
  fairPriceRange: '$40.00 avg',  // 2 analysts, MarketBeat, Dec 16 2026
  analystConsensus: { rating: 'Hold', targetAvg: 40, numAnalysts: 2, asOf: 'Dec 16, 2026' },  // MarketBeat, 2 Hold, after the latest report. Before it: $27-34, median $30.5
  shares0: 43.5,  // Q3 diluted average 43.5M (42.1M basic); Israeli company, ordinary shares listed directly, reports in USD
  rev25: 301.85,  // FY2025 revenue $301.9M; revGrowth[0] = FY26 (consensus $332.3M, +10.1%); FY27E $358.6M (+7.9%)
  fcfMargin25: 0.15,  // est.; nine-month 2026 FCF $40.7M on $246.5M (16.5%)
  taxRate: 0.15,
  cash: 421.5,  // Sep 30 2026: cash, deposits and marketable securities, short and long term
  debt: 0,  // no borrowings; $16M shown by data sites is taken as leases
  beta: 0.87,
  costDebt: 0.05,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 28, 2026)
  // Revenue $84.4M (+12%): Americas $39.6M (+12%), EMEA $25.6M (+12%), APAC
  // $19.2M (+12%). Cloud ARR $107M (+21%). Continuing ops non-GAAP EPS $0.32 vs
  // $0.33, GAAP $0.11 vs $0.19. Operating cash flow $15.5M; nine months $48.5M
  // less capex $7.8M. SBC rose to $8.9M from $5.3M. Buybacks $61.8M in nine
  // months. Q4 guidance is not in the release (given on the call; not found).
  // Non-GAAP EPS consensus: FY26E $1.22, FY27E $1.36. DCF because a fifth of the
  // market value is cash and FCF margin is in the mid teens.

  prob: [25, 50, 25],
  revGrowth: [
    [0.095, 0.04, 0.03, 0.03, 0.03],
    [0.101, 0.08, 0.075, 0.07, 0.07],
    [0.105, 0.11, 0.12, 0.12, 0.12],
  ],
  fcfMargin: [
    [0.15, 0.13, 0.12, 0.12, 0.12],
    [0.16, 0.165, 0.17, 0.175, 0.18],
    [0.17, 0.19, 0.21, 0.225, 0.24],
  ],
  exitMultiple: [11, 16, 21],

  desc: [
    'Appliance refresh demand fades, larger cloud security rivals bundle DDoS and application protection, and growth slips to low single digits. The multiple falls to 11x EBITDA and the cash pile carries much of the value. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Cloud security grows into a bigger share of sales, revenue compounds at about 8% and margins improve gradually. The exit multiple is 16x EBITDA, with large net cash on top. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'AI-driven attacks lift demand for automated protection, cloud ARR keeps growing at 20% or more and total growth stays in double digits. Margins reach the mid 20s and the market pays 21x EBITDA. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.01, 0.015, 0.02],
  ebitdaProxy: [0.13, 0.19, 0.26],  // 9M 2026 non-GAAP operating margin 13.7% plus ~3% D&A
  bullMaOptVal: false,

  burry: {
    sbc: 30.5,  // est. $21.7M in nine months plus a Q4 near $8.8M
    gaapNi: 10.7,  // FY26E GAAP estimate (stockanalysis); nine months $7.9M incl. discontinued ops
    buyback: 61.8,  // nine months of 2026
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is close to three times GAAP net income, so the estimate caps at 100% even though buybacks exceed SBC. Tragic.',
  },

  debtSafety: {
    netDebt: -421.5,
    ebitda: 20.8,  // TTM GAAP EBITDA (page stored Oct 2026)
    fy: 'FY26E',
    note: 'Net cash of about $422M and no borrowings (Step 1 GREEN).',
  },
});
