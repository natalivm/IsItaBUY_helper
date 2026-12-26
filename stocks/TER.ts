import { defineStock } from './defineStock';

export const TER = defineStock({
  updatedOn: '12/25',
  lastReportTag: 'Q3 2026',
  dataReviewedOn: '2026-12-25',
  ticker: 'TER',
  name: 'Teradyne, Inc.',
  sector: 'Semiconductor Equipment · Test & Automation',
  themeColor: '#f59e0b',
  currentPrice: 220.35,
  fairPriceRange: '$240 - $550',  // stockanalysis.com analyst target range (Nov 24 2026)
  shares0: 157,
  rev25: 3190,         // FY2025; FY26E consensus $5.2B (+64%)
  fcfMargin25: 0.141,
  taxRate: 0.20,
  cash: 625,           // Sep 27 2026 cash + marketable securities
  debt: 0,             // Sep 27 2026: the $200M drawn at Dec 2025 is repaid
  beta: 1.84,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 9.44,       // FY26E non-GAAP EPS consensus (Nov 24 2026; range $9.40-9.55; was $9.09). Nine months actual $7.31 + Q4 guide midpoint $2.10 = $9.41.
  rsRating: 38,  // estimated by rs_rating.py, 2026-12-24 (IBD 97 on 2026-10-11)
  aiImpact: 'TAILWIND',
  // Q3 2026 UPDATE (Oct 27, 2026; call Oct 28) — read off the earnings call
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $1,306M (+70% y/y, -2% q/q) and non-GAAP EPS $2.29 (GAAP $2.17),
  // both above the top of guidance ($1.20-1.30B / $1.85-2.15). Semi Test
  // $1,072M (+77%): SoC $676M, record memory $301M; Product Test $138M,
  // Robotics $96M. Gross margin 59.1%, op margin 31.6%. Nine-month FCF $806M.
  // AI is over 60% of revenue. Q4 GUIDE: revenue $1.25-1.35B, EPS $1.95-2.25.
  // CALL: "another year of healthy growth" in 2027, each quarter up y/y but
  // back-half weighted. The new GPU customer ramps in 2027, a second
  // hyperscaler has qualified and a third is qualifying. The target model is
  // to be updated in January. BEAR POINT: revenue has been flat at ~$1.3B for
  // three quarters, share gains in compute are modest, networking and mobile
  // lag, and expansion costs weigh on 2027 margins.
  // MODEL: FY26E EPS $9.09 -> $9.44, FY26 growth and FCF margin to the
  // reported run rate, balance sheet refreshed; later years unchanged.
  // Sources: SEC 8-K Ex. 99.1; Benzinga call transcript (automated);
  // stockanalysis.com (Nov 24).
  // ─────────────────────────────────────────────────────────────────────────

  // Q2 2026 UPDATE (Jul 28, 2026) — first data review
  // ─────────────────────────────────────────────────────────────────────────
  // Second straight record quarter, above the top of guidance. Revenue
  // $1,329M (+104% y/y; Q1 $1,282M); Semi Test $1,122M, Product Test $107M,
  // Robotics $100M; record Memory revenue (DRAM + NAND final-test
  // resurgence). Non-GAAP EPS $2.47 (GAAP $2.38), earnings +300%. Q3 GUIDE:
  // revenue $1.20-1.30B, non-GAAP EPS $1.85-2.15 — a sequential dip after two
  // record quarters. CEO: robust AI demand; rising WFE sets up growth in
  // 2027+. Street: Buy (17), PT $350-550 (median $450); FY26E EPS $9.09 / rev
  // ~$5.1B. Stock $402.68 (~44× FY26E). (No split — PTs were stale.)
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [2, 9, 14],
  exitPE: [18, 22, 28],
  prob: [20, 50, 30],

  analystConsensus: { rating: 'Buy', targetLow: 240, targetMedian: 395, targetHigh: 550, numAnalysts: 18 },  // stockanalysis.com (Nov 24 2026)
  revGrowth: [
    [0.62, -0.10, -0.05, 0.03, 0.03], // Bear: FY26 locked (~$5.2B); the CEO-flagged digestion hits FY27
    [0.63, 0.10, 0.08, 0.05, 0.05],   // Base: FY26 ≈ consensus ~$5.2B, then semicap-cycle normalization
    [0.64, 0.20, 0.15, 0.12, 0.10],   // Bull: GPU test share + HBM + CPO waves extend the cycle
  ],
  fcfMargin: [                        // year 1 = FY26: nine-month FCF was ~21% of revenue
    [0.17, 0.13, 0.11, 0.10, 0.10],
    [0.19, 0.18, 0.18, 0.19, 0.20],
    [0.20, 0.21, 0.22, 0.24, 0.25],
  ],
  exitMultiple: [12, 18, 24],
  desc: [
    'The boom turns into a digestion. Revenue has already been flat near $1.3B for three quarters, and tester demand follows the growth rate of AI chip revenue, not its level. ' +
      'A few hyperscaler programs drive compute, so one delayed socket hurts. GPU share stalls against Advantest. ' +
      'EPS barely grows from the $9.44 FY26E base and the P/E settles at 18x. 5yr target {target} ({cagr} annualized).',
    'AI waves (accelerators, then HBM, then co-packaged optics) stretch the cycle beyond a single boom, and digestions are shorter and shallower. ' +
      'Q3 revenue rose 70% with record memory test, and management expects 2027 to be another growth year, weighted to the second half as the new GPU customer and a second hyperscaler ramp. ' +
      'EPS compounds ~9% from $9.44 and the P/E settles at 22x. 5yr target {target} ({cagr} annualized).',
    'Several AI waves overlap: GPU test share builds over several years, more hyperscaler programs qualify, HBM test keeps growing and co-packaged optics opens a new market. ' +
      'The new target model management plans for January sets a higher plateau. ' +
      'EPS compounds ~14% at a 28x exit. 5yr target {target} ({cagr} annualized).',
  ],
  thesis: [
    'Tester growth is a derivative of chip revenue growth: when AI growth slows, tester orders can drop sharply even if AI revenue still rises. ' +
      'Compute revenue leans on a handful of hyperscaler programs with lumpy timing, and orders are typically visible only a quarter or two ahead. ' +
      'Management admits compute share gains are modest, and expansion costs weigh on 2027 margins.',
    'AI raised test intensity structurally: HBM, accelerators and networking chips are complex and high-power, so more testers are needed per wafer. ' +
      'AI is now more than 60% of revenue, memory test is at a record, and a GPU customer plus a second hyperscaler are qualified for 2027 ramps. ' +
      'Operating margin is above 30%. The cycle is longer than mobile was, but digestion is still likely at some point.',
    'The AI build-out runs for years with overlapping waves. GPU share ramps from near zero, taller HBM stacks raise memory test demand, and co-packaged optics test grows from a small base. ' +
      'Robotics adds a second leg through its largest customer. ' +
      'FY26 earnings already reach the old target model, so the bull case needs a new, higher plateau. From {spot} that path returns {cagr} annualized.',
  ],

  bbRate: [0.005, 0.015, 0.02],
  ebitdaProxy: [0.15, 0.25, 0.35],

  driverOverrides: [
    {},
    {
      revPrem: [0.005, 0.005, 0.005, 0.005, 0.005],
      fcfUplift: [0.005, 0.005, 0.005, 0.005, 0.005],
    },
    {
      revPrem: [0.01, 0.015, 0.015, 0.01, 0.01],
      fcfUplift: [0.005, 0.01, 0.015, 0.015, 0.02],
    },
  ],

  debtSafety: {
    netDebt: -625,         // Sep 27 2026: $625M cash and securities, no debt
    ebitda: 1600,          // FY26E: ~$5.2B × ~31% — approximate
    fy: 'FY26E',
    note: 'GREEN by Step 1 — net cash, no debt. The risk is semicap cyclicality, not leverage.',
  },
});
