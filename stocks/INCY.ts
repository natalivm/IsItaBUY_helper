import { defineStock } from './defineStock';

export const INCY = defineStock({
  ticker: 'INCY',
  name: 'Incyte Corporation',
  sector: 'Biopharmaceuticals / Oncology & Dermatology',
  themeColor: '#00a3a1',
  currentPrice: 114.94,
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$100 - $157',  // stockanalysis.com analyst target range (Nov 6 2026)
  shares0: 203.2,
  rev25: 5140,         // FY2025A; revGrowth[0] = FY26 (net sales guide raised to $5.21-5.30B; total revenue consensus $6.05B incl. one-time CMS benefit), FY27E $6.31B
  fcfMargin25: 0.20,
  taxRate: 0.19,
  cash: 3850,          // cash + marketable securities at Sep 30 2026 (8-K), after paying for Vega
  debt: 32,            // finance leases only
  beta: 0.65,
  costDebt: 0.04,
  rsRating: 82,  // estimated by rs_rating.py, 2026-12-24 (IBD 91 on 2026-10-11)
  rsTrend: 'falling',
  aiImpact: 'NEUTRAL',
  ratingOverride: 'HOLD',  // Model screens BUY but the Jakafi loss-of-exclusivity overhang (~2028) caps the multiple and the Street is split (15 of 28 Hold). HOLD.
  // Q3 2026 UPDATE (Oct 29, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Total revenue $1,557M (+14%), net sales $1,316M (+14%). Jakafi $827M (+4%;
  // demand +12%, held back by pricing), Opzelura $255M (+36%; +21% pro forma),
  // hematology/oncology ~$235M (+38%). GAAP EPS -$3.86, non-GAAP -$3.60, on the
  // ~$1.23B Vega IPR&D charge; ex-Vega opex +12%. Cash + securities $3.85B.
  // FY26 GUIDE RAISED: net sales $5.21-5.30B, Opzelura $1.10-1.12B, hem/onc
  // $890-910M; Jakafi held at $3.22-3.27B.
  // Call: Jakafi XR only $15M (~3% share), aims to keep 10-30% of the franchise
  // through the 2029 transition; ex-Jakafi business targeted at $3-4B by 2030.
  // Povorcitinib HS: positive CHMP opinion, US decision Q1 2027; tafasitamab
  // first-line DLBCL decision also Q1 2027. Axatilimab data slid to Q1 2027 and
  // the Maestro-2 ovarian study was stopped. Bear point: XR uptake is slow.
  // Street (Nov 6): Buy (28; 14 Hold, 1 Sell), PT $100-157 (median $130);
  // FY26E rev $6.05B / EPS $3.46, FY27E $6.31B / $8.64.
  // Model: FY26 growth raised to match raised guide + royalties (9M revenue is
  // already $4.50B); base FY27 trimmed a point toward consensus; cash actual.
  // Sources: SEC 8-K; Benzinga and EarningsWhispers transcripts; stockanalysis.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Jul 28, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Total revenue $1.67B (+38%), net sales $1.49B (+40%; +17% ex one-time
  // $246M CMS-settlement benefit to Opzelura). Jakafi $817M (+7%); Opzelura
  // $204M underlying (+24%). FY26 net sales guide RAISED to $5.13-5.26B
  // (Opzelura $1.05-1.10B; Niktimvo, Monjuvi, Zynyz strong). Opex guide up
  // on the Vega Therapeutics acquisition (~$1.27B IPR&D charge in Q3 —
  // depresses FY26 EPS). Street: Buy (28; 15 Hold), PT $86-157 (median
  // $129); FY26E EPS $3.24 (IPR&D-hit), FY27E $8.73. Stock $112.79 (~13×
  // FY27E), up ~32% over 52 weeks.
  // ─────────────────────────────────────────────────────────────────────────


  analystConsensus: { rating: 'Buy', targetLow: 100, targetMedian: 130, targetHigh: 157, numAnalysts: 28 },  // stockanalysis.com (Nov 6 2026)
  revGrowth: [
    [0.16, 0.00, -0.08, -0.05, 0.00],   // Bear: FY26 near guide low end; Jakafi LOE bites hard from 2028
    [0.17, 0.04, 0.00, 0.03, 0.05],     // Base: FY26 ≈ raised guide mid + royalties (incl. one-time CMS benefit), then LOE trough
    [0.18, 0.10, 0.06, 0.08, 0.10],     // Bull: pipeline outruns the cliff
  ],
  fcfMargin: [
    [0.18, 0.16, 0.13, 0.13, 0.14],
    [0.20, 0.20, 0.20, 0.21, 0.22],
    [0.22, 0.23, 0.24, 0.25, 0.26],
  ],
  exitMultiple: [8, 11, 14],
  desc: [
    'Jakafi loss of exclusivity around 2028 bites hard: Jakafi XR, at only ~3% of the franchise in Q3 2026, fails to hold patients, generic ruxolitinib floods the market, and the pipeline fails to fill the gap. Revenue declines mid-single digits, FCF margin compresses toward 13%, and the market re-rates to a value-trap 8× EBITDA on a shrinking-franchise narrative. 5yr target {target} ({cagr} annualized).',
    'The newer products cushion the Jakafi cliff: Opzelura grew 36% in Q3 2026 and hematology/oncology 38%, guidance was raised again, and povorcitinib/oncology readouts offset the generic erosion. Revenue holds roughly flat through the LOE trough then resumes mid-single-digit growth. FCF margin stabilizes near 20%; an 11× EBITDA reflects a steady, cash-generative specialty pharma. 5yr target {target} ({cagr} annualized).',
    'Pipeline execution outruns the cliff — Opzelura grows well past the $1B it is guided to pass in 2026, Niktimvo/povorcitinib launches exceed expectations, and the oncology/MRGPRX2 programs deliver. Revenue compounds high-single to low-double digits, FCF margin pushes past 25%, and the debt-free balance sheet plus standing M&A optionality drive a re-rate to 14× EBITDA. 5yr target {target} ({cagr} annualized).',
  ],
  termGrowth: [0.01, 0.02, 0.025],
  bbRate: [0.005, 0.01, 0.02],
  ebitdaProxy: [0.24, 0.28, 0.32],
  burry: {
    sbc: 249,
    gaapNi: 1300,
    buyback: 0,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 25,
    overstatementSource: 'estimated',
    note: 'FY25 SBC $249.3M (10-K) on GAAP NI ~$1.3B = naive SBC/NI ~19%, typical for biopharma. Range-bound/down stock keeps the MTM amplifier low (~1.3×) → ~25%. No buyback offset in FY25 — the $2.0B/$1.67B Dutch-auction tender was a 2024 event; in 2025 cash built from $2.2B to $3.6B with no material repurchases. OK tier — owner profit ~75% of GAAP.',
  },
  debtSafety: {
    netDebt: -3818,        // Sep 30 2026 (8-K): $3.85B cash + securities − $32M finance leases, after the Vega deal
    ebitda: 1940,          // TTM EBITDA to Q2 2026, before the one-time Vega charge
    fy: 'Q3 2026',
    note: 'Net cash fortress — multi-billion cash/securities and essentially no debt even after the Vega acquisition. No leverage risk; balance sheet funds the Jakafi-cliff transition.',
  },
});
