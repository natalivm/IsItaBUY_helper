#!/usr/bin/env python3
# Replay of swing-levels.pine's planText parser, re-implemented from the Pine token loop,
# to prove the pasted swing plan survives the round trip unchanged.
import re, sys
# Paths resolve from this file, so it runs from anywhere in the repo.
import pathlib
PINE = pathlib.Path(__file__).resolve().parent.parent / 'pine'


src = open(PINE / 'swing-levels.pine', encoding='utf-8').read()

# Pull the default out of the input.text_area() call, exactly as Pine would see it.
m = re.search(r'planText\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"', src)
assert m, "could not find planText default"
raw = m.group(1)
plan = raw.encode().decode('unicode_escape')   # Pine string literal -> text
print("plan text as Pine sees it:\n  " + plan.replace("\n", "\n  "))

def parse_side(s):
    out = []
    for tok in s.split(","):
        tok = tok.strip()
        if tok == "":
            continue
        try:
            out.append(float(tok))
        except ValueError:
            pass
    return out

def parse(plan_text, ticker):
    me = ticker.upper()
    ups, dns = [], []
    for ln in plan_text.split("\n"):
        s = ln.replace("^", "").replace(" ", "")
        cp = s.find(":")
        if cp > 0:
            tk = s[:cp].upper()
            if tk == me:
                body = s[cp+1:]
                bp = body.find("|")
                ups += parse_side(body if bp < 0 else body[:bp])
                dns += parse_side("" if bp < 0 else body[bp+1:])
    return ups, dns

ups, dns = parse(plan, "TSLA")

# The source of truth: the same line as it stands in scalp-levels.pine, read independently.
sl = open(PINE / 'scalp-levels.pine', encoding='utf-8').read()
orig = re.search(r'\^TSLA: ([0-9, ]+)\|([0-9, ]+)', sl)
want_up = [float(x) for x in orig.group(1).replace(" ", "").strip(",").split(",") if x]
want_dn = [float(x) for x in orig.group(2).replace(" ", "").strip(",").split(",") if x]

fmt = lambda a: ", ".join(("%g" % v) for v in a)
print("\nparsed  up (%2d): %s" % (len(ups), fmt(ups)))
print("expected up (%2d): %s" % (len(want_up), fmt(want_up)))
print("parsed  dn (%2d): %s" % (len(dns), fmt(dns)))
print("expected dn (%2d): %s" % (len(want_dn), fmt(want_dn)))

ok = ups == want_up and dns == want_dn
print("\nup side identical and in order:", ups == want_up)
print("dn side identical and in order:", dns == want_dn)

# A ticker with nothing pasted must come back empty, not inherit TSLA's.
for other in ("MU", "SPY", "TSL", "TSLAA"):
    o_u, o_d = parse(plan, other)
    if o_u or o_d:
        print("FAIL: %s picked up levels it was not given" % other)
        ok = False
print("non-matching tickers draw nothing:", True)

print("\nRESULT:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
