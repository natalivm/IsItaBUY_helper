// The #themes route: the stocks Morgan Stanley names for 2027, by theme (data/themes2027.ts),
// with our own rating, group, RS and chart setup on each, and the strongest bullish setups
// among them ranked on top (data/themeSetups.ts, written by theme_setups.py).
//
// It joins two build-time summaries rather than importing the stock definitions, for the
// same reason the valuation list does.
import React, { useMemo, useState } from 'react';
import { VALUATION_LIST, ValuationRow } from 'virtual:valuation-list';
import { LEDGER_SUMMARY } from 'virtual:ledger-summary';
import { THEMES, UNRATED, THEME_TICKERS } from '../data/themes2027';
import { THEME_SETUPS, ThemeSetup } from '../data/themeSetups';
import type { PatternStage } from '../data/patternWatchlist';
import { GROUP_META } from '../groups';
import { usd, pct, cap, day } from '../format';
import { RSI_BULL, RSI_BEAR, stretchedBy } from '../momentum';
import { status, Pill } from './setupStatus';
import { RatingChip } from './watchlist/RatingChip';
import './tokens.css';
import './PatternWatchlist.css';
import './ThemesPage.css';

const TOP = 10;
const RATED = new Map(VALUATION_LIST.map(r => [r.ticker, r]));
const DOUBTED = new Set(THEMES.flatMap(t => t.doubts));
const RATING_RANK: Record<ValuationRow['rating'], number> = { 'STRONG BUY': 0, BUY: 1, HOLD: 2, OVERVALUED: 3 };

const signed = (x: number) => `${x >= 0 ? '+' : ''}${(x * 100).toFixed(0)}%`;
const rsTone = (rs: number) => (rs >= 80 ? 'hi' : rs >= 40 ? 'mid' : 'lo');

const Doubt: React.FC = () => (
  <span className="th-doubt" title="Morgan Stanley lists this name among the ones it doubts">MS doubts</span>
);

const SetupPill: React.FC<{ s: Parameters<typeof status>[0]; price: number }> = ({ s, price }) => {
  const st = status(s, price);
  return <Pill st={st} text={st.mid} />;
};

/** Daily RSI: green from 60, red to 40, and a warning once it is stretched the setup's way. */
const Rsi: React.FC<{ rsi: number | null | undefined; direction?: string }> = ({ rsi, direction }) => {
  if (rsi == null) return null;
  const stretch = stretchedBy(rsi, direction);
  const tone = rsi >= RSI_BULL ? 'hi' : rsi <= RSI_BEAR ? 'lo' : 'mid';
  return (
    <span className={`th-rs ${tone}`} title={`Daily RSI ${rsi.toFixed(1)}${stretch ? `, ${stretch}: a snap back is a real risk` : ''}`}>
      RSI {Math.round(rsi)}{stretch && ' ⚠'}
    </span>
  );
};

interface ThemesPageProps {
  onOpenStock: (ticker: string) => void;
  onOpenWatchlist: (ticker: string) => void;
  headerControls?: React.ReactNode;
}

const SetupRow: React.FC<{ s: ThemeSetup; rank: number; onOpen: (ticker: string) => void }> = ({ s, rank, onOpen }) => {
  const r = RATED.get(s.ticker);
  return (
    <li>
      <button type="button" className="th-setup" onClick={() => onOpen(s.ticker)}>
        <span className="th-rank">{rank}</span>
        <span className="th-who">
          <span className="th-line"><b>{s.ticker}</b>{r && <RatingChip rating={r.rating} />}{DOUBTED.has(s.ticker) && <Doubt />}</span>
          <span className="th-sub">{r?.name}</span>
        </span>
        <span className="th-what">
          <span className="th-line"><SetupPill s={{ ...s, stage: s.stage as PatternStage }} price={s.price} /><Rsi rsi={LEDGER_SUMMARY[s.ticker]?.rsi} direction={s.direction} /></span>
          <span className="th-sub">
            {s.auto && <span className="auto-dot" title="Drawn by the detector, not checked by hand" />}
            {s.pattern} · {cap(s.timeframe)}
          </span>
        </span>
        <span className="th-px">
          <span>{usd(s.price)} → <b>{usd(s.target)}</b></span>
          <em>{pct(s.price, s.target)} to chart target</em>
        </span>
        <span className="th-why">{s.why.slice(1).filter(w => !w.endsWith('to the target') && !w.startsWith('Daily RSI')).join(' · ')}</span>
      </button>
    </li>
  );
};

const StockRow: React.FC<{ ticker: string; doubt: boolean } & Pick<ThemesPageProps, 'onOpenStock' | 'onOpenWatchlist'>> =
  ({ ticker, doubt, onOpenStock, onOpenWatchlist }) => {
    const r = RATED.get(ticker);
    if (!r) {
      const u = UNRATED[ticker];
      return (
        <div className="th-row unrated">
          <span className="th-who"><span className="th-line"><b>{u?.name ?? ticker}</b>{doubt && <Doubt />}</span></span>
          <span className="th-none">{u?.why ?? 'Not rated yet'}</span>
        </div>
      );
    }
    const led = LEDGER_SUMMARY[ticker];
    const has = led && !led.main.pattern.toLowerCase().startsWith('no clear pattern');
    return (
      <div className="th-row">
        <button type="button" className="th-who" onClick={() => onOpenStock(ticker)} title={`Open ${ticker}'s valuation`}>
          <span className="th-line"><b>{ticker}</b>{doubt && <Doubt />}</span>
          <span className="th-sub">{r.name}</span>
        </button>
        <span className="th-rate"><RatingChip rating={r.rating} /><span className="th-sub">{GROUP_META[r.group].label}</span></span>
        <span className="th-px">
          <span>{usd(r.price)} → <b>{usd(r.target)}</b></span>
          <em className={r.upside >= 0 ? 'pos' : 'neg'}>{signed(r.upside)} in 5 years</em>
        </span>
        <span className="th-nums">
          <Rsi rsi={led?.rsi} direction={has ? led.main.direction : undefined} />
          <span className={`th-rs ${rsTone(r.rs)}`} title="Relative strength rating against the market, 1-99">RS {r.rs}</span>
        </span>
        {has ? (
          <button type="button" className="th-chart" onClick={() => onOpenWatchlist(ticker)} title={`Open ${ticker}'s chart setups`}>
            <SetupPill s={led.main} price={led.price} />
          </button>
        ) : <span className="th-chart th-none">No clear pattern</span>}
      </div>
    );
  };

const ThemesPage: React.FC<ThemesPageProps> = ({ onOpenStock, onOpenWatchlist, headerControls }) => {
  const [all, setAll] = useState(false);
  const shown = all ? THEME_SETUPS : THEME_SETUPS.slice(0, TOP);
  const counts = useMemo(() => {
    const c = { 'STRONG BUY': 0, BUY: 0, HOLD: 0, OVERVALUED: 0 };
    THEME_TICKERS.forEach(t => { const r = RATED.get(t); if (r) c[r.rating]++; });
    return c;
  }, []);
  // Best rating first inside a theme, then the larger upside. Doubted names stay below.
  const order = (ts: string[]) => [...ts].sort((a, b) => {
    const x = RATED.get(a), y = RATED.get(b);
    if (!x || !y) return x ? -1 : y ? 1 : 0;
    return RATING_RANK[x.rating] - RATING_RANK[y.rating] || y.upside - x.upside;
  });

  return (
    <div className="pbw th">
      <div className="wrap">
        <header>
          <div>
            <h1>2027 themes</h1>
            <p>
              The {THEME_TICKERS.length} stocks Morgan Stanley names in its 2027 outlook, rated by our own model.
              The themes and the names are theirs. The ratings, targets and chart setups are ours.
            </p>
          </div>
          {headerControls && <div className="hdr-ctl">{headerControls}</div>}
        </header>

        <p className="th-counts">
          {(Object.keys(counts) as ValuationRow['rating'][]).map(k => (
            <span key={k}><RatingChip rating={k} /> {counts[k]}</span>
          ))}
        </p>

        <section aria-labelledby="th-bull">
          <h2 id="th-bull">Most bullish setups</h2>
          <p className="th-lead">
            Ranked like the home page: stage, momentum, trend and how much of the move is left.
            {THEME_SETUPS[0] && <> Prices as of {day(THEME_SETUPS[0].priceDate)}.</>}{' '}
            <span className="auto-dot" aria-hidden="true" /> means the detector drew it and nobody has checked it.
          </p>
          {shown.length === 0 ? <p className="th-lead">No bullish setup among these stocks right now.</p> : (
            <ol className="th-setups">
              {shown.map((s, i) => <SetupRow key={s.ticker} s={s} rank={i + 1} onOpen={onOpenWatchlist} />)}
            </ol>
          )}
          {THEME_SETUPS.length > TOP && (
            <button type="button" className="ctl th-more" aria-expanded={all} onClick={() => setAll(v => !v)}>
              {all ? `Show the top ${TOP}` : `Show all ${THEME_SETUPS.length} bullish setups`}
            </button>
          )}
        </section>

        <section aria-labelledby="th-all">
          <h2 id="th-all">By theme</h2>
          {THEMES.map(t => (
            <section className="th-theme" key={t.name} aria-label={t.name}>
              <h3>{t.name}<span>{t.number}</span></h3>
              {t.likes.length + t.doubts.length === 0 && <p className="th-none">Morgan Stanley names no stocks here.</p>}
              {order(t.likes).map(k => <StockRow key={k} ticker={k} doubt={false} {...{ onOpenStock, onOpenWatchlist }} />)}
              {order(t.doubts).map(k => <StockRow key={k} ticker={k} doubt {...{ onOpenStock, onOpenWatchlist }} />)}
            </section>
          ))}
        </section>

        <p className="foot">
          Theme names and figures: Morgan Stanley 2027 Year-Ahead Outlook, as summarized by ZeroHedge on Dec 24, 2026.
          European and Japanese names are priced on their US over-the-counter lines. Five-year targets are our base case.
          Targets are projections, not promises. Nothing here is financial advice.
        </p>
      </div>
    </div>
  );
};

export default ThemesPage;
