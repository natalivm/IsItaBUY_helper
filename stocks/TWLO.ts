import { defineStock } from './defineStock';

export const TWLO = defineStock({
  ticker: 'TWLO',
  name: 'Twilio',
  sector: 'Software · Communications Platform',
  themeColor: '#f22f46',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 176.22,
  fairPriceRange: '$165 - $325',
  analystConsensus: { rating: 'Buy', targetLow: 165, targetMedian: 270, targetHigh: 325, numAnalysts: 31 },  // stockanalysis.com / S&P Global, Nov 6 2026
  shares0: 161.7,  // diluted, Q3 2026; basic 154.4M
  rev25: 5070,  // FY2025; revGrowth[0] = FY26, guided +20% reported, +15% organic
  fcfMargin25: 0.186,  // est. from nine-month 2025 FCF of $689M plus a similar Q4
  taxRate: 0.21,  // est., US statutory
  cash: 2891,  // cash $1,062M + marketable securities $1,830M, Sep 30 2026
  debt: 994,  // long-term debt, net
  beta: 1.36,  // 5Y, stockanalysis
  costDebt: 0.05,  // est.
  modelType: 'EPS_PE',
  baseEps: 6.17,  // FY26E consensus, non-GAAP, after the Q3 report (FY25 $4.89). FY+1 consensus: not found (paywalled)
  rsRating: 79,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',  // voice AI demand is a talking point; no AI revenue figure in the release

  // Q3 2026 (reported Oct 29, 2026): revenue $1,560M (+20%, +16% organic), non-GAAP EPS
  // $1.65 vs $1.25, GAAP $1.00. Shares fell ~14% on the messaging slowdown.
  // GUIDE: Q4 revenue $1,595-1,605M (+11-12% organic), EPS $1.48-1.53; FY26 non-GAAP op
  // income and FCF each $1,190-1,200M. Reported growth is inflated by carrier fee pass-through.

  epsCagr: [4, 12, 17],  // base: ~10% organic revenue, some operating leverage and buybacks
  exitPE: [13, 20, 25],  // 20x for a usage-based business growing near 10%
  prob: [25, 50, 25],
  revGrowth: [
    [0.2, 0.07, 0.06, 0.05, 0.04],
    [0.2, 0.11, 0.1, 0.09, 0.08],
    [0.2, 0.15, 0.14, 0.12, 0.11],
  ],
  fcfMargin: [
    [0.19, 0.17, 0.16, 0.16, 0.16],
    [0.197, 0.2, 0.21, 0.22, 0.22],
    [0.2, 0.22, 0.24, 0.25, 0.26],
  ],
  exitMultiple: [9, 14, 18],
  ebitdaProxy: [0.18, 0.24, 0.28],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0.01, 0.015],
  bullMaOptVal: false,

  desc: [
    'Messaging becomes a low-margin commodity, carrier fees rise and big customers use cheaper routes. EPS barely outgrows inflation and the multiple contracts. 5-yr target: {target} ({cagr} annualized).',
    'Organic growth settles near ten percent as voice and software add-ons offset slower messaging. Cost control and buybacks lift EPS around 12% a year, but the multiple drifts down. 5-yr target: {target} ({cagr} annualized).',
    'AI voice agents run on Twilio\'s network at scale and customers add identity and data products. Organic growth stays in the mid teens with wider margins. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 576,
    gaapNi: 530,
    buyback: 598,
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC and buyback annualized (est.). Net income est. excludes a $937M one-off tax benefit. SBC is about equal to underlying GAAP profit and buybacks only offset it. Tragic.',
  },
  debtSafety: {
    netDebt: -1897,
    ebitda: 500,
    fy: 'TTM Jun 2026',
    note: 'Net cash of about $1.9B. Step 1 GREEN.',
  },
});
