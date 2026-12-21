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
  weekOf: "2026-12-21",
  weekEnd: "2026-12-25",
  generatedOn: "2026-12-18",
  hot: [
    {
      ticker: "MU",
      name: "Micron Technology, Inc.",
      pattern: "Ascending Channel",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-21",
      price: 806.37,
      priceDate: "2026-12-18",
      target: 1436.78,
      invalidation: 663.02,
      rsi: 54.7,
      score: 94,
      why: [
        "Turning up \u2014 pivot confirmed 8 bars ago",
        "The stock's own trend is up"
      ]
    },
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      pattern: "Descending Channel",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-12-04",
      price: 393.33,
      priceDate: "2026-12-18",
      target: 520.83,
      invalidation: 382.99,
      rsi: 55.3,
      score: 87.4,
      why: [
        "Turning up \u2014 pivot confirmed 5 bars ago",
        "32.4% from here to the target"
      ]
    },
    {
      ticker: "LITE",
      name: "Lumentum Holdings Inc.",
      pattern: "Falling Wedge",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-14",
      price: 691.19,
      priceDate: "2026-12-18",
      target: 1202.2,
      invalidation: 391.5,
      rsi: 59.6,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 19 bars ago",
        "73.9% from here to the target"
      ]
    },
    {
      ticker: "LLY",
      name: "Eli Lilly & Co.",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      price: 1315,
      priceDate: "2026-12-18",
      target: 697.87,
      invalidation: 1384.9,
      rsi: 38,
      score: 87,
      why: [
        "Turning down \u2014 pivot confirmed 9 bars ago",
        "Daily RSI 38 backs the downside"
      ]
    },
    {
      ticker: "NET",
      name: "Cloudflare, Inc.",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-11-06",
      price: 374.83,
      priceDate: "2026-12-18",
      target: 200.09,
      invalidation: 405.5,
      rsi: 60.9,
      score: 74,
      why: [
        "Turning down \u2014 pivot confirmed 8 bars ago",
        "46.6% from here to the target"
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
      price: 452.15,
      priceDate: "2026-12-18",
      target: 300.46,
      invalidation: 597.16,
      rsi: 43.2,
      score: 72.1,
      why: [
        "The stock's own trend is down",
        "33.5% from here to the target"
      ]
    }
  ],
  earnings: []
};
