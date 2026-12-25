import { defineStock } from './defineStock';

export const PFE = defineStock({
  ticker: 'PFE',
  name: 'Pfizer',
  sector: 'Healthcare · Pharmaceuticals',
  themeColor: '#0093d0',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 26.71,
  fairPriceRange: '$25 - $36',  // stockanalysis, 28 analysts, Oct 2026: predates the Dec 15 2027 guide, so likely stale-high
  shares0: 5700,          // 5.70B (stockanalysis, Dec 2026)
  rev25: 62580,           // FY2025A; revGrowth[0] = FY26 (consensus ~$62.2B)
  fcfMargin25: 0.145,     // FY2025 FCF $9.08B
  taxRate: 0.15,          // guided rate on adjusted income
  cash: 14280,            // stockanalysis, Sep 30 2026 balance sheet
  debt: 63410,            // same source
  beta: 0.31,
  costDebt: 0.045,        // est.
  modelType: 'EPS_PE',    // GAAP is distorted (TTM net income $4.0B vs ~$17B adjusted); the Street values adjusted EPS
  baseEps: 2.96,          // FY2026E adjusted, consensus Oct 25 2026; guide $2.95-3.05 (reaffirmed Dec 15). FY27 guide $2.70-2.90, ours $2.90 then lower
  rsRating: 80,           // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Nov 3, 2026) and 2027 guide (Dec 15, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Q3 revenue $16.6B, newer medicines +32%, guidance raised (headlines).
  // Dec 15 release: 2026 reaffirmed, revenue $62-64B, adjusted EPS
  // $2.95-3.05. 2027 GUIDE: revenue $58-61B, adjusted EPS $2.70-2.90, ~$5B of
  // patent losses, ~5.79B weighted shares, no buybacks. A further ~$7.5B
  // patent hit in 2028 (TIKR headline); CEO sees growth "toward the end of
  // the decade".
  // TTM Sep 2026: revenue $63.62B, EBITDA $24.94B, OCF $14.17B, FCF $11.79B.
  // ─────────────────────────────────────────────────────────────────────────

  analystConsensus: { rating: 'Hold', targetLow: 25, targetMedian: 28.5, targetHigh: 36, numAnalysts: 28 },  // stockanalysis.com (Oct 25 2026), before the 2027 guide

  epsCagr: [-7, -2, 4],   // Base (est.): EPS falls through the 2027-28 patent losses, then partly recovers by 2031
  exitPE: [8, 10.5, 13],  // ~9x today; a flat-to-low-growth pharma past its cliff earns ~10-11x
  prob: [30, 50, 20],

  revGrowth: [
    [-0.01, -0.06, -0.08, -0.04, -0.01],  // Bear: low end of the guide, launches do not fill the 2028 hole
    [-0.006, -0.045, -0.04, 0.0, 0.02],   // Base: 2027 guide midpoint, 2028 patent hit partly offset, then flat to up
    [0.0, -0.03, -0.01, 0.04, 0.05],      // Bull: newer medicines outgrow the losses from 2029
  ],
  fcfMargin: [
    [0.17, 0.15, 0.13, 0.13, 0.13],
    [0.18, 0.18, 0.17, 0.18, 0.19],       // TTM margin ~18.5%
    [0.19, 0.20, 0.20, 0.22, 0.23],
  ],
  exitMultiple: [6, 8, 10],

  desc: [
    'Patent losses in 2027 and 2028 land in full while newer medicines and the acquired oncology and obesity programs fall short of replacing them. Cost cuts slow the decline but do not stop it. ' +
      'Adjusted EPS shrinks about 7% a year and the market pays 8x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
    'Revenue follows the 2027 guide lower, takes the larger 2028 patent hit, then steadies as newer medicines fill the gap toward the end of the decade. Cost savings absorb part of the lost margin. ' +
      'Adjusted EPS ends slightly below today and holds a 10.5x multiple. 5-yr target: {target} ({return} from current), roughly {cagr} annualized; most of the return is the dividend.',
    'Newer medicines keep growing fast enough to cover the patent losses by 2029, and late-stage obesity and oncology readouts give investors a second leg to believe in. ' +
      'Adjusted EPS compounds at about 4% and the multiple recovers to 13x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized before the dividend.',
  ],

  termGrowth: [0.0, 0.015, 0.02],
  bbRate: [0, 0, 0.005],  // no repurchases in 2023-2026
  ebitdaProxy: [0.33, 0.38, 0.41],
  bullMaOptVal: false,

  burry: {
    sbc: 1108,              // TTM Sep 30 2026 (FY25: $799M)
    gaapNi: 4033,           // TTM
    buyback: 0,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 25,
    overstatementSource: 'estimated',
    note: 'SBC is ~27% of a GAAP net income depressed by charges and amortization. No amplifier and no buybacks to offset it, so ~25% estimated. The larger gap is GAAP against adjusted EPS.',
  },

  debtSafety: {
    netDebt: 49130,
    ebitda: 24940,          // TTM Sep 30 2026
    capexToOcf: 0.17,
    interestCoverage: 6.8,
    altmanZ: 2.25,
    fy: 'TTM Q3 2026',
    note: 'Net debt ~2.0x EBITDA, just inside the GREEN line. A falling EBITDA in 2027-28 would push it over, where the Altman Z of 2.25 would make it RED.',
  },
});
