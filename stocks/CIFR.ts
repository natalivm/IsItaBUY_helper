import { defineStock } from './defineStock';

export const CIFR = defineStock({
  ticker: 'CIFR',
  name: 'Cipher Digital',
  sector: 'AI Data Centers · Bitcoin Mining',
  themeColor: '#f5a524',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 6.89,
  fairPriceRange: '$12 - $59, median $28',  // 22 analysts, stockanalysis.com, Oct 22 2026; stock has since fallen
  shares0: 480,  // 456.4M (stockanalysis, Dec 2026) + ~5% est. dilution; the Q3 release shows 415M outstanding
  rev25: 223.94,  // FY2025A; revGrowth[0] = FY26
  fcfMargin25: -3.13,  // FY2025: FCF -$701M
  taxRate: 0.21,
  cash: 2879,  // Sep 30 2026: cash $656M + restricted build cash $2,197M + bitcoin $26M at Sep 30 value
  debt: 5560,  // Sep 30 2026: $113M short-term + $5,447M long-term
  beta: 2.5,  // est.; measured 3.56 reflects the bitcoin-miner years
  costDebt: 0.07,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 3,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',  // signed leases are AI-driven, but HPC rent was only $5.9M of Q3 revenue
  analystConsensus: { rating: 'Strong Buy', targetLow: 12, targetMedian: 28, targetHigh: 59, numAnalysts: 22 },  // stockanalysis.com, Oct 22 2026, likely stale

  // Formerly Cipher Mining. Q3 2026 (reported Nov 2, 2026): revenue $26.7M (mining $20.8M,
  // HPC leasing $5.9M), adj. EBITDA -$10.0M, GAAP net income $31.6M; nine-month net loss
  // $350M. First rent at Black Pearl began in Q3. Barber Lake lease extended to 20 years,
  // ~$9.1B contracted. 270 MW available in 2027 with no lease signed; Horizon (70 MW)
  // targeted for 2029. No numeric guidance. FY26 consensus revenue $218M predates the miss,
  // so I use ~$125M; FY27 consensus not found. Rent ramp and FCF paths are my estimates;
  // year 1 holds only the Q4 2026 burn.

  prob: [30, 45, 25],
  revGrowth: [
    [-0.46, 2.4, 0.9, 0.06, 0.03],
    [-0.44, 3.2, 0.8, 0.25, 0.18],
    [-0.42, 3.6, 0.95, 0.4, 0.3],
  ],
  fcfMargin: [
    [-6, -2.3, 0.2, 0.48, 0.5],
    [-6, -3.2, -0.6, 0.15, 0.48],
    [-6, -3.2, -0.8, 0, 0.42],
  ],
  exitMultiple: [12.5, 14, 16],
  ebitdaProxy: [0.8, 0.8, 0.81],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'Only the signed leases get built, costs overrun and the spare capacity stays empty. Rent covers the debt with little left for shareholders. 5-yr target: {target} ({cagr} annualized).',
    'Barber Lake and Black Pearl ramp on time and one more large lease is signed. Long contracts support an infrastructure multiple, but debt takes much of the value. 5-yr target: {target} ({cagr} annualized).',
    'The open power sites are leased quickly to strong tenants and refinancing gets cheaper as rents season. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 112,
    gaapNi: -1080,
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $84.2M over nine months. GAAP loss on fair-value and impairment items: 100% placeholder.',
  },
  debtSafety: {
    netDebt: 2681,
    ebitda: 22.5,
    // capexToOcf omitted: operating cash flow is negative, so the ratio is undefined
    interestCoverage: -0.4,
    altmanZ: 0.52,
    fy: 'TTM Q3 2026',
    note: 'Debt was raised ahead of rents. Operating cash flow is negative. RED until leases ramp.',
  },
});
