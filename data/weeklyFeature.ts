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
  generatedOn: "2026-12-25",
  hot: [
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      pattern: "Descending Channel",
      timeframe: "weekly",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-12-04",
      price: 393.52,
      priceDate: "2026-12-24",
      target: 520.83,
      invalidation: 382.99,
      rsi: 55.5,
      score: 87.3,
      why: [
        "Turning up \u2014 pivot confirmed 8 bars ago",
        "32.4% from here to the target"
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
      price: 138.6,
      priceDate: "2026-12-24",
      target: 169.99,
      invalidation: 97.97,
      rsi: 47.2,
      score: 84.2,
      why: [
        "Turning up \u2014 pivot confirmed 6 bars ago",
        "22.6% from here to the target"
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
      price: 177.34,
      priceDate: "2026-12-24",
      target: 248.22,
      invalidation: 132.37,
      rsi: 52.4,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 5 bars ago",
        "40.0% from here to the target"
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
      price: 736.89,
      priceDate: "2026-12-24",
      target: 519.93,
      invalidation: 1106.81,
      rsi: 67.1,
      score: 49,
      why: [
        "29.4% from here to the target",
        "Only 0% of the move is spent"
      ]
    },
    {
      ticker: "APH",
      name: "Amphenol Corp",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-10-19",
      price: 78.47,
      priceDate: "2026-12-24",
      target: 50.95,
      invalidation: 90.03,
      rsi: 52.3,
      score: 42,
      why: [
        "35.1% from here to the target",
        "Only 8% of the move is spent"
      ]
    },
    {
      ticker: "SPY",
      name: "SPDR S&P 500 ETF Trust",
      pattern: "Ascending Channel",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-10-19",
      price: 740.23,
      priceDate: "2026-12-24",
      target: 679.48,
      invalidation: 814.77,
      rsi: 54.3,
      score: 40.2,
      why: [
        "The stock's own trend is down",
        "8.2% from here to the target"
      ]
    }
  ],
  earnings: []
};
