#!/usr/bin/env python3
"""Rank the bullish chart setups among the stocks on the #themes page.

Scored by `weekly_feature.hot_setups`, the same ranking the landing page uses: stage, a
fresh turn, RSI, trend, room to the target and how much of the move is left. A stock is
listed only when its best-scoring shown setup points up, so one whose clearest reading is
bearish never appears here on a weaker bullish one.

Machine-drawn setups compete, unlike on the landing page: most of these stocks were added
for this list and nobody has checked their charts yet. The page marks them.

    python3 theme_setups.py           # dry run: print the ranking with its reasons
    python3 theme_setups.py --apply   # write data/themeSetups.ts

The daily price job runs it after the setups are refreshed.
"""

import argparse
import os
import re

import pattern_watchlist as pw
import weekly_feature as wf

THEMES_FILE = os.path.join(wf.DATA_DIR, "themes2027.ts")
OUT_FILE = os.path.join(wf.DATA_DIR, "themeSetups.ts")
KEYS = ("ticker", "pattern", "timeframe", "direction", "stage", "stageDate",
        "price", "priceDate", "target", "score", "auto", "why")


def theme_tickers(text):
    """Every ticker named in a theme's `likes` or `doubts`."""
    out = set()
    for body in re.findall(r"\b(?:likes|doubts): \[([^\]]*)\]", text):
        out.update(re.findall(r"'([A-Z.]+)'", body))
    return out


def ranked(ledger, tickers, today=None):
    # Tickers no longer on the ledger, or never on it, simply do not appear.
    every = wf.hot_setups(ledger, limit=10_000, today=today, include_auto=True)
    return [h for h in every if h["direction"] == "up" and h["ticker"] in tickers]


def render(rows):
    slim = [{k: r.get(k) for k in KEYS} for r in rows]
    return ("// Written by theme_setups.py after every price run. Do not edit by hand.\n"
            "// Bullish setups among the #themes stocks, strongest first.\n\n"
            "export interface ThemeSetup {\n"
            "  ticker: string; pattern: string; timeframe: 'daily' | 'weekly' | 'monthly';\n"
            "  direction: 'up'; stage: string; stageDate: string | null;\n"
            "  price: number; priceDate: string; target: number; score: number;\n"
            "  /** Drawn by the detector and not checked by hand. */\n"
            "  auto: boolean;\n"
            "  why: string[];\n"
            "}\n\n"
            f"export const THEME_SETUPS: ThemeSetup[] = {wf._ts(slim)};\n")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--apply", action="store_true", help="write data/themeSetups.ts")
    args = ap.parse_args()
    with open(THEMES_FILE) as fh:
        tickers = theme_tickers(fh.read())
    with open(pw.WATCHLIST_FILE) as fh:
        rows = ranked(fh.read(), tickers)
    for i, r in enumerate(rows, 1):
        print(f"{i:>2}. {r['ticker']:<6} {r['score']:>5}  {r['timeframe']} {r['pattern']} "
              f"({r['stage']} {r['stageDate']})  {r['price']} -> {r['target']}")
        for w in r["why"]:
            print(f"      {w}")
    if args.apply:
        with open(OUT_FILE, "w") as fh:
            fh.write(render(rows))
        print(f"Wrote {os.path.relpath(OUT_FILE)}: {len(rows)} setups")


if __name__ == "__main__":
    main()
