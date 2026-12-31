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
    price: 393.69,
    priceDate: "2026-12-30",
    target: 509.63,
    score: 104.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 13 bars ago",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "29.4% from here to the target",
      "Only 24% of the move is spent"
    ]
  },
  {
    ticker: "META",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-14",
    price: 705.19,
    priceDate: "2026-12-30",
    target: 979.06,
    score: 101.7,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 25 bars ago",
      "Daily RSI 63 backs the upside",
      "The stock's own trend is up",
      "38.8% from here to the target",
      "Only 18% of the move is spent"
    ]
  },
  {
    ticker: "EQIX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 1064.84,
    priceDate: "2026-12-30",
    target: 1176.94,
    score: 92.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "Daily RSI 63 backs the upside",
      "10.5% from here to the target",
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
    price: 81.31,
    priceDate: "2026-12-30",
    target: 102.54,
    score: 91.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 6 bars ago",
      "26.1% from here to the target",
      "Only 3% of the move is spent"
    ]
  },
  {
    ticker: "WULF",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 9.79,
    priceDate: "2026-12-30",
    target: 17.71,
    score: 88,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "80.9% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "VRT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 180.58,
    priceDate: "2026-12-30",
    target: 312.42,
    score: 87.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "73.0% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "GPI",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-11",
    price: 250.63,
    priceDate: "2026-12-30",
    target: 344.43,
    score: 87.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 13 bars ago",
      "37.4% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "HOOD",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 70.28,
    priceDate: "2026-12-30",
    target: 110.47,
    score: 87,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "57.2% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "MHVIY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 10.81,
    priceDate: "2026-12-30",
    target: 13.26,
    score: 85.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 63 backs the upside",
      "The stock's own trend is up",
      "22.7% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "CRWD",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 272.1,
    priceDate: "2026-12-30",
    target: 304.14,
    score: 85.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "Daily RSI 60 backs the upside",
      "11.8% from here to the target"
    ]
  },
  {
    ticker: "PANW",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-29",
    price: 522.92,
    priceDate: "2026-12-30",
    target: 639.39,
    score: 84.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 73 backs the upside",
      "The stock's own trend is up",
      "22.3% from here to the target",
      "Only 22% of the move is spent"
    ]
  },
  {
    ticker: "DOCN",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 79.5,
    priceDate: "2026-12-30",
    target: 106.2,
    score: 84.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "33.6% from here to the target",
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
    price: 78.48,
    priceDate: "2026-12-30",
    target: 119.84,
    score: 84,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "52.7% from here to the target",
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
    price: 271.84,
    priceDate: "2026-12-30",
    target: 308.29,
    score: 83.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 8 bars ago",
      "Daily RSI 64 backs the upside",
      "13.4% from here to the target"
    ]
  },
  {
    ticker: "INIO",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-17",
    price: 15.15,
    priceDate: "2026-12-30",
    target: 20.36,
    score: 82.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "34.4% from here to the target",
      "Only 22% of the move is spent"
    ]
  },
  {
    ticker: "ADBE",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 201.79,
    priceDate: "2026-12-30",
    target: 227.74,
    score: 81,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "12.9% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "SNOW",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 306.89,
    priceDate: "2026-12-30",
    target: 365.37,
    score: 80.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "19.1% from here to the target"
    ]
  },
  {
    ticker: "HLT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
    price: 357.42,
    priceDate: "2026-12-30",
    target: 467.19,
    score: 80,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 3 bars ago",
      "30.7% from here to the target",
      "Only 17% of the move is spent"
    ]
  },
  {
    ticker: "CRCL",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 43.38,
    priceDate: "2026-12-30",
    target: 68.48,
    score: 77,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 25 bars ago",
      "57.9% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "DDOG",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-30",
    price: 202.44,
    priceDate: "2026-12-30",
    target: 323.59,
    score: 76.7,
    auto: true,
    why: [
      "Signal candle on the daily chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 11 bars ago",
      "59.8% from here to the target",
      "Only 1% of the move is spent"
    ]
  },
  {
    ticker: "FINMY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 33.04,
    priceDate: "2026-12-30",
    target: 39.2,
    score: 75,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 73 backs the upside",
      "The stock's own trend is up",
      "18.6% from here to the target"
    ]
  },
  {
    ticker: "HUT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-14",
    price: 53.35,
    priceDate: "2026-12-30",
    target: 91.8,
    score: 73,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "72.1% from here to the target",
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
    price: 46.7,
    priceDate: "2026-12-30",
    target: 62.95,
    score: 71.2,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "34.8% from here to the target",
      "Only 3% of the move is spent"
    ]
  },
  {
    ticker: "SEI",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 70.91,
    priceDate: "2026-12-30",
    target: 79.84,
    score: 71,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "12.6% from here to the target"
    ]
  },
  {
    ticker: "BKR",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 48.58,
    priceDate: "2026-12-30",
    target: 55.88,
    score: 70.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "15.0% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "INTU",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 275.7,
    priceDate: "2026-12-30",
    target: 403.47,
    score: 70.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "46.3% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "DIS",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 134.86,
    priceDate: "2026-12-30",
    target: 192.4,
    score: 69.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 67 backs the upside",
      "The stock's own trend is up",
      "42.7% from here to the target",
      "Only 3% of the move is spent"
    ]
  },
  {
    ticker: "SCGLY",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-09",
    price: 15.07,
    priceDate: "2026-12-30",
    target: 16.96,
    score: 68.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "12.5% from here to the target"
    ]
  },
  {
    ticker: "PLNT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-02",
    price: 54.83,
    priceDate: "2026-12-30",
    target: 86.77,
    score: 62.8,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "58.3% from here to the target",
      "Only 5% of the move is spent"
    ]
  },
  {
    ticker: "NOC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 587.76,
    priceDate: "2026-12-30",
    target: 750.17,
    score: 61.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 61 backs the upside",
      "The stock's own trend is up",
      "27.6% from here to the target",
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
    price: 112.76,
    priceDate: "2026-12-30",
    target: 132.78,
    score: 61.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "17.8% from here to the target",
      "Only 20% of the move is spent"
    ]
  },
  {
    ticker: "NDAQ",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 115.62,
    priceDate: "2026-12-30",
    target: 133.84,
    score: 59.8,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "15.8% from here to the target"
    ]
  },
  {
    ticker: "RTX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 209.3,
    priceDate: "2026-12-30",
    target: 243.64,
    score: 58.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Daily RSI 60 backs the upside",
      "16.4% from here to the target",
      "Only 7% of the move is spent"
    ]
  },
  {
    ticker: "TKO",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 224.36,
    priceDate: "2026-12-30",
    target: 250.58,
    score: 55.2,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 63 backs the upside",
      "The stock's own trend is up",
      "11.7% from here to the target"
    ]
  },
  {
    ticker: "GD",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 382.86,
    priceDate: "2026-12-30",
    target: 449.85,
    score: 54.1,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "17.5% from here to the target",
      "Only 4% of the move is spent"
    ]
  },
  {
    ticker: "SHOP",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-05",
    price: 176.06,
    priceDate: "2026-12-30",
    target: 190.81,
    score: 54,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 22 bars ago",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "8.4% from here to the target"
    ]
  },
  {
    ticker: "LDNXF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-30",
    price: 135.36,
    priceDate: "2026-12-30",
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
    ticker: "LYV",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
    price: 193.19,
    priceDate: "2026-12-30",
    target: 268.82,
    score: 48.8,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "The stock's own trend is up",
      "39.1% from here to the target",
      "Only 22% of the move is spent"
    ]
  }
];
