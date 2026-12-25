import { defineStock } from './defineStock';

export const CRWV = defineStock({
  ticker: 'CRWV',
  name: 'CoreWeave',
  sector: 'AI Cloud Infrastructure',
  themeColor: '#2741e7',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 57.05,
  fairPriceRange: '$39 - $268, median $105',  // 44 analysts, stockanalysis.com, Dec 11 2026
  shares0: 600,  // 556.1M outstanding (Dec 2026) + ~8% est. for RSUs and future issuance
  rev25: 5130,  // FY2025A; revGrowth[0] = FY26, guide $13.0-13.3B
  fcfMargin25: -1.41,  // FY2025: FCF -$7,251M
  taxRate: 0.21,
  cash: 4184,  // Sep 30 2026: cash $4,122M + securities $62M; $2.3B restricted cash not counted
  debt: 46873,  // Sep 30 2026 borrowings; $66.2B incl. leases (stockanalysis)
  beta: 2.5,  // est.: above-market risk without the full crypto/IPO-era reading
  costDebt: 0.09,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 25,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',  // AI compute is the whole business; RS < 30 switches the rating boost off anyway
  analystConsensus: { rating: 'Buy', targetLow: 39, targetMedian: 105, targetHigh: 268, numAnalysts: 44 },  // stockanalysis.com, Dec 11 2026

  // Q3 2026 (reported Nov 10, 2026): revenue $3,661M (+168%), adj. EBITDA $2,256M (62%),
  // adj. operating income $379M (10%), net loss $709M, net interest $846M. Backlog $132.5B;
  // 1.7 GW active, 4.6 GW contracted. FY26 guide: revenue $13.0-13.3B, adj. operating income
  // $1.275-1.375B, capex $37-39B, exit run-rate $20-21B. FY26 consensus revenue $13.1B, EPS
  // -$3.75; FY27 consensus not found. 9M capex $23.6B, operating cash flow $5.6B. FCF paths
  // are my estimates: year 1 holds only the Q4 2026 burn, because the balance sheet is
  // already at Sep 30.

  prob: [30, 45, 25],
  revGrowth: [
    [1.55, 0.8, 0.22, 0.1, 0.05],
    [1.56, 1, 0.35, 0.17, 0.1],
    [1.57, 1.1, 0.42, 0.22, 0.15],
  ],  // Base FY27 ~$26B against a $20-21B exit run-rate
  fcfMargin: [
    [-0.84, -0.15, 0.18, 0.22, 0.22],
    [-0.84, -0.5, 0.02, 0.18, 0.2],
    [-0.84, -0.55, 0, 0.17, 0.22],
  ],  // mature FCF stays near 20% because GPUs need replacing
  exitMultiple: [5.5, 6.5, 7.5],
  ebitdaProxy: [0.6, 0.61, 0.63],
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,
  desc: [
    'Growth capital dries up once the contracted sites are built, and older GPUs reprice lower as contracts roll off. Debt holders keep most of the value. 5-yr target: {target} ({cagr} annualized).',
    'Backlog converts on schedule and revenue doubles again in 2027, then growth fades. EBITDA is large, but interest and hardware replacement absorb much of it, so equity value builds slowly. 5-yr target: {target} ({cagr} annualized).',
    'Demand stays short of supply, contracts renew at good prices and funding costs fall as customers diversify. Leverage then works for shareholders. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 638,
    gaapNi: -2530,
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC annualized from $478M over nine months. GAAP loss, so the ratio breaks down: 100% placeholder.',
  },
  debtSafety: {
    netDebt: 42689,
    ebitda: 5200,
    capexToOcf: 3.84,
    interestCoverage: -0.02,
    altmanZ: 0.2,
    fy: 'TTM Q3 2026',
    note: 'About 8x EBITDA before leases, capex near 4x operating cash flow, and operating income does not cover interest. RED.',
  },
});
