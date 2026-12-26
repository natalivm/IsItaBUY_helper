import { defineStock } from './defineStock';

export const MNST = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  ticker: 'MNST',
  name: 'Monster Beverage Corp',
  sector: 'Consumer Staples / Beverages',
  themeColor: '#22c55e',
  currentPrice: 44.52,
  fairPriceRange: '$37 - $57',  // stockanalysis.com analyst target range (Dec 8 2026)
  // 2-for-1 split effective Aug 11 2026 — shares were NOT adjusted before this review (967M → 1,960M);
  // the price had already halved, so the model was double-counting upside.
  shares0: 1957,       // outstanding Sep 30 2026 (8-K)
  rev25: 8290,         // FY2025A $8.29B; revGrowth[0] = FY26 (consensus $9.9B, +19%), FY27E was $10.66B on Oct 5
  fcfMargin25: 0.215,
  taxRate: 0.22,
  cash: 3710,          // Sep 30 2026 cash + short-term investments (8-K); a further $0.93B of long-term investments is excluded
  debt: 0,             // no borrowings on the Sep 30 2026 balance sheet
  beta: 0.85,
  costDebt: 0.04,
  rsRating: 86,  // estimated by rs_rating.py, 2026-12-24 (IBD 89 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Nov 5, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Sales strong, margins down. Net sales $2.56B (+16.7%, +16.3% FX-adjusted;
  // Q2 was +20.2%). Monster Energy +17.1%, Strategic Brands +19.8%, Alcohol
  // -13.6%. International +28.1% to ~47% of sales (LatAm +49%, EMEA +25%,
  // APAC +12%). Gross margin 54.7% vs 55.7% on aluminum cans, mix and
  // freight-in. Operating expenses rose to 26.6% of sales, incl. a $19.9M
  // impairment and $14.7M of digital-transformation cost, so operating income
  // grew only 6.4%. EPS $0.29 (+7.8%), adj. $0.30 (+8.5%). Buyback ~$100M,
  // $800M left. CALL (full transcript): October sales ex-alcohol +11.6% with
  // one fewer selling day; US price increases took effect Nov 1; aluminum
  // costs seen rising modestly through at least Q1 2027; no Q4 margin guide
  // ('we bank dollars, we don't bank percentages'); management conceded 2026
  // may have had too much innovation. BEAR POINT: profit is now growing at
  // half the pace of sales. Street (Dec 8): Buy (26), PT $37-57 (median
  // $50.50); FY26E rev $9.9B, EPS $1.15. MODEL: FY26 growth raised in every
  // scenario (base 17% to 19%) because nine months are in at +20.9%; later
  // years and FCF margins unchanged; cash and shares refreshed. Sources: 8-K
  // press release, roic.ai transcript, stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 6, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales $2.54B (+20.2%; +17.9% FX-neutral), GM 55.9% (+20bp; pricing
  // and mix offset aluminum/freight), EPS $0.59 (+19%), adj. $0.60 (+15%;
  // beat). International +34.6% (~46% of sales). Monster Energy segment
  // +21.6%; Alcohol Brands −15%. Marketing spend up (selling 10.6% of
  // sales). 2-for-1 split effective Aug 11 2026. Street: Buy (25), PT
  // $35-57 (median $50); FY26E rev $9.73B / EPS $1.15, FY27E $10.66B /
  // $1.31. Stock $43.64 (~38× FY26E), up ~27% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetLow: 37, targetMedian: 50.5, targetHigh: 57, numAnalysts: 26 },  // stockanalysis.com (Dec 8 2026)
  revGrowth: [
    [0.18, 0.06, 0.06, 0.05, 0.05],   // Bear: FY26 ~locked by 9M +20.9% (15→18% at Q3), then category maturation
    [0.19, 0.09, 0.09, 0.09, 0.08],   // Base: FY26 ≈ $9.9B consensus (17→19% at Q3), steady HSD
    [0.20, 0.12, 0.11, 0.11, 0.10],   // Bull (19→20% at Q3): international + foodservice accelerate
  ],
  fcfMargin: [
    [0.20, 0.20, 0.19, 0.19, 0.19],
    [0.215, 0.215, 0.22, 0.22, 0.22],
    [0.23, 0.24, 0.24, 0.25, 0.25],
  ],
  exitMultiple: [18, 22, 28],
  desc: [
    'Category maturation, GLP-1 behavioral shifts and competition slow growth to mid-single digits; international mix drags margins and the multiple compresses sharply from today\'s high-30s P/E. 5yr target {target} ({cagr} annualized).',
    'Steady execution as a quality compounder: high-single-digit revenue growth after a ~19% FY26, stable high-20s to low-30s EBIT margins and low-teens EPS growth. Q3 2026 sales rose ~17% but operating income only ~6% on aluminum, freight and marketing; international and zero-sugar tailwinds offset gradual P/E compression. 5yr target {target} ({cagr} annualized).',
    'International runway accelerates, foodservice penetration expands and zero-sugar margins lift profitability; the market keeps paying a premium-compounder multiple. 5yr target {target} ({cagr} annualized).',
  ],
  thesis: [
    'At {spot} against FY26E EPS of about $1.15, any growth stall or margin miss triggers a de-rating. Gross margin already slipped to 54.7% in Q3 and aluminum costs are still rising. GLP-1 and functional-beverage competition remain structural overhangs.',
    'Q3 2026 delivered ~17% sales growth with international +28%, but costs held adjusted EPS growth to ~8%. The business is executing; valuation is the limiter — returns roughly track low-teens EPS growth minus some multiple compression.',
    'Structural compounder with under-modeled levers: foodservice penetration, an emerging-market affordable-energy engine and a deepening Coca-Cola relationship. Sustained margin expansion and mid-teens EPS growth would justify a premium multiple for years.',
  ],

  termGrowth: [0.02, 0.025, 0.03],

  bbRate: [0.01, 0.02, 0.03],
  ebitdaProxy: [0.28, 0.32, 0.38],
  bullMaOptVal: 83.6 * 967 * 0.05,

  driverOverrides: [   // base entry carries no revPrem/fcfUplift premium (removed Oct 2026 — the base view lives in revGrowth/fcfMargin)
    {},
    {},
    {
      revPrem: [0.01, 0.015, 0.015, 0.015, 0.015],
      fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.02],
    },
  ],

  debtSafety: {
    netDebt: -3710,        // Sep 30 2026 (8-K): cash + short-term investments, no borrowings
    ebitda: 2930,          // TTM EBITDA
    fy: 'Q3 2026',
    note: 'Net cash ~$3.7B plus ~$0.9B of long-term investments, debt-free. Step 1 GREEN.',
  },
});
