import { defineStock } from './defineStock';

// All figures in USD on an ADR basis (1 NVO ADR = 1 ordinary B share).
// Novo Nordisk reports in DKK; DKK financials converted at ~6.6 DKK/USD (Q3 2026 update: EUR/USD ~1.13 and the DKK's ~7.46 euro peg).
export const NVO = defineStock({
  ticker: 'NVO',
  name: 'Novo Nordisk A/S',
  sector: 'Pharmaceuticals / GLP-1 & Obesity',
  themeColor: '#001f5b',
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  nextEarningsOn: '2027-02-03',  // company financial calendar (FY2026 results)
  currentPrice: 39.61,    // NVO ADR (~60% off the 2024 peak)
  fairPriceRange: '$39 - $64',  // stockanalysis.com analyst target range, Nov 2026
  shares0: 4470,          // ~4.47B shares (mkt cap $214.9B / $48.07)
  rev25: 48300,           // FY2025 revenue DKK 309,064M ≈ $48.3B (+6.4% YoY — sharp decel from +25%)
  fcfMargin25: 0.19,      // FY2025 FCF margin ~19% (DKK 58,962M FCF) — depressed by heavy capacity capex
  taxRate: 0.20,          // FY2025 effective tax ~19.6%
  cash: 7000,            // Sep 30 2026: DKK 46.4bn cash & marketable securities ≈ $7.0B @ 6.6
  debt: 20400,          // Sep 30 2026: DKK 134.5bn borrowings ≈ $20.4B @ 6.6 (Catalent acquisition + capacity build)
  beta: 0.7,
  costDebt: 0.04,
  modelType: 'EPS_PE',
  baseEps: 3.46,        // FY2026E USD EPS per ADR — stockanalysis consensus DKK 22.83 (Nov 2026, range 18.59-26.99) @ ~6.6 DKK/USD. 9M 2026 adj. EPS DKK 18.60. 2026 adj sales/OP guided −2% to +2% CER (raised from −6% to 0% at Q3). FY27E was DKK 21.94 before the print; no newer figure found. Prior: $3.32. FY2025 was ~$3.60 (DKK 23.03).
  rsRating: 54,         // IBD RS per user, 10/10/2026 (was 50 in Jun 2026)
  rsTrend: 'flat',      // Basing after a ~60% drawdown; recently above the 50-day but multi-year trend was down
  aiImpact: 'NEUTRAL',
  ratingOverride: 'HOLD',  // Model screens BUY (~11.5% CAGR) only because exit P/E 15x re-rates today's ~11.6x; narrative verdict is HOLD — EPS flat into 2027 (US Wegovy/Ozempic list price cut ~50%/~35% from Jan 2027), ziltivekimab ZEUS failed, Street consensus Hold with mean PT ~$46. Revisit when earnings growth resumes.

  // Q3 2026 UPDATE (Nov 4, 2026) — figures DKK
  // ─────────────────────────────────────────────────────────────────────────
  // Outlook raised again, on the Wegovy pill. Q3 sales 79.2bn (+4% CER);
  // adj. operating profit 31.7bn (+27% CER); reported op profit 23.0bn (-9%)
  // after 8.7bn of impairments (4.6bn ziltivekimab, 4.1bn manufacturing right-
  // sizing). Adj. EPS 5.79 (-12%), reported 3.79; 9M adj. EPS 18.60 (-3%).
  // Wegovy PILL 5.4bn (3.2bn in Q2); Wegovy injection 20.4bn (-2%); Ozempic
  // 29.7bn (-5%, back to decline). 9M FCF 83.8bn. Borrowings 134.5bn vs 46.4bn
  // cash & securities (net ~88bn ≈ $13.3B). 11.6bn of the 15bn buyback done.
  // OUTLOOK: 2026 adj. sales & adj. op profit -2% to +2% CER (from -6% to 0%),
  // FCF 60-70bn (from 45-55bn), capex ~50bn (from ~55bn).
  // 2027: US list prices of Wegovy and Ozempic fall to $675 on Jan 1 (~50% /
  // ~35%), a stated 2027 cash-flow hit. ZEUS and HERMES (ziltivekimab) both
  // missed. CagriSema (21% weight loss in REDEFINE 9) since FDA-approved in Dec
  // as Glemway, US launch Jan 2027; 25 mg Ozempic pill also approved.
  // Street: Hold (13), PT $39-64 (median $43.69); FY26E EPS DKK 22.83.
  // MODEL: baseEps 3.32 → 3.46; epsCagr cut 1pt each so FY31 EPS is unchanged:
  // a better 2026 raises the base the 2027 price cut lands on, not the end point.
  // FY26 revGrowth to the new guide. exitPE / prob held.
  // Sources: company 6-K (Nov 4); stockanalysis.com (Nov 2026; Glemway news); Motley Fool transcript.
  // CALL (full transcript): no 2027 guide, but the CEO kept the 2030 ambition of mid-single-
  // digit yearly sales growth. For 2027 he listed the pill, the Medicare bridge and launches
  // as positives; against them, patent losses abroad, China and less favorable gross-to-net.
  // US head: Ozempic prices erode 10-15% a year, Wegovy fell 30-35% in Q3. The pill goes
  // from 7 markets to 20+ by mid-2027. The CFO leaves at year-end (Fierce Pharma).
  // Bear point: without the bridge program the US obesity market was roughly flat from May
  // to October.
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Aug 5, 2026) — figures DKK
  // ─────────────────────────────────────────────────────────────────────────
  // Underlying stabilization, headline noise. Q2 reported sales DKK 78.5bn
  // (+2% DKK, +3% CER); adjusted sales +7% CER; adjusted op profit DKK 33.4bn
  // (+11% CER). H1 adjusted sales +2% CER, adj. op profit +2% CER (H1
  // reported figures inflated by a DKK 26.8bn US 340B provision reversal in
  // Q1). Q2 reported op profit -19% on DKK 6.3bn pipeline impairments (4.0bn
  // monlunabant). Q2 EPS DKK 4.75 (adj. 6.18); H1 adj. EPS 12.81. Wegovy
  // injection Q2 19.5bn (+1%); Wegovy PILL Q2 3.2bn (H1 5.5bn) — >5M scripts,
  // ~265K/week, #1 in branded US obesity new-patient starts; Wegovy HD (7.2mg)
  // rolling out. Ozempic Q2 31.4bn (+5% CER) — back to growth. H1 FCF 55.3bn.
  // Borrowings ~140bn vs cash ~45bn (net ~95bn ≈ $14.6B). Buyback: 15bn 2026
  // programme (7.5bn spent by Aug 3). Interim dividend DKK 3.75.
  // OUTLOOK RAISED: 2026 adj. sales & adj. op profit 0% to -6% CER (from -4%
  // to -12%), FCF 45-55bn (from 36-46bn), capex ~55bn. NEGATIVES: from Jan 1
  // 2027 US list price of Wegovy & Ozempic cut to $675 (~50% / ~35%) under
  // MFN — hits 2027 cash flow; ZEUS (ziltivekimab CVOT) MISSED its primary
  // endpoint (more impairment likely Q3); CagriSema non-inferior to
  // tirzepatide on weight but not HbA1c in REIMAGINE 4, high-dose REDEFINE
  // readout H1 2028. Street: Hold, PT $40-62 (mean $46); FY27E EPS ~flat.
  // Net: 2026 trough is shallower than feared, but 2027 is a reset year too.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Hold', targetLow: 39.39, targetMedian: 43.69, targetHigh: 64.01, numAnalysts: 13 },  // stockanalysis.com, Nov 2026

  epsCagr: [-1, 5, 11],  // Q3 2026: -1pt each, offsetting the higher FY26 base (FY31 EPS unchanged). Q2 2026: all trimmed 2pts — FY27E EPS ~flat (+2%) as the Jan 2027 MFN list-price cut lands, so the recovery starts a year later
  exitPE: [11, 15, 20],
  prob: [30, 45, 25],

  revGrowth: [
    [-0.02, -0.08, -0.03, 0.01, 0.02],   // Bear: 2026 at bottom of the -2% to +2% guide; 2027 MFN list-price cut + patent expiry + Lilly erode the franchise
    [0.00, -0.01, 0.04, 0.06, 0.06],     // Base: 2026 at guide midpoint, 2027 slightly down on MFN reset, then oral/pipeline recovery
    [0.02, 0.03, 0.10, 0.11, 0.09],     // Bull: oral obesity volume outruns the 2027 price reset, share defended
  ],
  fcfMargin: [
    [0.18, 0.19, 0.20, 0.22, 0.24],       // Bear: pricing pressure + elevated capex
    [0.20, 0.24, 0.28, 0.30, 0.32],       // Base: capex normalizes, margins recover
    [0.22, 0.28, 0.32, 0.35, 0.37],       // Bull: operating leverage on reaccelerating revenue
  ],
  exitMultiple: [11, 15, 19],
  termGrowth: [0.015, 0.02, 0.025],
  bbRate: [0.005, 0.01, 0.015],
  ebitdaProxy: [0.40, 0.45, 0.50],
  bullMaOptVal: false,

  desc: [
    'EPS keeps sliding as US "Most Favoured Nations" pricing, international semaglutide patent expiry, and Lilly competition erode the franchise; oral Wegovy underwhelms. ' +
      'EPS slips ~1% a year from the FY2026E $3.46 base and the market values NVO as an ex-growth pharma at ~11x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 30%.',
    '2026-27 is the earnings trough (2026 guide raised again at Q3, to -2% to +2%, then the Jan 2027 US list-price cut). The record Wegovy-pill launch, the newly approved Glemway (CagriSema) and the rest of the pipeline then modestly reaccelerate growth as capacity capex normalizes and margins recover, while MFN pricing and Ozempic share loss cap the pace. ' +
      'EPS compounds ~5% from the $3.46 base while the multiple normalizes toward ~15x. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. A cheap, dominant franchise — but the recovery is gradual and the patent cliff caps the multiple.',
    'The blockbuster oral Wegovy pill (millions of scripts, accelerating, ~60% NBRx share) plus Glemway (CagriSema), amycretin/zenagamtide and Wegovy HD reignite double-digit growth, NVO defends share against Lilly, and the obesity TAM expands faster than expected. ' +
      'EPS compounds ~11% from the $3.46 base and the market re-rates toward ~20x off a washed-out base. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
  ],

  thesis: [
    'Bear mechanics: the GLP-1 franchise faces a triple squeeze — US MFN drug pricing, semaglutide patent expiry (international now, US ~2032), and Lilly\'s higher-efficacy tirzepatide taking share. ' +
      '2026 underlying growth is roughly flat and the 2027 MFN list-price cut is locked in. If oral Wegovy and the pipeline disappoint, NVO becomes a melting ice cube. ' +
      'At {spot} it screens cheap, but a value trap with eroding earnings has no floor on the multiple.',
    'After a ~60% drawdown from its 2024 highs, NVO trades at a multi-year-low multiple with 2026-27 as the earnings trough. The franchise is still dominant, FCF is prodigious, the balance sheet is strong, and the record oral-Wegovy launch plus a deep pipeline offer a credible path back to growth. ' +
      'But earnings are flat into 2027 as the MFN list-price cut lands, ziltivekimab failed, the US patent cliff (~2032) caps the upside, Lilly has the momentum in injectables, and relative strength is weak. The risk/reward is balanced — a cheap, high-quality franchise where the recovery is real but gradual. ' +
      'Verdict: HOLD — own the recovery optionality, but earnings have to stop falling first.',
    'The bull case: obesity is one of the largest TAMs in pharma and still under-penetrated. If oral Wegovy, Glemway and amycretin reignite growth and NVO defends share, the depressed multiple re-rates sharply off a low base — meaningful upside from {spot}. ' +
      'The risks are Lilly\'s lead and the patent cliff. Probability 25% — real optionality at a washed-out valuation, with execution and pricing as the swing factors.',
  ],

  burry: {
    sbc: 224,
    gaapNi: 16005,
    buyback: 217,
    epsBasis: 'GAAP',
    fy: 'FY25',
    overstatementPct: 5,
    overstatementSource: 'estimated',
    note: 'Pristine. FY25 stock-based comp only ~$224M (DKK 1,435M) vs ~$16B GAAP NI = ~1.4% naive — European comp culture keeps SBC minimal. The stock is DOWN ~60% from 2024 highs, so the MTM amplifier works the other way (grants are not deep-in-the-money). Owner earnings ≈ GAAP earnings. NVO buys back stock and pays a large dividend (~50% payout), though FY25 repurchases were trimmed to fund capex/Catalent. Figures converted from DKK; pct estimated.',
  },

  debtSafety: {
    netDebt: 13350,        // Sep 30 2026: DKK 134.5bn borrowings − 46.4bn cash & securities ≈ DKK 88bn @ 6.6
    ebitda: 24000,
    fy: 'Q3 2026',
    note: 'GREEN. Net debt ~$13.3B at Sep 30 2026 (DKK ~88bn, down from ~95bn in June) vs EBITDA ~$24B => leverage ~0.6x. IBD shows Debt/Equity ~0%. Backed by prodigious cash generation; the only near-term FCF drag is elevated capacity capex, which is now being reduced. Figures converted from DKK.',
  },
});
