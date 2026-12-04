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
  weekOf: "2026-11-30",
  weekEnd: "2026-12-04",
  generatedOn: "2026-12-04",
  hot: [
    {
      ticker: "KLAC",
      name: "KLA Corporation",
      pattern: "Falling Wedge",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-22",
      price: 154.29,
      priceDate: "2026-12-03",
      target: 214.27,
      invalidation: 123.06,
      rsi: 52.3,
      score: 84,
      why: [
        "Turning up \u2014 pivot confirmed 8 bars ago",
        "38.9% from here to the target"
      ]
    },
    {
      ticker: "INTC",
      name: "Intel Corp",
      pattern: "Descending Channel",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-09-08",
      price: 63.06,
      priceDate: "2026-12-03",
      target: 128.47,
      invalidation: 31.52,
      rsi: 47.7,
      score: 79,
      why: [
        "Turning up \u2014 pivot confirmed 19 bars ago",
        "103.7% from here to the target"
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
      price: 612.64,
      priceDate: "2026-12-03",
      target: 1202.2,
      invalidation: 426.86,
      rsi: 49.2,
      score: 79,
      why: [
        "Turning up \u2014 pivot confirmed 8 bars ago",
        "96.2% from here to the target"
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
      price: 467.11,
      priceDate: "2026-12-03",
      target: 300.46,
      invalidation: 588.56,
      rsi: 31.6,
      score: 102,
      why: [
        "Turning down \u2014 pivot confirmed 17 bars ago",
        "Daily RSI 32 backs the downside"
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
      price: 160.85,
      priceDate: "2026-12-03",
      target: 119.67,
      invalidation: 304.81,
      rsi: 39,
      score: 61.6,
      why: [
        "Daily RSI 39 backs the downside",
        "The stock's own trend is down"
      ]
    },
    {
      ticker: "NOW",
      name: "ServiceNow, Inc.",
      pattern: "Ascending Channel",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-11-06",
      price: 87.75,
      priceDate: "2026-12-03",
      target: 55.16,
      invalidation: 120.57,
      rsi: 27.5,
      score: 55.3,
      why: [
        "Daily RSI 28 backs the downside",
        "The stock's own trend is down"
      ]
    }
  ],
  earnings: [
    {
      ticker: "RBRK",
      name: "Rubrik",
      date: "2026-11-30",
      estimated: false,
      time: "amc"
    },
    {
      ticker: "CRDO",
      name: "Credo Technology Group Holding",
      date: "2026-12-01",
      estimated: false,
      time: "amc"
    },
    {
      ticker: "CRWD",
      name: "CrowdStrike Holdings",
      date: "2026-12-01",
      estimated: false,
      time: "amc"
    },
    {
      ticker: "MRVL",
      name: "Marvell Technology",
      date: "2026-12-01",
      estimated: false,
      time: "amc"
    },
    {
      ticker: "CRM",
      name: "Salesforce, Inc.",
      date: "2026-12-02",
      estimated: false,
      time: "amc"
    },
    {
      ticker: "SNOW",
      name: "Snowflake",
      date: "2026-12-02",
      estimated: false,
      time: "amc"
    },
    {
      ticker: "VEEV",
      name: "Veeva Systems Inc.",
      date: "2026-12-03",
      estimated: false,
      time: "amc"
    }
  ]
};
