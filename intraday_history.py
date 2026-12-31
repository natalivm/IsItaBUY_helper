#!/usr/bin/env python3
"""Pull old 5-minute candles that Yahoo no longer serves (it stops at 60 days).

Source: Alpaca's market data API. A free account is enough, and it needs two keys in the
environment: ALPACA_KEY_ID and ALPACA_SECRET_KEY. On GitHub they are repository secrets, read
by .github/workflows/intraday-history.yml.

    python3 intraday_history.py                     # every ticker below, from 2021
    python3 intraday_history.py --start 2024-01-01 --tickers MU,PLTR

Writes intraday/TICKER_5m.csv.gz (t, o, h, l, c, v; t is the bar's start in UTC seconds),
regular session only, prices adjusted for splits. A second run adds only what is new. The folder
is in .gitignore on purpose: this repository is public and the candles are not ours to
republish. No dependencies, only Python 3.
"""
import argparse
import csv
import gzip
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

NY = ZoneInfo("America/New_York")
OUT = Path(__file__).resolve().parent / "intraday"
API = os.environ.get("ALPACA_DATA_URL", "https://data.alpaca.markets")
PAUSE = 0.32          # the free plan allows 200 requests a minute
SPLIT_TOL = 0.02      # overlapping closes further apart than this mean a split since the last run
TICKERS = """SPY QQQ GLD DRAM SPCX
AAPL ABNB ADBE AMAT AMD AMZN ANET ARM AVGO BA BAC CAT COIN COP COST CRM CRWD CVX DDOG DE DELL DIS
F FCX FTNT GE GM GOOGL GS HD HOOD INTC INTU IREN JNJ JPM KLAC LLY LOW LRCX MA MARA MCD META MRK
MRVL MS MSFT MSTR MU NEM NET NFLX NKE NOW NVDA ORCL PANW PFE PLTR PYPL QCOM RBLX RIOT SBUX SHOP
SMCI SNOW SOFI TSLA TXN UBER UNH V WMT XOM ZS""".split()


def regular(ts):
    """True for a bar that starts inside 9:30-16:00 New York time."""
    d = datetime.fromtimestamp(ts, NY)
    return 570 <= d.hour * 60 + d.minute < 960


def request(url, headers):
    for attempt in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=40) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (401, 403):
                sys.exit(f"Alpaca refused the keys (HTTP {e.code}): {e.read()[:200].decode(errors='replace')}")
            if e.code != 429 and e.code < 500:
                raise
            time.sleep(15 if e.code == 429 else 3 * (attempt + 1))
        except (urllib.error.URLError, TimeoutError):
            time.sleep(3 * (attempt + 1))
    raise RuntimeError("no answer after 6 tries")


def fetch(ticker, start, end, headers):
    """{bar start: (o, h, l, c, v)} for the regular session, start and end as datetimes."""
    rows, token = {}, None
    while True:
        q = dict(timeframe="5Min", start=start.strftime("%Y-%m-%dT%H:%M:%SZ"), end=end.strftime("%Y-%m-%dT%H:%M:%SZ"),
                 limit=10000, adjustment="split", feed="sip", sort="asc")
        if token:
            q["page_token"] = token
        page = request(f"{API}/v2/stocks/{ticker}/bars?{urllib.parse.urlencode(q)}", headers)
        for b in page.get("bars") or []:
            ts = int(datetime.fromisoformat(b["t"].replace("Z", "+00:00")).timestamp())
            if regular(ts):
                rows[ts] = (b["o"], b["h"], b["l"], b["c"], b["v"])
        token = page.get("next_page_token")
        time.sleep(PAUSE)
        if not token:
            return rows


def load(path):
    if not path.exists():
        return {}
    with gzip.open(path, "rt", newline="") as f:
        r = csv.reader(f)
        next(r)
        return {int(x[0]): (float(x[1]), float(x[2]), float(x[3]), float(x[4]), float(x[5])) for x in r}


def save(path, rows):
    tmp = path.with_suffix(".tmp")
    with gzip.open(tmp, "wt", newline="") as f:
        w = csv.writer(f)
        w.writerow("tohlcv")
        w.writerows([t, *rows[t]] for t in sorted(rows))
    tmp.replace(path)


def update(ticker, start, end, headers):
    path = OUT / f"{ticker}_5m.csv.gz"
    old = load(path)
    # Nothing stored, or stored from a later start than asked for: take the whole span. The two
    # weeks of slack cover holidays; a stock that listed later is simply asked for again.
    if not old or min(old) > (start + timedelta(days=14)).timestamp():
        rows = fetch(ticker, start, end, headers)
    else:
        last = datetime.fromtimestamp(max(old), timezone.utc)
        new = fetch(ticker, last - timedelta(days=5), end, headers)
        same = [t for t in new if t in old]
        if not same or any(abs(new[t][3] / old[t][3] - 1) > SPLIT_TOL for t in same):
            rows = fetch(ticker, start, end, headers)   # a split since the last run: old prices are on another scale
        else:
            rows = {**old, **new}
    if rows:
        save(path, rows)
    return len(old), rows


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    p.add_argument("--start", default="2021-01-01", help="first day, YYYY-MM-DD (default 2021-01-01)")
    p.add_argument("--tickers", default="", help="comma-separated; default: the list in this file")
    a = p.parse_args()
    key, secret = os.environ.get("ALPACA_KEY_ID", "").strip(), os.environ.get("ALPACA_SECRET_KEY", "").strip()
    if not key or not secret:
        sys.exit("Set ALPACA_KEY_ID and ALPACA_SECRET_KEY first (on GitHub: Settings > Secrets and variables > Actions).")
    headers = {"APCA-API-KEY-ID": key, "APCA-API-SECRET-KEY": secret}
    start = datetime.strptime(a.start, "%Y-%m-%d").replace(tzinfo=timezone.utc)
    end = datetime.now(timezone.utc) - timedelta(minutes=20)   # the free plan holds back the last 15 minutes
    OUT.mkdir(exist_ok=True)
    failed = []
    for s in [t.strip().upper() for t in a.tickers.split(",") if t.strip()] or TICKERS:
        try:
            had, rows = update(s, start, end, headers)
        except (RuntimeError, urllib.error.HTTPError, OSError, ValueError, KeyError) as e:
            failed.append(s)
            print(f"{s:6} failed: {e}", flush=True)
            continue
        if not rows:
            failed.append(s)
            print(f"{s:6} no candles", flush=True)
            continue
        day = lambda t: datetime.fromtimestamp(t, NY).date()
        days = len({day(t) for t in rows})
        print(f"{s:6} {days:5} days  {day(min(rows))} to {day(max(rows))}  {len(rows)} candles (+{len(rows) - had})", flush=True)
    if failed:
        print("Not complete:", ", ".join(failed))
    return 1 if failed and not any(OUT.glob("*_5m.csv.gz")) else 0


if __name__ == "__main__":
    sys.exit(main())
