import { defineStock } from './defineStock';

export const WULF = defineStock({
  ticker: 'WULF',
  name: 'TeraWulf',
  sector: 'AI Data Centers · Bitcoin Mining',
  themeColor: '#3ba776',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 10.68,
  fairPriceRange: '$15 - $65, median $30',  // 25 analysts, stockanalysis.com, Nov 2026
  shares0: 574,  // Q3 diluted average; 501.4M outstanding. Includes warrants
  rev25: 168.46,  // FY2025A; revGrowth[0] = FY26
  fcfMargin25: -7.02,  // FY2025: FCF -$1,183M
  taxRate: 0.21,
  cash: 2355,  // Sep 30 2026: cash $1,602M + restricted $753M
  debt: 5232,  // Sep 30 2026: $3,113M term debt + $2,119M converts; $1.1B warrant liability excluded, counted in shares
  beta: 2.5,  // est.; measured 4.28 reflects the bitcoin-miner years
  costDebt: 0.07,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 25,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',  // HPC leasing was 83% of Q3 revenue; RS < 30 switches the rating boost off anyway
  analystConsensus: { rating: 'Strong Buy', targetLow: 15, targetMedian: 30, targetHigh: 65, numAnalysts: 25 },  // stockanalysis.com, Nov 2026

  // Q3 2026 (reported Nov 6, 2026): revenue $76.2M (+51%), of which HPC leases $63.0M; adj.
  // EBITDA -$12.8M. Net income $709.9M was mostly a $728.4M warrant gain; nine-month net
  // loss $657.6M. Justified: 20-year Anthropic lease, ~401 MW, ~$19B contracted, delivery
  // late 2027 to Q2 2028. Lake Mariner: 102 MW operating, 336 MW under construction. Build
  // cost $8-10M per critical IT MW; target 250-500 MW of new contracts a year. No revenue
  // guidance. Consensus revenue FY26 $245M, FY27 $889M; EPS -$0.56 and -$0.24. My base is
  // ~$879M for FY27. FCF paths are my estimates; year 1 holds only the Q4 2026 burn.

  prob: [30, 45, 25],
  revGrowth: [
    [0.42, 2.2, 0.9, 0.12, 0.03],
    [0.45, 2.6, 0.85, 0.28, 0.2],
    [0.47, 2.8, 1, 0.38, 0.28],
  ],
  fcfMargin: [
    [-3.6, -3, 0.15, 0.42, 0.45],
    [-3.6, -3.6, -0.5, 0.1, 0.42],
    [-3.6, -3.6, -0.6, 0, 0.38],
  ],
  exitMultiple: [11.5, 14, 16],
  ebitdaProxy: [0.76, 0.78, 0.8],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'The signed sites are finished late and over budget, and no new tenants follow. Debt service absorbs most of the rent. 5-yr target: {target} ({cagr} annualized).',
    'Lake Mariner and the Anthropic site come online near plan, with modest new leasing after that. Rent grows quickly while leverage and warrants hold back per-share value. 5-yr target: {target} ({cagr} annualized).',
    'New contracts are signed at the pace management targets, tenants stay healthy and the debt is refinanced cheaply. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 287,
    gaapNi: -784,
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $215.4M over nine months, more than TTM revenue. GAAP loss: 100% placeholder.',
  },
  debtSafety: {
    netDebt: 2877,
    ebitda: -328,
    // capexToOcf omitted: operating cash flow is negative, so the ratio is undefined
    interestCoverage: -1.68,
    altmanZ: 0.22,
    fy: 'TTM Q3 2026',
    note: 'Negative EBITDA and negative operating cash flow. Debt relies on leases still being built. RED.',
  },
});
