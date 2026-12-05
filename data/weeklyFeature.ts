// Landing-page lists, rebuilt once a week at Friday's close by
// weekly_feature.py (.github/workflows/update-prices.yml). Hand edits are
// overwritten by the next run — change the scoring in weekly_feature.py instead.

import type { PatternDirection, PatternStage, PatternTimeframe } from './patternWatchlist';

/** One of the week's featured setups, scored by weekly_feature.score_setup. */
export interface HotSetup {
  ticker: string;
  name: string;
  pattern: string;
  timeframe: PatternTimeframe;
  direction: PatternDirection;
  stage: PatternStage;
  stageDate?: string;
  /** Close the setup's percentages are measured from, and its date. */
  price: number;
  priceDate?: string;
  target: number;
  invalidation?: number;
  /** Daily Wilder RSI-14 at the time of the run. */
  rsi?: number;
  score: number;
  /** Two of the reasons it ranks, in words (the stage itself is left out). */
  why?: string[];
}

/** A covered stock reporting earnings during the featured week. */
export interface EarningsEvent {
  ticker: string;
  name: string;
  /** Report date, YYYY-MM-DD. */
  date: string;
  /** Before the open / after the close / not announced. */
  time: 'bmo' | 'amc' | 'tbd';
  /** Yahoo has not confirmed the date — treat it as provisional. */
  estimated?: boolean;
}

export interface WeeklyFeature {
  /** Monday of the featured week, YYYY-MM-DD. */
  weekOf: string;
  /** Friday of the featured week, YYYY-MM-DD. */
  weekEnd: string;
  /** When this file was last rebuilt, YYYY-MM-DD. */
  generatedOn: string;
  hot: HotSetup[];
  earnings: EarningsEvent[];
}

export const WEEKLY_FEATURE: WeeklyFeature = {
  weekOf: "2026-12-07",
  weekEnd: "2026-12-11",
  generatedOn: "2026-12-04",
  hot: [
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      pattern: "Descending Channel",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-12-04",
      price: 410.65,
      priceDate: "2026-12-04",
      target: 520.83,
      invalidation: 387.53,
      rsi: 56.6,
      score: 88.2,
      why: [
        "Turning up \u2014 pivot confirmed 9 bars ago",
        "26.8% from here to the target"
      ]
    },
    {
      ticker: "KLAC",
      name: "KLA Corporation",
      pattern: "Falling Wedge",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-22",
      price: 145.65,
      priceDate: "2026-12-04",
      target: 214.27,
      invalidation: 123.06,
      rsi: 47.6,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 9 bars ago",
        "47.1% from here to the target"
      ]
    },
    {
      ticker: "MU",
      name: "Micron Technology, Inc.",
      pattern: "Ascending Channel",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-21",
      price: 727.08,
      priceDate: "2026-12-04",
      target: 1436.78,
      invalidation: 663.02,
      rsi: 47.8,
      score: 79,
      why: [
        "Turning up \u2014 pivot confirmed 9 bars ago",
        "97.6% from here to the target"
      ]
    },
    {
      ticker: "MSFT",
      name: "Microsoft Corp",
      pattern: "Ascending Channel",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-02-02",
      price: 450,
      priceDate: "2026-12-04",
      target: 300.46,
      invalidation: 588.56,
      rsi: 27,
      score: 99.8,
      why: [
        "Turning down \u2014 pivot confirmed 18 bars ago",
        "Daily RSI 27 backs the downside"
      ]
    },
    {
      ticker: "ENVA",
      name: "Enova International",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-02-23",
      price: 165.81,
      priceDate: "2026-12-04",
      target: 119.67,
      invalidation: 304.81,
      rsi: 45.5,
      score: 54,
      why: [
        "The stock's own trend is down",
        "27.8% from here to the target"
      ]
    },
    {
      ticker: "GEV",
      name: "GE Vernova Inc.",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-10-19",
      price: 785.17,
      priceDate: "2026-12-04",
      target: 568.09,
      invalidation: 1215.02,
      rsi: 47.4,
      score: 43.1,
      why: [
        "The stock's own trend is down",
        "27.6% from here to the target"
      ]
    }
  ],
  earnings: [
    {
      ticker: "CIEN",
      name: "Ciena Corporation",
      date: "2026-12-10",
      estimated: false,
      time: "bmo"
    }
  ]
};
