// Written by theme_setups.py after every price run. Do not edit by hand.
// Bullish setups among the #themes stocks, strongest first.

export interface ThemeSetup {
  ticker: string; pattern: string; timeframe: 'daily' | 'weekly' | 'monthly';
  direction: 'up'; stage: string; stageDate: string | null;
  price: number; priceDate: string; target: number; score: number;
  /** Drawn by the detector and not checked by hand. */
  auto: boolean;
  why: string[];
}

export const THEME_SETUPS: ThemeSetup[] = [
  {
    ticker: "WFC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 78.06,
    priceDate: "2026-12-31",
    target: 108.58,
    score: 92,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "39.1% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "TXT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 79.66,
    priceDate: "2026-12-31",
    target: 102.54,
    score: 92,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "28.7% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "DDOG",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-30",
    price: 200.73,
    priceDate: "2026-12-31",
    target: 287.93,
    score: 90.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 13 bars ago",
      "43.4% from here to the target",
      "Only 8% of the move is spent"
    ]
  },
  {
    ticker: "PANW",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-30",
    price: 514.17,
    priceDate: "2026-12-31",
    target: 705.51,
    score: 89.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 71 backs the upside",
      "The stock's own trend is up",
      "37.2% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "GPI",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-11",
    price: 250.64,
    priceDate: "2026-12-31",
    target: 342.67,
    score: 87.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 15 bars ago",
      "36.7% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "MHVIY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 10.79,
    priceDate: "2026-12-31",
    target: 13.26,
    score: 85.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 63 backs the upside",
      "The stock's own trend is up",
      "22.9% from here to the target",
      "Only 18% of the move is spent"
    ]
  },
  {
    ticker: "PLNT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-04",
    price: 54.23,
    priceDate: "2026-12-31",
    target: 71.26,
    score: 83.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "31.4% from here to the target",
      "Only 1% of the move is spent"
    ]
  },
  {
    ticker: "SHOP",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-14",
    price: 172.11,
    priceDate: "2026-12-31",
    target: 220.43,
    score: 82,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 24 bars ago",
      "28.1% from here to the target",
      "Only 25% of the move is spent"
    ]
  },
  {
    ticker: "NVDA",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 134.85,
    priceDate: "2026-12-31",
    target: 170.07,
    score: 79.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 16 bars ago",
      "26.1% from here to the target",
      "Only 15% of the move is spent"
    ]
  },
  {
    ticker: "BE",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-23",
    price: 205.54,
    priceDate: "2026-12-31",
    target: 312.9,
    score: 77,
    auto: true,
    why: [
      "Signal candle on the daily chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "52.2% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "CRWD",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-30",
    price: 269.57,
    priceDate: "2026-12-31",
    target: 322.86,
    score: 77,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 62 backs the upside",
      "19.8% from here to the target",
      "Only 13% of the move is spent"
    ]
  },
  {
    ticker: "CRCL",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 43.89,
    priceDate: "2026-12-31",
    target: 68.48,
    score: 77,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 27 bars ago",
      "56.0% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "HUT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-31",
    price: 51.89,
    priceDate: "2026-12-31",
    target: 83.05,
    score: 75.9,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "60.1% from here to the target",
      "Only 5% of the move is spent"
    ]
  },
  {
    ticker: "AMZN",
    pattern: "Hammer",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 270.02,
    priceDate: "2026-12-31",
    target: 289,
    score: 75.2,
    auto: false,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "7.0% from here to the target"
    ]
  },
  {
    ticker: "VRT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-31",
    price: 176.13,
    priceDate: "2026-12-31",
    target: 221.95,
    score: 74.9,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "26.0% from here to the target",
      "Only 9% of the move is spent"
    ]
  },
  {
    ticker: "CIFR",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-31",
    price: 6.22,
    priceDate: "2026-12-31",
    target: 13.61,
    score: 74.7,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "118.8% from here to the target",
      "Only 10% of the move is spent"
    ]
  },
  {
    ticker: "AVGO",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-19",
    price: 386.85,
    priceDate: "2026-12-31",
    target: 509.63,
    score: 73.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "The stock's own trend is up",
      "31.7% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "WULF",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-12",
    price: 9.54,
    priceDate: "2026-12-31",
    target: 13.22,
    score: 73,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "38.6% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "BAC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 46.49,
    priceDate: "2026-12-31",
    target: 50.93,
    score: 72.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "9.6% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "HOOD",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 69.96,
    priceDate: "2026-12-31",
    target: 110.47,
    score: 72,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "57.9% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "BKR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 47.83,
    priceDate: "2026-12-31",
    target: 55.88,
    score: 72,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "16.8% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "SCGLY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 14.87,
    priceDate: "2026-12-31",
    target: 18.4,
    score: 71.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "23.7% from here to the target",
      "Only 1% of the move is spent"
    ]
  },
  {
    ticker: "SEI",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 70.34,
    priceDate: "2026-12-31",
    target: 79.84,
    score: 67.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "13.5% from here to the target"
    ]
  },
  {
    ticker: "SNOW",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 312.8,
    priceDate: "2026-12-31",
    target: 365.37,
    score: 66.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 61 backs the upside",
      "16.8% from here to the target"
    ]
  },
  {
    ticker: "INTU",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-19",
    price: 274.99,
    priceDate: "2026-12-31",
    target: 403.47,
    score: 66.5,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "46.7% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "DOCN",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-09-19",
    price: 77.68,
    priceDate: "2026-12-31",
    target: 160.75,
    score: 64,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "106.9% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "NDAQ",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-29",
    price: 114.59,
    priceDate: "2026-12-31",
    target: 130,
    score: 63,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 61 backs the upside",
      "The stock's own trend is up",
      "13.4% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "NOC",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-28",
    price: 586.22,
    priceDate: "2026-12-31",
    target: 729.51,
    score: 57.3,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "24.4% from here to the target",
      "Only 20% of the move is spent"
    ]
  },
  {
    ticker: "FINMY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 32.66,
    priceDate: "2026-12-31",
    target: 39.2,
    score: 55.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 68 backs the upside",
      "The stock's own trend is up",
      "20.0% from here to the target"
    ]
  },
  {
    ticker: "FWONK",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-07",
    price: 112.7,
    priceDate: "2026-12-31",
    target: 136.66,
    score: 55.3,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "21.3% from here to the target"
    ]
  },
  {
    ticker: "RTX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 207.66,
    priceDate: "2026-12-31",
    target: 243.64,
    score: 51.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "17.3% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "GD",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-19",
    price: 380.81,
    priceDate: "2026-12-31",
    target: 449.85,
    score: 50.8,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 61 backs the upside",
      "The stock's own trend is up",
      "18.1% from here to the target",
      "Only 1% of the move is spent"
    ]
  },
  {
    ticker: "LYV",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-24",
    price: 186.73,
    priceDate: "2026-12-31",
    target: 268.82,
    score: 50.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "The stock's own trend is up",
      "44.0% from here to the target",
      "Only 15% of the move is spent"
    ]
  },
  {
    ticker: "LDNXF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-30",
    price: 135.6,
    priceDate: "2026-12-31",
    target: 183.17,
    score: 49.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "The stock's own trend is up",
      "35.1% from here to the target",
      "Only 18% of the move is spent"
    ]
  }
];
