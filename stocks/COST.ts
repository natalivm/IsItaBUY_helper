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
  shares0: 443.8,         // outstanding Nov 22 2026 (release)
  rev25: 303150,          // FY2026A (ended Aug 30 2026) $303.15B; revGrowth[0] = FY27 (consensus $330.3B, +9%)
  fcfMargin25: 0.031,     // FY26A: FCF $9.38B
  taxRate: 0.25,          // est., not fetched
  cash: 9880,             // pro forma: $23.20B cash and short-term investments (Nov 22 2026) less the $13.31B special dividend paid in December
  debt: 8500,             // stockanalysis.com, Dec 20 2026, incl. leases ($6.16B of borrowings in the release)
  beta: 0.82,
  costDebt: 0.04,         // est., not fetched
  modelType: 'EPS_PE',    // FCF margin is structurally ~3%, so a DCF would mislead
  baseEps: 22.76,         // FY27E consensus (range $22.20-23.15, 33 analysts), +10% on FY26A $20.61. FY28E consensus not found (paywalled)
  rsRating: 90,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q1 FY27 (12 weeks to Nov 22, reported Dec 10, 2026)
  // Revenue $75.77B (+12.6%): net sales $74.36B, membership fees $1.41B (+6.2%).
  // Net income $2.51B, EPS $5.66 vs $4.50 (+26%), but $0.73 of that is one-off:
  // $0.34 special-dividend tax benefit, $0.26 tariff refunds, $0.13 stock-comp tax.
  // Comps +11.0%, or +7.7% without gas and currency (US 8.3%, Canada 4.8%, other
  // international 7.3%); digital sales +19.6%. FCF $3.25B in the quarter.
  // CALL: renewal 92.4% US/Canada (+10 bps QoQ), 90.0% worldwide (+20 bps); paid
  // members 84.6M (+4%), executive +9.6%; traffic +4.5%, ticket ex gas/FX +3.0%.
  // Gross margin 11.23% (-9 bps; core on its own sales +1 bp). FY27: 33 openings
  // (5 relocations), capex ~$7.5B, 1,000 warehouses targeted by end of FY28.
  // Bear point: a $30/share special dividend ($13.3B) was paid in December, so lost
  // interest income takes $0.71-0.78 off EPS over Q2-Q4, and tariff refunds turn
  // into a small drag in Q2. That roughly cancels the Q1 one-offs, so baseEps
  // stays at consensus. Management also flagged freight and memory-chip costs.
  // Sources: 8-K Ex. 99 (SEC), call transcript (TradingKey), stockanalysis.com.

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
    'Underlying comparable sales grew 7.7% last quarter with traffic up 4.5% and US renewals above 92%, though one-off tax and tariff gains flattered profit. New warehouses, steady traffic and membership income keep EPS compounding at a high single-digit rate. The premium multiple fades only part of the way, which still absorbs much of the earnings growth. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before dividends.',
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
    netDebt: -1380,         // $8.5B debt incl. leases less $9.9B cash after the special dividend
    ebitda: 14420,          // TTM
    interestCoverage: 81.67,
    altmanZ: 7.4,           // before the special dividend
    fy: 'TTM Q1 FY27',
    note: 'The $13.3B special dividend paid in December used more than half of the cash pile. About $1.4B of net cash remains. Step 1 GREEN.',
  },
});
