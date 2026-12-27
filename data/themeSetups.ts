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
    ticker: "SHOP",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 179.99,
    priceDate: "2026-12-24",
    target: 214.07,
    score: 107.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 20 bars ago",
      "Daily RSI 71 backs the upside",
      "The stock's own trend is up",
      "18.9% from here to the target",
      "Only 12% of the move is spent"
    ]
  },
  {
    ticker: "AVGO",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 398.38,
    priceDate: "2026-12-24",
    target: 509.63,
    score: 103.6,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "27.9% from here to the target"
    ]
  },
  {
    ticker: "META",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-14",
    price: 736.89,
    priceDate: "2026-12-24",
    target: 979.06,
    score: 99.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 23 bars ago",
      "Daily RSI 68 backs the upside",
      "The stock's own trend is up",
      "32.9% from here to the target"
    ]
  },
  {
    ticker: "SCGLY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 15.18,
    priceDate: "2026-12-24",
    target: 18.4,
    score: 97.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 6 bars ago",
      "Daily RSI 60 backs the upside",
      "21.2% from here to the target",
      "Only 9% of the move is spent"
    ]
  },
  {
    ticker: "EQIX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 1072.96,
    priceDate: "2026-12-24",
    target: 1176.94,
    score: 91.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "Daily RSI 64 backs the upside",
      "9.7% from here to the target",
      "Only 12% of the move is spent"
    ]
  },
  {
    ticker: "WULF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 10.68,
    priceDate: "2026-12-24",
    target: 16.43,
    score: 90.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "53.8% from here to the target",
      "Only 5% of the move is spent"
    ]
  },
  {
    ticker: "TXT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 82.41,
    priceDate: "2026-12-24",
    target: 102.54,
    score: 90.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 4 bars ago",
      "24.4% from here to the target",
      "Only 8% of the move is spent"
    ]
  },
  {
    ticker: "DOCN",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 82.82,
    priceDate: "2026-12-24",
    target: 126.74,
    score: 89.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "53.0% from here to the target",
      "Only 11% of the move is spent"
    ]
  },
  {
    ticker: "CRWD",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 259.64,
    priceDate: "2026-12-24",
    target: 304.14,
    score: 89,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "17.1% from here to the target",
      "Only 13% of the move is spent"
    ]
  },
  {
    ticker: "DDOG",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 196.83,
    priceDate: "2026-12-24",
    target: 237.84,
    score: 87.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "20.8% from here to the target",
      "Only 20% of the move is spent"
    ]
  },
  {
    ticker: "SNOW",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 298.45,
    priceDate: "2026-12-24",
    target: 365.37,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "22.4% from here to the target",
      "Only 21% of the move is spent"
    ]
  },
  {
    ticker: "VRT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 185.55,
    priceDate: "2026-12-24",
    target: 312.42,
    score: 86.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "68.4% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "MHVIY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 10.68,
    priceDate: "2026-12-24",
    target: 13.26,
    score: 86.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 63 backs the upside",
      "The stock's own trend is up",
      "24.2% from here to the target",
      "Only 14% of the move is spent"
    ]
  },
  {
    ticker: "AMZN",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 274.21,
    priceDate: "2026-12-24",
    target: 308.29,
    score: 86.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 6 bars ago",
      "Daily RSI 64 backs the upside",
      "12.4% from here to the target"
    ]
  },
  {
    ticker: "HOOD",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 76.64,
    priceDate: "2026-12-24",
    target: 110.47,
    score: 85.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 6 bars ago",
      "44.1% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "CRCL",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 47.91,
    priceDate: "2026-12-24",
    target: 68.48,
    score: 85.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 23 bars ago",
      "42.9% from here to the target",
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
    price: 261.49,
    priceDate: "2026-12-24",
    target: 344.43,
    score: 84.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "31.7% from here to the target",
      "Only 14% of the move is spent"
    ]
  },
  {
    ticker: "WFC",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-08-31",
    price: 79.84,
    priceDate: "2026-12-24",
    target: 119.84,
    score: 84,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "50.1% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "INIO",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-17",
    price: 15.97,
    priceDate: "2026-12-24",
    target: 20.36,
    score: 83.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "27.5% from here to the target"
    ]
  },
  {
    ticker: "PLNT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-02",
    price: 55.18,
    priceDate: "2026-12-24",
    target: 86.77,
    score: 77.5,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 4 bars ago",
      "57.2% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "ADBE",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 209.3,
    priceDate: "2026-12-24",
    target: 227.74,
    score: 76.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "8.8% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "FINMY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 33.05,
    priceDate: "2026-12-24",
    target: 39.2,
    score: 75,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 75 backs the upside",
      "The stock's own trend is up",
      "18.6% from here to the target"
    ]
  },
  {
    ticker: "PANW",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 500.95,
    priceDate: "2026-12-24",
    target: 639.39,
    score: 73.3,
    auto: true,
    why: [
      "Signal candle on the daily chart, waiting on the confirm",
      "Daily RSI 72 backs the upside",
      "The stock's own trend is up",
      "27.6% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "HUT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-14",
    price: 58.9,
    priceDate: "2026-12-24",
    target: 91.8,
    score: 73,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "55.9% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "SEI",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 71.05,
    priceDate: "2026-12-24",
    target: 79.84,
    score: 70.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "12.4% from here to the target"
    ]
  },
  {
    ticker: "BAC",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 47.45,
    priceDate: "2026-12-24",
    target: 62.95,
    score: 70.2,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "32.7% from here to the target",
      "Only 8% of the move is spent"
    ]
  },
  {
    ticker: "BKR",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 48.82,
    priceDate: "2026-12-24",
    target: 73.76,
    score: 69.5,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 6 bars ago",
      "51.1% from here to the target",
      "Only 11% of the move is spent"
    ]
  },
  {
    ticker: "DIS",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 136.27,
    priceDate: "2026-12-24",
    target: 192.4,
    score: 68.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 70 backs the upside",
      "The stock's own trend is up",
      "41.2% from here to the target",
      "Only 5% of the move is spent"
    ]
  },
  {
    ticker: "INTU",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 284.41,
    priceDate: "2026-12-24",
    target: 403.47,
    score: 63.9,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "41.9% from here to the target",
      "Only 13% of the move is spent"
    ]
  },
  {
    ticker: "CIFR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-09",
    price: 6.89,
    priceDate: "2026-12-24",
    target: 8.44,
    score: 63.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "22.5% from here to the target",
      "Only 20% of the move is spent"
    ]
  },
  {
    ticker: "FWONK",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 112.65,
    priceDate: "2026-12-24",
    target: 132.78,
    score: 61.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "17.9% from here to the target",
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
    price: 115.11,
    priceDate: "2026-12-24",
    target: 133.84,
    score: 60.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "16.3% from here to the target",
      "Only 24% of the move is spent"
    ]
  },
  {
    ticker: "CCL",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 30.51,
    priceDate: "2026-12-24",
    target: 41.26,
    score: 58.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "The stock's own trend is up",
      "35.2% from here to the target",
      "Only 14% of the move is spent"
    ]
  },
  {
    ticker: "RTX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 211.38,
    priceDate: "2026-12-24",
    target: 243.64,
    score: 57.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "15.3% from here to the target",
      "Only 12% of the move is spent"
    ]
  },
  {
    ticker: "FTAI",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 200.11,
    priceDate: "2026-12-24",
    target: 256.24,
    score: 56.3,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 62 backs the upside",
      "28.0% from here to the target",
      "Only 15% of the move is spent"
    ]
  },
  {
    ticker: "LYV",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
    price: 197.5,
    priceDate: "2026-12-24",
    target: 268.82,
    score: 55.7,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 67 backs the upside",
      "The stock's own trend is up",
      "36.1% from here to the target"
    ]
  },
  {
    ticker: "TKO",
    pattern: "Ascending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 227.05,
    priceDate: "2026-12-24",
    target: 280.24,
    score: 54.5,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 70 backs the upside",
      "The stock's own trend is up",
      "23.4% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "LDNXF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-30",
    price: 135.37,
    priceDate: "2026-12-24",
    target: 183.17,
    score: 53.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "The stock's own trend is up",
      "35.3% from here to the target",
      "Only 18% of the move is spent"
    ]
  },
  {
    ticker: "NOC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 582.24,
    priceDate: "2026-12-24",
    target: 750.17,
    score: 52,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 61 backs the upside",
      "28.8% from here to the target",
      "Only 17% of the move is spent"
    ]
  },
  {
    ticker: "GD",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 381.32,
    priceDate: "2026-12-24",
    target: 449.85,
    score: 44.7,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 63 backs the upside",
      "18.0% from here to the target",
      "Only 1% of the move is spent"
    ]
  }
];
