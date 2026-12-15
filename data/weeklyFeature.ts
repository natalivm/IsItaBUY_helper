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
  weekOf: "2026-12-14",
  weekEnd: "2026-12-18",
  generatedOn: "2026-12-15",
  hot: [
    {
      ticker: "LITE",
      name: "Lumentum Holdings Inc.",
      pattern: "Falling Wedge",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-14",
      price: 574.78,
      priceDate: "2026-12-11",
      target: 1202.2,
      invalidation: 403.28,
      rsi: 47.1,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 14 bars ago",
        "109.2% from here to the target"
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
      price: 172.37,
      priceDate: "2026-12-11",
      target: 248.22,
      invalidation: 139.37,
      rsi: 49.5,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 14 bars ago",
        "44.0% from here to the target"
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
      price: 142.1,
      priceDate: "2026-12-11",
      target: 214.27,
      invalidation: 123.06,
      rsi: 47.3,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 14 bars ago",
        "50.8% from here to the target"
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
      price: 309.43,
      priceDate: "2026-12-11",
      target: 200.09,
      invalidation: 401.43,
      rsi: 46.6,
      score: 84,
      why: [
        "Turning down \u2014 pivot confirmed 3 bars ago",
        "35.3% from here to the target"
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
      price: 349.17,
      priceDate: "2026-12-11",
      target: 292.28,
      invalidation: 486.4,
      rsi: 38.6,
      score: 80.2,
      why: [
        "Turning down \u2014 pivot confirmed 6 bars ago",
        "Daily RSI 39 backs the downside"
      ]
    },
    {
      ticker: "LLY",
      name: "Eli Lilly & Co.",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      price: 1374.86,
      priceDate: "2026-12-11",
      target: 697.87,
      invalidation: 1384.9,
      rsi: 48.9,
      score: 79,
      why: [
        "Turning down \u2014 pivot confirmed 4 bars ago",
        "49.2% from here to the target"
      ]
    }
  ],
  earnings: []
};
