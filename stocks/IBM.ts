import { defineStock } from './defineStock';

export const IBM = defineStock({
  ticker: 'IBM',
  name: 'IBM',
  sector: 'Enterprise Software · Consulting & Infrastructure',
  themeColor: '#1f70c1',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 284.53,
  fairPriceRange: '$274.16 avg',  // 27 analysts, MarketBeat, Dec 24 2026
  analystConsensus: { rating: 'Hold', targetAvg: 274.16, numAnalysts: 27, asOf: 'Dec 24, 2026' },  // MarketBeat, after the latest report.
  shares0: 945.12,  // Dec 2026
  rev25: 69870,  // TTM to Sep 2026, FY25 not fetched; revGrowth[0] = next 12 months
  fcfMargin25: 0.21,  // TTM FCF $14.66B
  taxRate: 0.16,  // est.
  cash: 11100,  // incl. restricted cash and securities, Sep 30 2026
  debt: 63800,  // includes $12.7B of IBM Financing debt
  beta: 0.78,
  costDebt: 0.04,  // est.
  modelType: 'EPS_PE',
  baseEps: 13.08,  // operating (non-GAAP) EPS implied by a 21.05x forward P/E at $275.30 (stockanalysis, Dec 11), taken as next 12 months. FY26E is $12.42 (MarketBeat, Dec 24); FY27E not fetched. TTM GAAP EPS $11.72
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // no separate AI revenue in the figures reviewed

  // Q3 2026 (reported Oct 2026), first data review
  // Revenue $17.1B (+5%, +6% cc): Software $7.8B (+8%), Consulting $5.3B
  // (flat), Infrastructure $3.7B (+4%). Operating EPS $2.95, GAAP $2.31. FCF
  // $3.0B in the quarter, $7.8B in nine months. Acquisitions $11.4B this
  // year. 2026 GUIDE: revenue +4-5% cc, FCF up by more than $1B (raised).

  epsCagr: [3, 7, 10],  // Base: ~5% revenue growth plus software mix; little buyback help
  exitPE: [14, 19, 22],  // ~22x today; a mid-to-high single digit grower with a dividend
  prob: [25, 50, 25],
  revGrowth: [
    [0.03, 0.02, 0.02, 0.02, 0.02],
    [0.05, 0.05, 0.05, 0.05, 0.04],
    [0.06, 0.07, 0.07, 0.06, 0.06],
  ],
  fcfMargin: [
    [0.19, 0.18, 0.18, 0.18, 0.18],
    [0.21, 0.21, 0.22, 0.22, 0.23],
    [0.22, 0.23, 0.24, 0.25, 0.26],
  ],
  exitMultiple: [10, 14, 17],
  desc: [
    'Consulting shrinks as AI automates billable work, the mainframe cycle fades and acquisitions fail to lift organic growth. Operating EPS grows ~3% and the multiple falls to 14x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Software keeps growing at a high single digit pace while Consulting stays flat. Operating EPS compounds at ~7% and the multiple eases to 19x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Software growth accelerates on hybrid cloud, data and automation, and Consulting recovers. Operating EPS compounds at ~10% and the stock holds 22x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.24, 0.28, 0.31],
  bullMaOptVal: false,

  burry: {
    sbc: 2050,              // est.: nine months ($1.54B) annualized
    gaapNi: 11170,          // TTM
    buyback: 1090,          // est.: nine-month tax-withholding repurchases ($0.82B) annualized
    fy: 'TTM Q3 2026',
    epsBasis: 'NON_GAAP',
    overstatementPct: 30,
    overstatementSource: 'estimated',
    note: 'SBC is ~18% of GAAP net income. The ~1.5x multi-year return amplifier gives ~28%, rounded to 30%, and repurchases only cover tax withholding so there is no offset. Bottom edge of Critical.',
  },

  debtSafety: {
    netDebt: 52700,
    ebitda: 16630,
    capexToOcf: 0.075,
    interestCoverage: 6.66,
    altmanZ: 3.35,
    fy: 'TTM Q3 2026',
    note: 'Net debt ~3.2x EBITDA, including customer financing debt; about 2.4x without it. All three Step 3 tests pass, so YELLOW. Watch leverage after this year\'s acquisitions.',
  },
});
