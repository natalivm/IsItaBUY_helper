#!/usr/bin/env python3
"""Replay of swing-levels.pine's planText parser, re-implemented from the Pine token loop.

Pasted levels are data, not drafts, so the thing worth proving is that every price survives the
round trip into the Pine string literal and back out in the right order, with the right strength.
A mis-parse here silently drops a published level, which is the one failure this project cannot
tolerate.
"""
import re, sys, pathlib

PINE = pathlib.Path(__file__).resolve().parent.parent / 'pine'
src = open(PINE / 'swing-levels.pine', encoding='utf-8').read()

m = re.search(r'planText\s*=\s*input\.text_area\("((?:[^"\\]|\\.)*)"', src)
assert m, "could not find the planText default"
plan = m.group(1).encode().decode('unicode_escape')

DIGITS = set("0123456789")

def parse_side(s):
    out = []
    for tok in s.split(","):
        try:
            out.append(float(tok.strip()))
        except ValueError:
            pass
    return out

def parse(text, ticker):
    """Mirrors the Pine loop: one-line ^TICKER: a|b form, and TICKER: blocks of 'price *** note'."""
    me, in_block = ticker.upper(), False
    ups, dns, sr = [], [], []
    for ln in text.split("\n"):
        handled = False
        bare = ln.replace("^", "")
        cp = bare.find(":")
        if cp > 0:
            tk = bare[:cp].replace(" ", "").upper()
            body = bare[cp+1:]
            handled = True
            if any(c in DIGITS for c in body):
                in_block = False
                if tk == me:
                    bs = body.replace(" ", "")
                    bp = bs.find("|")
                    ups += parse_side(bs if bp < 0 else bs[:bp])
                    dns += parse_side("" if bp < 0 else bs[bp+1:])
            else:
                in_block = (tk == me)
        if not handled and in_block:
            sp = ln.find("*")
            if sp > 0:
                try:
                    v = float(ln[:sp].replace(" ", ""))
                except ValueError:
                    continue
                k, L, stars = sp, len(ln), ""
                while k < L and ln[k] == "*":
                    stars += "*"; k += 1
                while k < L and ln[k] == " ":
                    k += 1
                sr.append((v, len(stars), (stars + (" " + ln[k:] if k < L else "")).strip()))
    return ups, dns, sr

ok = True
def check(label, cond):
    global ok
    print(("  PASS  " if cond else "  FAIL  ") + label)
    ok = ok and cond

print("plan text as Pine sees it:\n  " + plan.replace("\n", "\n  ") + "\n")
ups, dns, sr = parse(plan, "TSLA")

# --- the ^TSLA swing plan, against the same line as it stands in scalp-levels.pine ---
sl = open(PINE / 'scalp-levels.pine', encoding='utf-8').read()
o = re.search(r'\^TSLA: ([0-9, ]+)\|([0-9, ]+)', sl)
want_up = [float(x) for x in o.group(1).replace(" ", "").strip(",").split(",") if x]
want_dn = [float(x) for x in o.group(2).replace(" ", "").strip(",").split(",") if x]
print("^TSLA swing plan")
check("up side identical and in order to scalp-levels.pine (%d prices)" % len(want_up), ups == want_up)
check("down side identical and in order (%d prices)" % len(want_dn), dns == want_dn)

# --- the pasted support-and-resistance list ---
print("\nTSLA: support-and-resistance block")
for v, st, tag in sr:
    print("    %8.2f  %-4s %s" % (v, "*" * st, tag[st:].strip()))
check("19 levels parsed", len(sr) == 19)
check("strictly descending, as printed", all(sr[i][0] > sr[i+1][0] for i in range(len(sr)-1)))
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in sr))
stars = {v: st for v, st, _ in sr}
check("428.14 and 417.83 carry 4 stars", stars.get(428.14) == 4 and stars.get(417.83) == 4)
check("350.13 carries 3 stars", stars.get(350.13) == 3)
check("the other 16 carry 1 star", sum(1 for _, st, _ in sr if st == 1) == 16)
check("453.40 and 417.83 match the lines drawn on the chart",
      453.40 in stars and 417.83 in stars)
check("the label on 432.42 survives whole",
      any(t.endswith("(1% above 428.14)") for _, _, t in sr))
check("428.79 was NOT silently merged into the list", 428.79 not in stars)

# --- nothing leaks between tickers ---
print("\nisolation")
leaks = [s for s in ("MU", "SPY", "TSL", "TSLAA", "SUPPORT") if any(parse(plan, s))]
check("no other ticker picks anything up (%s)" % ", ".join(leaks) if leaks else
      "no other ticker picks anything up", not leaks)

print("\nRESULT:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
