// One ledger row and, when open, its expanded panel.
//
// The row used to be a `div role="button"` with real buttons inside it (the ticker link and
// the close control). A button cannot contain other interactive controls -- screen readers
// flatten or skip them and keyboard focus order gets ambiguous. Now the row is a plain
// container that still toggles on a click anywhere (a convenience for the mouse), and the
// accessible control is the chevron, a real button carrying aria-expanded. The flags keep
// their hover titles, which an invisible overlay button would have swallowed.
import React, { useEffect, useRef } from 'react';
import type { PatternStock } from '../../data/patternWatchlist';
import { status, Icon } from '../setupStatus';
import { usd, pct, cap, day } from '../../format';
import { momentumOf, stretchedBy } from '../../momentum';
import { isNearEntry } from '../../setupFacets';
import { Flag, Undone, undoneBy } from './panels';
import { flagFor } from './marketClock';
import { Detail } from './Detail';
import { VALUATION } from 'virtual:valuation-groups';
import { RatingChip } from './RatingChip';
import { Bolt, Chev, Cross } from './icons';

export interface Row { ticker: string; name: string; setup: PatternStock | null }

// Every row shows its RSI so the RSI sort reads as an order; the bolt and the accent mark
// only the setups momentum backs, and a warning marks momentum stretched far enough to be
// its own risk.
const MomentumFlag: React.FC<{ s: PatternStock }> = ({ s }) => {
  if (s.rsi == null) return null;
  const m = momentumOf(s.rsi, s.direction);
  const stretch = stretchedBy(s.rsi, s.direction);
  const side = s.direction === 'up' ? 'long' : 'short';
  const title = stretch
    ? `Daily RSI ${s.rsi.toFixed(1)} — ${stretch}. The move still backs this ${side}, but it is extended `
      + `enough that a snap back toward the mean is a real risk. It can stay ${stretch} longer than it `
      + `looks sustainable, so this is a caution rather than a signal to fade.`
    : m === 'with'
      ? `Daily RSI ${s.rsi.toFixed(1)} backs this ${side} — actionable now`
      : `Daily RSI ${s.rsi.toFixed(1)}`;
  return (
    <span className={`flag mom${m === 'with' ? '' : ' off'}${stretch ? ' stretched' : ''}`} title={title}>
      {m === 'with' && <Bolt />}RSI {Math.round(s.rsi)}{stretch ? ' ⚠' : ''}
    </span>
  );
};

const Levels: React.FC<{ s: PatternStock | null }> = ({ s }) => {
  const dash = (k: string, n: string) => <span className={`lvl ${n}`} data-k={k}><b className="faintb">—</b></span>;
  if (!s || (s.direction === 'both' && s.goalUp == null)) return <>{dash('Target', 'l1')}{dash('Invalidation', 'l2')}</>;
  if (s.direction === 'both') {
    return (
      <>
        <span className="lvl two l1" data-k="Goals"><b className="k-tgt">↑{usd(s.goalUp!)}</b><b className="k-inv">↓{usd(s.goalDown!)}</b></span>
        <span className="lvl l2" data-k="Side"><small>no side yet</small><b className="faintb">—</b></span>
      </>
    );
  }
  const tCls = s.target! < s.price ? 'k-inv' : 'k-tgt';
  return (
    <>
      <span className="lvl l1" data-k="Target"><small className={tCls}>{pct(s.price, s.target!)}</small><b className={tCls}>{usd(s.target!)}</b></span>
      <span className="lvl l2" data-k="Invalidation"><small className="k-inv">{pct(s.price, s.invalidation!)}</small><b>{usd(s.invalidation!)}</b></span>
    </>
  );
};

export const LedgerRow: React.FC<{
  row: Row; hasPage: boolean; open: boolean; onToggle: () => void; onOpenPage: (ticker: string) => void;
}> = ({ row, hasPage, open, onToggle, onOpenPage }) => {
  const s = row.setup, st = status(s, s?.price), id = 'd-' + row.ticker;
  const rating = VALUATION[row.ticker]?.rating;
  const item = useRef<HTMLDivElement>(null);

  // Opening lifts the row to the top of the screen so its panel is whole;
  // the row header then sticks there, keeping the close control in reach.
  useEffect(() => {
    if (!open) return;
    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const frame = requestAnimationFrame(() => item.current?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <div className={`item${open ? ' open' : ''}`} ref={item}>
      {/* Click anywhere on the row toggles it; the keyboard and screen-reader control is the
          toggle button at the end. Buttons inside stop the click so they do only their own job. */}
      <div className="row-btn" onClick={onToggle}>
        <span className="tk">
          {/* Only the ticker itself opens the valuation page; the rest of the row expands. */}
          {hasPage ? (
            <button type="button" className="tk-link" title={`Open ${row.ticker} valuation`}
              onClick={e => { e.stopPropagation(); onOpenPage(row.ticker); }}>
              <b>{row.ticker}</b>
            </button>
          ) : <b>{row.ticker}</b>}
          {/* The valuation verdict beside the ticker, so "is it cheap?" sits next to "is the
              chart right?" on every row. It opens the same page the ticker does. */}
          {rating && <RatingChip rating={rating} />}
          {/* A green check for a stock somebody read against the charts. The row no longer
              carries a red dot for a machine drawing: 153 of 191 rows had one, so it marked
              nothing. The setup list in the expanded row still marks each drawing. */}
          {s?.checkedOn && (
            <i className="check-dot stock" role="img" aria-label="Checked by hand"
              title={`${row.ticker} was checked by hand on ${day(s.checkedOn)}`} />
          )}
          <span>{row.name}</span>
        </span>
        <span className="stcell">
          <span className={`pill ${st.cls}`} title={st.label}>
            <Icon name={!s ? 'dash' : st.group === 'undone' || st.group === 'atrisk' || st.group === 'update' ? st.icon : s.direction === 'both' ? 'clock' : s.direction === 'down' ? 'down' : 'up'} />{st.short}
          </span>
        </span>
        <span className="meta">
          {s && <span className="txt">{s.pattern} · {cap(s.timeframe || 'daily')}</span>}
          <Flag text={s ? flagFor(s.timeframe, s.flag) : undefined} />
          <Flag text={s?.tag} keyFlag />
          <Undone pct={undoneBy(s, s?.price)} tf={s?.timeframe} near={isNearEntry(s, s?.price)} />
          {s?.agree && s.agree.n > 1 && <span className="flag agree" title="Stored setups pointing to a similar target">{s.agree.n} agree</span>}
          {s && <MomentumFlag s={s} />}
        </span>
        <Levels s={s} />
        <button type="button" className="toggle" aria-expanded={open} aria-controls={id}
          aria-label={`${open ? 'Close' : 'Show'} ${row.ticker} setups`}
          onClick={e => { e.stopPropagation(); onToggle(); }}>
          {open ? <Cross /> : <Chev />}
        </button>
      </div>
      <div id={id} hidden={!open}>
        {open && (s
          ? <Detail s={s} st={st} onOpenPage={hasPage ? onOpenPage : undefined} />
          : <div className="empty-detail">No trading setup tracked for {row.ticker} yet.</div>)}
      </div>
    </div>
  );
};
