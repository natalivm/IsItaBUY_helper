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
  generatedOn: "2026-11-28",
  hot: [
    {
      ticker: "VZ",
      name: "Verizon Communications",
      pattern: "Falling Wedge",
      timeframe: "daily",
      direction: "up",
      stage: "confirmed",
      stageDate: "2026-11-04",
      price: 47.54,
      priceDate: "2026-11-27",
      target: 53.39,
      invalidation: 34.56,
      rsi: 62.7,
      score: 81.3,
      why: [
        "Turning up \u2014 pivot confirmed 21 bars ago",
        "Daily RSI 63 backs the upside"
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
      price: 167.9,
      priceDate: "2026-11-27",
      target: 248.22,
      invalidation: 147.15,
      rsi: 45.1,
      score: 79,
      why: [
        "Turning up \u2014 pivot confirmed 4 bars ago",
        "47.8% from here to the target"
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
      price: 140.86,
      priceDate: "2026-11-27",
      target: 214.27,
      invalidation: 123.06,
      rsi: 44.9,
      score: 79,
      why: [
        "Turning up \u2014 pivot confirmed 4 bars ago",
        "52.1% from here to the target"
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
      price: 492.85,
      priceDate: "2026-11-27",
      target: 300.46,
      invalidation: 588.56,
      rsi: 40.1,
      score: 84,
      why: [
        "Turning down \u2014 pivot confirmed 13 bars ago",
        "39.0% from here to the target"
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
      price: 107.04,
      priceDate: "2026-11-27",
      target: 63.28,
      invalidation: 128.45,
      rsi: 31.8,
      score: 78,
      why: [
        "Daily RSI 32 backs the downside",
        "The stock's own trend is down"
      ]
    },
    {
      ticker: "QQQ",
      name: "Invesco QQQ Trust",
      pattern: "Rising Wedge",
      timeframe: "weekly",
      direction: "down",
      stage: "confirmed",
      stageDate: "2026-10-19",
      price: 650.99,
      priceDate: "2026-11-27",
      target: 538.12,
      invalidation: 764.44,
      rsi: 44,
      score: 64.6,
      why: [
        "The stock's own trend is down",
        "17.3% from here to the target"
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
