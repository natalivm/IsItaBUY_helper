import { defineStock } from './defineStock';

export const SPCX = defineStock({
  ticker: 'SPCX',
  name: 'SpaceX',
  sector: 'Space Launch, Starlink & AI Compute',
  themeColor: '#64748b',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 155.15,
  fairPriceRange: '$70 - $800',  // S&P Global via stockanalysis.com, average $255.19, page dated Dec 4 2026
  analystConsensus: { rating: 'Buy', targetLow: 70, targetMedian: 247.5, targetHigh: 800, numAnalysts: 41 },  // same source, Dec 4 2026
  shares0: 13940,  // 13.6B on Sep 30 2026 + 262M due to EchoStar + 73M assumed Cursor awards; other awards not found
  rev25: 18670,  // FY2025; revGrowth[0] = FY26 (consensus $49.2B), then FY27E $186B, FY28E $347B (MarketScreener)
  fcfMargin25: -0.8,  // est.; FY25 cash flow not fetched
  taxRate: 0.21,
  cash: 89860,  // Sep 30 2026, incl. $38.6B securities
  debt: 39220,  // Sep 30 2026
  beta: 1.6,  // est.; none published yet after the 2026 IPO
  costDebt: 0.055,  // est.
  modelType: 'DCF_ADVANCED',  // FY26E EPS of ~$0.30 is not representative and capex exceeds revenue
  rsRating: 79,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',  // AI compute (SI segment) was $7.6B of $14.6B Q3 revenue

  // Q3 2026 (reported Oct 20): revenue $14.6B (+161%): SI $7.56B, Connectivity $5.25B, Space $1.77B.
  // Operating income $2.8B, adj. EBITDA $8.8B, net income $4.4B, operating cash flow $9.6B, capex
  // $19.6B. Guide: Q1 2027 revenue $33-37B, Q4 2026 capex $35-40B. One customer was 34.5% of
  // revenue; compute contracts can end on 90 days notice. Street FCF: -$156B in 2027, -$75B in 2028.
  // Cursor bought Aug 14 for 389M shares. Base case takes a haircut to Street revenue from 2027.

  prob: [30, 45, 25],
  revGrowth: [
    [1.6, 1.7, 0.15, 0.05, 0.05],
    [1.63, 2.6, 0.65, 0.25, 0.15],
    [1.65, 3.0, 0.95, 0.4, 0.25],
  ],
  fcfMargin: [
    [-1.15, -0.75, -0.1, 0.08, 0.14],
    [-1.15, -0.82, -0.24, 0.06, 0.2],
    [-1.15, -0.8, -0.15, 0.12, 0.24],
  ],
  exitMultiple: [11, 14, 16],
  ebitdaProxy: [0.42, 0.56, 0.62],
  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0, 0, 0],
  bullMaOptVal: false,

  desc: [
    'AI customers use their short notice periods, compute prices fall and data centers built at the peak run half empty. Starlink stays a very good business but cannot carry the valuation alone. 5-year target {target}, or {cagr} a year.',
    'Compute revenue multiplies in 2027 and keeps growing, slightly behind Street plans, while Starlink expands steadily. Enormous capital spending holds back free cash flow until late in the period, and the hardware ages quickly. 5-year target {target}, or {cagr} a year.',
    'Compute demand absorbs everything SpaceX builds, Starship cuts launch cost and Starlink reaches phones worldwide. Margins hold and spending finally falls below cash flow. 5-year target {target}, or {cagr} a year.',
  ],

  burry: {
    sbc: 9600,  // est.: Q3 $2.4B annualised
    gaapNi: -3430,  // TTM Sep 2026
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Trailing twelve months show a GAAP loss, although the latest quarter was profitable. Set to the maximum until a full year of profit exists.',
  },
  debtSafety: {
    netDebt: -50640,
    ebitda: 11740,  // TTM Sep 2026
    fy: 'TTM Q3 2026',
    note: 'Net cash of about $51B today, but planned spending could turn that into large net debt within a year.',
  },
});
