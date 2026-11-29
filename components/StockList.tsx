// The #stocks route: every stock with a valuation page, grouped the way the five-year model
// sorts them -- PRIME GROWTH, TURBO GROWTH, WATCH LIST, AVOID -- with price, base-case
// target, upside, rating, RS and sector on one row. It is the old home page's list
// (LegacyHome, retired on Oct 27 and deleted on Nov 28) brought back on request and rebuilt
// on the ledger's tokens: the old one laid its columns out in fixed widths and did not fit
// a phone.
//
// Everything it shows comes from `virtual:valuation-list`, built by the same run of the
// model as the ledger's groups (vite.config.ts), so this chunk carries ~12 KB of rows
// rather than the 555 KB of stock definitions behind them.
import React, { useMemo, useState } from 'react';
import { VALUATION_LIST, ValuationRow } from 'virtual:valuation-list';
import { GROUP_ORDER, GROUP_META } from '../groups';
import { usd } from '../format';
import { RatingChip } from './watchlist/RatingChip';
import './tokens.css';
import './PatternWatchlist.css';
import './StockList.css';

type Sort = 'az' | 'upside' | 'rs';
const SORTS: [Sort, string][] = [['az', 'A–Z'], ['upside', 'Upside to base target'], ['rs', 'RS rating']];

const readPref = (key: string, fallback: string) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};
const writePref = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* storage unavailable — non-fatal */ }
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A ticker anywhere in it, a company name or sector at the start of a word: "cat" finds
 *  Caterpillar, not Verizon Communications. */
const matches = (r: ValuationRow, q: string) => {
  if (!q) return true;
  const word = new RegExp(`\\b${escapeRe(q)}`, 'i');
  return r.ticker.toLowerCase().includes(q) || word.test(r.name) || word.test(r.sector);
};

const rsTone = (rs: number) => (rs >= 80 ? 'hi' : rs >= 40 ? 'mid' : 'lo');
const signed = (x: number) => `${x >= 0 ? '+' : ''}${(x * 100).toFixed(0)}%`;

interface StockListProps {
  onOpenStock: (ticker: string) => void;
  headerControls?: React.ReactNode;
}

const StockList: React.FC<StockListProps> = ({ onOpenStock, headerControls }) => {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<Sort>(() => {
    const p = readPref('vl-sort', 'az');
    return SORTS.some(([k]) => k === p) ? p as Sort : 'az';
  });

  // Always grouped; the sort orders the rows inside each group.
  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = VALUATION_LIST.filter(r => matches(r, q));
    if (sortBy === 'upside') rows.sort((a, b) => b.upside - a.upside);
    if (sortBy === 'rs') rows.sort((a, b) => b.rs - a.rs);
    return GROUP_ORDER.map(g => [g, rows.filter(r => r.group === g)] as const).filter(([, items]) => items.length > 0);
  }, [query, sortBy]);

  return (
    <div className="pbw vl">
      <div className="wrap">
        <header>
          <div>
            <h1>Valuations</h1>
            <p>Every stock we cover, grouped by the five-year valuation model. Open one for its scenarios and chart.</p>
          </div>
          {headerControls && <div className="hdr-ctl">{headerControls}</div>}
        </header>

        <div className="tools">
          <div className="tools-row">
            <label className="sortsel">
              <span>Sort</span>
              <select value={sortBy} onChange={e => { const v = e.target.value as Sort; setSortBy(v); writePref('vl-sort', v); }}>
                {SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <input type="search" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Ticker, name or sector" aria-label="Search by ticker, company name or sector" />
          </div>
        </div>

        <div className="vl-list">
          <div className="vl-head" aria-hidden="true">
            <span>Stock</span><span>Price → base target (5 yr)</span><span className="r">Upside</span>
            <span>Rating</span><span className="r">RS</span><span>Sector</span>
          </div>
          {sections.length === 0 ? (
            <div className="empty">No stocks match “{query}”.</div>
          ) : sections.map(([g, items]) => (
            <section key={g} aria-label={GROUP_META[g].label}>
              <div className={`vgroup vg-${g.toLowerCase()}`}>
                {GROUP_META[g].label}<span className="n">{items.length}</span>
                <span className="vl-desc">{GROUP_META[g].desc}</span>
              </div>
              {items.map(r => (
                <button key={r.ticker} type="button" className="vl-row" onClick={() => onOpenStock(r.ticker)}>
                  <span className="vl-tk"><b>{r.ticker}</b><span className="vl-name">{r.name}</span></span>
                  <span className="vl-px">
                    <span>{usd(r.price)}</span><span className="arr" aria-hidden="true">→</span><b>{usd(r.target)}</b>
                  </span>
                  <span className={`vl-up ${r.upside >= 0 ? 'pos' : 'neg'}`}>{signed(r.upside)}</span>
                  <span className="vl-rate"><RatingChip rating={r.rating} /></span>
                  <span className={`vl-rs ${rsTone(r.rs)}`} title="Relative strength rating, 1-99">RS {r.rs}</span>
                  <span className="vl-sector">{r.sector}</span>
                </button>
              ))}
            </section>
          ))}
        </div>

        <p className="foot">Base target is the five-year base case; upside is measured from the latest close. Targets are projections, not promises. Nothing here is financial advice.</p>
      </div>
    </div>
  );
};

export default StockList;
