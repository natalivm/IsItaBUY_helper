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
  weekOf: "2027-01-04",
  weekEnd: "2027-01-08",
  generatedOn: "2027-01-01",
  hot: [
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      pattern: "Descending Channel",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-12-04",
      price: 389.99,
      priceDate: "2026-12-31",
      target: 520.83,
      invalidation: 376.17,
      rsi: 53.7,
      score: 88,
      why: [
        "Turning up \u2014 pivot confirmed 13 bars ago",
        "33.5% from here to the target"
      ]
    },
    {
      ticker: "SLB",
      name: "SLB Limited",
      pattern: "Falling Wedge",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-10-20",
      price: 46.65,
      priceDate: "2026-12-31",
      target: 59.09,
      invalidation: 39.89,
      rsi: 49,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 10 bars ago",
        "26.7% from here to the target"
      ]
    },
    {
      ticker: "KLAC",
      name: "KLA Corporation",
      pattern: "Descending Channel",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-11-30",
      price: 134.24,
      priceDate: "2026-12-31",
      target: 169.99,
      invalidation: 88.32,
      rsi: 42.9,
      score: 83,
      why: [
        "Turning up \u2014 pivot confirmed 11 bars ago",
        "26.6% from here to the target"
      ]
    },
    {
      ticker: "META",
      name: "Meta Platforms, Inc.",
      pattern: "Rising Wedge",
      timeframe: "daily",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-10-08",
      price: 703.13,
      priceDate: "2026-12-31",
      target: 519.93,
      invalidation: 1122.14,
      rsi: 56.1,
      score: 75.9,
      why: [
        "Turning down \u2014 pivot confirmed 3 bars ago",
        "26.1% from here to the target"
      ]
    },
    {
      ticker: "LMND",
      name: "Lemonade, Inc.",
      pattern: "Ascending Channel",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-09-21",
      price: 41.93,
      priceDate: "2026-12-31",
      target: 2.15,
      invalidation: 72.61,
      rsi: 52.4,
      score: 56.5,
      why: [
        "94.9% from here to the target"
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
      price: 796.68,
      priceDate: "2026-12-31",
      target: 568.09,
      invalidation: 1227.73,
      rsi: 51.3,
      score: 53.8,
      why: [
        "28.7% from here to the target"
      ]
    }
  ],
  earnings: []
};
