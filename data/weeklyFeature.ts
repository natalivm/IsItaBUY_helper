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
  generatedOn: "2026-12-11",
  hot: [
    {
      ticker: "KLAC",
      name: "KLA Corporation",
      pattern: "Descending Channel",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-11-30",
      price: 136.25,
      priceDate: "2026-12-10",
      target: 169.99,
      invalidation: 115.34,
      rsi: 43.2,
      score: 85.7,
      why: [
        "Turning up \u2014 pivot confirmed 13 bars ago",
        "24.8% from here to the target"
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
      price: 552.6,
      priceDate: "2026-12-10",
      target: 1202.2,
      invalidation: 415.07,
      rsi: 44.1,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 13 bars ago",
        "117.6% from here to the target"
      ]
    },
    {
      ticker: "DASH",
      name: "DoorDash, Inc.",
      pattern: "Falling Wedge",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-10-09",
      price: 166.38,
      priceDate: "2026-12-10",
      target: 248.22,
      invalidation: 140.93,
      rsi: 44.3,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 13 bars ago",
        "49.2% from here to the target"
      ]
    },
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-07-20",
      price: 347.87,
      priceDate: "2026-12-10",
      target: 292.28,
      invalidation: 486.4,
      rsi: 38,
      score: 65,
      why: [
        "Turning down \u2014 pivot confirmed 5 bars ago",
        "Daily RSI 38 backs the downside"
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
      price: 441.6,
      priceDate: "2026-12-10",
      target: 300.46,
      invalidation: 588.56,
      rsi: 32.2,
      score: 58.6,
      why: [
        "Daily RSI 32 backs the downside",
        "The stock's own trend is down"
      ]
    },
    {
      ticker: "COIN",
      name: "Coinbase Global, Inc.",
      pattern: "Descending Channel",
      timeframe: "daily",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-11-16",
      price: 100.59,
      priceDate: "2026-12-10",
      target: 63.28,
      invalidation: 127.13,
      rsi: 38.8,
      score: 55.6,
      why: [
        "Daily RSI 39 backs the downside",
        "The stock's own trend is down"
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
