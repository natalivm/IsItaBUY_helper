import { defineStock } from './defineStock';

export const KNSA = defineStock({
  ticker: 'KNSA',
  name: 'Kiniksa Pharmaceuticals',
  sector: 'Biopharma · Autoinflammatory Disease',
  themeColor: '#7c3aed',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 105.38,
  fairPriceRange: '$100.57 avg',  // MarketBeat consensus, Nov 14 2026 (headline figure), after the latest report
  analystConsensus: { rating: 'Strong Buy', targetLow: 87, targetMedian: 98.5, targetHigh: 108, numAnalysts: 8 },  // stockanalysis.com, Oct 19 2026, before the latest report. After it: average $100.57 (MarketBeat, Nov 14); rating not seen
  shares0: 78.2,  // Q3 basic weighted; diluted 84.9M, which is what EPS uses
  rev25: 677.56,  // FY2025A; revGrowth[0] = FY26 (guide $1,045-1,050M)
  fcfMargin25: 0.2,  // $136.4M FCF
  taxRate: 0.25,
  cash: 568.8,  // Sep 30 2026, incl. short-term investments
  debt: 8.9,  // leases (Jun 30 2026); no borrowings
  beta: 0.9,  // est.: published 0.04 is not usable
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 1.33,  // FY26E consensus (Oct 19 2026); 9M diluted GAAP $1.14, and guided Q4 spending implies a weak quarter
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 27, 2026)
  // ARCALYST revenue $286.0M (+58%), nine months $743.8M. Operating income
  // $54.2M, net income $47.3M, diluted EPS $0.56 (vs $0.23). Collaboration
  // expense (profit share) $105.8M. GUIDE RAISED: 2026 ARCALYST $1.045-1.050B
  // (from $980-995M), R&D $160-170M, SG&A $270-280M, so Q4 costs jump.
  // KPL-387 (monthly, in-house) Phase 3 data expected 2H 2027.
  // FY27E consensus $1.95 (+47%, Oct 19) vs $1.73 on the base path in year 1:
  // growth is front-loaded, the 30% is a five-year average.

  epsCagr: [15, 30, 40],  // Base: ~$4.94 in FY31, from sales near $2B and slowly widening margin after the profit share
  exitPE: [17, 24, 28],  // profitable specialty pharma growing in the low teens by year five
  prob: [25, 50, 25],
  revGrowth: [
    [0.54, 0.14, 0.08, 0.05, 0.03],
    [0.545, 0.23, 0.17, 0.13, 0.11],
    [0.55, 0.3, 0.23, 0.18, 0.15],
  ],
  fcfMargin: [
    [0.14, 0.14, 0.14, 0.14, 0.14],
    [0.15, 0.18, 0.21, 0.23, 0.25],
    [0.16, 0.22, 0.26, 0.29, 0.31],
  ],
  exitMultiple: [10, 15, 19],
  ebitdaProxy: [0.18, 0.31, 0.37],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bbRate: [0, 0, 0.005],
  bullMaOptVal: false,

  desc: [
    'Recurrent pericarditis penetration slows sooner than expected and a rival oral or longer-acting drug takes new patients. KPL-387 disappoints, leaving one product that shares its profit with a partner. 5-yr target: {target} ({cagr} annualized).',
    'ARCALYST keeps adding recurrent pericarditis patients who stay on therapy for years, and operating leverage lifts margins after the profit share. KPL-387 reaches the market late in the period and starts to move patients to a drug Kiniksa owns outright. 5-yr target: {target} ({cagr} annualized).',
    'Doctors adopt the drug earlier in the disease and KPL-387 launches on time with a much more convenient dose. Keeping the full profit on the successor lifts margins sharply. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 50,  // est.: Q3 $13.1M annualized
    gaapNi: 103,  // FY26E consensus
    epsBasis: 'GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'SBC is about half of net income. The repo heuristic multiplies that by 4 for a stock up roughly sixfold in three years, which hits the 100% cap. EPS is GAAP, so SBC is already in it.',
  },
  debtSafety: {
    netDebt: -559.9,
    ebitda: 132,  // TTM Jun 30 2026
    fy: 'TTM Q2 2026',
    note: 'No borrowings and a large cash pile. The plan is to stay cash flow positive every year while funding the pipeline.',
  },
});
