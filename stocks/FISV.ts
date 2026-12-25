import { defineStock } from './defineStock';

export const FISV = defineStock({
  ticker: 'FISV',
  name: 'Fiserv',
  sector: 'Financials · Payments & Bank Technology',
  themeColor: '#ff6600',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 50.65,
  fairPriceRange: '$43 - $106',  // stockanalysis.com, Nov 20 2026: median $63, avg $64.93
  shares0: 532.05,        // stockanalysis, Dec 2026; x price = ~$26.9B
  rev25: 21190,           // FY2025A GAAP $21.19B; revGrowth[0] = FY26. Consensus $19.52B looks like an adjusted basis, so its -7.9% overstates the decline (Q3 GAAP -1%)
  fcfMargin25: 0.20,      // FY25: FCF $4.30B / $21.19B; latest TTM is lower, $3.16B (~15%)
  taxRate: 0.20,          // est.
  cash: 545,              // corporate cash only, not settlement assets
  debt: 27270,
  beta: 0.78,
  costDebt: 0.045,        // est.
  modelType: 'EPS_PE',    // GAAP earnings distorted by a goodwill impairment; debt is about as big as the market cap
  baseEps: 7.28,          // FY26E adjusted consensus (28 analysts, range $7.19-7.37); FY25A $8.64. FY27 consensus not found (paywalled)
  rsRating: 78,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 3, 2026)
  // GAAP revenue $5.20B (-1%), adjusted revenue $4.85B (-1%), organic flat: Merchant
  // -2%, Financial +2%. Adjusted EPS $1.75 vs $2.04, adjusted operating margin 31.2%
  // vs 37.0%. GAAP EPS -$11.17 on a non-cash $6.45B goodwill impairment, booked after
  // the fall in the share price. 9M FCF $2.04B vs $2.88B. 2026 outlook reaffirmed:
  // organic -1% to 0%, adjusted EPS $7.20-7.40. $500M buyback planned for Q4. Sold
  // student-loan servicing and moved MoneyPass into a joint venture (minority stake).

  analystConsensus: { rating: 'Hold', targetLow: 43, targetMedian: 63, targetHigh: 106, numAnalysts: 37 },  // stockanalysis.com, Nov 20 2026

  epsCagr: [-5, 4, 8],    // Base: ~1-2% organic growth, flat margins, ~2-3%/yr buyback after debt paydown
  exitPE: [5.5, 9, 12],   // now ~7x; 9x is still a distressed-quality multiple for a levered low grower
  prob: [30, 50, 20],

  revGrowth: [
    [-0.08, -0.03, -0.02, -0.02, -0.01],
    [-0.079, 0.01, 0.02, 0.02, 0.02],  // FY26 = consensus, see the basis caveat above
    [-0.075, 0.03, 0.04, 0.05, 0.05],
  ],
  fcfMargin: [
    [0.15, 0.14, 0.13, 0.13, 0.13],
    [0.16, 0.17, 0.17, 0.18, 0.18],
    [0.17, 0.19, 0.20, 0.21, 0.22],
  ],
  exitMultiple: [6, 8, 10],

  desc: [
    'Merchants and banks keep leaving for newer platforms, pricing gives way and reinvestment does not restore growth. EPS shrinks about 5% a year, debt limits buybacks and the multiple falls to 5.5x. 5-yr target {target} ({cagr} annualized).',
    'The reset holds: organic growth returns to low single digits, margins stay flat and cash is split between debt paydown and buybacks. EPS grows about 4% a year from the 2026 estimate and the multiple recovers only to 9x. 5-yr target {target} ({cagr} annualized).',
    'Merchant and Clover growth recovers, bank clients renew and lower debt frees more cash for buybacks. EPS compounds near 8% and the market pays 12x for a stable franchise again. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.005, 0.015, 0.025],
  bbRate: [0.005, 0.025, 0.04],
  ebitdaProxy: [0.31, 0.36, 0.40],
  bullMaOptVal: false,

  burry: {
    sbc: 377,               // TTM to Jun 30 2026; the Q3 TTM figure was not found
    gaapNi: -3930,          // TTM to Sep 30 2026
    buyback: 1650,          // TTM to Jun 30 2026, down from $5.9B in FY25
    epsBasis: 'NON_GAAP',
    fy: 'TTM 2026',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'The 100% is the placeholder for a GAAP loss. On FY25 net income of $3.48B, SBC of $357M was only ~10%, so dilution is not the issue; the loss is a non-cash $6.45B goodwill impairment.',
  },

  debtSafety: {
    netDebt: 26725,
    ebitda: 7310,
    capexToOcf: 0.37,       // $1.88B / $5.04B TTM
    interestCoverage: 2.72,
    altmanZ: 1.31,          // settlement balances depress the Z-Score of a payment processor
    fy: 'TTM Q3 2026',
    note: 'Net debt is ~3.7x EBITDA, and all three step-3 tests fail. RED: leverage is the main reason the multiple is this low.',
  },
});
