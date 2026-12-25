import { defineStock } from './defineStock';

export const GMAB = defineStock({
  ticker: 'GMAB',
  name: 'Genmab',
  sector: 'Biotech · Antibodies',
  themeColor: '#6b2c91',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 53.05,
  fairPriceRange: '$53.50 avg',  // MarketBeat consensus, Nov 20 2026 (headline figure), after the latest report
  shares0: 597,  // ADS equivalents: 59.7M ordinary shares x 10 ADS
  rev25: 3720,  // FY2025A, reported in USD; revGrowth[0] = FY26 (consensus ~$4.7B), [1] = FY27 (~$5.63B)
  fcfMargin25: 0.31,  // FY2025 FCF $1,149M; TTM down to ~20% on Merus costs
  taxRate: 0.22,  // est.
  cash: 1510,
  debt: 5270,  // Merus acquisition financing (stockanalysis, Oct 2026)
  beta: 0.65,
  costDebt: 0.065,  // est.
  modelType: 'EPS_PE',
  baseEps: 1.3,  // FY26E adjusted USD per ADS, consensus Oct 26 2026 (range $1.17-1.69), down from $1.77 in FY25 on Merus costs; FY27E $1.87
  rsRating: 96,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',

  // Nine months 2026 (reported Nov 5, 2026), all USD, per ADS (1 share = 10 ADS)
  // Revenue $3,238M (+22%), of which royalties $2,699M (+22%). Operating profit
  // $986M (vs $1,007M); adjusted $1,108M. Opex +35% on the Merus acquisition and
  // late-stage trials. J&J DARZALEX sales $12,410M (+19%); EPKINLY $491M (+47%).
  // 2026 guidance maintained (figures not in the page read). Net debt ~$3.8B
  // after buying Merus. Stock up sharply over three months on pipeline news.

  analystConsensus: { rating: 'Strong Buy', targetLow: 33.5, targetMedian: 48.5, targetHigh: 60, numAnalysts: 12 },  // stockanalysis.com, Oct 26 2026, before the latest report. After it: average $53.50 (MarketBeat, Nov 20); rating not seen
  epsCagr: [6, 17, 25],  // Base: FY27 ~+44% consensus, then slowing as DARZALEX royalties near expiry; ~$2.85 in 2031
  exitPE: [12, 18, 22],  // ~41x FY26E and ~28x FY27E today; 18x for a pipeline business replacing an expiring royalty
  prob: [25, 50, 25],
  revGrowth: [
    [0.24, 0.13, 0.04, -0.04, -0.12],  // Bear: royalty erosion arrives before own products scale
    [0.26, 0.2, 0.1, 0.06, 0.02],  // FY26-27 at consensus
    [0.28, 0.24, 0.17, 0.14, 0.12],
  ],
  fcfMargin: [
    [0.18, 0.2, 0.18, 0.15, 0.12],
    [0.2, 0.23, 0.26, 0.27, 0.27],
    [0.21, 0.26, 0.31, 0.34, 0.36],
  ],
  exitMultiple: [8, 13, 16],
  desc: [
    'DARZALEX royalties start to fall away before the in-house cancer drugs are large enough to replace them, and the debt taken on for Merus limits flexibility. EPS grows about 6% a year from a depressed base and the multiple falls to 12x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Earnings recover in the next year as integration costs fade, and EPKINLY, petosemtamab and Rina-S grow into the gap left by maturing DARZALEX royalties. EPS compounds about 17% from a low base and the stock trades at 18x. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'Petosemtamab and Rina-S both become major cancer drugs that Genmab sells itself, so own-product profit outruns the royalty decline. EPS compounds about 25% and the market pays 22x for a proven oncology company. 5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
  ],
  termGrowth: [0.0, 0.02, 0.03],
  bbRate: [0, 0, 0],
  ebitdaProxy: [0.22, 0.36, 0.44],
  bullMaOptVal: false,
  burry: {
    sbc: 160,
    gaapNi: 729,
    buyback: 122,
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'SBC is ~22% of net income, ~1.5x amplified, and buybacks no longer cover it: ~35% estimated.',
  },
  debtSafety: {
    netDebt: 3760,
    ebitda: 1380,  // TTM
    capexToOcf: 0.02,
    interestCoverage: 5.0,
    altmanZ: 2.91,
    fy: 'TTM 2026',
    note: 'Net debt ~2.7x EBITDA after Merus. Interest cover just under 5x and Altman Z just under 3 make this RED by rule, though cash generation is strong.',
  },
});
