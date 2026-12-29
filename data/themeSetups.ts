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
    price: 404.12,
    priceDate: "2026-12-28",
    target: 509.63,
    score: 102.7,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 12 bars ago",
      "Daily RSI 68 backs the upside",
      "The stock's own trend is up",
      "26.1% from here to the target"
    ]
  },
  {
    ticker: "META",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-14",
    price: 729.11,
    priceDate: "2026-12-28",
    target: 979.06,
    score: 99.9,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 24 bars ago",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "34.3% from here to the target"
    ]
  },
  {
    ticker: "WULF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 10.82,
    priceDate: "2026-12-28",
    target: 16.43,
    score: 90.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "51.8% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "EQIX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 1077.65,
    priceDate: "2026-12-28",
    target: 1176.94,
    score: 90.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "Daily RSI 65 backs the upside",
      "9.2% from here to the target",
      "Only 16% of the move is spent"
    ]
  },
  {
    ticker: "TXT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 82.36,
    priceDate: "2026-12-28",
    target: 102.54,
    score: 90.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 5 bars ago",
      "24.5% from here to the target",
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
    price: 81.65,
    priceDate: "2026-12-28",
    target: 126.74,
    score: 89.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "55.2% from here to the target",
      "Only 9% of the move is spent"
    ]
  },
  {
    ticker: "CRWD",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 259.28,
    priceDate: "2026-12-28",
    target: 304.14,
    score: 89.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "17.3% from here to the target",
      "Only 12% of the move is spent"
    ]
  },
  {
    ticker: "DDOG",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 194.53,
    priceDate: "2026-12-28",
    target: 237.84,
    score: 88.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "22.3% from here to the target",
      "Only 15% of the move is spent"
    ]
  },
  {
    ticker: "HOOD",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 73.83,
    priceDate: "2026-12-28",
    target: 110.47,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "49.6% from here to the target",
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
    price: 46.28,
    priceDate: "2026-12-28",
    target: 68.48,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 24 bars ago",
      "48.0% from here to the target",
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
    price: 274.04,
    priceDate: "2026-12-28",
    target: 308.29,
    score: 86.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "Daily RSI 64 backs the upside",
      "12.5% from here to the target"
    ]
  },
  {
    ticker: "VRT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 187.58,
    priceDate: "2026-12-28",
    target: 312.42,
    score: 86.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "66.6% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "MHVIY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 10.73,
    priceDate: "2026-12-28",
    target: 13.26,
    score: 86.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "23.6% from here to the target",
      "Only 16% of the move is spent"
    ]
  },
  {
    ticker: "SNOW",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 302.31,
    priceDate: "2026-12-28",
    target: 365.37,
    score: 85.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "20.9% from here to the target"
    ]
  },
  {
    ticker: "GPI",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-11",
    price: 262.92,
    priceDate: "2026-12-28",
    target: 344.43,
    score: 84.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 12 bars ago",
      "31.0% from here to the target",
      "Only 15% of the move is spent"
    ]
  },
  {
    ticker: "WFC",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-08-31",
    price: 79.61,
    priceDate: "2026-12-28",
    target: 119.84,
    score: 84,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "50.5% from here to the target",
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
    price: 15.78,
    priceDate: "2026-12-28",
    target: 20.36,
    score: 80.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "29.0% from here to the target"
    ]
  },
  {
    ticker: "ADBE",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 207.25,
    priceDate: "2026-12-28",
    target: 227.74,
    score: 78.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "9.9% from here to the target",
      "Only 10% of the move is spent"
    ]
  },
  {
    ticker: "PLNT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-02",
    price: 55.46,
    priceDate: "2026-12-28",
    target: 86.77,
    score: 77.3,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 5 bars ago",
      "56.5% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "FINMY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 33.26,
    priceDate: "2026-12-28",
    target: 39.2,
    score: 74.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 76 backs the upside",
      "The stock's own trend is up",
      "17.9% from here to the target"
    ]
  },
  {
    ticker: "PANW",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 500.11,
    priceDate: "2026-12-28",
    target: 639.39,
    score: 73.5,
    auto: true,
    why: [
      "Signal candle on the daily chart, waiting on the confirm",
      "Daily RSI 72 backs the upside",
      "The stock's own trend is up",
      "27.8% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "HUT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-14",
    price: 58.62,
    priceDate: "2026-12-28",
    target: 91.8,
    score: 73,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "56.6% from here to the target",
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
    priceDate: "2026-12-28",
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
    price: 47.23,
    priceDate: "2026-12-28",
    target: 62.95,
    score: 70.5,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "33.3% from here to the target",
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
    price: 279.92,
    priceDate: "2026-12-28",
    target: 403.47,
    score: 69.7,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "44.1% from here to the target",
      "Only 10% of the move is spent"
    ]
  },
  {
    ticker: "DIS",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 135.3,
    priceDate: "2026-12-28",
    target: 192.4,
    score: 69.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 67 backs the upside",
      "The stock's own trend is up",
      "42.2% from here to the target",
      "Only 3% of the move is spent"
    ]
  },
  {
    ticker: "SHOP",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-05",
    price: 175.07,
    priceDate: "2026-12-28",
    target: 190.81,
    score: 69,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 21 bars ago",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "9.0% from here to the target"
    ]
  },
  {
    ticker: "SCGLY",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-09",
    price: 15.14,
    priceDate: "2026-12-28",
    target: 16.96,
    score: 67.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "12.0% from here to the target"
    ]
  },
  {
    ticker: "BKR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 48.69,
    priceDate: "2026-12-28",
    target: 55.88,
    score: 64.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "14.8% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "FWONK",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 112.54,
    priceDate: "2026-12-28",
    target: 132.78,
    score: 61.5,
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
    price: 114.51,
    priceDate: "2026-12-28",
    target: 133.84,
    score: 60.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "16.9% from here to the target",
      "Only 21% of the move is spent"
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
    score: 58.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "28.6% from here to the target"
    ]
  },
  {
    ticker: "CIFR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-09",
    price: 7.28,
    priceDate: "2026-12-28",
    target: 8.44,
    score: 58.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "15.9% from here to the target"
    ]
  },
  {
    ticker: "RTX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 210.25,
    priceDate: "2026-12-28",
    target: 243.64,
    score: 57.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 63 backs the upside",
      "15.9% from here to the target",
      "Only 9% of the move is spent"
    ]
  },
  {
    ticker: "LYV",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
    price: 195.33,
    priceDate: "2026-12-28",
    target: 268.82,
    score: 56.3,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "37.6% from here to the target",
      "Only 24% of the move is spent"
    ]
  },
  {
    ticker: "FTAI",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 201.28,
    priceDate: "2026-12-28",
    target: 256.24,
    score: 55.9,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 62 backs the upside",
      "27.3% from here to the target",
      "Only 17% of the move is spent"
    ]
  },
  {
    ticker: "SEI",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 71.64,
    priceDate: "2026-12-28",
    target: 79.84,
    score: 55,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "11.4% from here to the target"
    ]
  },
  {
    ticker: "TKO",
    pattern: "Ascending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 225.37,
    priceDate: "2026-12-28",
    target: 280.24,
    score: 55,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 67 backs the upside",
      "The stock's own trend is up",
      "24.3% from here to the target",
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
    price: 380.61,
    priceDate: "2026-12-28",
    target: 449.85,
    score: 54.9,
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
    ticker: "NOC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 580.26,
    priceDate: "2026-12-28",
    target: 750.17,
    score: 44.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "29.3% from here to the target",
      "Only 16% of the move is spent"
    ]
  }
];
