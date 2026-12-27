import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { WEEKLY_FEATURE, HotSetup, EarningsEvent } from '../data/weeklyFeature';
import { LANDING_ROWS, LEDGER_STATS, LandingRow } from 'virtual:landing-ledger';
import { status, Pill } from './setupStatus';
import { usd, pct, day, cap, weekDays } from '../format';
import { RSI_BULL, RSI_BEAR } from '../momentum';
import './Landing.css';

// Landing page — the first thing a visitor sees. Two lists, both rebuilt once a
// week before Monday's open by weekly_feature.py:
//   · the week's hottest setups (3 bullish + 3 bearish), each opening the watchlist
//     to that symbol, and
//   · the covered stocks reporting earnings during the week, each card opening
//     that stock's setup in the watchlist.
// The two lists come from data/weeklyFeature.ts — no scoring here. The setup
// shown beside an earnings card, and every card's stage and price, are read live from
// the ledger instead (through `virtual:landing-ledger`, a build-time slice of
// data/patternWatchlist.ts): stages move with the daily price run, and this list is
// only rewritten weekly.

const SLOT: Record<EarningsEvent['time'], string> = {
  bmo: 'Before the open',
  amc: 'After the close',
  tbd: 'Time not set',
};

// The weekday columns are too narrow for the full wording.
const SHORT_SLOT: Record<EarningsEvent['time'], string> = {
  bmo: 'BMO',
  amc: 'AMC',
  tbd: 'TBD',
};

// "Mon, Oct 27" — the weekday matters more than the year on a one-week list.
const weekday = (s: string) =>
  new Date(s + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

const span = (from: string, to: string) =>
  new Date(from + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  + ' – ' + day(to);

const Arrow = () => (
  <svg className="arr" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ── Motion ──

// One shared rhythm so the page resolves top to bottom instead of all at once.
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as const },
});

/** Counts from 0 to `to` on mount; returns `to` immediately for reduced motion. */
function useCountUp(to: number, ms = 900) {
  const still = useReducedMotion();
  const [n, setN] = useState(still ? to : 0);
  useEffect(() => {
    if (still) { setN(to); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));   // ease-out
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, still]);
  return n;
}

// ── Sparkline ──

interface Bars { t: string[]; c: number[] }
const barsCache = new Map<string, Bars | null>();

/** Last ~90 daily closes for a ticker, from the same files the setup charts read. */
function useBars(ticker: string) {
  const [bars, setBars] = useState<Bars | null>(() => barsCache.get(ticker) ?? null);
  useEffect(() => {
    if (barsCache.has(ticker)) { setBars(barsCache.get(ticker) ?? null); return; }
    let live = true;
    fetch(`${import.meta.env.BASE_URL}bars/${ticker}_daily.json`)
      .then(r => (r.ok ? r.json() : null))
      .then((b: Bars | null) => { barsCache.set(ticker, b); if (live) setBars(b); })
      .catch(() => { barsCache.set(ticker, null); });
    return () => { live = false; };
  }, [ticker]);
  return bars;
}

const SPARK_DAYS = 90;

/** Three months of closes as a filled line, drawn in once. Decorative — the
 *  real chart with levels and trendlines is one click away in the watchlist. */
const Sparkline: React.FC<{ ticker: string; dn: boolean }> = ({ ticker, dn }) => {
  const bars = useBars(ticker);
  const still = useReducedMotion();
  const id = `sp-${ticker}`;

  const path = useMemo(() => {
    if (!bars?.c?.length) return null;
    const c = bars.c.slice(-SPARK_DAYS);
    const lo = Math.min(...c), hi = Math.max(...c), range = hi - lo || 1;
    const x = (i: number) => (i / (c.length - 1)) * 100;
    const y = (v: number) => 26 - ((v - lo) / range) * 24;
    const line = c.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join(' ');
    return { line, fill: `${line} L100 28 L0 28 Z`, end: [x(c.length - 1), y(c[c.length - 1])] as const };
  }, [bars]);

  if (!path) return <div className="spark ph" aria-hidden="true" />;

  return (
    <div className={`spark ${dn ? 'dn' : 'up'}`} aria-hidden="true">
      <svg viewBox="0 0 100 28" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={path.fill} fill={`url(#${id})`} stroke="none"
          initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }} />
        <motion.path d={path.line} fill="none" stroke="currentColor" strokeWidth="1.4"
          strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }} />
      </svg>
      <motion.i style={{ left: `${path.end[0]}%`, top: `${(path.end[1] / 28) * 100}%` }}
        initial={still ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: still ? 0 : 1, type: 'spring', stiffness: 420, damping: 18 }} />
    </div>
  );
};

// ── Meters ──

/** How far price has travelled from the level that kills the setup to the one
 *  that pays it: invalidation at 0%, target at 100%. */
const TargetMeter: React.FC<{ h: HotSetup }> = ({ h }) => {
  const still = useReducedMotion();
  const inval = h.invalidation;
  if (inval == null || inval === h.target) return null;
  const k = Math.min(1, Math.max(0, (h.price - inval) / (h.target - inval)));
  return (
    <div className="meter" title={`${(k * 100).toFixed(0)}% of the way from invalidation to target`}>
      <div className="track">
        <motion.span className="fill"
          initial={still ? false : { width: 0 }} animate={{ width: `${k * 100}%` }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} />
        <motion.span className="knob"
          initial={still ? false : { left: 0 }} animate={{ left: `${k * 100}%` }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <div className="ends">
        <span className="dn">{usd(inval)}<em>invalidation</em></span>
        <span className="tg">{usd(h.target)}<em>target</em></span>
      </div>
    </div>
  );
};

/** RSI 0-100 with the 40/60 regime bands marked. Lit when it backs the setup. */
const RsiBar: React.FC<{ rsi: number; dn: boolean }> = ({ rsi, dn }) => {
  const backs = dn ? rsi <= RSI_BEAR : rsi >= RSI_BULL;
  return (
    <div className={`rsi${backs ? ' on' : ''}`} title={`Daily RSI ${rsi.toFixed(1)}${backs ? ' — backs this setup' : ''}`}>
      <span className="k">RSI</span>
      <span className="bar"><i style={{ left: `${Math.min(100, Math.max(0, rsi))}%` }} /></span>
      <span className="v num">{Math.round(rsi)}</span>
    </div>
  );
};

// ── Hottest setups ──

// `hot` is a WEEKLY snapshot, so by Wednesday its stage and price can both be wrong:
// EME and ANET were still reading "Break confirmed" after the ledger had moved them to
// `retest`, and ANET's card showed $177.20 against a live $187.00, which also skewed its
// meter and its % to target. The weekly cadence exists to keep the SELECTION steady --
// the week's shortlist should not change under the reader every evening -- and it was
// quietly freezing the facts on the card as well. Those are separate things: being
// ranked last week is fine, asserting last week's stage is not. So the card reads stage,
// price and RSI live from the ledger, exactly as the earnings cards beside it already do,
// and only which six setups appear stays weekly.
function liveView(h: HotSetup, row?: LandingRow): HotSetup {
  if (!row) return h;
  const same = (s: LandingRow['main'] | null) =>
    !!s && s.pattern === h.pattern && s.timeframe === h.timeframe && s.direction === h.direction;
  // A featured setup is always one the row shows, since hot_setups only considers main+alt.
  const live = same(row.main) ? row.main : same(row.alt) ? row.alt : undefined;
  if (!live) return h;
  return {
    ...h,
    stage: live.stage,
    price: row.price ?? h.price,
    priceDate: row.priceDate ?? h.priceDate,
    rsi: row.rsi ?? h.rsi,
    target: live.target ?? h.target,
    invalidation: live.invalidation ?? h.invalidation,
  };
}

const HotCard: React.FC<{ h: HotSetup; rank: number; onOpenWatchlist: (ticker: string) => void }> = ({ h, rank, onOpenWatchlist }) => {
  const st = status(h);
  const dn = h.direction === 'down';
  return (
    <motion.article className={`hot ${dn ? 'dn' : 'up'}`} {...rise(rank)}
      whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 320, damping: 26 }}>
      <span className="rank" aria-hidden="true">{rank + 1}</span>

      <div className="hot-top">
        <div className="sym">
          <b>{h.ticker}</b>
          <span>{h.name}</span>
        </div>
        <div className="hot-tags">
          <Pill st={st} text={st.mid} />
          {h.rsi != null && <RsiBar rsi={h.rsi} dn={dn} />}
        </div>
      </div>

      <Sparkline ticker={h.ticker} dn={dn} />

      <div className="hot-move">
        <span className="now num">{usd(h.price)}</span>
        <Arrow />
        <span className="tgt num">{usd(h.target)}</span>
        <span className={`delta ${dn ? 'dn' : 'up'}`}>{pct(h.price, h.target)}</span>
      </div>

      <TargetMeter h={h} />

      <div className="hot-meta">
        <span className="pat">{h.pattern} · {cap(h.timeframe)}</span>
      </div>

      {/* Why it ranks, in two lines: the score itself means nothing to a reader. */}
      {h.why && h.why.length > 0 && (
        <ul className="why">
          {h.why.map(w => <li key={w}>{w}</li>)}
        </ul>
      )}

      <button className="go" onClick={() => onOpenWatchlist(h.ticker)}>
        See {h.ticker} in the watchlist<Arrow />
      </button>
    </motion.article>
  );
};

// ── Reporting this week ──

const EarningsRow: React.FC<{
  e: EarningsEvent;
  setup?: LandingRow['main'];
  checked?: boolean;
  onOpenWatchlist: (ticker: string) => void;
}> = ({ e, setup, checked, onOpenWatchlist }) => {
  const st = status(setup ?? null);
  return (
    <li>
      <button className="erow" onClick={() => onOpenWatchlist(e.ticker)}
        title={`Open ${e.ticker}'s setup in the watchlist`}>
        <span className="etop">
          <b>{e.ticker}</b>
          <span className="slot" title={SLOT[e.time] + (e.estimated ? ' (date not confirmed)' : '')}>
            {SHORT_SLOT[e.time]}{e.estimated && '*'}
          </span>
        </span>
        <span className="ename">{e.name}</span>
        <Pill st={st} text={st.mid} />
        <span className="epat">
          {setup ? `${setup.pattern} · ${cap(setup.timeframe)}` : 'No setup posted yet'}
          {checked && <i className="check-dot" title="Checked by hand" />}
        </span>
      </button>
    </li>
  );
};

// The reader's own date, YYYY-MM-DD.
function todayIso(): string {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

// Days left until a report, as a label — the week reads differently on Thursday.
function countdown(iso: string): string | null {
  const d = Math.round((Date.parse(iso + 'T12:00:00') - Date.parse(todayIso() + 'T12:00:00')) / 86_400_000);
  if (d < 0) return 'Reported';
  if (d === 0) return 'Today';
  if (d === 1) return 'Tomorrow';
  return `In ${d} days`;
}

// ── Page ──

interface LandingProps {
  /** How many stocks have a valuation page — the "covered" stat, and the only thing this
   *  page ever needed from the stock definitions. Passed as a count so the landing route
   *  does not pull them in. */
  covered: number;
  /** Open the watchlist, optionally pre-filtered to one symbol. */
  onOpenWatchlist: (ticker?: string) => void;
  /** Open the valuation list (#stocks), grouped PRIME / TURBO / WATCH / AVOID. */
  onOpenStocks: () => void;
  onOpenThemes: () => void;
  headerControls?: React.ReactNode;
}

/** One figure. With `onClick` it is a button that opens the ledger on that filter. */
const Stat: React.FC<{ n: number; label: string; tone?: string; onClick?: () => void; hint?: string }> = ({ n, label, tone, onClick, hint }) => {
  const shown = useCountUp(n);
  const body = (
    <>
      <b className="num">{shown}</b>
      <span>{label}</span>
    </>
  );
  return onClick
    ? <button className={`stat link${tone ? ' ' + tone : ''}`} onClick={onClick} title={hint}>{body}</button>
    : <div className={`stat${tone ? ' ' + tone : ''}`}>{body}</div>;
};

/** Open the ledger with a filter already chosen. The ledger reads its filter preference on
 *  mount, so setting it first is enough; storage being unavailable only loses the preset. */
const openFiltered = (show: string, open: () => void) => {
  try { localStorage.setItem('pbw-show', show); } catch { /* the plain ledger still opens */ }
  open();
};

const Landing: React.FC<LandingProps> = ({ covered, onOpenWatchlist, onOpenStocks, onOpenThemes, headerControls }) => {
  const { weekOf, weekEnd, hot, earnings } = WEEKLY_FEATURE;
  const still = useReducedMotion();
  // The lists are posted at Friday's close, so from then until Monday they describe the
  // coming week, and "this week" would name the one that just ended.
  const when = todayIso() < weekOf ? 'next week' : 'this week';

  const setups = useMemo(() => new Map(LANDING_ROWS.map(r => [r.ticker, r])), []);

  const stats = useMemo(
    () => ({ covered, ...LEDGER_STATS, reporting: earnings.length }),
    [covered, earnings],
  );

  // The cards now carry the ledger's prices, so this is the price run's date, not the
  // date the shortlist was chosen. Every entry shares it, so the first one covers them all.
  const pricedOn = hot.map(h => setups.get(h.ticker)?.priceDate).find(Boolean)
    ?? hot.find(h => h.priceDate)?.priceDate;

  const byDay = useMemo(
    () => weekDays(weekOf).map(iso => ({ iso, evs: earnings.filter(e => e.date === iso) })),
    [earnings, weekOf],
  );

  return (
    <div className="pbw lnd">
      <div className="aura" aria-hidden="true" />
      <div className="wrap">
        <header>
          <div className="intro">
            <motion.div className="kicker" {...rise(0)}>Week of {span(weekOf, weekEnd)}</motion.div>
            <motion.h1 {...rise(1)}>Is It a <em>BUY</em>?</motion.h1>
            <motion.p {...rise(2)}>
              Chart setups and five-year valuations, refreshed every session.
              Here is what the week looks like.
            </motion.p>
            <motion.div className="ctas" {...rise(3)}>
              <motion.button className="all" onClick={() => onOpenWatchlist()}
                whileHover={still ? undefined : { x: 3 }}
                transition={{ type: 'spring', stiffness: 380, damping: 24 }}>
                Open the full watchlist<Arrow />
              </motion.button>
              <button className="all alt" onClick={onOpenStocks}>Valuations</button>
              <button className="all alt" onClick={onOpenThemes}>2027 themes</button>
            </motion.div>
          </div>
          {headerControls && <div className="hdr-ctl">{headerControls}</div>}
        </header>

        <motion.div className="stats" {...rise(4)}>
          {/* Things to act on, not totals: "292 breaks confirmed" told a visitor nothing to do. */}
          <Stat n={stats.nearEntry} label="at their entry now" tone="hot"
            hint="Confirmed breaks back at their line: the entry with the tightest stop. Opens the watchlist on them."
            onClick={() => openFiltered('near', () => onOpenWatchlist())} />
          <Stat n={stats.fresh} label="fresh breaks, 10 days"
            hint="Breaks confirmed in the last ten days. Opens the watchlist on them."
            onClick={() => openFiltered('fresh', () => onOpenWatchlist())} />
          <Stat n={stats.reporting} label={`reporting ${when}`} />
          <Stat n={stats.covered} label="stocks covered"
            hint="Every stock with a valuation, grouped PRIME GROWTH / TURBO GROWTH / WATCH LIST / AVOID. Opens the valuations list."
            onClick={onOpenStocks} />
        </motion.div>

        <section>
          <div className="sec-head">
            <h2><span className="flame" aria-hidden="true" />Hottest setups</h2>
            <p>
              The three best breaks each way, ranked on stage, momentum, trend agreement
              and the room left to target.
            </p>
            {pricedOn && <div className="asof">Prices as of {day(pricedOn)} · 90-day history shown</div>}
          </div>
          {hot.length === 0 ? (
            <div className="empty">No setup cleared the bar {when}. The full watchlist is still there.</div>
          ) : (
            // Two shortlists rather than one: ranking both directions together let a
            // one-sided week take every slot, which reads as a market call instead of a
            // list of setups. Each side is ranked on its own and numbered from 1.
            ([['up', 'Bullish'], ['down', 'Bearish']] as const).map(([side, label]) => {
              const picks = hot.filter(h => (h.direction === 'down') === (side === 'down'));
              if (!picks.length) return null;
              return (
                <div className="hot-side" key={side}>
                  <h3 className={`side-head ${side}`}>{label}</h3>
                  <div className="hot-grid">
                    {picks.map((h, i) => (
                      <HotCard key={h.ticker} h={liveView(h, setups.get(h.ticker))} rank={i} onOpenWatchlist={onOpenWatchlist} />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </section>

        <section>
          <div className="sec-head">
            <h2>Reporting {when}</h2>
            <p>
              Earnings between {span(weekOf, weekEnd)}, by the day they report, each
              with the setup it carries into the print. A card opens that setup.{' '}
              <b>BMO</b> before the open, <b>AMC</b> after the close; <b>*</b> marks a
              date Yahoo has not confirmed.
            </p>
          </div>
          {earnings.length === 0 ? (
            <div className="empty">No reports scheduled {when}.</div>
          ) : (
            <div className="earn">
              {byDay.map(({ iso, evs }, i) => {
                const left = countdown(iso);
                return (
                  <motion.div className={`eday${left === 'Today' ? ' now' : ''}${left === 'Reported' ? ' past' : ''}`}
                    key={iso} {...(still ? {} : rise(i))}>
                    <h3>
                      {weekday(iso)}
                      {left && <em>{left}</em>}
                    </h3>
                    {evs.length === 0
                      ? <p className="enone">Nothing we cover</p>
                      : (
                        <ul>
                          {evs.map(e => (
                            <EarningsRow key={e.ticker} e={e} setup={setups.get(e.ticker)?.main} checked={setups.get(e.ticker)?.checked}
                              onOpenWatchlist={onOpenWatchlist} />
                          ))}
                        </ul>
                      )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>

        <p className="foot">
          Both lists refresh every week before Monday's open. Targets are projections,
          not promises. Nothing here is financial advice.
        </p>
      </div>
    </div>
  );
};

export default Landing;
