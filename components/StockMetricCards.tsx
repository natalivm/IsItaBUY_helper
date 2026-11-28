import React from 'react';
import { motion } from 'motion/react';
import { Target, Rocket, Activity } from 'lucide-react';
import { StockMetrics } from '../services/stockMetrics';
import { usd } from '../format';

interface Props {
  metrics: StockMetrics;
  themeColor: string;
}

const StockMetricCards: React.FC<Props> = ({ metrics, themeColor: tc }) => {
  const { baseTarget, bullTarget, momentumUpside, timeToTarget, probAcceleration } = metrics;

  return (
    <div className="grid grid-cols-3 gap-4 mb-10">
      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-surface-card border border-slate-800 rounded-2xl p-3 md:p-6 relative overflow-hidden group hover:border-slate-700 transition-all"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl" style={{ background: tc }} />
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest" title="The base-case scenario's price five years out">Base-case target (5 yr)</span>
        </div>
        <div className="text-xl md:text-3xl font-black text-white">{usd(baseTarget)}</div>
        <div className="text-sm text-slate-400 mt-3 flex items-center gap-1.5">
          Bull Target: <span className="text-amber-500 font-bold">{usd(bullTarget)}</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-surface-card border border-slate-800 rounded-2xl p-3 md:p-6 relative overflow-hidden group hover:border-slate-700 transition-all"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl" style={{ background: tc }} />
        <div className="flex items-center gap-2 mb-3">
          <Rocket className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest" title="From today's price to the base-case five-year target">Upside to base target</span>
        </div>
        <div className="text-xl md:text-3xl font-black" style={{ color: momentumUpside >= 0 ? '#22c55e' : '#ef4444' }}>
          {momentumUpside >= 0 ? '+' : ''}{momentumUpside.toFixed(1)}%
        </div>
        <div className="text-sm text-slate-400 mt-3">
          Est. Time to Target: <span className="text-slate-300 font-bold">~{Math.max(0.5, timeToTarget).toFixed(1)}Y</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-surface-card border border-slate-800 rounded-2xl p-3 md:p-6 relative overflow-hidden group hover:border-slate-700 transition-all"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl" style={{ background: tc }} />
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest" title="A 0-100 score from upside, relative strength and AI impact. Not a probability.">Momentum score</span>
        </div>
        <div className="text-xl md:text-3xl font-black" style={{ color: tc }}>{probAcceleration}<span className="text-base text-slate-400 font-bold">/100</span></div>
        <div className="mt-3 w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${probAcceleration}%`, background: tc }}
          />
        </div>
        <div className="text-[10px] text-slate-500 mt-2 leading-tight">
          Upside, relative strength and AI impact in one score. Not a probability, and not the scenario weights.
        </div>
      </motion.div>
    </div>
  );
};

export default StockMetricCards;
