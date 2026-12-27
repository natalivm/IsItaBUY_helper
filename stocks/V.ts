import { defineStock } from './defineStock';

export const V = defineStock({
  ticker: 'V',
  name: 'Visa',
  sector: 'Financials · Payment Networks',
  themeColor: '#2b5cff',
  updatedOn: '12/24',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 447.41,
  fairPriceRange: '$330 - $500',  // stockanalysis.com, read Dec 5 2026: avg $456.24
  nextEarningsOn: '2027-01-28',   // stockanalysis.com, after the close
  shares0: 1880,          // 1.88B shares on stockanalysis (Dec 2026); x price = ~$841B
  rev25: 45900,           // FY2026A (Sep 2026) $45.90B is the base year; revGrowth[0] = FY27 (consensus $51.08B, +11.3%)
  fcfMargin25: 0.48,      // FY26: FCF $22.06B / $45.90B
  taxRate: 0.18,          // est.
  cash: 14200,            // Sep 30 2026 release: cash plus investment securities ($12.9B cash)
  debt: 22071,            // Sep 30 2026 release: $2,716M current + $19,355M long-term
  beta: 0.77,
  costDebt: 0.035,        // est.
  modelType: 'EPS_PE',
  baseEps: 15.03,         // FY27E (Sep 2027) non-GAAP consensus, 36 analysts; FY26A $13.27. FY28 consensus not found (paywalled)
  rsRating: 96,  // estimated by rs_rating.py, 2026-12-24
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q4 FY26 (reported Oct 27, 2026)
  // Quarter: net revenue $12.1B (+13%), non-GAAP EPS $3.48 (+17%); the beat came
  // mainly from a lower tax rate. Payments volume +9% (US +10%: credit +11%,
  // debit +9%), transactions +10%, cross-border ex intra-Europe +14% (more than
  // 2 points faster than Q3; e-commerce +17%, travel +13%). Value-added services
  // +31% to $4B ($14B for FY26, +30%); commercial and money movement +16%.
  // Full year: revenue $45.90B (+14.8%), non-GAAP EPS $13.27 (+15.7%), GAAP net
  // income $23.50B ($12.32/share), FCF $22.06B, buybacks $20.45B at an average $335. $24.4B of buyback authorization
  // left; dividend raised 16%.
  // CALL, FY27 guide: revenue growth low double digits, opex slightly below that,
  // EPS growth low double digits to low teens; value-added services slow to the
  // low-to-mid 20s. Q1: revenue low double digits, EPS low end of mid-teens.
  // Bear point: about 25% of payments volume is up for renewal in FY27 (20% in
  // FY26), which can lift client incentives, and FY26 had FIFA. FY27 consensus of
  // $15.03 is +13%, the upper part of the guided range, so there is little cushion.
  // Q4 lines: service $5,255M (+14%), data processing $6,245M (+16%), international
  // $4,115M (+8%), other $1,647M (+40%), client incentives $5,123M (+21%, faster than
  // revenue). GAAP net income $6,002M, $3.19/share (+22%); litigation provision $0.47B
  // in the quarter and ~$1.7B for the year.
  // Sources: earnings release (Oct 27, StockTitan copy), call summary (MarketBeat via
  // Daily Political), stockanalysis annual tables for FCF.

  analystConsensus: { rating: 'Strong Buy', targetLow: 330, targetMedian: 462.5, targetHigh: 500, numAnalysts: 42 },  // stockanalysis.com, read Dec 5 2026

  epsCagr: [6, 11, 14],   // Base: ~12-13% in FY28 fading to ~10%: high-single-digit revenue plus ~2%/yr fewer shares
  exitPE: [19, 25, 28],   // now ~30x FY27E; a ~10% grower with this margin supports mid-20s
  prob: [25, 50, 25],

  revGrowth: [
    [0.09, 0.05, 0.05, 0.04, 0.04],
    [0.11, 0.10, 0.09, 0.09, 0.08],  // FY27 = consensus
    [0.12, 0.12, 0.11, 0.11, 0.10],
  ],
  fcfMargin: [
    [0.46, 0.45, 0.44, 0.43, 0.43],
    [0.48, 0.48, 0.49, 0.49, 0.49],
    [0.49, 0.50, 0.51, 0.51, 0.52],
  ],
  exitMultiple: [14, 19, 22],

  desc: [
    'Regulation and litigation take a bite out of US debit and credit economics while account-to-account payments win share abroad. Earnings growth drops to about 6% a year and the multiple settles at 19x. 5-yr target {target} ({cagr} annualized).',
    'Visa guides FY27 to low double-digit revenue growth after a 15% year. Payments keep moving to cards and tokens, cross-border and value-added services (up about 30% in FY26) grow faster than the core, and buybacks retire about 2% of shares a year. EPS compounds near 11% from the FY27 estimate and the multiple eases to 25x as growth slows. 5-yr target {target} ({cagr} annualized).',
    'Services and new payment flows hold revenue growth in double digits, margins edge up and no regulatory change bites. EPS compounds near 14% at a 28x multiple. 5-yr target {target} ({cagr} annualized).',
  ],

  termGrowth: [0.02, 0.025, 0.03],
  bbRate: [0.015, 0.02, 0.025],
  ebitdaProxy: [0.64, 0.69, 0.71],
  bullMaOptVal: false,

  burry: {
    sbc: 928,
    gaapNi: 23504,
    buyback: 20451,
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'SBC is ~4% of GAAP net income and buybacks are ~22x SBC, so the heuristic lands near zero; set at 5%. Pristine.',
  },

  debtSafety: {
    netDebt: 7871,
    ebitda: 31840,
    fy: 'FY26',
    note: 'Net debt is ~0.3x EBITDA and EBIT covers interest ~40x. GREEN.',
  },
});
