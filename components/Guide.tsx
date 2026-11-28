// The glossary behind the words the site uses. Every stage has one name everywhere (see
// setupStatus.tsx), and this is where each name is explained. Numbers come from the same
// modules the filters use, so the text cannot disagree with what a filter does.
import React from 'react';
import { NEAR_ENTRY_BAND, FRESH_DAYS, UNDONE_LIMIT } from '../setupFacets';
import { RSI_BULL, RSI_BEAR } from '../momentum';

const SECTIONS: [string, [string, string][]][] = [
  ['Stages', [
    ['Forming', 'The pattern is drawn and price has not broken out of it yet.'],
    ['Signal', 'A completed close broke the pattern\'s line. It waits for a later close beyond that candle\'s extreme; a close back inside cancels it.'],
    ['Confirmed', 'The later close came. The break is on, and the target is live.'],
    ['Retest', 'A confirmed break with price back on the line it broke and holding. Often the best entry.'],
    ['Undone', `A confirmed break that has given back more than ${UNDONE_LIMIT * 100}% past its confirm level. It has not formally failed, but it is not working.`],
    ['At risk', 'A close back past the invalidation line. One follow-through close fails it.'],
    ['Needs update', 'A pending setup closed past one of its limits. A new drawing is due.'],
    ['Target hit / Failed', 'Finished. Reached its target, or was invalidated.'],
  ]],
  ['Levels', [
    ['Signal level', 'The pattern\'s line at the candle that broke it.'],
    ['Confirm', 'The extreme of the candle that broke out: the high for an upward break, the low for a downward one.'],
    ['Invalidation', 'Where the reading stops being true. On a confirmed break it is the line that broke, so price coming back to it is the entry, not the end.'],
    ['Target', 'The measured move: the pattern\'s height projected from the break. A projection, not a promise.'],
  ]],
  ['Filters', [
    ['Near entry', `A confirmed break back within ${NEAR_ENTRY_BAND * 100}% of its line, on the right side of it. The entry with the tightest stop.`],
    ['Fresh', `Confirmed in the last ${FRESH_DAYS} days.`],
    ['Momentum', `Daily RSI backs the setup: ${RSI_BULL} or above for a long, ${RSI_BEAR} or below for a short.`],
  ]],
  ['Marks', [
    ['Green check', 'Somebody checked this stock\'s setups against the charts by hand.'],
    ['Red dot', 'In the setup list: a setup the detector drew that nobody has checked yet.'],
    ['Rating', 'STRONG BUY, BUY, HOLD or OVERVALUED, from the five-year valuation model on the stock\'s page.'],
    ['Valuation groups', 'PRIME GROWTH (large caps rated BUY or better with momentum), TURBO GROWTH (the same for smaller caps), WATCH LIST and AVOID.'],
  ]],
];

const Guide: React.FC = () => (
  <div className="space-y-5">
    {SECTIONS.map(([title, items]) => (
      <section key={title}>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-500 mb-2">{title}</h3>
        <dl className="space-y-2">
          {items.map(([term, text]) => (
            <div key={term}>
              <dt className="text-sm font-bold text-slate-200">{term}</dt>
              <dd className="text-sm text-slate-400 leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    ))}
    <p className="text-xs text-slate-500">Targets are projections, not promises. Nothing here is financial advice.</p>
  </div>
);

export default Guide;
