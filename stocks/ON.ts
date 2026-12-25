import { defineStock } from './defineStock';

export const ON = defineStock({
  ticker: 'ON',
  name: 'onsemi',
  sector: 'Semiconductors · Power & Sensing',
  themeColor: '#ea580c',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 68.99,
  fairPriceRange: '$95.03 avg',  // MarketBeat consensus, Nov 18 2026 (headline figure), after the latest report
  shares0: 389.3,  // stockanalysis, Oct 27 2026; non-GAAP diluted ~392M
  rev25: 6000,  // FY2025; revGrowth[0] = FY2026
  fcfMargin25: 0.24,  // TTM $1.50B on $6.20B
  taxRate: 0.16,  // est.
  cash: 4367.7,  // Oct 2 2026: $4,157.7M + $210M short-term investments
  debt: 4463,  // Oct 2 2026: $802.8M current + $3,660.2M long-term
  beta: 2.05,
  costDebt: 0.03,  // est.
  modelType: 'EPS_PE',  // cyclical recovery that the Street frames on EPS
  baseEps: 3.22,  // FY26E consensus, Oct 2026; FY27E $4.56 (+42%). Base path ~+38% in FY27, then a fade
  rsRating: 78,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // AI data-center sales rose 175% YoY but are not sized; auto and industrial dominate

  // Q3 2026 (reported Nov 2, 2026): revenue $1.72B (+11%). PSG $890M (+21%),
  // AMG $597M (+2%), ISG $235M (+2%). AI data-center revenue +175% YoY.
  // Non-GAAP GM 41.2%, EPS $0.90 vs $0.63; GAAP $0.79. FCF $489M. Nine-month
  // buybacks $710M. Q4 GUIDE: revenue $1.715-1.815B, GM 41.5-43.5%,
  // EPS $0.95-1.07.

  analystConsensus: { rating: 'Buy', targetLow: 75, targetMedian: 100, targetHigh: 137, numAnalysts: 31 },  // stockanalysis.com, Oct 22 2026, before the latest report. After it: average $95.03 (MarketBeat, Nov 18); rating not seen
  epsCagr: [4, 13, 19],  // recovery year, then mid-to-high single digits
  exitPE: [13, 17, 21],  // mid-cycle multiple
  prob: [25, 50, 25],
  // Base: FY27 on consensus growth ($7.42B)
  revGrowth: [
    [0.1, 0.05, -0.08, 0.02, 0.04],
    [0.11, 0.13, 0.08, 0.05, 0.05],
    [0.11, 0.17, 0.12, 0.09, 0.08],
  ],
  fcfMargin: [
    [0.23, 0.2, 0.18, 0.2, 0.21],
    [0.24, 0.25, 0.26, 0.26, 0.27],
    [0.25, 0.28, 0.3, 0.31, 0.32],
  ],
  exitMultiple: [8, 11, 14],
  ebitdaProxy: [0.3, 0.37, 0.41],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.005, 0.02, 0.03],
  bullMaOptVal: false,

  desc: [
    'The recovery stalls: electric-car demand disappoints, Chinese silicon carbide suppliers cut prices, and factory use slips again. Earnings end up only a little above today\'s. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'Auto and industrial demand recovers through 2027 and AI power adds a growing extra line. Factory use lifts margins, buybacks help, and growth then settles into a normal cycle. 5-yr target {target} ({return} from current), {cagr} annualized.',
    'AI data-center power becomes a major business alongside a full auto recovery. Gross margin climbs well past current levels while buybacks shrink the share count. 5-yr target {target} ({return} from current), {cagr} annualized.',
  ],

  burry: {
    sbc: 149,  // est.: nine months $111.8M, annualized
    gaapNi: 888,  // FY26E GAAP consensus, Oct 2026
    buyback: 710.4,  // nine months 2026
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is ~17% of GAAP profit; ~1.5x amplifier less the 20-point offset for buybacks far above SBC gives ~5%. The share count fell ~5% in a year.',
  },
  debtSafety: {
    netDebt: 95.3,
    ebitda: 2090,  // TTM at Q2 2026
    interestCoverage: 23.4,
    altmanZ: 4.74,
    fy: 'TTM 2026',
    note: 'Debt is almost fully covered by cash, well under 0.1x EBITDA. GREEN.',
  },
});
