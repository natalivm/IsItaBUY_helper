import { defineStock } from './defineStock';

export const ORCL = defineStock({
  ticker: 'ORCL',
  name: 'Oracle Corporation',
  sector: 'Cloud / Enterprise Software',
  themeColor: '#c74634',
  updatedOn: '12/25',
  lastReportTag: 'Q2 FY27',
  dataReviewedOn: '2026-12-25',
  currentPrice: 120.04,
  fairPriceRange: '$100 - $400',  // range of 15 bank targets listed Dec 15 2026, after the Q2 print (FourWeekMBA)
  shares0: 3150,        // Q3 FY27 diluted guide ~3.15B (Q2 was 3,092M, before all of the 86.2M shares sold at $116 were counted)
  rev25: 67000,        // FY26A (May 2026) ≈ $67B (approx.) — base year; revGrowth[0] = FY27 (guide above $90B; Oct consensus FY28E $131.7B)
  fcfMargin25: -0.55,  // TTM FCF ≈ -$43.2B on $77.8B revenue; FY27 capex guide $90-95B gross, ~$70B net cash outlay
  taxRate: 0.19,
  cash: 34738,         // Nov 30 2026 cash + marketable securities
  debt: 134851,        // Nov 30 2026: $9.9B current + $124.9B non-current
  beta: 1.10,
  costDebt: 0.045,
  modelType: 'EPS_PE',
  baseEps: 8.10,       // FY27E (May 2027) non-GAAP EPS = company guide, now "above $8.10" (Dec 2026). H1 FY27 $3.96; Q3 guide $2.03-2.11. Prior: $6.03 (FY26 basis).
  rsRating: 58,  // estimated by rs_rating.py, 2026-12-24 (IBD 60 on 2026-10-10)
  rsTrend: 'rising',
  aiImpact: 'TAILWIND',
  ratingOverride: 'BUY',  // Q1 FY27: model screens STRONG BUY (~17x FY27E for 30%+ revenue growth and a $664B RPO), but earnings growth is being financed — TTM FCF ≈ -$29B, $125B gross debt, a $20B ATM equity raise, ~$70B FY27 capex and a RED debt-safety tier. Cheap on EPS, not on balance-sheet risk: BUY, not STRONG BUY.
  // Q2 FY27 UPDATE (Dec 2026, quarter ended Nov 30)
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $22.1B (+38%). Cloud $14.3B (+80%): OCI/IaaS $10.0B (+146%), SaaS $4.3B
  // (+10%); software $5.6B (-4%). Non-GAAP op margin 42%. Non-GAAP EPS $2.04: -10% as
  // reported, +33% excluding last year's $2.7B Ampere gain. GAAP EPS $1.58.
  // RPO $638B: +$115B y/y but DOWN $26B in the quarter (see CALL). OCF $6.4B vs capex $30.8B → FCF -$24.4B in one
  // quarter (TTM ≈ -$43B). Sold ~$10B of stock at $116 plus $10B of notes. Debt $134.9B
  // vs $34.7B cash: net ~$100B. Interest expense $1.53B. Dividend $0.50/qtr.
  // GUIDE: Q3 revenue +36-40%, cloud +75-81%, EPS $2.03-2.11 (USD); FY27 revenue above
  // $90B, EPS above $8.10; FY27 capex $90-95B gross (~$70B net cash); H2 FCF ~-$5B;
  // FY29 FCF above $30B; FY30 revenue $225B+. Bear point: backlog fell while spending
  // and share count rose.
  // Model: FY27 FCF margin moved to ~-39% (H1 actual plus the H2 guide), bear FY27 growth
  // to +33%; shares, cash, debt and leverage refreshed. EPS path unchanged (Dec 10 consensus $8.15).
  // CALL (transcript): RPO bridge = $42B of new cloud contracts, less ~$22B recognized as revenue
  // and contracts removed under a U.S. rule on remote access to advanced chips. Most were replaced
  // in the quarter and the rest in early December. Says it is fully funded through FY30, with ~$110B
  // of upfront cash deferred via prepayments ($40B), customer hardware ($45B) and vendor finance ($25B).
  // FCF turns positive in 2H FY28. Bear point: op margin dips in Q3-Q4 as the Shackelford site ramps, and
  // the plan relies on customers and a supplier financing the build. Targets below are post-print.
  // Sources: ORCL 8-K press release (sec.gov, Dec 2026); Benzinga transcript; stockanalysis.com; FourWeekMBA.
  // ─────────────────────────────────────────────────────────────────────────

  // Q1 FY27 UPDATE (Sep 10, 2026) — first data review since Q3 FY26
  // ─────────────────────────────────────────────────────────────────────────
  // Revenue $19.3B (+30%). Cloud $11.6B (+62%): OCI/IaaS $7.4B (+121%), SaaS
  // $4.2B (+10%); software $5.55B (-3%). Non-GAAP op margin 42%; non-GAAP EPS
  // $1.92 (+30%), GAAP $1.56. RPO $664B (+$209B y/y; >$30B new AI contracts
  // in Q1). Delivered 850MW of capacity / 300K+ GPUs. OCF $23.1B vs capex
  // $28.5B → FCF -$5.4B (TTM ≈ -$28.7B); FY27 capex ~$70B. Sold $20B of stock
  // via ATM; diluted shares 3.0B (+3%). Cash $37.1B vs debt $125.3B (net
  // ~$88B). Dividend $0.50/qtr. GUIDE: Q2 revenue +30-34%, cloud +65-71%,
  // EPS $1.85-1.93; FY27 revenue ≥$90B, non-GAAP EPS $8.10. Street: Buy (43),
  // PT $110-400 (median $240); FY28E EPS $11.00 / rev $132B. Stock $141 —
  // ~17× FY27E / ~13× FY28E: the market is pricing financing risk, not growth.
  // ─────────────────────────────────────────────────────────────────────────


  epsCagr: [4, 15, 21],   // Bear 9→4 (10/11/2026): the old bear (9% at 15×) still returned ~6%/yr — not a bear case
  exitPE: [12, 20, 24],   // Bear 15→12
  prob: [20, 50, 30],

  analystConsensus: { rating: 'Buy', targetLow: 100, targetMedian: 180, targetHigh: 400, numAnalysts: 15 },  // 15 bank targets listed Dec 15 2026, post-print (FourWeekMBA); stockanalysis.com had 43 analysts, median $225, on Dec 10
  revGrowth: [
    [0.33, 0.12, 0.08, 0.07, 0.06],   // Bear: FY27 just under the $90B guide (H1 +34%, Q3 guide +36-40%); RPO converts slowly
    [0.34, 0.35, 0.22, 0.18, 0.15],   // Base: FY27 ≈ $90B guide, FY28 +35% (haircut vs +46% consensus)
    [0.36, 0.45, 0.28, 0.22, 0.18],   // Bull: FY28 at consensus $132B, RPO converts on schedule
  ],
  fcfMargin: [
    [-0.40, -0.10, 0.02, 0.06, 0.10],
    [-0.39, -0.05, 0.05, 0.12, 0.15],
    [-0.38, 0.00, 0.10, 0.15, 0.20],
  ],
  exitMultiple: [12, 18, 22],
  desc: [
    'AI infra cycle cools — OCI stays 4th behind AWS/Azure/GCP. Heavy capex ($90-95B gross in FY27) converts poorly to revenue, and the first quarterly fall in backlog proves the start of a trend. FCF stays depressed through 2028+. Gross margin compresses to 55% without revenue scale to compensate. Depreciation on the capex wave and interest on the debt hold EPS growth to ~4% a year from the $8.10 FY27E base. Market reprices to ~12×. 5yr target {target} ({cagr} annualized). Key trigger: AI capex rationalization or OCI contract losses.',
    'Solid execution on the Q2 FY27 momentum (revenue +38%, OCI +146%), though backlog slipped to $638B as an export rule removed contracts, and free cash flow was deeply negative — OCI captures meaningful AI workload share, multicloud DB adoption sustains. Revenue tops $90B in FY27 per guidance. RPO converts to revenue on schedule. Capex peaks FY28 then moderates, FCF turns positive in late FY28 on the company\'s plan, which targets more than $30B in FY29. EPS compounds ~15% from the $8.10 base on operating leverage + scale. Partner-funded capacity model works. P/E stabilizes at 20× as market reclassifies Oracle from legacy to AI-enabled enterprise platform. 5yr target {target} ({cagr} annualized).',
    'AI infrastructure boom extends multi-year. Oracle wins 3-4 major AI lab training contracts ($1-10B each). OCI bare-metal architecture becomes standard for large-scale training. Multicloud DB revenue sustains 100%+ growth. Revenue approaches $226B by 2030E. Sovereign/regulated cloud wins add durability. EPS ~21% CAGR on massive operating leverage. Market awards 24× as Oracle enters top-3 cloud. 5yr target {target} ({cagr} annualized).',
  ],
  thesis: [
    'AI capex cycle peaks FY27 without sufficient OCI revenue conversion. Hyperscalers consolidate AI workloads on own platforms. Oracle cloud remains niche — enterprise DB customers migrate slowly but AI-native startups choose AWS/Azure. Massive debt ($135B gross) plus equity issuance limits flexibility during a downturn. Gross margins compress to 55% without scale. RPO proves partly "air" — contracted but low utilization. Stock re-rates to historical 12-15× legacy software multiple.',
    'Q3 FY26 proves the inflection is real — first 20%+ organic growth quarter in 15 years followed by sustained execution. Multicloud DB strategy (Azure/AWS/Google) widens moat beyond legacy lock-in into data gravity. OCI, up 146% in Q2 FY27, sustains 40%+ growth through FY28. Partner-funded capacity model ($29B signed) reduces balance sheet risk. AI halo effect drives cross-sell into applications, sovereign cloud. Capex peaks FY28, FCF recovers sharply. Stock re-rates from legacy discount to cloud premium over 2-3 years.',
    'Full AI infrastructure super-cycle over 10+ years. Oracle unique bare-metal GPU architecture wins training workloads that AWS/Azure price out. Gigantic cluster capability (10+ GW secured) becomes structural advantage. Multicloud database evolves into AI Data Platform — system of record + agent layer. Enterprise customers consolidate full stack on Oracle. RPO resumes growth from $638B and converts on schedule. FCF margins expand to 20% as capex normalizes. Oracle becomes the "value hyperscaler" — the Costco of cloud.',
  ],

  bbRate: [0.010, 0.015, 0.020],
  ebitdaProxy: [0.35, 0.42, 0.45],
  termGrowth: [0.015, 0.025, 0.035],

  burry: {
    sbc: 4674,
    gaapNi: 12400,
    buyback: 150,
    epsBasis: 'NON_GAAP',
    fy: 'FY25',
    overstatementPct: 65,
    overstatementSource: 'estimated',
    note: 'Estimated ~65% overstatement — naive SBC/NI already at 38% (well above 30% Critical), and AI capex has consumed buyback capacity to ~$150M (vs $4.7B SBC), so dilution is essentially unoffset. Under full-SBC adjustment with MTM at $196 share price (~2.5× 3yr), real owner earnings ~35% of GAAP. Switching baseEps from non-GAAP $6.03 to GAAP $4.34 alone would already trim valuation materially.',
  },
  debtSafety: {
    netDebt: 100113,       // Nov 30 2026: $134.9B debt − $34.7B cash & securities
    ebitda: 49600,         // approx.: H1 FY27 annualized, non-GAAP op income $17.5B + depreciation $7.3B
    capexToOcf: 1.84,      // TTM: capex $94.5B / OCF $51.3B
    interestCoverage: 4.9, // Q2 FY27: GAAP op income $7.43B / interest $1.53B
    altmanZ: 2.4,          // FY25 figure — not refreshed
    fy: 'Q2 FY27',
    note: 'RED — net debt ~$100B (~2.0× annualized EBITDA) with capex nearly double operating cash flow (TTM FCF ≈ -$43B) and roughly $30B of stock sold in six months. High leverage on a still-transitioning cloud business is the core risk — if OCI revenue ramp disappoints, this balance sheet is a trap.',
  },
});
