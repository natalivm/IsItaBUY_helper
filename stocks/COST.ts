import { defineStock } from './defineStock';

export const COST = defineStock({
  ticker: 'COST',
  name: 'Costco Wholesale',
  sector: 'Consumer Staples · Warehouse Clubs',
  themeColor: '#e31837',
  updatedOn: '12/24',
  lastReportTag: 'Q1 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 1051.81,
  fairPriceRange: '$770 - $1,315',  // stockanalysis.com, page dated Dec 12 2026: median $1,133, average $1,109
  analystConsensus: { rating: 'Buy', targetLow: 770, targetMedian: 1133, targetHigh: 1315, numAnalysts: 41 },  // stockanalysis.com (Dec 12 2026)
  shares0: 443.77,        // stockanalysis.com, page dated Dec 20 2026
  rev25: 303150,          // FY2026A (ended Aug 30 2026) $303.15B; revGrowth[0] = FY27 (consensus $330.3B, +9%)
  fcfMargin25: 0.031,     // FY26A: FCF $9.38B
  taxRate: 0.25,          // est., not fetched
  cash: 23200,            // stockanalysis.com, page dated Dec 20 2026
  debt: 8500,             // same page, total debt
  beta: 0.82,
  costDebt: 0.04,         // est., not fetched
  modelType: 'EPS_PE',    // FCF margin is structurally ~3%, so a DCF would mislead
  baseEps: 22.76,         // FY27E consensus (range $22.20-23.15, 33 analysts), +10% on FY26A $20.61. FY28E consensus not found (paywalled)
  rsRating: 90,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q1 FY27 (reported Dec 10, 2026)
  // The quarter's own revenue, EPS, comps and renewal rates were NOT FOUND: the
  // press release could not be fetched. Trailing twelve months, from
  // stockanalysis.com (page dated Dec 20): revenue $311.61B, net income $9.74B,
  // EBITDA $14.42B, OCF $16.56B, capex $7.09B, FCF $9.47B, operating margin
  // 3.75%, trailing P/E 47.5. FY26A: revenue $303.15B (+10%), net income $9.23B
  // (+14%), buybacks $1.21B.

  epsCagr: [6, 9, 12],    // Base: ~9%/yr from FY27E, a little under the FY26-27 pace
  exitPE: [25, 36, 42],   // est. judgement: today is ~46x FY27E; base keeps a large premium but lets part of it fade
  prob: [25, 50, 25],

  revGrowth: [
    [0.07, 0.05, 0.05, 0.04, 0.04],
    [0.09, 0.08, 0.07, 0.07, 0.06],   // FY27 = consensus, then a slow fade
    [0.10, 0.09, 0.09, 0.08, 0.08],
  ],
  fcfMargin: [
    [0.029, 0.029, 0.029, 0.029, 0.029],
    [0.031, 0.031, 0.032, 0.032, 0.033],
    [0.032, 0.033, 0.034, 0.035, 0.036],
  ],
  exitMultiple: [16, 23, 27],

  desc: [
    'Traffic growth slows, membership fee income stops outrunning sales, and investors no longer pay a growth-stock multiple for a low-margin retailer. EPS still rises, but the multiple falls much faster. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'New warehouses, steady traffic and membership income keep EPS compounding at a high single-digit rate. The premium multiple fades only part of the way, which still absorbs much of the earnings growth. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before dividends.',
    'Digital sales, international openings and fee increases lift margins gradually on top of strong volume. EPS compounds at a low double-digit rate and the market keeps paying close to the current premium. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.001, 0.002, 0.003],
  ebitdaProxy: [0.043, 0.048, 0.052],
  bullMaOptVal: false,

  burry: {
    sbc: 924,               // FY26A
    gaapNi: 9226,           // FY26A
    buyback: 1209,          // FY26A
    epsBasis: 'GAAP',       // est.: the source labels estimates non-GAAP, but FY26 EPS matches net income per share
    fy: 'FY26',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC is about 10% of net income. A 1.5x three-year amplifier less a small buyback offset gives roughly 10% after rounding. Pristine.',
  },

  debtSafety: {
    netDebt: -14700,        // $8.5B debt less $23.2B cash
    ebitda: 14420,          // TTM
    interestCoverage: 81.67,
    altmanZ: 7.4,
    fy: 'TTM Q1 FY27',
    note: 'Net cash of about $14.7B. Step 1 GREEN.',
  },
});
