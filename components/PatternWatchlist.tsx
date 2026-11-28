import React, { useEffect, useMemo, useState } from 'react';
import { PATTERN_STOCKS, PatternStock } from '../data/patternWatchlist';
import { status, Group } from './setupStatus';
import { pct0, day } from '../format';
import { momentumOf } from '../momentum';
import { GROUP_ORDER, GROUP_META, StockGroup } from '../groups';
import { VALUATION_GROUPS } from 'virtual:valuation-groups';
import { LedgerRow, Row } from './watchlist/LedgerRow';
import { Bolt } from './watchlist/icons';
import './tokens.css';
import './PatternWatchlist.css';

// The #watchlist route: one scannable ledger of tickers. Clicking the ticker opens the
// stock's valuation page; clicking anywhere else on the row unfolds its trading setups --
// every setup tracked on the stock listed on the left, the selected one's chart, stage and
// rules on the right (components/watchlist/). Stocks we cover that have no pattern data yet
// are listed with empty fields.

const GROUPS: [Group | 'all', string][] = [['all', 'All'], ['confirmed', 'Confirmed'], ['atrisk', 'At risk'], ['pending', 'Pending'], ['update', 'Needs update'], ['target', 'Target reached'], ['failed', 'Failed'], ['none', 'No data']];

// ── Rows ──

const toTarget = (s: PatternStock | null) => !s ? -Infinity : s.direction === 'both' && s.goalUp == null ? -Infinity : s.direction === 'both'
  ? Math.max(Math.abs(pct0(s.price, s.goalUp!)), Math.abs(pct0(s.price, s.goalDown!)))
  : Math.abs(pct0(s.price, s.target!));

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** How well a row matches the search box: 0 is no match, higher is better.
 *
 *  A company name only counts at the start of a word. Searching "CAT" used to return
 *  Verizon Communications, because "cat" sits inside the word -- which reads as the
 *  wrong row opening rather than as a search hit. */
function searchRank(r: Row, q: string): number {
  const tk = r.ticker.toLowerCase();
  if (tk === q) return 4;
  if (tk.startsWith(q)) return 3;
  if (new RegExp(`\\b${escapeRe(q)}`, 'i').test(r.name)) return 2;
  return tk.includes(q) ? 1 : 0;
}

const readPref = (key: string, fallback: string) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};
const writePref = (key: string, value: string) => {
  try { localStorage.setItem(key, value); } catch { /* storage unavailable — non-fatal */ }
};

// ── Page ──

interface PatternWatchlistProps {
  /** Ticker and name for every stock with a valuation page — all this list needs from
   *  them, and ~3 KB against the 555 KB the definitions themselves cost. Built at build
   *  time by `stockCatalog()` in vite.config.ts. */
  catalog: { ticker: string; name: string }[];
  onOpenStock: (ticker: string) => void;
  headerControls?: React.ReactNode;
  /** Pre-fill the search box — the landing page links here filtered to one symbol. */
  initialQuery?: string;
}

// The valuation groups, plus a section for ledger entries with no valuation page.
// From groups.ts, which has no dependencies -- constants.ts would pull every stock file in.
type VGroup = StockGroup | 'UNCOVERED';
const VGROUP_ORDER: VGroup[] = [...GROUP_ORDER, 'UNCOVERED'];
const VGROUP_LABEL: Record<VGroup, string> = {
  ...Object.fromEntries(GROUP_ORDER.map(g => [g, GROUP_META[g].label])) as Record<StockGroup, string>,
  UNCOVERED: 'NOT COVERED',
};

// Valuation groups (PRIME / TURBO / WATCH / AVOID), computed at build time
// (`valuation-groups` in vite.config.ts). This used to import services/universe after first
// paint -- every stock definition and the projection service, 340 KB -- to work out four
// words per stock. A stock with no valuation page (SPY, QQQ and the watchlist-only symbols)
// has no group and lands in "Not covered".
const groupOf = VALUATION_GROUPS as Record<string, VGroup>;

const PatternWatchlist: React.FC<PatternWatchlistProps> = ({ catalog, onOpenStock, headerControls, initialQuery = '' }) => {
  const [filter, setFilter] = useState<string>(() => readPref('pbw-filter', 'all'));
  const [sortBy, setSortBy] = useState<'default' | 'target' | 'momentum'>(() => {
    const p = readPref('pbw-sort', 'default');
    return p === 'target' || p === 'momentum' ? p : 'default';
  });
  const [query, setQuery] = useState(initialQuery);
  // `#watchlist/TICKER` names one stock; typing in the box is a search. They used to be
  // the same thing, which worked only while tickers were long: "D" for Dominion matched
  // every ticker containing a d and every company name with a word starting with one, so
  // the landing page's "See D in the watchlist" opened 22 rows. `picked` holds the ticker
  // the route named and is cleared the moment the box is edited, so the link selects and
  // the box still searches.
  const [picked, setPicked] = useState(initialQuery);
  // One row open at a time: opening another closes the last, so the ledger
  // never turns into a stack of panels.
  const [openTicker, setOpenTicker] = useState<string | null>(null);
  const [grouped, setGrouped] = useState(() => readPref('pbw-grouped', '1') !== '0');

  useEffect(() => { setQuery(initialQuery); setPicked(initialQuery); }, [initialQuery]);

  // Escape closes the open row, wherever focus happens to be.
  useEffect(() => {
    if (!openTicker) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenTicker(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openTicker]);

  // Pattern stocks first (in curated order), then every covered stock that has no setup yet.
  const allRows = useMemo<Row[]>(() => {
    const seen = new Set(PATTERN_STOCKS.map(s => s.ticker));
    const named = new Map(catalog.map(c => [c.ticker, c.name]));
    const withSetup = PATTERN_STOCKS.map(s => ({ ticker: s.ticker, name: named.get(s.ticker) ?? s.name, setup: s }));
    const missing = catalog
      .filter(c => !seen.has(c.ticker))
      .sort((a, b) => a.ticker.localeCompare(b.ticker))
      .map(c => ({ ticker: c.ticker, name: c.name, setup: null }));
    return [...withSetup, ...missing];
  }, [catalog]);

  const hasPage = useMemo(() => new Set(catalog.map(c => c.ticker)), [catalog]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: allRows.length };
    allRows.forEach(r => { const g = status(r.setup).group; c[g] = (c[g] || 0) + 1; });
    return c;
  }, [allRows]);

  const activeFilter = filter === 'all' || counts[filter] ? filter : 'all';
  // How many setups RSI currently backs -- shown on the momentum chip when it is off.
  const hotCount = useMemo(
    () => allRows.filter(r => momentumOf(r.setup?.rsi, r.setup?.direction) === 'with').length,
    [allRows],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    // Only when the ledger actually holds that ticker: a route naming a stock that is not
    // here falls back to the search, rather than showing an empty page.
    const sel = picked.trim().toLowerCase();
    const exact = sel && allRows.some(r => r.ticker.toLowerCase() === sel) ? sel : '';
    const out = allRows.filter(r =>
      (activeFilter === 'all' || status(r.setup).group === activeFilter)
      && (exact ? r.ticker.toLowerCase() === exact : (!q || searchRank(r, q) > 0)));
    // With a query and no sort chosen, the best match leads: searching CAT should put
    // Caterpillar first, not leave it under whatever the stored order happened to be.
    if (q && sortBy === 'default') out.sort((a, b) => searchRank(b, q) - searchRank(a, q));
    if (sortBy === 'target') out.sort((a, b) => toTarget(b.setup) - toTarget(a.setup));
    if (sortBy === 'momentum') {
      // Straight RSI, strongest first; stocks with no reading go last. Whether
      // momentum backs a setup's direction still shows on the row's bolt badge,
      // so the ranking stays a plain, readable number.
      out.sort((a, b) => (b.setup?.rsi ?? -1) - (a.setup?.rsi ?? -1));
    }
    return out;
  }, [allRows, activeFilter, query, picked, sortBy]);

  // The filtered, sorted rows split into the four valuation groups, in order, plus the
  // ledger entries that have no valuation page. Order and sort inside each group are
  // whatever `rows` already decided, so the sort chips keep working.
  const sections = useMemo(() => {
    if (!grouped) return null;
    const by: Record<string, typeof rows> = {};
    rows.forEach(r => {
      const g = groupOf[r.ticker] ?? 'UNCOVERED';
      (by[g] ||= []).push(r);
    });
    return VGROUP_ORDER.map(k => [k, VGROUP_LABEL[k], by[k] || []] as const)
      .filter(([, , items]) => items.length > 0);
  }, [rows, grouped]);

  const asOf = useMemo(() => PATTERN_STOCKS.map(s => s.priceDate).sort().pop(), []);

  return (
    <div className="pbw">
      <div className="wrap">
        <header>
          <div>
            {asOf && <div className="asof">Prices as of {day(asOf)}</div>}
          </div>
          {headerControls && <div className="hdr-ctl">{headerControls}</div>}
        </header>

        <div className="tools">
          <div className="summary" role="group" aria-label="Filter by status">
            {GROUPS.map(([k, l]) => {
              const n = counts[k] || 0;
              if (k !== 'all' && !n) return null;
              return (
                <button key={k} className="chip" aria-pressed={activeFilter === k}
                  onClick={() => { setFilter(k); writePref('pbw-filter', k); }}>
                  {l}<span className="n">{n}</span>
                </button>
              );
            })}
            <button className="chip pctchip" aria-pressed={sortBy === 'target'} title="Sort by highest % to target"
              onClick={() => { const next = sortBy === 'target' ? 'default' : 'target'; setSortBy(next); writePref('pbw-sort', next); }}>
              %<span className="n">{sortBy === 'target' ? '↓' : ''}</span>
            </button>
            <button className="chip" aria-pressed={grouped}
              title="Split the list into PRIME GROWTH / TURBO GROWTH / WATCH LIST / AVOID"
              onClick={() => { const next = !grouped; setGrouped(next); writePref('pbw-grouped', next ? '1' : '0'); }}>
              Groups
            </button>
            <button className="chip momchip" aria-pressed={sortBy === 'momentum'}
              title="Sort by daily RSI, highest first. The bolt marks setups RSI backs (≥60 for a long, ≤40 for a short)"
              onClick={() => { const next = sortBy === 'momentum' ? 'default' : 'momentum'; setSortBy(next); writePref('pbw-sort', next); }}>
              <Bolt /><span className="n">{sortBy === 'momentum' ? '↓' : hotCount || ''}</span>
            </button>
          </div>
          <input type="search" value={query}
            onChange={e => { setQuery(e.target.value); setPicked(''); }}
            placeholder="Search ticker or company" aria-label="Search ticker or company" />
        </div>

        <div className="ledger">
          <div className="head" aria-hidden="true">
            <span>Stock</span><span>Status</span><span className="pc">Pattern</span><span className="r">Target</span><span className="r">Invalidation</span><span></span>
          </div>
          <div className="rows">
            {rows.length === 0
              ? <div className="empty">No stocks match this filter.</div>
              : sections
                ? sections.map(([key, label, items]) => (
                  <React.Fragment key={key}>
                    <div className={`vgroup vg-${key.toLowerCase()}`}>
                      {label}<span className="n">{items.length}</span>
                    </div>
                    {items.map(r => (
                      <LedgerRow key={r.ticker} row={r} hasPage={hasPage.has(r.ticker)}
                        open={openTicker === r.ticker}
                        onToggle={() => setOpenTicker(t => t === r.ticker ? null : r.ticker)}
                        onOpenPage={onOpenStock} />
                    ))}
                  </React.Fragment>
                ))
                : rows.map(r => (
                  <LedgerRow key={r.ticker} row={r} hasPage={hasPage.has(r.ticker)}
                    open={openTicker === r.ticker}
                    onToggle={() => setOpenTicker(t => t === r.ticker ? null : r.ticker)}
                    onOpenPage={onOpenStock} />
                ))}
          </div>
        </div>

        <p className="foot">Percentages are measured from the latest close shown for each stock. Targets are projections, not promises. Nothing here is financial advice.</p>
      </div>
    </div>
  );
};

export default PatternWatchlist;

