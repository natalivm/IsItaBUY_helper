import { defineStock } from './defineStock';

export const PAAS = defineStock({
  updatedOn: '12/25',
  ticker: 'PAAS',
  name: 'Pan American Silver Corp',
  sector: 'Precious Metals Mining · Silver & Gold',
  themeColor: '#94A3B8',
  currentPrice: 33.92,
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  fairPriceRange: '$67.71 avg',  // 8 analysts, MarketBeat, Dec 23 2026; the last full range was $51-80 on Oct 14, before Q3 (a different analyst set)
  shares0: 412.3,     // outstanding at Sep 30 2026 (Q3 release) — buybacks
  rev25: 3620,        // FY2025A; revGrowth[0] = FY26 (consensus $4.5B, +24%), FY27E $4.80B (+7%, Sep 2026)
  fcfMargin25: 0.331,
  taxRate: 0.20,
  cash: 1900,         // Sep 30 2026, cash + short-term investments (Q3 release)
  debt: 841,          // Jun 2026 (stockanalysis); the Q3 release gives no debt figure
  beta: 1.20,
  costDebt: 0.05,

  modelType: 'EPS_PE',
  baseEps: 3.13,      // FY26E EPS consensus after Q3 (MarketBeat, Dec 23 2026), the low end of the Oct range ($3.13-3.55, average $3.35); FY25A ~$2.54

  rsRating: 46,  // estimated by rs_rating.py, 2026-12-24 (IBD 78 on 2026-10-11)
  rsTrend: 'rising',
  aiImpact: 'NEUTRAL',
  // Q3 2026 UPDATE (Nov 4, 2026; call Nov 5)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1,006M (vs $855M), net earnings $357M ($0.86), adj. EPS $0.69
  // (vs $0.48). Attributable FCF $377M (vs $256M). Realized silver $63.74/oz
  // and gold $4,267/oz. Silver 6.07Moz at AISC $11.21; gold 167.9koz at AISC
  // $2,281 (vs $1,697). Cash + ST investments $1.9B, liquidity $3.4B; $701M
  // returned YTD (9.6M shares cancelled); dividend raised to $0.185/quarter.
  // GUIDE: silver 25-27Moz held but at the LOW end; gold CUT to 660-680koz
  // (from 700-750) and gold AISC RAISED to $2,000-2,150 (from $1,700-1,850).
  // Call: a regulator found ventilation and egress gaps at Jacobina, with drag
  // into early 2027 still being assessed (2027 outlook due early January); El
  // Penon stopes less continuous than modelled; wages and fuel up; no Escobal
  // date. The bear point is gold volume and cost, not the balance sheet.
  // Street after the print (Dec 23): 3 Buy / 5 Hold, average target $67.71, FY26E
  // EPS $3.13 (was $3.35 on Oct 14, before the gold cut). National Bank models
  // only ~$1.91 for 2027 (sum of its quarters), then $4.41 for FY28.
  // Model: baseEps cut to $3.13; growth and multiples unchanged.
  // Sources: SEC 6-K release; roic.ai transcript; MarketBeat; stockanalysis.com.
  // ─────────────────────────────────────────────────────────────────────────
  // Q2 2026 UPDATE (Aug 12, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Attributable FCF $344M; attributable silver output 6.5Moz (high end of
  // guidance); record $300M returned via dividends + buybacks. Cash and
  // investments $1.8B; revolver enlarged to $1.5B (+$750M accordion).
  // Street: Buy (9), PT $51-94 (median $57); FY26E rev $4.50B / EPS $3.67,
  // FY27E $4.80B / $4.75. Stock $46.27 (~12.6× FY26E), up ~16% over 52
  // weeks; TTM FCF $1.3B. Fully unhedged to silver and gold prices.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [-10, 6, 15],   // From the FY26E $3.13 base at high metal prices (path unchanged from Oct 2026)
  exitPE: [12, 15, 20],    // Miner multiples: trough / mid-cycle / bull-market premium (was [14,17,22])
  prob: [30, 40, 30],


  analystConsensus: { rating: 'Hold', targetAvg: 67.71, numAnalysts: 8, asOf: 'Dec 23, 2026' },  // MarketBeat, after the latest report. Before it: $51-80, median $57
  revGrowth: [
    [0.20, -0.15, -0.08, 0.00, 0.02],  // Bear: FY26 near consensus, then silver corrects
    [0.24, 0.06, 0.03, 0.03, 0.03],    // Base: FY26 ≈ $4.5B, prices plateau, modest volume growth
    [0.27, 0.12, 0.10, 0.08, 0.07],    // Bull: silver bull market + Escobal restart
  ],
  fcfMargin: [
    [0.20, 0.15, 0.10, 0.10, 0.10],
    [0.30, 0.28, 0.25, 0.25, 0.25],
    [0.33, 0.33, 0.35, 0.35, 0.36],
  ],
  exitMultiple: [5, 7, 10],

  desc: [
    'Silver and gold correct sharply from 2026 levels. Fully unhedged, operating leverage works in reverse: revenue falls 15-20%, operating income drops far more and FCF normalizes well below the current level. ' +
      'Juanicipio grades decline and Escobal stays suspended. EPS shrinks ~10%/yr from the FY26E $3.13 and the stock trades at a trough 12x. 5yr target {target} ({cagr} annualized).',
    'Metal prices plateau near Q3 2026 levels, when attributable FCF was $377M even as gold guidance was cut and gold costs rose. Jacobina recovers during 2027, Juanicipio keeps contributing at declining grades and Skarn Phase 1 adds moderate value; Escobal remains optionality only. ' +
      'Buybacks and dividends continue. EPS grows ~6% annually and the market pays a mid-cycle 15x. 5yr target {target} ({cagr} annualized).',
    'A silver bull market pushes prices materially higher and the unhedged exposure amplifies gains; Juanicipio and Skarn deliver strong FCF and an Escobal restart adds significant earnings uplift. ' +
      'EPS compounds ~15% and the market pays 20x. 5yr target {target} ({cagr} annualized).',
  ],

  thesis: [
    'Metals cycle reverses, operating leverage brutal on downside. Fully unhedged = maximum pain. ' +
      'Gold volumes and costs are already moving the wrong way: 2026 gold guidance was cut and cost guidance raised. Not a structural compounder — no moat, no recurring revenue, no pricing power outside commodity markets. ' +
      'Jacobina remediation runs into 2027 and Escobal has no restart date.',
    'Strong FCF ($377M attributable in Q3) and heavy capital returns, moderate growth from Juanicipio/Skarn, but entirely metal-price dependent. ' +
      'High prices and net cash, but gold output is falling short of plan and gold costs are rising. ' +
      'The base case needs metal prices to hold and the gold mines to stabilize.',
    'Silver supercycle + Escobal restart + operating leverage = multi-bagger territory. ' +
      'Silver was realized near $64/oz in Q3 2026 with Escobal still shut, so a restart would add volume straight into high prices. ' +
      'But this needs metal prices, a Guatemalan decision and better delivery at the gold mines.',
  ],

  termGrowth: [0.010, 0.015, 0.020],
  waccAdj: [0.015, 0, -0.005],
  bbRate: [0.003, 0.008, 0.012],
  ebitdaProxy: [0.30, 0.48, 0.55],
  bullMaOptVal: false,

  driverOverrides: [
    {
      bbRate: 0.003,
    },
    {
      revPrem: [0.01, 0.01, 0.01, 0.01, 0.01],
      fcfUplift: [0.005, 0.005, 0.005, 0.005, 0.005],
      bbRate: 0.008,
    },
    {
      revPrem: [0.02, 0.02, 0.02, 0.02, 0.02],
      fcfUplift: [0.01, 0.01, 0.015, 0.015, 0.02],
      bbRate: 0.012,
    },
  ],

  debtSafety: {
    netDebt: -1059,        // $1.9B cash + ST investments (Sep 2026) − ~$0.84B debt (Jun 2026)
    ebitda: 2120,          // TTM EBITDA
    fy: 'TTM Q2 2026',
    note: 'Net cash ~$1.1B and an undrawn $1.5B revolver at Q3 2026; EBITDA is the TTM to Q2. Step 1 GREEN at current metal prices.',
  },
});
