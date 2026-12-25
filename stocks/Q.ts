import { defineStock } from './defineStock';

export const Q = defineStock({
  ticker: 'Q',
  name: 'Qnity Electronics, Inc.',
  sector: 'Specialty Materials / Semiconductor & Electronics',
  themeColor: '#00857c',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  currentPrice: 107.67,   // 52wk range ~$70-$177; DuPont electronics spin-off, listed Nov 2025
  fairPriceRange: '$164.78 avg',  // MarketBeat, Dec 9 2026
  shares0: 209,           // ~209.6M shares (1 Qnity per 2 DuPont); mkt cap ~$33B
  rev25: 4754,            // FY2025 revenue $4,754M (+9.7% YoY); FY26 guide $5.77-5.83B (+22% at midpoint)
  fcfMargin25: 0.15,      // FY2025 FCF margin ~14.9% (FCF $706M); FY26 guide $800-900M adj. FCF is ~14.7%
  taxRate: 0.22,          // FY2026E effective tax ~22.2% (TIKR), trending toward ~20.5% by FY30
  cash: 1124,            // Sep 30 2026 cash & equivalents
  debt: 4019,            // Sep 30 2026: $3,996M long-term + $23M short-term
  beta: 1.2,
  costDebt: 0.05,
  modelType: 'EPS_PE',
  baseEps: 5.00,          // FY2026E adjusted EPS = guide midpoint $4.95-5.05 (raised at Q3 2026 from $4.40-4.60). Q3 adj EPS $1.46 (+55%), Q2 $1.19, Q1 $1.08. Prior: $4.50 (Q2 guide mid).
  rsRating: 56,           // IBD RS per user, 10/10/2026 (was 84) — stock drifted ~$131 → $117-132 range since July despite the guide raise
  rsTrend: 'falling',
  aiImpact: 'TAILWIND',
  ratingOverride: 'BUY',  // Post-Q2 2026 the base case is ~13.2% CAGR — a hair over the 13% soft STRONG-BUY line (TAILWIND boost), so the model would flip BUY↔STRONG BUY on small price moves. BUY is the real read: valuation de-rated to ~28× FY26E on a big guide raise, but semi-materials are cyclical and RS has cooled (84→56).

  // Q3 2026 UPDATE (Nov 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Net sales $1.556B (+22%, organic +22%). Semiconductor Technologies $797M
  // (+15%), Interconnect Solutions $759M (+30%). GM 47.8% (45.1%). Adj. op EBITDA
  // $503M (32.3% margin). Adj. EPS $1.46 (+55%); GAAP EPS $0.87 (-14%). Adj. FCF
  // $320M. Cash $1.12B vs ~$4.0B debt. FY26 GUIDE RAISED: net sales $5.77-5.83B
  // (from $5.55-5.65B), adj. op EBITDA $1.785-1.805B, adj. EPS $4.95-5.05 (from
  // $4.40-4.60), adj. FCF $800-900M (from $600-700M). BEAR POINT: the guide
  // implies Q4 adj. EPS of ~$1.27, down from Q3; GAAP earnings fell; stock
  // dropped ~7% the next day.
  // CALL (transcript read): Ken Rizvi joined as permanent CFO; advanced packaging,
  // thermal and AI PCB (~30% of Interconnect) grew over 50%; net leverage ~1.7x.
  // No formal 2027 guide yet; working assumption is wafer-start growth similar to
  // 2026 (high-single to low-double digits). Path to 50%+ gross margin over time.
  // Analysts pressed on consumer electronics and data-center project delays.
  // MODEL: baseEps $4.50 -> $5.00 (guide midpoint, same method as before);
  // epsCagr cut 1 pt in each case so the jump is not counted twice; FY26 revenue
  // and FCF margin set to the new guide. Post-print consensus not found (newest
  // page is Oct 15); analyst target below is the MarketBeat average of Dec 9.
  // Sources: Qnity press release (Business Wire / Morningstar); Webull
  // transcript.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 4, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Big beat-and-raise. Net sales $1.429B (+22%, organic +22%) vs ~$1.36B
  // consensus. Semiconductor Technologies $744M (+17% organic); Interconnect
  // Solutions $685M (+28% organic). Adj. op EBITDA $431M (+24%, 30.2%
  // margin). Adj. EPS $1.19 (+53%) vs $1.07 consensus; GAAP EPS $0.59. Adj.
  // FCF $259M. Cash $961M vs ~$4.0B debt (net ~$3.06B, ~1.8× FY26E EBITDA).
  // H1: $50M buybacks, $34M dividends. Interim CFO still in place.
  // FY26 GUIDE RAISED: net sales $5.55-5.65B (from $5.225-5.375B, ~+18%),
  // adj. op EBITDA $1.675-1.725B, adj. EPS $4.40-4.60 (from $3.80-4.14), adj.
  // FCF $600-700M. CEO: "shrink and stack" adding materials intensity; AI,
  // HPC and connectivity reshaping demand. Street: Strong Buy (8), PT
  // $150-189 (median $177.5); FY27E rev $6.30B, EPS $5.38. Yet the stock is
  // ~flat since July (~$127) — now ~28× FY26E / ~24× FY27E, down from ~40×.
  // Net: fundamentals and valuation both improved; verdict HOLD → BUY.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetAvg: 164.78, asOf: 'Dec 9, 2026' },  // MarketBeat, after the latest report. Before it: $150-189, median $177.50 (Oct 1)

  epsCagr: [8, 14, 20],   // Q3 2026: each cut 1 pt, since the FY26 base rose 11% and part of that growth is now in the base. Base toward the TIKR ~14% FY26-30 adj-EPS path; bull captures content/share-gain upside
  exitPE: [18, 26, 34],
  prob: [30, 45, 25],

  revGrowth: [
    [0.21, 0.04, 0.04, 0.04, 0.03],   // Bear: FY26 at the low end of the raised guide (was 0.15); then chip-capex downturn slows materials demand
    [0.22, 0.12, 0.10, 0.09, 0.09],   // Base: FY26 guide midpoint $5.80B (was 0.18), then decelerating
    [0.21, 0.16, 0.14, 0.12, 0.11],   // Bull: AI leading-edge + packaging super-cycle
  ],
  fcfMargin: [
    [0.14, 0.11, 0.12, 0.13, 0.13],
    [0.145, 0.14, 0.15, 0.15, 0.16],  // FY26 from the raised $800-900M adj. FCF guide (was 0.10)
    [0.145, 0.16, 0.18, 0.19, 0.20],
  ],
  exitMultiple: [14, 20, 26],
  termGrowth: [0.02, 0.03, 0.035],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.28, 0.31, 0.34],
  bullMaOptVal: false,

  desc: [
    'A semiconductor capex downturn slows materials demand; volumes and pricing soften and the spin-off premium fades. EPS compounds only ~8% from the FY2026E $5.00 base and the market reprices Qnity as a cyclical materials supplier at ~18x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 30%.',
    'Qnity delivers mid-teens earnings growth as the "shrink-to-stack" shift lifts materials intensity and Interconnect Solutions (advanced packaging, thermal, AI PCBs) drives the fastest, highest-margin growth, with operating leverage as the standalone cost base matures. Q3 2026 sales grew 22% and the full-year EPS guide rose to about $5.00. EPS compounds ~14% from that base at a ~26x exit multiple. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. A high-quality semi-materials compounder at a now-reasonable multiple.',
    'AI-driven demand for advanced materials and packaging compounds faster than expected; Qnity wins content and share across logic and memory roadmaps and expands margins on a sharpened cost base. EPS compounds ~20% from the $5.00 base and the market awards a premium ~34x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
  ],

  thesis: [
    'Bear mechanics: semiconductor materials demand is ultimately cyclical, tied to fab utilization and chip capex. As a fresh spin-off with a short track record, a newly appointed CFO and elevated growth capex, Qnity could disappoint on free cash flow, and a chip-capex or memory air-pocket would hit volumes and mix. ' +
      'The {spot} entry assumes the cycle holds.',
    'The franchise is genuinely strong: Qnity is the only end-to-end materials pure-play — pattern, polish, protect, connect — and the move from shrink to stack multiplies its content per device, with NVIDIA and Apple now pulling it into design early. Interconnect (advanced packaging, thermal, AI PCBs) is a structural upgrade, the fastest-growing and highest-margin part of the book, and data center is already ~20% of the mix. ' +
      'Valuation was the catch early in the year; after two large guide raises (FY26 EPS now $4.95-5.05) and a lower share price, {spot} is a much smaller multiple of earnings growing in the mid-teens. Verdict: BUY — quality at a fair price, sized for semiconductor cyclicality.',
    'The bull case: advanced packaging, thermal and AI PCBs become a durable AI-driven growth engine, Qnity gains content and share as a focused standalone, and the market keeps paying a premium for the semi-materials "arms dealer" that touches the whole stack. ' +
      '{target} is achievable if the cycle stays strong and execution is clean. Probability 25% — high quality, but cyclical and richly priced.',
  ],

  burry: {
    sbc: 20,
    gaapNi: 692,
    buyback: 30,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Pristine. FY2025 GAAP stock-comp was just $20M vs $692M GAAP NI = ~2.9% naive (TIKR). Buybacks (~$30M, to offset dilution) exceed SBC, so net dilution is slightly negative, and the short trading history limits MTM amplification. Genuinely minimal comp — an industrial-heritage (DuPont) cost structure, not a tech-style SBC machine.',
  },

  debtSafety: {
    netDebt: 2895,         // Sep 30 2026: ~$4.02B debt − $1.12B cash
    ebitda: 1795,          // FY26E adj. op EBITDA guide midpoint ($1.785-1.805B, raised at Q3)
    fy: 'FY26E',
    note: 'GREEN. Net debt ~$2.9B vs raised FY2026E EBITDA guidance midpoint ~$1.80B => ~1.6x (was ~1.8x at Q2). De-levering on strong free cash flow (FY26 adj. FCF guide $800-900M) and ~15x+ interest coverage. The real risk is semiconductor cyclicality, not leverage.',
  },
});
