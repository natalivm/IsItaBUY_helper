// The stock page's link to the ledger: the setup the row shows (and its second one), how far
// along each is, and a way into the row. The valuation and the chart setup were two halves of
// the site with nothing joining them -- a stock page never said what the chart was doing.
import React from 'react';
import { LEDGER_SUMMARY, LedgerSummarySetup } from 'virtual:ledger-summary';
import { usd, pct, cap } from '../format';
import { isNearEntry } from '../setupFacets';
import { status } from './setupStatus';

const TONE: Record<string, string> = {
  'st-up': 'text-emerald-400', 'st-down': 'text-red-400', 'st-wait': 'text-amber-400',
  'st-risk': 'text-amber-400', 'st-fail': 'text-slate-400', 'st-upd': 'text-indigo-300',
};

const Line: React.FC<{ s: LedgerSummarySetup; price: number }> = ({ s, price }) => {
  const st = status(s, price);
  const near = isNearEntry(s, price);
  return (
    <div className="py-3 border-t border-slate-800 first:border-t-0 first:pt-0">
      <div className="flex items-baseline justify-between gap-3">
        <span className={`text-sm font-bold ${TONE[st.cls] ?? 'text-slate-200'}`}>{st.mid}</span>
        <span className="text-xs text-slate-400">{s.pattern} · {cap(s.timeframe)}</span>
      </div>
      {s.direction !== 'both' && s.target != null && s.invalidation != null && (
        <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
          <dt className="text-slate-400">Target</dt>
          <dd className="text-right font-mono text-slate-100">{usd(s.target)} <span className="text-slate-400">{pct(price, s.target)}</span></dd>
          <dt className="text-slate-400">Invalidation</dt>
          <dd className="text-right font-mono text-slate-100">{usd(s.invalidation)} <span className="text-slate-400">{pct(price, s.invalidation)}</span></dd>
        </dl>
      )}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {near && <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">Near entry</span>}
        {s.auto && <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-700/40 text-slate-400">Machine-drawn</span>}
      </div>
    </div>
  );
};

const SetupsCard: React.FC<{ ticker: string; themeColor: string; onOpenWatchlist: (ticker: string) => void }> = ({ ticker, themeColor, onOpenWatchlist }) => {
  const row = LEDGER_SUMMARY[ticker];
  return (
    <div className="bg-surface-card border border-slate-800 rounded-2xl p-5 overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl" style={{ background: themeColor }} />
      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-amber-500 mb-3 mt-1 flex items-center justify-between">
        Chart setup
        {row?.checked && <span className="text-[10px] tracking-normal normal-case font-bold text-emerald-400">✓ checked by hand</span>}
      </h3>
      {row && row.main.pattern !== 'No clear pattern' ? (
        <>
          <Line s={row.main} price={row.price} />
          {row.alt && <Line s={row.alt} price={row.price} />}
        </>
      ) : (
        <p className="text-sm text-slate-400">No chart setup tracked yet.</p>
      )}
      <button
        onClick={() => onOpenWatchlist(ticker)}
        className="mt-3 w-full min-h-[44px] rounded-xl border border-slate-700 text-sm font-bold text-slate-100 hover:bg-slate-800/60 transition-colors"
      >
        See all setups and the chart →
      </button>
    </div>
  );
};

export default SetupsCard;
