import { defineStock } from './defineStock';

export const GOOGL = defineStock({
  ticker: 'GOOGL',
  name: 'Alphabet',
  sector: 'Internet · Search, Cloud & AI',
  themeColor: '#4285f4',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 292.91,
  fairPriceRange: '$300 - $500 ($391 avg)',  // stockanalysis.com, Dec 16 2026
  shares0: 12290,  // 12.29B, Dec 2026
  rev25: 402840,  // FY2025A; revGrowth[0] = FY26 (consensus $499.6B, +24%)
  fcfMargin25: 0.042,  // TTM FCF $19.7B on $471.1B: capex has absorbed it. FY25 margin not fetched
  taxRate: 0.18,
  cash: 265100,  // cash + marketable securities, Sep 30 2026
  debt: 150330,  // stockanalysis, likely incl. leases; LT debt $125.1B in the release
  beta: 1.2,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 10.9,  // est. FY26 CORE EPS: ~$163B operating income taxed at ~18%. Consensus $12.87 (11.26-19.35) mixes in equity gains. Next-12-month EPS implied by the 21x forward P/E ~$13.8, may also include gains
  rsRating: 66,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',  // Cloud revenue +103% with a 36% operating margin

  // Q3 2026 (reported Oct 28, 2026), first data review
  // Revenue $127.6B (+25%), operating income $40.6B (32%), Cloud $30.7B (+103%)
  // with $11.1B operating income. EPS $2.12 after an $8.7B loss on equity
  // securities. Nine months: GAAP NI $201B, EPS $16.33, flattered by $127B of
  // other income, mostly securities gains, hence the core base above. Capex $51.4B in
  // the quarter, FCF -$9.1B, no buybacks in 2026 so far. 2027 capex reported
  // as likely above $300B (article headline). FY27 consensus not found.

  analystConsensus: { rating: 'Strong Buy', targetLow: 300, targetMedian: 387, targetHigh: 500, numAnalysts: 61 },  // stockanalysis.com (Dec 16 2026)

  epsCagr: [5, 13, 18],  // Base: Cloud profit growth, partly offset by a steep rise in depreciation
  exitPE: [16, 22, 26],  // ~27x core EPS today
  prob: [25, 50, 25],
  revGrowth: [
    [0.23, 0.12, 0.08, 0.06, 0.05],
    [0.24, 0.18, 0.14, 0.11, 0.09],
    [0.25, 0.22, 0.18, 0.15, 0.12],
  ],
  fcfMargin: [
    [0.03, -0.02, 0.05, 0.1, 0.13],
    [0.03, 0.02, 0.09, 0.15, 0.19],
    [0.04, 0.05, 0.13, 0.2, 0.24],
  ],
  exitMultiple: [10, 14, 17],
  desc: [
    'AI answers erode search economics while depreciation from the data center build outruns Cloud growth. Core EPS compounds at ~5% and the multiple falls to 16x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Search keeps growing and Cloud becomes a major profit engine, but depreciation absorbs part of the gain. Core EPS compounds at ~13% and the multiple settles at 22x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'AI demand fills the new capacity at good margins, in-house chips hold costs down and capex levels off. Core EPS compounds at ~18% at a 26x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.38, 0.42, 0.46],
  bullMaOptVal: false,

  burry: {
    sbc: 31100,             // est.: nine months ($23,338M) annualized
    gaapNi: 235310,         // TTM, inflated by securities gains
    buyback: 0,             // none in the first nine months of 2026
    fy: 'TTM Q3 2026',
    epsBasis: 'NON_GAAP',
    overstatementPct: 60,
    overstatementSource: 'estimated',
    note: 'Against net income stripped of securities gains (~$132B est.), SBC is ~24%. A ~2.5x multi-year return amplifier with no buyback offset this year gives ~60%. Against reported net income it would be ~35%.',
  },

  debtSafety: {
    netDebt: -114770,
    ebitda: 185520,
    fy: 'TTM Q3 2026',
    note: 'Net cash ~$115B including marketable securities. Step 1 GREEN, though debt is growing with the AI build.',
  },
});
