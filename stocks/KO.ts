import { defineStock } from './defineStock';

export const KO = defineStock({
  ticker: 'KO',
  name: 'Coca-Cola',
  sector: 'Consumer Staples · Beverages',
  themeColor: '#f40009',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 94.07,
  fairPriceRange: '$80 - $106',  // stockanalysis.com (Nov 3 2026): median $100
  analystConsensus: { rating: 'Buy', targetLow: 80, targetMedian: 100, targetHigh: 106, numAnalysts: 25 },  // stockanalysis.com (Nov 3 2026)
  shares0: 4300,  // stockanalysis.com rounds to 4.30B
  rev25: 47940,  // FY2025A $47.94B; revGrowth[0] = FY26 (consensus $50.48B). FY27 falls on bottler refranchising
  fcfMargin25: 0.11,  // FY25A FCF $5.30B, depressed by a large payment; TTM is ~28%
  taxRate: 0.197,  // FY26 guided underlying rate
  cash: 16600,
  debt: 42480,  // stockanalysis.com (Dec 6 2026)
  beta: 0.26,
  costDebt: 0.035,  // est., not fetched
  modelType: 'EPS_PE',
  baseEps: 3.34,  // FY26E comparable EPS consensus ($3.28-3.36), +11% on FY25A $3.00. FY27E $3.53 (+6%)
  rsRating: 90,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 27, 2026): revenue $13.4B (+7%, organic +7%), unit
  // case volume +5%, comparable operating margin 32.9%, comparable EPS $0.91
  // (+11%), GAAP $0.93. FY26 GUIDE RAISED: organic at least +5%, comparable EPS
  // at least +11%, FCF at least $13.0B. 2027: refranchising (Africa bottler sale
  // pending) is ~8% off revenue and ~2% off EPS, plus a slight currency headwind.
  // IRS tax litigation continues; the guided tax rate excludes a loss.

  epsCagr: [4, 6.5, 8.5],  // Base: +6% in FY27 as consensus, then the company's usual mid-to-high single digits
  exitPE: [20, 24, 27],  // est. judgement: ~28x FY26E today is rich for this growth rate
  prob: [25, 50, 25],
  revGrowth: [
    [0.05, -0.04, 0.03, 0.03, 0.03],
    [0.053, -0.03, 0.05, 0.05, 0.05],
    [0.055, -0.02, 0.06, 0.06, 0.06],
  ],
  fcfMargin: [
    [0.24, 0.24, 0.24, 0.24, 0.24],
    [0.26, 0.27, 0.28, 0.28, 0.28],
    [0.27, 0.28, 0.29, 0.3, 0.3],
  ],
  exitMultiple: [15, 19, 22],
  ebitdaProxy: [0.33, 0.36, 0.38],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.001, 0.003, 0.005],
  bullMaOptVal: false,
  desc: [
    'Volume growth fades, weaker currencies eat into pricing, and the market stops paying a safety premium for a slow grower. An adverse IRS ruling would add to the pressure. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Organic growth stays in the mid single digits, refranchising trims revenue but lifts margins, and EPS compounds a little faster than sales. The multiple eases toward a normal level for a staple, absorbing most of the earnings growth. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Volume holds its recent strength, zero sugar and dairy keep gaining share, and an asset-light system widens margins further. The premium multiple survives almost intact. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  burry: {
    sbc: 266,
    gaapNi: 14316,
    buyback: 937,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Jul 3 2026',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is about 2% of net income and is more than covered by buybacks. Pristine.',
  },
  debtSafety: {
    netDebt: 25880,
    ebitda: 17440,  // TTM
    interestCoverage: 10.74,
    altmanZ: 5.12,
    fy: 'TTM Q3 2026',
    note: 'Net debt is about 1.5x EBITDA. GREEN, with the unresolved IRS tax case as the item outside the ratio.',
  },
});
