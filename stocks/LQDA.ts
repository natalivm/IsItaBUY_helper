import { defineStock } from './defineStock';

export const LQDA = defineStock({
  ticker: 'LQDA',
  name: 'Liquidia',
  sector: 'Biopharma · Pulmonary Hypertension',
  themeColor: '#0ea5e9',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 65.15,
  fairPriceRange: '$40 - $87',  // 8 analysts, stockanalysis, Dec 5 2026 (after the settlement)
  analystConsensus: { rating: 'Buy', targetLow: 40, targetMedian: 66.5, targetHigh: 87, numAnalysts: 8 },  // stockanalysis.com, same date
  shares0: 98,  // 89.5M basic (Q3) + ~9% est. for options and RSUs (diluted count not found)
  rev25: 158.32,  // FY2025A; revGrowth[0] = FY26E (~$760M consensus)
  fcfMargin25: -0.25,
  taxRate: 0.21,
  cash: 15.4,  // est. pro forma: $396.1M at Sep 30 2026 less the $380.7M net settlement, paid Oct 2026 to Apr 2027
  debt: 182.9,  // Jun 30 2026, mostly the HealthCare Royalty financing; Sep 30 figure not found
  beta: 1.1,  // est.: published 0.61 is too low for a one-product biotech
  costDebt: 0.09,  // est.
  modelType: 'DCF_ADVANCED',
  rsRating: 92,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 10, 2026)
  // Revenue $225.3M (vs $54.3M), YUTREPIA net sales +31% QoQ, adjusted EBITDA
  // $140.5M. Net loss $236.3M (-$2.64/share) on a $389.7M litigation charge.
  // SETTLEMENT (Oct 13): pays a net $380.7M by Apr 2027, no ongoing royalty
  // disclosed, drops PH-ILD from the label and stops promoting it. PH-ILD was
  // ~40% of sales; new patients are off limits and many may move to Tyvaso.
  // October referrals ran at ~75% of the Q3 pace. 2027 guide due early January.
  // FY27E consensus (Nov 12): revenue $895M, EPS $2.89. FY26 EPS is swamped by
  // the charge, so this is a DCF. Year-1 FCF counts Q4 2026 only, because
  // nine-month cash flow is already in the cash balance.

  prob: [30, 45, 25],
  revGrowth: [
    [3.75, -0.08, 0.0, 0.02, 0.0],  // PH-ILD patients leave faster than PAH grows
    [3.8, 0.15, 0.13, 0.1, 0.07],  // FY27 ~$874M, just under consensus
    [3.82, 0.27, 0.22, 0.16, 0.12],  // PAH share gains, then L606
  ],
  fcfMargin: [
    [0.1, 0.24, 0.24, 0.23, 0.22],
    [0.13, 0.34, 0.37, 0.37, 0.37],
    [0.14, 0.4, 0.43, 0.44, 0.44],
  ],
  exitMultiple: [7, 11, 14],
  ebitdaProxy: [0.32, 0.49, 0.56],  // year-5 EBITDA margins
  termGrowth: [0.015, 0.025, 0.03],
  bullMaOptVal: false,

  desc: [
    'Most PH-ILD patients move to Tyvaso over the next few quarters and PAH growth cannot fill the hole. Price competition in inhaled treprostinil and new PAH drug classes keep sales flat. 5-yr target: {target} ({cagr} annualized).',
    'PAH demand keeps growing and more than replaces the PH-ILD patients who leave, so 2027 sales land close to consensus. Margins stay high because no royalty is owed, but the multiple is that of a one-product company. 5-yr target: {target} ({cagr} annualized).',
    'YUTREPIA becomes the preferred inhaled prostacyclin in PAH, and the twice-daily L606 program brings PH-ILD back. High margins turn most added sales into cash. 5-yr target: {target} ({cagr} annualized).',
  ],

  burry: {
    sbc: 55,  // est.: Q3 $13.7M annualized
    gaapNi: -23.1,  // FY26E consensus, includes the litigation charge
    epsBasis: 'NON_GAAP',
    fy: 'FY26E',
    overstatementPct: 100,
    overstatementSource: 'estimated',
    note: 'GAAP loss for the year because of the litigation charge, so 100% is a placeholder. Without the charge the business is clearly profitable and SBC is about 7% of revenue.',
  },
  debtSafety: {
    netDebt: 167.5,  // pro forma for the settlement
    ebitda: 169.8,  // TTM Jun 30 2026, before the settlement charge
    fy: 'TTM Q2 2026',
    note: 'About 1x EBITDA once the settlement is paid, and Q3 alone earned most of the trailing figure. Cash is thin until the last installment, and the financing carries a minimum-cash covenant.',
  },
});
