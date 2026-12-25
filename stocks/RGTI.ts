import { defineStock } from './defineStock';

export const RGTI = defineStock({
  ticker: 'RGTI',
  name: 'Rigetti Computing, Inc.',
  sector: 'Technology · Quantum Computing',
  themeColor: '#0ea5a4',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 10.78,
  fairPriceRange: '$18.99 avg',  // 14 analysts, stockanalysis.com, Dec 14 2026; low and high not found
  shares0: 385,  // 342.7M outstanding (Sep 30 2026) + ~12% est. allowance for warrants, awards, the US government stake and future raises
  rev25: 7.1,  // FY2025, derived from TTM and nine-month figures; revGrowth[0] = FY26 (guide ~$20M)
  fcfMargin25: -8.7,  // est.; TTM FCF is -$111M
  taxRate: 0.21,  // no tax expected for years
  cash: 497.1,  // Sep 30 2026, cash + available-for-sale investments; the up-to-$100M Commerce award is not counted
  debt: 0,  // none; ~$7M of leases excluded
  beta: 2.23,
  costDebt: 0.08,  // est., no debt
  modelType: 'DCF_ADVANCED',
  rsRating: 27,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',  // quantum research, not AI demand

  // Q3 2026 (reported Nov 10, 2026): revenue $1.4M ($1.9M a year ago),
  // operating loss $33.2M, GAAP net loss $3.1M after a $25.3M warrant gain,
  // non-GAAP loss $20.5M. Nine months: revenue $10.9M, operating cash burn $49.1M,
  // capex $42.6M. FY26 guide ~$20M, which needs C-DAC to accept its system in Q4.
  // Roadmap: 300+ qubits at ~99.7% fidelity by mid-2028, ~1,000 in about 3 years.
  // Agreement for up to $100M from the US Commerce Department for a minority stake.
  // Every number past 2026 is an assumption: there is no commercial market yet.

  prob: [40, 40, 20],
  revGrowth: [
    [1.2, 0.3, 0.3, 0.25, 0.2],  // Bear
    [1.8, 0.6, 0.8, 0.8, 0.7],  // Base
    [1.9, 1.9, 1.8, 1.4, 1.0],  // Bull
  ],
  fcfMargin: [
    [-6.8, -4.6, -2.9, -1.7, -0.9],  // Bear
    [-5.5, -3.5, -1.8, -0.75, -0.15],  // Base
    [-5.3, -2.0, -0.6, 0.0, 0.18],  // Bull
  ],
  exitMultiple: [10, 25, 30],
  ebitdaProxy: [0.05, 0.15, 0.28],
  termGrowth: [0.02, 0.03, 0.03],
  bbRate: [0.002, 0.008, 0.015],
  bullMaOptVal: false,

  desc: [
    'Quantum stays in the lab. Revenue is a trickle of research systems, spending is cut to save cash and the company is worth little more than what remains in the bank. 5-yr target: {target}, {cagr} annualized.',
    'The roadmap arrives late but mostly intact, and governments and labs buy a growing number of machines. Revenue multiplies from a tiny base, yet the business only nears cash break-even by year five. 5-yr target: {target}, {cagr} annualized.',
    'Superconducting machines reach useful scale around 2028 and Rigetti is one of the few suppliers. Revenue climbs to several hundred million dollars with real margins. 5-yr target: {target}, {cagr} annualized.',
  ],

  burry: {
    sbc: 28,  // est.: $20.9M in nine months, annualized
    gaapNi: -40.8,  // TTM; includes warrant gains, so the operating loss is larger
    buyback: 0,  // none found
    epsBasis: 'GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'Loss-making, so the framework breaks down. SBC is larger than annual revenue, and warrant revaluations distort the reported loss.',
  },

  debtSafety: {
    netDebt: -497.1,
    ebitda: -98.2,  // TTM, stockanalysis.com
    fy: 'TTM Q3 2026',
    note: 'No debt and about $497M of cash and investments, several years of funding at the current burn. GREEN on debt; the risk is dilution.',
  },
});
