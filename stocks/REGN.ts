import { defineStock } from './defineStock';

export const REGN = defineStock({
  ticker: 'REGN',
  name: 'Regeneron Pharmaceuticals',
  sector: 'Biotech · Antibodies',
  themeColor: '#0055a5',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 1049.51,
  fairPriceRange: '$812 - $1,175',  // 28 analysts, avg $991 (stockanalysis, Nov 20 2026)
  shares0: 105.6,  // Q3 2026 GAAP diluted weighted average (non-GAAP 107.1M)
  rev25: 14340,  // FY2025A; revGrowth[0] = FY26 (consensus $18.81B, inflated by the Sanofi upfront), [1] = FY27
  fcfMargin25: 0.285,  // FY2025 FCF $4.08B
  taxRate: 0.15,  // guided non-GAAP rate
  cash: 18860,  // Sep 30 2026 cash and marketable securities
  debt: 2710,  // incl. leases (stockanalysis); long-term debt alone $1.99B
  beta: 0.08,  // published 5Y beta, unusually low
  costDebt: 0.04,  // est.
  modelType: 'EPS_PE',
  baseEps: 69.02,  // FY26E non-GAAP consensus (Nov 2026, range $61.35-74.53); may include part of the $1.0B Sanofi upfront. FY27E ~$80, implied by a 12.8x forward P/E
  rsRating: 93,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Q3 2026 (reported Oct 30, 2026)
  // Revenue $5.12B (+36%). GAAP EPS $18.45, non-GAAP $20.07 (+70%). Dupixent
  // global $6.54B (+35%, booked by Sanofi), EYLEA HD US $699M (+62%), EYLEA US
  // $400M (-41%), Libtayo $550M (+51%). GUIDE 2026: non-GAAP R&D $6.05-6.15B,
  // capex $1.05-1.10B, non-GAAP tax ~15%. 9M: non-GAAP NI $4.73B, FCF $2.90B,
  // buybacks $2.3B ($2.2B left). Q3 run-rate EPS is ~$80 a year. October: Sanofi widened the collaboration with
  // $1.0B upfront and up to $7.0B in milestones.

  analystConsensus: { rating: 'Buy', targetLow: 812, targetMedian: 1000, targetHigh: 1175, numAnalysts: 28 },  // stockanalysis.com (Nov 20 2026)
  epsCagr: [2, 8, 12],  // Base: ~+16% in FY27, then mid-single digits as Dupixent matures; helped by ~3%/yr buybacks
  exitPE: [10, 14, 18],  // ~13x forward today; 14x because Dupixent exclusivity (est.) starts to end around the horizon
  prob: [25, 50, 25],
  revGrowth: [
    [0.29, -0.06, 0.03, 0.02, 0.0],
    [0.31, 0.0, 0.08, 0.07, 0.05],  // FY27 flat against a year with the upfront in it
    [0.33, 0.05, 0.12, 0.1, 0.09],
  ],
  fcfMargin: [
    [0.24, 0.24, 0.24, 0.23, 0.22],
    [0.26, 0.28, 0.29, 0.3, 0.3],
    [0.28, 0.31, 0.33, 0.34, 0.35],
  ],
  exitMultiple: [8, 12, 15],
  desc: [
    'EYLEA keeps eroding to biosimilars, Dupixent growth slows, and the market starts valuing the company on what is left after Dupixent loses protection. EPS barely grows and the multiple falls to 10x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Dupixent and EYLEA HD carry growth, Libtayo adds to it, and steady buybacks lift EPS about 8% a year, fastest at the start. The multiple stays near 14x because the patent cliff is close by then. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'The next wave, including long-acting antibodies with Sanofi and the obesity, complement and factor XI programs, convinces investors that life after Dupixent is covered. EPS compounds about 12% and earns 18x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.01, 0.02, 0.03],
  bbRate: [0.02, 0.03, 0.035],
  ebitdaProxy: [0.3, 0.38, 0.43],
  bullMaOptVal: false,
  burry: {
    sbc: 1006,
    gaapNi: 4817,
    buyback: 3731,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC is ~21% of GAAP net income, ~1.5x amplified, then offset by buybacks almost four times its size: ~10% estimated.',
  },
  debtSafety: {
    netDebt: -16150,
    ebitda: 5650,  // TTM
    fy: 'Q3 2026',
    note: 'Net cash of ~$16B, about 15% of market value. GREEN.',
  },
});
