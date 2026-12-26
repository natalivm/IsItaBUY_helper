import { defineStock } from './defineStock';

export const HPE = defineStock({
  ticker: 'HPE',
  name: 'Hewlett Packard Enterprise Company',
  sector: 'Networking / AI Infrastructure',
  themeColor: '#01A982',
  updatedOn: '12/25',
  lastReportTag: 'Q4 FY26',
  dataReviewedOn: '2026-12-25',
  currentPrice: 50.92,    // FY ends Oct 31; ran off ~$14 lows on the Juniper/AI re-rate
  fairPriceRange: '$50 - $88',  // stockanalysis.com analyst target range, Dec 10 2026
  shares0: 1430,          // FY27 guided diluted shares (FY26 actual 1,445M)
  rev25: 46739,           // FY2026A (Oct) $46.74B (+36%, first full Juniper year) — base year; revGrowth[0] = FY27 (guide +27-35%, consensus $60.7B). Prior base: FY25 $34,296M
  fcfMargin25: 0.096,     // FY26A FCF $4.50B; FY27 guide >=$5.5B = ~9%
  taxRate: 0.15,          // ~15% effective (TIKR forward)
  cash: 5753,             // Oct 31 2026
  debt: 18645,            // Oct 31 2026: $3.6B ST + $15.0B LT
  beta: 1.30,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 5.20,          // FY2027E (Oct 2027) non-GAAP EPS — guide midpoint $5.05-5.35 (consensus $5.24, range $4.69-5.61). Rolled from FY26E $3.80 now that FY26 is reported ($3.97 actual).
  rsRating: 90,  // estimated by rs_rating.py, 2026-12-24 (IBD 99 on 2026-10-10)
  rsTrend: 'flat',
  aiImpact: 'TAILWIND',

  // Q4 FY26 UPDATE (Nov 23, 2026) — read off the earnings call
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $14.5B (+50%; guide $13.9-14.8B), non-GAAP EPS $1.43 (guide $1.20-
  // 1.30), GAAP $1.26. Networking $3.06B (+12%, 22.1% margin; orders +56%).
  // Cloud & AI $11.3B (+69%, 18.4% margin): servers $8.8B (+95%), storage $1.5B
  // (+34%). FY26: revenue $46.7B, non-GAAP EPS $3.97, GAAP $3.07, FCF $4.5B.
  // FY27 GUIDE RAISED: revenue +27-35% ($59.4-63.1B), non-GAAP EPS $5.05-5.35
  // (was +16-20%), FCF >=$5.5B. Q1: revenue $14.0-14.6B, EPS $1.30-1.40.
  // CALL: record backlog; networks-for-AI orders $1.2B in the quarter. Net
  // leverage 1.4x, already under the 2.0x target; ~$3B of buybacks planned for
  // FY27. BEAR POINT: most server growth came from higher prices, not units.
  // Cloud & AI margin is guided down to ~14% and gross margin eases in 2H as AI
  // mix rises, so op profit grows 23-30%, slower than revenue. Components stay
  // short into 2028.
  // MODEL: rolled to FY27. epsCagr 7/13/18 -> 2/8/14 because the old rates
  // already contained most of FY27's jump and part of it is pricing.
  // Sources: SEC 8-K Ex. 99.1; Motley Fool transcript (via Webull);
  // stockanalysis.com (Dec 10).
  // ─────────────────────────────────────────────────────────────────────────

  // Q3 FY26 UPDATE (Sep 2, 2026)
  // ─────────────────────────────────────────────────────────────────────────
  // Beat-and-raise again. Revenue $12.2B (+34% y/y, +14% q/q), above the
  // $11.5-12.1B guide. Non-GAAP gross margin 40.4%, op margin 16.2% (GAAP
  // 11.4%). Non-GAAP EPS $1.11 (vs $0.88-0.93 guide, $0.44 y/y); GAAP $1.06.
  // NETWORKING $2.9B (+75%, 22.0% margin): routing $788M (+270%), DC
  // networking $382M (+112%), security +76%, campus & branch +31%. CLOUD & AI
  // $9.0B (+25%), margin 17.0% (from 7.0%): servers $6.8B (+35%), storage
  // +10%. Backlog "at a record level". OCF $1.64B, FCF $958M. Cash $6.2B vs
  // debt $20.2B (net ~$14.0B). $324M returned (dividends + buybacks).
  // GUIDE: Q4 revenue $13.9-14.8B, non-GAAP EPS $1.20-1.30, return >=75% of
  // Q4 FCF. FY26 raised: revenue +34-37%, networking +73-74%, non-GAAP EPS
  // $3.75-3.85, GAAP $2.93-3.03, FCF >=$3.75B. FY27 raised: revenue +13-17%,
  // non-GAAP EPS +16-20%, op margin 14-15%, FCF >=$5B. Street: Buy, PT
  // $53-92 (median $70) — stock at ~$73 sits ON the mean target, ~19× FY26E
  // / ~16× FY27E EPS (re-rated from low-teens). Net: execution excellent;
  // the cheap-multiple leg of the BUY case is gone, so the verdict is HOLD.
  // ─────────────────────────────────────────────────────────────────────────



  analystConsensus: { rating: 'Buy', targetLow: 50, targetMedian: 65, targetHigh: 88, numAnalysts: 24 },  // stockanalysis.com, Dec 10 2026

  epsCagr: [2, 8, 14],    // From the FY27E $5.20 base. Was [7, 13, 18] off FY26E $3.80; lowered so FY27's +31% is not counted twice
  exitPE: [9, 12, 16],
  prob: [30, 45, 25],

  revGrowth: [
    [0.26, 0.03, 0.04, 0.03, 0.02],   // Bear: FY27 just under the +27-35% guide; server pricing reverses, AI capex normalizes
    [0.30, 0.06, 0.08, 0.05, 0.04],   // Base: FY27 ≈ consensus $60.7B, then the old path shifted a year
    [0.35, 0.10, 0.12, 0.08, 0.07],   // Bull: top of the guide, AI fabric becomes the dominant enterprise infrastructure layer
  ],
  fcfMargin: [                        // year 1 = FY27, guided to >=$5.5B (~9%)
    [0.07, 0.07, 0.08, 0.08, 0.08],
    [0.09, 0.10, 0.10, 0.10, 0.10],
    [0.10, 0.13, 0.14, 0.15, 0.15],
  ],
  exitMultiple: [7, 11, 15],
  termGrowth: [0.015, 0.025, 0.030],
  bbRate: [0.003, 0.010, 0.015],
  ebitdaProxy: [0.15, 0.19, 0.21],
  bullMaOptVal: false,

  desc: [
    'Server pricing reverses once memory supply catches up, AI capex normalizes, and legacy declines offset networking gains. The market values HPE as cyclical hardware at ~9x. ' +
      'EPS compounds only ~2% from the FY2027E $5.20 base. 5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 30%.',
    'FY26 closed with Q4 revenue up 50%, and FY27 EPS guidance was raised to $5.05-5.35 on a record backlog. Growth then slows as server prices stop rising and AI mix trims Cloud & AI margins. ' +
      'Leverage is already below the 2.0x target, so at least 75% of free cash flow goes back to shareholders. EPS compounds ~8% from the $5.20 base at a ~12x multiple. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized.',
    'AI networking becomes the dominant enterprise infrastructure layer and HPE is a primary distribution platform. Sovereign AI, on-prem inference and edge demand drive a second wave of fabric and server orders, and Juniper\'s Mist becomes the standard self-driving network. ' +
      'EPS compounds ~14% from the $5.20 base and the market awards a ~16x multiple. ' +
      '5-yr target: {target} ({return} from current), roughly {cagr} annualized. Probability: 25%.',
  ],

  thesis: [
    'Bear mechanics: HPE is still a hardware-heavy, cyclical IT vendor. Most recent server growth came from higher prices, not more units, so a turn in memory pricing or AI capex would hit revenue and margins together. ' +
      'Cloud & AI margin is already guided lower for FY27. At {spot} the multiple is low, but it is applied to earnings that may sit near a pricing peak.',
    'Execution keeps beating: FY26 non-GAAP EPS reached $3.97, networking orders grew 56% in Q4, and the FY27 outlook was raised again. ' +
      'The mix is shifting toward networking, which earns far higher margins than servers, and debt has come down faster than planned. ' +
      'The limits are component supply that stays tight into 2028, a softer second-half gross margin as AI servers grow, and growth that fades after FY27.',
    'The bull case: enterprise AI networking compounds for years, HPE/Juniper owns the fabric and self-driving campus standard, and the market pays a networking multiple for the combined franchise. ' +
      '{target} is achievable if networking orders convert, supply loosens and the re-rating plays out. Probability 25% — requires durable AI-infrastructure demand and clean execution.',
  ],

  burry: {
    sbc: 743,           // FY26A
    gaapNi: 4433,       // FY26A, attributable to HPE
    buyback: 1237,      // FY26A
    epsBasis: 'NON_GAAP',
    fy: 'FY26',
    overstatementPct: 35,
    overstatementSource: 'estimated',
    note: 'Critical, estimated. FY26 actuals: SBC $743M against GAAP net income of $4.4B is ~17% naive. The stock has roughly tripled over three years (~2.5× amplifier), partly offset by $1.24B of buybacks (1.7× SBC), giving ~35% (was 50% on FY26 estimates, before buybacks restarted).',
  },

  debtSafety: {
    netDebt: 12892,        // Oct 31 2026: $18.6B debt − $5.8B cash
    ebitda: 8020,          // FY26A: GAAP operating profit $4,564M + D&A $3,456M
    fy: 'FY26',
    note: 'GREEN (~1.6×). Management reports net leverage of 1.4×, already below its 2.0× target, after retiring $1.25B of notes. FY26 FCF was $4.5B and FY27 is guided to at least $5.5B, with at least 75% going to dividends and buybacks.',
  },
});
