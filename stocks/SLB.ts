import { defineStock } from './defineStock';

export const SLB = defineStock({
  ticker: 'SLB',
  name: 'SLB',
  sector: 'Oilfield Services & Equipment',
  themeColor: '#0014dc',
  updatedOn: '12/24',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 47.03,
  fairPriceRange: '$44 - $71',  // stockanalysis, Dec 18 2026; average $61.76
  shares0: 1480,  // stockanalysis, Nov 2026
  rev25: 35710,  // FY2025; revGrowth[0] = FY26 (consensus $37.1B)
  fcfMargin25: 0.11,
  taxRate: 0.2,
  cash: 3600,  // Sep 30 2026
  debt: 12810,
  beta: 0.79,
  costDebt: 0.045,  // est.
  modelType: 'EPS_PE',
  baseEps: 2.44,  // FY2026E adjusted EPS consensus (range $2.30-2.56), a down year from $2.93 in FY25, so not normalized further. FY27 consensus not found; forward P/E of 15.8 implies ~$2.89 NTM
  rsRating: 79,  // ESTIMATED 12/25/2026 from candles, replace with IBD's number
  rsTrend: 'flat',
  aiImpact: 'NEUTRAL',
  analystConsensus: { rating: 'Buy', targetLow: 44, targetMedian: 63, targetHigh: 71, numAnalysts: 30 },  // stockanalysis, Dec 18 2026

  // Q3 2026 (reported Oct 23, 2026)
  // Revenue $9.45B (+5% QoQ, +6% YoY, helped by ChampionX). Adjusted EPS $0.64 vs $0.55
  // in Q2 and $0.69 a year ago; GAAP $0.49 after a $0.12 pension settlement and $0.03
  // of merger costs. EBITDA margin 21.9% (-121 bps YoY).
  // Production Systems $4.0B (+15% YoY, 16.1% margin), Well Construction $2.9B (-3%,
  // 16.4%), Reservoir Performance $1.6B (-3%, 16.3%), Digital $0.69B (+5%, 28.0%).
  // Data center revenue +76%. North America +24% (+13% pro forma), Middle East & Asia
  // -6% YoY but +9% QoQ. FCF $828M, buybacks $656M, net debt $9.2B.
  // CALL: Q4 revenue ~$10B with EBITDA margin up 100-150 bps, Middle East flat at
  // ~$1.9B. 2026 capex ~$2.5B, buybacks ~$2.4B. 2027: market activity up mid-single
  // digits, SLB ahead of it, Middle East recovery extra. Data centers pass a $1B run
  // rate by year-end, over $2B at the end of 2027, but do not lift margins yet.
  // Pending: Kelvion (cooling), ~$3.4B cash plus ~$0.7B of debt, closing 1H 2027.
  // Bear point: core drilling lines shrank and margins fell on the year; growth came
  // from an acquisition and data centers, with pricing pressure on large tenders.
  // The guide fits the $2.44 FY26 consensus, so the model is unchanged.
  // TTM: revenue $36.9B, net income $3.10B, EBITDA $7.39B, FCF $4.10B.
  // Sources: company press release (Finviz), call transcript (The Singju Post).

  epsCagr: [3, 11, 16],  // Base: rebound toward ~$2.85 in FY27, then ~10% a year, in line with the 6.7% 3-year forecast measured from FY25
  exitPE: [12, 16, 19],  // 16 = close to the current forward multiple
  prob: [25, 50, 25],

  revGrowth: [
    [0.03, 0.0, 0.01, 0.02, 0.02],
    [0.04, 0.06, 0.06, 0.05, 0.05],
    [0.04, 0.1, 0.09, 0.08, 0.07],
  ],
  fcfMargin: [
    [0.09, 0.08, 0.08, 0.08, 0.08],
    [0.11, 0.11, 0.12, 0.12, 0.12],
    [0.12, 0.13, 0.14, 0.14, 0.14],
  ],
  exitMultiple: [6, 8.5, 10.5],
  ebitdaProxy: [0.18, 0.22, 0.25],

  desc: [
    'Oil falls back, producers cut budgets and the rebound in the Middle East and deepwater stalls. EPS grows only ~3% from a weak 2026 and the multiple drops to 12x. 5yr target {target} ({cagr} annualized before the dividend).',
    'Management sees market activity up mid-single digits in 2027, with a Middle East recovery as extra. International and deepwater work recovers, and ChampionX adds steadier production revenue. EPS compounds at ~11% from a low 2026 base with a 16x multiple. 5yr target {target} ({cagr} annualized before the dividend).',
    'High oil prices start a long spending cycle abroad, while digital and data-center equipment sales grow quickly at good margins. EPS compounds at ~16% and earns 19x. 5yr target {target} ({cagr} annualized before the dividend).',
  ],

  bullMaOptVal: false,

  burry: {
    sbc: 350,
    gaapNi: 3100,
    buyback: 2400,  // 2026 guide; $1,760M in the first nine months
    epsBasis: 'NON_GAAP',
    fy: 'TTM Q3 2026',
    overstatementPct: 10,
    overstatementSource: 'estimated',
    note: 'SBC is est. (figure not found). The share count rose ~6% over the year. Adjusted EPS runs above GAAP because merger and restructuring charges are excluded.',
  },
  debtSafety: {
    netDebt: 9210,
    ebitda: 7390,
    fy: 'TTM Q3 2026',
    note: 'About 1.2x net debt to EBITDA with ~10x interest coverage. The pending Kelvion purchase would add about $4B and take that to roughly 1.8x.',
  },
});
