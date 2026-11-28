
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, LayoutDashboard, ChevronDown, TrendingUp, AlertTriangle } from 'lucide-react';
import { TickerDefinition, ProjectionData, ScenarioType, StockProse } from '../types';
import { loadProse } from '../stocks/prose';
import { computeStockMetrics } from '../services/stockMetrics';
import { usd, pctFmt } from '../format';
import { applyNarrativeTokens, scenarioNarrativeTokens } from '../services/narrative';
import { AI_IMPACT_BADGE } from '../constants';
import ScenarioMetricsCard from './ScenarioMetricsCard';
import StockPageHeader from './StockPageHeader';
import StockMetricCards from './StockMetricCards';
import InvestmentVerdict from './InvestmentVerdict';
import BurryIndicator from './BurryIndicator';
import DebtIndicator from './DebtIndicator';
import SetupChart from './SetupChart';
import SetupsCard from './SetupsCard';
import { cn, rsRatingColor } from '../utils';
import { useSwipeNavigation } from '../hooks/useSwipeNavigation';

interface Props {
  tickerDef: TickerDefinition;
  currentProjection: ProjectionData;
  allProjections: Record<ScenarioType, ProjectionData>;
  investmentConclusion: { pwAvg: number; cagr: number };
  activeStockData: { label: string; color?: string } | undefined;
  onBack: () => void;
  backLabel: string;
  onNext?: () => void;
  onOpenWatchlist: (ticker: string) => void;
}

/** One labelled figure in the analysis card's top row. */
const Metric: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex flex-col">
    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</span>
    {children}
  </div>
);

/** A collapsible section with a 44px-tall header button. */
const Disclosure: React.FC<{
  title: string; icon: React.ReactNode; titleClass: string; open: boolean; onToggle: () => void;
  bodyClass: string; children: React.ReactNode;
}> = ({ title, icon, titleClass, open, onToggle, bodyClass, children }) => (
  <div className="rounded-xl border border-slate-800/60 overflow-hidden">
    <button
      onClick={onToggle}
      aria-expanded={open}
      className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-slate-800/40 transition-colors min-h-[44px]"
    >
      <h3 className={cn('text-xs font-bold uppercase tracking-[0.18em] flex items-center gap-2', titleClass)}>
        {icon}
        {title}
      </h3>
      <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform duration-200', open && 'rotate-180')} />
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className={bodyClass}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const PROSE_TONE = {
  emerald: { head: 'text-emerald-500', dot: 'bg-emerald-500' },
  amber: { head: 'text-amber-500', dot: 'bg-amber-500' },
} as const;

/** "Why Buy" / "Risks": a titled bullet list. */
const ProseList: React.FC<{ title: string; icon: React.ReactNode; tone: keyof typeof PROSE_TONE; items: string[] }> = ({ title, icon, tone, items }) => (
  <div>
    <div className={cn('text-xs font-bold uppercase tracking-[0.14em] mb-3 flex items-center gap-2', PROSE_TONE[tone].head)}>
      {icon}
      {title}
    </div>
    <ul className="space-y-2.5">
      {items.map((r, i) => (
        <li key={i} className="flex gap-2.5 text-sm text-slate-200 leading-relaxed">
          <span className={cn('mt-[7px] w-1.5 h-1.5 rounded-full shrink-0', PROSE_TONE[tone].dot)} />
          <span>{r}</span>
        </li>
      ))}
    </ul>
  </div>
);

const StockDetailView: React.FC<Props> = ({
  tickerDef,
  currentProjection,
  allProjections,
  investmentConclusion,
  activeStockData,
  onBack,
  backLabel,
  onNext,
  onOpenWatchlist,
}) => {
  const tc = tickerDef.themeColor;
  const containerRef = useRef<HTMLDivElement>(null);
  const [quantOpen, setQuantOpen] = useState(false);
  const [alphaOpen, setAlphaOpen] = useState(true);

  // Detail-page prose is a per-stock lazy chunk, so it is not in the main bundle.
  // Until it arrives the panels below simply render nothing, which is what they
  // already did for a stock that has no prose at all.
  const [prose, setProse] = useState<StockProse>({});
  useEffect(() => {
    let live = true;
    setProse({});
    loadProse(tickerDef.ticker).then(p => { if (live) setProse(p); });
    return () => { live = false; };
  }, [tickerDef.ticker]);
  useSwipeNavigation(containerRef, { onSwipeLeft: onBack, onSwipeRight: onNext });

  const metrics = useMemo(
    () => computeStockMetrics(tickerDef, currentProjection, allProjections),
    [tickerDef, currentProjection, allProjections]
  );

  const isEpsPe = tickerDef.modelType === 'EPS_PE';
  // Live-value tokens so the quant/scenario prose binds to the same projections
  // the cards render — text can never drift from spot the way a baked-in $114.68 did.
  const baseScenarioTokens = useMemo(
    () => scenarioNarrativeTokens(tickerDef.currentPrice, currentProjection),
    [tickerDef.currentPrice, currentProjection]
  );

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="min-h-screen bg-surface-deep text-slate-100 selection:bg-slate-700/50 font-sans relative overflow-x-hidden"
    >
      <div
        className="absolute top-0 right-0 w-[60vw] h-[60vh] opacity-25 pointer-events-none"
        style={{ background: `radial-gradient(circle at 85% 10%, ${tc} 0%, transparent 65%)` }}
      />
      <div
        className="absolute bottom-0 left-0 w-[40vw] h-[40vh] opacity-10 pointer-events-none"
        style={{ background: `radial-gradient(circle at 10% 90%, ${tc} 0%, transparent 70%)` }}
      />
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${tc}, transparent)` }} />

      <div className="max-w-7xl mx-auto px-4 py-12 lg:px-8 relative z-10">
        <StockPageHeader
          tickerDef={tickerDef}
          currentProjection={currentProjection}
          activeStockData={activeStockData}
          onBack={onBack}
          backLabel={backLabel}
        />

        <StockMetricCards metrics={metrics} themeColor={tc} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-3 space-y-10">

            {/* Main analysis card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="p-8 rounded-2xl border border-slate-800 bg-surface-card relative overflow-hidden group"
              style={{ borderLeftWidth: '3px', borderLeftColor: tc }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(circle at 0% 50%, ${tc}12 0%, transparent 60%)` }}
              />

              <div className="flex flex-col gap-8 relative">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                  <Metric label="Base-case return / yr">
                    <span className="text-3xl font-black text-white">{pctFmt(currentProjection.cagrs[4] / 100)}</span>
                  </Metric>
                  {isEpsPe && tickerDef.baseEps ? (
                    <Metric label="Fwd P/E">
                      <span className="text-3xl font-black text-white">{(tickerDef.currentPrice / tickerDef.baseEps).toFixed(1)}x</span>
                    </Metric>
                  ) : (
                    <Metric label="WACC">
                      <span className="text-3xl font-black text-white">{pctFmt(currentProjection.w)}</span>
                    </Metric>
                  )}
                  <Metric label="RS Rating">
                    <div className="flex items-end gap-1">
                      <span className={cn('text-3xl font-black', rsRatingColor(tickerDef.rsRating))}>{tickerDef.rsRating}</span>
                      <span className="text-xs text-slate-400 font-bold mb-1.5">/99</span>
                    </div>
                  </Metric>
                  <Metric label="AI impact">
                    <div className={cn('text-xs font-black px-2 py-1 rounded border inline-block text-center whitespace-nowrap', AI_IMPACT_BADGE[tickerDef.aiImpact])}>
                      {tickerDef.aiImpact.replace('_', ' ')}
                    </div>
                  </Metric>
                </div>

                <div className="h-px bg-slate-800/50 w-full" />

                <div className="space-y-3">
                  {/* Model narrative */}
                  <Disclosure title="Model narrative" icon={<Info className="w-3 h-3" />} titleClass="text-amber-500"
                    open={quantOpen} onToggle={() => setQuantOpen(o => !o)} bodyClass="px-4 pb-4 pt-1">
                    <p className="text-lg text-white font-bold leading-snug">{applyNarrativeTokens(currentProjection.config.desc, baseScenarioTokens)}</p>
                  </Disclosure>

                  {/* Why Buy / Risks */}
                  <Disclosure title="Why Buy / Risks" icon={<LayoutDashboard className="w-3 h-3" />} titleClass="text-slate-400"
                    open={alphaOpen} onToggle={() => setAlphaOpen(o => !o)} bodyClass="px-4 pb-5 pt-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prose.reasonsToBuy && prose.reasonsToBuy.length > 0 && (
                      <ProseList title="Why Buy" icon={<TrendingUp className="w-3.5 h-3.5" />} tone="emerald" items={prose.reasonsToBuy} />
                    )}
                    {prose.risksToBuy && prose.risksToBuy.length > 0 && (
                      <ProseList title="Risks" icon={<AlertTriangle className="w-3.5 h-3.5" />} tone="amber" items={prose.risksToBuy} />
                    )}
                  </Disclosure>
                </div>
              </div>
            </motion.div>

            {/* Burry SBC indicator (renders only when stock has burry data) */}
            <BurryIndicator
              tickerDef={tickerDef}
              pwTarget={investmentConclusion.pwAvg}
              pwCagr={investmentConclusion.cagr}
            />

            {/* Debt safety indicator (renders only when stock has debtSafety data) */}
            <DebtIndicator tickerDef={tickerDef} />

            {/* Scenario cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-10">
              <ScenarioMetricsCard data={allProjections.bear} currentPrice={tickerDef.currentPrice} modelType={tickerDef.modelType} />
              <ScenarioMetricsCard data={allProjections.base} currentPrice={tickerDef.currentPrice} modelType={tickerDef.modelType} />
              <ScenarioMetricsCard data={allProjections.bull} currentPrice={tickerDef.currentPrice} modelType={tickerDef.modelType} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-surface-card border border-slate-800 rounded-2xl p-8 sticky top-8 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl" style={{ background: tc }} />
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-500 mb-8 mt-1">Model Verdict</h3>
              <div className="space-y-6">
                <div className="flex flex-col gap-1 border-b border-slate-800 pb-4">
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-widest">Expected return / yr</span>
                  <span className="text-3xl font-black leading-none text-white">{pctFmt(investmentConclusion.cagr / 100)}</span>
                </div>
                <div className="flex flex-col gap-1 border-b border-slate-800 pb-4">
                  <span className="text-xs text-slate-400 uppercase font-bold tracking-widest">Fair value (blended)</span>
                  <span className="text-3xl font-black leading-none" style={{ color: tc }}>{usd(investmentConclusion.pwAvg)}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Bear, base and bull five-year prices, weighted by how likely each is.
                </p>
              </div>
            </div>

            <SetupsCard ticker={tickerDef.ticker} themeColor={tc} onOpenWatchlist={onOpenWatchlist} />

            {/* Our own candles, the same files the watchlist charts read: no third-party
                script on the page, and the same prices everywhere. */}
            <div className="bg-surface-card border border-slate-800 rounded-2xl p-5 overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl" style={{ background: tc }} />
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-500 mb-3 mt-1">Price Chart</h3>
              <div className="pbw-vars stock-chart">
                <SetupChart ticker={tickerDef.ticker} timeframe="daily" levels={[]} price={tickerDef.currentPrice} />
              </div>
            </div>
          </div>
        </div>

        <InvestmentVerdict
          tickerDef={tickerDef}
          allProjections={allProjections}
          investmentConclusion={investmentConclusion}
          activeStockData={activeStockData}
          metrics={metrics}
          narrativeOverride={prose.verdictNarrative}
          keyTakeaways={prose.keyTakeaways}
        />
      </div>
    </motion.div>
  );
};

export default StockDetailView;
