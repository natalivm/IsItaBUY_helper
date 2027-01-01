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
    price: 386.85,
    priceDate: "2026-12-31",
    target: 509.63,
    score: 105.4,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 14 bars ago",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "31.7% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "META",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-14",
    price: 703.13,
    priceDate: "2026-12-31",
    target: 979.06,
    score: 93.8,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 26 bars ago",
      "The stock's own trend is up",
      "39.2% from here to the target",
      "Only 17% of the move is spent"
    ]
  },
  {
    ticker: "TXT",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-23",
    price: 79.66,
    priceDate: "2026-12-31",
    target: 102.54,
    score: 92,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "28.7% from here to the target",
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
    price: 176.13,
    priceDate: "2026-12-31",
    target: 312.42,
    score: 88,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "77.4% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "WULF",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 9.54,
    priceDate: "2026-12-31",
    target: 17.71,
    score: 88,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "85.6% from here to the target",
      "Only 0% of the move is spent"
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
    target: 344.43,
    score: 87.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 14 bars ago",
      "37.4% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "PANW",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-29",
    price: 514.17,
    priceDate: "2026-12-31",
    target: 639.39,
    score: 86.2,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 76 backs the upside",
      "The stock's own trend is up",
      "24.4% from here to the target",
      "Only 16% of the move is spent"
    ]
  },
  {
    ticker: "MHVIY",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-23",
    price: 10.77,
    priceDate: "2026-12-31",
    target: 13.26,
    score: 85.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 62 backs the upside",
      "The stock's own trend is up",
      "23.1% from here to the target",
      "Only 17% of the move is spent"
    ]
  },
  {
    ticker: "DOCN",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-01",
    price: 77.68,
    priceDate: "2026-12-31",
    target: 106.2,
    score: 85.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "36.7% from here to the target",
      "Only 10% of the move is spent"
    ]
  },
  {
    ticker: "INIO",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-17",
    price: 14.65,
    priceDate: "2026-12-31",
    target: 20.36,
    score: 84.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "39.0% from here to the target",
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
    price: 270.02,
    priceDate: "2026-12-31",
    target: 308.29,
    score: 84.4,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 9 bars ago",
      "Daily RSI 61 backs the upside",
      "14.2% from here to the target",
      "Only 23% of the move is spent"
    ]
  },
  {
    ticker: "WFC",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-08-31",
    price: 78.06,
    priceDate: "2026-12-31",
    target: 119.84,
    score: 84,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "53.5% from here to the target",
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
    price: 54.23,
    priceDate: "2026-12-31",
    target: 86.77,
    score: 83.2,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 7 bars ago",
      "60.0% from here to the target",
      "Only 3% of the move is spent"
    ]
  },
  {
    ticker: "W",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-18",
    price: 91.7,
    priceDate: "2026-12-31",
    target: 146.26,
    score: 83,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "59.5% from here to the target",
      "Only 0% of the move is spent"
    ]
  },
  {
    ticker: "HLT",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
    price: 350.32,
    priceDate: "2026-12-31",
    target: 467.19,
    score: 81.3,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 4 bars ago",
      "33.4% from here to the target",
      "Only 11% of the move is spent"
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
    score: 78.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 12 bars ago",
      "16.8% from here to the target"
    ]
  },
  {
    ticker: "DDOG",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-30",
    price: 200.73,
    priceDate: "2026-12-31",
    target: 323.59,
    score: 77,
    auto: true,
    why: [
      "Signal candle on the daily chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 12 bars ago",
      "61.2% from here to the target",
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
    price: 43.89,
    priceDate: "2026-12-31",
    target: 68.48,
    score: 77,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 26 bars ago",
      "56.0% from here to the target",
      "Only 0% of the move is spent"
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
    stage: "retest",
    stageDate: "2026-12-24",
    price: 47.83,
    priceDate: "2026-12-31",
    target: 55.88,
    score: 72,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "16.8% from here to the target",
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
    price: 70.34,
    priceDate: "2026-12-31",
    target: 79.84,
    score: 71.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "13.5% from here to the target"
    ]
  },
  {
    ticker: "BAC",
    pattern: "Falling Wedge",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 46.49,
    priceDate: "2026-12-31",
    target: 62.95,
    score: 71.5,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Turning up \u2014 pivot confirmed 10 bars ago",
      "35.4% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "INTU",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 274.99,
    priceDate: "2026-12-31",
    target: 403.47,
    score: 70.5,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "46.7% from here to the target",
      "Only 6% of the move is spent"
    ]
  },
  {
    ticker: "DIS",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 133.12,
    priceDate: "2026-12-31",
    target: 192.4,
    score: 70,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "44.5% from here to the target",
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
    price: 172.11,
    priceDate: "2026-12-31",
    target: 190.81,
    score: 69,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Turning up \u2014 pivot confirmed 23 bars ago",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "10.9% from here to the target"
    ]
  },
  {
    ticker: "CRWD",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-24",
    price: 269.57,
    priceDate: "2026-12-31",
    target: 304.14,
    score: 66.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 64 backs the upside",
      "12.8% from here to the target"
    ]
  },
  {
    ticker: "NOC",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 586.22,
    priceDate: "2026-12-31",
    target: 750.17,
    score: 61.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "28.0% from here to the target",
      "Only 19% of the move is spent"
    ]
  },
  {
    ticker: "FWONK",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-02",
    price: 112.7,
    priceDate: "2026-12-31",
    target: 132.78,
    score: 61.3,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "17.8% from here to the target",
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
    price: 114.59,
    priceDate: "2026-12-31",
    target: 133.84,
    score: 60.9,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 65 backs the upside",
      "The stock's own trend is up",
      "16.8% from here to the target",
      "Only 21% of the move is spent"
    ]
  },
  {
    ticker: "RTX",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "retest",
    stageDate: "2026-12-24",
    price: 207.66,
    priceDate: "2026-12-31",
    target: 243.64,
    score: 59.5,
    auto: true,
    why: [
      "Break confirmed on the daily chart, price back at the boundary it broke",
      "Daily RSI 61 backs the upside",
      "17.3% from here to the target",
      "Only 2% of the move is spent"
    ]
  },
  {
    ticker: "TKO",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-21",
    price: 220.12,
    priceDate: "2026-12-31",
    target: 250.58,
    score: 57.6,
    auto: true,
    why: [
      "Break confirmed on the weekly chart",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "13.8% from here to the target"
    ]
  },
  {
    ticker: "FINMY",
    pattern: "Ascending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-12-22",
    price: 32.51,
    priceDate: "2026-12-31",
    target: 35.42,
    score: 57.1,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 66 backs the upside",
      "The stock's own trend is up",
      "9.0% from here to the target"
    ]
  },
  {
    ticker: "GD",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "signal",
    stageDate: "2026-12-21",
    price: 380.81,
    priceDate: "2026-12-31",
    target: 449.85,
    score: 54.8,
    auto: true,
    why: [
      "Signal candle on the weekly chart, waiting on the confirm",
      "Daily RSI 64 backs the upside",
      "The stock's own trend is up",
      "18.1% from here to the target",
      "Only 1% of the move is spent"
    ]
  },
  {
    ticker: "LDNXF",
    pattern: "Descending Channel",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-30",
    price: 145.43,
    priceDate: "2026-12-31",
    target: 183.17,
    score: 53.6,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "Daily RSI 70 backs the upside",
      "The stock's own trend is up",
      "26.0% from here to the target"
    ]
  },
  {
    ticker: "LYV",
    pattern: "Descending Channel",
    timeframe: "weekly",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-10-26",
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
    ticker: "SCGLY",
    pattern: "Falling Wedge",
    timeframe: "daily",
    direction: "up",
    stage: "confirmed",
    stageDate: "2026-11-09",
    price: 14.87,
    priceDate: "2026-12-31",
    target: 16.96,
    score: 49.7,
    auto: true,
    why: [
      "Break confirmed on the daily chart",
      "14.1% from here to the target"
    ]
  }
];
