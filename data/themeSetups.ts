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
    ticker: "AVGO",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 397.98,
    priceDate: "2026-12-29",
    target: 509.63,
    score: 103.7,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 12 bars ago",
      "Daily RSI 68 backs the upside",
      "The stock's own trend is up",
      "28.1% from here to the target"
    ]
  },
  {
    ticker: "META",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-14",
    price: 722.07,
    priceDate: "2026-12-29",
    target: 979.06,
    score: 100.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 24 bars ago",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "35.6% from here to the target",
      "Only 23% of the move is spent"
    ]
  },
  {
    ticker: "EQIX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 1072.01,
    priceDate: "2026-12-29",
    target: 1176.94,
    score: 91.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "Daily RSI 65 backs the upside",
      "9.8% from here to the target",
      "Only 11% of the move is spent"
    ]
  },
  {
    ticker: "TXT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 81.39,
    priceDate: "2026-12-29",
    target: 102.54,
    score: 91.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 5 bars ago",
      "26.0% from here to the target",
      "Only 3% of the move is spent"
    ]
  },
  {
    ticker: "WULF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 10.61,
    priceDate: "2026-12-29",
    target: 16.43,
    score: 91,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "54.9% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "DDOG",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 195.04,
    priceDate: "2026-12-29",
    target: 237.84,
    score: 88.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "21.9% from here to the target",
      "Only 16% of the move is spent"
    ]
  },
  {
    ticker: "CRWD",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 263.13,
    priceDate: "2026-12-29",
    target: 304.14,
    score: 87.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "15.6% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "PANW",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-29",
    price: 507.71,
    priceDate: "2026-12-29",
    target: 639.39,
    score: 87.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 72 backs the upside",
      "The stock's own trend is up",
      "25.9% from here to the target",
      "Only 12% of the move is spent"
    ]
  },
  {
    ticker: "VRT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 183.45,
    priceDate: "2026-12-29",
    target: 312.42,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "70.3% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "HOOD",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 72.07,
    priceDate: "2026-12-29",
    target: 110.47,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "53.3% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "CRCL",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 45.03,
    priceDate: "2026-12-29",
    target: 68.48,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 24 bars ago",
      "52.1% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "DOCN",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 80.68,
    priceDate: "2026-12-29",
    target: 126.74,
    score: 86.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "57.1% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "GPI",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-11",
    price: 261.44,
    priceDate: "2026-12-29",
    target: 344.43,
    score: 84.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 12 bars ago",
      "31.7% from here to the target",
      "Only 14% of the move is spent"
    ]
  },
  {
    ticker: "MHVIY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 10.97,
    priceDate: "2026-12-29",
    target: 13.26,
    score: 84.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "20.9% from here to the target",
      "Only 24% of the move is spent"
    ]
  },
  {
    ticker: "WFC",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-08-31",
    price: 79.33,
    priceDate: "2026-12-29",
    target: 119.84,
    score: 84,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "51.1% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "AMZN",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 273.99,
    priceDate: "2026-12-29",
    target: 308.29,
    score: 82.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "Daily RSI 64 backs the upside",
      "12.5% from here to the target"
    ]
  },
  {
    ticker: "INIO",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-17",
    price: 15.38,
    priceDate: "2026-12-29",
    target: 20.36,
    score: 81.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "32.4% from here to the target"
    ]
  },
  {
    ticker: "SNOW",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 303.62,
    priceDate: "2026-12-29",
    target: 365.37,
    score: 81.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "20.3% from here to the target"
    ]
  },
  {
    ticker: "ADBE",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 205.01,
    priceDate: "2026-12-29",
    target: 227.74,
    score: 80.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "11.1% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "PLNT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-02",
    price: 54.8,
    priceDate: "2026-12-29",
    target: 86.77,
    score: 77.8,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 5 bars ago",
      "58.3% from here to the target",
      "Only 5% of the move is spent"
    ]
  },
  {
    ticker: "FINMY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 33.27,
    priceDate: "2026-12-29",
    target: 39.2,
    score: 74.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 76 backs the upside",
      "The stock's own trend is up",
      "17.8% from here to the target"
    ]
  },
  {
    ticker: "HUT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-14",
    price: 57.48,
    priceDate: "2026-12-29",
    target: 91.8,
    score: 73,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "59.7% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "TFC",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-28",
    price: 42.79,
    priceDate: "2026-12-29",
    target: 55.39,
    score: 72,
    auto: true,
    why: [
      "Signal candle on the daily chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "29.4% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "BAC",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 47.19,
    priceDate: "2026-12-29",
    target: 62.95,
    score: 70.5,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "33.4% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "INTU",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 277.85,
    priceDate: "2026-12-29",
    target: 403.47,
    score: 70,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "45.2% from here to the target",
      "Only 8% of the move is spent"
    ]
  },
  {
    ticker: "DIS",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 135.5,
    priceDate: "2026-12-29",
    target: 192.4,
    score: 69.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 67 backs the upside",
      "The stock's own trend is up",
      "42.0% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "SCGLY",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-09",
    price: 15.11,
    priceDate: "2026-12-29",
    target: 16.96,
    score: 67.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "12.2% from here to the target"
    ]
  },
  {
    ticker: "CIFR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-09",
    price: 6.85,
    priceDate: "2026-12-29",
    target: 8.44,
    score: 63.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "23.2% from here to the target",
      "Only 18% of the move is spent"
    ]
  },
  {
    ticker: "BKR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 49.14,
    priceDate: "2026-12-29",
    target: 55.88,
    score: 63.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "13.7% from here to the target",
      "Only 12% of the move is spent"
    ]
  },
  {
    ticker: "NOC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 582.75,
    priceDate: "2026-12-29",
    target: 750.17,
    score: 61.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 60 backs the upside",
      "The stock's own trend is up",
      "28.7% from here to the target",
      "Only 17% of the move is spent"
    ]
  },
  {
    ticker: "FWONK",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 112.48,
    priceDate: "2026-12-29",
    target: 132.78,
    score: 61.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "18.0% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "NDAQ",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 115.51,
    priceDate: "2026-12-29",
    target: 133.84,
    score: 60,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "15.9% from here to the target"
    ]
  },
  {
    ticker: "RTX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 208.96,
    priceDate: "2026-12-29",
    target: 243.64,
    score: 58.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Daily RSI 63 backs the upside",
      "16.6% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "FTAI",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 196.91,
    priceDate: "2026-12-29",
    target: 256.24,
    score: 57.5,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 62 backs the upside",
      "30.1% from here to the target",
      "Only 10% of the move is spent"
    ]
  },
  {
    ticker: "LYV",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
    price: 194.38,
    priceDate: "2026-12-29",
    target: 268.82,
    score: 56.5,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "38.3% from here to the target",
      "Only 23% of the move is spent"
    ]
  },
  {
    ticker: "TKO",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 222.17,
    priceDate: "2026-12-29",
    target: 250.58,
    score: 56.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 67 backs the upside",
      "The stock's own trend is up",
      "12.8% from here to the target"
    ]
  },
  {
    ticker: "SEI",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "forming",
    stageDate: "2026-07-20",
    price: 73.05,
    priceDate: "2026-12-29",
    target: 114.28,
    score: 56,
    auto: true,
    why: [
      "Still forming on the weekly chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "56.4% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "GD",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 380.47,
    priceDate: "2026-12-29",
    target: 449.85,
    score: 55,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "18.2% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "SHOP",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-05",
    price: 177.28,
    priceDate: "2026-12-29",
    target: 190.81,
    score: 54,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 21 bars ago",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "7.6% from here to the target"
    ]
  },
  {
    ticker: "LDNXF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-30",
    price: 142.45,
    priceDate: "2026-12-28",
    target: 183.17,
    score: 50.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "The stock's own trend is up",
      "28.6% from here to the target"
    ]
  }
];
