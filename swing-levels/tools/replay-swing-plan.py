#!/usr/bin/env python3
"""Replay of swing-levels.pine's planText parser, re-implemented from the Pine token loop.

Pasted levels are data, not drafts, so the thing worth proving is that every price survives the
round trip into the Pine string literal and back out in the right order, with the right strength.
A mis-parse here silently drops a published level, which is the one failure this project cannot
tolerate.
"""
import re, sys, pathlib, json as _json

# The parser and the daily rules live in tools/swing_plan.py since 12 Dec, so the morning brief
# reads the plan with the same code these checks run.
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import swing_plan as _swp
from swing_plan import (PINE, src, read_box, RAW1, plan1, RAW2, plan2, BOXES, plan, DIGITS, parse_side,
                        MONTHS, UNIT_MS, num, parse_win, roll_day, lv_at, Rules, Levels, parse,
                        first_trig, plan_tickers)
import datetime as _dt


ok = True
def check(label, cond):
    global ok
    print(("  PASS  " if cond else "  FAIL  ") + label)
    ok = ok and cond

print("plan text as Pine sees it:\n  " + plan.replace("\n", "\n  ") + "\n")
ups, dns, sr, rules, bias = parse(BOXES, "TSLA")

# --- the retired ^TSLA swing plan ---
# Retired from this script's paste box on 6 Dec. This folder's archive is the record and must hold
# all 20 prices, in order, to the cent. Nothing here reads scalp-levels/ any more.
DOCS = pathlib.Path(__file__).resolve().parent.parent / 'docs'
# The comments that stood in the two boxes until 12 Dec, when the script went over TradingView's
# size limit and they moved to a file of their own. What they say of the candles is still checked,
# read from there.
NOTES = DOCS / 'plan_notes.txt'
notes_txt = open(NOTES, encoding='utf-8').read() if NOTES.exists() else ""
ARCH = DOCS / 'tsla_swing_plan_retired_dec06.txt'

def swing_line(text):
    m = re.search(r'\^TSLA: ([0-9, ]+)\|([0-9, ]+)', text)
    if not m:
        return None
    side = lambda s: [float(x) for x in s.replace(" ", "").strip(",").split(",") if x]
    return side(m.group(1)), side(m.group(2))

print("^TSLA swing plan (retired)")
check("gone from the paste box", ups == [] and dns == [])
a = swing_line(open(ARCH, encoding='utf-8').read())
check("the archive holds a ^TSLA line", a is not None)
if a:
    check("all 20 prices, 11 up and 9 down", len(a[0]) == 11 and len(a[1]) == 9)
    print("    archived: %s | %s" % (", ".join("%g" % v for v in a[0]),
                                     ", ".join("%g" % v for v in a[1])))

# --- the pasted support-and-resistance list ---
print("\nTSLA: support-and-resistance block")
for v, st, tag in sr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
# The panel's 16 one-star minors were retired on 16 Dec at the owner's instruction, when TSLA's labels
# overlapped: 29 of its 33 level labels sat between 297 and 453 (docs/tsla_panel_minors_retired_dec16.txt).
check("16 levels parsed (3 left of the 19-level panel + 2 unrated from the Mon report + 1 left of the\n"
      "        11 Dec one + 10 from the 28 Dec report), 352 from the 10 Dec video retired 13 Dec, 433.16\n"
      "        15 Dec, the panel's 16 minors 16 Dec", len(sr) == 16)
panel = sr[:3]
check("the 3 panel prices left come first and descend, as printed",
      [v for v, _, _ in panel] == [428.14, 417.83, 350.13])
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in sr))
stars = {v: st for v, st, _ in sr}
check("428.14 and 417.83 carry 4 stars", stars.get(428.14) == 4 and stars.get(417.83) == 4)
check("350.13 carries 3 stars", stars.get(350.13) == 3)
check("no one-star level is left on TSLA", not any(st == 1 for _, st, _ in sr))
ARCHM = DOCS / 'tsla_panel_minors_retired_dec16.txt'
check("the panel's 16 minors are archived", ARCHM.exists())
if ARCHM.exists():
    _am = open(ARCHM, encoding='utf-8').read()
    _, _, _amsr, _amr, _amb = parse(_am[_am.index("\nTSLA:\n") + 1:], "TSLA")
    _am_lines = _am[_am.index("\nTSLA:\n") + 7:].strip("\n").split("\n")
    check("it parses back into the 16, each one star, in the panel's order, with no call or bias",
          [v for v, _, _ in _amsr] == [453.40, 445.27, 440.22, 435.52, 432.42, 410.65, 407.46, 404.11, 397.45,
                                       394.22, 388.02, 377.58, 372.50, 368.27, 359.86, 354.02]
          and all(st == 1 for _, st, _ in _amsr) and not _amr and _amb == "")
    # 440.22 came back on 26 Dec at the same price, as the 28 Dec report's rising channel top, a trigger.
    # The panel's one-star line is not back; the report's is, in its own words.
    check("16 lines archived verbatim, none still in the paste box, and none a trigger or target of a call but\n"
          "        440.22, back on 26 Dec as the 28 Dec report's channel top",
          len(_am_lines) == 16 and not any(l in plan for l in _am_lines)
          and [v for v, _, _ in _amsr if any(tp == v or tg == v for tp, _, tg, _ in rules)] == [440.22]
          and [f for (v, _, _), f in zip(sr, sr.froms) if v == 440.22] == ["2026-12-28"])
unrated = [v for v, st, _ in sr if st == 0]
TSLA_28 = [440.22, 424.85, 408.35, 397.30, 382.29, 367.51, 351.72, 297.38, 266.70, 231.74]
check("13 unrated levels, none given a star rating here",
      unrated == [557.42, 498.83,
                  348.23] + TSLA_28
      and [f for (v, _, _), f in zip(sr, sr.froms) if v in TSLA_28] == ["2026-12-28"] * 10)
# The 10 Dec video's TSLA level stood in the second box: 352, his triangle breakdown, a whole number
# as spoken. His 344.3, the fib 1 at the 20 Nov low 344.33, was entered beside it and removed on 11 Dec
# at the user's request, the Wicked trigger 344.31 a cent away marking the same low. 352 went on 13 Dec
# at the owner's request, 0.94 under the 14 Dec trigger 352.94, and its block with it, being the only
# line of it (docs/levels_retired_dec13.txt, checked with the MU levels). The archives are the record
# and must hold the lines verbatim.
_, _, _tsr2, _tr2, _tb2 = parse(plan2, "TSLA")
check("the second box gives TSLA nothing now: no level, no call, no bias, no header",
      _tsr2 == [] and len(_tr2) == 0 and _tb2 == "" and "\nTSLA:\n" not in "\n" + plan2)
ARCH3 = DOCS / 'tsla_video_level_removed_dec11.txt'
# The trigger 344.31 beside it went on 13 Dec with the rest of the 11 Dec calls, checked further down.
check("344.3 is gone from both boxes, and so is 344.31, retired with the 11 Dec calls",
      344.3 not in stars and not any(tp == 344.31 for tp, _, _, _ in rules))
if ARCH3.exists():
    _a3 = open(ARCH3, encoding='utf-8').read()
    _, _, _a3sr, _a3r, _ = parse(_a3[_a3.index("\nTSLA:\n") + 1:], "TSLA")
    check("the removed 344.3 is archived whole, unrated, with its note",
          [(v, st) for v, st, _ in _a3sr] == [(344.3, 0)] and "20 plus point move down" in _a3sr[0][2] and not _a3r)
else:
    check("the removed 344.3 is archived in docs/tsla_video_level_removed_dec11.txt", False)
# 297.83 was the Jul low as the 11 Dec commentary spoke it, 297.38 as the 14 Dec one did, which is
# also the candle low, and the 15, 16 and 17 Dec reviews again, until it went with the 17 Dec block on 21 Dec, the 21 Dec
# commentary not naming it. The 28 Dec report names it again, the July low, a target in 2-3 wk below 351.72. Neither was swapped for the other: 297.83 stood at the price given until the
# owner retired it on 13 Dec, with 378.12, 398.12 and 231.16, each a cent to a dollar and a third
# from a 14 Dec level for the same thing (docs/tsla_levels_retired_dec13.txt, checked further down).
check("297.83, spoken on 11 Dec, is retired, not rewritten, and 297.38, spoken 14 to 17 Dec, went with the 17 Dec\n"
      "        block on 21 Dec and came back with the 28 Dec report on 26 Dec",
      297.83 not in stars and [f for (v, _, _), f in zip(sr, sr.froms) if v == 297.38] == ["2026-12-28"])
# 417.83, 433.16 and 348.23 were already listed when a later report named them again. A second line at
# the same price draws twice, so each must appear exactly once. 270.88 is not listed at all: on 14 Dec
# it became the was line of 269.49, the same channel bottom read a week later. The 15 and 16 Dec reviews
# name 348.23 again as the top of their buy area, and the 17 Dec one as the 5/8 downside Fibonacci
# tested last week, so it is in the notes, not listed a second time. 433.16 is
# not listed either since 15 Dec: it is the was line of 435.58, the same channel top a weekly bar later,
# and the owner retired the flat line it also drew (docs/tsla_levels_retired_dec15.txt, below). On 21 Dec
# the 17 Dec readings 435.58, 420.17, 346.78, 346.84, 269.49 and 231.35 became the was lines of the same
# lines read again, and 374.79 and 348.53 are the steep daily channel's own values a week before, worked
# out from the candles: none of them is listed. On 22 Dec, for the 23 Dec report, 435.58, 420.17, 346.78
# and 269.49 are the 16 Dec readings under the same weekly lines given again, and 346.84 of 17 Dec the
# daily speed line's, 347.83 of 21 Dec going to the archive: none of them is listed, and 348.23 stays
# in the notes beside 348.83. On 24 Dec, for the 24 Dec review, the same readings are the was lines again,
# dated 17 Dec, a weekly bar before its Thursday, with 231.35 under 231.55, given again; 348.83 went to
# the archive, the speed line read at 349.33 for Thursday. On 26 Dec, for the 28 Dec report, 437.79, 422.51,
# 349.25, 268.09 and 231.55 are the was lines of the same weekly lines read a week on, dated 21 Dec, a weekly
# bar before its Monday; 349.33 went to the archive, the report giving the daily speed line no price.
check("417.83 & 348.23 each listed once, no 28 Dec price twice, and none of the older readings at all",
      all(sum(1 for v, _, _ in sr if v == p) == 1 for p in (417.83, 348.23) + tuple(TSLA_28))
      and not any(p in stars for p in (270.88, 433.16, 435.58, 420.17, 374.79, 348.53, 346.78, 346.84,
                                       269.49, 231.35, 347.83, 348.83, 399.46, 373.20, 376.79,
                                       437.79, 422.51, 349.33, 349.25, 268.09, 231.55)))
check("417.83 matches the line drawn on the chart; 453.40, the other, went with the minors",
      417.83 in stars and 453.40 not in stars and ARCHM.exists() and "\n453.40 *  session containment\n" in _am)
check("the label on 432.42 is archived whole",
      ARCHM.exists() and any(t.endswith("(1% above 428.14)") for v, _, t in _amsr if v == 432.42))
# 428.14 is the DAILY channel top and 428.79 was the WEEKLY one. 428.79 was retired on 11 Dec, when
# the commentary quoted the weekly channel top at 433.16, and 428.14 must not have gone with it.
check("428.14 keeps its 4 stars and 428.79 is retired, not merged into it",
      stars.get(428.14) == 4 and 428.79 not in stars)

# --- the 11 Dec retirement ---
# The 4 Dec calls and bias, 428.79 and 352.71 left the paste box on 11 Dec. The archive is the record:
# all 8 lines, verbatim, parseable back into the same 2 levels, 6 calls and bias, none still in the box.
ARCH2 = DOCS / 'tsla_plan_retired_dec11.txt'
print("\nTSLA: the 11 Dec retirement")
check("the 11 Dec archive exists", ARCH2.exists())
if ARCH2.exists():
    _arch = open(ARCH2, encoding='utf-8').read()
    _, _, asr, arules, abias = parse(_arch[_arch.index("\nTSLA:\n") + 1:], "TSLA")
    print("    archived levels: %s" % ", ".join("%.2f" % v for v, _, _ in asr))
    for tp, dn, tg, _ in arules:
        print("    archived call:   %s %.2f => %.2f" % ("<" if dn else ">", tp, tg))
    check("it holds 428.79 and 352.71, both unrated", [(v, st) for v, st, _ in asr] == [(428.79, 0), (352.71, 0)])
    check("it holds the 5 calls of 4 Dec, in order",
          [(a, b, c) for a, b, c, _ in arules] == [(404.11, True, 388.02), (388.02, True, 350.13),
           (350.13, True, 270.88), (432.42, False, 453.40), (428.79, False, 498.83)])
    check("it holds the 4 Dec bias", abias.startswith("Bearish. Path of least resistance is down"))
    _arch_lines = [l for l in _arch.split("\n") if l and not l.startswith(("(", " ", "TSLA:"))]
    check("8 lines archived, none still in the paste box",
          len(_arch_lines) == 8 and not any(l in plan for l in _arch_lines))
check("no 4 Dec call is left in the box", not any(tp in (404.11, 388.02, 350.13, 432.42, 428.79)
      for tp, _, _, _ in rules))

# --- the 13 Dec retirement ---
# The 14 Dec report replaced the 11 Dec block, and on 13 Dec, at the owner's word, its bias and nine
# calls left the box with 270.88, 344.84 and 321.46, the three lines the new report read again. The
# archive is the record: all 13 lines and the block's date line, verbatim, parseable back into the
# same 3 levels, 9 calls and bias, none still in the box.
ARCH4 = DOCS / 'tsla_plan_retired_dec13.txt'
print("\nTSLA: the 13 Dec retirement")
check("the 13 Dec archive exists", ARCH4.exists())
if ARCH4.exists():
    _arch4 = open(ARCH4, encoding='utf-8').read()
    _, _, a4sr, a4rules, a4bias = parse(_arch4[_arch4.index("\nTSLA:\n") + 1:], "TSLA")
    print("    archived levels: %s" % ", ".join("%.2f" % v for v, _, _ in a4sr))
    for tp, dn, tg, _ in a4rules:
        print("    archived call:   %s %.2f => %.2f" % ("<" if dn else ">", tp, tg))
    check("it holds 270.88, 344.84 and 321.46, all unrated, with their notes",
          [(v, st) for v, st, _ in a4sr] == [(270.88, 0), (344.84, 0), (321.46, 0)]
          and all(t for _, _, t in a4sr))
    check("it holds the 9 calls of 11 Dec, in order, every one dated that day",
          [(a, b, c) for a, b, c, _ in a4rules] == [
              (362.45, False, 378.12), (362.45, False, 398.12), (362.45, False, 417.83),
              (362.45, False, 433.16), (344.31, True, 321.46), (344.31, True, 297.83),
              (344.31, True, 270.88), (344.31, False, 417.83), (344.31, False, 433.16)]
          and a4rules.froms == ["2026-12-11"] * 9)
    check("each call kept its time", [w[3] for w in a4rules.wins] ==
          ["by 15 Dec", "by 18 Dec", "≤2 wk", "≤2 wk", "by 18 Dec", "2–3 wk", "by 28 Feb", "3–5 wk", "3–5 wk"])
    check("it holds the 11 Dec bias", a4bias.startswith("Sitting just above support"))
    _arch4_lines = [l for l in _arch4[_arch4.index("\nTSLA:\n") + 1:].split("\n")
                    if l and l != "TSLA:" and not l.startswith("from ")]
    check("13 lines archived, none still in the paste box, nor the 11 Dec date line",
          len(_arch4_lines) == 13 and not any(l in plan for l in _arch4_lines)
          and "\nfrom 2026-12-11\n" not in plan)
check("no 11 Dec call is left in the box", not any(tp in (362.45, 344.31) for tp, _, _, _ in rules))
# The same day, at the owner's word, four older levels that sat beside a 14 Dec one for the same
# thing: 398.12 and 378.12, his fibs before Friday's lower low, 297.83, the Jul low as spoken on
# 11 Dec, and 231.16, the 4 Dec convergence the 14 Dec report puts at 231.35. Archived first, verbatim.
ARCH5 = DOCS / 'tsla_levels_retired_dec13.txt'
check("the archive of the four levels exists", ARCH5.exists())
if ARCH5.exists():
    _arch5 = open(ARCH5, encoding='utf-8').read()
    _, _, a5sr, a5rules, a5bias = parse(_arch5[_arch5.index("\nTSLA:\n") + 1:], "TSLA")
    print("    archived levels: %s" % ", ".join("%.2f" % v for v, _, _ in a5sr))
    check("it holds 231.16, 398.12, 378.12 and 297.83, unrated, in the order they stood, with their notes",
          [(v, st) for v, st, _ in a5sr] == [(231.16, 0), (398.12, 0), (378.12, 0), (297.83, 0)]
          and all(t for _, _, t in a5sr) and not a5rules and a5bias == "")
    _arch5_lines = [l for l in _arch5[_arch5.index("\nTSLA:\n") + 1:].split("\n") if l and l != "TSLA:"]
    check("4 lines archived, none still in the paste box", len(_arch5_lines) == 4
          and not any(l in plan for l in _arch5_lines))
    # 376.79 was a trigger of the 14 Dec block, not a listed level, so the drawn prices are both. That
    # block went on 15 Dec, so they are read from its archive (docs/tsla_plan_retired_dec15.txt).
    _b14 = open(DOCS / 'tsla_plan_retired_dec15.txt', encoding='utf-8').read()
    _, _, _b14sr, _b14r, _ = parse(_b14[_b14.index("\nTSLA:\n") + 1:], "TSLA")
    _drawn14 = {v for v, _, _ in _b14sr} | {tp for tp, _, _, _ in _b14r}
    check("each sits within 1.33 of the 14 Dec line that replaced it: 231.35, 397.30, 376.79, 297.38",
          all(p in _drawn14 and abs(p - v) <= 1.33 for v, p in
              ((231.16, 231.35), (398.12, 397.30), (378.12, 376.79), (297.83, 297.38))))
check("none of the four is left in the box", not any(v in stars for v in (231.16, 398.12, 378.12, 297.83)))

# --- the 15 Dec retirement ---
# The review of Tue 15 Dec replaced the 14 Dec block. At the owner's word its date line, bias, 8 levels
# with their 3 was lines and 9 calls went to the archive first, verbatim, and the 15 Dec block took its
# place in the first box.
ARCH13 = DOCS / 'tsla_plan_retired_dec15.txt'
print("\nTSLA: the 15 Dec retirement")
check("the 15 Dec archive exists", ARCH13.exists())
_a13 = open(ARCH13, encoding='utf-8').read() if ARCH13.exists() else ""
_a13_body = _a13[_a13.index("\nTSLA:\n") + 1:] if ARCH13.exists() else ""
_, _, a13sr, a13rules, a13bias = parse(_a13_body, "TSLA")
check("it holds the 14 Dec block's 8 levels, unrated with their notes, and the 3 was lines under them",
      [(v, st) for v, st, _ in a13sr] == [(v, 0) for v in (420.17, 397.30, 346.78, 345.34, 321.71, 297.38, 269.49, 231.35)]
      and all(t for _, _, t in a13sr) and set(a13sr.froms) == {"2026-12-14"}
      and [w for w in a13sr.was if w] == [(344.84, "2026-12-11"), (321.46, "2026-12-11"), (270.88, "2026-12-07")])
check("it holds the 9 calls of 14 Dec, in order, each with its time, and the 14 Dec bias",
      [(a, b, c) for a, b, c, _ in a13rules] == [
          (352.94, False, 376.79), (352.94, False, 397.30), (352.94, False, 420.17), (376.79, False, 397.30),
          (345.34, False, 420.17), (345.34, False, 433.16), (345.34, True, 321.71), (345.34, True, 297.38),
          (345.34, True, 269.49)]
      and a13rules.froms == ["2026-12-14"] * 9
      and [w[3] for w in a13rules.wins] == ["3–5 d", "≤2 wk", "3–5 wk", "", "3–5 wk", "3–5 wk", "by 18 Dec", "2–3 wk", "by 28 Feb"]
      and a13bias.startswith("Not bullish, but testing midterm support"))
_a13_lines = [l for l in _a13_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-14")]
check("21 lines archived, none still in the box, nor the 14 Dec date line",
      len(_a13_lines) == 21 and not any(l in plan.split("\n") for l in _a13_lines)
      and "\nfrom 2026-12-14\n" not in plan1)
# 345.34 and 321.71 were was lines under the 15 Dec block, and went with it on 16 Dec (below).
check("no 14 Dec call is left, and 345.34 and 321.71 are in neither box, not even as was lines",
      not any(tp in (352.94, 345.34) for tp, _, _, _ in rules) and not any(v in (345.34, 321.71) for v in stars)
      and not any(w and w[0] in (345.34, 321.71) for w in sr.was))
# The same day, at the owner's word, 433.16 of 11 Dec, the channel top the 15 Dec review reads at
# 435.58. It stood listed and drew flat 2.42 under the sloped line it is the was line of.
ARCH14 = DOCS / 'tsla_levels_retired_dec15.txt'
check("the archive of 433.16 exists", ARCH14.exists())
_a14 = open(ARCH14, encoding='utf-8').read() if ARCH14.exists() else ""
_a14_body = _a14[_a14.index("\nTSLA:\n") + 1:] if ARCH14.exists() else ""
_, _, a14sr, a14rules, a14bias = parse(_a14_body, "TSLA")
check("it holds 433.16, unrated, with its note, no call and no bias",
      [(v, st) for v, st, _ in a14sr] == [(433.16, 0)] and a14sr[0][2].startswith("Channel top")
      and not a14rules and a14bias == "")
_a14_lines = [l for l in _a14_body.split("\n") if l and l != "TSLA:"]
check("1 line archived, not in the box, 433.16 no level, no trigger and no target, and 435.58's was line\n"
      "        until 21 Dec, when it went to that day's archive with 435.58's block",
      len(_a14_lines) == 1 and _a14_lines[0] not in plan.split("\n") and 433.16 not in stars
      and not any(433.16 in (tp, tg) for tp, _, tg, _ in rules) and not any(w and w[0] == 433.16 for w in sr.was)
      and "\n435.58 -  " in open(DOCS / 'tsla_plan_retired_dec21.txt', encoding='utf-8').read()
      and "\nwas 433.16 on 2026-12-10\n" in open(DOCS / 'tsla_plan_retired_dec21.txt', encoding='utf-8').read()
      and "\nTSLA:\n348.23 -  5/8 downside Fibonacci\n" in "\n" + plan1)
# --- the 16 Dec retirement ---
# The review of Wed 16 Dec replaced the 15 Dec block. At the owner's word its date line, bias, 10 levels
# with their 4 was lines and 11 calls went to the archive first, verbatim, and the 16 Dec block took its
# place in the first box. A second TSLA video of 15 Dec, long above 385 and short below 362 in round
# numbers, was left out at the owner's word.
ARCH15 = DOCS / 'tsla_plan_retired_dec16.txt'
print("\nTSLA: the 16 Dec retirement")
check("the 16 Dec archive exists", ARCH15.exists())
_a15 = open(ARCH15, encoding='utf-8').read() if ARCH15.exists() else ""
_a15_body = _a15[_a15.index("\nTSLA:\n") + 1:] if ARCH15.exists() else ""
_, _, a15sr, a15rules, a15bias = parse(_a15_body, "TSLA")
check("it holds the 15 Dec block's 10 levels, unrated with their notes, and the 4 was lines under them",
      [(v, st) for v, st, _ in a15sr] == [(v, 0) for v in (435.58, 420.17, 397.30, 352.94, 346.78, 345.84, 321.96,
                                                           297.38, 269.49, 231.35)]
      and all(t for _, _, t in a15sr) and set(a15sr.froms) == {"2026-12-15"}
      and [w for w in a15sr.was if w] == [(433.16, "2026-12-08"), (345.34, "2026-12-14"), (321.71, "2026-12-14"),
                                          (270.88, "2026-12-08")])
check("it holds the 11 calls of 15 Dec, in order, each with its time, and the 15 Dec bias",
      [(a, b, c) for a, b, c, _ in a15rules] == [
          (345.84, False, 376.79), (345.84, False, 397.30), (345.84, False, 420.17), (376.79, False, 397.30),
          (397.30, False, "420s-430s"), (420.17, False, "550s"), (345.84, True, 321.96), (345.84, True, 297.38),
          (345.84, True, 269.49), (346.78, True, "260s"), (346.78, True, "230s")]
      and a15rules.froms == ["2026-12-15"] * 11
      and [w[3] for w in a15rules.wins] == ["3–5 d", "1–2 wk", "3–5 wk", "3–5 d", "1–2 wk", "≤6 mo", "by 18 Dec",
                                            "2–3 wk", "by 28 Feb", "by 31 Mar", "by 31 Mar"]
      and a15bias.startswith("Near-term strength. Fri made a new low & closed higher"))
_a15_lines = [l for l in _a15_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-15")]
check("26 lines archived, none still in the box, nor the 15 Dec date line",
      len(_a15_lines) == 26 and not any(l in plan.split("\n") for l in _a15_lines)
      and "\nfrom 2026-12-15\n" not in plan1)
# 345.84 was 346.34's was line under the 16 Dec block and went with it on 17 Dec (below). The 550s are
# a target again on 17 Dec, from a settle above 435.58 rather than a weekly one above 420.17.
check("no 15 Dec call is left, 352.94, 345.84 and 321.96 are no level, and 345.84 is no was line either",
      not any(tp in (345.84, 420.17) or tg in (321.96, "230s", "420s-430s") for tp, _, tg, _ in rules)
      and not any(v in (352.94, 345.84, 321.96) for v in stars) and not any(w and w[0] == 345.84 for w in sr.was))
_vid15 = (433, 432, 430, 424, 420, 410, 404, 400, 399, 391, 385, 381, 379, 378, 370, 362, 357, 349, 343, 337)
check("nothing of the second 15 Dec video is in either box: none of its 20 prices, none of its 3 triggers",
      not any(v in stars for v in _vid15) and not any(tp in (385, 400, 362) for tp, _, _, _ in rules))
# --- the 17 Dec retirement ---
# The review of Thu 17 Dec replaced the 16 Dec block. At the owner's word its date line, bias, 9 levels
# with their 3 was lines and 9 calls went to the archive first, verbatim, and the 17 Dec block took its
# place in the first box.
ARCH16 = DOCS / 'tsla_plan_retired_dec17.txt'
print("\nTSLA: the 17 Dec retirement")
check("the 17 Dec archive exists", ARCH16.exists())
_a16 = open(ARCH16, encoding='utf-8').read() if ARCH16.exists() else ""
_a16_body = _a16[_a16.index("\nTSLA:\n") + 1:] if ARCH16.exists() else ""
_, _, a16sr, a16rules, a16bias = parse(_a16_body, "TSLA")
check("it holds the 16 Dec block's 9 levels, unrated with their notes, and the 3 was lines under them",
      [(v, st) for v, st, _ in a16sr] == [(v, 0) for v in (435.58, 420.17, 397.30, 357.13, 346.78, 346.34, 297.38,
                                                           269.49, 231.35)]
      and all(t for _, _, t in a16sr) and set(a16sr.froms) == {"2026-12-16"}
      and [w for w in a16sr.was if w] == [(433.16, "2026-12-09"), (345.84, "2026-12-15"), (270.88, "2026-12-09")])
check("it holds the 9 calls of 16 Dec, in order, each with its time, and the 16 Dec bias",
      [(a, b, c) for a, b, c, _ in a16rules] == [
          (376.79, False, 397.30), (397.30, False, "420.17-435.58"), (346.34, False, "420s"),
          (357.13, True, "346.34-348.23"), (346.34, True, 297.38), (346.34, True, 269.49),
          (346.78, True, 297.38), (346.78, True, 269.49), (346.78, True, "260s")]
      and a16rules.froms == ["2026-12-16"] * 9
      and [w[3] for w in a16rules.wins] == ["2–3 d", "", "3–5 wk", "by 17 Dec", "2–3 wk", "by 28 Feb", "2–3 wk",
                                            "by 28 Feb", "3–5 mo"]
      and a16bias.startswith("Long term, 3–5 mo & beyond, no compelling reason to be long"))
_a16_lines = [l for l in _a16_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-16")]
check("22 lines archived, none still in the box, nor the 16 Dec date line",
      len(_a16_lines) == 22 and not any(l in plan.split("\n") for l in _a16_lines)
      and "\nfrom 2026-12-16\n" not in plan1)
# The 260s came back on 22 Dec, as the 23 Dec report's target for a settlement below 349.25 in 1-2 mo,
# not the 16 Dec call below 346.78 for the 260s in 3-5 mo, and went again on 24 Dec, the 24 Dec review
# naming 268.09 for the same settlement.
check("no 16 Dec call is left: 357.13 is no level and no trigger, 346.34 no level, no trigger and, since\n"
      "        21 Dec, no was line, and the 420s, 346.34-348.23 and, since 24 Dec, the 260s no target",
      not any(tp in (357.13, 346.34) or tg in ("420s", "346.34-348.23", "260s") for tp, _, tg, _ in rules)
      and not any(v in (357.13, 346.34) for v in stars) and not any(w and w[0] == 346.34 for w in sr.was))
# --- the 21 Dec retirement ---
# The commentary of Mon 21 Dec replaced the 17 Dec block. At the owner's word its date line, bias,
# 9 levels with their 3 was lines and 9 calls went to the archive first, verbatim, and the 21 Dec block
# took its place in the first box, written as short trading notes at the owner's word.
ARCHT21 = DOCS / 'tsla_plan_retired_dec21.txt'
print("\nTSLA: the 21 Dec retirement")
check("the 21 Dec archive exists", ARCHT21.exists())
_t21 = open(ARCHT21, encoding='utf-8').read() if ARCHT21.exists() else ""
_t21_body = _t21[_t21.index("\nTSLA:\n") + 1:] if ARCHT21.exists() else ""
_, _, t21sr, t21rules, t21bias = parse(_t21_body, "TSLA")
check("it holds the 17 Dec block's 9 levels, unrated with their notes, and the 3 was lines under them",
      [(v, st) for v, st, _ in t21sr] == [(v, 0) for v in (435.58, 420.17, 397.30, 346.84, 346.78, 322.47, 297.38,
                                                           269.49, 231.35)]
      and all(t for _, _, t in t21sr) and set(t21sr.froms) == {"2026-12-17"}
      and [w for w in t21sr.was if w] == [(433.16, "2026-12-10"), (346.34, "2026-12-16"), (270.88, "2026-12-10")])
check("it holds the 9 calls of 17 Dec, in order, each with its time, and the 17 Dec bias",
      [(a, b, c) for a, b, c, _ in t21rules] == [
          (376.79, False, 397.30), (397.30, False, "420.17-435.58"), (435.58, False, 498.83),
          (435.58, False, "550s"), (346.84, False, 420.17), (346.84, True, 322.47), (346.84, True, 297.38),
          (346.84, True, 269.49), (346.78, True, 269.49)]
      and t21rules.froms == ["2026-12-17"] * 9
      and [w[3] for w in t21rules.wins] == ["by 25 Dec", "", "≤2 mo", "3–5 mo", "3–5 wk", "by 25 Dec", "2–3 wk",
                                            "by 28 Feb", "by 28 Feb"]
      and t21bias.startswith("Long term, 420.17, the two-yr channel bottom, closed below in Jul"))
_t21_lines = [l for l in _t21_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-17")]
check("22 lines archived, none still in the box, nor the 17 Dec date line",
      len(_t21_lines) == 22 and not any(l in plan.split("\n") for l in _t21_lines)
      and "\nTSLA:\nfrom 2026-12-17\n" not in "\n" + plan1)
# 397.30 triggers again from 22 Dec: the 23 Dec report's daily close above it for 422.51 in 3-5 d, not the
# 17 Dec call above it for 420.17-435.58; since 26 Dec the 28 Dec report's, for 424.85. 297.38 is a target
# again from 26 Dec, the 28 Dec report's below 351.72 in 2-3 wk, not the 17 Dec call's below 346.78.
check("no 17 Dec call is left: 376.79, 435.58, 346.84 and 346.78 trigger nothing, 397.30 only 28 Dec's for\n"
      "        424.85, 297.38 only 28 Dec's target below 351.72, and 397.30, 420.17-435.58, 420.17, 322.47 and\n"
      "        269.49 are no target",
      not any(tp in (376.79, 435.58, 346.84, 346.78) for tp, _, _, _ in rules)
      and [(dn, tg, f) for (tp, dn, tg, _), f in zip(rules, rules.froms) if tp == 397.30] == [(False, 424.85, "2026-12-28")]
      and [(tp, dn, w[3], f) for (tp, dn, tg, _), w, f in zip(rules, rules.wins, rules.froms) if tg == 297.38]
      == [(351.72, True, "2–3 wk", "2026-12-28")]
      and not any(tg in (397.30, "420.17-435.58", 420.17, 322.47, 269.49) for _, _, tg, _ in rules)
      and not any(v in stars for v in (435.58, 420.17, 346.84, 346.78, 322.47, 269.49, 231.35)))
# --- the 22 Dec retirement ---
# The Wicked Stocks daily Tesla report for Wed 23 Dec replaced the 21 Dec block on the evening of 22 Dec,
# at the owner's word (yes, to replacing the 21 Dec block with the new review). Its date line, bias,
# 10 levels with their 8 was lines and 4 calls went to the archive first, verbatim, and the 23 Dec block
# took its place in the first box, written as short trading notes as on 21 Dec.
ARCHT22 = DOCS / 'tsla_plan_retired_dec22.txt'
print("\nTSLA: the 22 Dec retirement")
check("the 22 Dec archive exists", ARCHT22.exists())
_t22 = open(ARCHT22, encoding='utf-8').read() if ARCHT22.exists() else ""
_t22_body = _t22[_t22.index("\nTSLA:\n") + 1:] if ARCHT22.exists() else ""
_, _, t22sr, t22rules, t22bias = parse(_t22_body, "TSLA")
check("it holds the 21 Dec block's 10 levels, unrated with their notes, and the 8 was lines under them",
      [(v, st) for v, st, _ in t22sr] == [(v, 0) for v in (437.79, 422.51, 399.46, 397.30, 376.79, 373.20, 349.25,
                                                           347.83, 268.09, 231.55)]
      and all(t for _, _, t in t22sr) and set(t22sr.froms) == {"2026-12-21"}
      and [w for w in t22sr.was if w] == [(435.58, "2026-12-14"), (420.17, "2026-12-14"), (374.79, "2026-12-14"),
                                          (348.53, "2026-12-14"), (346.78, "2026-12-14"), (346.84, "2026-12-17"),
                                          (269.49, "2026-12-14"), (231.35, "2026-12-14")])
check("it holds the 4 calls of 21 Dec, in order, each with its time, and the 21 Dec bias",
      [(a, b, c) for a, b, c, _ in t22rules] == [(349.25, False, 422.51), (349.25, True, 268.09),
                                                 (437.79, False, 498.83), (437.79, False, "550s")]
      and t22rules.froms == ["2026-12-21"] * 4
      and [w[3] for w in t22rules.wins] == ["2–3 wk", "by 28 Feb", "≤2 mo", "3–5 mo"]
      and t22bias.startswith("Day, buy the steep channel bottom, 373.20 today"))
# 346.84 of 17 Dec, 347.83's was line, was the daily speed line's was line again, under 349.33 on 24 Dec
# (348.83's on 23 Dec), until the 28 Dec report gave that line no price. 437.79's line went on 24 Dec.
_t22_lines = [l for l in _t22_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-21")]
check("23 lines archived, none still in the box, nor the 21 Dec date line",
      len(_t22_lines) == 23 and not any(l in plan.split("\n") for l in _t22_lines)
      and "\nTSLA:\nfrom 2026-12-21\n" not in "\n" + plan1)
# 231.55 and 268.09 came back on 24 Dec, the 24 Dec review's range to 231.55 and its target below 349.25,
# and went again on 26 Dec with 349.25, 422.51 and 437.79, the 28 Dec report reading the same lines a week on.
_gone21 = (373.20, 399.46, 376.79, 347.83, 231.55, 268.09, 349.25, 422.51, 437.79)
check("no 21 Dec call is left: 373.20, 399.46, 376.79 and 347.83 are no level, no trigger and no target, and\n"
      "        since 26 Dec 231.55, 268.09, 349.25, 422.51 and 437.79 none either, the 28 Dec report reading\n"
      "        the same lines a week on",
      not any(v in stars for v in _gone21) and not any(tp in _gone21 or tg in _gone21 for tp, _, tg, _ in rules))
# The lines read again are drawn at the new reading, sloped from the old one: the price given is never
# changed, and the older reading is its was line. On 21 Dec the daily speed line read 347.83, two
# sessions after 346.84 of 17 Dec. The weekly lines, 437.79, 422.51, 349.25, 268.09 and 231.55, date
# their older reading a weekly bar before the block's Monday, 14 Dec, so each steps its own weekly move
# (plan_notes.txt). The steep daily channel, 373.20 and 399.46 today, was read once: at the owner's word
# (yes replace it, slope them from the candles) its older reading is its value on Mon 14 Dec worked out
# from the candles, the bottom through the 11 Dec low 343.60 and 373.20, 4.93 a session, the top
# parallel. A Monday a week back is the steepest real reading the calendar-day count allows.
# On 22 Dec the 23 Dec report gave the weekly lines again at the same prices, 437.79, 422.51, 349.25
# and 268.09. Each keeps the reading before it, now dated a weekly bar before the block's Wednesday,
# 16 Dec, so each steps the same weekly move as on 21 Dec. 348.83 is the daily speed line read a third
# time; its was line is 346.84 of Thu 17 Dec, the reading that spans a weekend (see TSLA_WAS below).
# On 24 Dec the 24 Dec review gave 437.79, 422.51, 349.25 and 268.09 again and 231.55 back, each keeping
# its 17 Dec reading, now dated where it was read, Thu 17 Dec, a weekly bar before the block's Thursday.
# The daily speed line is read a fourth time, 349.33, and keeps 346.84 of 17 Dec. On 26 Dec the 28 Dec
# report read the five weekly lines a week on: 440.22, 424.85, 351.72, 266.70 and 231.74. Each keeps the
# 24 Dec block's reading as its was line, dated a weekly bar before the block's Monday, 21 Dec, so each
# steps its own weekly move. The daily speed line is in the upper 340s, given no price, so it is not drawn.
check("440.22, 424.85, 351.72, 266.70 and 231.74 carry the readings before them as was lines",
      [(v, w) for (v, _, _), w in zip(sr, sr.was) if w] ==
      [(440.22, (437.79, "2026-12-21")), (424.85, (422.51, "2026-12-21")), (351.72, (349.25, "2026-12-21")),
       (266.70, (268.09, "2026-12-21")), (231.74, (231.55, "2026-12-21"))])
# Every note of the block shows on the chart: the label prints a note up to labNote characters, 26 by
# default, and a longer one as … with the words on hover (21 Dec, at the owner's word: tradable and
# visible, not his words copied).
check("every 28 Dec note is 26 characters or fewer, so it shows on the chart at the default",
      all(len(n) <= 26 for (v, _, n), f in zip(sr, sr.froms) if f == "2026-12-28")
      and 'labNote  = input.int(26, "Notes on the chart up to (characters)"' in src)
# --- the 24 Dec retirement ---
# The Wicked Stocks Tesla review for Thu 24 Dec replaced the 23 Dec block before the open on 24 Dec, at the
# owner's word ("Replace TSLA block"). Its date line, bias, 9 levels with their 5 was lines and 6 calls went
# to the archive first, verbatim, and the 24 Dec block took its place in the first box, written as short
# trading notes as on 21 and 22 Dec.
ARCHT24 = DOCS / 'tsla_plan_retired_dec24.txt'
print("\nTSLA: the 24 Dec retirement")
check("the 24 Dec archive exists", ARCHT24.exists())
_t24 = open(ARCHT24, encoding='utf-8').read() if ARCHT24.exists() else ""
_t24_body = _t24[_t24.index("\nTSLA:\n") + 1:] if ARCHT24.exists() else ""
_, _, t24sr, t24rules, t24bias = parse(_t24_body, "TSLA")
check("it holds the 23 Dec block's 9 levels, unrated with their notes, and the 5 was lines under them",
      [(v, st) for v, st, _ in t24sr] == [(v, 0) for v in (437.79, 422.51, 408.35, 397.30, 382.29, 367.51, 349.25,
                                                           348.83, 268.09)]
      and all(t for _, _, t in t24sr) and set(t24sr.froms) == {"2026-12-23"}
      and [w for w in t24sr.was if w] == [(435.58, "2026-12-16"), (420.17, "2026-12-16"), (346.78, "2026-12-16"),
                                          (346.84, "2026-12-17"), (269.49, "2026-12-16")])
check("it holds the 6 calls of 23 Dec, in order, each with its time, and the 23 Dec bias",
      [(a, b, c) for a, b, c, _ in t24rules] == [(397.30, False, 422.51), (367.51, True, "348.23-349.25"),
                                                 (349.25, False, 422.51), (349.25, True, "260s"),
                                                 (437.79, False, 498.83), (437.79, False, "550s")]
      and t24rules.froms == ["2026-12-23"] * 6
      and [w[3] for w in t24rules.wins] == ["3–5 d", "3–5 d", "3–5 wk", "1–2 mo", "1–2 mo", "3–5 mo"]
      and t24bias.startswith("Momentum neutral. Day, buy 382.29, sell 397.30"))
# The 24 Dec review gave 408.35 and three of the calls again in the same words. Since 26 Dec two of them
# stand, the gap top and the daily close below 367.51 for the upper 340s, and 367.51's 23 Dec note is back,
# the 28 Dec report buying 367.51 again: the 24 Dec block said cover.
_t24_lines = [l for l in _t24_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-23")]
check("21 lines archived, none still in the box but 408.35's, 367.51's, its 23 Dec words back on 26 Dec,\n"
      "        and the call below 367.51, given again in the same words, nor the 23 Dec date line",
      len(_t24_lines) == 21
      and [l for l in _t24_lines if l in plan.split("\n")] == [
          "408.35 -  Gap top. Intraday target", "367.51 -  Buy. ▼ = sell → upper 340s",
          "< 367.51 => 348.23-349.25 @3-5d  Daily close below, a 3–5 d sell into the upper 340s"]
      and "\nTSLA:\nfrom 2026-12-23\n" not in "\n" + plan1)
check("no 23 Dec call is left: 348.83 is no level and no trigger, the 260s no target, and 437.79 no trigger,\n"
      "        498.83 and the 550s being 28 Dec's targets above 440.22",
      not any(v == 348.83 for v in stars) and not any(tp == 348.83 or tg in (348.83, "260s") for tp, _, tg, _ in rules)
      and not any(tp == 437.79 for tp, _, _, _ in rules)
      and [(tp, tg, f) for (tp, dn, tg, _), f in zip(rules, rules.froms) if tg in (498.83, "550s")]
      == [(440.22, 498.83, "2026-12-28"), (440.22, "550s", "2026-12-28")])
# The archive's correction, checked on the candles: 382.29 and 367.51 are the 0.382 and 0.618 pullbacks of
# the 11 Dec low to the 21 Dec high to the cent, the ratios 397.30 uses on the 11 Dec low to the 3 Dec high,
# not the 0.375 and 0.625 the 22 Dec notes took, 382.725 and 367.075, given there as 382.73 and 367.08.
_T23 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "tsla_daily_dec23.json"))["TSLA"]
_hi = lambda d: _T23['h'][_T23['t'].index(d)]
_lo = lambda d: _T23['l'][_T23['t'].index(d)]
_l11, _h21, _h03 = _lo("2026-12-11"), _hi("2026-12-21"), _hi("2026-12-03")
check("382.29 and 367.51 are the 0.382 and 0.618 pullbacks of 343.60 to 406.20, 397.30 the 0.618 of\n"
      "        343.60 to 430.50, each to the cent, as the archive's correction says",
      (_l11, _h21, _h03) == (343.60, 406.20, 430.50)
      and round(_h21 - 0.382 * (_h21 - _l11), 2) == 382.29 and round(_h21 - 0.618 * (_h21 - _l11), 2) == 367.51
      and round(_l11 + 0.618 * (_h03 - _l11), 2) == 397.30
      and (round(_h21 - 0.375 * (_h21 - _l11), 3), round(_h21 - 0.625 * (_h21 - _l11), 3)) == (382.725, 367.075)
      and "At 0.382 & 0.618" in " ".join(_t24.split()) and "382.29 & 367.51 to the cent" in " ".join(_t24.split()))
# --- the 26 Dec retirement ---
# The Wicked Stocks daily Tesla report for Mon 28 Dec replaced the 24 Dec block on 26 Dec, at the owner's
# word ("Replace TSLA block"). Its date line, bias, 10 levels with their 6 was lines and 7 calls went to the
# archive first, verbatim, and the 28 Dec block took its place in the first box, in short trading notes.
ARCHT26 = DOCS / 'tsla_plan_retired_dec26.txt'
print("\nTSLA: the 26 Dec retirement")
check("the 26 Dec archive exists", ARCHT26.exists())
_t26 = open(ARCHT26, encoding='utf-8').read() if ARCHT26.exists() else ""
_t26_body = _t26[_t26.index("\nTSLA:\n") + 1:] if ARCHT26.exists() else ""
_, _, t26sr, t26rules, t26bias = parse(_t26_body, "TSLA")
check("it holds the 24 Dec block's 10 levels, unrated with their notes, and the 6 was lines under them",
      [(v, st) for v, st, _ in t26sr] == [(v, 0) for v in (437.79, 422.51, 408.35, 397.30, 382.29, 367.51, 349.33,
                                                           349.25, 268.09, 231.55)]
      and all(t for _, _, t in t26sr) and set(t26sr.froms) == {"2026-12-24"}
      and [w for w in t26sr.was if w] == [(435.58, "2026-12-17"), (420.17, "2026-12-17"), (346.84, "2026-12-17"),
                                          (346.78, "2026-12-17"), (269.49, "2026-12-17"), (231.35, "2026-12-17")])
check("it holds the 7 calls of 24 Dec, in order, each with its time, and the 24 Dec bias",
      [(a, b, c) for a, b, c, _ in t26rules] == [(397.30, False, 422.51), (382.29, True, 367.51),
                                                 (367.51, True, "348.23-349.25"), (349.25, False, 422.51),
                                                 (349.25, True, 268.09), (437.79, False, 498.83),
                                                 (437.79, False, "550s")]
      and t26rules.froms == ["2026-12-24"] * 7
      and [w[3] for w in t26rules.wins] == ["3–5 d", "by 29 Dec", "3–5 d", "3–5 wk", "1–2 mo", "2–3 mo", "≤6 mo"]
      and t26bias.startswith("Day, 397.30 caps it; > 397.30 → 408.35. 3–5 d, sell 397.30 for 367.51"))
# The 28 Dec report gives 408.35, 382.29 and the call below 367.51 again in the same words.
_t26_lines = [l for l in _t26_body.split("\n") if l and l not in ("TSLA:", "from 2026-12-24")]
check("24 lines archived, none still in the box but 408.35's, 382.29's and the call below 367.51, given\n"
      "        again in the same words, nor the 24 Dec date line",
      len(_t26_lines) == 24
      and [l for l in _t26_lines if l in plan.split("\n")] == [
          "408.35 -  Gap top. Intraday target", "382.29 -  3/8 Fib pivot. ▼ → 367.51",
          "< 367.51 => 348.23-349.25 @3-5d  Daily close below, a 3–5 d sell into the upper 340s"]
      and "\nTSLA:\nfrom 2026-12-24\n" not in "\n" + plan1)
# The 24 Dec block's weekly lines were drawn sloped from their 17 Dec readings, and on Thu 31 Dec, the
# week's last session, New Year's Day closed, they read what the 28 Dec report gives for the week: the line
# through two of his readings stands where his third puts it.
_wk26 = {v: round(lv_at(t26sr, [x for x, _, _ in t26sr].index(v), "2026-12-31"), 2)
         for v in (422.51, 437.79, 349.25, 268.09, 231.55)}
print("    24 Dec weekly lines on Thu 31 Dec: " + ", ".join("%.2f reads %.2f" % kv for kv in _wk26.items()))
check("the 24 Dec block's weekly lines read on Thu 31 Dec what the 28 Dec report gives: 424.85 and 351.72\n"
      "        to the cent, 266.70 and 231.74 within a cent, 440.22 0.22 over the 440.00 drawn",
      _wk26 == {422.51: 424.85, 437.79: 440.00, 349.25: 351.72, 268.09: 266.69, 231.55: 231.75})
check("no 24 Dec call is left: 349.33 is no level, 437.79 and 349.25 trigger nothing, and 422.51 and 268.09\n"
      "        are no target, the 28 Dec report naming 424.85 and 266.70 for the same lines",
      not any(v == 349.33 for v in stars) and not any(tp in (437.79, 349.25) for tp, _, _, _ in rules)
      and not any(tg in (422.51, 268.09) for _, _, tg, _ in rules)
      and {tg for _, _, tg, _ in rules} >= {424.85, 266.70})

# --- nothing leaks between tickers ---
print("\nisolation")
leaks = [s for s in ("M", "MUU", "SP", "SPYY", "QQ", "QQQQ", "NVD", "NVDAA", "IW", "IWMM", "VI", "VIXX", "TSL", "TSLAA", "SUPPORT", "MET", "METAA", "SPC", "SPCXX", "GOOG", "GOOGLL", "AMZ", "AMZNN", "TS", "TSMM", "PLT", "PLTRR", "INT", "INTCC", "AVG", "AVGOO", "AM", "AMDD", "SND", "SNDKK", "AKA", "AKAMM")
         if any(parse(BOXES, s)[i] for i in range(4))]
check("no other ticker picks anything up (%s)" % ", ".join(leaks) if leaks else
      "no other ticker picks anything up", not leaks)
# A colon anywhere in a line makes it a ticker's header, so a note, bias or call that carries one ends
# its block there and every line after it goes to a ticker that does not exist. It happened while the
# 14 Dec TSLA block was entered: "bottom pick for more than 376.79: the 420s" cut it to four calls.
_colon = [ln for ln in plan.split("\n") if ":" in ln
          and not re.fullmatch(r"\^?[A-Z0-9._!]{1,12}:(\s*[0-9., |]*)?", ln.strip())]
check("no note, bias or call carries a colon, which would end its block there%s"
      % ("" if not _colon else " (%s)" % _colon[0][:60]), _colon == [])
_cut = "TSLA:\nfrom 2026-12-14\n> 352.94 => 376.79  a\n> 345.34 => 420.17  more than 376.79: the 420s\n> 345.34 => 433.16  c"
check("and it is the failure it guards against: a colon in the second of three calls leaves one",
      len(parse(_cut, "TSLA")[3]) == 1 and [ln for ln in _cut.split("\n") if ":" in ln
      and not re.fullmatch(r"\^?[A-Z0-9._!]{1,12}:(\s*[0-9., |]*)?", ln.strip())] == [_cut.split("\n")[3]])

print("\nif-then rules")
for tp, dn, tg, note in rules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:58]))
# The 28 Dec report's eight calls, entered 26 Dec. Every one answers to 28 Dec, the day they were made for.
check("8 rules parsed, all from 28 Dec", len(rules) == 8 and all(f == "2026-12-28" for f in rules.froms))
check("4 down and 4 up", sum(1 for _, d, _, _ in rules if d) == 4)
check("every rule's note survives", all(n for _, _, _, n in rules))
_trip = [(a, b, c) for a, b, c, _ in rules]
check("a daily close above 397.30 leads to 424.85 in 3–5 d, below 382.29 to 367.51 in 1–3 d, below 367.51\n"
      "        to the upper 340s in 3–5 d",
      _trip[:3] == [(397.30, False, 424.85), (382.29, True, 367.51), (367.51, True, "348.23-349.25")]
      and [w[3] for w in rules.wins[:3]] == ["3–5 d", "1–3 d", "3–5 d"])
check("holding above 351.72, the low 350s on the weekly, leads to 424.85 in 3–5 wk",
      (351.72, False, 424.85) in _trip and rules.wins[_trip.index((351.72, False, 424.85))][3] == "3–5 wk")
check("a weekly close under 351.72 leads to 297.38 in 2–3 wk and 266.70 in 1–2 mo",
      [(a, b, c, w[3]) for (a, b, c, _), w in zip(rules, rules.wins) if a == 351.72 and b]
      == [(351.72, True, 297.38, "2–3 wk"), (351.72, True, 266.70, "1–2 mo")])
check("440.22 above leads to 498.83 in 2 mo and the 550s in 3–5 mo, the last a zone in words as said",
      [(a, b, c, w[3]) for (a, b, c, _), w in zip(rules, rules.wins) if a == 440.22]
      == [(440.22, False, 498.83, "≤2 mo"), (440.22, False, "550s", "3–5 mo")])
# 397.30 can cap the session, with 408.35 the intraday target above it, and a break of 382.29 can bring
# 367.51 within the week: a call fires on a close, so they are in the notes and the bias. 424.85-440.22 is
# the swing sell, also in the bias, and 424.85 the target of both longs. The weekly closes he asks for at
# 351.72 and 440.22 are read on the daily close, the notes saying weekly: the script has no weekly close.
check("397.30, 382.29, 367.51, 351.72 and 440.22 are listed and are triggers, so each draws once with its\n"
      "        note in the hover",
      all(p in stars and any(tp == p for tp, _, _, _ in rules) for p in (397.30, 382.29, 367.51, 351.72, 440.22))
      and "not (showTrig and isTrigger(srPx.get(i)))" in src)
check("the session cap, the intraday target and the swing sell are in the bias and the notes, not calls",
      not any(tp in (408.35, 424.85) for tp, _, _, _ in rules)
      and "Day, 397.30 caps it" in bias and "> 397.30 → 408.35" in bias
      and "sell 424.85–440.22, buy the upper 340s" in bias)
check("the weekly closes are said in the notes of 351.72's and 440.22's calls",
      all("wkly close" in n.lower() for tp, _, _, n in rules if tp in (351.72, 440.22) and n.startswith(("A wkly",)))
      and sum(n.startswith("A wkly close") for tp, _, _, n in rules if tp in (351.72, 440.22)) == 2)
check("bias captured, the 28 Dec one",
      bias.startswith("Day, 397.30 caps it, 2 opens above failed; > 397.30 → 408.35"))
# "all of this bearish talk I've emphasized": the owner put prefer down on it on 27 Dec, after the
# Market Leaders blocks had theirs. Its four calls up draw gray, its four down in colour.
check("TSLA prefers down, at the owner's word: its four calls up draw gray, its four down in colour",
      rules.prefer == -1 and [_swp.off_side(rules, dn) for _, dn, _, _ in rules]
      == [True, False, False, True, False, False, True, True])
# 440.22 and 351.72 draw flat as their triggers, their was lines kept for the hover. 424.85 and 266.70
# are levels and targets and draw sloped with their windows on the label; 297.38, the July low, draws flat
# with its window; 231.74 draws sloped with its note.
check("424.85 and 266.70 are levels and targets, no trigger, so each draws sloped with its window",
      all(p in stars and any(tg == p for _, _, tg, _ in rules) and not any(tp == p for tp, _, _, _ in rules)
          and any(w for (v, _, _), w in zip(sr, sr.was) if v == p) for p in (424.85, 266.70)))
check("297.38, the July low, is a level and a target, no trigger and no was line, so it draws flat with its window",
      297.38 in stars and any(tg == 297.38 for _, _, tg, _ in rules) and not any(tp == 297.38 for tp, _, _, _ in rules)
      and not any(w for (v, _, _), w in zip(sr, sr.was) if v == 297.38))
check("231.74 is a sloped level and no trigger, so it draws its slope with its note on the chart",
      231.74 in stars and not any(tp == 231.74 or tg == 231.74 for tp, _, tg, _ in rules)
      and all(w for (v, _, _), w in zip(sr, sr.was) if v == 231.74))
print("    bias: " + bias)

# --- MSFT, added 6 Dec from the Wicked Market Leaders weekly report ---
# No star-rated panel was published with it, so every level must come back unrated (0 stars).
# A level silently given a rating here would be an invented one, which is the same class of
# failure as dropping a price.
# On 12 Dec the 6 Dec calls and bias were retired (docs/market_leaders_calls_retired_dec12.txt)
# and the 12 Dec weekly's four levels, four calls and bias went into the second box. 428.40 and
# 398.01 are not entered twice. Three of the nine 6 Dec levels, 451.13, 448.98 and 350.55, were
# retired the same day as last week's readings of 453.14, 450.58 and 350.60
# (docs/market_leaders_levels_retired_dec12.txt, checked further down).
# On 19 Dec the 12 Dec block went whole at the owner's instruction (docs/market_leaders_retired_dec19.txt,
# checked further down) and the 19 Dec weekly went in at the end of the second box: five levels, three
# calls and a bias. 350.66 is 350.60 read a week on, so it carries 350.60 as its was line. 428.40 and
# 398.01 are on the 19 Dec chart again and stay in the first box, not entered twice.
# On 27 Dec the 19 Dec block went whole at the owner's instruction (docs/market_leaders_retired_dec27.txt,
# checked further down) and the weekly for the week of 28 Dec went in, dated 26 Dec: seven levels, five
# calls, a bias and "prefer up". 461.46 is the rising channel bottom the 19 Dec block drew flat at
# 457.30, so 457.30 is its was line. 555.45 is the Jul 2025 high and 450.01 the falling channel top he
# says it closed above. The Fib he gives as 428.45 is the first box's 428.40, kept as it stands.
# The eleven blocks of 19 Dec, retired on 27 Dec for the weekly of the week of 28 Dec (checked further down).
ARCH27 = DOCS / 'market_leaders_retired_dec27.txt'
_a27 = open(ARCH27, encoding='utf-8').read() if ARCH27.exists() else ""
_a27_body = _a27[_a27.index("\nMSFT:\n") + 1:] if ARCH27.exists() else ""
A27 = {tk: parse(_a27_body, tk) for tk in ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR",
                                           "INTC", "AVGO", "AMD")}
print("\nMSFT: level block")
mups, mdns, msr, mrules, mbias = parse(BOXES, "MSFT")
for v, st, tag in msr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
MSFT_WANT = [536.96, 495.90, 428.40, 398.01, 349.67, 344.79] + [555.45, 505.49, 504.96, 461.46, 453.76, 450.01, 350.66]
check("13 levels parsed, 6 from 6 Dec and 7 from 26 Dec", len(msr) == 13)
check("all 13 prices present, each box in the order published",
      [v for v, _, _ in msr] == MSFT_WANT)
check("no price entered twice", len(set(MSFT_WANT)) == len(MSFT_WANT))
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in msr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in msr))
check("every level kept its label", all(tag for _, _, tag in msr))
check("no ^MSFT one-line form leaked in", mups == [] and mdns == [])

print("\nMSFT: if-then rules")
for tp, dn, tg, note in mrules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
check("5 rules parsed, all from 26 Dec", len(mrules) == 5 and mrules.froms == ["2026-12-26"] * 5)
check("3 down and 2 up", sum(1 for _, d, _, _ in mrules if d) == 3)
check("every rule's note survives", all(n for _, _, _, n in mrules))
# "Holding above 453.76, the high of the low, and again above this channel bottom at 461.46": 453.76 is
# the first he names and the one he closes on below, so it is the trigger both ways.
for a, b, c in ((453.76, False, 505.49), (505.49, False, 555.45), (453.76, True, 428.40), (453.76, True, 398.01),
                (453.76, True, 350.66)):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in mrules])
check("none of the retired 6 Dec, 12 Dec or 19 Dec calls is left",
      all(tp not in (448.98, 495.90, 453.14, 428.40, 477.83, 457.30) for tp, _, _, _ in mrules)
      and not [tg for _, _, tg, _ in mrules if isinstance(tg, str)])
check("bias captured, the 26 Dec one, and MSFT prefers up", mbias.startswith("Reversed. Closed > 450.01 2 wk ago")
      and mrules.prefer == 1)
print("    bias: " + mbias)

# --- the trigger dedupe, replayed from the Pine helpers ---
# isFirstTrig / trigTargets exist because MSFT's 448.98 carried three calls on three horizons.
# Drawn naively that is three arrows stacked on one price; the helpers draw one and list the
# targets. What must hold is that the collapse loses nothing -- every target still named.
def trig_targets(rules, px, dn):
    """trigTargets in the Pine: every target at the trigger in plan order, with a time said once
    after the last of a run of targets that share it."""
    tstr = lambda tg: tg if isinstance(tg, str) else "%g" % tg
    at = [i for i, (tp, d, _, _) in enumerate(rules) if tp == px and d == dn]
    out = []
    for k, i in enumerate(at):
        lab = rules.wins[i][3]
        nxt = rules.wins[at[min(k + 1, len(at) - 1)]][3]
        out.append(tstr(rules[i][2]) + (" (%s)" % lab if lab and (k == len(at) - 1 or nxt != lab) else ""))
    return " / ".join(out)

print("\ntrigger dedupe")
drawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(mrules) if first_trig(mrules, i)]
for tp, dn in drawn:
    print("    %s %-7s =>  %s" % ("<" if dn else ">", tp, trig_targets(mrules, tp, dn)))
check("5 MSFT rules collapse to 3 drawn triggers, 453.76 once each way and 505.49 above", len(drawn) == 3
      and sorted(drawn) == [(453.76, False), (453.76, True), (505.49, False)])
check("453.76 below draws once, not three times",
      sum(1 for tp, dn in drawn if tp == 453.76 and dn) == 1)
check("its arrow lists the three targets, each with its own time",
      trig_targets(mrules, 453.76, True) == "428.4 (1–3 wk) / 398.01 (≤2 mo) / 350.66 (2–3 mo)"
      and trig_targets(mrules, 453.76, False) == "505.49 (3–5 wk)" and trig_targets(mrules, 505.49, False) == "555.45 (3–5 wk)")
check("no target is lost in the collapse",
      sorted(re.sub(r" \(.*?\)", "", x) for tp, dn in drawn
             for x in trig_targets(mrules, tp, dn).split(" / "))
      == sorted(tg if isinstance(tg, str) else "%g" % tg for _, _, tg, _ in mrules))
# TSLA's 28 Dec rules hang off six triggers: 397.30 above, 382.29 and 367.51 below with one target each,
# 351.72 above with one and below with two, and 440.22 above with two.
tdrawn = [i for i in range(len(rules)) if first_trig(rules, i)]
check("TSLA's 8 rules draw as 6 triggers", len(tdrawn) == 6)
check("397.30 above, 382.29 and 367.51 below list one target each, with its time",
      trig_targets(rules, 397.30, False) == "424.85 (3–5 d)" and trig_targets(rules, 382.29, True) == "367.51 (1–3 d)"
      and trig_targets(rules, 367.51, True) == "348.23-349.25 (3–5 d)")
check("351.72 above lists one target and below its two, each with its time",
      trig_targets(rules, 351.72, False) == "424.85 (3–5 wk)"
      and trig_targets(rules, 351.72, True) == "297.38 (2–3 wk) / 266.7 (1–2 mo)")
check("440.22 above lists its two", trig_targets(rules, 440.22, False) == "498.83 (≤2 mo) / 550s (3–5 mo)")

# --- META, added 6 Dec from a weekly chart and the commentary read over it ---
# Like MSFT, no star panel came with it, so every level must come back unrated. Two things are
# new here: two calls share the 509.77 trigger, and the call above 679.60 names a zone in words
# ("780s-810s") rather than a price. The zone must survive as those exact words. Turned into a
# number it would be a level nobody published; dropped, the call would vanish.
print("\nMETA: level block")
eups, edns, esr, erules, ebias = parse(BOXES, "META")
for v, st, tag in esr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
# The second box adds the 10 Dec video's five, after the first box's seven. 648.5 and 648.4 were
# both said for one level, the 11 Nov high 648.45, so both are entered.
# 640.70 of 6 Dec, "this week", was retired on 13 Dec at the owner's request, 0.70 over the video's
# 640 (docs/levels_retired_dec13.txt, checked with the MU levels).
# On 19 Dec the 10 Dec video's block and the 12 Dec block went whole at the owner's instruction, and
# with them 543.58 and 509.77 of 6 Dec, read again on 19 Dec as 547.84 and 509.21: each is now the
# was line of its new reading (docs/market_leaders_retired_dec19.txt). 807.59 carries 805.45, the 12 Dec
# reading of the same channel top. 679.60 stays in the first box and is the 19 Dec calls' trigger.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt) and
# the weekly for the week of 28 Dec went in, dated 26 Dec. 809.73, 549.97 and 508.92 are 807.59, 547.84
# and 509.21 a week on, so those are their was lines. 796.25 is the Aug 2025 high. 679.60 is still the trigger.
META_WANT = [679.60, 384.33, 358.61, 327] + [809.73, 796.25, 691.52, 549.97, 508.92]
check("9 levels parsed, 4 from 6 Dec and 5 from 26 Dec", len(esr) == 9)
check("every price present, each block highest first", [v for v, _, _ in esr] == META_WANT)
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in esr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in esr))
check("every level kept its label", all(tag for _, _, tag in esr))
check("327 entered as spoken, a whole number, unrated, with its note",
      [(v, st) for v, st, tag in esr if v == 327 and "long-term support" in tag] == [(327, 0)])
check("no ^META one-line form leaked in", eups == [] and edns == [])

print("\nMETA: if-then rules")
for tp, dn, tg, note in erules:
    print("    %s %-7s =>  %-9s  %s" % ("<" if dn else ">", tp, tg, note[:54]))
check("3 rules parsed, all from 26 Dec", len(erules) == 3 and erules.froms == ["2026-12-26"] * 3)
check("1 down and 2 up", sum(1 for _, d, _, _ in erules if d) == 1)
check("every rule's note survives", all(n for _, _, _, n in erules))
for a, b, c in ((679.60, False, "796.25-809.73"), (809.73, False, "950s-960s"), (679.60, True, "508.92-549.97")):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in erules])
# "A long-term channel top that is presently in the 950s, 960s and climbing": not drawn on the chart, so
# it is a zone in words, where the 19 Dec block's 1000 went with it.
check("the target past 809.73 is the 950s-960s he named, in words, and not 1000",
      [tg for tp, dn, tg, _ in erules if tp == 809.73] == ["950s-960s"]
      and 1000 not in [tg for _, _, tg, _ in erules])
check("none of the retired 6 Dec, 10 Dec, 12 Dec or 19 Dec calls is left",
      all(tp not in (509.77, 640.70, 637, 691.52, 807.59) for tp, _, _, _ in erules)
      and [tg for _, _, tg, _ in erules if isinstance(tg, str)] == ["796.25-809.73", "950s-960s", "508.92-549.97"])
check("bias captured, the 26 Dec one from the second box, and META prefers up",
      ebias.startswith("Buy signal 2 wk ago, settled > 691.52") and erules.prefer == 1)
print("    bias: " + ebias)
edrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(erules) if first_trig(erules, i)]
check("3 META rules draw as 3 triggers", len(edrawn) == 3)
# "This range that begins at 796.25 ... and really ends with this rising channel top at 809.73. This
# remains our three to five-week objective": the zone by both ends.
check("679.60 names 796.25-809.73 in 3–5 wk", trig_targets(erules, 679.60, False) == "796.25-809.73 (3–5 wk)")
# "Within two or three months we could find ourselves in this significant zone of long-term support that
# begins at 549.97 ... and this horizontal 508.92".
check("679.60 below names 508.92-549.97 in 2–3 mo", trig_targets(erules, 679.60, True) == "508.92-549.97 (2–3 mo)")

# --- MU, added 6 Dec from a weekly chart and the commentary read over it ---
# Unrated like MSFT and META. 487.89, the charting tool's cursor readout in the yellow box, must NOT
# appear: it is not in the commentary. 727.08 (last week's close) and 725 (the channel top, "725 and
# change", recalled from memory) were spoken, so they were entered exactly as said; both are retired.
print("\nMU: level block")
uups, udns, usr, urules, ubias = parse(BOXES, "MU")
for v, st, tag in usr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
# 996.38 was retired on 12 Dec as last week's reading of 992.50. A third block, a trading video of
# the weekend of 12 Dec, entered 13 Dec at the user's request as printed on his chart, was retired
# whole on 14 Dec at the owner's request once the user's plan of 14 Dec was in after it. Its lines
# are checked in the archive, docs/mu_video_retired_dec14.txt, below.
MU_VIDEO = [856.80, 845.83, 827.54, 807.84, 799.70, 782.69, 776.73, 726.97, 705, 665]
ARCH11 = DOCS / 'mu_video_retired_dec14.txt'
_a11 = open(ARCH11, encoding='utf-8').read() if ARCH11.exists() else ""
_a11_body = _a11[_a11.index("\nMU:\n") + 1:] if ARCH11.exists() else ""
_, _, vsr, vrules, vbias = parse(_a11_body, "MU")
# 786.26 and 727.08 of 6 Dec were retired on 13 Dec at the owner's request, each within 3.57 of a
# line of the video's (docs/mu_levels_retired_dec13.txt, checked below).
# 725 went the same day, 1.97 under the video's 726.97 (docs/levels_retired_dec13.txt, below).
# The user's MU trading plan of 14 Dec went into the second box after the video block, entered as
# given: each zone by both ends, a zone target in words in the order written, every level unrated.
# The video block went the same day, and then the Market Leaders block of 12 Dec, at the owner's
# request (docs/mu_weekly_retired_dec14.txt, checked below), so the plan is MU's only dated block.
MU_14 = [832, 827, 822, 811, 810, 800, 798, 795, 791, 789, 787, 784, 778, 776, 772, 770, 758, 751, 750,
         749, 745, 743, 738, 735, 734, 721, 719, 711]
MU_12 = [992.50, 752.30, 527.88]
MU_WANT = [1255.00, 720.69, 311.49] + [962.90, 684.39, 506.88]
# MU's levels retired 28 Dec, the second time that day: docs/mu_levels_retired_dec28.txt, checked below.
ARCH28M = DOCS / 'mu_levels_retired_dec28.txt'
_a28m = open(ARCH28M, encoding='utf-8').read() if ARCH28M.exists() else ""
_a28m_body = _a28m[_a28m.index("\nMU:\n") + 1:] if ARCH28M.exists() else ""
_, _, a28msr, a28mrules, a28mbias = parse(_a28m_body, "MU")
# On 16 Dec, at the owner's instruction after "too many levels on MU", the 14 Dec plan went whole:
# it played out on its day, 14 Dec trading from 765.26 to 806.34 through every call target up to
# 798-800 and then under 750 to 738.27 (docs/mu_plan_retired_dec16.txt, checked below). MU keeps
# the five levels of the 6 Dec weekly.
# On 19 Dec the Market Leaders weekly of 19 Dec went in at the end of the second box, MU's first dated
# block since 16 Dec: three levels, one call and a bias. 538.38 of 6 Dec went the same day at the
# owner's instruction, read again as 517.38, the channel bottom tested at 548.13, whose was line it is
# (docs/market_leaders_retired_dec19.txt). 720.69 stays in the first box and is the call's trigger.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt) and
# the weekly for the week of 28 Dec went in, dated 26 Dec. 962.90 and 506.88 are the channel top and
# bottom, 974.06 and 517.38 a week on; 684.39 is new, the extreme falling channel top of the Nov low.
# 718.35 is not named again and went with its block.
# On 28 Dec, at the owner's word ("we have fewer levels on mu can you bring back all of them"), every
# level retired from MU came back from its archive word for word: 727.08 and 725 to the first box where
# they stood, the 13 Dec video's 10 and the 14 Dec plan's 28 to the second, each under its own date line,
# with none of their calls or bias, whose day was over. 786.26 (6 Dec), 752.30 (12 Dec) and 718.35
# (19 Dec), the steep falling line 684.39 is, read a week apart, came back the same day at the owner's
# word, each flat as written, 786.26 to the first box and the other two under their own date lines.
# Not back: 996.38, 992.50 and 974.06 and 538.38, 527.88 and 517.38, the channel top and bottom that
# 962.90 and 506.88 draw sloped.
# Later on 28 Dec the owner found them too many: "can you make to be auto generated like on all other
# stocks ? with major support and resistance levels from the video", sending the video's weekly chart,
# which marks 1255.00, 962.90, 720.69, 506.88 and 311.49. Those stay, with the 26 Dec block whole, whose
# 684.39 is its sell call's trigger; the 26 Dec block carries "auto", so MU also draws the computed
# levels. Every other level went, the 44 brought back that morning and 691.75 of 6 Dec, archived first
# in docs/mu_levels_retired_dec28.txt.
check("6 levels parsed: 1255.00, 720.69 and 311.49 of the 6 Dec weekly, and 962.90, 684.39 and 506.88 of 26 Dec",
      len(usr) == 6)
check("all 6 prices present, each box highest first, the first box's undated, the 26 Dec block's under its day",
      [v for v, _, _ in usr] == MU_WANT and [f for f in usr.froms] == [None] * 3 + ["2026-12-26"] * 3)
check("the video's weekly chart marks five of them, and the sixth, 684.39, is the trigger of its sell call",
      all(x in MU_WANT for x in (1255.00, 962.90, 720.69, 506.88, 311.49))
      and [x for x in MU_WANT if x not in (1255.00, 962.90, 720.69, 506.88, 311.49)] == [684.39]
      and any(tp == 684.39 and dn for tp, dn, _, _ in urules))
check("MU's block says auto, and no other ticker's does, so MU alone draws computed levels beside pasted ones",
      urules.auto and plan.count("\nauto\n") == 1 and "\nMU:\nfrom 2026-12-26\nprefer up\nauto\n" in plan2)
# The Pine side of "auto": the line is read only when it is nothing but the word, computed levels run
# on a ticker with nothing pasted or with the line, and beside pasted ones a computed level is left to
# a pasted level or trigger within a cluster's width (lvTol ATR) or the fold distance, whichever is
# wider. Without the second, a 5m chart's few-dollar ATR would let one stand a dollar off a pasted line.
_pine = src
check("the Pine reads auto only as a line of its own, and draws the computed levels with it on a ticker with\n"
      "        pasted lines, leaving any within max(lvTol ATR, the fold distance) of a pasted level or trigger",
      'else if str.lower(str.trim(lead)) == "auto"' in _pine and "autoOn := true" in _pine
      and "(not hasPasted or autoOn)" in _pine
      and "not (hasPasted and nearPasted(cPx.get(id), math.max(atrv * lvTol, foldD)))" in _pine
      and _pine.index("\nlvAt(int i, int t) =>") < _pine.index("\nnearPasted(float p, float d) =>"))
check("the tools read it the same way: an auto line sets it, a note or word that only starts with it does not",
      parse("X:\nauto\n1.50 -  a", "X")[3].auto and not parse("X:\nautomatic\n1.50 -  a", "X")[3].auto
      and not parse("X:\n1.50 -  auto", "X")[3].auto and not parse("Y:\nauto\n\nX:\n1.50 -  a", "X")[3].auto)
# The archive of the second retirement of 28 Dec: the first box's four lines and the four blocks as they
# stood, levels only, each line word for word the line of the archive it came back from that morning.
check("the 28 Dec archive exists and holds 44 levels, no call, no bias: 786.26, 727.08, 725 and 691.75 of the\n"
      "        first box, then 752.30 of 12 Dec, the video's 10, the plan's 28 and 718.35 of 19 Dec, each dated as it was",
      ARCH28M.exists() and len(a28msr) == 44 and not a28mrules and a28mbias == ""
      and [v for v, _, _ in a28msr] == [786.26, 727.08, 725, 691.75, 752.30] + MU_VIDEO + MU_14 + [718.35]
      and list(a28msr.froms) == [None] * 4 + ["2026-12-12"] + ["2026-12-13"] * 10 + ["2026-12-14"] * 28 + ["2026-12-19"])
_a28m_lines = [l for l in _a28m_body.split("\n") if re.match(r"\d", l)]
_src = (open(DOCS / 'mu_levels_retired_dec13.txt', encoding='utf-8').read() + open(DOCS / 'levels_retired_dec13.txt', encoding='utf-8').read()
        + open(DOCS / 'mu_weekly_retired_dec14.txt', encoding='utf-8').read() + _a11
        + open(DOCS / 'mu_plan_retired_dec16.txt', encoding='utf-8').read()
        + open(DOCS / 'market_leaders_retired_dec27.txt', encoding='utf-8').read()).split("\n")
check("every one of them is word for word a line of the archive it came from, 691.75 aside, in the first box\n"
      "        since 6 Dec, and none is left in either box",
      [l for l in _a28m_lines if l not in _src] == [l for l in _a28m_lines if l.startswith("691.75 -  ")]
      and len([l for l in _a28m_lines if l.startswith("691.75 -  ")]) == 1
      and not any(l in plan.split("\n") for l in _a28m_lines))
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in usr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in usr))
check("every level kept its label", all(tag for _, _, tag in usr))
check("487.89 (cursor readout, not in the commentary) was not entered",
      all(round(v) != 488 for v, _, _ in usr)
      and all(round(x) != 488 for tp, _, tg, _ in urules for x in (tp, tg) if not isinstance(x, str)))
check("725, entered as said from memory, was never rounded to the video's 726.97: both are in the 28 Dec archive\n"
      "        as written, and neither is in MU",
      not any(v in (725, 726.97) for v, _, _ in usr) and any(v == 726.97 for v, _, _ in vsr)
      and [v for v, _, _ in a28msr].count(725) == 1 and [v for v, _, _ in a28msr].count(726.97) == 1)
check("no ^MU one-line form leaked in", uups == [] and udns == [])

print("\nMU: if-then rules")
check("two MU calls, the 26 Dec block's, above 720.69 for 962.90 by the end of Jan and below 684.39 for\n"
      "        506.88 in 3–5 wk, and its bias",
      [(x, y, z) for x, y, z, _ in urules] == [(720.69, False, 962.90), (684.39, True, 506.88)]
      and urules.froms == ["2026-12-26"] * 2
      and trig_targets(urules, 720.69, False) == "962.9 (by 31 Jan)" and trig_targets(urules, 684.39, True) == "506.88 (3–5 wk)"
      and ubias.startswith("Tested the channel bottom 1.5 mo ago") and urules.prefer == 1
      and "\nMU:\nfrom 2026-12-26\n" in plan and "\nMU:\nfrom 2026-12-14" not in plan)
# "962.90 in reach by the end of January where profits, I think all profits should be taken": no close,
# so it is in the note and the bias; a close above it is "a real significant buy signal" with no target.
check("taking profits at 962.90 is in the note and the bias, not a call",
      not any(tp == 962.90 for tp, _, _, _ in urules) and "all profits should be taken" in ubias)
# The retired plan, as archived.
ARCH16 = DOCS / 'mu_plan_retired_dec16.txt'
check("the archive of MU's 14 Dec plan exists", ARCH16.exists())
_a16 = open(ARCH16, encoding='utf-8').read() if ARCH16.exists() else ""
_a16_body = _a16[_a16.index("\nMU:\n") + 1:] if ARCH16.exists() else ""
_, _, psr, prules, pbias = parse(_a16_body, "MU")
check("it holds the plan's 28 levels, unrated with their notes, highest first, all dated 14 Dec",
      [(v, st) for v, st, _ in psr] == [(v, 0) for v in MU_14] and all(t for _, _, t in psr)
      and psr.froms == ["2026-12-14"] * 28)
for tp, dn, tg, note in prules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
check("12 rules archived, the 14 Dec plan's, every note whole", len(prules) == 12 and all(n for _, _, _, n in prules))
MU14_CALLS = [(772, False, "776-778"), (772, False, 784), (772, False, "787-789"), (772, False, "791-795"),
              (772, False, "798-800"), (772, False, "810-811"), (772, False, "822-827"), (772, False, 832),
              (750, True, "743-738"), (750, True, "734-735"), (734, True, "721-719"), (734, True, 711)]
check("the 14 Dec plan's > 772 to eight targets, < 750 to two, < 734 to two",
      [(x, y, z) for x, y, z, _ in prules] == MU14_CALLS)
check("every call answers to 14 Dec and names no time",
      prules.froms == ["2026-12-14"] * 12 and [w[3] for w in prules.wins] == [""] * 12)
check("its bias, the plan's",
      pbias.startswith("Calls ~772, the ideal entry, or 770, aggressive & higher risk"))
print("    bias: " + pbias)
pdrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(prules) if first_trig(prules, i)]
check("its rules drew as 3 triggers: 772 above, 750 and 734 below",
      pdrawn == [(772, False), (750, True), (734, True)])
check("772 lists its eight targets, 750 its two and 734 its two, zones in words as written",
      trig_targets(prules, 772, False) == "776-778 / 784 / 787-789 / 791-795 / 798-800 / 810-811 / 822-827 / 832"
      and trig_targets(prules, 750, True) == "743-738 / 734-735" and trig_targets(prules, 734, True) == "721-719 / 711")
check("every zone of the 14 Dec plan went in by both ends",
      all(a in MU_14 and b in MU_14 for a, b in ((827, 822), (811, 810), (800, 798), (795, 791), (789, 787),
          (778, 776), (758, 745), (751, 750), (750, 749), (743, 738), (735, 734), (721, 719))))
_a16_lines = [l for l in _a16_body.split("\n") if l and l not in ("MU:", "from 2026-12-14")]
check("41 lines archived, none in either box, and none of its prices left in MU: its 28 levels, back on\n"
      "        28 Dec, went again the same day, and are in the 28 Dec archive word for word under its date line",
      len(_a16_lines) == 41 and not any(l in plan.split("\n") for l in _a16_lines)
      and not any(v in MU_14 for v, _, _ in usr) and "\nMU:\nfrom 2026-12-14\n" not in plan
      and ("MU:\nfrom 2026-12-14\n" + "\n".join(l for l in _a16_lines if re.match(r"\d", l)) + "\n") in _a28m_body)
# Where its calls stood: 14 Dec 738.27-806.34, close 739.65; 15 Dec 742.00-776.59, close 743.26.
_mu15 = {k: list(v) for k, v in _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures"
                                                 / "leaders_daily_dec11.json"))["MU"].items()}
for _d, _o, _h, _l, _c in (("2026-12-14", 765.26, 806.34, 738.27, 739.65), ("2026-12-15", 757.40, 776.59, 742.00, 743.26)):
    for _k, _x in zip("tohlc", (_d, _o, _h, _l, _c)):
        _mu15[_k].append(_x)
_pc = _swp.run_calls(prules, _mu15, (), "2026-11-30", 0.75)
check("on the closes no call above 772 fired, though 14 Dec traded through it to 806.34; the two below 750\n"
      "        fired on 14 Dec, the calls' own day, at 739.65; the two below 734 did not",
      all(r['fire'] is None for r in _pc if r['tp'] == 772) and all(r['fire'] == "2026-12-14" for r in _pc if r['tp'] == 750)
      and all(r['fire'] is None for r in _pc if r['tp'] == 734)
      and "806.34" in _a16 and "738.27" in _a16 and "739.65" in _a16)
# The retired video block, as archived.
check("the archive of MU's 13 Dec video block exists", ARCH11.exists())
check("it holds the video's 10 levels, unrated, in order, its 7 calls, no bias, all dated 13 Dec",
      [(v, st) for v, st, _ in vsr] == [(v, 0) for v in MU_VIDEO] and all(t for _, _, t in vsr)
      and [(x, y, z) for x, y, z, _ in vrules] == [
          (776.73, False, 782.69), (776.73, False, 799.70), (776.73, False, 807.84), (776.73, False, 827.54),
          (827.54, False, 845.83), (726.97, True, 705), (726.97, True, 665)]
      and vbias == "" and set(vsr.froms) == {"2026-12-13"} and vrules.froms == ["2026-12-13"] * 7)
check("in the archive 776.73 still lists its four targets", trig_targets(vrules, 776.73, False) == "782.69 / 799.7 / 807.84 / 827.54")
_a11_lines = [l for l in _a11_body.split("\n") if l and l not in ("MU:", "from 2026-12-13")]
check("17 lines archived, none in either box, and none of the video's prices left in MU: its 10 levels, back\n"
      "        on 28 Dec, went again the same day, and are in the 28 Dec archive word for word under its date line",
      len(_a11_lines) == 17 and not any(l in plan for l in _a11_lines)
      and not any(v in MU_VIDEO for v, _, _ in usr) and not any(x in MU_VIDEO for tp, _, tg, _ in urules for x in (tp, tg))
      and "\nMU:\nfrom 2026-12-13\n" not in plan
      and ("MU:\nfrom 2026-12-13\n" + "\n".join(l for l in _a11_lines if re.match(r"\d", l)) + "\n\n") in _a28m_body)
# The retired Market Leaders block of 12 Dec, as archived: retired the same day at the owner's
# request, after the video block, the plan's bias being already the one read.
ARCH12 = DOCS / 'mu_weekly_retired_dec14.txt'
check("the archive of MU's 12 Dec Market Leaders block exists", ARCH12.exists())
_a12 = open(ARCH12, encoding='utf-8').read() if ARCH12.exists() else ""
_a12_body = _a12[_a12.index("\nMU:\n") + 1:] if ARCH12.exists() else ""
_, _, wsr, wrules, wbias = parse(_a12_body, "MU")
check("it holds 992.50, 752.30 and 527.88, unrated with their notes, 992.50 still read twice, was 996.38 on 6 Dec,\n"
      "        its call > 752.30 => 992.50 by 31 Jan and its bias, all dated 12 Dec",
      [(v, st) for v, st, _ in wsr] == [(v, 0) for v in MU_12] and all(t for _, _, t in wsr)
      and wsr.was == [(996.38, "2026-12-06"), None, None] and set(wsr.froms) == {"2026-12-12"}
      and [(x, y, z) for x, y, z, _ in wrules] == [(752.30, False, 992.50)] and wrules.froms == ["2026-12-12"]
      and [w[3] for w in wrules.wins] == ["by 31 Jan"] and wrules.tags == ["2027-01-31"]
      and wbias.startswith("Tested channel support, 527.88 the base"))
_a12_lines = [l for l in _a12_body.split("\n") if l and l not in ("MU:", "from 2026-12-12")]
check("6 lines archived, none in either box, and none of its prices left in MU: 752.30, back on 28 Dec, went\n"
      "        again the same day, and is in the 28 Dec archive word for word under its date line",
      len(_a12_lines) == 6 and not any(l in plan.split("\n") for l in _a12_lines)
      and not any(v in MU_12 for v, _, _ in usr) and not any(x in MU_12 for tp, _, tg, _ in urules for x in (tp, tg))
      and "\nMU:\nfrom 2026-12-12\n" not in plan and "992.50" not in plan and "752.30" not in plan
      and ("MU:\nfrom 2026-12-12\n" + [l for l in _a12_lines if l.startswith("752.30 -  ")][0] + "\n\n") in _a28m_body)
check("752.30 sat 1.30 over the plan's 751, and 538.38 of 6 Dec 10.50 over 527.88, itself read again on\n"
      "        19 Dec as 517.38 and on 26 Dec as 506.88",
      round(752.30 - 751, 2) == 1.30 and 751 in MU_14 and round(538.38 - 527.88, 2) == 10.50
      and 538.38 not in MU_WANT and 517.38 not in MU_WANT and 506.88 in MU_WANT
      and any(v == 517.38 for v, _, _ in A27["MU"][2]))
_mu12 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "leaders_daily_dec11.json"))["MU"]
check("its call had not fired since its day: the 11 Dec close 756.75 and the 3 Dec close 761.10 were above\n"
      "        752.30 before the call was made, and the high since 30 Nov is 776.73, far short of 992.50",
      _swp.run_calls(wrules, _mu12, (), "2026-11-30", 0.75)[0]['fire'] is None
      and max(h for t, h in zip(_mu12["t"], _mu12["h"]) if t >= "2026-11-30") == 776.73)
# The video's lines against Yahoo's daily candles. Five are candle prices, three of them to the cent.
_mub = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "leaders_daily_dec11.json"))["MU"]
_mc = lambda day, k: _mub[k][_mub['t'].index(day)]
check("776.73 is the 10 Dec high and 705 its low, to the cent; 3 Dec, the other rejection, topped at 774.80",
      _mc("2026-12-10", "h") == 776.73 and _mc("2026-12-10", "l") == 705.00 and _mc("2026-12-03", "h") == 774.80)
check("799.70 is the 12 Nov high and 782.69 the 13 Nov open, to the cent: the near-doji, wick 796.18",
      _mc("2026-11-12", "h") == 799.70 and _mc("2026-11-13", "o") == 782.69
      and (_mc("2026-11-13", "h"), _mc("2026-11-13", "c")) == (796.18, 778.31))
check("827.54 is 4 cents under the 11 Nov high 827.58, and 845.83 58 cents over the 3 Nov low 845.25",
      _mc("2026-11-11", "h") == 827.58 and _mc("2026-11-03", "l") == 845.25)
# The 14 Dec plan's zones against the same candles, to Fri 11 Dec, 719.56–764.42, close 756.75.
check("MU 14 Dec: 776–778 holds the 10 Dec high 776.73, 751–750 sits on the 13 Nov low 750.25, and 721–719\n"
      "        holds Fri's low 719.56 and the 23 Nov high 720.69",
      _mc("2026-12-10", "h") == 776.73 and _mc("2026-11-13", "l") == 750.25
      and _mc("2026-12-11", "l") == 719.56 and _mc("2026-11-23", "h") == 720.69
      and 776 < 776.73 < 778 and 750 < 750.25 < 751 and 719 < 719.56 < 720.69 < 721)
check("MU 14 Dec: 743 and 738 are the 4 Dec and 1 Dec highs, 743.43 and 738.30, to the dollar, and Fri closed\n"
      "        756.75, between 750 and 772, inside 758–745",
      (_mc("2026-12-04", "h"), _mc("2026-12-01", "h")) == (743.43, 738.30) and _mc("2026-12-11", "c") == 756.75
      and 745 < 750 < 756.75 < 758 < 772)
# His fib on the chart retraces the Oct-Nov fall, measured up from the low: 0 at 547.93 and 1 at
# 1016.63, which put 0.236, 0.382, 0.5, 0.618 and 0.786 at the prices it prints. On Yahoo the low is
# 548.13, the 25 Nov low, and the 1 is the 9 Oct low 1017.00, the top of the 12 Oct gap down. His
# spoken 727.17 is the same 0.382 from 548.13, so the printed 726.97 goes in and the spoken in its note.
_fl = lambda lo, hi, r: round(lo + r * (hi - lo), 2)
check("his fib, 547.93 to 1016.63, prints 658.54, 726.97, 782.28, 837.59 and 916.33, as on his chart",
      [_fl(547.93, 1016.63, r) for r in (0.236, 0.382, 0.5, 0.618, 0.786)] == [658.54, 726.97, 782.28, 837.59, 916.33])
check("from Yahoo's low 548.13 the same 0.382 is 727.17, the price he spoke, and the low is 25 Nov's",
      _fl(548.13, 548.13 + (1016.63 - 547.93), 0.382) == 727.17 and _mc("2026-11-25", "l") == 548.13
      and _mc("2026-10-09", "l") == 1017.00)
check("726.97 was entered as printed, its note giving the spoken 727.17",
      any(v == 726.97 and "spoken 727.17" in t for v, _, t in vsr))
check("782.69, called a fib, is 0.41 off his printed 0.5 at 782.28, so it went in at the line he drew",
      any(v == 782.69 and "spoken 782.70" in t for v, _, t in vsr))
ARCH6 = DOCS / 'mu_levels_retired_dec13.txt'
check("the archive of MU's two 6 Dec levels exists", ARCH6.exists())
if ARCH6.exists():
    _arch6 = open(ARCH6, encoding='utf-8').read()
    _, _, a6sr, a6rules, a6bias = parse(_arch6[_arch6.index("\nMU:\n") + 1:], "MU")
    check("it holds 786.26 and 727.08, unrated, in the order they stood, with their notes",
          [(v, st) for v, st, _ in a6sr] == [(786.26, 0), (727.08, 0)] and all(t for _, _, t in a6sr)
          and not a6rules and a6bias == "")
    _arch6_lines = [l for l in _arch6[_arch6.index("\nMU:\n") + 1:].split("\n") if l and l != "MU:"]
    check("2 lines archived, none in the paste boxes: both, back on 28 Dec, went again the same day, and are in\n"
          "        the 28 Dec archive as they stood, 786.26 before 727.08",
          len(_arch6_lines) == 2 and not any(l in plan for l in _arch6_lines)
          and ("MU:\n" + "\n".join(_arch6_lines) + "\n725 -  ") in _a28m_body)
# 786.26 was the steep falling channel top as read on 6 Dec: 752.30 on 12 Dec, 718.35 on 19 Dec and
# 684.39 on 26 Dec are the same line a week apart, 33.96 lower each time, the line the MU weekly chart
# of 27 Dec draws. At the owner's word all three are back, flat as each was written, the dates of
# their blocks with them. 684.39 is a call's trigger and draws flat as the call says, so it carries
# no was line.
check("786.26, 752.30 and 718.35, one falling line a week apart with 684.39, 33.96 lower each time, are in\n"
      "        the 28 Dec archive and not in MU; 727.08 sat 0.11 from the video's 726.97, 786.26 3.57 from 782.69",
      not any(v in (786.26, 752.30, 718.35, 727.08) for v, _, _ in usr)
      and all([v for v, _, _ in a28msr].count(x) == 1 for x in (786.26, 752.30, 718.35, 727.08))
      and usr.was[[v for v, _, _ in usr].index(684.39)] is None
      and [round(a - b, 2) for a, b in ((786.26, 752.30), (752.30, 718.35), (718.35, 684.39))] == [33.96, 33.95, 33.96]
      and usr.was[[v for v, _, _ in usr].index(684.39)] is None
      and round(786.26 - 782.69, 2) == 3.57 and round(727.08 - 726.97, 2) == 0.11
      and all(any(v == p for v, _, _ in a28msr) for p in (782.69, 726.97, 727.08)))
# Four more went the same day, at the owner's request after a check of the stocks that had bounced:
# META 640.70 and MU 725 from the first box, AMZN 239.5 and TSLA 352 from the 10 Dec video in the
# second. Each sat within 3.70 of a newer line for the same thing.
ARCH9 = DOCS / 'levels_retired_dec13.txt'
check("the archive of the four levels retired after the bounce check exists", ARCH9.exists())
if ARCH9.exists():
    _arch9 = open(ARCH9, encoding='utf-8').read()
    _a9_body = _arch9[_arch9.index("\nMETA:\n") + 1:]
    _a9 = {tk: parse(_a9_body, tk) for tk in ("META", "MU", "AMZN", "TSLA")}
    check("it holds META 640.70, MU 725, AMZN 239.5 and TSLA 352, each unrated with its note, no call, no bias",
          all([(v, st) for v, st, _ in _a9[tk][2]] == [(px, 0)] and all(t for _, _, t in _a9[tk][2])
              and not _a9[tk][3] and _a9[tk][4] == ""
              for tk, px in (("META", 640.70), ("MU", 725), ("AMZN", 239.5), ("TSLA", 352))))
    _a9_lines = [l for l in _a9_body.split("\n") if l and not l.endswith(":")]
    check("4 lines archived, none in the paste boxes: MU's 725, back on 28 Dec, went again the same day",
          len(_a9_lines) == 4 and not any(l in plan for l in _a9_lines)
          and [l for l in _a9_lines if l.startswith("725 -  ")][0] in _a28m_body.split("\n"))
_a9_now = {tk: [v for v, _, _ in parse(BOXES, tk)[2]] for tk in ("META", "MU", "AMZN", "TSLA")}
# The blocks retired on 19 Dec, read here and further down: the 12 Dec Market Leaders blocks of MSFT,
# META, SPCX, GOOGL, AMZN, TSM, PLTR, INTC and AMD, AVGO's 14 Dec update, the 10 Dec video's META and
# AMZN blocks, and five 6 Dec levels of the first box.
ARCH19 = DOCS / 'market_leaders_retired_dec19.txt'
_a19 = open(ARCH19, encoding='utf-8').read() if ARCH19.exists() else ""
_a19_body = _a19[_a19.index("\nMETA:\n") + 1:] if ARCH19.exists() else ""
A19 = {tk: parse(_a19_body, tk) for tk in ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR",
                                           "INTC", "AVGO", "AMD")}
# MU's 726.97 went with the video block on 14 Dec, TSLA's 352.94 with the 15 Dec block on 16 Dec, and
# META's 640 and AMZN's 239.45 with their blocks on 19 Dec, so each is checked in its archive.
check("none is left, and each sat within 3.70 of the newer line beside it: 640, 726.97, 239.45, 352.94",
      640.70 not in _a9_now["META"] and 725 not in _a9_now["MU"]
      and 239.5 not in _a9_now["AMZN"] and 352 not in _a9_now["TSLA"]
      and 640 not in _a9_now["META"] and any(v == 640 for v, _, _ in A19["META"][2])
      and any(v == 726.97 for v, _, _ in vsr)
      and 239.45 not in _a9_now["AMZN"] and any(v == 239.45 for v, _, _ in A19["AMZN"][2])
      and any(v == 352.94 for v, _, _ in a15sr) and 352.94 not in _a9_now["TSLA"]
      and [round(a - b, 2) for a, b in ((640.70, 640), (726.97, 725), (239.5, 239.45), (352.94, 352))]
          == [0.70, 1.97, 0.05, 0.94])
check("AMZN's call below 246.8 for 239.5 went with the 10 Dec block on 19 Dec, and is in its archive",
      (246.8, True, 239.5) not in [(tp, dn, tg) for tp, dn, tg, _ in parse(BOXES, "AMZN")[3]]
      and (246.8, True, 239.5) in [(tp, dn, tg) for tp, dn, tg, _ in A19["AMZN"][3]])

# --- SPCX (SpaceX), from its weekly chart and the commentary read over it, added 6 Dec ---
# The commentary moves on to a second chart that was not shared; its numbers are entered as spoken.
# It gives the descending channel top twice, as 139.83 and then 149.83: both were entered as said.
# 139.83 was retired on 12 Dec as last week's reading of 137.34; 149.83 stays, its note unchanged.
# The H/L/delta box at the top left of the chart is the tool's readout for the last bar: not levels.
# Checked against public/bars/: 141.87 is the week of 23 Nov high, 185.00 the week of 15 Jun close.
print("\nSPCX: level block")
xups, xdns, xsr, xrules, xbias = parse(BOXES, "SPCX")
for v, st, tag in xsr:
    print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
# On 19 Dec the 12 Dec block went at the owner's instruction, and 180.97 of 6 Dec with it, read again as
# 181.98 (docs/market_leaders_retired_dec19.txt). The 19 Dec block's 149.06 and 134.86 are the 12 Dec
# 151.54 and 137.34 a week on, both down 2.48, two parallel descending lines.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 182.49, 146.57 and 132.37 are 181.98, 149.06 and 134.86 a week on. 105.15 is not read
# again: the low 100s are said in words, with the first box's 104.83.
SPCX_WANT = [225.64, 185.00, 165.15, 149.83, 141.87, 104.83, 98.11] + [182.49, 146.57, 132.37]
check("10 levels parsed, 7 from 6 Dec and 3 from 26 Dec", len(xsr) == 10)
check("all 10 prices present, each block highest first", [v for v, _, _ in xsr] == SPCX_WANT)
check("every price has 2 decimals preserved",
      all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in xsr))
check("not one level was given a star rating", all(st == 0 for _, st, _ in xsr))
check("every level kept its label", all(tag for _, _, tag in xsr))
check("149.83 is in, still noted as the second telling of the channel top",
      [v for v, _, tag in xsr if v == 149.83 and "139.83" in tag] == [149.83])
check("the chart's data readout (137.68, 130.69, 132.01, 6.73) was not entered",
      all(x not in (137.68, 130.69, 132.01, 6.73) for v, _, _ in xsr for x in (v,))
      and all(x not in (137.68, 130.69, 132.01, 6.73) for tp, _, tg, _ in xrules for x in (tp, tg)))
check("no ^SPCX one-line form leaked in", xups == [] and xdns == [])

print("\nSPCX: if-then rules")
for tp, dn, tg, note in xrules:
    print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
check("3 rules parsed, all from 26 Dec", len(xrules) == 3 and xrules.froms == ["2026-12-26"] * 3)
check("2 down and 1 up", sum(1 for _, d, _, _ in xrules if d) == 2)
check("every rule's note survives", all(n for _, _, _, n in xrules))
for a, b, c in ((146.57, False, 182.49), (146.57, True, 132.37), (132.37, True, "low-100s")):
    check("%s %s leads to %s" % ("<" if b else ">", a, c),
          (a, b, c) in [(x, y, z) for x, y, z, _ in xrules])
check("bias captured, the 26 Dec one, and SPCX prefers up", xbias.startswith("Buy signal 3 wk ago") and xrules.prefer == 1)
print("    bias: " + xbias)
xdrawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(xrules) if first_trig(xrules, i)]
check("3 SPCX rules draw as 3 triggers", len(xdrawn) == 3)
check("146.57 up names 182.49 by the end of Jan, down 132.37 in 3–5 d, and 132.37 down the low 100s in 3–5 wk",
      trig_targets(xrules, 146.57, False) == "182.49 (by 31 Jan)"
      and trig_targets(xrules, 146.57, True) == "132.37 (3–5 d)"
      and trig_targets(xrules, 132.37, True) == "low-100s (3–5 wk)")

def ticker_section(tk, want, rules_want, drawn_n, bias_start, absent=(), collapse=None):
    print("\n%s: level block" % tk)
    ups, dns, sr, rules, bias = parse(BOXES, tk)
    for v, st, tag in sr:
        print("    %8.2f  %-4s %s" % (v, "*" * st if st else "-", tag))
    check("%d levels parsed" % len(want), len(sr) == len(want))
    check("every price present, in the order entered", [v for v, _, _ in sr] == want)
    check("every price has 2 decimals preserved",
          all(abs(v * 100 - round(v * 100)) < 1e-9 for v, _, _ in sr))
    check("not one level was given a star rating", all(st == 0 for _, st, _ in sr))
    check("every level kept its label", all(tag for _, _, tag in sr))
    check("no ^%s one-line form leaked in" % tk, ups == [] and dns == [])
    if absent:
        check("not entered: %s" % ", ".join(str(a) for a in absent),
              all(x not in absent for v, _, _ in sr for x in (v,))
              and all(x not in absent for tp, _, tg, _ in rules for x in (tp, tg)))
    print("\n%s: if-then rules" % tk)
    for tp, dn, tg, note in rules:
        print("    %s %-7s =>  %-7s  %s" % ("<" if dn else ">", tp, tg, note[:56]))
    check("%d rules parsed" % len(rules_want), len(rules) == len(rules_want))
    check("every rule's note survives", all(n for _, _, _, n in rules))
    for a, b, c in rules_want:
        check("%s %s leads to %s" % ("<" if b else ">", a, c),
              (a, b, c) in [(x, y, z) for x, y, z, _ in rules])
    check("bias captured", bias.startswith(bias_start))
    print("    bias: " + bias)
    drawn = [(tp, dn) for i, (tp, dn, _, _) in enumerate(rules) if first_trig(rules, i)]
    check("%d rules draw as %d triggers" % (len(rules), drawn_n), len(drawn) == drawn_n)
    if collapse:
        px, dn, txt = collapse
        check("%s draws once and names %s" % (px, txt), trig_targets(rules, px, dn) == txt)
    return rules

# --- GOOGL, added 6 Dec from two weekly charts and the commentary read over them ---
# The charts print 363.23 and 181.70, the commentary's lower 180s. The yellow box on the first chart
# (286.36, 287.61) is the tool's channel readout and the top-left box (294.42, 283.34, 285.39, 6.32)
# its data for the last bar: neither is a level. 295.14 carries a call each way, and the call above
# 335.55 names a zone in words.
# On 12 Dec its calls and bias were retired (docs/market_leaders_calls_retired_dec12.txt) and the
# 12 Dec weekly's four levels, three calls and bias went into the second box. 332.57, 292.63 and
# 252.95 are that week's readings of the lines the first box had at 335.55, 295.14 and 252.48, and
# those three older readings were retired the same day. 207.05 is the Feb 2025
# high in Yahoo's candles. The transcript's 360s for the week's price is the 260s (close 268.85).
# On 19 Dec the 12 Dec block went at the owner's instruction, and 181.70 of 6 Dec with it, read again as
# 182.65 (docs/market_leaders_retired_dec19.txt). The 19 Dec block's 329.59 and 290.12 are 332.57 and
# 292.63 a week on, both 2.98 and 2.51 down as the week before, and 253.43 is 252.95 a week on. The
# transcript says Apple twice for Alphabet; its prices are Alphabet's. 255.96 is spoken, 253.43 plus 1%.
# The 1% stop below is said as "253.43 minus 2.53", and that is how the note gives it: 250.90 is not
# a price he said, so it is not entered.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 326.61 and 253.90 are 329.59 and 253.43 a week on; 296.46 is the 6-8 week channel top the
# 19 Dec block drew flat at 297.77, now given anew and drawn flat. 290.12, 255.96, 207.05 and 182.65 are not
# named again, and the calls below 253.43 went with them: he now buys 253.90 rather than selling under it.
grules = ticker_section("GOOGL", [371.43, 326.61, 296.46, 253.90, 183.12],
    [(296.46, False, 326.61), (326.61, False, "450s")],
    2, "Mini reversal 2 wk ago",
    absent=(286.36, 287.61, 294.42, 283.34, 285.39, 6.32, 248, 3355, 250.90, 670,
            329.59, 297.77, 290.12, 255.96, 253.43, 207.05, 182.65))
check("GOOGL: none of the retired 6 Dec, 12 Dec or 19 Dec calls is left",
      all(tp not in (295.14, 252.48, 335.55, 292.63, 252.95, 297.77, 329.59, 253.43) for tp, _, _, _ in grules)
      and [tg for _, _, tg, _ in grules if isinstance(tg, str)] == ["450s"])
check("GOOGL: 296.46 names 326.61 in 3–5 wk, 326.61 the 450s in 6 mo, and GOOGL prefers up",
      trig_targets(grules, 296.46, False) == "326.61 (3–5 wk)"
      and trig_targets(grules, 326.61, False) == "450s (≤6 mo)" and grules.prefer == 1)

# --- AMZN, added 6 Dec from two weekly charts and the commentary read over them ---
# 274.48 is the all-time high weekly close the commentary names without a number; public/bars/
# agrees. 307.04 is printed on the second chart and not discussed. The transcript's 1184 and 30841
# are 211.84 and 308.41, both printed on the charts.
# The second box adds the 10 Dec video's four and its call under the 200 DMA. Its "39.5" is read
# as 239.5, the only reading near the price; 248 is his about-the-200-DMA, which Yahoo puts at 248.41.
# On 12 Dec its calls and bias were retired and the 12 Dec weekly's seven levels, five calls and
# bias went into the second box, after the video's. The transcript's "271 ten" is 271.10. Five of
# the 6 Dec levels, 308.41, 281.94, 238.79, 211.84 and 198.29, were retired the same day as last
# week's readings of 309.10, 283.59, 239.45, 212.41 and 199.43. The video's 239.5 went on 13 Dec at the
# owner's request, 0.05 over 239.45 (docs/levels_retired_dec13.txt); its call below 246.8 for 239.5
# stays, so the target still draws.
# On 19 Dec the 10 Dec video's block and the 12 Dec block went at the owner's instruction
# (docs/market_leaders_retired_dec19.txt). The 19 Dec block's 309.78, 292.12, 285.24 and 240.12 are
# 309.10, 291.88, 283.59 and 239.45 a week on, each moved as much as the week before. 262.48 is the
# high of the week of 23 Nov. "200 to 212" is said as that, so it is a target in words.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 310.47, 292.37, 286.89 and 240.78 are 309.78, 292.12, 285.24 and 240.12 a week on.
# The call below 240.12 for 200-212 is not given again.
arules = ticker_section("AMZN", [307.04, 274.48] + [310.47, 292.37, 286.89, 262.48, 240.78, 213.55, 200.58],
    [(262.48, False, "286.89-292.37"), (292.37, False, 310.47)],
    2, "Tested channel support twice",
    absent=(259.43, 252.33, 254.52, 4.26, 1184, 30841, 39.5, 248.41, 256.41, 246.8, 271.10,
            309.78, 292.12, 285.24, 240.12, "200-212"),
    collapse=(262.48, False, "286.89-292.37 (by 31 Jan)"))
check("AMZN: none of the retired 6 Dec, 10 Dec, 12 Dec or 19 Dec calls is left, and AMZN prefers up",
      all(tp not in (238.79, 281.94, 246.8, 271.10, 291.88, 239.45, 240.12) for tp, _, _, _ in arules)
      and arules.prefer == 1)

# --- TSM, added 6 Dec from two weekly charts and the commentary read over them ---
# The transcript reads 384.22 and 385.46 as "3D422" and "3D546"; the charts print both. 191.44 is
# printed and not discussed. The yellow box (384.24) is the tool's channel readout and the top-left box
# (363.93, 356.34, 358.41, -17.64) its data for the last bar. No TSM candle file is here to check against.
# On 12 Dec its calls and bias were retired and the 12 Dec weekly's four levels, three calls and
# bias went into the second box. 385.46 is already in the first box and is not entered twice. The
# transcript's 8482, 8546 and 29148 are 384.82, 385.46 and 291.48. Four of the 6 Dec levels, 456.96,
# 384.22, 290.82 and 191.44, were retired the same day as last week's readings of 453.57, 384.82,
# 291.48 and 192.10.
# On 19 Dec the 12 Dec block went at the owner's instruction (docs/market_leaders_retired_dec19.txt).
# 450.18, 385.43 and 292.13 are 453.57, 384.82 and 291.48 a week on. 317.30 is last week's low, a hair
# under the 318.48 low settlement, which stays in the first box with 385.46, the high of the low.
# "Pick your spot in the 385 handle": 385.43, 385.46 and 385.72 all go in as said. Selling the mid 380s
# back into the 290s names no close, so it is in the note and the bias.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 446.79, 386.03 and 292.79 are 450.18, 385.43 and 292.13 a week on: 386.03 is the line whose
# break was the sell signal. The 385.43 of 26 Dec is a new falling channel top, drawn flat, which is the
# trigger above. The transcript's "33885543" and "285.43" are 385.43. 385.72 and 317.30 are not named again.
# TSM is the one leader he leans down on, so it prefers down.
trules = ticker_section("TSM", [385.46, 318.48] + [446.79, 386.03, 385.43, 292.79],
    [(318.48, False, 385.43), (318.48, True, 292.79), (385.43, False, 446.79)],
    3, "Sell signal a month ago",
    absent=(384.24, 363.93, 356.34, 358.41, 17.64, 8482, 8546, 29148, 37318.48,
            450.18, 385.72, 317.30, 292.13, 33885543, 285.43))
check("TSM: none of the retired 6 Dec, 12 Dec or 19 Dec calls is left",
      all(tp not in (384.22, 384.82, 291.48, 385.46, 385.72) for tp, _, _, _ in trules))
check("TSM: 318.48 names the mid 380s in 2–5 wk above and 292.79 next week below, 385.43 above 446.79 in 1–2 mo",
      trig_targets(trules, 318.48, False) == "385.43 (2–5 wk)" and trig_targets(trules, 318.48, True) == "292.79 (≤1 wk)"
      and trig_targets(trules, 385.43, False) == "446.79 (1–2 mo)")
check("TSM: prefers down, so its two calls up draw gray and the one down in colour",
      trules.prefer == -1 and [_swp.off_side(trules, dn) for _, dn, _, _ in trules] == [True, False, True])

# --- PLTR, added 6 Dec from two weekly charts and the commentary read over them ---
# The mid to upper 120s is the printed 126.23-128.87; 63.40-66.12 is printed and not discussed. 127.94 is
# said once ("closing back below 127.94") and is on neither chart: entered as said, flagged. The candles
# agree with every horizontal: 209.58 the high of the week of 5 Oct (the highest weekly CLOSE is 209.05),
# 207.52 the high of 3 Nov 2025, 184.45 the low of 12 Oct, 167.13 the high of 16 Nov.
# On 12 Dec its calls and bias were retired (docs/market_leaders_calls_retired_dec12.txt), with the
# comment on the 127.94 slip that went with them, and the 12 Dec weekly's three levels, seven calls and
# bias went into the second box. 146.89 and 109.13 are the same channel lines as 147.94 and 109.02 a
# week on, and those two older readings were retired the same day. 143.49 is the close of the week
# of 16 Nov.
# On 19 Dec the 12 Dec block went at the owner's instruction (docs/market_leaders_retired_dec19.txt) and
# the 19 Dec block put in one level, 258.78, one call and a bias. 209.58 and 167.13 are in the first box.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). 259.65
# is 258.78 a week on, so that is its was line. 231.74 is new, and 202.00 is last week's low to the cent.
prules = ticker_section("PLTR", [209.58, 207.52, 184.45, 167.13, 128.87, 126.23, 66.12, 63.40]
    + [259.65, 231.74, 202, 144.80, 143.49],
    [(209.58, False, 231.74), (209.58, False, 259.65), (202, True, 167.13)],
    2, "Reached 207.52–209.58",
    absent=(184.39, 176.82, 177.92, 3.85, 209.05, 127.94, 258.78),
    collapse=(209.58, False, "231.74 (2–3 wk) / 259.65 (2–3 mo)"))
check("PLTR: 202 below names 167.13 in 3–5 wk, and PLTR prefers up, the guess he calls it",
      trig_targets(prules, 202, True) == "167.13 (3–5 wk)" and prules.prefer == 1
      and "more a guess than a call" in parse(BOXES, "PLTR")[4])
check("PLTR: none of the retired 6 Dec or 12 Dec calls is left",
      all(tp not in (147.94, 146.89, 184.45, 167.13, 143.49) for tp, _, _, _ in prules))
check("PLTR: the 12 Dec calls below 143.49 are in their archive, the upper 120s within a week and 109.13 in 1–2 mo",
      [(tp, dn, tg) for tp, dn, tg, _ in A19["PLTR"][3] if tp == 143.49]
      == [(143.49, True, "upper-120s"), (143.49, True, 109.13)])
import json as _json
_pb = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'PLTR_weekly.json'))
def _bar(day, k):
    return _pb[k][_pb['t'].index(day)]
check("PLTR: each horizontal is the week's high or low the charts say it is",
      (_bar("2026-10-05", "h"), _bar("2025-11-03", "h"), _bar("2026-10-12", "l"), _bar("2026-11-16", "h"),
       _bar("2026-06-22", "h"), _bar("2026-02-09", "l"), _bar("2025-04-07", "l"), _bar("2025-01-13", "l"))
      == (209.58, 207.52, 184.45, 167.13, 128.87, 126.23, 66.12, 63.40))
check("PLTR: closed below 147.94, now retired, three weeks ago and back above it the week after",
      _bar("2026-11-16", "c") < 147.94 < _bar("2026-11-23", "c"))
check("PLTR: 143.49, the low settlement price, is the close of the week of 16 Nov", _bar("2026-11-16", "c") == 143.49)
_ld24 = _json.load(open(pathlib.Path(__file__).resolve().parent / 'fixtures' / 'leaders_daily_dec24.json'))
def _wk24(tk, k):
    """The week of 21 Dec, Mon to Thu, from the daily candles: its high, low or close."""
    d = _ld24[tk]; i = d['t'].index("2026-12-21")
    return max(d['h'][i:]) if k == "h" else min(d['l'][i:]) if k == "l" else d['c'][-1]
check("PLTR: 202.00 is the low of the week of 21 Dec to the cent, and the week traded above 209.58\n"
      "        and closed below it", _wk24("PLTR", "l") == 202.00 and _wk24("PLTR", "h") > 209.58 > _wk24("PLTR", "c"))

# --- INTC, added 6 Dec from a monthly and a weekly chart and the commentary read over them ---
# The weekly chart prints "84.75 = 3/8", which settles the transcript's 847838: 84.75, not 84.78.
# 139.57 (the A-B+A wave count) and 71.69 are printed and not discussed by number. 58.18 is spoken
# ("5818") and on neither chart. The top-left box (60.19, 57.68, 58.51, -4.55) is the tool's last bar.
# On 12 Dec its calls and bias were retired and the 12 Dec weekly's four levels, five calls and bias
# went into the second box. Its 4176, 5128, 6012 and "8 84475" are 41.76, 51.28, 60.12 and 84.75.
# Three of the 6 Dec levels, 104.37, 60.90 and 58.18, were retired the same day as last week's
# readings of 102.21, 60.12 and 56.94. The candle checks on 60.90 and 58.18 below stay, since the
# first box's comment still tells that story.
# On 19 Dec the 12 Dec block went at the owner's instruction (docs/market_leaders_retired_dec19.txt).
# 55.70 is 56.94 a week on, down 1.24 as the week before. The descending channel top is said as "1.05":
# 102.21 a week on, down 2.16 as the week before, is 100.05, and it converges with the 3/8 at 84.75 in
# early Feb as the 12 Dec block said, so it went in as 100.05 with the spoken "1.05" in its note.
# "5933", "5977", "5570" and "$2977" are 59.33, 59.77, 55.70 and 59.77.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 97.88 and 54.46 are 100.05 and 55.70 a week on, each down as much as the week before.
# 66.75, the simple channel, is new and the pull-away trigger; 51.28 is the support of the last two months,
# a trigger again. 59.33 is not named again. He calls it sideways, so INTC has no prefer line.
irules = ticker_section("INTC", [139.57, 84.75, 71.69, 41.76] + [97.88, 66.75, 59.77, 54.46, 51.28],
    [(66.75, False, 97.88), (59.77, False, "mid-80s-mid-90s"), (51.28, True, 41.76)],
    3, "Sideways",
    absent=(84.78, 60.19, 57.68, 58.51, 4.55, 1690, 847838, 10437, 4176, 5818, 5128, 6012, 84475,
            1.05, 105, 5933, 5977, 5570, 2977, 100.05, 59.33, 55.70, 6677, 66.77))
check("INTC: none of the retired 6 Dec, 12 Dec or 19 Dec calls is left",
      all(tp not in (60.90, 56.94, 60.12, 55.70) for tp, _, _, _ in irules))
_isr = parse(BOXES, "INTC")[2]
check("INTC: 97.88 and 54.46 carry 100.05 and 55.70 as their 19 Dec readings, 2.17 and 1.24 a week down",
      [_isr.was[i] for i, (v, _, _) in enumerate(_isr) if v in (97.88, 54.46)] == [(100.05, "2026-12-19"), (55.70, "2026-12-19")]
      and round(100.05 - 97.88, 2) == 2.17 and round(55.70 - 54.46, 2) == 1.24)
check("INTC: no prefer line, he reads it sideways, so nothing draws gray",
      irules.prefer == 0 and not any(_swp.off_side(irules, dn) for _, dn, _, _ in irules)
      and "\nINTC:\nfrom 2026-12-26\nbias " in plan2)
check("INTC: the 12 Dec calls above 60.12 are in their archive, 84.75 by the end of Jan and 102.21 by the end of Q1",
      [(tp, dn, tg) for tp, dn, tg, _ in A19["INTC"][3] if tp == 60.12] == [(60.12, False, 84.75), (60.12, False, 102.21)])
_ib = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'INTC_weekly.json'))
_iw = _ib['t'].index("2026-11-30")
check("INTC: last week traded through 60.90 and closed back below it",
      _ib['h'][_iw] > 60.90 > _ib['c'][_iw])
# Recorded rather than hidden: the commentary says last week did not close above 58.18, and the
# candles close it at 58.51. The number is entered as said and its note says it is on neither chart.
check("INTC: the 58.18 discrepancy is still what the notes describe (last close 58.51)",
      _ib['c'][_iw] == 58.51)
check("INTC: 51.28 is also the close of the week of 16 Nov", _ib['c'][_ib['t'].index("2026-11-16")] == 51.28)
check("INTC: the week of 21 Dec held 54.46 and stayed under 59.77, the sideways he describes",
      _wk24("INTC", "l") > 54.46 and _wk24("INTC", "h") < 59.77)

# --- AVGO: the Market Leaders weekly of 12 Dec, which replaced the trade plan the same day ---
# The user sent the trade plan on 11 Dec; it was trimmed to 7 levels on 12 Dec with calls and bias
# redrawn off the fib layer, then replaced the same day, at the user's request, by the 12 Dec
# commentary. The plan as it stood is in docs/avgo_plan_retired_dec12.txt (checked below). 495 and
# 289.96 are spoken again, so they are levels now; every other price of the plan, its trims and the
# fib ladders must be in neither box, unless the user gives it again.
# On 14 Dec the user sent an update, entered as a block dated that day after the 12 Dec one, its
# zones by both ends and its zone targets in words, as given. Nine of its prices are the 11 Dec
# plan's again (402, 399, 392, 388, 385, 380, 376, 372, 370), given anew, so they are levels again.
# Its bias was the last in the ticker, so it was the one read. The 12 Dec block went the same day at
# the owner's request (remove the whole 12 dec block), archived in docs/avgo_weekly_retired_dec14.txt.
AVGO_PLAN11 = [412, 410, 402, 400, 399, 397, 392, 388, 385, 382, 380, 376, 372, 370, 369, 367, 361, 359.49,
               356.64, 355, 352, 335, 328, 326]
AVGO_TRIM1 = [412, 410, 400, 392, 388, 380, 370, 367, 355, 335, 328, 326]
AVGO_PLAN = [410, 400, 392, 380, 370, 335, 326]
AVGO_DROPPED = tuple(v for v in AVGO_PLAN11 if v not in AVGO_PLAN)
AVGO_FIBS = (353.22, 335.47, 324.49, 315.61, 306.73, 294.10, 278.00, 495.00, 416.67, 392.48, 368.29, 333.84, 289.96)
AVGO_OLD = (404.37, 394.16, 357.50, 289.96, 251.88, 234.11)
AVGO_ML = [495, 407.55, 390.43, 353.58, 289.96, 228.87]
AVGO_14 = [414, 407, 402, 399, 392, 388, 385, 380, 376, 375, 372, 370, 353, 350, 346, 343, 337, 334, 332, 329]
# On 19 Dec the 14 Dec block went whole at the owner's instruction once the Market Leaders weekly of
# 19 Dec was in (docs/market_leaders_retired_dec19.txt, checked below). 495, 289.96 and 251.88 are
# spoken again, so they are levels again. The chart prints the channel top as 542.73, which settles
# the transcript's "540, 273": 542.73. 348.07 is last week's low and 391.05 its close, both to the cent.
AVGO_19 = [542.73, 495, 410.73, 391.05, 386.69, 349.66, 348.07, 289.96, 251.88]
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 544.38, 382.96 and 345.74 are 542.73, 386.69 and 349.66 a week on, so those are their
# was lines; 413.91 is new, a 3-5 day sell for the short week. 495, 289.96 and 251.88 are spoken again.
# 410.73, 391.05 and 348.07 are not, and went with the block.
AVGO_26 = [544.38, 495, 413.91, 382.96, 345.74, 289.96, 251.88]
arules = ticker_section("AVGO", AVGO_26,
    [(382.96, False, 495), (382.96, False, 544.38), (382.96, True, 345.74), (345.74, True, 289.96),
     (345.74, True, 251.88)],
    3, "Closed last wk > 382.96",
    absent=tuple(v for v in AVGO_OLD + tuple(AVGO_PLAN11) + AVGO_FIBS + tuple(AVGO_ML) + tuple(AVGO_14)
                 + tuple(AVGO_19) if v not in AVGO_26)
           + (328.92, 312.80, 317.18, 26.90, 29.96, 394.404, 374.42, 540.27, 540, 385.74),
    collapse=(382.96, False, "495 (2–3 mo) / 544.38 (3–5 mo)"))
_av = parse(BOXES, "AVGO")
check("AVGO: one block, dated 26 Dec, its 7 levels and 5 calls as given, highest first",
      [v for v, _, _ in _av[2]] == AVGO_26 and set(_av[2].froms) == {"2026-12-26"}
      and _av[3].froms == ["2026-12-26"] * 5 and plan2.count("\nAVGO:\n") == 1)
# "I think 413.91 is an area that can be sold ... I don't have a problem selling 41391 short into later
# week": a level to sell at, no close, so a note and the bias rather than a call.
check("AVGO: 413.91 is a level to sell at, not a call, and no target is in words",
      413.91 in AVGO_26 and not any(413.91 in (tp, tg) for tp, _, tg, _ in _av[3])
      and not [tg for _, _, tg, _ in _av[3] if isinstance(tg, str)])
# "Closing below 385.74 is your indication, sorry, wrong chart": he corrects himself to 345.74.
check("AVGO: 382.96 below names 345.74 in 1–2 wk, 345.74 below 289.96 and 251.88 by the end of Feb",
      trig_targets(arules, 382.96, True) == "345.74 (1–2 wk)"
      and trig_targets(arules, 345.74, True) == "289.96 / 251.88 (by 28 Feb)")
check("AVGO: the 26 Dec bias is the one read, and the only one left, and AVGO prefers up",
      _av[4].startswith("Closed last wk > 382.96") and "bias Consolidating since Sep" not in plan
      and "bias Buying today to hold a few days" not in plan and "bias Closed last wk > 386.69 by a hair" not in plan
      and _av[3].prefer == 1)
check("AVGO: the 19 Dec block is in its archive, its 9 levels and 4 calls, dated 19 Dec",
      [v for v, _, _ in A27["AVGO"][2]] == AVGO_19 and A27["AVGO"][3].froms == ["2026-12-19"] * 4
      and A27["AVGO"][4].startswith("Closed last wk > 386.69 by a hair"))
check("AVGO: the 14 Dec block is in its archive, its 20 levels and 7 calls, dated 14 Dec",
      [v for v, _, _ in A19["AVGO"][2]] == AVGO_14 and A19["AVGO"][3].froms == ["2026-12-14"] * 7
      and A19["AVGO"][4].startswith("Buying today to hold a few days"))
# Its candles and fibs are checked with the fib layer, further down.
# The 12 Dec Market Leaders block, retired 14 Dec at the owner's request once the update was in.
ARCH10 = DOCS / 'avgo_weekly_retired_dec14.txt'
check("the archive of AVGO's 12 Dec block exists", ARCH10.exists())
if ARCH10.exists():
    _a10 = open(ARCH10, encoding='utf-8').read()
    _a10_body = _a10[_a10.index("\nAVGO:\n") + 1:]
    _, _, a10sr, a10rules, a10bias = parse(_a10_body, "AVGO")
    check("it holds the block's 6 levels, unrated, in order, its 5 calls with their tags, its bias & its date",
          [(v, st) for v, st, _ in a10sr] == [(v, 0) for v in AVGO_ML] and all(t for _, _, t in a10sr)
          and [(a, b, c) for a, b, c, _ in a10rules] == [(353.58, False, 390.43), (390.43, False, 495),
              (390.43, False, "550s"), (353.58, True, 289.96), (289.96, True, 228.87)]
          and a10rules.tags == ["", "2-3m", "3-5m", "", ""] and a10rules.froms == ["2026-12-12"] * 5
          and a10bias.startswith("Consolidating since Sep, when it settled below the rising channel bottom"))
    _a10_lines = [l for l in _a10_body.split("\n") if l and l not in ("AVGO:", "from 2026-12-12")]
    check("12 lines archived, none still in either box", len(_a10_lines) == 12
          and not any(l in plan for l in _a10_lines))
check("of the 12 Dec prices only 495 and 289.96, spoken again on 19 Dec and 28 Dec, are in AVGO",
      sorted(v for v, _, _ in _av[2] if v in AVGO_ML) == [289.96, 495]
      and sorted({x for tp, _, tg, _ in _av[3] for x in (tp, tg) if x in AVGO_ML}) == [289.96, 495])
check("AVGO: the first box has no AVGO block left",
      parse(plan1, "AVGO")[2:4] == ([], []) and "\nAVGO:\n" not in plan1)

# --- the AVGO trade plan as it stood, replaced 12 Dec ---
ARCH6 = DOCS / 'avgo_plan_retired_dec12.txt'
print("\nAVGO: the trade plan, replaced 12 Dec")
check("the AVGO plan archive exists", ARCH6.exists())
_a6 = open(ARCH6, encoding='utf-8').read() if ARCH6.exists() else ""
if ARCH6.exists():
    _v6 = _a6[_a6.index("(AVGO, the trade plan the user sent on 11 Dec 2026, trimmed"):]
    _, _, a6sr, a6rules, a6bias = parse(_v6, "AVGO")
    check("it holds the plan's 7 levels, unrated, in order", [(v, st) for v, st, _ in a6sr] == [(v, 0) for v in AVGO_PLAN])
    check("it holds the plan's 6 calls, in order",
          [(a, b, c) for a, b, c, _ in a6rules] == [(335, False, 370), (370, False, 380), (370, False, 392),
           (392, False, 400), (392, False, 410), (326, True, "300s")])
    check("it holds the plan's bias", a6bias.startswith("Bounced from 278.00 through the major 0.786")
          and a6bias.endswith("Daily ▼ 326 ends the long plan."))
    check("the risk multiples its notes give are the arithmetic, 3.9R, 1.3R and 2.4R",
          round((370 - 335) / (335 - 326), 1) == 3.9 and round((392 - 370) / (370 - 353.22), 1) == 1.3
          and round((410 - 370) / (370 - 353.22), 1) == 2.4 and round(370 - 353.22) == 17
          and "370 is 3.9R" in _v6 and "1.3R" in _v6 and "it is 2.4R" in _v6
          and "~9 of risk" in _v6 and "~17 of risk" in _v6)
    _a6_lines = [l for l in _v6.split("\n") if l and not l.startswith(("(", " ", "AVGO:"))]
    check("14 lines archived, none still in either box",
          len(_a6_lines) == 14 and not any(l in plan for l in _a6_lines))
    check("its three comments went with them", "(AVGO, the trade plan the user sent" not in plan
          and "(The fibs as the fib layer drew them" not in plan and "(The swing structure." not in plan)

# --- the 11 Dec AVGO plan as it stood, trimmed 12 Dec ---
ARCH5 = DOCS / 'avgo_plan_trimmed_dec12.txt'
print("\nAVGO: the 11 Dec plan as entered, trimmed 12 Dec")
check("the AVGO trim archive exists", ARCH5.exists())
if ARCH5.exists():
    _a5 = open(ARCH5, encoding='utf-8').read()
    _v5 = _a5[_a5.index("(AVGO trade plan sent by the user"):_a5.index("(THE FIRST TRIM")]
    _t5 = _a5[_a5.index("(THE FIRST TRIM"):]
    _, _, a5sr, a5rules, a5bias = parse(_v5, "AVGO")
    check("it holds all 24 levels, unrated, in order", [(v, st) for v, st, _ in a5sr] == [(v, 0) for v in AVGO_PLAN11])
    check("it holds the plan's 8 calls, in order",
          [(a, b, c) for a, b, c, _ in a5rules] == [(355, False, "359.49-361"), (355, False, "369-372"),
           (355, False, "376-380"), (370, False, 380), (370, False, "388-392"), (382, False, "388-392"),
           (382, False, "397-399"), (382, False, "400-402")])
    check("it holds the plan's bias", a5bias.startswith("Bullish while it builds the structure the plan asks for")
          and a5bias.endswith("Daily ▼ 326 weakens the bullish setup."))
    _a5_lines = [l for l in _v5.split("\n") if l and not l.startswith(("(", " ", "AVGO:"))]
    _a5_gone = [l for l in _a5_lines if not re.match(r"\d", l) or float(l.split()[0]) in AVGO_DROPPED]
    check("33 lines archived, and the 17 dropped levels, 8 calls and bias are in neither box",
          len(_a5_lines) == 33 and len(_a5_gone) == 26 and not any(l in plan for l in _a5_gone))
    check("its header names the 12 dropped at the first trim, in order",
          ", ".join("%g" % v for v in AVGO_PLAN11 if v not in AVGO_TRIM1) in _a5)
    _, _, t5sr, t5rules, t5bias = parse(_t5, "AVGO")
    check("the first trim is archived too, its 12 levels and 8 calls, every price one of the plan's",
          [v for v, _, _ in t5sr] == AVGO_TRIM1 and len(t5rules) == 8 and all(v in AVGO_PLAN11 for v in AVGO_TRIM1)
          and t5bias.startswith("Bounced from 278.00"))
    _t5_lines = [l for l in _t5.split("\n") if re.match(r"\d", l) and float(l.split()[0]) not in AVGO_PLAN]
    check("its 5 levels dropped the second time, 412, 388, 367, 355 and 328, are in neither box",
          [float(l.split()[0]) for l in _t5_lines] == [412, 388, 367, 355, 328] and not any(l in plan for l in _t5_lines)
          and not any(tp == 355 for tp, _, _, _ in arules))
    check("the old comment went with them", "(AVGO trade plan sent by the user" not in plan
          and "(AVGO trade plan sent by the user" in _a5)

# --- the 6 Dec AVGO read, retired 11 Dec ---
# The weekly charts' six levels, four calls and bias left the first box on 11 Dec at the user's
# request, once the trade plan replaced them. The archive is the record: every line verbatim, the
# comments with them, parseable back into the same levels, calls, tags and bias, none left in a box.
ARCH4 = DOCS / 'avgo_weekly_retired_dec11.txt'
print("\nAVGO: the 6 Dec read, retired 11 Dec")
check("the AVGO archive exists", ARCH4.exists())
if ARCH4.exists():
    _a4 = open(ARCH4, encoding='utf-8').read()
    _v4 = _a4[_a4.index("(Broadcom wkly"):]
    _, _, a4sr, a4rules, a4bias = parse(_v4, "AVGO")
    print("    archived levels: %s" % ", ".join("%.2f" % v for v, _, _ in a4sr))
    for tp, dn, tg, _ in a4rules:
        print("    archived call:   %s %.2f => %.2f" % ("<" if dn else ">", tp, tg))
    check("it holds the six levels, unrated, in order", [(v, st) for v, st, _ in a4sr] == [(v, 0) for v in AVGO_OLD])
    check("it holds the four calls, in order",
          [(a, b, c) for a, b, c, _ in a4rules] == [(357.50, True, 251.88), (357.50, False, 394.16),
           (357.50, False, 404.37), (289.96, True, 234.11)])
    check("with their time tags", [w[3] for w in a4rules.wins] == ["1–2 mo", "≤2 wk", "≤2 wk", "2–3 wk"])
    check("it holds the 6 Dec bias", a4bias.startswith("Closed below the channel bottom, now 404.37"))
    _a4_lines = [l for l in _v4.split("\n") if l and not l.startswith(("(", " ", "AVGO:"))]
    check("11 lines archived, none still in either box",
          len(_a4_lines) == 11 and not any(l in plan for l in _a4_lines))
    check("the comments went with them", "(Broadcom wkly" not in plan and "(AVGO if-then calls" not in plan
          and "(Broadcom wkly" in _a4 and "(AVGO if-then calls" in _a4)
_ab = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'AVGO_weekly.json'))
check("AVGO: the archived 289.96 is the low of the week of 30 Mar and 251.88 the high of the week of 16 Dec 2024",
      _ab['l'][_ab['t'].index("2026-03-30")] == 289.96 and _ab['h'][_ab['t'].index("2024-12-16")] == 251.88)

# --- AMD, added 6 Dec from three weekly charts and the commentary read over them ---
# 382.61 is garbled four ways in the transcript and printed on the charts. The yellow boxes (379.00,
# 382.61, 1.0541; 304.92) are the tool's channel readouts and the top-left box (466.00, 441.35, 451.14,
# -39.29) its last bar. 267.07 is printed; the candles have that week's high a cent higher, at 267.08.
# The 6 Dec call above 382.61 for 514.29 was retired with the rest on 12 Dec and put back in the
# first box the same day at the user's request, exactly as it stood. 633.46 was retired on 12 Dec
# as last week's reading of 630.67. 382.61 and 514.29 pair with 387.88 and 519.56 the same way and
# stay, because the restored call stands on them.
# On 19 Dec the 12 Dec block went at the owner's instruction (docs/market_leaders_retired_dec19.txt).
# 627.89, 524.83 and 393.15 are 630.67, 519.56 and 387.88 a week on: down 2.78, up 5.27 and up 5.27,
# each as the week before. "524.83" is said four times and "524.38" once; "293.15" is 393.15, corrected
# as said. 725 is put out as "not the exact number", so its note says so and the call names the 720s.
# On 27 Dec the 19 Dec block went at the owner's instruction (docs/market_leaders_retired_dec27.txt). The
# 26 Dec block's 625.11, 530.10 and 398.42 are 627.89, 524.83 and 393.15 a week on, and 721.70 is the
# channel top he now gives exactly, in place of 725, drawn flat.
mdrules = ticker_section("AMD", [606.00, 514.29, 382.61, 267.07] + [721.70, 625.11, 530.10, 398.42],
    [(382.61, False, 514.29), (530.10, False, 625.11), (530.10, False, 721.70), (398.42, True, 267.07)],
    3, "Bullish HH/HL framework into later 2027",
    absent=(379.00, 1.0541, 304.92, 466.00, 441.35, 451.14, 39.29, 267.08, 38261, 3261, 38.261, 51429, 63346, 51956, 3878,
            524.38, 293.15, 52483, 39315, 725, 627.89, 524.83, 393.15, 53010, 7217),
    collapse=(530.10, False, "625.11 (2–3 wk) / 721.7 (2–3 mo)"))
check("AMD: prefers up, and its one call down draws gray", mdrules.prefer == 1
      and [_swp.off_side(mdrules, dn) for _, dn, _, _ in mdrules] == [False, False, False, True])
check("AMD: of the 6 Dec calls only the restored > 382.61 for 514.29 is in, with its tag and note",
      [(tp, dn, tg) for tp, dn, tg, _ in mdrules if tp in (382.61, 514.29)] == [(382.61, False, 514.29)]
      and trig_targets(mdrules, 382.61, False) == "514.29 (1–2 wk)"
      and any(n.startswith("Holding > 382.61, the bullish trend") for _, _, _, n in mdrules))
_mb = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'AMD_weekly.json'))
_mh = max(range(len(_mb['t'])), key=lambda i: _mb['h'][i])
check("AMD: 606.00 is the low of the week that made the high (the low of the high)",
      _mb['l'][_mh] == 606.00 and _mb['t'][_mh] == "2026-10-05")
check("AMD: 267.07 sits a cent under the week of 27 Oct 2025's high, as the notes say",
      _mb['h'][_mb['t'].index("2025-10-27")] == 267.08)

# --- the Market Leaders blocks of 19 Dec, retired 27 Dec ---
# At the owner's instruction ("Replace the 11 blocks") once the weekly for the week of 28 Dec was in.
# What must hold: the archive is the eleven blocks whole, nothing of them is left in a box, and what its
# header says of each call is what the candles of the week of 21 Dec say. Those are Yahoo's daily candles
# to Thu 24 Dec, the week's last session, in tools/fixtures/leaders_daily_dec24.json.
print("\nthe Market Leaders blocks of 19 Dec, retired 27 Dec")
LEADERS26 = ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AVGO", "AMD")
check("the archive exists", ARCH27.exists())
_a27_blocks = _a27_body.strip().split("\n\n")
_a27_lines = [l for l in _a27_body.split("\n") if l]
check("it holds the eleven blocks in the order they stood, 136 lines, every one dated 19 Dec, 28 calls",
      [b.split("\n", 1)[0] for b in _a27_blocks] == [tk + ":" for tk in LEADERS26] and len(_a27_lines) == 136
      and all(b.split("\n")[1] == "from 2026-12-19" for b in _a27_blocks)
      and sum(len(A27[tk][3]) for tk in A27) == 28 and all(set(A27[tk][3].froms) <= {"2026-12-19"} for tk in A27))
check("none of its lines is left in either box, the ticker lines aside: MU's 718.35, back on 28 Dec, went again\n"
      "        the same day, and is in the 28 Dec archive under its date line",
      not [l for l in _a27_lines if not l.endswith(":") and l in plan.split("\n")]
      and "\nMU:\nfrom 2026-12-19\n718.35 -  Descending channel top. With 720.69, " in "\n" + _a28m_body)
check("it carries no prefer line, the feature coming after it", all(A27[tk][3].prefer == 0 for tk in A27)
      and "\nprefer " not in _a27_body)
_c27 = {tk: _swp.run_calls(A27[tk][3], _ld24[tk], (), "2026-11-30", 0.75) for tk in A27}
_fired27 = sorted(((tk, r['tp'], r['dn'], r['tg'], r['fire'], r['held']) for tk in _c27 for r in _c27[tk] if r['fire']), key=str)
check("on the candles to Thu 24 Dec, ten of its calls were in force from Mon 21 Dec: META's, MU's, SPCX's,\n"
      "        AMZN's two and TSM's above held from that close, MSFT's two and AVGO's two above fired on it",
      _fired27 == sorted([("AMZN", 262.48, False, "285.24-292.12", "2026-12-21", True), ("AMZN", 262.48, False, 309.78, "2026-12-21", True),
                          ("AVGO", 391.05, False, 495, "2026-12-21", False), ("AVGO", 391.05, False, 542.73, "2026-12-21", False),
                          ("META", 679.60, False, 807.59, "2026-12-21", True), ("MSFT", 457.30, False, 505.49, "2026-12-21", False),
                          ("MSFT", 457.30, False, "540s-550s", "2026-12-21", False), ("MU", 720.69, False, 974.06, "2026-12-21", True),
                          ("SPCX", 149.06, False, 181.98, "2026-12-21", True), ("TSM", 318.48, False, 385.43, "2026-12-21", True)],
                         key=str))
check("none reached its target, and nothing below fired",
      not any(r['hit'] for tk in _c27 for r in _c27[tk]) and not any(r['fire'] for tk in _c27 for r in _c27[tk] if r['dn']))
_d18 = lambda tk: _ld24[tk]['c'][_ld24[tk]['t'].index("2026-12-18")]
_d21 = lambda tk: _ld24[tk]['c'][_ld24[tk]['t'].index("2026-12-21")]
_said27 = re.sub(r"\s+", " ", _a27)
check("what the header says of the week is the candles': MSFT 458.76 up from 452.15, AVGO 399.79 up from\n"
      "        391.05, and each high, low and close it quotes",
      (_d21("MSFT"), _d18("MSFT"), _d21("AVGO"), _d18("AVGO")) == (458.76, 452.15, 399.79, 391.05)
      and all(("%.2f" % _d21(tk)) in _said27 for tk in ("MSFT", "META", "MU", "SPCX", "AMZN", "TSM", "AVGO"))
      and all(("high %.2f" % _wk24(tk, "h")) in _said27 for tk in ("MSFT", "META", "MU", "SPCX", "AMZN", "TSM", "AVGO"))
      and "the high was 296.69, the close 292.91" in _said27 and (_wk24("GOOGL", "h"), _wk24("GOOGL", "c")) == (296.69, 292.91)
      and "the high was 210.97, the close 208.16" in _said27 and (_wk24("PLTR", "h"), _wk24("PLTR", "c")) == (210.97, 208.16)
      and "the high was 59.32" in _said27 and _wk24("INTC", "h") == 59.32
      and "the high was 514.30" in _said27 and _wk24("AMD", "h") == 514.30
      and "the low was 378.66" in _said27 and _wk24("AVGO", "l") == 378.66
      and "146.95, held over the line read a week on, 146.57" in _said27 and _wk24("SPCX", "l") == 146.95
      and "The week closed 466.63" in _said27 and _wk24("MSFT", "c") == 466.63)
_ld11 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "leaders_daily_dec11.json"))
check("the candles agree with the 11 Dec fixture on every day both hold, for the eight tickers both have",
      sum(1 for tk in _ld24 if tk in _ld11) == 8
      and all(_ld24[tk][k][_ld24[tk]['t'].index(t)] == _ld11[tk][k][i] for tk in _ld24 if tk in _ld11
              for i, t in enumerate(_ld11[tk]['t']) if t in _ld24[tk]['t'] for k in ("o", "h", "l", "c")))
# The 26 Dec calls on the same candles: none has a session yet, and eight are through on Thursday's close,
# so each is in force from the close of Mon 28 Dec if that holds.
_c26d = {tk: [r for r in _swp.run_calls(parse(BOXES, tk)[3], _ld24[tk], (), "2026-11-30", 0.75)
              if r['frm'] == "2026-12-26"] for tk in LEADERS26}
_thru26 = sorted(((tk, r['tp'], r['dn'], r['tg']) for tk in _c26d for r in _c26d[tk]
                 if (_ld24[tk]['c'][-1] < r['tp'] if r['dn'] else _ld24[tk]['c'][-1] > r['tp'])), key=str)
check("no 26 Dec call has fired on candles to 24 Dec: all 34 wait for Mon 28 Dec",
      sum(len(v) for v in _c26d.values()) == 34 and all(r['fire'] is None and r['pending'] for v in _c26d.values() for r in v))
check("eight are through on Thursday's closes, all above: MSFT 453.76, META 679.60, MU 720.69, SPCX 146.57,\n"
      "        AMZN 262.48, TSM 318.48 and AVGO 382.96 twice",
      _thru26 == sorted([("AMZN", 262.48, False, "286.89-292.37"), ("AVGO", 382.96, False, 495), ("AVGO", 382.96, False, 544.38),
                         ("META", 679.60, False, "796.25-809.73"), ("MSFT", 453.76, False, 505.49), ("MU", 720.69, False, 962.90),
                         ("SPCX", 146.57, False, 182.49), ("TSM", 318.48, False, 385.43)], key=str))
_mon26 = lambda tk: (("2026-12-28", _ld24[tk]['c'][-1]),)
check("closed on Mon 28 Dec where Thursday did, the eight are in force from that close and nothing else is",
      sorted(((tk, r['tp'], r['dn'], r['tg']) for tk in LEADERS26
             for r in _swp.run_calls(parse(BOXES, tk)[3], _ld24[tk], _mon26(tk), "2026-11-30", 0.75)
             if r['frm'] == "2026-12-26" and r['fire'] == "2026-12-28" and r['held']), key=str) == _thru26
      and not [r for tk in LEADERS26 for r in _swp.run_calls(parse(BOXES, tk)[3], _ld24[tk], _mon26(tk), "2026-11-30", 0.75)
               if r['frm'] == "2026-12-26" and r['fire'] and not r['held']])
check("each block's preferred side as the weekly leans: up on all but TSM, down, and INTC, none",
      {tk: parse(BOXES, tk)[3].prefer for tk in LEADERS26}
      == {"MSFT": 1, "META": 1, "MU": 1, "SPCX": 1, "GOOGL": 1, "AMZN": 1, "TSM": -1, "PLTR": 1, "INTC": 0, "AVGO": 1, "AMD": 1}
      and plan2.count("\nprefer up\n") == 9 and plan2.count("\nprefer down\n") == 1
      and plan1.count("\nprefer ") == 1 and "TSLA:\nfrom 2026-12-28\nprefer down\n" in plan1)
check("the plan notes say where they went", "docs/market_leaders_retired_dec27.txt" in notes_txt.replace("\n ", " "))

# --- each paste box fits in one Pine string ---
# TradingView caps a string at 40,960 characters. Counted both as the source writes it (each \n two
# characters) and as the string holds it, so whichever way the compiler counts, the default fits.
# The notes carry arrows and dashes, each one character but three UTF-8 bytes, so the byte count is
# checked too in case the limit is ever applied to bytes. Each box is its own string.
for _name, _praw, _held in (("planText", RAW1, plan1), ("planText2", RAW2, plan2)):
    _pbytes = len(_praw.encode('utf-8'))
    print("\n%s size: %d characters as written, %d as held, %d UTF-8 bytes as written (%d%%)"
          % (_name, len(_praw), len(_held), _pbytes, round(100 * _pbytes / 40960)))
    check("%s: the default is under 40,960 characters both ways" % _name, 0 < len(_held) <= len(_praw) < 40960)
    check("%s: and under 40,960 even counted in UTF-8 bytes" % _name, _pbytes < 40960)

# --- the notes are in short form ---
# tools/shorten-notes.py wrote every ticker's notes with symbols. A block pasted since in longhand
# fails here until the tool is run over it, so the style holds without anyone remembering it.
import importlib.util
_spec = importlib.util.spec_from_file_location("shorten_notes", pathlib.Path(__file__).resolve().parent / "shorten-notes.py")
_sn = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_sn)
_left = [ln for _b in BOXES for ln, sh in zip(_b.split("\n"), _sn.shorten(_b).split("\n")) if ln != sh]
for ln in _left[:5]:
    print("    longhand: " + ln[:100])
check("the notes are already short in both boxes: tools/shorten-notes.py would change nothing", not _left)
check("the shortener reads both boxes", getattr(_sn, "BOXES", None) == ("planText", "planText2"))

# --- SNDK, added 8 Dec from the user's daily chart of 4 Dec ---
# Eight levels are the user's, entered as given. 106.48, 78.25 and 67.02 were read off the volume and
# added the same day on the user's request, and their notes say so. The calls are Claude's, drawn from
# the levels, the candles and the volume, since no commentary came with the chart, and they carry no
# time. The other volume prices (the 72 to 81 base as a range, the 66.62 low) stay out.
# On 17 Dec the user's Friday swing map for 18 Dec went into the second box as a block dated that day,
# entered as given, like the user's own plans: each zone by both ends, every level unrated, a zone
# target in words. Its checks are below, with QQQ's and NVDA's maps. The same day, at the owner's word,
# both 8 Dec blocks went, archived whole in docs/qqq_nvda_sndk_retired_dec17.txt, so the map is SNDK's
# only block; the checks of the 8 Dec levels and calls now read the archive.
SNDK_USER = (126.99, 121.02, 110.28, 101.04, 100.44, 99.25, 91.10, 88.22)
SNDK_VOL = (106.48, 78.25, 67.02)
SNDK_MAP = [106.50, 103, 101.30, 101.26, 100, 98.50, 97, 95, 93, 92, 87.20]
SNDK_8 = [126.99, 121.02, 110.28, 106.48, 101.04, 100.44, 99.25, 91.10, 88.22, 78.25, 67.02]
SNDK_8_CALLS = [(101.04, False, 110.28), (110.28, False, 121.02), (121.02, False, 126.99), (99.25, True, 88.22),
                (88.22, True, 78.25), (78.25, True, 67.02)]
snrules = ticker_section("SNDK", SNDK_MAP,
    [(98.50, False, "100-101.30"), (98.50, False, "103-106.50"), (95, True, "92-93"), (92, True, 87.20)],
    3, "Fri 18 Dec swing map, off a 1H snapshot of 17 Dec at 97.69",
    absent=(77.0, 78.0, 77.95, 66.62, 126.38, 121.00, 100.50, 88.28, 72.0, 81.0, 97.69, 96.30, 82.11) + tuple(SNDK_8),
    collapse=(98.50, False, "100-101.30 / 103-106.50"))
check("SNDK: the map is its only block, the first box holding none", "\nSNDK:\n" not in plan1
      and plan2.count("\nSNDK:\n") == 1)
ARCH17 = DOCS / 'qqq_nvda_sndk_retired_dec17.txt'
check("the archive of the blocks retired 17 Dec exists", ARCH17.exists())
_a17 = open(ARCH17, encoding='utf-8').read() if ARCH17.exists() else ""
_a17_body = _a17[_a17.index("\nSNDK:\n") + 1:] if ARCH17.exists() else ""
_, _, _snl, _snr, _snb = parse(_a17_body, "SNDK")
check("it holds SNDK's 11 levels of 8 Dec, unrated with their notes, as they stood",
      [(v, st) for v, st, _ in _snl] == [(v, 0) for v in SNDK_8] and all(t for _, _, t in _snl))
check("and its 6 calls dated 8 Dec, every note whole, and the bias they carried",
      [(a, b, c) for a, b, c, _ in _snr] == SNDK_8_CALLS and all(n for _, _, _, n in _snr)
      and _snr.froms == ["2026-12-08"] * 6 and _snb.startswith("Under the 99.25–101.04 pivot zone"))
check("SNDK: the three volume levels, and only they, said they were added from the volume",
      all(("From the volume" in lab) == (v in SNDK_VOL) for v, _, lab in _snl))
_sb = _json.load(open(pathlib.Path(__file__).resolve().parent.parent.parent / 'public' / 'bars' / 'SNDK_daily.json'))
_sd = lambda d, k: _sb[k][_sb['t'].index(d)]
check("SNDK: 126.99 is the close of 29 Jul to the cent", _sd("2026-07-29", 'c') == 126.99)
check("SNDK: 121.02 and 100.44 are the 5 Nov high and low within six cents (121.00, 100.50)",
      round(abs(_sd("2026-11-05", 'h') - 121.02), 2) <= 0.06 and round(abs(_sd("2026-11-05", 'l') - 100.44), 2) <= 0.06)
check("SNDK: 101.04 sits under the 3 Dec close that fired the call above it (101.12)",
      _sd("2026-12-02", 'c') < 101.04 < _sd("2026-12-03", 'c'))
check("SNDK: every call's target of 8 Dec was one of that block's levels",
      all(tg in SNDK_USER + SNDK_VOL for _, _, tg, _ in _snr))
check("SNDK: 106.48 is the 4 Dec high and 67.02 the 25 Nov low",
      _sd("2026-12-04", 'h') == 106.48 and _sd("2026-11-25", 'l') == 67.02)
check("SNDK: 78.25 is the 20 Nov low, the candle price at the volume point of control",
      _sd("2026-11-20", 'l') == 78.25)

# --- AKAM, added 8 Dec from a trade plan the user sent ---
# The entry, the stop and the first target are the plan's, entered as given. The user asked for
# targets that fit the chart, so its 136.33 (no level on it) gave way to the 131.08 July high and its
# 147.69 to 147.71, the 8 May close two cents above. The rest are candle prints, checked by hand
# against Yahoo's daily candles of 8 Dec: AKAM is not in the ledger, so public/bars has no file to
# replay them against. The calls are Claude's and carry no time.
AKAM_PLAN = (124.97, 113.61, 102.25)
akrules = ticker_section("AKAM", [147.71, 131.08, 128.46, 124.97, 113.61, 108.84, 104.07, 102.25, 100.77, 93.53],
    [(113.61, False, 124.97), (124.97, False, 131.08), (131.08, False, 147.71), (102.25, True, 93.53)],
    4, "The entry fired on the 8 Dec close",
    absent=(136.33, 147.69, 103.95, 110.66, 113.62, 113.94, 125.23, 77.37))
_, _, _akl, _, _ = parse(BOXES, "AKAM")
check("AKAM: the plan's three prices, and only they, say they are from the plan",
      all(("from the plan" in lab) == (v in AKAM_PLAN) for v, _, lab in _akl))
check("AKAM: every call's target is one of the block's levels",
      all(tg in [v for v, _, _ in _akl] for _, _, tg, _ in akrules))
check("AKAM: the long's targets rise from the entry and the stop sits under it",
      113.61 < 124.97 < 131.08 < 147.71 and 102.25 < 108.84 < 113.61)

# --- the second box: SPY, QQQ, NVDA, IWM and VIX from a trading video of Thu 10 Dec ---
# Recorded after the close on the day of the CPI print and entered on 11 Dec, after that day's close.
# Where he read a level off a fib printed on his chart, the printed fib is entered and the spoken
# number is in its note (his 709 is the 708.87 and 708.95 printed beside each other, his 632.6 the
# 632.68). Whole numbers he only spoke (701, 699, 634, 266, 260, the VIX levels) go in as spoken.
# The candles are tools/fixtures/fib_bars_dec11.json, two years of Yahoo's daily bars to the close of 11 Dec.
_fspec = importlib.util.spec_from_file_location("fib_check", pathlib.Path(__file__).resolve().parent / "fib-check.py")
_fc = importlib.util.module_from_spec(_fspec)
_fspec.loader.exec_module(_fc)
FB = _fc.BARS
def fbar(sym, day, k):
    return FB[sym][k][FB[sym]['t'].index(day)]
def fib_at(lo, hi, r):
    return round(hi - r * (hi - lo), 2)
def fires(sym, tp, dn, since="2026-11-30"):
    """The closes since winFrom that cross tp the call's way, as ta.crossunder / ta.crossover see them."""
    b, out = FB[sym], []
    for i in range(1, len(b['t'])):
        a, c = b['c'][i-1], b['c'][i]
        if b['t'][i] >= since and ((dn and a >= tp > c) or (not dn and a <= tp < c)):
            out.append(b['t'][i])
    return out
def sma(sym, day, n):
    b = FB[sym]
    i = b['t'].index(day)
    return round(sum(b['c'][i-n+1:i+1]) / n, 2)

print("\nthe second box")
check("neither box carries a comment: they count against the script's size, and stand in docs/plan_notes.txt",
      NOTES.exists() and not [l for l in plan.split("\n") if l[:1] in ("(", " ")]
      and "(Second box, opened 11 Dec 2026" in notes_txt and notes_txt.count("[stood after: ") == 57)
check("a block cannot run on from the first box into the second: the Pine starts each box outside any block",
      src.count("inBlock := false\n        curFrom := na") == 1)

ticker_section("SPY", [732.71, 729.10, 725.55, 713.97, 708.87, 701, 699, 687.63],
    [(702.38, True, 696.49), (708.95, False, 713.97)],
    2, "Bearish < 702.38",
    absent=(732.7, 729, 725.5, 714, 709, 702.4, 696.5, 687.6, 702.72, 781.86, 781.62, 763.04, 705.29))
check("SPY: 732.71 is the 5 Nov low, 729.10 the 29 Jul low and 763.04 the 12 Nov high",
      (fbar("SPY", "2026-11-05", "l"), fbar("SPY", "2026-07-29", "l"), fbar("SPY", "2026-11-12", "h"))
      == (732.71, 729.10, 763.04))
check("SPY: the small ladder 732.71 to 763.04 prints 725.55, 713.97, 708.87, 702.38 at 1.236, 1.618, 1.786, 2",
      [fib_at(732.71, 763.04, r) for r in (1.236, 1.618, 1.786, 2)] == [725.55, 713.97, 708.87, 702.38])
check("SPY: the large ladder 729.10 to his chart's 781.86 prints 708.95, 696.49, 687.63 at 1.382, 1.618, 1.786",
      [fib_at(729.10, 781.86, r) for r in (1.382, 1.618, 1.786)] == [708.95, 696.49, 687.63])
check("SPY: Yahoo's 6 Oct high is 781.62, not his 781.86, so the levels are entered as his chart prints them",
      fbar("SPY", "2026-10-06", "h") == 781.62)
check("SPY: no call has fired since 30 Nov; 11 Dec held 702.38 on the close and stayed under 708.95",
      not any(fires("SPY", tp, dn) for tp, dn in ((702.38, True), (708.95, False))))
# On 22 Dec the call below 696.49 for 687.63 was retired at the owner's instruction, after the
# close: it fired on 15 Dec, missed 687.63 by 13 cents on 16 Dec and SPY closed back above it from
# 17 Dec. Archived first, verbatim, in docs/spy_call_retired_dec22.txt.
_spy22 = open(DOCS / 'spy_call_retired_dec22.txt', encoding='utf-8').read()
_spy22l = ("< 696.49 => 687.63  Large fib 1.618, the next fib. If 702.4 holds as resistance & 701 & 699 fail, "
           "more downside, nothing until 687.6. Spoken 696.5")
check("SPY: the call below 696.49 is retired, archived verbatim first, and no call in either box has it as a trigger",
      _spy22.endswith("\n" + _spy22l + "\n") and _spy22.count(_spy22l) == 1
      and _spy22l not in plan and "< 696.49 =>" not in plan and "< 696.49 =>" not in src
      and "\n< 702.38 => 696.49  " in plan and "\n687.63 -  " in plan)

# On 17 Dec the user's Friday swing map for 18 Dec went in after the video's block, dated that day.
# 675.47 had been held out as the ladder's top; the map gives it as the stretch's bottom, so it is a
# level now. The same day, at the owner's word, the video's block went, archived whole in
# docs/qqq_nvda_sndk_retired_dec17.txt, so the map is QQQ's only block. The ladder checks below are of
# the candles, and stand.
QQQ_MAP = [677.74, 675.47, 670.95, 666, 664, 659, 652, 650, 642, 640]
QQQ_10 = [649.02, 634, 621.05]
ticker_section("QQQ", QQQ_MAP,
    [(666, False, 670.95), (666, False, "675.47-677.74"), (659, True, "650-652"), (659, True, "640-642")],
    2, "Fri 18 Dec swing map, off a 1H snapshot of 17 Dec at 664.05",
    absent=(649, 640.8, 632.6, 621, 606.23, 664.05, 657.43, 626.34, 632.68, 640.85) + tuple(QQQ_10),
    collapse=(666, False, "670.95 / 675.47-677.74"))
_, _, _ql, _qr, _qb = parse(_a17_body, "QQQ")
check("QQQ: the archive holds the video's 3 levels and 2 calls, dated 10 Dec, and its bias, as they stood",
      [(v, st) for v, st, _ in _ql] == [(v, 0) for v in QQQ_10] and all(t for _, _, t in _ql)
      and [(a, b, c) for a, b, c, _ in _qr] == [(632.68, True, 621.05), (640.85, False, 649.02)]
      and _qr.froms == ["2026-12-10"] * 2 and _qb.startswith("Super bearish"))
check("QQQ: the ladder runs from the 20 Nov low 606.23 to the 3 Dec high 675.47",
      (fbar("QQQ", "2026-11-20", "l"), fbar("QQQ", "2026-12-03", "h")) == (606.23, 675.47))
check("QQQ: it prints 649.02, 640.85, 632.68, 621.05 at 0.382, 0.5, 0.618, 0.786",
      [fib_at(606.23, 675.47, r) for r in (0.382, 0.5, 0.618, 0.786)] == [649.02, 640.85, 632.68, 621.05])
check("QQQ: the close below 632.68 fired on 10 Dec at 632.60, the close he called 632.6",
      fires("QQQ", 632.68, True) == ["2026-12-10"] and fbar("QQQ", "2026-12-10", "c") == 632.60)
check("QQQ: 11 Dec closed 640.57, back over 632.68 and 28 cents short of firing 640.85",
      fires("QQQ", 640.85, False) == [] and fbar("QQQ", "2026-12-11", "c") == 640.57)

# The user's Friday swing map for 18 Dec went in after it on 17 Dec, dated that day, and the video's
# block went the same day at the owner's word, archived whole in docs/qqq_nvda_sndk_retired_dec17.txt.
# The checks below of 134.5, 113.4 and the 20 DMA are of the candles, and stand.
NVDA_MAP = [146, 144, 141, 139.12, 139, 138, 134, 132, 130, 128, 125, 123, 118.25]
NVDA_10 = [133, 131, 129, 113.4]
ticker_section("NVDA", NVDA_MAP,
    [(138, False, "139-141"), (138, False, "144-146"), (132, True, "128-130"), (132, True, "123-125")],
    2, "Fri 18 Dec swing map, off a 1H snapshot of 17 Dec at 135.83",
    absent=(134.56, 113.41, 171.50, 134.39, 147.64, 135.83, 159.98, 144.04, 124.5, 134.5, "20DMA") + tuple(NVDA_10),
    collapse=(132, True, "128-130 / 123-125"))
_, _, _nl, _nr, _nb = parse(_a17_body, "NVDA")
check("NVDA: the archive holds the video's 4 levels and 2 calls, dated 10 Dec, and its bias, as they stood",
      [(v, st) for v, st, _ in _nl] == [(v, 0) for v in NVDA_10] and all(t for _, _, t in _nl)
      and [(a, b, c) for a, b, c, _ in _nr] == [(124.5, True, 113.4), (134.5, False, "20DMA")]
      and _nr.froms == ["2026-12-10"] * 2 and _nb.startswith("Bearish < 134.5"))
check("none of the retired blocks' lines is left in either box",
      not any(l in plan.split("\n") for l in _a17_body.split("\n")
              if l and l not in ("SNDK:", "QQQ:", "NVDA:", "from 2026-12-08", "from 2026-12-10")))
check("NVDA: 134.5 and 113.4 are the 0.786 and 1.236 of the 20 Nov low 124.50 to the 23 Nov high 171.50",
      (fbar("NVDA", "2026-11-20", "l"), fbar("NVDA", "2026-11-23", "h")) == (124.50, 171.50)
      and round(fib_at(124.50, 171.50, 0.786), 1) == 134.6 and round(fib_at(124.50, 171.50, 1.236), 1) == 113.4)
check("NVDA: the 9 Dec backtest of 134.5 topped at 134.39", fbar("NVDA", "2026-12-09", "h") == 134.39)
check("NVDA: the 20 DMA was 147.64 on 10 Dec, kept as the words 20DMA since it moves daily",
      sma("NVDA", "2026-12-10", 20) == 147.64)
check("NVDA: 11 Dec traded under 124.5 and closed back above it, so the call has not fired",
      fbar("NVDA", "2026-12-11", "l") < 124.5 < fbar("NVDA", "2026-12-11", "c") and fires("NVDA", 124.5, True) == [])

# --- the user's Friday swing maps for 18 Dec: QQQ, SNDK and NVDA, entered 17 Dec ---
# Three charts the user sent on Thu 17 Dec, each a swing drawn on the daily candles to 16 Dec, with a
# 1H snapshot of 17 Dec and targets for Fri 18 Dec. Entered as the user's own plans are: each zone by
# both ends, every level unrated, a zone target in words, the map's words as the bias. The swing points
# the maps print to mark the drawn swing (657.43 and 626.34, 159.98 and 134.39, 96.30 and 82.11) are
# not among the targets, so they stay out; 675.47, 106.50 and 118.25 the maps name. The candles are
# tools/fixtures/maps_daily_dec16.json, Yahoo's daily bars of 1 to 16 Dec.
print("\nthe Friday swing maps of 17 Dec")
_MP = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "maps_daily_dec16.json"))
def mbar(sym, day, k):
    return _MP[sym][k][_MP[sym]['t'].index(day)]
_MAPS = (("QQQ", QQQ_MAP), ("SNDK", SNDK_MAP), ("NVDA", NVDA_MAP))
for _tk, _mp in _MAPS:
    _lv = parse(BOXES, _tk)[2]
    check("%s: the map is one block dated 17 Dec, its %d levels last, unrated, as given, highest first" % (_tk, len(_mp)),
          [v for v, _, _ in _lv][-len(_mp):] == _mp and list(_lv.froms[-len(_mp):]) == ["2026-12-17"] * len(_mp)
          and all(st == 0 for _, st, _ in _lv[-len(_mp):]) and _mp == sorted(_mp, reverse=True)
          and plan2.count("\n%s:\nfrom 2026-12-17\n" % _tk) == 1 and plan1.count("\n%s:\nfrom 2026-12-17\n" % _tk) == 0)
_ZONES = {"QQQ": ((675.47, 677.74), (664, 666), (650, 652), (640, 642)),
          "SNDK": ((103, 106.50), (100, 101.30), (97, 98.50), (92, 93)),
          "NVDA": ((144, 146), (139, 141), (134, 138), (128, 130), (123, 125))}
check("every zone on the three maps goes in by both ends",
      all(a in _mp and b in _mp for _tk, _mp in _MAPS for a, b in _ZONES[_tk]))
check("each map's calls key off the 1H trigger it names, and a zone target stays in words",
      [(tp, dn, tg) for tp, dn, tg, _ in parse(BOXES, "QQQ")[3]][-4:]
      == [(666, False, 670.95), (666, False, "675.47-677.74"), (659, True, "650-652"), (659, True, "640-642")]
      and [(tp, dn, tg) for tp, dn, tg, _ in parse(BOXES, "SNDK")[3]][-4:]
      == [(98.50, False, "100-101.30"), (98.50, False, "103-106.50"), (95, True, "92-93"), (92, True, 87.20)]
      and [(tp, dn, tg) for tp, dn, tg, _ in parse(BOXES, "NVDA")[3]][-4:]
      == [(138, False, "139-141"), (138, False, "144-146"), (132, True, "128-130"), (132, True, "123-125")])
check("NVDA's 118.25, under which the rebound base breaks, names no target, so it is a level and no call",
      118.25 in NVDA_MAP and not any(118.25 in (tp, tg) for tp, _, tg, _ in parse(BOXES, "NVDA")[3]))
check("QQQ: the map's swing is the 3 Dec high 675.47, the 10 Dec high 657.43 and the 15 Dec low 626.34",
      (mbar("QQQ", "2026-12-03", "h"), mbar("QQQ", "2026-12-10", "h"), mbar("QQQ", "2026-12-15", "l"))
      == (675.47, 657.43, 626.34))
check("NVDA: its swing is the 1 Dec high 159.98, the 9 Dec high 134.39 and the 16 Dec low 118.25",
      (mbar("NVDA", "2026-12-01", "h"), mbar("NVDA", "2026-12-09", "h"), mbar("NVDA", "2026-12-16", "l"))
      == (159.98, 134.39, 118.25))
check("SNDK: its swing is the 4 Dec high 106.48, the 10 Dec high 96.30 and the 15 Dec low 82.11",
      (mbar("SNDK", "2026-12-04", "h"), mbar("SNDK", "2026-12-10", "h"), mbar("SNDK", "2026-12-15", "l"))
      == (106.48, 96.30, 82.11))
check("NVDA: 139.12 is the 50% of 159.98 to 118.25, and 144–146 holds its 61.8%, 144.04",
      abs((159.98 + 118.25) / 2 - 139.12) < 0.0051 and round(118.25 + 0.618 * (159.98 - 118.25), 2) == 144.04)
check("SNDK: 101.26 is the 78.6% of 106.48 to 82.11, 4 cents under the first target's top, 101.30",
      round(82.11 + 0.786 * (106.48 - 82.11), 2) == 101.26)

ticker_section("IWM", [266, 260], [(265, True, 260)], 1, "Lots of bearish follow through",
    absent=(264.70,))
check("IWM: the close below 265 fired on 10 Dec at 264.13, and 11 Dec closed under it again at 263.25",
      fires("IWM", 265, True) == ["2026-12-10"] and fbar("IWM", "2026-12-11", "c") == 263.25)

ticker_section("VIX", [31, 28.3, 26, 24, 22.8], [], 0, "Watching for the right shoulder")

# The video's TSLA, META and AMZN levels went into the second box too. TSLA's 352 and AMZN's 239.5 were
# retired on 13 Dec, checked with the MU levels; META's and AMZN's others are checked in their sections.
# What is left is the candles they cite.
check("META: 648.45 is the 11 Nov high, said as both 648.4 and 648.5", fbar("META", "2026-11-11", "h") == 648.45)
check("META: the 50 DMA was 655.27 on 10 Dec, his about 655", sma("META", "2026-12-10", 50) == 655.27)
# winFrom is 30 Nov for every call, so a cross before 10 Dec shows too. META closed under 637 on
# 3 Dec, a week before the video named the level: that arrow predates the call.
check("META: the close below 637 shows a fire on 3 Dec, before the call was made, and none since",
      fires("META", 637, True) == ["2026-12-03"])
check("AMZN: the call under 246.8 has not fired", fires("AMZN", 246.8, True) == [])

# Each block's comment says how Fri 11 Dec traded. Every one of those numbers is a candle.
check("AVGO: 495 is the 3 Jun high and 289.96 the 30 Mar low, as the comment says",
      (fbar("AVGO", "2026-06-03", "h"), fbar("AVGO", "2026-03-30", "l")) == (495.00, 289.96)
      and "the 3 Jun high, 495.00 on the candles" in notes_txt.replace("\n ", " "))
check("AVGO: the week closed 350.80, 2.78 short of 353.58",
      round(353.58 - fbar("AVGO", "2026-12-11", "c"), 2) == 2.78 and "2.78 short of 353.58" in notes_txt.replace("\n ", " "))
# --- the 6 Dec Market Leaders calls and bias, retired 12 Dec ---
ARCH7 = DOCS / 'market_leaders_calls_retired_dec12.txt'
print("\nthe 6 Dec Market Leaders calls, retired 12 Dec")
check("the Market Leaders archive exists", ARCH7.exists())
if ARCH7.exists():
    _a7 = open(ARCH7, encoding='utf-8').read()
    _a7_lines = [l for l in _a7.split("\n") if l.startswith(("bias ", "< ", "> "))]
    _a7_back = [l for l in _a7_lines if l in plan.split("\n")]
    check("50 lines archived, ten biases and 40 calls, and only AMD's restored 514.29 call is in a box",
          len(_a7_lines) == 50 and sum(1 for l in _a7_lines if l.startswith("bias ")) == 10
          and len(_a7_back) == 1 and _a7_back[0].startswith("> 382.61 => 514.29 @1-2w  ")
          and _a7_back[0] in plan1.split("\n"))
    _a7_body = _a7[_a7.index("(MSFT if-then calls"):]
    _a7_n = {tk: len(parse(_a7_body, tk)[3]) for tk in ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AMD")}
    check("they parse back into the calls each ticker had", _a7_n == {"MSFT": 4, "META": 4, "MU": 4, "SPCX": 4,
          "GOOGL": 4, "AMZN": 3, "TSM": 3, "PLTR": 7, "INTC": 3, "AMD": 4})
    check("the plan notes say where they went", "docs/market_leaders_calls_retired_dec12.txt" in notes_txt.replace("\n ", " "))

# --- 23 of the 6 Dec Market Leaders levels, retired 12 Dec ---
# Each was last week's reading of a sloped line or a zone the 12 Dec weekly read again, so the
# chart drew one line twice a few cents or dollars apart. The user said to retire the older
# reading. Archive first, then remove: every line must be in the archive exactly as it stood,
# gone from both boxes, and the 12 Dec reading that took its place must be in the second box.
ARCH8 = DOCS / 'market_leaders_levels_retired_dec12.txt'
RETIRED_PAIRS = {
    "MSFT": [(451.13, 453.14), (448.98, 450.58), (350.55, 350.60)],
    "MU": [(996.38, 992.50)],
    "SPCX": [(139.83, 137.34)],
    "GOOGL": [(335.55, 332.57), (295.14, 292.63), (252.48, 252.95)],
    "AMZN": [(308.41, 309.10), (281.94, 283.59), (238.79, 239.45), (211.84, 212.41), (198.29, 199.43)],
    "TSM": [(456.96, 453.57), (384.22, 384.82), (290.82, 291.48), (191.44, 192.10)],
    "PLTR": [(147.94, 146.89), (109.02, 109.13)],
    "INTC": [(104.37, 102.21), (60.90, 60.12), (58.18, 56.94)],
    "AMD": [(633.46, 630.67)],
}
print("\n23 of the 6 Dec Market Leaders levels, retired 12 Dec")
check("the levels archive exists", ARCH8.exists())
if ARCH8.exists():
    _a8 = open(ARCH8, encoding='utf-8').read()
    _a8_body = _a8[_a8.index("(MSFT. "):]
    _a8_lv = {tk: parse(_a8_body, tk)[2] for tk in RETIRED_PAIRS}
    _a8_lines = [l for l in _a8_body.split("\n") if l[:1].isdigit()]
    check("23 lines archived across nine tickers, every one unrated and with its note",
          len(_a8_lines) == 23 and sum(len(v) for v in _a8_lv.values()) == 23
          and all(st == 0 and tag for v in _a8_lv.values() for _, st, tag in v))
    check("each ticker's archived prices are the ones retired, in the order they stood",
          all([v for v, _, _ in _a8_lv[tk]] == [o for o, _ in prs] for tk, prs in RETIRED_PAIRS.items()))
    check("not one archived line is left in either box",
          not [l for l in _a8_lines if l in plan.split("\n")]
          and all(o not in [v for v, _, _ in parse(BOXES, tk)[2]] for tk, prs in RETIRED_PAIRS.items() for o, _ in prs))
    # MU's 992.50 went with its 12 Dec block on 14 Dec, so it is in docs/mu_weekly_retired_dec14.txt.
    # The 12 Dec readings went with their blocks on 19 Dec, into docs/market_leaders_retired_dec19.txt, and
    # most were read again that day, so they are the was lines of the 19 Dec readings.
    check("the 12 Dec reading of each is in its 19 Dec archive and in neither box, MU's 992.50 in its block's archive",
          all(n in [v for v, _, _ in A19[tk][2]] and n not in [v for v, _, _ in parse(BOXES, tk)[2]]
              for tk, prs in RETIRED_PAIRS.items() if tk != "MU" for _, n in prs)
          and 992.50 not in [v for v, _, _ in parse(plan2, "MU")[2]] and 992.50 in MU_12 and 992.50 in [v for v, _, _ in wsr])
    check("no retired price is a trigger or a target of a call still in a box",
          all(o not in (tp, tg) for tk, prs in RETIRED_PAIRS.items() for o, _ in prs
              for tp, _, tg, _ in parse(BOXES, tk)[3]))
    _a8_wide = max((abs(n - o) / o, tk, o, n) for tk, prs in RETIRED_PAIRS.items() for o, n in prs)
    print("    widest pair: %s %.2f and %.2f, %.2f%% apart" % (_a8_wide[1], _a8_wide[2], _a8_wide[3], _a8_wide[0] * 100))
    check("no pair is more than 2.5 percent apart, the widest INTC's 58.18 and 56.94",
          _a8_wide[0] < 0.025 and _a8_wide[1:] == ("INTC", 58.18, 56.94))
    _amd = [v for v, _, _ in parse(plan1, "AMD")[2]]
    check("AMD's 382.61 and 514.29 stay, under the restored call, and the archive says so",
          382.61 in _amd and 514.29 in _amd and "382.61 and 514.29" in _a8 and "NOT retired" in _a8)
    check("the plan notes say where they went", "docs/market_leaders_levels_retired_dec12.txt" in notes_txt.replace("\n ", " "))

# AVGO's plan comments are in the archive since 12 Dec; what they say is still checked there.
_said = (plan2 + "\n" + notes_txt + "\n" + _a6).replace("\n ", " ")
check("AVGO: the Nov highs in the comment are the candles', 369.82 on 12 Nov and 369.26 on 19 Nov",
      (fbar("AVGO", "2026-11-12", "h"), fbar("AVGO", "2026-11-19", "h")) == (369.82, 369.26)
      and "369.82 on 12 Nov" in _said and "369.26 on 19 Nov" in _said)
# AVGO's 12 Dec plan is read off the fib layer, so every fib it quotes is what the layer drew at
# the 11 Dec close, every swing it names is a candle, and the fires it reports are the closes'.
_avb = FB["AVGO"]
_avi = len(_avb['c']) - 1
_avr, _avm = _fc.recent_leg(_avb, _avi), _fc.major_leg(_avb, _avi)
_avz = _fc.zigzag(_avb, _fc.REV_MAJOR)[_avi]
_avd = lambda k: _avb['t'][k]
check("AVGO: the recent ladder is 278.00 on 25 Nov to 353.22 on 11 Dec, still rising",
      (_avr[0], _avd(_avr[1]), _avr[2], _avd(_avr[3])) == (278.00, "2026-11-25", 353.22, "2026-12-11")
      and _fc.zigzag(_avb, _fc.REV_RECENT)[_avi]['up'])
check("AVGO: the major ladder is 289.96 on 30 Mar to 495.00 on 3 Jun, the decline from it at 278.00",
      (_avm[0], _avd(_avm[1]), _avm[2], _avd(_avm[3])) == (289.96, "2026-03-30", 495.00, "2026-06-03")
      and not _avz['up'] and _avz['ext'] == 278.00)
check("AVGO: the fibs quoted are the ladders', recent 0.236 335.47, 0.382 324.49, 0.618 306.73, 0.786 294.10",
      [fib_at(278.00, 353.22, r) for r in (0.236, 0.382, 0.618, 0.786)] == [335.47, 324.49, 306.73, 294.10])
check("AVGO: and major 0.786 333.84, 0.618 368.29, 0.5 392.48, 0.382 416.67",
      [fib_at(289.96, 495.00, r) for r in (0.786, 0.618, 0.5, 0.382)] == [333.84, 368.29, 392.48, 416.67])
check("AVGO: ATR 19.28 at the close, so ~374 confirms 278.00 as a major low",
      round(_fc.atr14(_avb)[_avi], 2) == 19.28 and round(_avz['turn']) == 374
      and "ATR 19.28" in _said and "a rise to ~374 confirms 278.00 as a major low" in _said)
check("AVGO: the swings in the comment are candles, highs 432.73, 380.84, 369.82, lows 278.00 and 300.75",
      (fbar("AVGO", "2026-08-10", "h"), fbar("AVGO", "2026-10-06", "h"), fbar("AVGO", "2026-11-12", "h"),
       fbar("AVGO", "2026-11-25", "l"), fbar("AVGO", "2026-12-07", "l")) == (432.73, 380.84, 369.82, 278.00, 300.75)
      and "432.73 on 10 Aug, 380.84 on 6 Oct & 369.82 on 12 Nov" in _said
      and "a higher low at 300.75 on 7 Dec" in _said)
check("AVGO: the close is 19 short of 370",
      round(370 - fbar("AVGO", "2026-12-11", "c")) == 19 and "19 short of 370" in _said)
check("AVGO: the ▲ 335 fired 1 Dec and 11 Dec, the ▼ 326 on 4 Dec, and nothing else has",
      fires("AVGO", 335, False) == ["2026-12-01", "2026-12-11"] and fires("AVGO", 326, True) == ["2026-12-04"]
      and all(fires("AVGO", tp, False) == [] for tp in (370, 392))
      and "▲ 335 fired on 1 Dec & was stopped by the ▼ 326 on 4 Dec, & fired again on 11 Dec" in _said)
for sym in ("SPY", "QQQ", "NVDA", "IWM", "VIX", "TSLA", "AMZN", "AVGO"):
    l, h, c = (fbar(sym, "2026-12-11", k) for k in ("l", "h", "c"))
    pat = r"Fri 11 Dec(?:, the day after,)? traded %.2f(?: to |–)%.2f & closed %.2f" % (l, h, c)
    check("%s: the comment's Fri 11 Dec range and close are the candle's, %.2f to %.2f, closed %.2f" % (sym, l, h, c),
          re.search(pat, _said) is not None)
check("META: the comment's Fri 11 Dec open and close are the candle's, 668.05 and 687.34",
      "Fri 11 Dec opened %.2f & closed %.2f" % (fbar("META", "2026-12-11", "o"), fbar("META", "2026-12-11", "c")) in _said)

# --- the VWAP and volume profile, added 12 Dec on request ---
print("\nVWAP and volume profile (tools/vp-check.py)")
_vspec = importlib.util.spec_from_file_location("vp_check", pathlib.Path(__file__).resolve().parent / "vp-check.py")
_vc = importlib.util.module_from_spec(_vspec)
_vspec.loader.exec_module(_vc)
check("tools/vp-check.py passes: the profile and the band hold to their definition", _vc.run())
check("the VWAP has its own switch and is on by default", re.search(r'showVwap\s*=\s*input\.bool\(true,', src) is not None)
check("the profile has its own switch and is on by default", re.search(r'showVp\s*=\s*input\.bool\(true,', src) is not None)
check("the previous period draws dashed", 'vpMark(p, x1, nm, vpMeans(k, true), vpPrvCol, k == 1 ? 2 : 1, line.style_dashed, pkPx, pkQ, foldD)' in src)
check("the current period draws solid", 'vpMark(p, x0, nm, vpMeans(k, false), k == 1 ? pocCol : vaCol, k == 1 ? 2 : 1, line.style_solid, pkPx, pkQ, foldD)' in src)
check("the layer is not gated to the plan's tickers, only to the bars it draws from",
      re.search(r'if showVp and vpFits and time >= vpFrom\n', src) is not None)
check("it is drawn after the pasted lines and before the labels go out",
      src.index('array<float> pkPx = array.new<float>()') < src.index('[cPoc, cVah, cVal, cBot, cStp] = vpCalc(') < src.index('emitTags(xr, math.max(rowH, syminfo.mintick))'))
_dm = _vc.month_of("AVGO", "2026-12"); _nm = _vc.month_of("AVGO", "2026-11")
_dp = _vc.vp_calc(_dm[0], _dm[1], _dm[3]); _np = _vc.vp_calc(_nm[0], _nm[1], _nm[3])
_six = [round(x, 2) for x in (_dp[1], _dp[0], _dp[2], _np[1], _np[0], _np[2])]
check("AVGO daily at the 11 Dec close: VAH 340.63, POC 312.82, VAL 300.75, and November's 356.97, 332.17, 303.71",
      _six == [340.63, 312.82, 300.75, 356.97, 332.17, 303.71])
check("none of the six is within 0.10 daily ATR, 1.93, of a pasted AVGO line, so all six draw",
      all(min(abs(x - p) for p in AVGO_PLAN) > 0.10 * 19.28 for x in _six))

# The swing-anchored VWAPs start at the major zigzag's high and its latest low. On AVGO's daily
# chart that is the 495.00 of 3 Jun and, the leg down not yet confirmed as over, the 278.00 of 25 Nov.
check("the swing-anchored VWAPs have their own switch and are on by default", re.search(r'showSw\s*=\s*input\.bool\(true,', src) is not None)
check("AVGO's anchors are the major zigzag's: the 495.00 high of 3 Jun and the running 278.00 low of 25 Nov",
      (_avz['hi'], _avd(_avz['hi_i'])) == (495.0, "2026-06-03") and not _avz['up']
      and (_avz['ext'], _avd(_avz['ext_i'])) == (278.0, "2026-11-25"))
_sd = _vc.BARS["AVGO_D"]
check("the volume fixture's daily bars are the fib fixture's, to the cent",
      all((h, l, c) == (fbar("AVGO", t, "h"), fbar("AVGO", t, "l"), fbar("AVGO", t, "c")) for t, h, l, c in zip(_sd['t'], _sd['h'], _sd['l'], _sd['c'])))
_sp, _sv = _vc.running_sums(_sd['h'], _sd['l'], _sd['c'], _sd['v'])
_sw = [round(_vc.av_at(_sp, _sv, _sd['t'].index(d), len(_sd['t']) - 1), 2) for d in ("2026-06-03", "2026-11-25")]
check("AVGO at the 11 Dec close: 361.85 from the high, 324.22 from the low", _sw == [361.85, 324.22])
check("the VWAP from the low sits 1.78 under the plan's 326 ✕ and beside the recent 0.382, 324.49",
      round(326 - _sw[1], 2) == 1.78 and abs(_sw[1] - 324.49) < 0.5)
check("the VWAP from the high sits under the plan's 370 breakout, 8.15 below it", round(370 - _sw[0], 2) == 8.15)

# --- the Fibonacci layer the Pine draws from each chart's own swings ---
print("\nFibonacci layer (tools/fib-check.py)")
check("tools/fib-check.py passes: the layer rebuilds his QQQ, TSLA and NVDA ladders and holds still",
      _fc.run())
check("the layer has its own switch and is on by default", re.search(r'showFib\s*=\s*input\.bool\(true,', src) is not None)
for name, val in (("fibRecent", _fc.RECENT),):
    mm = re.search(r'%s\s*=\s*input\.int\((\d+)' % name, src)
    check("the Pine's %s is the %d the port checks" % (name, val), bool(mm) and int(mm.group(1)) == val)
for name, val in (("fibRev", _fc.REV_RECENT), ("fibMajRev", _fc.REV_MAJOR), ("fibConf", _fc.CONF_ATR)):
    mm = re.search(r'%s\s*=\s*input\.float\(([\d.]+)' % name, src)
    check("the Pine's %s is the %g the port checks" % (name, val), bool(mm) and float(mm.group(1)) == val)
_fr = re.search(r'FIB_R\s*=\s*array\.from\(([^)]*)\)', src)
check("the Pine's ratios are the port's", bool(_fr) and [float(x) for x in _fr.group(1).split(",")] == [float(r) for r in _fc.RATIOS])
# The swings are kept in var state, so fibZig has to run on every bar: called at the top level, once
# per ladder, never inside the last-bar block. It judges closed bars only.
check("fibZig runs on every bar at the top level, once for each ladder",
      re.search(r'^\[zrLo, zrLoB, zrLoT, zrHi, zrHiB, zrHiT, zrLw, zrLwB, zrLwT\] = fibZig\(fibRev, fibUnit, fibBarOn\)$', src, re.M) is not None
      and re.search(r'^\[zmLo, zmLoB, zmLoT, zmHi, zmHiB, zmHiT, zmLw, zmLwB, zmLwT\] = fibZig\(fibMajRev, fibUnit, fibBarOn\)$', src, re.M) is not None
      and src.count("fibZig(") == 3)
_zb = src[src.index("fibZig(float rev, float unit, bool on) =>"):src.index("[zrLo, zrLoB")]
check("it moves a swing only on a closed bar, with the turn in ATR, and the windows are gone",
      "if barstate.isconfirmed and not na(unit) and on" in _zb and "float zR = rev * unit" in _zb
      and "fibSwLen" not in src and "fibMajLen" not in src and "fibMinAtr" not in src)
check("the ATR is the chart's own, or with larger chunks and fastFib on the day's as of the day before",
      "bool  fibFast = isFast and chunky and fastFib" in _zb and "float fibUnit = fibFast ? dA1 : fibAtr" in _zb
      and "float fibAtr  = fibRthOnly ? rthA : atrv" in _zb
      and "float fibConfD = fibConf * (fibFast and not na(dA1) ? dA1 : fibAtr)" in src
      and src.count("fibConfD") == 2)
# 17 Dec, on request: with extended hours on the chart the pre- and post-market bars made swings of
# their own. tools/fast-check.py replays TSLA's 5m with extended hours against the regular-hours chart.
check("with extended hours shown, under 1D, the swings skip the bars outside the regular session, unless fibRth is off",
      re.search(r'^fibRth    = input\.bool\(true, ', src, re.M) is not None
      and "bool  fibRthOnly = fibRth and dayUnder and syminfo.session == session.extended" in _zb
      and "bool  fibBarOn   = not fibRthOnly or session.ismarket" in _zb)
check("and a turn is counted in ta.atr(14) kept on the regular bars alone, as the port keeps it",
      "if fibRthOnly and session.ismarket\n"
      "    float rtr = na(rthC1) ? high - low : math.max(high - low, math.abs(high - rthC1), math.abs(low - rthC1))\n"
      "    rthN += 1\n    if rthN <= 14\n        rthSum += rtr\n        rthA := rthN == 14 ? rthSum / 14 : na\n"
      "    else\n        rthA := (rthA * 13 + rtr) / 14\n    rthC1 := close\n" in _zb
      and "var float rthA   = na" in _zb and "var float rthSum = 0.0" in _zb and "var int   rthN   = 0" in _zb)

# --- fast charts: steadier trendlines and larger chunks (17 Dec) ---
# Asked for on 17 Dec: the trendlines on the 5- and 15-minute charts came and went, and MU's levels sat
# every $2 to $3 where larger chunks are wanted. tools/fast-check.py replays the three rules on the bars
# to the 16 Dec close; these hold the Pine to what it replays. The same day the larger chunks were
# taken back everywhere but MU: they hold on the tickers in fastSyms alone, and every other chart
# draws its levels as before. The trendline rules hold on every chart.
print("\nFast charts (tools/fast-check.py)")
_kspec = importlib.util.spec_from_file_location("fast_check", pathlib.Path(__file__).resolve().parent / "fast-check.py")
_kc = importlib.util.module_from_spec(_kspec)
_kspec.loader.exec_module(_kc)
check("tools/fast-check.py passes: steadier trendlines, and on MU the daily chart's ladders and lines 0.15 daily ATR apart",
      _kc.run())
for name, val, kind in (("pivLen", _kc.PIV, "int"), ("tlLook", _kc.LOOK, "int"), ("tlTol", _kc.TOL, "float"),
                        ("tlTouch", _kc.TOUCH, "float"), ("tlMaxD", _kc.MAXD, "float"), ("tlMaxDd", _kc.MAXDD, "float"),
                        ("fastMin", _kc.FAST_MIN, "int"), ("fastGap", _kc.FAST_GAP, "float"),
                        ("tlFbLen", _kc.FB_LEN, "int"), ("tlFbFar", _kc.FB_FAR, "float")):
    mm = re.search(r'^%s\s*=\s*input\.%s\(([\d.]+)' % (name, kind), src, re.M)
    check("the Pine's %s is the %g the port replays" % (name, val), bool(mm) and float(mm.group(1)) == val)
check("SCANCAP is the %d bars the port checks back" % _kc.CAP, re.search(r'const int\s+SCANCAP = %d\b' % _kc.CAP, src) is not None)
check("fastFib is on by default", re.search(r'^fastFib = input\.bool\(true,', src, re.M) is not None)
check("the larger chunks are on %s alone by default, as the port replays" % ", ".join(_kc.FAST_SYMS),
      re.search(r'^fastSyms = input\.string\("%s",' % ",".join(_kc.FAST_SYMS), src, re.M) is not None)
_tb = src[src.index("tlHolds(float x1"):src.index("var array<float> resOut")]
check("a trendline: closed bars only, the line drawn kept while it holds, three anchors",
      "int   kEnd  = barstate.isconfirmed ? bar_index : bar_index - 1" in _tb
      and "if had and tlHolds(hx, hy, hs, isHigh, tol, far, kEnd)" in _tb
      and "bestT := tlTouches(px, bx, hx, hy, hs, tTol)" in _tb
      and "for jj = 0 to anchors - 1\n" in _tb and "if n >= 2 and anchors > 0 and" in _tb and "if tc > bestT" in _tb
      and "for jj = 0 to 1" not in src and "for jj = 0 to 2" not in src)
check("and in play within tlMaxD of the chart's ATR or, under 1D, tlMaxDd of the day's, whichever is wider",
      "float tlFar = math.max(atrv * tlMaxD, dayUnder and not na(dA1) ? dA1 * tlMaxDd : 0.0)" in src
      and "findTl(phPx, phBx, true, atrv, tlFar, resOut, 3)" in src and "findTl(plPx, plBx, false, atrv, tlFar, supOut, 3)" in src
      and "if ok and math.abs(y1 + sl * (bar_index - x1) - close) > far" in _tb)
# 22 Dec, asked for on NVDA's 5 and 15 minute charts: where no trendline holds on a side of a fast
# chart, one through the nearer swings. tools/fast-check.py replays it; these hold the Pine to it.
_fb = src[src.index("fbFind(array<float> px"):src.index("float sFbNow")]
check("the fallback is on by default, on a fast chart alone, with the trendlines' own switches, anchored on %d swings"
      % _kc.FB_ANCH,
      re.search(r'^tlFb    = input\.bool\(true,', src, re.M) is not None
      and "bool fbOn = tlFb and isFast and showTl and tlOn" in src
      and re.search(r'const int\s+FB_ANCH = %d\b' % _kc.FB_ANCH, src) is not None
      and "float fph = ta.pivothigh(high, tlFbLen, tlFbLen)" in src and "float fpl = ta.pivotlow(low, tlFbLen, tlFbLen)" in src)
check("it searches only a side with no trendline, within the usual reach first and tlFbFar daily ATR after, on the last bar",
      "float tlFarW = math.max(tlFar, not na(dA1) ? dA1 * tlFbFar : 0.0)" in src
      and "findTl(px, bx, isHigh, atrv, tlFar, nr, FB_ANCH)" in _fb and "findTl(px, bx, isHigh, atrv, tlFarW, wd, FB_ANCH)" in _fb
      and _fb.index("tlFar, nr, FB_ANCH") < _fb.index("tlFarW, wd, FB_ANCH")
      and "    if has\n        nr.set(4, 0.0)\n        wd.set(4, 0.0)\n" in _fb
      and "if fbOn and barstate.islast\n    rFb := fbFind(fhPx, fhBx, true, rHas, resNr, resWd)\n    sFb := fbFind(flPx, flBx, false, sHas, supNr, supWd)" in _fb)
check("drawn thinner than a trendline, tagged R near and S near, its channel off the other side's near swings",
      'addLine(int(x1), y1, xr, yr, c, 1, line.style_solid)' in src
      and 'tlDraw(rFbL, true, "  R near", resCol, flPx, flBx)' in src and 'tlDraw(sFbL, false, "  S near", supCol, fhPx, fhBx)' in src
      and "if showTl and rFb > 0" in src and "if showTl and sFb > 0" in src)
check("the break marks and alerts stay on the trendline proper; the dashboard names a fallback line near swings",
      "bool brkUp = markBrk and not na(rNow) and not na(rNow[1])" in src
      and 'float  rD   = na(rNow) ? rFbNow : rNow' in src and '(na(rNow) ? ", near swings" : "")' in src
      and src.count("dTip(dash, 8, NEAR_SAYS)") == 1 and src.count("dTip(dash, 1, NEAR_SAYS)") == 1)
# 17 Dec, reported from the chart: "The requested historical offset (695) is beyond the historical
# buffer's limit (694)", at addLine from vpMark, the previous day's value area begun 695 bars back.
check("a drawing never starts further back than the 5000 bars of time kept: addLine stops at 4999, on its own line",
      "\nmax_bars_back(time, 5000)\n" in src
      and "    int   xa = math.max(x1, bar_index - 4999)\n    float ya = xa == x1 or x2 == x1 ? y1 : y1 + (y2 - y1) * (xa - x1) / (x2 - x1)\n    dLines.push(line.new(xa, ya, x2, y2," in src
      and len(re.findall(r'(?<![\w.])line\.new\(', src)) == 3 and src.count("box.new(") == 3
      and "int   hx   = math.max(vcB, bar_index - 4999)" in src and "for i = math.max(ancB, bar_index - 4999) to bar_index" in src
      and "        int   mX0  = bar_index\n        for i = 0 to math.min(bar_index, 4999)\n" in src)
check("a close up through a trendline is marked green under the bar, a close down red over it, as the trigger arrows are",
      'plotshape(brkUp, "Close above the resistance trendline", shape.triangleup, location.belowbar, color = supCol,' in src
      and 'plotshape(brkDn, "Close below the support trendline", shape.triangledown, location.abovebar, color = resCol,' in src
      and 'textcolor = offSide(dn) ? color.gray : dn ? resCol : supCol' in src)
check("the daily bars are read before the trendlines, and dA1 is the day before's ATR",
      src.index("dPack() =>") < src.index("tlHolds(float x1") and src.count("request.security(syminfo.tickerid, \"1D\", dPack()") == 1
      and "[dC, dC1, dC2, dA, dA1, dT, dT1, dH, dH1, dL, dL1] = request.security" in src)
check("a fast chart is one under fastMin, and its lines fold only on a ticker in fastSyms and when fastGap is above 0",
      "bool isFast   = timeframe.in_seconds(timeframe.period) < fastMin * 60" in src
      and 'bool chunky   = str.contains("," + str.replace_all(str.upper(fastSyms), " ", "") + ",", "," + str.upper(syminfo.ticker) + ",")' in src
      and "bool fastFold = isFast and chunky and fastGap > 0" in src)
check("every level rule of 17 Dec reads fastFold or fibFast, and both need the ticker in fastSyms; the trendline\n"
      "        fallback of 22 Dec reads isFast itself, since the trendline rules hold on every ticker",
      all(sum(ln.count(w) for ln in src.split("\n") if not ln.lstrip().startswith("//")) == n
          for w, n in (("isFast", 4), ("chunky", 3), ("fastSyms", 2)))
      and "bool fbOn = tlFb and isFast and showTl and tlOn" in src)
check("the fold distance: fibConf daily ATR, or on a fast chart fastGap if wider",
      "float foldD = (fastFold ? math.max(fibConf, fastGap) : fibConf) * (na(dAtrL) ? atrv : dAtrL)" in src
      and src.count("float foldD =") == 1)
check("every computed line looks for a line to fold onto, and a drawn one takes folds on a fast chart only",
      src.count("foldOn(") == 8 and src.count("foldKeep(") == 7
      and "foldKeep(float p) =>\n    if fastFold\n        pkPx.push(p)\n        pkQ.push(qPx.size() - 1)" in src)
check("pasted lines are drawn whatever lies near them, and the fold targets are cleared on each last bar",
      src.count("pkPx.push(") == 5 and "    pkPx.clear()\n    pkQ.clear()\n" in src)
check("on a fast chart a folded level carries its own price",
      src.count('(fastFold ? " " + str.tostring(p, format.mintick) : "")') == 2
      and 'foldTag(pkQ.get(on), "VWAP " + vpWord + " " + str.tostring(vwMid, format.mintick), vwTip)' in src
      and 'foldTag(pkQ.get(on), "AVWAP " + nm + " " + str.tostring(avNow, format.mintick), avTip)' in src)
# The swing map of 17 Dec: its rule is ported and checked in fib-check.py. Here, that the Pine reads it
# off the daily bars a day back, as it reads dA1, so a day still trading cannot move it.
check("the swing map reads the daily swings as of the day before, the one before the running one where price has not "
      "given back 23.6% of it, and draws only on charts of 1D and under",
      "    [zp, zpT, zs, zsT, ze, zeT] = mapZig(rev)\n    [zp[1], zpT[1], zs[1], zsT[1], ze[1], zeT[1]]\n" in src
      and '[mpP, mpPT, mpS, mpST, mpE, mpET] = request.security(syminfo.tickerid, "1D", mapPack(mapRev), lookahead = barmerge.lookahead_on)' in src
      and "bool  mPrev = not na(mpP) and (mpE - close) / (mpE - mpS) < 0.236 and (close - mpP) * (close - mpS) < 0" in src
      and "if showMap and not dHigher and not na(mpS) and not na(dA1) and dA1 > 0" in src
      and "float mBd  = mapBand * dA1" in src)
check("it comes after the Fibonacci lines and before the VWAP and profile, and a level is named on a pasted line, "
      "else a Fibonacci line drawn, with its price",
      src.index("// ── Fibonacci: two ladders") < src.index("// ── The swing map: the decision zone")
      < src.index("// ── VWAP and the volume profile: this period's levels")
      and "int    on = foldOn(p, pkPx, j < 0 ? math.max(foldD, mBd) : foldD)" in src
      and "int onF = foldOn(p, fbPx, j < 0 ? math.max(foldD, mBd) : foldD)" in src
      and 'foldTag(oq, nm + " " + str.tostring(p, format.mintick), nm + " " + str.tostring(p, format.mintick))' in src)
_vo = src[src.index("// ── VWAP and the volume profile: this period's levels"):src.index("// ── Swing-anchored VWAPs")]
check("the order the port replays with larger chunks: Fibonacci, the POC before the value area's edges, the previous session's, the VWAP last",
      src.index("// ── Fibonacci: two ladders") < src.index("// ── VWAP and the volume profile: this period's levels")
      and _vo.count("int    k  = not fastFold ? kk : kk == 0 ? 1 : kk == 1 ? 0 : 2") == 2
      and _vo.index("vpMark(p, x1,") < _vo.index("if fastFold and vwOn and not na(vwMid)"))
check("and without them the order before 17 Dec: the VWAP's stub first, then VAH, POC and VAL",
      _vo.index("if not fastFold\n                vwStub(vwMid, vpWord, vwTip)") < _vo.index("        if showVp")
      and _vo.count("vwStub(vwMid, vpWord, vwTip)") == 2
      and "vwStub(float p, string word, string tip) =>\n    addLine(bar_index, p, xr, p, color.new(vwCol, 40), 1, line.style_dotted)\n    addTag(p, \"  VWAP \" + word, vwCol)\n    setTip(tip)" in src)

# --- colours: bull case above, bear case below ---
# Asked for on 11 Dec: the levels the video calls bearish, under the breakdown, red, and the bullish
# ones, what a bounce has to recapture, green, on every chart. One rule, levCol() in the Pine, colours
# the pasted levels, the triggers and the Fibonacci lines: under the close red, at or above it green.
# The setting Level colours turns it back to red resistance above and green support below.
print("\ncolours")
_lc = re.search(r'levCol\(float v\) =>\n    bool above = v >= close\n    colMode == CM_BB \? \(above \? bullCol : bearCol\) : \(above \? bearCol : bullCol\)', src)
check("levCol: at or above the close is bullish, under it bearish, and the other mode swaps them", _lc is not None)
# A block can say which side the report favours, "prefer up" or "prefer down" (27 Dec, at the owner's
# word: "mark preferred direction he mentions on stocks in color, and opposite direction in gray").
# The preferred side's triggers and arrows keep their colours; the other side's draw gray, say why on
# hover, and the dashboard's bias row leads with the side, in its colour.
_pf = _swp.parse("ZZZ:\nfrom 2026-12-26\nprefer up\n> 10 => 12 @1-2w  up\n< 9 => 7  down", "ZZZ")[3]
_pn = _swp.parse("ZZZ:\nprefer down\n< 9 => 7  down", "ZZZ")[3]
_p0 = _swp.parse("ZZZ:\nprefer sideways\n< 9 => 7  down", "ZZZ")[3]
check("a prefer line sets the side: up 1, down -1, a word that is neither nothing, and it is no call or level",
      (_pf.prefer, _pn.prefer, _p0.prefer) == (1, -1, 0) and len(_pf) == 2
      and not _swp.parse("ZZZ:\nprefer up\n", "ZZZ")[2])
check("with prefer up a ▼ call is off side and a ▲ call is not; with no prefer line nothing is",
      _swp.off_side(_pf, True) and not _swp.off_side(_pf, False) and _swp.off_side(_pn, False)
      and not _swp.off_side(_p0, True) and not _swp.off_side(_p0, False))
check("the Pine reads it the same way and draws the off side's triggers and arrows gray, with the reason on hover",
      'else if str.startswith(str.lower(lead), "prefer ")' in src
      and 'prefDir := str.startswith(pw, "up") ? 1 : str.startswith(pw, "down") ? -1 : prefDir' in src
      and "offSide(bool dn) =>\n    prefDir != 0 and (dn ? prefDir > 0 : prefDir < 0)" in src
      and src.count("offSide(dn)") == 3
      and '(offSide(dn) ? "\\n\\nGray: the report prefers " + (dn ? "▲" : "▼") + "." : "")' in src)
check("the dashboard's bias row leads with the preferred side, in its colour",
      'dRow(dash, 1, "bias", (prefDir > 0 ? "prefers ▲. " : prefDir < 0 ? "prefers ▼. " : "")' in src
      and 'prefDir > 0 ? bullCol : prefDir < 0 ? bearCol : biasTxt == "" ? color.gray : trigCol)' in src)

check("it defaults to bull above, bear below, red bearish and green bullish",
      re.search(r'colMode\s*=\s*input\.string\(CM_BB,', src) is not None
      and re.search(r'bullCol\s*=\s*input\.color\(#26a69a,', src) is not None
      and re.search(r'bearCol\s*=\s*input\.color\(#ef5350,', src) is not None)
check("the pasted levels, the triggers, the Fibonacci lines and the swing map's targets all take it",
      "color c     = levCol(v)" in src and "color tc = offSide(dn) ? color.gray : levCol(tp)" in src and "color c = levCol(p)" in src
      and "color  c  = j < 0 ? trigCol : levCol(p)" in src and src.count("levCol(") == 5)
check("no ladder colours are left: a fib line's colour says which side it is on, its tag which ladder",
      "fibMajCol" not in src and "fibSwCol" not in src)

def colours(tk, close):
    """(price, kind, colour) for every line levCol draws on tk's chart, highest first."""
    _, _, lv, rr, _ = parse(BOXES, tk)
    trig = {tp for tp, _, _, _ in rr}
    out = [(v, "level", "green" if v >= close else "red") for v, _, _ in lv if v not in trig]
    seen = set()
    for tp, dn, _, _ in rr:
        if (tp, dn) not in seen:
            seen.add((tp, dn))
            out.append((tp, "▼ trigger" if dn else "▲ trigger", "green" if tp >= close else "red"))
    return sorted(out, key=lambda r: -r[0])
for sym in ("SPY", "QQQ", "NVDA", "IWM", "VIX", "TSLA", "META", "AMZN"):
    c = fbar(sym, "2026-12-11", "c")
    cs = colours(sym, c)
    g = ", ".join("%g%s" % (v, "▲" if "▲" in k else "▼" if "▼" in k else "") for v, k, col in cs if col == "green")
    r = ", ".join("%g%s" % (v, "▲" if "▲" in k else "▼" if "▼" in k else "") for v, k, col in cs if col == "red")
    print("    %-5s close %-7g green %s\n          %-13s red   %s" % (sym, c, g or "-", "", r or "-"))
_col = lambda sym: {v: col for v, _, col in colours(sym, fbar(sym, "2026-12-11", "c"))}
_s, _n, _i = _col("SPY"), _col("NVDA"), _col("IWM")
check("SPY at Friday's close: under the 702.38 breakdown, 701, 699 and 687.63 are red; 696.49 draws no line\n"
      "        since its call was retired on 22 Dec, the 702.38 trigger naming it as its target",
      all(_s[v] == "red" for v in (702.38, 701, 699, 687.63)) and 696.49 not in _s)
check("SPY: 708.95, 708.87, 713.97 and the lost 725.55, 729.10, 732.71, the bull case, are green",
      all(_s[v] == "green" for v in (708.95, 708.87, 713.97, 725.55, 729.10, 732.71)))
# Until 17 Dec this read the video's 129, 131, 133 and 134.5 green and 124.5 and 113.4 red. They went with
# its block, and the map's lines take the same rule.
check("NVDA at the 11 Dec close, 127.53: the map's 128 and every line above it green; 125, 123 and 118.25 red",
      all(_n[v] == "green" for v in NVDA_MAP if v >= 128) and all(_n[v] == "red" for v in (125, 123, 118.25)))
check("IWM: 265, lost on 10 Dec, and 266 are green, to recapture; 260 under them red",
      _i[265] == "green" and _i[266] == "green" and _i[260] == "red")

# --- the time each call gives itself, from its @ tag ---
# Entered from the words of each call. A tag that does not parse draws nothing in the Pine rather
# than a wrong box, so the danger is a silent typo: every tag must come back as a window, and the
# window must be the one the words say. Calls that name no time carry no tag.
print("\ntime windows")
WINDOWS = {
    "TSLA":  {(397.30, False): "3–5 d", (382.29, True): "1–3 d", (367.51, True): "3–5 d", (351.72, False): "3–5 wk",
              (351.72, True, 297.38): "2–3 wk", (351.72, True, 266.70): "1–2 mo", (440.22, False, 498.83): "≤2 mo",
              (440.22, False, "550s"): "3–5 mo"},
    "MSFT":  {(453.76, False): "3–5 wk", (505.49, False): "3–5 wk", (453.76, True, 428.40): "1–3 wk",
              (453.76, True, 398.01): "≤2 mo", (453.76, True, 350.66): "2–3 mo"},
    "META":  {(679.60, False): "3–5 wk", (809.73, False): "2–3 mo", (679.60, True): "2–3 mo"},
    "MU":    {(720.69, False): "by 31 Jan", (684.39, True): "3–5 wk"},
    "SPCX":  {(146.57, False): "by 31 Jan", (146.57, True): "3–5 d", (132.37, True): "3–5 wk"},
    "GOOGL": {(296.46, False): "3–5 wk", (326.61, False): "≤6 mo"},
    "AMZN":  {(262.48, False): "by 31 Jan", (292.37, False): ""},
    "TSM":   {(318.48, False): "2–5 wk", (318.48, True): "≤1 wk", (385.43, False): "1–2 mo"},
    "PLTR":  {(209.58, False, 231.74): "2–3 wk", (209.58, False, 259.65): "2–3 mo", (202, True): "3–5 wk"},
    "INTC":  {(66.75, False): "1–2 mo"},
    "AMD":   {(382.61, False): "1–2 wk", (530.10, False, 625.11): "2–3 wk", (530.10, False, 721.70): "2–3 mo"},
    "AVGO":  {(382.96, False, 495): "2–3 mo", (382.96, False, 544.38): "3–5 mo", (382.96, True): "1–2 wk",
              (345.74, True, 251.88): "by 28 Feb"},
}
ntag = 0
for tk, want in WINDOWS.items():
    rr = parse(BOXES, tk)[3]
    got = {}
    for (tp, dn, tg, note), win, tag in zip(rr, rr.wins, rr.tags):
        if tag:
            ntag += 1
            check("%s %s %s: the tag @%s parses" % (tk, "<" if dn else ">", tp, tag), win[3] != "")
        check("%s %s %s: no @ left in the note" % (tk, "<" if dn else ">", tp), "@" not in note)
        key3, key2 = (tp, dn, tg), (tp, dn)
        exp = want.get(key3, want.get(key2, "")) if key3 in want or not any(
            k[:2] == key2 and len(k) == 3 for k in want) else want.get(key3, "")
        check("%s %s %s => %s: %s" % (tk, "<" if dn else ">", tp, tg, exp or "no time named"),
              win[3] == exp)
# 38 until 13 Dec, when TSLA's nine tagged calls of 11 Dec gave way to the 14 Dec block's eight:
# its > 376.79 => 397.30 names no time of its own, only "a few more days" after a midweek close.
# 37 until 14 Dec, when AVGO's 12 Dec block went with its two, > 390.43 for 495 and the 550s, and
# then 35 until MU's went the same day with its one, > 752.30 for 992.50 by 31 Jan. 34 until 15 Dec,
# when TSLA's 14 Dec block, eight tagged, gave way to the 15 Dec review's eleven, every call timed.
# 37 until 16 Dec, when the 16 Dec review's nine came in, eight timed: its > 397.30 for a retest of
# 420.17-435.58 names no time, only where it could top out, through Jan, perhaps Q1. Still 34 from
# 17 Dec, the 17 Dec review's nine with eight timed: its > 397.30 for 420.17-435.58 again names none.
# 30 from 19 Dec, when the Market Leaders weekly of 19 Dec replaced the 12 Dec blocks and AVGO's 14 Dec
# update: TSLA's eight, AMD's restored 6 Dec call, and 21 of the 19 Dec block's 28 calls. The seven
# without a time name none: MSFT > 457.30 for 505.49, META > 807.59 for 1000 and < 679.60 for 547.84
# (the two to three months are for bottom picking it), AMZN > 262.48 for 309.78 and < 240.12 for 200-212,
# TSM > 318.48 for the mid 380s, and AVGO < 348.07 for 289.96, "within several weeks". 26 from 21 Dec,
# when TSLA's 17 Dec block went with its eight for the 21 Dec block's four, every call timed. 28 from
# 22 Dec, when the 23 Dec TSLA report's six replaced those four, every call timed again. SPY's call below
# 696.49, retired the same day, named no time. 29 from 24 Dec, when the 24 Dec review's seven replaced the
# six, every call timed, the new one below 382.29 by a date, Tue 29 Dec, "Monday, Tuesday of next week".
# 30 from 26 Dec, when the 28 Dec report's eight replaced the seven, every call timed again.
# 38 from 27 Dec, when the Market Leaders weekly for the week of 28 Dec replaced the eleven 19 Dec blocks:
# 29 of its 34 calls are timed. The five without name none: AMZN > 292.37 for 310.47, INTC > 59.77 for
# the mid 80s to mid 90s ("within several months") and < 51.28 for 41.76 ("within several weeks"), AVGO
# < 345.74 for 289.96, and AMD < 398.42 for the upper 260s, "in the coming weeks".
check("38 tags in the plan, each one entered on purpose", ntag == 38)
spcx = parse(BOXES, "SPCX")[3]
by = [w[2] for w in spcx.wins if w[2]]
check("SPCX's by-the-end-of-January call is a deadline of 31 Jan 2027", by == [(2027, 1, 31)])
check("a window is measured in calendar time: 3-5 weeks is 21 to 35 days",
      parse_win("3-5w")[:2] == (21 * 86400000, 35 * 86400000))
check("a single number is an upper bound, opening at the fire", parse_win("1w")[:2] == (0, 604800000))
check("a month is 30.44 days", parse_win("2-3m")[0] == int(2 * 2629800000))
for bad in ("3-5x", "5-3w", "w", "0w", "2027-13-x1"):
    check("a mistyped tag @%s is no window, not a guessed one" % bad, parse_win(bad)[3] == "")
pine_w = re.search(r'winFrom\s*=\s*input\.time\(timestamp\("([^"]+)"\)', src)
check("clocks start from 30 Nov 2026, the week these calls were made",
      bool(pine_w) and pine_w.group(1).startswith("30 Nov 2026"))
check("a fire is clocked from the day's close, the same time on every chart",
      "[close, close[1], close[2], a, a[1], time_close, time_close[1], high, high[1], low, low[1]]" in src
      and "rgFire.set(j, t)" in src and "rgFire.set(i, t)" in src and src.count("rgFire.set(") == 2)

# --- triggers fire on daily closes only (12 Dec, on request) ---
# A 1h chart drew an arrow for an hour that closed through 344.31 on a day that closed back above
# it. Every chart now reads the same daily closes: under 1D on the bar that ends the day (or the
# bar after, for a half day), over 1D from the days inside each bar, and only on a closed bar.
print("\ntriggers fire on daily closes")
_fd = src[src.index("fireDay(float c, float p, float a, int t, int bx) =>"):src.index("// A target counts as reached once")]
check("the cross is between two daily closes, never the chart's own",
      "bool  cross = dn ? (c < tp and p >= tp) : (c > tp and p <= tp)" in _fd
      and "close[1] >= tp" not in src and "close[1] <= tp" not in src)
check("the daily closes come from the daily chart, and from its days on a weekly or monthly one",
      'request.security(syminfo.tickerid, "1D", dPack(), lookahead = barmerge.lookahead_on)' in src
      and 'request.security_lower_tf(syminfo.tickerid, "1D", [close, ta.atr(14), time_close, high, low], ignore_invalid_timeframe = true)' in src)
check("nothing fires on a bar still open, and a day is read once",
      "bool anyPlan = rgPx.size() > 0 or srPx.size() > 0\nif anyPlan and barstate.isconfirmed" in _fd and "time_close >= dT and (na(dDone) or dT > dDone)" in _fd
      and "dT1 > dDone and bar_index > 0" in _fd and "(na(dDone) or tk > dDone)" in _fd)
check("a day that ended between bars puts its arrow on its own last bar",
      "fireDay(dC1, dC2, dA1, dT1, bar_index - 1)" in _fd)
check("re-arming waits for a daily close hintRearm daily ATR away",
      "math.abs(c - tp) > a * hintRearm" in _fd and "atrv * hintRearm" not in src)
check("fireDay is the only place a trigger fires, called from three places",
      src.count("fireDay(") == 4 and src.count("label.new(bx,") == 1)
# Found in the review of 12 Dec. The test was time > ft on the chart's own bar. Over 1D the bar
# holding the fire holds the days after it too and was never read, so a target reached later in
# the fire's own week read as hit on the daily and as open, then missed, on the weekly. And on a
# market that never shuts the day after the fire opens exactly at ft, so that day was skipped.
check("a target counts only on a day after the day that fired it, read by days over 1D",
      "if not na(ft) and rgHit.get(i) == 0.0 and not na(tg)" in src
      and "if lT.get(k) > ft and (td ? lL.get(k) <= tg : lH.get(k) >= tg)" in src
      and "else if time >= ft" in src and "time > ft" not in src)

def day_fires(sym, tp, dn, since="2026-11-30", rearm=0.75, bars=None):
    """fireDay over the fixture's daily closes: a cross fires while armed, then a close rearm daily
    ATR away arms it again. The dates on or after since."""
    b = bars or FB[sym]
    at = _fc.atr14(b)
    armed, out = True, []
    for i in range(1, len(b['t'])):
        q, c = b['c'][i-1], b['c'][i]
        cross = (c < tp <= q) if dn else (c > tp >= q)
        if armed and cross:
            armed = False
            if b['t'][i] >= since:
                out.append(b['t'][i])
        elif not armed and at[i] is not None and abs(c - tp) > at[i] * rearm:
            armed = True
    return out
check("AVGO on daily closes: the ▲ 335 fires 1 Dec and 11 Dec, the ▼ 326 on 4 Dec",
      day_fires("AVGO", 335, False) == ["2026-12-01", "2026-12-11"] and day_fires("AVGO", 326, True) == ["2026-12-04"])
# The 17 Dec triggers, on the closes to Wed 16 Dec: the fib fixture's to 11 Dec, then Yahoo's Mon to
# Wed (tools/fixtures/tsla_daily_dec16.json, which agrees with it on every candle of 1 to 11 Dec, and
# with tsla_daily_dec15.json, the 16 Dec block's, on every candle of 1 to 15 Dec). No close has crossed
# any of them since 30 Nov: Fri 11 Dec traded through 346.84 and 346.78, low 343.60, and closed above
# both, Tue traded through 376.79, high 379.02, and closed under it, and only a close counts.
_T15 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "tsla_daily_dec15.json"))["TSLA"]
_T16 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "tsla_daily_dec16.json"))["TSLA"]
_TB = {k: FB["TSLA"][k] + [_T16[k][i] for i, d in enumerate(_T16["t"]) if d > FB["TSLA"]["t"][-1]]
       for k in ("t", "o", "h", "l", "c")}
_t11 = _TB["t"].index("2026-12-11")
_t15 = _TB["t"].index("2026-12-15")
check("the 14 to 16 Dec candles agree with the fib fixture and the 16 Dec block's on every day they hold,\n"
      "        and add Mon, Tue and Wed",
      all(_T16[k][i] == FB["TSLA"][k][FB["TSLA"]["t"].index(d)] for k in ("o", "h", "l", "c")
          for i, d in enumerate(_T16["t"]) if d in FB["TSLA"]["t"])
      and all(_T16[k][:len(_T15["t"])] == _T15[k] for k in ("t", "o", "h", "l", "c"))
      and _TB["t"][-3:] == ["2026-12-14", "2026-12-15", "2026-12-16"] and _TB["c"][-3:] == [362.57, 366.18, 363.56])
check("TSLA on daily closes to Wed 16 Dec: none of the 17 Dec triggers crossed, though 11 Dec traded\n"
      "        through 346.84 and 346.78 and Tue through 376.79",
      all(day_fires("TSLA", tp, dn, bars=_TB) == [] for tp, dn in ((376.79, False), (397.30, False), (435.58, False),
                                                                  (346.84, False), (346.84, True), (346.78, True)))
      and _TB["l"][_t11] < 346.78 < 346.84 < _TB["c"][_t11] and _TB["c"][_t15] < 376.79 < _TB["h"][_t15])
# Wed 16 Dec held 357.13, the 16 Dec block's downside 5/8 that could contain intraday selling: its low
# 358.93 stayed 1.80 above it and it closed 363.56, so the retest on Thu that a close under it called
# for was never on (docs/tsla_plan_retired_dec17.txt). It stayed under 376.79 too, high 371.63.
check("Wed 16 Dec held 357.13 by 1.80 and stayed under 376.79",
      (_TB["o"][-1], _TB["h"][-1], _TB["l"][-1], _TB["c"][-1]) == (371.49, 371.63, 358.93, 363.56)
      and round(_TB["l"][-1] - 357.13, 2) == 1.80 and _TB["h"][-1] < 376.79)
# "A downside 5/8 Fibonacci over only the last three days": 61.8% of the move from Friday's low to
# Tuesday's high, taken back off the high. And "we met on Tuesday our three to five day target",
# spoken 367.79 and said 376.79 twice after, the 15 Dec review's 3-5 d target: Tue's high is over it.
check("357.13 is 61.8% of Fri's low 343.60 to Tue's high 379.02, taken off the high, to the cent,\n"
      "        and Tue's high met 376.79, the 3–5 d target",
      _TB["l"][_t11] == 343.60 and _TB["h"][_t15] == 379.02
      and round(379.02 - 0.618 * (379.02 - 343.60), 2) == 357.13 and _TB["h"][_t15] >= 376.79)
# The 21 Dec block ran on Yahoo's candles to Fri 18 Dec (tools/fixtures/tsla_daily_dec18.json, which
# agrees with tsla_daily_dec16.json on every candle of 1 to 16 Dec). Thu 17 Dec closed 376.03, just
# under 376.79, and Fri 18 Dec 393.33, so the 17 Dec call above 376.79 for 397.30 fired on Friday's close.
_T18 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "tsla_daily_dec18.json"))["TSLA"]
_TC = {k: FB["TSLA"][k] + [_T18[k][i] for i, d in enumerate(_T18["t"]) if d > FB["TSLA"]["t"][-1]]
       for k in ("t", "o", "h", "l", "c")}
check("the 1 to 18 Dec candles agree with the 16 Dec block's on every day they hold, and add Thu and Fri",
      all(_T18[k][:len(_T16["t"])] == _T16[k] for k in ("t", "o", "h", "l", "c"))
      and _TC["t"][-2:] == ["2026-12-17", "2026-12-18"] and _TC["c"][-2:] == [376.03, 393.33]
      and _TC["t"][:len(_TB["t"])] == _TB["t"])
check("the 17 Dec call above 376.79 fired on Fri 18 Dec's close, 393.33, and on no other since 30 Nov",
      day_fires("TSLA", 376.79, False, bars=_TC) == ["2026-12-18"] and _TC["c"][-2] < 376.79 < _TC["c"][-1])
# The steep daily channel of 21 Dec, its bottom 373.20 and top 399.46 that day, archived 22 Dec with its
# block (docs/tsla_plan_retired_dec22.txt). Not given before; drawn from
# the candles at the owner's word (yes replace it, slope them from the candles). The bottom runs through
# the 11 Dec low, 343.60, and 373.20 six sessions on, 4.93 a session, and the top is parallel. Every
# candle from 11 to 18 Dec sits inside it: the 16 Dec low 0.53 over the bottom, the 15 and 18 Dec highs
# 0.71 under the top. On Mon 14 Dec, a session after the low, the two stood at 348.53 and 374.79, the
# was lines under 373.20 and 399.46.
_cs = (373.20 - 343.60) / 6
_ci = {d: _TC["t"].index(d) for d in ("2026-12-11", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17",
                                       "2026-12-18")}
_cbot = {d: 343.60 + _cs * k for k, d in enumerate(_ci)}
_ctop = {d: 399.46 - _cs * (6 - k) for k, d in enumerate(_ci)}
check("the steep daily channel: bottom through 343.60 on 11 Dec and 373.20 on 21 Dec, 4.93 a session, top\n"
      "        parallel through 399.46; every candle of 11 to 18 Dec inside it, the closest 0.53 and 0.71 off",
      _TC["l"][_ci["2026-12-11"]] == 343.60 and round(_cs, 2) == 4.93
      and all(_TC["l"][i] >= _cbot[d] - 1e-9 and _TC["h"][i] <= _ctop[d] for d, i in _ci.items())
      and round(_TC["l"][_ci["2026-12-16"]] - _cbot["2026-12-16"], 2) == 0.53
      and round(_ctop["2026-12-15"] - _TC["h"][_ci["2026-12-15"]], 2) == 0.71
      and round(_ctop["2026-12-18"] - _TC["h"][_ci["2026-12-18"]], 2) == 0.71
      and (round(_cbot["2026-12-14"], 2), round(_ctop["2026-12-14"], 2)) == (348.53, 374.79))

# --- a fib on a pasted line is named on its label, not drawn beside it (12 Dec, on request) ---
print("\na fib on a pasted line")
check("a fib within fibConf daily ATR of a pasted line or trigger goes on its label and draws nothing",
      "float foldD = (fastFold ? math.max(fibConf, fastGap) : fibConf) * (na(dAtrL) ? atrv : dAtrL)" in src
      and 'string fn = "Fib " + fNm.get(j) + (fastFold ? " " + str.tostring(p, format.mintick) : "")' in src
      and 'foldFib(pkQ.get(on), fn)' in src and 'qTxt.set(q, qTxt.get(q) + "  · " + nm)' in src
      and src.count("pkPx.push(") == 5 and src.count("pkQ.push(qPx.size() - 1)") == 5)
# 17 Dec, on request: six fibs folded onto TSLA's 376.79 on the 5m put the Fibonacci explanation in
# its hover six times. Each fib now adds its name, and the explanation is moved to the end, once.
_ff = re.search(r'foldFib\(int q, string fn\) =>\n    foldTag\(q, fn, fn\)\n    qTip\.set\(q, str\.replace_all\(qTip\.get\(q\), "\\n" \+ FIB_SAYS, ""\) \+ "\\n" \+ FIB_SAYS\)\n', src)
def _fold_fibs(tip, names, says="Fib: Fibonacci retracement."):
    for fn in names:
        tip = tip + "\n· " + fn
        tip = tip.replace("\n" + says, "") + "\n" + says
    return tip
_six = _fold_fibs("376.79 ▲ → 397.30 (by 25 Dec)", ["Fib recent 0.5", "Fib recent 0.382", "Fib major 0.382",
                                                    "Fib recent 0.618", "Fib major 0.5", "Fib recent 0.786"])
check("folded fibs: each named on the hover, what a fib is said once, after them; six on TSLA's 376.79 say it once",
      _ff is not None and src.count("foldFib(") == 2 and _six.count("Fib: Fibonacci retracement.") == 1
      and _six.endswith("· Fib recent 0.786\nFib: Fibonacci retracement.") and _six.count("\n· Fib ") == 6)
def fib_view(sym, pasted):
    """The Pine's fib block on the daily chart at the last close: both ladders, a recent level within
    fibConf ATR of a major one merged into it, the fibNear nearest either side, and each of those
    folded into the nearest pasted price within fibConf daily ATR. Returns (drawn, folded)."""
    b = FB[sym]
    i = len(b['c']) - 1
    atr = _fc.atr14(b)[i]
    conf = _fc.CONF_ATR * atr
    px = []
    for s_, lg in ((0, _fc.major_leg(b, i)), (1, _fc.recent_leg(b, i))):
        if lg is None:
            continue
        for r, v in _fc.ladder(lg[0], lg[2]):
            hit = [k for k, (q, src_) in enumerate(px) if s_ == 1 and src_ == 1 and abs(q - v) <= conf]
            if hit:
                px[hit[0]] = (px[hit[0]][0], 3)
            else:
                px.append((v, s_ + 1))
    c = b['c'][i]
    up = sorted([v for v, _ in px if v > c])[:3]
    dn = sorted([v for v, _ in px if v <= c], reverse=True)[:3]
    drawn, folded = [], {}
    for v in up + dn:
        near = [q for q in pasted if abs(q - v) <= conf]
        if near:
            folded[round(v, 2)] = min(near, key=lambda q: abs(q - v))
        else:
            drawn.append(round(v, 2))
    return drawn, folded
_avd2, _avf2 = fib_view("AVGO", AVGO_PLAN)
print("    AVGO daily: fibs drawn %s, named on pasted lines %s" % (_avd2, _avf2))
check("AVGO daily: four of the six nearest fibs land on the plan's lines, 370, 392, 335 and 326",
      _avf2 == {368.29: 370, 392.48: 392, 333.84: 335, 324.49: 326})
check("AVGO daily: so only the 353.22 high of the leg and the recent 0.5, 315.61, draw as fibs",
      _avd2 == [353.22, 315.61])
# The 14 Dec update against Yahoo's daily candles to the close of Fri 11 Dec, 329.50–353.22, close 350.80.
_abar = lambda d, k: fbar("AVGO", d, k)
check("AVGO 14 Dec: 353 is 0.22 under Fri's high, 353.22, & 329–332 holds Fri's low, 329.50",
      round(_abar("2026-12-11", "h") - 353, 2) == 0.22 and _abar("2026-12-11", "h") == 353.22 and _abar("2026-12-11", "l") == 329.50 and _abar("2026-12-11", "c") == 350.80
      and 329 < _abar("2026-12-11", "l") < 332)
check("AVGO 14 Dec: 370 is just over the Nov double top, 369.82 on 12 Nov, 375–376 holds the 6 & 7 Oct closes\n"
      "        375.81 & 376.51, & 380 sits under the 6 Oct high, 380.84",
      _abar("2026-11-12", "h") == 369.82 and (_abar("2026-10-06", "c"), _abar("2026-10-07", "c")) == (375.81, 376.51)
      and _abar("2026-10-06", "h") == 380.84)
check("AVGO 14 Dec: 346–343 holds the 3 & 10 Dec highs, 345.67 & 345.70, & 337–334 the 3 & 2 Dec lows, 337.81 & 334.93",
      (_abar("2026-12-03", "h"), _abar("2026-12-10", "h")) == (345.67, 345.70)
      and (_abar("2026-12-03", "l"), _abar("2026-12-02", "l")) == (337.81, 334.93)
      and 343 < 345.67 < 346 and 334 < 334.93 < 337.81)
# The 14 Dec block went on 19 Dec; this is it as it stood, from its archive, against the leg of 11 Dec.
_av14 = A19["AVGO"]
_avq = sorted({v for v, _, _ in _av14[2]} | {tp for tp, _, _, _ in _av14[3]}
              | {tg for _, _, tg, _ in _av14[3] if not isinstance(tg, str)})
_avd3, _avf3 = fib_view("AVGO", _avq)
print("    AVGO daily, the 14 Dec block: fibs drawn %s, named on pasted lines %s" % (_avd3, _avf3))
check("AVGO daily, the 14 Dec block as it stood: four of the six nearest fibs land on pasted lines, the leg's high 353.22 on\n"
      "        353, the major 0.618 on 370, the 0.5 on 392 & the 0.786, the recent 0.236 merged in, on 334",
      _avf3 == {353.22: 353, 368.29: 370, 392.48: 392, 333.84: 334} and _avd3 == [324.49, 315.61])

# --- ticks for the minor list levels ---
# The draw loop in the Pine, mirrored: a list level that is also a trigger draws as the trigger; a
# rated level under srFullStars is a short tick beside its label; everything else is a full line.
# An unrated level (a dash) keeps its full line, since no grade was given and none is assumed here.
print("\nticks for minor levels")
fs = re.search(r'srFullStars\s*=\s*input\.int\((\d+)', src)
FULL = int(fs.group(1)) if fs else None
check("full-width lines start at 2 stars", FULL == 2)
def split_levels(tk):
    _, _, lv, rr, _ = parse(BOXES, tk)
    trig = {tp for tp, _, _, _ in rr}
    tick = [v for v, st, _ in lv if v not in trig and 0 < st < FULL]
    line = [v for v, st, _ in lv if v not in trig and not 0 < st < FULL]
    return tick, line, sorted(trig, reverse=True)
tick, full, trig = split_levels("TSLA")
print("    TSLA full lines: %s\n    TSLA triggers:   %s\n    TSLA ticks:      %s" % (full, trig, tick))
check("TSLA: the two **** containments keep full lines", 428.14 in full and 417.83 in full)
# Until 16 Dec the panel's 16 single-star minors were TSLA's ticks. They were retired that day, so no
# level in the plan draws as a tick now; pasted back from their archive, all 16 would again.
check("TSLA: no tick left, the 16 single-star minors retired 16 Dec, every one of them a tick if restored",
      tick == [] and len(_amsr) == 16 and all(0 < st < FULL for _, st, _ in _amsr))
check("TSLA: the *** weekly containment draws full", 350.13 in full)
check("TSLA: the 8 unrated levels off a trigger are not made ticks",
      all(v in full for v in (557.42, 498.83, 348.23,
                              424.85, 408.35, 297.38, 266.70, 231.74)))
check("TSLA: 440.22, 397.30, 382.29, 367.51 and 351.72, levels on a trigger, draw as the trigger",
      all(p in trig and p not in full for p in (440.22, 397.30, 382.29, 367.51, 351.72)))
for tk in ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AVGO", "AMD", "SNDK", "AKAM",
           "SPY", "QQQ", "NVDA", "IWM", "VIX"):
    check("%s: every level unrated, so no tick and no line lost" % tk, split_levels(tk)[0] == [])

# --- time windows on the chart ---
# The box sits out in the future, where the long note of the level under it ran straight through
# any text it carried (SPCX's 104.83 on the 1h, 6 Dec). So the box is a plain shape and its words
# go on the label at the target's price, in the right-hand column where labels are kept apart. The
# dotted line from the bar that fired is gone too: that bar has its arrow, and the diagonal read
# as one more trendline.
print("\ntime windows on the chart")
wb = src[src.index("// ── Time windows"):src.index("// Published support and resistance")]
bx = wb[wb.index("box.new("):]
bx = bx[:bx.index("))")]
check("a window box carries no text", "text" not in bx)
check("no line joins the box to the bar that fired", "line.new(" not in wb and "line.new(f," not in src)
check("the window's words go on the list label and the trigger label at the target's price",
      src.count("winWords(wPx, wTxt, wTold, ") == 2)
check("a target with no row of its own still gets one", "if not wTold.get(k)" in src)
for w in ('"target hit"', '"target missed"', '"target"'):
    check("the label says %s" % w, w in wb)

# --- long labels wrap onto two or three lines ---
# wrapWords, wrapTag and the stacking in emitTags, mirrored. A long note on one line ran most of the
# way across the chart (6 Dec). Now it breaks at the spaces into lines of about labWrap characters,
# and one that would need more than labLines lines gets longer lines instead, so no word is lost.
# The stack gives each label as many rows as it has lines, so a wrapped label cannot overlap the
# next one; with every label on one line it must place them exactly where the old stacking did.
print("\nlong labels wrap")
mw = re.search(r'labWrap\s*=\s*input\.int\((\d+)', src)
ml = re.search(r'labLines\s*=\s*input\.int\((\d+)', src)
WRAP_SHIPPED, LINES = (int(mw.group(1)) if mw else None), (int(ml.group(1)) if ml else None)
check("labels are one line as shipped since 12 Dec (labWrap 0), three lines at most when wrapping is on",
      (WRAP_SHIPPED, LINES) == (0, 3))
# The wrapping is still there for anyone who turns it on; its mechanics are checked at 50.
WRAP = 50

def wrap_words(ws, w):
    out, cur = [], ""
    for t in ws:
        if cur == "":
            cur = t
        elif t != "" and len(cur) + 1 + len(t) > w:
            out.append(cur)
            cur = t
        else:
            cur += " " + t
    if cur != "":
        out.append(cur)
    return out

def wrap_tag(lead, body, w, max_l):
    txt = lead + body
    if not (w > 0 and len(txt) > w and body != ""):
        return txt, 1
    ws = body.split(" ")
    wd = max(w - len(lead), 12)
    ls, guard = wrap_words(ws, wd), 0
    while len(ls) > max_l and guard < 60:
        wd += 4
        ls = wrap_words(ws, wd)
        guard += 1
    ind = "".join("  " if c in "0123456789" else " " for c in lead)
    return lead + ("\n" + ind).join(ls), max(len(ls), 1)

def stack(items, row):
    """items: (price, lines). Returns (price, y, lines) top to bottom, as emitTags places them."""
    order = sorted(range(len(items)), key=lambda i: -items[i][0])
    gr = [[1, items[i][1], items[i][0] + items[i][1] * row / 2] for i in order]
    merged = True
    while merged:
        merged = False
        for g in range(len(gr) - 1):
            A, B = gr[g], gr[g + 1]
            if A[2] / A[0] - A[1] * row < B[2] / B[0]:
                gr[g] = [A[0] + B[0], A[1] + B[1], A[2] + B[2] + B[0] * A[1] * row]
                del gr[g + 1]
                merged = True
                break
    out, k = [], 0
    for n, H, S in gr:
        y = S / n
        for _ in range(n):
            i = order[k]
            h = items[i][1]
            out.append((items[i][0], y - h * row / 2, h))
            y -= h * row
            k += 1
    return out

def stack_old(prices, row):
    """The stacking before wrapping: one row per label, centred on the average of its prices."""
    ps = sorted(prices, reverse=True)
    gN, gS = [1] * len(ps), list(ps)
    merged = True
    while merged:
        merged = False
        for g in range(len(gN) - 1):
            botA = gS[g] / gN[g] - (gN[g] - 1) * row / 2
            topB = gS[g + 1] / gN[g + 1] + (gN[g + 1] - 1) * row / 2
            if botA - topB < row:
                gN[g] += gN[g + 1]; gS[g] += gS[g + 1]
                del gN[g + 1], gS[g + 1]
                merged = True
                break
    out = []
    for n, S in zip(gN, gS):
        top = S / n + (n - 1) * row / 2
        out += [top - r * row for r in range(n)]
    return out

def chart_labels(tk):
    """(price, lead, body) for every label the plan draws on tk, before any call has fired."""
    _, _, lv, rr, _ = parse(BOXES, tk)
    trig = {tp for tp, _, _, _ in rr}
    out = []
    for v, st, lab in lv:
        if v not in trig:
            out.append((v, "%.2f  " % v, ("*" * st) + ((" " if st else "") + lab if lab else "")))
    seen = set()
    for tp, dn, _, _ in rr:
        if (tp, dn) not in seen:
            seen.add((tp, dn))
            out.append((tp, "%.2f  " % tp, ("▼" if dn else "▲") + " → " + trig_targets(rr, tp, dn)))
    return out

TICKERS = ("TSLA", "MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AMD", "SNDK", "AKAM",
           "SPY", "QQQ", "NVDA", "IWM", "VIX", "AVGO")
alltags, lost, toolong, shortwrapped, overlap, moved, same = 0, [], [], [], [], [], True
for tk in TICKERS:
    labs = chart_labels(tk)
    wrapped = [(v, *wrap_tag(lead, body, WRAP, LINES)) for v, lead, body in labs]
    for (v, lead, body), (_, txt, n) in zip(labs, wrapped):
        alltags += 1
        if txt.split() != (lead + body).split():
            lost.append("%s %s" % (tk, v))
        if n > LINES:
            toolong.append("%s %s" % (tk, v))
        if len(lead + body) <= WRAP and n != 1:
            shortwrapped.append("%s %s" % (tk, v))
    med = sorted(v for v, _, _ in labs)[len(labs) // 2]
    for frac in (0.004, 0.012, 0.03):
        row = med * frac
        placed = stack([(v, n) for v, _, n in wrapped], row)
        for a, b in zip(placed, placed[1:]):
            if a[1] - a[2] * row / 2 < b[1] + b[2] * row / 2 - 1e-9 or not a[0] >= b[0]:
                overlap.append("%s %s/%s" % (tk, a[0], b[0]))
        one = stack([(v, 1) for v, _, _ in labs], row)
        if any(abs(y - z) > 1e-9 for (_, y, _), z in zip(one, stack_old([v for v, _, _ in labs], row))):
            same = False
        if frac == 0.012:
            drift = max(abs(y - v) / row for v, y, _ in placed)
            drift1 = max(abs(y - v) / row for v, y, _ in one)
            moved.append("%s %.1f→%.1f" % (tk, drift1, drift))
    if tk == "SPCX":
        print("    SPCX, as the labels now read:")
        for v, txt, n in sorted(wrapped, key=lambda r: -r[0]):
            print("      " + txt.replace("\n", "\n      "))

check("all %d labels: not a word lost or changed by the wrapping" % alltags, not lost)
check("no label takes more than %d lines" % LINES, not toolong)
check("a label of %d characters or fewer stays on one line" % WRAP, not shortwrapped)
_, t104, n104 = [w for w in [(v, *wrap_tag(l, b, WRAP, LINES)) for v, l, b in chart_labels("SPCX")] if w[0] == 104.83][0]
check("SPCX 104.83 reads on three lines, none much past %d characters" % WRAP,
      n104 == 3 and max(len(x.strip()) for x in t104.split("\n")) <= WRAP + 8)
lead, body = "225.64  ", "a" * 30 + " " + " ".join(["word"] * 60)
txt, n = wrap_tag(lead, body, WRAP, LINES)
check("a note too long for three lines gets longer lines, not a fourth", n == 3 and txt.split() == (lead + body).split())
check("a stack never prints a label over the next one, at three row heights", not overlap)
check("with every label on one line the stack places them exactly as before", same)
print("    furthest a label sits from its line, in rows (one line each → wrapped): " + ", ".join(moved))

# --- short labels, the long notes on hover (12 Dec) ---
# On request: the long notes did not fit and pushed the labels under them off their own lines. A
# label now shows the price, the stars and the note only when it is labNote characters or fewer;
# a longer note shows as … and is read on hover, word for word. A trigger lists its target prices;
# the time each gives itself and the calls are on hover.
print("\nshort labels, long notes on hover")
mn = re.search(r'labNote\s*=\s*input\.int\((\d+)', src)
NOTE = int(mn.group(1)) if mn else None
check("notes of 26 characters or fewer stay on the chart", NOTE == 26)
check("shortNote: the whole note, or … for the hover, never a cut note",
      'n == "" ? "" : labNote > 0 and str.length(n) <= labNote ? n : "…"' in src)
check("the hover holds the whole note, the window words and the stars",
      'setTip((ww == "" ? "" : ww + "  ") + srTag.get(i) + (fx == "" ? "" : "\\n" + fx))' in src
      and 'if sn != srNote.get(i) or fx != ""' in src)
check("a trigger's label lists its targets without times; the times and the calls are on hover",
      'trigTargets(tp, dn, false), tc)' in src
      and 'trigTargets(tp, dn, true) + "\\n\\n" + trigNotes(tp, dn) + (lw == "" ? "" : "\\n\\n" + lw) + (offSide(dn)' in src)
check("every label carries its hover text", 'tooltip = qTip.get(id) == "" ? "" : qLead.get(id) + qTip.get(id)' in src)
check("a folded fib, profile or swing-map name goes on the hover too, with what it stands for, even where the label said it all",
      'qTip.set(q, qTip.get(q) + "\\n· " + ex)' in src and src.count("foldTag(") == 7
      and 'qTip.set(oq, str.replace_all(qTip.get(oq), "\\n" + mSays, "") + "\\n" + mSays)' in src
      and re.search(r'foldTag\(int q, string nm, string ex\) =>\n(?:    //[^\n]*\n)*    if qTip\.get\(q\) == ""\n        qTip\.set\(q, qTxt\.get\(q\)\)\n    qTxt\.set\(', src) is not None)

def short_note(n):
    return "" if n == "" else n if len(n) <= NOTE else "…"

def chart_labels_short(tk):
    """(price, label, hover) for every label the plan draws on tk, as the Pine now writes them."""
    _, _, lv, rr, _ = parse(BOXES, tk)
    trig = {tp for tp, _, _, _ in rr}
    out = []
    for v, st, lab in lv:
        if v not in trig:
            sn = short_note(lab)
            body = ("*" * st) + (((" " if st else "") + sn) if sn else "")
            full = ("*" * st) + ((" " if st else "") + lab if lab else "")
            out.append((v, "%.2f  %s" % (v, body), full if sn != lab else ""))
    seen = set()
    for tp, dn, _, _ in rr:
        if (tp, dn) not in seen:
            seen.add((tp, dn))
            bare = " / ".join(re.sub(r" \(.*?\)", "", x) for x in trig_targets(rr, tp, dn).split(" / "))
            out.append((tp, "%.2f  %s → %s" % (tp, "▼" if dn else "▲", bare),
                        ("▼" if dn else "▲") + " → " + trig_targets(rr, tp, dn)))
    return out

hidden, kept, notlost, longest, drift_now = 0, 0, [], [], []
for tk in TICKERS:
    labs = chart_labels_short(tk)
    _, _, lv, rr, _ = parse(BOXES, tk)
    trig = {tp for tp, _, _, _ in rr}
    for v, st, lab in lv:
        if v in trig or not lab:
            continue
        txt, tip = [(t, h) for p, t, h in labs if p == v][0]
        if len(lab) > NOTE:
            hidden += 1
            if not (txt.endswith("…") and lab in tip):
                notlost.append("%s %s" % (tk, v))
        else:
            kept += 1
            if not (txt.endswith(lab) and tip == ""):
                notlost.append("%s %s" % (tk, v))
    longest.append(max(len(t) for _, t, _ in labs))
    med = sorted(v for v, _, _ in labs)[len(labs) // 2]
    row = med * 0.012
    placed = stack([(v, 1) for v, _, _ in labs], row)
    drift_now.append("%s %.1f" % (tk, max(abs(y - v) / row for v, y, _ in placed)))
    if tk == "TSLA":
        print("    TSLA, as the labels now read (hover text after |):")
        for v, t, h in sorted(labs, key=lambda r: -r[0]):
            print("      %-62s| %s" % (t, (h.split("\n")[0][:70] + ("…" if len(h) > 70 else "")) if h else ""))
print("    %d notes on hover, %d short enough to stay; longest label per chart %d characters" % (hidden, kept, max(longest)))
check("every long note is on its label's hover whole, and its label ends in …; every short one is on the chart", not notlost)
# 75 until 14 Dec. MU's plan of that day names eight targets for one entry, > 772, and its label lists
# all eight, 81 characters. The targets are the user's, so the label carries them all rather than a
# shortened list; they are on its hover too, with their notes.
# MU's 772 went with its plan on 16 Dec, so every label is back under 60; the longest was 45, AVGO's
# 370 with its four targets. That went with AVGO's 14 Dec block on 19 Dec, and the longest was 36,
# TSLA's 346.84 with its three below, until it went with the 17 Dec block on 21 Dec. Now 34: AMZN's
# 262.48 and QQQ's 666 with their two targets each, and TSLA's 399.46 with its note whole. The model
# leaves out what a sloped line's label adds before its note, ↗ 24.67/wk on 399.46, 12 more.
# 35 from 27 Dec: MSFT's 453.76 below with its three targets, 428.4 / 398.01 / 350.66.
check("every label fits on one line of 60 characters or so, the longest at 35 since MSFT's 453.76 came in on 27 Dec",
      max(longest) == 35)
print("    furthest a label now sits from its line, in rows: " + ", ".join(drift_now))
# 12 Dec to 15 Dec a row was measured on the bars in view. Reading the zoom made the whole script
# run again on every scroll and zoom, so on 15 Dec it went, on request, back to the last 100 bars.
# On 16 Dec TSLA's daily labels printed into each other: its range over 100 bars is 297-430 and over
# the 150 its lines are drawn across 297-453, so rows came out a sixth short. At the owner's word they
# are measured on those 150 bars now.
check("a row of text is measured on the last 150 bars, the span every level's line is drawn over,\n"
      "        scaled by Label spacing",
      "float viewRng = (ta.highest(high, 150) - ta.lowest(low, 150)) * labGap" in src
      and "int planX = math.max(0, bar_index - 150)" in src)
check("nothing reads which bars are in view, so scrolling or zooming does not run the script again",
      "chart.left_visible_bar_time" not in src and "chart.right_visible_bar_time" not in src)
check("Label spacing ships at 1", re.search(r'labGap\s*=\s*input\.float\(1\.0,', src) is not None)
# 12 Dec: QQQ's 4h with the price axis stretched by hand. The bars in view spanned 120 points, the
# axis showed 42, and the labels stood up to 100 pixels off lines that were themselves right.
check("Label spacing goes down to 0.1 for a price axis stretched by hand, which Pine cannot read",
      re.search(r'labGap\s*=\s*input\.float\(1\.0, "Label spacing ×", minval = 0\.1, maxval = 4, step = 0\.05,', src) is not None)
check("every line ends three bars before its label, which stands where it always did, 20 bars out",
      "const int LEAD = 3" in src and "int   xr   = bar_index + 20 - LEAD" in src
      and "dLabs.push(label.new(x + LEAD, y - h * row / 2, wt.get(id), style = label.style_label_left," in src)
check("a leader joins each label to the end of its own line, at the line's own price",
      "dLines.push(line.new(x, qPx.get(id), x + LEAD, y - h * row / 2, color = color.new(qCol.get(id), 40), width = 1))" in src
      and src.index("dLines.push(line.new(x, qPx.get(id), x + LEAD") < src.index("dLabs.push(label.new(x + LEAD"))
_q = stack([(p_, 1) for p_ in (659.13, 657.21, 651.78, 651.76, 649.04, 649.02, 645.40, 643.90, 643.77, 640.85, 634.00, 632.68)], 119.91 / 38)
_q2 = stack([(p_, 1) for p_ in (659.13, 657.21, 651.78, 651.76, 649.04, 649.02, 645.40, 643.90, 643.77, 640.85, 634.00, 632.68)], 0.35 * 119.91 / 38)
print("    QQQ 4h, furthest label from its line: %.2f points at spacing 1, %.2f at 0.35"
      % (max(abs(y - p_) for p_, y, _ in _q), max(abs(y - p_) for p_, y, _ in _q2)))
check("the QQQ chart replayed: at spacing 1 a label stands over 5 points off its line, at 0.35 under 1",
      max(abs(y - p_) for p_, y, _ in _q) > 5 and max(abs(y - p_) for p_, y, _ in _q2) < 1)

# --- which charts the plan covers: the dashboard's top row and the onlyPlan switch ---
# planTickers() in the Pine, mirrored: every TICKER: in order of first appearance, short names of
# ticker characters only. The note under the (i) of "Show the dashboard" in the settings is a
# constant string and cannot read the box, so it is checked here against the box instead: add a
# ticker to the plan without adding it there and this fails.
# --- a day of its own for each block's calls, and calls in force as made (12 Dec, on request) ---
print("\na block's calls start on the day they were made")
_LD = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "leaders_daily_dec11.json"))
DB = dict(FB)
DB.update(_LD)
def run_calls(tk, extra=(), win_from="2026-11-30", rearm=0.75, rules=None):
    """swing_plan.run_calls, fireDay in the Pine, over tk's daily closes in the fixtures. rules, when
    given, are an archive's rather than the box's."""
    return _swp.run_calls(parse(BOXES, tk)[3] if rules is None else rules, DB[tk], extra, win_from, rearm)
def call(tk, tp, dn, tg=None, extra=(), rules=None):
    return [r for r in run_calls(tk, extra, rules=rules)
            if r['tp'] == tp and r['dn'] == dn and (tg is None or r['tg'] == tg)][0]

_fr = {tk: sorted({f for f in parse(BOXES, tk)[3].froms if f}) for tk in TICKERS}
# 19 Dec: the Market Leaders weekly of that day took the place of every 12 Dec block, AVGO's 14 Dec
# update and META's and AMZN's 10 Dec blocks, and brought MU back into the second box with a block
# of its own. Those are archived whole in docs/market_leaders_retired_dec19.txt.
# 27 Dec: the weekly for the week of 28 Dec took the place of the eleven 19 Dec blocks, a block each,
# dated 26 Dec, the weekend it was made. The 19 Dec ones are in docs/market_leaders_retired_dec27.txt.
LEADERS19 = ("MSFT", "META", "MU", "SPCX", "GOOGL", "AMZN", "TSM", "PLTR", "INTC", "AVGO", "AMD")
check("sixteen blocks in the second box carry a from line, two for the 10 Dec video (SPY, IWM), the\n"
      "        user's three Friday maps for 17 Dec and eleven for the Market Leaders weekly of 26 Dec; the\n"
      "        12 Dec and 19 Dec blocks, AVGO's of 14 Dec and META's and AMZN's of 10 Dec all gone, and MU's\n"
      "        four brought back on 28 Dec gone again; in the first, TSLA's 28 Dec report, AMD's of 6 Dec and\n"
      "        AKAM's of 8 Dec",
      plan2.count("\nfrom 2026-12-10\n") == 2 and plan2.count("\nfrom 2026-12-17\n") == 3
      and plan2.count("\nfrom 2026-12-26\n") == 11 and "\nfrom 2026-12-19\n" not in plan
      and all(plan2.count("\n%s:\nfrom 2026-12-26\n" % tk) == 1 for tk in LEADERS26)
      and all(d not in plan for d in ("\nfrom 2026-12-11\n", "\nfrom 2026-12-12\n", "\nfrom 2026-12-13\n",
                                      "\nfrom 2026-12-14\n", "\nfrom 2026-12-15\n", "\nfrom 2026-12-16\n"))
      and plan1.count("\nfrom 2026-12-06\n") == 1 and plan1.count("\nfrom 2026-12-28\n") == 1
      and "\nfrom 2026-12-17\n" not in plan1 and "\nfrom 2026-12-21\n" not in plan1
      and "\nfrom 2026-12-23\n" not in plan1 and "\nfrom 2026-12-24\n" not in plan1
      and plan1.count("\nfrom 2026-12-08\n") == 1 and plan1.count("\nfrom 2026-") == 3
      and plan.count("\nfrom 2026-") == 19)
check("every leaders call answers to 26 Dec, SPY's and IWM's to 10 Dec, every map's to 17 Dec and TSLA's\n"
      "        to 28 Dec",
      all(_fr[tk] == ["2026-12-26"] for tk in LEADERS26 if tk != "AMD")
      and _fr["AMD"] == ["2026-12-06", "2026-12-26"]
      and _fr["SPY"] == ["2026-12-10"] and _fr["IWM"] == ["2026-12-10"]
      and _fr["TSLA"] == ["2026-12-28"] and _fr["AKAM"] == ["2026-12-08"]
      and _fr["QQQ"] == ["2026-12-17"] and _fr["NVDA"] == ["2026-12-17"] and _fr["SNDK"] == ["2026-12-17"]
      and all(f for tk in TICKERS for f in parse(BOXES, tk)[3].froms))
check("the Pine reads the line, keeps the day with each call and starts no clock before it",
      'else if str.startswith(str.lower(lead), "from ")' in src and "rgFrom.push(curFrom)" in src
      and "and (na(rgFrom.get(j)) or t >= rgFrom.get(j))" in src
      and src.count("curFrom := na") == 2)
check("a comment that wraps onto a line starting with from sets nothing",
      parse("X:\nfrom 2026-12-12\n from the 20 Nov low\n> 5 => 6 @1w  n", "X")[3].froms == ["2026-12-12"]
      and parse("X:\nfrom the 20 Nov low\n> 5 => 6 @1w  n", "X")[3].froms == [None])
# The 12 Dec calls went with their blocks on 19 Dec, and META's and AMZN's of 10 Dec with theirs, so
# what they showed runs from docs/market_leaders_retired_dec19.txt, A19 above.
_r19 = {tk: A19[tk][3] for tk in A19}
_c19 = [r for tk in LEADERS19 if tk in DB for r in run_calls(tk, rules=A27[tk][3]) if r['frm'] == "2026-12-19"]
print("    %d of the 19 Dec calls have candles here, to 11 Dec; %d of them draw arrows on closes before the call"
      % (len(_c19), sum(1 for r in _c19 if r['arrows'])))
check("as of Fri 11 Dec, the candles' last day, no 19 Dec call had started: each waited for Mon 21 Dec, the\n"
      "        closes before it drawing their arrows and starting nothing, MSFT's of 7 Dec over 457.30 among them",
      len(_c19) >= 18 and all(r['fire'] is None for r in _c19)
      and [r['arrows'] for r in run_calls("MSFT", rules=A27["MSFT"][3]) if r['tp'] == 457.30 and not r['dn']]
          == [["2026-12-07"], []]
      and str(roll_day("2026-12-19")) == "2026-12-21")
_c26 = [r for tk in LEADERS26 if tk in DB for r in run_calls(tk) if r['frm'] == "2026-12-26"]
check("on the same candles no 26 Dec call has started either: each waits for Mon 28 Dec",
      len(_c26) >= 20 and all(r['fire'] is None for r in _c26) and str(roll_day("2026-12-26")) == "2026-12-28")
# Before: every clock started on 30 Nov, so closes of the week before the call counted.
_i = call("INTC", 56.94, True, 51.28, rules=_r19["INTC"])
check("INTC's 56.94 for 51.28 in 3–5 d: the close of 7 Dec still draws its arrow and starts no clock",
      _i['arrows'] == ["2026-12-07"] and _i['fire'] is None and _i['frm'] == "2026-12-12")
check("as of Fri 11 Dec no call of 12 Dec was running: the market is shut on the 12th and 13th",
      all(r['fire'] is None for tk in _r19 if tk in DB for r in run_calls(tk, rules=_r19[tk]) if r['frm'] == "2026-12-12")
      and sum(1 for tk in _r19 if tk in DB for r in run_calls(tk, rules=_r19[tk]) if r['frm'] == "2026-12-12") > 20)
# What Mon 14 Dec does, if it closes where Friday did.
def mon(tk):
    return (("2026-12-14", DB[tk]['c'][-1]),)
_im = call("INTC", 56.94, True, 51.28, mon("INTC"), rules=_r19["INTC"])
check("on Mon 14 Dec, the first session after, INTC's call is in force from that close with no arrow",
      _im['fire'] == "2026-12-14" and _im['held'] and _im['arrows'] == ["2026-12-07"])
check("GOOGL: the close below 292.63 is in force from 14 Dec, the close above it still waits",
      call("GOOGL", 292.63, True, extra=mon("GOOGL"), rules=_r19["GOOGL"])['fire'] == "2026-12-14"
      and call("GOOGL", 292.63, False, extra=mon("GOOGL"), rules=_r19["GOOGL"])['fire'] is None
      and call("GOOGL", 292.63, False, rules=_r19["GOOGL"])['arrows'] == ["2026-11-30"])
check("INTC above 60.12 and SPCX below 137.34 wait too, their closes of 1 and 4 Dec starting nothing",
      call("INTC", 60.12, False, 84.75, mon("INTC"), rules=_r19["INTC"])['fire'] is None
      and call("SPCX", 137.34, True, extra=mon("SPCX"), rules=_r19["SPCX"])['fire'] is None
      and call("SPCX", 137.34, True, rules=_r19["SPCX"])['arrows'] == ["2026-12-04"])
# AVGO < 353.58 was the third until its 12 Dec block was retired on 14 Dec.
check("the calls worded as holding are in force: TSM < 384.82, PLTR > 146.89",
      all(call(tk, tp, dn, extra=mon(tk), rules=_r19[tk])['held'] for tk, tp, dn in
          (("TSM", 384.82, True), ("PLTR", 146.89, False))))
_p184 = lambda extra=(): call("PLTR", 184.45, False, extra=extra, rules=_r19["PLTR"])
check("a trigger that went quiet before the call is ready again on the call's day: PLTR's 184.45",
      _p184()['arrows'] == ["2026-12-09"] and not _p184()['armed']
      and _p184(mon("PLTR"))['armed']
      and _p184((("2026-12-14", 186.0),))['fire'] == "2026-12-14")
_a = call("AMD", 382.61, False)
check("AMD's restored call, from 6 Dec: in force from the close of Mon 7 Dec, so 1–2 wk is 14–21 Dec",
      _a['frm'] == "2026-12-06" and _a['fire'] == "2026-12-07" and _a['held'] and _a['arrows'] == [])
check("IWM's close below 265 on 10 Dec, the day of the video, still fires",
      call("IWM", 265, True)['fire'] == "2026-12-10" and not call("IWM", 265, True)['held'])
_m = call("META", 637, True, rules=_r19["META"])
check("META's close under 637 on 3 Dec, a week before the video, draws its arrow and starts nothing",
      _m['arrows'] == ["2026-12-03"] and _m['fire'] is None)
check("a trigger's label says in force while its call runs and the close is still through it",
      'bool held = trigRuns(tp, dn) and (dn ? close < tp : close > tp)' in src
      and "not na(rgFire.get(i)) and (na(rgTgt.get(i)) or rgHit.get(i) == 0.0)" in src
      and '(held ? " in force" : "") + " → " + trigTargets(tp, dn, false), tc)' in src)

# --- the setup review of 12 Dec: every block against its transcript and the candles ---
print("\nthe setup review of 12 Dec")
def lbar(sym, day, k):
    return DB[sym][k][DB[sym]['t'].index(day)]
# The 11 Dec holding call above 344.31 was in force from that close; it went on 13 Dec with its block,
# the 14 Dec one above 345.34 with its block on 15 Dec, the 15 Dec one above 345.84 with its block on
# 16 Dec, and the 16 Dec one above 346.34, in force from Wednesday's close, with its block on 17 Dec.
# The 17 Dec one above 346.84, in force from Thursday's close, went with its block on 21 Dec, and the
# 21 Dec one above 349.25 started its clock at Monday's close and no earlier. These run on TSLA's candles
# to Fri 18 Dec (_TC, the fixtures with 14 to 18 Dec added; every other check keeps the fixtures to
# 11 Dec), so Monday is put where Friday closed, then under 349.25. The 17 Dec calls run on their archive,
# and since 22 Dec the 21 Dec calls on theirs (docs/tsla_plan_retired_dec22.txt).
def tcall(tp, dn, tg=None, extra=(), rules=None, bars=None):
    return [r for r in _swp.run_calls(parse(BOXES, "TSLA")[3] if rules is None else rules,
                                      _TC if bars is None else bars, extra, "2026-11-30", 0.75)
            if r['tp'] == tp and r['dn'] == dn and (tg is None or r['tg'] == tg)][0]
def mon21(c=None):
    return (("2026-12-21", _TC['c'][-1] if c is None else c),)
# 349.25 was crossed both ways before the call was made, down on the 9 Dec close and up on the 14 Dec
# one: the chart draws those arrows and they start no clock.
_th, _thw = tcall(349.25, False, 422.51, rules=t22rules), tcall(349.25, False, 422.51, mon21(), rules=t22rules)
check("TSLA's holding call above 349.25 waits for 21 Dec, the day it was made, and is in force from that\n"
      "        close if it holds where Friday's did, the 14 Dec cross up starting nothing; the closes below\n"
      "        349.25 and above 437.79 fire nothing",
      _th['frm'] == "2026-12-21" and _th['pending'] and _th['fire'] is None and _th['arrows'] == ["2026-12-14"]
      and _thw['fire'] == "2026-12-21" and _thw['held'] and _thw['arrows'] == ["2026-12-14"]
      and all(tcall(tp, dn, extra=mon21(), rules=t22rules)['fire'] is None for tp, dn in ((349.25, True), (437.79, False))))
_tdn = tcall(349.25, True, 268.09, mon21(345.00), rules=t22rules)
check("a close today under 349.25 fires the call for 268.09 by 28 Feb on 21 Dec, a daily close being all the\n"
      "        script reads, and the holding call above it is not in force",
      _tdn['fire'] == "2026-12-21" and not _tdn['held'] and _tdn['arrows'] == ["2026-12-09", "2026-12-21"]
      and tcall(349.25, False, 422.51, mon21(345.00), rules=t22rules)['fire'] is None)
# Mon 21 and Tue 22 Dec, from Yahoo, the regular session: tools/fixtures/tsla_daily_dec22.json holds
# 1 to 22 Dec and agrees with tsla_daily_dec18.json on every candle of 1 to 18 Dec.
_T22 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "tsla_daily_dec22.json"))["TSLA"]
_TD = {k: FB["TSLA"][k] + [_T22[k][i] for i, d in enumerate(_T22["t"]) if d > FB["TSLA"]["t"][-1]]
       for k in ("t", "o", "h", "l", "c")}
check("the 1 to 22 Dec candles agree with the 18 Dec ones on every day they hold, and add Mon and Tue",
      all(_T22[k][:len(_T18["t"])] == _T18[k] for k in ("t", "o", "h", "l", "c"))
      and _TD["t"][-2:] == ["2026-12-21", "2026-12-22"] and _TD["c"][-2:] == [391.54, 392.16]
      and _TD["h"][-2:] == [406.20, 393.13] and _TD["l"][-2:] == [391.31, 382.68]
      and _TD["t"][:len(_TC["t"])] == _TC["t"])
# How the 21 Dec calls stood when they went: the one above 349.25 in force from Monday's close, 391.54,
# its first session, 422.51 not reached; nothing else fired.
check("on the candles to Tue 22 Dec the 21 Dec call above 349.25 was in force from Monday's close, 422.51\n"
      "        not reached, the high 406.20; the calls below 349.25 and above 437.79 fired nothing",
      tcall(349.25, False, 422.51, rules=t22rules, bars=_TD)['fire'] == "2026-12-21"
      and tcall(349.25, False, 422.51, rules=t22rules, bars=_TD)['held'] and max(_TD["h"][-2:]) < 422.51
      and all(tcall(tp, dn, rules=t22rules, bars=_TD)['fire'] is None for tp, dn in ((349.25, True), (437.79, False))))
# The 23 Dec calls started their clocks at Wednesday's close and no earlier. 349.25 and 367.51 were
# crossed before they were made, the chart's arrows starting nothing; 397.30 has not been closed above
# since 4 Dec's 410.65, before the gap down. They are checked here as they stood when they went, on
# Yahoo's candle for Wed 23 Dec: tools/fixtures/tsla_daily_dec23.json holds 1 to 23 Dec and agrees with
# tsla_daily_dec22.json on every candle of 1 to 22 Dec. Yahoo now gives the 22 Dec open as 387.29, a cent
# under the 387.30 kept there; no call reads an open, so the stored candle stands.
_TE = {k: FB["TSLA"][k] + [_T23[k][i] for i, d in enumerate(_T23["t"]) if d > FB["TSLA"]["t"][-1]]
       for k in ("t", "o", "h", "l", "c")}
check("the 1 to 23 Dec candles agree with the 22 Dec ones on every day they hold, and add Wed",
      all(_T23[k][:len(_T22["t"])] == _T22[k] for k in ("t", "o", "h", "l", "c"))
      and _TE["t"][-1] == "2026-12-23" and (_TE["o"][-1], _TE["h"][-1], _TE["l"][-1], _TE["c"][-1])
      == (391.64, 394.99, 385.16, 394.02) and _TE["t"][:len(_TD["t"])] == _TD["t"])
_t23 = lambda tp, dn, tg=None, extra=(): tcall(tp, dn, tg, extra=extra, rules=t24rules, bars=_TE)
check("on the candles to Wed 23 Dec the 23 Dec call above 349.25 was in force from Wednesday's close, 422.51\n"
      "        not reached; nothing else fired, the session inside the day range, 382.29 to 397.30",
      _t23(349.25, False, 422.51)['fire'] == "2026-12-23" and _t23(349.25, False, 422.51)['held']
      and _t23(349.25, False, 422.51)['arrows'] == ["2026-12-14"]
      and all(_t23(tp, dn, tg)['fire'] is None for tp, dn, tg in
              ((397.30, False, None), (367.51, True, None), (349.25, True, None), (437.79, False, 498.83),
               (437.79, False, "550s")))
      and _t23(367.51, True)['arrows'] == ["2026-12-08"] and _t23(397.30, False)['arrows'] == []
      and 382.29 < _TE["l"][-1] and _TE["h"][-1] < 397.30 < 422.51)
# The 24 Dec calls started their clocks at Thursday's close, 1 pm ET, the half day before Christmas. They
# are checked here as they stood when they went, on Yahoo's candle for Thu 24 Dec:
# tools/fixtures/tsla_daily_dec24.json holds 1 to 24 Dec and agrees with tsla_daily_dec23.json on every
# candle of 1 to 23 Dec. It opened at 399.25, over 397.30, and closed under it, at 393.52.
_T24 = _json.load(open(pathlib.Path(__file__).resolve().parent / "fixtures" / "tsla_daily_dec24.json"))["TSLA"]
_TF = {k: FB["TSLA"][k] + [_T24[k][i] for i, d in enumerate(_T24["t"]) if d > FB["TSLA"]["t"][-1]]
       for k in ("t", "o", "h", "l", "c")}
check("the 1 to 24 Dec candles agree with the 23 Dec ones on every day they hold, and add Thu",
      all(_T24[k][:len(_T23["t"])] == _T23[k] for k in ("t", "o", "h", "l", "c"))
      and _TF["t"][-1] == "2026-12-24" and (_TF["o"][-1], _TF["h"][-1], _TF["l"][-1], _TF["c"][-1])
      == (399.25, 399.50, 393.00, 393.52) and _TF["t"][:len(_TE["t"])] == _TE["t"])
_t24 = lambda tp, dn, tg=None, extra=(): tcall(tp, dn, tg, extra=extra, rules=t26rules, bars=_TF)
check("on the candles to Thu 24 Dec the 24 Dec call above 349.25 was in force from Thursday's close, 422.51\n"
      "        not reached; nothing else fired, Thursday opening over 397.30 and closing 3.78 under it",
      _t24(349.25, False, 422.51)['fire'] == "2026-12-24" and _t24(349.25, False, 422.51)['held']
      and all(_t24(tp, dn, tg)['fire'] is None for tp, dn, tg in
              ((397.30, False, None), (382.29, True, None), (367.51, True, None), (349.25, True, None),
               (437.79, False, 498.83), (437.79, False, "550s")))
      and _TF["o"][-1] > 397.30 > _TF["c"][-1] and round(397.30 - _TF["c"][-1], 2) == 3.78
      and _TF["l"][-1] > 382.29 and _TF["h"][-1] < 408.35)
# The 28 Dec calls start their clocks at Monday's close. 351.72, 367.51 and 382.29 were crossed before they
# were made, the chart's arrows starting nothing; 397.30 has not been closed above since 4 Dec's 410.65.
def mon28(c):
    return (("2026-12-28", c),)
_t28 = lambda tp, dn, tg=None, extra=(): tcall(tp, dn, tg, extra=extra, bars=_TF)
check("the eight 28 Dec calls wait for Mon 28 Dec, none fired, 397.30 never closed above since the gap",
      all(r['frm'] == "2026-12-28" and r['pending'] and r['fire'] is None
          for r in _swp.run_calls(rules, _TF, (), "2026-11-30", 0.75))
      and _t28(397.30, False)['arrows'] == []
      and _TF["c"][_TF["t"].index("2026-12-04")] == 410.65 > 397.30 > max(_TF["c"][_TF["t"].index("2026-12-07"):]))
check("Mon closing where Thu did puts the holding call above 351.72 in force, for 424.85 in 3-5 wk, and fires\n"
      "        neither 3-5 d call, nor the one below 382.29, nor either below 351.72",
      _t28(351.72, False, extra=mon28(393.52))['fire'] == "2026-12-28" and _t28(351.72, False, extra=mon28(393.52))['held']
      and all(_t28(tp, dn, tg, extra=mon28(393.52))['fire'] is None
              for tp, dn, tg in ((397.30, False, None), (382.29, True, None), (367.51, True, None),
                                 (351.72, True, 297.38), (351.72, True, 266.70))))
check("a Mon close under 382.29 fires the sell for 367.51 in 1-3 d and not the 3-5 d sell, one under 367.51\n"
      "        fires both, one above 397.30 the 3-5 d buy for 424.85, the holding call above 351.72 in force each\n"
      "        time, and one under 351.72 fires both weekly sells, a daily close being all the script reads",
      _t28(382.29, True, extra=mon28(380.00))['fire'] == "2026-12-28"
      and _t28(367.51, True, extra=mon28(380.00))['fire'] is None
      and _t28(382.29, True, extra=mon28(365.00))['fire'] == "2026-12-28"
      and _t28(367.51, True, extra=mon28(365.00))['fire'] == "2026-12-28"
      and _t28(397.30, False, extra=mon28(400.00))['fire'] == "2026-12-28"
      and all(_t28(351.72, False, extra=mon28(c))['held'] for c in (400.00, 380.00, 365.00))
      and all(_t28(351.72, True, tg, extra=mon28(c))['fire'] is None for tg in (297.38, 266.70) for c in (380.00, 365.00))
      and all(_t28(351.72, True, tg, extra=mon28(350.00))['fire'] == "2026-12-28" for tg in (297.38, 266.70))
      and not _t28(351.72, False, extra=mon28(350.00))['held'])
# How the 17 Dec calls stood when they went (docs/tsla_plan_retired_dec21.txt): the one above 346.84 in
# force from Thursday's close, 376.03, its first session, and the one above 376.79 fired on Friday's.
_f17, _h17 = tcall(376.79, False, rules=t21rules), tcall(346.84, False, 420.17, rules=t21rules)
check("on the candles to Fri 18 Dec the 17 Dec call above 346.84 was in force from Thursday's close and the\n"
      "        one above 376.79 fired on Friday's; nothing below fired",
      _h17['fire'] == "2026-12-17" and _h17['held'] and _h17['arrows'] == []
      and _f17['fire'] == "2026-12-18" and _f17['arrows'] == ["2026-12-18"]
      and all(tcall(tp, True, rules=t21rules)['fire'] is None for tp in (346.84, 346.78)))
check("AMZN's holding call above 239.45 for 309.10 was in force on Mon 14 Dec if it closed where Friday did",
      call("AMZN", 239.45, False, extra=mon("AMZN"), rules=_r19["AMZN"])['held']
      and call("AMZN", 239.45, True, extra=mon("AMZN"), rules=_r19["AMZN"])['fire'] is None)
check("META's 805.45 call carried the two to three months the commentary gave, in its note too, and its\n"
      "        19 Dec call for 807.59 the same; the 26 Dec one names 796.25-809.73 in 3–5 wk",
      "> 679.60 => 805.45 @2-3m  Long above is the play. 805.45 is in play over 2–3 mo" in _a19
      and "\n> 679.60 => 807.59 @2-3m  " in _a27 and "\n> 679.60 => 807.59 @2-3m  " not in plan2
      and "\n> 679.60 => 796.25-809.73 @3-5w  " in plan2)
# SNDK and AKAM were drawn by Claude on 8 Dec and their words had gone stale by the 11th. SNDK's 8 Dec
# blocks were retired on 17 Dec (docs/qqq_nvda_sndk_retired_dec17.txt), so its calls run from the archive.
_s99, _s88 = call("SNDK", 99.25, True, rules=_snr), call("SNDK", 88.22, True, rules=_snr)
check("SNDK: 88.22 was lost on closes, 85.43 on 10 Dec and 85.59 on 11 Dec, low 82.62, as the archived bias says",
      (lbar("SNDK", "2026-12-10", "c"), lbar("SNDK", "2026-12-11", "c"), lbar("SNDK", "2026-12-11", "l")) == (85.43, 85.59, 82.62)
      and "85.43 on 10 Dec & 85.59 on 11 Dec, low 82.62" in _a17_body and "88.22 held on closes" not in _a17_body)
check("SNDK: the call under 88.22 fired on 10 Dec; the one under 99.25 was in force on 8 Dec and reached 88.22 on the 9th",
      _s88['fire'] == "2026-12-10" and not _s88['held'] and _s99['fire'] == "2026-12-08" and _s99['held']
      and lbar("SNDK", "2026-12-09", "l") <= 88.22)
_ak = call("AKAM", 113.61, False, 124.97)
check("AKAM: the entry fired on the 8 Dec close, 113.62, and price closed back under it on 10 Dec, as the bias now says",
      _ak['fire'] == "2026-12-08" and not _ak['held'] and _ak['armed']
      and (lbar("AKAM", "2026-12-08", "c"), lbar("AKAM", "2026-12-09", "c"), lbar("AKAM", "2026-12-10", "c"),
           lbar("AKAM", "2026-12-11", "c"), lbar("AKAM", "2026-12-11", "l")) == (113.62, 113.80, 107.94, 109.33, 107.12)
      and "closing 107.94 on 10 Dec & 109.33 on 11 Dec, low 107.12" in plan1 and "RSI 71" not in plan1)
check("in force is said only while a target is still ahead",
      "trigRuns(float px, bool dn) =>" in src)

# --- the review of 12 Dec: what it found and fixed ---
print("\nthe review of 12 Dec")
def next_rows(tk, close, by_side=True, rules=None):
    """The dashboard's next up and next down rows: (price, targets) or None. by_side False is the
    reading before the review, the nearest trigger by price alone, whichever way it points. rules,
    when given, are an archive's rather than the box's."""
    rr = parse(BOXES, tk)[3] if rules is None else rules
    up = [tp for tp, dn, _, _ in rr if (tp >= close and not dn) if by_side] if by_side else [tp for tp, _, _, _ in rr if tp > close]
    dw = [tp for tp, dn, _, _ in rr if (tp <= close and dn) if by_side] if by_side else [tp for tp, _, _, _ in rr if tp < close]
    u = (min(up), trig_targets(rr, min(up), False)) if up else None
    d = (max(dw), trig_targets(rr, max(dw), True)) if dw else None
    return u, d
_blank_old, _blank_new = [], []
for _tk in TICKERS:
    if _tk in FB:
        _c = FB[_tk]['c'][-1]
        for _how, _bag in ((False, _blank_old), (True, _blank_new)):
            for _row in next_rows(_tk, _c, _how):
                if _row is not None and _row[1] == "":
                    _bag.append("%s %g" % (_tk, _row[0]))
print("    rows that read a price and no target before the review: " + ", ".join(_blank_old))
check("next up lists only up calls and next down only down calls, so no row is a price with no target",
      "if not td and tp >= close and (na(upP) or tp < upP)" in src
      and "if td and tp <= close and (na(dnP) or tp > dnP)" in src and not _blank_new)
# These ran on the 12 Dec blocks, archived on 19 Dec.
check("before that, MSFT's next up read 453.14 with nothing after it; it then read 477.83 for the 550s",
      next_rows("MSFT", 439.91, False, _r19["MSFT"])[0] == (453.14, "")
      and next_rows("MSFT", 439.91, rules=_r19["MSFT"])[0] == (477.83, "550s (by 31 Mar)")
      and next_rows("MSFT", 439.91, rules=_r19["MSFT"])[1] == (428.40, "398.01 (1–2 wk) / 350.6 (by 31 Mar)"))
check("INTC's next up was 56.94 with no target and then 60.12; TSM's was 384.82 and then 385.46",
      next_rows("INTC", 54.65, False, _r19["INTC"])[0] == (56.94, "") and next_rows("INTC", 54.65, rules=_r19["INTC"])[0][0] == 60.12
      and next_rows("TSM", 330.97, False, _r19["TSM"])[0] == (384.82, "") and next_rows("TSM", 330.97, rules=_r19["TSM"])[0][0] == 385.46)
def level_words(tk, v, lv=None):
    """levelWords in the Pine: stars and note of every list level at the price. lv, when given, are
    an archive's levels rather than the box's."""
    lv = parse(BOXES, tk)[2] if lv is None else lv
    return "\n".join(("*" * st) + ((" " if st else "") + lab if lab else "") for p, st, lab in lv if p == v and (st or lab))
_hid = [(tk, v) for tk in TICKERS for v in sorted({tp for tp, _, _, _ in parse(BOXES, tk)[3]}) if level_words(tk, v)]
print("    %d levels draw as a trigger and had their own note nowhere on the chart" % len(_hid))
# 42 until 14 Dec, when MU's 752.30, a level and a trigger, went with its 12 Dec block. 44 from 15 Dec,
# TSLA's four being 345.84, 346.78, 397.30 and 420.17. Still 44 from 16 Dec, TSLA's four now 346.34,
# 346.78, 357.13 and 397.30: 420.17 is a level only, and 345.84 is 346.34's was line. 41 from 16 Dec,
# when MU's 772, 750 and 734 went with its 14 Dec plan. Still 41 from 17 Dec, TSLA's four now 346.78,
# 346.84, 397.30 and 435.58: 357.13 went with the 16 Dec block, 346.34 is 346.84's was line, and 435.58
# is a trigger for 498.83 and the 550s. 48 from 17 Dec with the user's Friday maps: QQQ's 666 and 659,
# SNDK's 98.50, 95 and 92, and NVDA's 138 and 132. 42 the same day, when SNDK's 8 Dec blocks went with
# its six, 121.02, 110.28, 101.04, 99.25, 88.22 and 78.25. 36 from 19 Dec, when the 12 Dec blocks, AVGO's
# of 14 Dec and META's and AMZN's of 10 Dec went for the Market Leaders weekly of 19 Dec. Its 20
# triggers are levels with words, 16 in their own blocks and 4 in the first box, the 6 Dec levels
# META 679.60, MU 720.69, TSM 318.48 and PLTR 209.58, not entered twice. 34 from 21 Dec, TSLA's two now
# 349.25 and 437.79: the 21 Dec block's day trade lines, 373.20 and 399.46, are sloped levels and no
# trigger, so their notes are on the chart. 36 from 22 Dec, TSLA's four now 349.25, 367.51, 397.30 and
# 437.79: the 23 Dec report's 3-5 d calls hang off a level each. 40 from 27 Dec, when the weekly for the
# week of 28 Dec replaced the eleven 19 Dec blocks: 19 of its triggers are levels with words in their
# own blocks, 3 more than before, and the first box's four and AMD's 382.61 stay.
_h19 = [(tk, v) for tk, v in _hid if tk in LEADERS26 and v in [p for p, _, _ in parse(plan2, tk)[2]]]
check("a level that draws as a trigger keeps its own words, on the trigger's hover",
      "levelWords(float v) =>" in src and "string lw = levelWords(tp)" in src and len(_hid) == 40
      and {("NVDA", 132), ("NVDA", 138), ("QQQ", 659), ("QQQ", 666), ("SNDK", 92), ("SNDK", 95), ("SNDK", 98.50)}
      <= set(_hid)
      and len(_h19) == 19 and ("AMD", 382.61) in _hid
      and {("META", 679.60), ("MU", 720.69), ("TSM", 318.48), ("PLTR", 209.58)} <= set(_hid)
      and [v for tk, v in _hid if tk == "TSLA"] == [351.72, 367.51, 382.29, 397.30, 440.22]
      and level_words("MSFT", 453.76) == "High of the low. Pivot"
      and level_words("MSFT", 457.30, A27["MSFT"][2]).startswith("Channel bottom. A settlement this wk above it & 453.76")
      and level_words("MSFT", 453.14, A19["MSFT"][2]).startswith("Ceiling of the broken support")
      and level_words("TSLA", 351.72) == "Support. Wkly ▼ → 297.38")

# --- a line read twice draws sloped (12 Dec, on request) ---
# The 23 readings retired on 12 Dec were last week's readings of lines the 12 Dec weekly read again.
# Each now stands under its newer reading as a was line, and the Pine draws the level as the line
# through both. What must hold: the price given is what the line reads on the day it holds on, the
# older price on its own day, and a level with one reading never moves.
print("\na line read twice draws sloped")
_lv = {tk: parse(BOXES, tk)[2] for tk in TICKERS}
_was = sorted((tk, lv.was[i][0], lv[i][0]) for tk, lv in _lv.items() for i in range(len(lv)) if lv.was[i])
# TSLA's were added on 13 Dec, from the 14 Dec report: the speed line, the long-term trend line and the
# descending channel bottom, each read again a few cents off (docs/tsla_plan_retired_dec13.txt). The
# 15 Dec review read the first two again, 345.84 and 321.96, a session on, and the channel top, 435.58,
# a weekly bar after the 11 Dec 433.16 (docs/tsla_plan_retired_dec15.txt). The 16 Dec review reads the
# speed line again, 346.34, so 345.84 is its was line now and 345.34 is archived; it names neither the
# trend line nor 321.96, so that pair went with the 15 Dec block (docs/tsla_plan_retired_dec16.txt).
# It names 435.58 and 269.49 as they stood, and the weekly readings before them, 433.16 and 270.88,
# stay as their was lines, dated a weekly bar before the block's day, 9 Dec. The 17 Dec review reads
# the daily speed line again, 346.84, so 346.34 is its was line now and 345.84 is archived
# (docs/tsla_plan_retired_dec17.txt); 435.58 and 269.49 again as they stood, their was lines dated
# 10 Dec, a weekly bar before that Thursday. The 21 Dec commentary reads six of the 17 Dec lines again,
# so 435.58, 420.17, 346.78, 346.84, 269.49 and 231.35 are the was lines of 437.79, 422.51, 349.25,
# 347.83, 268.09 and 231.55, and 433.16, 346.34 and 270.88 are archived (docs/tsla_plan_retired_dec21.txt).
# The steep daily channel's two lines take their 14 Dec values from the candles, at the owner's word.
# The 23 Dec report reads four of the weekly lines again at the same prices, so 435.58, 420.17, 346.78
# and 269.49 stay the was lines of 437.79, 422.51, 349.25 and 268.09, dated a weekly bar before the
# block's Wednesday, 16 Dec, and the daily speed line a third time, 348.83. Its was line is 346.84 of
# Thu 17 Dec, not 347.83 of Mon 21: the steps are 0.50 a session, and over two calendar days the script
# would climb 3.50 a week, 4.00 over the chart by 12 Jan with the weekends and holidays; over six, the
# reading that spans a weekend, it stays within 0.81. The channel, 231.55 and 347.83 went to the archive
# (docs/tsla_plan_retired_dec22.txt), where the checks below still read them.
TSLA_WAS = [("TSLA", 231.55, 231.74), ("TSLA", 268.09, 266.70), ("TSLA", 349.25, 351.72), ("TSLA", 422.51, 424.85),
            ("TSLA", 437.79, 440.22)]
# The 22 pairs of 12 Dec went with their blocks on 19 Dec (docs/market_leaders_retired_dec19.txt). The
# Market Leaders weekly of 19 Dec read 24 of its lines again: 19 last read on 12 Dec, whose readings
# are their was lines now, and 5 last read on 6 Dec, the first-box lines retired the same day.
WAS19 = sorted([
    ("AMD", 387.88, 393.15), ("AMD", 519.56, 524.83), ("AMD", 630.67, 627.89),
    ("AMZN", 239.45, 240.12), ("AMZN", 283.59, 285.24), ("AMZN", 291.88, 292.12), ("AMZN", 309.10, 309.78),
    ("GOOGL", 181.70, 182.65), ("GOOGL", 252.95, 253.43), ("GOOGL", 292.63, 290.12), ("GOOGL", 332.57, 329.59),
    ("INTC", 56.94, 55.70), ("INTC", 102.21, 100.05),
    ("META", 509.77, 509.21), ("META", 543.58, 547.84), ("META", 805.45, 807.59),
    ("MSFT", 350.60, 350.66), ("MU", 538.38, 517.38),
    ("SPCX", 137.34, 134.86), ("SPCX", 151.54, 149.06), ("SPCX", 180.97, 181.98),
    ("TSM", 291.48, 292.13), ("TSM", 384.82, 385.43), ("TSM", 453.57, 450.18)])
FIVE6 = [("GOOGL", 181.70), ("META", 509.77), ("META", 543.58), ("MU", 538.38), ("SPCX", 180.97)]
check("the 19 Dec blocks, in their archive, carry the 24 was lines of 19 Dec: 19 dated 12 Dec, the five\n"
      "        first-box lines 6 Dec",
      sorted((tk, A27[tk][2].was[i][0], A27[tk][2][i][0]) for tk in A27 for i in range(len(A27[tk][2]))
             if A27[tk][2].was[i]) == WAS19
      and sorted((tk, A27[tk][2].was[i][0]) for tk in A27 for i in range(len(A27[tk][2]))
                 if A27[tk][2].was[i] and A27[tk][2].was[i][1] == "2026-12-06") == FIVE6
      and all(set(A27[tk][2].froms) == {"2026-12-19"} for tk in A27))
# The weekly for the week of 28 Dec read 26 lines of the 19 Dec blocks again and one more, MSFT's rising
# channel bottom, drawn flat at 457.30 on 19 Dec: 27 was lines, every one dated 19 Dec.
WAS26 = sorted([
    ("AMD", 393.15, 398.42), ("AMD", 524.83, 530.10), ("AMD", 627.89, 625.11),
    ("AMZN", 240.12, 240.78), ("AMZN", 285.24, 286.89), ("AMZN", 292.12, 292.37), ("AMZN", 309.78, 310.47),
    ("AVGO", 349.66, 345.74), ("AVGO", 386.69, 382.96), ("AVGO", 542.73, 544.38),
    ("GOOGL", 253.43, 253.90), ("GOOGL", 329.59, 326.61),
    ("INTC", 55.70, 54.46), ("INTC", 100.05, 97.88),
    ("META", 509.21, 508.92), ("META", 547.84, 549.97), ("META", 807.59, 809.73),
    ("MSFT", 457.30, 461.46), ("MU", 517.38, 506.88), ("MU", 974.06, 962.90), ("PLTR", 258.78, 259.65),
    ("SPCX", 134.86, 132.37), ("SPCX", 149.06, 146.57), ("SPCX", 181.98, 182.49),
    ("TSM", 292.13, 292.79), ("TSM", 385.43, 386.03), ("TSM", 450.18, 446.79)])
# On 27 Dec the user sent the weekly charts behind that weekly, and five lines drawn on them but not
# spoken went in, each with its last reading as its was line: PLTR's and AMZN's of 12 Dec, from the
# blocks retired 19 Dec, GOOGL's 3-4 yr trend line of 19 Dec, and GOOGL's steep line, flat in the first
# box at its 6 Dec reading until then (docs/googl_level_retired_dec27.txt). The sixth, PLTR's 143.49,
# is flat.
CHART27 = sorted([("AMZN", 199.43, 200.58), ("AMZN", 212.41, 213.55), ("GOOGL", 182.65, 183.12),
                  ("GOOGL", 363.23, 371.43), ("PLTR", 146.89, 144.80)])
CHART27_ON = {("AMZN", 200.58): "2026-12-12", ("AMZN", 213.55): "2026-12-12", ("GOOGL", 183.12): "2026-12-19",
              ("GOOGL", 371.43): "2026-12-06", ("PLTR", 144.80): "2026-12-12"}
_was19 = [w for w in _was if w[0] != "TSLA"]
check("37 levels carry a was line: 27 read in the eleven blocks of 26 Dec, 5 from the charts of 27 Dec\n"
      "        and TSLA's 5 of 28 Dec",
      len(_was) == 37 and _was19 == sorted(WAS26 + CHART27)
      and [w for w in _was if w[0] == "TSLA"] == TSLA_WAS
      and plan2.count("\nwas ") == 32 and plan1.count("\nwas ") == 5)
# TSM's 385.43 is the one older reading still in the box: the 28 Dec weekly gives a new falling channel
# top at the same price, the trigger above, beside 386.03, the line 385.43 read a week on.
check("every older reading is in the 27 Dec archive, as it stood, and in neither box but as a was line,\n"
      "        TSM's 385.43 aside, given anew as a new line",
      all(o in [v for v, _, _ in A27[tk][2]] for tk, o, _ in WAS26)
      and [(tk, o) for tk, o, _ in WAS26 if o in [v for v, _, _ in parse(BOXES, tk)[2]]] == [("TSM", 385.43)]
      and _lv["TSM"].was[[v for v, _, _ in _lv["TSM"]].index(385.43)] is None)
check("the 27 stand in blocks dated 26 Dec, each dated 19 Dec, the weekend before, so each steps a week's move",
      all(lv.froms[i] == "2026-12-26" and lv.was[i][1] == "2026-12-19"
          for tk, lv in _lv.items() if tk != "TSLA" for i in range(len(lv))
          if lv.was[i] and (tk, lv[i][0]) not in CHART27_ON))
check("the 5 chart lines stand in the 26 Dec blocks, each dated the day of its last reading, so each steps\n"
      "        that difference over the weeks between: 2 for PLTR's and AMZN's, 1 for 183.12, 3 for 371.43",
      {(tk, lv[i][0]): lv.was[i][1] for tk, lv in _lv.items() for i in range(len(lv))
       if lv.was[i] and (tk, lv[i][0]) in CHART27_ON} == CHART27_ON
      and all(_lv[tk].froms[[v for v, _, _ in _lv[tk]].index(n)] == "2026-12-26" for tk, n in CHART27_ON))
check("TSLA's 5 stand in the block dated 28 Dec, each dated a weekly bar before its Monday, 21 Dec, so each\n"
      "        steps its own weekly move",
      [(lv[i][0], lv.froms[i], lv.was[i][1]) for lv in (_lv["TSLA"],) for i in range(len(lv)) if lv.was[i]]
      == [(v, "2026-12-28", "2026-12-21") for v in (440.22, 424.85, 351.72, 266.70, 231.74)])
# The 349.33 daily speed line stood in the 24 Dec block until 26 Dec, and its was line is checked there.
_s33 = t26sr, [v for v, _, _ in t26sr].index(349.33)
_chart33 = {"2026-12-28": 1, "2026-12-31": 4, "2027-01-05": 6, "2027-01-12": 11}
_d24 = _dt.date(2026, 12, 24)
_off33 = lambda at: max(abs(at(d) - (349.33 + 0.5 * k)) for d, k in _chart33.items())
check("349.33, in the 24 Dec block, slopes 0.36 a calendar day from 346.84, within 1.27 of the speed line's 0.50\n"
      "        a session through 12 Jan, Christmas and New Year's Day closed; from 348.83 of 23 Dec, 4.00 over",
      round((349.33 - 346.84) / 7, 4) == 0.3557
      and round(_off33(lambda d: lv_at(*_s33, d)), 2) == 1.27
      and round(_off33(lambda d: 349.33 + 0.5 * (_dt.date.fromisoformat(d) - _d24).days), 2) == 4.00)
check("a reading made at a weekend holds from the Monday after: 26 Dec from 28 Dec, 19 Dec from 21 Dec,\n"
      "        12 Dec from 14 Dec, 6 Dec from 7 Dec",
      str(roll_day("2026-12-26")) == "2026-12-28" and str(roll_day("2026-12-19")) == "2026-12-21"
      and str(roll_day("2026-12-12")) == "2026-12-14" and str(roll_day("2026-12-06")) == "2026-12-07"
      and str(roll_day("2026-12-10")) == "2026-12-10" and str(roll_day("2026-12-15")) == "2026-12-15")
def _line(tk, px):
    lv = _lv[tk]
    return lv, [v for v, _, _ in lv].index(px)
_ok_new = _ok_old = _ok_next = True
for tk, o, n in _was:
    lv, i = _line(tk, n)
    _ok_new = _ok_new and lv_at(lv, i, roll_day(lv.froms[i])) == n
    _ok_old = _ok_old and abs(lv_at(lv, i, roll_day(lv.was[i][1])) - o) < 1e-9
    _nwk = (roll_day(lv.froms[i]) - roll_day(lv.was[i][1])).days / 7
    _ok_next = _ok_next and abs(lv_at(lv, i, "2027-01-04") - (n + (n - o) / _nwk)) < 1e-9
check("on its own day each reads the price given, to the cent, Mon 28 Dec for the 26 Dec readings and\n"
      "        TSLA's, and on its older day the older one", _ok_new and _ok_old)
check("a week on, Mon 4 Jan, each of the 37 has moved a week's step again: its two readings' difference,\n"
      "        over the weeks between them", _ok_next)
# The five chart lines against what was read before. PLTR's and AMZN's upper line were read on 6 and
# 12 Dec, GOOGL's trend line on 6 and 19 Dec: on Mon 28 Dec each line through those two stood within a
# cent of the chart. AMZN's lower line does not: 198.29 of 6 Dec to 199.43 of 12 Dec is 1.14 a week,
# twice its twin's 0.57, and the chart reads 200.58, the 0.575 a week its line shows on the chart. The
# 6 Dec reading is the odd one, and the 12 Dec one is its was line.
_c3 = {}
for tk, prs in RETIRED_PAIRS.items():
    for o6, n12 in prs:
        for t2, o, n in CHART27:
            if t2 == tk and o == n12:
                _c3[(tk, n)] = round(abs(n - (n12 + 2 * (n12 - o6))), 2)
_c3[("GOOGL", 183.12)] = round(abs(183.12 - (182.65 + (182.65 - 181.70) / 2)), 2)
print("    chart lines against the line through their two readings before: "
      + ", ".join("%s %.2f %.2f off" % (tk, n, d) for (tk, n), d in sorted(_c3.items())))
check("PLTR 144.80, AMZN 213.55 and GOOGL 183.12 each stand within a cent of the line through the two\n"
      "        readings before; AMZN 200.58 is 1.13 off it, the 6 Dec 198.29 being the odd reading",
      _c3 == {("PLTR", 144.80): 0.01, ("AMZN", 213.55): 0.00, ("AMZN", 200.58): 1.13, ("GOOGL", 183.12): 0.0})
check("GOOGL's steep line, 363.23 on 6 Dec and 371.43 on 26 Dec, steps 2.73 a week",
      round((371.43 - 363.23) / 3, 2) == 2.73
      and abs(lv_at(*_line("GOOGL", 371.43), "2027-01-04") - 374.16) < 0.01)
check("each older reading is in an archive and in neither box but as a was line: 146.89, 212.41 and 199.43\n"
      "        in the 19 Dec one, 182.65 in the 27 Dec one, 363.23 in GOOGL's",
      all(o in [v for v, _, _ in (A19 if o in (146.89, 212.41, 199.43) else A27)[tk][2]]
          for tk, o, _ in CHART27 if o != 363.23)
      and not [(tk, o) for tk, o, _ in CHART27 if o in [v for v, _, _ in parse(BOXES, tk)[2]]])
ARCH_G = pathlib.Path(__file__).resolve().parent.parent / 'docs' / 'googl_level_retired_dec27.txt'
_ag = ARCH_G.read_text(encoding='utf-8') if ARCH_G.exists() else ""
_ag_lv = parse(_ag[_ag.index("\nGOOGL:\n") + 1:], "GOOGL")[2] if "\nGOOGL:\n" in _ag else []
check("GOOGL's first-box line is archived verbatim, parses back, and GOOGL has no first-box block left",
      [v for v, _, _ in _ag_lv] == [363.23]
      and "363.23 -  Steep rising line, broken in Oct. Drawn on the chart, not discussed in the commentary" in _ag
      and "GOOGL:" not in plan1 and "Add the six lines" in _ag)
# PLTR's 143.49 is the low settlement price of November, and each chart's readout is Thursday's candle.
_p24 = _ld24["PLTR"]
_nov = [j for j in range(len(_p24['t'])) if _p24['t'][j].startswith("2026-11")]
check("PLTR 143.49 is the lowest close of November, 20 Nov",
      min((_p24['c'][j], _p24['t'][j]) for j in _nov) == (143.49, "2026-11-20"))
_RO = {"PLTR": (209.55, 206.94, 208.16, 0.33), "AMZN": (275.60, 273.15, 274.21, 0.97),
       "GOOGL": (293.52, 290.90, 292.91, 3.49), "MU": (783.35, 755.28, 760.19, -10.84),
       "META": (744.64, 729.51, 736.89, 6.67), "MSFT": (466.88, 462.58, 466.63, 6.42)}
check("the charts sent 27 Dec are of Thu 24 Dec: each readout's high, low, close and change are Yahoo's\n"
      "        candle of that day to the cent, PLTR, AMZN, GOOGL, MU, META and MSFT",
      all(_ld24[tk]['t'][-1] == "2026-12-24"
          and (_ld24[tk]['h'][-1], _ld24[tk]['l'][-1], _ld24[tk]['c'][-1],
               round(_ld24[tk]['c'][-1] - _ld24[tk]['c'][-2], 2)) == ro for tk, ro in _RO.items()))
# Fourteen lines have now been read three times, on 6, 12 and 19 Dec. A line drawn through the first
# two readings stood on Mon 21 Dec where the third reading put it, to within a cent: the sloped lines
# drawn since 12 Dec were where the weekly said they were. INTC's 100.05 cannot count, being read from
# the spoken "1.05" by this very step (plan_notes.txt); the other thirteen were spoken or charted whole.
_three = [(tk, o6, n12, n19) for tk, prs in RETIRED_PAIRS.items() for o6, n12 in prs
          for t2, o, n19 in WAS19 if t2 == tk and o == n12]
_off3 = [(round(abs(n19 - (n12 + (n12 - o6))), 2), tk, n19) for tk, o6, n12, n19 in _three]
print("    read three times: " + ", ".join("%s %.2f %.2f off" % (tk, n, d) for d, tk, n in _off3))
check("of the 14 lines read on 6, 12 and 19 Dec, each 19 Dec reading is within a cent of where the line\n"
      "        through the first two stood on Mon 21 Dec, INTC's 100.05 aside, it being read that way",
      len(_three) == 14 and all(d <= 0.01 for d, tk, n in _off3 if (tk, n) != ("INTC", 100.05)))
# 21 of the 26 Dec readings are the third of their line: 16 read on 12 and 19 Dec before, and the five
# first-box lines on 6 and 19 Dec, two weeks apart, so the line through them steps half their difference
# a week. Each 26 Dec reading lands within a cent of where the line through the other two stood on
# Mon 28 Dec, INTC's 97.88 among them: the "1.05" read as 100.05 a week ago was the line.
_three26 = []
for tk, o19, n26 in WAS26:
    for t2, oo, n19 in WAS19:
        if t2 == tk and n19 == o19:
            _wk = 1.0 if (tk, oo) not in FIVE6 else 0.5
            _three26.append((round(abs(n26 - (n19 + (n19 - oo) * _wk)), 2), tk, n26))
print("    read three times to 26 Dec: " + ", ".join("%s %.2f %.2f off" % (tk, n, d) for d, tk, n in _three26))
check("of the 21 lines read a third time on 26 Dec, each reading is within a cent of where the line through\n"
      "        the two before stood on Mon 28 Dec",
      len(_three26) == 21 and all(d <= 0.01 for d, _, _ in _three26))
# The steep daily channel steps a seventh of its week's move a day, 24.67, five sessions of 4.93. The
# script counts calendar days, so it is exact Monday to Monday and lags the chart midweek, by 1.41 a
# session: on Thu 24 Dec its two lines read 383.77 and 410.03 where the channel stands at 388.00 and
# 414.26 (plan_notes.txt). The labels said the move, ↗ 24.67/wk. The channel went with the 21 Dec block
# on 22 Dec, so this and the meeting below read the archive.
_ts = {n: _line("TSLA", n) for _, _, n in TSLA_WAS}
_ts = {n: (t22sr, [v for v, _, _ in t22sr].index(n)) for n in (373.20, 399.46, 268.09, 231.55)}
print("    TSLA on Thu 24 Dec: 373.20 reads %.2f, 399.46 reads %.2f; on Mon 28 Dec %.2f and %.2f"
      % tuple(lv_at(*_ts[n], d) for d in ("2026-12-24", "2026-12-28") for n in (373.20, 399.46)))
check("TSLA's archived channel lines on Mon 28 Dec, five sessions on, read 397.87 and 424.13, where the\n"
      "        candle fit puts them, and on Thu 24 Dec 383.77 and 410.03, 4.23 under it",
      [round(lv_at(*_ts[n], "2026-12-28"), 2) for n in (373.20, 399.46)] == [397.87, 424.13]
      and [round(lv_at(*_ts[n], "2026-12-24"), 2) for n in (373.20, 399.46)] == [383.77, 410.03]
      and [round(v + 3 * _cs, 2) for v in (373.20, 399.46)] == [388.00, 414.26]
      and [round(v + 5 * _cs, 2) for v in (373.20, 399.46)] == [397.87, 424.13])
# He has 268.09, the falling channel bottom, converging with 231.55 later this spring, in the 240s by
# then. Drawn from the two weekly readings each, they meet at the end of May 2027 at about 236, so
# the script puts the meeting a little lower than he does. The 23 Dec report does not give 231.55, so the
# meeting is the 21 Dec block's, from the archive; 268.09 keeps the same weekly step in the live block.
_cb, _cf = _ts[268.09], _ts[231.55]
_meet = next(d for d in (_dt.date(2026, 12, 21) + _dt.timedelta(days=k) for k in range(400))
             if lv_at(*_cb, d) <= lv_at(*_cf, d))
print("    TSLA's channel bottom meets the long-term line on %s at %.2f" % (_meet, lv_at(*_cf, _meet)))
check("TSLA's channel bottom 268.09 meets the rising 231.55 at the end of May 2027 (%s), about 236" % _meet,
      _meet.year == 2027 and _meet.month in (5, 6) and 235 < lv_at(*_cf, _meet) < 237)
# MU's 992.50, was 996.38, was the case here until its block went on 14 Dec: 994.16 on Fri 11 Dec and
# 990.28 on Fri 18 Dec. TSM's 453.57, was 456.96, took its place until it went with its block on
# 19 Dec. The weekly read that line again at 450.18, where 453.57 drew it for Mon 21 Dec, so the line
# is the same one and reads the same on every day.
# On 26 Dec it read 446.79, as 450.18 drew it for Mon 28 Dec, and that is its line now.
_mu, _mi = _line("TSM", 446.79)
print("    TSM 446.79, was 450.18: Fri 11 Dec %.2f, Mon 14 Dec %.2f, Fri 18 Dec %.2f, Mon 21 Dec %.2f, Mon 28 Dec %.2f"
      % tuple(lv_at(_mu, _mi, d) for d in ("2026-12-11", "2026-12-14", "2026-12-18", "2026-12-21", "2026-12-28")))
check("between and after, a seventh of the week's move a day: TSM's 446.79 reads 451.63 on Fri 18 Dec and\n"
      "        455.02 on Fri 11 Dec, as 450.18 and 453.57 did, 450.18 on Mon 21 Dec and 443.40 on Mon 4 Jan",
      round(lv_at(_mu, _mi, "2026-12-18"), 2) == 451.63 and round(lv_at(_mu, _mi, "2026-12-11"), 2) == 455.02
      and round(lv_at(_mu, _mi, "2026-12-21"), 2) == 450.18 and round(lv_at(_mu, _mi, "2026-12-28"), 2) == 446.79
      and round(lv_at(_mu, _mi, "2027-01-04"), 2) == 443.40)
check("a level with one reading never moves, whatever the day",
      all(lv_at(lv, i, d) == lv[i][0] for lv in _lv.values() for i in range(len(lv)) if not lv.was[i]
          for d in ("2026-11-30", "2026-12-14", "2027-03-31")))
check("AMD's 398.42 and 530.10 carry the 19 Dec readings, 393.15 and 524.83, as was lines; 382.61 and 514.29,\n"
      "        the 6 Dec ones, still stand as levels under the restored call",
      [(o, n) for tk, o, n in _was if tk == "AMD" and n in (398.42, 530.10)] == [(393.15, 398.42), (524.83, 530.10)]
      and {382.61, 514.29} <= {v for v, _, _ in parse(plan1, "AMD")[2]})
check("a was line that is not directly under a level of a dated block sets nothing",
      parse("X:\nfrom 2026-12-12\nbias b\nwas 9 on 2026-12-06\n10 -  a", "X")[2].was == [None]
      and parse("X:\n10 -  a\nwas 9 on 2026-12-06", "X")[2].was == [None]
      and parse("X:\nfrom 2026-12-12\n10 -  a\nwas 9 on 2026-12-06", "X")[2].was == [(9.0, "2026-12-06")]
      and parse("X:\nfrom 2026-12-12\n10 -  a\nwas 9 on 2026-12-19", "X")[2].was == [None])
check("a was line is not taken for a level or a ticker", all(len(lv) == len(lv.was) for lv in _lv.values())
      and not [v for lv in _lv.values() for v, _, _ in lv if v == 2026])
check("the Pine reads the line, steps the level a day at a time and never touches the price given",
      'else if str.startswith(str.lower(lead), "was ")' in src and "srWas.set(wasFor, wv)" in src
      and "v += (v - w) * math.round((dayStart(t) - a2) / 86400000.0) / math.round((a2 - srWasT.get(i)) / 86400000.0)" in src
      and "srPx.set(" not in src and "float v     = lvAt(i, tNow)" in src and "int   tNow  = na(time_close) ? time : math.min(timenow, time_close - 1)" in src)
check("a sloped line runs from its older reading to today, then flat to its label",
      "dLines.push(line.new(x0, lvAt(i, x0), time, lvAt(i, time), xloc = xloc.bar_time" in src and "if time > x0" in src
      and "addLine(slp ? bar_index : minor ? xr - 8 : planX, v, xr, v" in src)
check("a trigger stays where the call put it: only levels that are not triggers are drawn sloped",
      "if srSt.get(i) >= srMinStars and not (showTrig and isTrigger(srPx.get(i)))" in src
      and "addLine(planX, tp, xr, tp, color.new(tc, 15), 2, line.style_dashed)" in src)

# --- the days each level was tested (12 Dec, on request) ---
# testDay in the Pine, mirrored over the stored daily candles. A day that came within 0.10 of its
# ATR of a level tested it, from above where the close before was above, from below where it was
# below, and its own close says whether the level held.
print("\nthe days each level was tested")
def count_tests(tk, reach=0.10, win_from="2026-11-30"):
    """swing_plan.count_tests, testDay in the Pine, over tk's daily candles in the fixtures."""
    return _swp.count_tests(_lv[tk], DB[tk], reach, win_from)
_tt = {tk: count_tests(tk) for tk in TICKERS}
for px in (428.14, 417.83, 350.13):
    print("    TSLA %.2f: held %d, closed through %d, last %s" % (px, _tt["TSLA"][px]['held'], _tt["TSLA"][px]['lost'], _tt["TSLA"][px]['last']))
check("TSLA 417.83 since 30 Nov: tested on five days, held three, closed through two, last on 4 Dec",
      (_tt["TSLA"][417.83]['held'], _tt["TSLA"][417.83]['lost'], _tt["TSLA"][417.83]['last'], _tt["TSLA"][417.83]['ok'])
      == (3, 2, "2026-12-04", False))
check("TSLA 350.13: held on 8 Dec, closed through on 9 Dec, held from below on 10 and 11 Dec",
      (_tt["TSLA"][350.13]['held'], _tt["TSLA"][350.13]['lost'], _tt["TSLA"][350.13]['last'], _tt["TSLA"][350.13]['ok'])
      == (3, 1, "2026-12-11", True))
# SNDK's 88.22 went with its 8 Dec blocks on 17 Dec, so it is counted from the archive.
_t88 = _swp.count_tests(_snl, DB["SNDK"], 0.10, "2026-11-30")[88.22]
check("SNDK 88.22, archived 17 Dec: the close through it on 10 Dec that the setup review found by hand is counted",
      (_t88['held'], _t88['lost']) == (6, 2))
check("a level of a dated block is counted from its block's day: SPY's from 10 Dec, two days",
      _tt["SPY"][708.87]['since'] == "2026-12-10" and (_tt["SPY"][708.87]['held'], _tt["SPY"][708.87]['lost']) == (1, 1))
check("the 26 Dec blocks have no day to count yet, the candles ending 11 Dec",
      all(st['held'] + st['lost'] == 0 and st['since'] is None for tk in ("MSFT", "GOOGL", "TSM", "SPCX", "INTC")
          for px, st in _tt[tk].items() if _lv[tk].froms[[v for v, _, _ in _lv[tk]].index(px)] == "2026-12-26")
      and sum(1 for tk in ("MSFT", "GOOGL", "TSM", "SPCX", "INTC") for px in _tt[tk]
              if _lv[tk].froms[[v for v, _, _ in _lv[tk]].index(px)] == "2026-12-26") == 24)
check("a level never touched is never counted: TSLA's 557.42",
      (_tt["TSLA"][557.42]['held'], _tt["TSLA"][557.42]['lost']) == (0, 0))
check("the Pine counts on the same daily closes the triggers read, levels with no calls included",
      "testDay(dC1, dC2, dH1, dL1, dA1, dT1)" in src and "testDay(dC, dC1, dH, dL, dA, dT)" in src
      and "testDay(lC.get(k), dPrevC, lH.get(k), lL.get(k), lA.get(k), tk)" in src
      and "if anyPlan and dHigher and not na(lC)" in src)
check("a test is within testReach of the day's ATR, and the day's close decides it",
      "bool  dn = p > v and l <= v + a * testReach" in src and "bool  up = p < v and h >= v - a * testReach" in src
      and "bool ok = dn ? c >= v : c <= v" in src and "float v  = lvAt(i, t - 1)" in src)
check("the count is on the label and the days on its hover, a trigger's hover included",
      '"held " + str.tostring(srHeld.get(i)) + "/" + str.tostring(nT)' in src and "string fx = lvFacts(i)" in src)

# --- alerts on a target reached or a window ended (12 Dec, on request) ---
print("\nalerts")
check("one alert a bar names every call whose target was reached or whose time ran out on it",
      "alert(aMsg, alert.freq_once_per_bar)" in src and len(re.findall(r"(?<![A-Za-z.])alert\(\w", src)) == 1
      and 'string what = rgHit.get(i) == 1.0 ? (past ? " reached, after its time" : " reached") : late ? " not reached in its time" : ""' in src)
check("time runs out on the first bar after the window's end, once",
      "bool   late = not na(t1) and time > t1 and not na(tPrev) and tPrev <= t1" in src and "int    tPrev = time[1]" in src)
check("the two trendline alerts are as they were", src.count("alertcondition(") == 2)

# --- the script's size ---
# TradingView refuses a script over 100,256 compiled tokens and counts the text in it as well as
# the code. It shows the count only when the limit is broken: 102,414 on 12 Dec, for a script of
# 39,711 characters of code with the spaces and comments out and 78,188 characters of text, of
# which 52,858 were the two paste boxes and 20,582 settings tooltips. Whether tooltips count is
# not known, so the estimate here takes the code and every string, which reads that script as
# 117,899. The budget is set well under what that script measured.
def size_estimate(text):
    i, n, strs, code = 0, len(text), 0, []
    while i < n:
        ch = text[i]
        if ch in "\"'":
            j = i + 1
            while j < n and text[j] != ch:
                j += 2 if text[j] == "\\" else 1
            strs += j - i - 1
            code.append("S")
            i = j + 1
        elif text[i:i + 2] == "//":
            j = text.find("\n", i)
            i = n if j < 0 else j
        else:
            code.append(ch)
            i += 1
    return len(re.sub(r"\s+", "", "".join(code))), strs
_sz_code, _sz_text = size_estimate(src)
print("\nthe script's size")
print("    code %d characters without spaces or comments, text %d, together %d" % (_sz_code, _sz_text, _sz_code + _sz_text))
check("code and text together stay under 90,000, the script that broke the limit reading 117,899 here",
      _sz_code + _sz_text < 90000)
check("no settings tooltip runs past 120 characters",
      all(len(t) <= 120 for t in re.findall(r'tooltip\s*=\s*"((?:[^"\\]|\\.)*)"\)$', src, re.M)))

print("\ncoverage")
tks = plan_tickers(plan)
print("    plan covers: " + ", ".join(tks))
# planTickers(planText, planText2) in the Pine reads the first box, then the second.
# SNDK, QQQ and NVDA moved to the end on 17 Dec: their older blocks went, leaving each only its
# Friday map at the end of the second box.
# AVGO moved after them on 19 Dec, its 14 Dec block having gone for its 19 Dec one at the end.
# GOOGL moved to the second box's order on 27 Dec, its one first-box line having gone for 371.43.
check("the plan covers exactly TSLA, MSFT, META, MU, SPCX, AMZN, TSM, PLTR, INTC, AMD, AKAM,\n"
      "        then SPY, IWM, VIX, QQQ, SNDK, NVDA, GOOGL and AVGO from the second box",
      tks == ["TSLA", "MSFT", "META", "MU", "SPCX", "AMZN", "TSM", "PLTR", "INTC", "AMD", "AKAM",
              "SPY", "IWM", "VIX", "QQQ", "SNDK", "NVDA", "GOOGL", "AVGO"])
check("the Pine collects the tickers from both boxes", "planTickers(planText, planText2)" in src
      and "for planBox in array.from(planText, planText2)" in src)
# The settings note that listed the tickers went with the other long tooltips on 12 Dec, to get
# the script back under the size limit. The dashboard's own row lists them from the plan.
check("no settings note repeats the ticker list, the dashboard reads it from the plan",
      "as shipped: TSLA" not in src and "planTks" in src)
check("a heading with a colon is not taken for a ticker",
      plan_tickers("Support and Resistance:\nTSLA:\n1 *  x") == ["TSLA"])
check("trendlines draw on every chart by default, built from its own pivots",
      re.search(r'tlEvery = input\.bool\(true,', src) is not None and "bool tlOn = active or tlEvery" in src)
# The trendlines are let through on their own switch. The Fibonacci layer was on that switch too until
# 11 Dec, when it was asked to stay apart from the trendlines: it now draws on any chart while its own
# switch is on, whatever the trendline settings say. Both are built from the chart's own swings, so
# neither is a level filled in for a ticker the plan covers.
check("only the trendlines and their fallback are on the trendline switch: pivot tags and computed levels\n"
      "        still need the plan, and the Fibonacci layer answers to its own", src.count("tlOn") == 3
      and "bool fbOn = tlFb and isFast and showTl and tlOn" in src)
for gate, n in (("if showPiv and active", 2), ("if showTl and tlOn and", 1), ("if showFib and not na(atrv)", 1),
                ("bool fbRows = not active and showFib", 1),
                ("useAuto   = showLv and active and", 1), ("if not active", 1)):
    check("gate present: %s (x%d)" % (gate, n), src.count(gate) == n)

# --- the morning brief (12 Dec, on request): what the last daily close did to the plan ---
print("\nthe morning brief")
_bspec = importlib.util.spec_from_file_location("morning_brief", pathlib.Path(__file__).resolve().parent / "morning-brief.py")
_mb = importlib.util.module_from_spec(_bspec)
_bspec.loader.exec_module(_mb)
_bf = _mb.build(_mb.fixtures())
# The plan as it stood before 17 Dec, the blocks retired that day put back from their archive. Several
# checks below were written on their calls, QQQ's 632.68 and 640.85 and SNDK's 99.25 and 88.22, as the
# cases that show the brief doing a thing at all: a close back through a trigger, a quiet trigger, a
# target reached. They run on it, so the brief stays tested on them, and the live brief is checked too.
# The same goes for the plan before 19 Dec: the 12 Dec calls (PLTR's 184.45, INTC's 56.94, GOOGL's
# 292.63, ...) were the cases for a call that waits for its day. The second box less its eleven blocks
# of 19 Dec, with the 19 Dec archive after it, is that plan: the five first-box lines retired the same
# day are at the archive's end under their tickers, and the parser reads a ticker across both boxes.
# Both plans had TSLA's 17 Dec block in the first box, so it goes back in place of the live one, the
# 28 Dec report's since 26 Dec, from its archive (docs/tsla_plan_retired_dec21.txt). Both had SPY's call below 696.49 too, retired on
# 22 Dec, so it goes back after the call below 702.38 from its archive (docs/spy_call_retired_dec22.txt).
_live_boxes = _mb.sp.BOXES
_spy702 = next(l for l in plan2.split("\n") if l.startswith("< 702.38 => 696.49  "))
_p2_pre19 = "\n\n".join(b for b in plan2.split("\n\n") if "\nfrom 2026-12-26\n" not in b) + "\n\n" + _a19_body.strip()
_p2_pre19 = _p2_pre19.replace("\n" + _spy702 + "\n", "\n" + _spy702 + "\n" + _spy22l + "\n", 1)
check("the plans before 19 and 17 Dec have SPY's call below 696.49 back, once, where it stood",
      _p2_pre19.count("\n" + _spy702 + "\n" + _spy22l + "\n") == 1 and _spy22l not in plan2)
_p1_pre21 = "\n\n".join(_t21_body.strip() if b.startswith("TSLA:\nfrom 2026-12-28\n") else b
                        for b in plan1.split("\n\n"))
_mb.sp.BOXES = (_p1_pre21, _p2_pre19)
_bfp, _bfp1 = _mb.build(_mb.fixtures()), _mb.build(_mb.fixtures(), near=1.0)
_mb.sp.BOXES = (_p1_pre21, _p2_pre19 + "\n\n" + _a17_body.strip())
_bfo, _bfo1 = _mb.build(_mb.fixtures()), _mb.build(_mb.fixtures(), near=1.0)
_b9, _b10 = _mb.build(_mb.fixtures(), asof="2026-12-09"), _mb.build(_mb.fixtures(), asof="2026-12-10")
_mb.sp.BOXES = _live_boxes
check("the brief reads the live boxes again once the plans before 19 and 17 Dec have been replayed",
      _mb.sp.BOXES == BOXES and _mb.build(_mb.fixtures()) == _bf
      and "\nfrom 2026-12-19\n" not in _p2_pre19 and _p2_pre19.count("\nfrom 2026-12-12\n") == 9
      and _p2_pre19.count("\nfrom 2026-12-10\n") == 4 and _p2_pre19.count("\nAVGO:\nfrom 2026-12-14\n") == 1)
def _sec(txt, title):
    """The lines of one section of a brief."""
    out, on = [], False
    for ln in txt.split("\n"):
        if ln.startswith("## "):
            on = ln.startswith("## " + title)
        elif on and ln.startswith("- "):
            out.append(ln[2:])
    return out
check("the brief reads the plan with the code these checks run, and the script's own settings",
      _mb.sp is _swp and _mb.script_defaults() == ("2026-11-30", 0.75))
check("its candles are the fixtures' own, and its ATR is the Fibonacci check's",
      _mb.fixtures() == DB and all(_swp.atr14(DB[tk]) == _fc.atr14(DB[tk]) for tk in DB))
check("it is headed with the last finished session: the close of Fri 11 Dec 2026",
      _bf.startswith("# Swing Levels brief: the close of Fri 11 Dec 2026\n"))
# Until 13 Dec this section carried TSLA's two holding calls above 344.31, in force from the 11 Dec
# close. They went with their block when the 14 Dec report replaced it, so nothing started a clock.
check("fired on 11 Dec: nothing that starts a clock, TSLA's 11 Dec calls having gone with their block",
      _sec(_bf, "Fired") and all("starts no clock" in x for x in _sec(_bf, "Fired"))
      and not any("TSLA" in x for x in _sec(_bf, "Fired")))
# MU's 752.30 was the other until its block was retired on 14 Dec. META's 679.60 call went with its
# 12 Dec block on 19 Dec, and its 19 Dec block made the same call, and its 26 Dec block makes it again.
check("a cross before its call's day is said, and said to start no clock: META 679.60 on 11 Dec, for the\n"
      "        12 Dec call before 19 Dec and for the 26 Dec call now",
      [x.split(",")[0] for x in _sec(_bfp, "Fired") if "starts no clock: the call is dated 12 Dec" in x]
      == ["**META** ▲ close above 679.60"]
      and [x.split(",")[0] for x in _sec(_bf, "Fired") if "starts no clock: the call is dated 26 Dec" in x]
      == ["**META** ▲ close above 679.60"] and len(_sec(_bf, "Fired")) == 1)
check("in force: AMD's 382.61 for 514.29 since 7 Dec with its window, 14 to 21 Dec, as the replay has it",
      "**AMD** ▲ 382.61 → 514.29 (1–2 wk, 14 Dec to 21 Dec). Since 7 Dec. Close 420.28, 94.01 to go (22.4%)" in _sec(_bf, "In force"))
check("in force and the close back through the trigger is said: AKAM's 113.61 and, before 17 Dec, QQQ's 632.68",
      sorted(x[:8] for x in _sec(_bfo, "In force") if "Close is back" in x) == ["**AKAM**", "**QQQ** "]
      and sorted(x[:8] for x in _sec(_bf, "In force") if "Close is back" in x) == ["**AKAM**"]
      and [x[:8] for x in _sec(_bf, "In force")] == ["**AMD** ", "**AKAM**", "**IWM** "])
_nx = _sec(_bfp, "Start at the next close")
# AVGO's < 353.58 and MU's > 752.30 of 12 Dec were among them until their blocks were retired on 14 Dec.
# TSLA's two above 345.34 of 14 Dec went with their block on 15 Dec, and the 15 Dec review's three above
# 345.84 with theirs on 16 Dec. The 16 Dec review had two that Friday's close, 349.17, already
# satisfied, above 346.34 and below 357.13, waiting for Wednesday's close; they went with their block on
# 17 Dec. The 17 Dec review has one, above 346.84, and it waits for Thursday's close, its first session.
# So do the six bear calls of the user's three Friday maps, dated 17 Dec: on the closes of 11 Dec, the
# fixtures' last, QQQ, SNDK and NVDA sat under 659, 95 and 92, and 132.
_nx_wed = [x for x in _nx if "from the close of Thu 17 Dec, the call's first session, if that holds" in x]
check("before 19 Dec, nineteen calls started when the close held: nine of 12 Dec and AVGO's three below 353\n"
      "        of 14 Dec at Monday's, TSLA's one of 17 Dec, above 346.84, and the Friday maps' six below 659,\n"
      "        95, 92 and 132 at Thursday's, the call's first session",
      len(_nx) == 19 and not any("353.58" in x or "752.30" in x or "345.34" in x or "345.84" in x
                                 or "346.34" in x or "357.13" in x for x in _nx)
      and all(any(x.startswith(w) for x in _nx) for w in
          ("**INTC** ▼ 56.94 → 51.28 (3–5 d)", "**GOOGL** ▼ 292.63 → 252.95", "**TSM** ▼ 384.82", "**PLTR** ▲ 146.89",
           "**AVGO** ▼ 353.00 → 346-343", "**AVGO** ▼ 353.00 → 337-334", "**AVGO** ▼ 353.00 → 329-332"))
      and [x.split(":")[0] for x in _nx_wed] == ["**TSLA** ▲ 346.84 → 420.17 (3–5 wk)",
          "**QQQ** ▼ 659.00 → 650-652", "**QQQ** ▼ 659.00 → 640-642", "**SNDK** ▼ 95.00 → 92-93",
          "**SNDK** ▼ 92.00 → 87.20", "**NVDA** ▼ 132.00 → 128-130", "**NVDA** ▼ 132.00 → 123-125"]
      and sum("from the next close if that holds" in x for x in _nx) == 12
      and not any("292.63" in x and "▲" in x for x in _nx) and [x for x in _nx if "TSLA" in x] == _nx_wed[:1])
# On the 11 Dec closes, five calls of 19 Dec are already through and wait for Mon 21 Dec, its first
# session: MSFT's below 457.30, META's above 679.60, MU's above 720.69, TSM's above 318.48 and AVGO's
# below 386.69. The Friday maps' six wait for Thursday's as before. TSLA's 17 Dec call above 346.84
# went with its block on 21 Dec, and the 21 Dec block's below 349.25, through on 11 Dec's close, 349.17,
# waited for Mon 21 Dec with the five until it went with its block on 22 Dec. The 23 Dec report's two
# below, 367.51 for the upper 340s and 349.25 for the 260s, were through on that close, so they waited for
# Wed 23 Dec, their first session, until they went with their block on 24 Dec. The 24 Dec review's three
# below, 382.29 for 367.51 by 29 Dec, 367.51 for the upper 340s and 349.25 for 268.09, are through on it
# too, so they waited for Thu 24 Dec, until they went with their block on 26 Dec. The 28 Dec report's four
# below, 382.29 for 367.51 in 1-3 d, 367.51 for the upper 340s and 351.72 for 297.38 and 266.70, are
# through on it as well, so they wait for Mon 28 Dec. The five 19 Dec calls that waited for Mon 21 Dec,
# MSFT's below 457.30, META's above 679.60, MU's above 720.69, TSM's above 318.48 and AVGO's below
# 386.69, went with their blocks on 27 Dec. The 26 Dec blocks have nine through on the 11 Dec closes, all
# waiting for Mon 28 Dec beside TSLA's four: MSFT's three below 453.76, META's above 679.60, MU's above
# 720.69, SPCX's below 146.57, TSM's above 318.48, PLTR's below 202 and AVGO's below 382.96.
_nl = _sec(_bf, "Start at the next close")
check("nineteen: TSLA's four of 28 Dec, ▼ 382.29, ▼ 367.51 and ▼ 351.72 twice, and nine of the leaders' 26 Dec\n"
      "        blocks at Mon 28 Dec's close, MSFT ▼ 453.76 three times, META ▲ 679.60, MU ▲ 720.69, SPCX ▼ 146.57,\n"
      "        TSM ▲ 318.48, PLTR ▼ 202 and AVGO ▼ 382.96, and the maps' six at Thursday's",
      len(_nl) == 19 and [x.split(":")[0] for x in _nl if "from the close of Mon 28 Dec, the call's first session" in x]
      == ["**TSLA** ▼ 382.29 → 367.51 (1–3 d)", "**TSLA** ▼ 367.51 → 348.23-349.25 (3–5 d)",
          "**TSLA** ▼ 351.72 → 297.38 (2–3 wk)", "**TSLA** ▼ 351.72 → 266.70 (1–2 mo)",
          "**MSFT** ▼ 453.76 → 428.40 (1–3 wk)", "**MSFT** ▼ 453.76 → 398.01 (≤2 mo)", "**MSFT** ▼ 453.76 → 350.66 (2–3 mo)",
          "**META** ▲ 679.60 → 796.25-809.73 (3–5 wk)", "**MU** ▲ 720.69 → 962.90 (by 31 Jan)",
          "**SPCX** ▼ 146.57 → 132.37 (3–5 d)", "**TSM** ▲ 318.48 → 385.43 (2–5 wk)", "**PLTR** ▼ 202.00 → 167.13 (3–5 wk)",
          "**AVGO** ▼ 382.96 → 345.74 (1–2 wk)"]
      and not [x for x in _nl if "Mon 21 Dec" in x]
      and [x for x in _nl if "Thu 17 Dec" in x] == _nx_wed[1:])
# 8 until 13 Dec. TSLA's 14 Dec triggers sat either side of Friday's close, 352.94 above and 345.34
# below, each 0.20 ATR away; the 11 Dec ones were 362.45 and 344.31. The 15 Dec review's two below,
# 346.78 at 0.13 ATR and 345.84 at 0.18, took their place on 15 Dec, and its 376.79 above is 1.48 ATR
# away, so the counts below held. The 16 Dec review's are 346.78 at 0.13 and 346.34 at 0.15; its 357.13
# is under Friday's close, so it starts at the next close and is not within reach. MU's video adds 776.73 above and
# 726.97 below, 0.32 and 0.48 ATR away. AVGO's 14 Dec update adds 370 above at 1.00 ATR, so only at
# near=1.0, and 353 below, which Friday's close is already under. Its 12 Dec block's 353.58 above, 0.14
# ATR away, went with that block on 14 Dec. MU's plan of 14 Dec adds three, 750 below at 0.11 ATR,
# 772 above at 0.24 and 734 below at 0.36, so there were 13 within half an ATR and 25 within one, until
# MU's video block went the same day with 776.73 and 726.97: 11 and 23. The plan went on 16 Dec with its
# three, so 8 and 20, and TSLA's 346.78 is second nearest. The 17 Dec review's two below are 346.84 at
# 0.12 ATR and 346.78 at 0.13, in place of 346.34 and 346.78, so the counts hold and 346.84 is second.
# On 17 Dec QQQ's video block and NVDA's went, and with them three of the 8 within half an ATR, QQQ's
# 640.85 first among them and the quiet one, and five of the 20 within one. The plan before 17 Dec is
# still checked for them; the live brief has 5 and 15 and nothing quiet.
check("within reach is half a daily ATR unless asked, nearest first, and a quiet trigger is called quiet",
      [x.split(" is ")[0] for x in _sec(_bfo, "Within reach")][:3] == ["**QQQ** ▲ close above 640.85",
       "**TSLA** ▼ close below 346.84", "**TSLA** ▼ close below 346.78"]
      and len(_sec(_bfo, "Within reach")) == 8 and len(_sec(_bfo1, "Within reach")) == 20
      and sum("Quiet since it last crossed" in x for x in _sec(_bfo, "Within reach")) == 1
      and [x.split(" is ")[0] for x in _sec(_bf, "Within reach")][:1] == ["**TSLA** ▲ close above 351.72"]
      and len(_sec(_bf, "Within reach")) == 6 and len(_sec(_mb.build(_mb.fixtures(), near=1.0), "Within reach")) == 11
      and not any("Quiet" in x for x in _sec(_bf, "Within reach")))
# 10 within one ATR until 22 Dec, when SPY's call below 696.49 was retired: 0.68 ATR under 11 Dec's close.
# 5 and 15 until 19 Dec. The 19 Dec blocks add two within half an ATR, AVGO's 348.07 at 0.14 and META's
# 679.60 below at 0.30, and with the 12 Dec blocks gone there are 11 within one. 5 and 10 from 21 Dec:
# TSLA's 17 Dec pair below, 346.84 and 346.78, went with its block, and the 21 Dec block's 349.25 above
# is 0.08 over the 11 Dec close, first. Still 5 and 9 from 22 Dec: the 23 Dec report keeps 349.25 above,
# first, its 367.51 below is over that close, so it starts at the next close, and 397.30 is 2.54 ATR off.
# Still 5 and 9 from 24 Dec: the 24 Dec review's 382.29 below is over that close too. Still 5 and 9 from
# 26 Dec: the 28 Dec report's 351.72 above, 2.55 over the 11 Dec close at 0.13 ATR, is first.
# 6 and 11 from 27 Dec, when the leaders' 26 Dec blocks replaced the 19 Dec ones: SPCX's 146.57 above at
# 0.23 ATR, AVGO's 345.74 below at 0.26 and META's 679.60 below at 0.30 within half an ATR, AVGO's
# 348.07 gone with its block; within one, AMD's 398.42, TSM's 318.48, INTC's 51.28 and MSFT's 453.76 above.
check("the 26 Dec triggers within reach: SPCX ▲ 146.57 third, AVGO ▼ 345.74 fourth, META ▼ 679.60 sixth;\n"
      "        within one ATR AMD ▼ 398.42, TSM ▼ 318.48, INTC ▼ 51.28 and MSFT ▲ 453.76 too",
      [x.split(" is ")[0] for x in _sec(_bf, "Within reach")][2:4]
      == ["**SPCX** ▲ close above 146.57", "**AVGO** ▼ close below 345.74"]
      and [x.split(" is ")[0] for x in _sec(_bf, "Within reach")][5] == "**META** ▼ close below 679.60"
      and {"**AMD** ▼ close below 398.42", "**TSM** ▼ close below 318.48", "**INTC** ▼ close below 51.28",
           "**MSFT** ▲ close above 453.76"}
      <= {x.split(" is ")[0] for x in _sec(_mb.build(_mb.fixtures(), near=1.0), "Within reach")})
# Found entering MU's video on 13 Dec. Its < 726.97 was crossed by the 10 Dec close, before the call
# was made, so the replay holds it disarmed until the call's day. The Pine puts that aside on the
# call's first session and arms it again, so a close under it on Mon 14 Dec fires it. The brief
# called it quiet, needing a close 0.75 ATR away first, which the chart would not have done. The
# video block went on 14 Dec; MU's < 734 of that day had the same shape, crossed 4 and 10 Dec, until
# its plan went on 16 Dec. PLTR's > 184.45 of 12 Dec has it too: crossed on 9 Dec, 0.52 ATR away
# on Friday, so within one ATR.
# The call went with its block on 19 Dec, so it runs on the plan before that day.
_pl8 = call("PLTR", 184.45, False, 207.52, rules=_r19["PLTR"])
_pl8m = call("PLTR", 184.45, False, 207.52, (("2026-12-14", 186.00),), rules=_r19["PLTR"])
_bf1 = _bfp1
check("a call dated after its trigger last crossed is not called quiet: PLTR's ▲ 184.45, crossed 9 Dec,\n"
      "        was armed again on Monday and a close above it then fired",
      _pl8['pending'] and not _pl8['armed'] and _pl8['arrows'] == ["2026-12-09"]
      and _pl8m['fire'] == "2026-12-14" and not _pl8m['held']
      and [x for x in _sec(_bf1, "Within reach") if x.startswith("**PLTR** ▲ close above 184.45")]
      and not any("Quiet" in x for x in _sec(_bf1, "Within reach") if x.startswith("**PLTR**")))
# _b9 and _b10 are built above on the plan before 17 Dec, SNDK's 8 Dec calls and QQQ's video among them.
check("as of 9 Dec it reported SNDK's 88.22 reached that day, and the replay's own call agrees",
      _sec(_b9, "Targets") == ["**SNDK** 88.22 reached: low 87.79. From ▼ close below 99.25, in force since 8 Dec"]
      and call("SNDK", 99.25, True, rules=_snr)['hit'] == "2026-12-09")
# In ticker order: with the archive appended, SNDK and QQQ come after IWM.
check("as of 10 Dec it reported the fires of that close: SNDK 88.22, QQQ 632.68, IWM 265",
      sorted(x.split(",")[0] for x in _sec(_b10, "Fired") if "starts no clock" not in x)
      == ["**IWM** ▼ close below 265.00", "**QQQ** ▼ close below 632.68", "**SNDK** ▼ close below 88.22"])
_wk = dict(fire="2026-12-07", win=parse_win("1-2w"))
_wd = dict(fire="2026-12-07", win=parse_win("3-5d"))
_wb = dict(fire="2026-12-07", win=parse_win("2026-12-18"))
check("a window is over on the first session that opens after it: 1–2 wk from 7 Dec on 22 Dec, 3–5 d on 14 Dec",
      (_mb.over(_wk, "2026-12-21"), _mb.over(_wk, "2026-12-22")) == (False, True)
      and (_mb.over(_wd, "2026-12-11"), _mb.over(_wd, "2026-12-14")) == (False, True)
      and (_mb.over(_wb, "2026-12-18"), _mb.over(_wb, "2026-12-21")) == (False, True)
      and _mb.window(dict(fire=None, win=parse_win("1w"))) is None)
# MU joined VIX here on 16 Dec, when its 14 Dec plan, its only calls, was retired. It has a call again
# from 19 Dec, and on the 11 Dec closes SPCX's, GOOGL's, AMZN's, PLTR's and INTC's 19 Dec calls were
# neither through nor within half an ATR. From 27 Dec SPCX and PLTR have a 26 Dec call through or near,
# so three are left: GOOGL, AMZN and INTC. GOOGL is listed after VIX since 27 Dec, its first-box line gone.
_quiet = ("GOOGL", "AMZN", "INTC", "VIX")
check("before 19 Dec VIX and MU had nothing to report; now VIX, with no calls, and three whose 26 Dec calls\n"
      "        are not near, and every other ticker is somewhere in the brief",
      "Nothing to report: MU, VIX." in _bfp and "Nothing to report: AMZN, INTC, VIX, GOOGL." in _bf
      and all("**%s**" % tk in _bf for tk in TICKERS if tk not in _quiet))
check("the brief only reads: it opens no file for writing and runs nothing",
      not re.search(r"open\([^)]*['\"][wa]b?['\"]|subprocess|os\.system|\.write\((?!build)", open(_bspec.origin, encoding='utf-8').read().replace("sys.stdout.write(build", "")))

# --- the ledger brief (12 Dec, on request): the same brief for the stocks outside the plan ---
print("\nthe ledger brief")
_lspec = importlib.util.spec_from_file_location("ledger_brief", pathlib.Path(__file__).resolve().parent / "ledger-brief.py")
_lb = importlib.util.module_from_spec(_lspec)
_lspec.loader.exec_module(_lb)
def _row(tk, price, *setups, checked=None):
    """A ledger row as read_ledger gives it, for a made-up stock."""
    return dict(ticker=tk, name=tk + " Inc.", price=price, priceDate="2026-12-11", rsi=50, trend="flat",
                checked=checked, setups=[dict(dict(slot="main", machine=True, pattern="Ascending Channel",
                timeframe="daily"), **s) for s in setups])
_FRI = "2026-12-11"
check("the ledger's close is the priceDate most of its rows carry, in either kind of quote",
      _lb.majority_day("priceDate: '2026-12-11',\n priceDate: \"2026-12-11\",\n priceDate: '2026-11-30',") == _FRI
      and _lb.majority_day("no dates here") is None)
check("a weekly setup is judged on a Friday and a monthly one on the month's last weekday, a daily one every day",
      (_lb.judged_at("weekly", _dt.date(2026, 12, 14)), _lb.judged_at("weekly", _dt.date(2026, 12, 18))) == (False, True)
      and (_lb.judged_at("monthly", _dt.date(2026, 12, 30)), _lb.judged_at("monthly", _dt.date(2026, 12, 31))) == (False, True)
      and _lb.judged_at("daily", _dt.date(2026, 12, 14)) and _lb.next_session(_FRI) == _dt.date(2026, 12, 14))
_bar = dict(t=[_FRI], h=[99.6], l=[95.0], c=[99.0])
check("a candle within the ledger's 0.5% of a target has reached it, and a setup not yet confirmed needs the close past its confirm",
      _lb.TARGET_TOL == 0.005
      and re.search(r"^TARGET_TOL = 0\.005\b", open(pathlib.Path(__file__).resolve().parent.parent.parent / "pattern_watchlist.py", encoding="utf-8").read(), re.M) is not None
      and _lb.touched(dict(direction="up", stage="confirmed", target=100.0), _bar, _FRI)
      and not _lb.touched(dict(direction="up", stage="confirmed", target=100.2), _bar, _FRI)
      and _lb.touched(dict(direction="down", stage="retest", target=94.6), _bar, _FRI)
      and not _lb.touched(dict(direction="up", stage="signal", target=100.0, confirm=99.5), _bar, _FRI)
      and _lb.touched(dict(direction="up", stage="signal", target=100.0, confirm=98.5), _bar, _FRI)
      and not _lb.touched(dict(direction="up", stage="confirmed", target=100.0), _bar, "2026-12-10"))
_rows = [
    _row("AAA", 50.0, dict(direction="up", stage="confirmed", stageDate=_FRI, confirm=49.0, target=60.0, invalidation=45.0),
                      dict(direction="up", stage="signal", stageDate=_FRI, signal=49.5, confirm=50.5, target=58.0, slot="stored")),
    _row("BBB", 20.0, dict(direction="down", stage="signal", stageDate=_FRI, signal=20.5, confirm=19.5, target=15.0, invalidation=23.0, machine=False)),
    _row("CCC", 10.0, dict(direction="down", stage="confirmed", stageDate=_FRI, confirm=10.5, target=4.0, invalidation=12.0)),
    _row("DDD", 30.0, dict(direction="up", stage="confirmed", stageDate="2026-12-08", confirm=29.0, target=36.0, invalidation=29.4),
                      dict(direction="down", stage="confirmed", stageDate=_FRI, confirm=31.0, target=25.0, dormant=True)),
    _row("EEE", 30.0, dict(direction="up", stage="confirmed", stageDate="2026-12-08", confirm=31.0, target=36.0, invalidation=31.0)),
]
_bl, _bt = _lb.broke_at_close(_rows, _FRI)
check("broke at the close: only a signal or a confirmation dated that close, a hand-posted one first, a far target last, one line a stock and side",
      _bt == ["BBB", "AAA", "CCC"] and "**Posted by hand**" in _bl[0] and "signal on a close below 20.50, confirms on a close below 19.50" in _bl[0]
      and "confirmed on a close above 49.00, close 50.00 → 60.00, 10.00 to go (20.0%)" in _bl[1] and "1 more of its setups broke the same way" in _bl[1]
      and "Far target, a long-horizon drawing." in _bl[2] and _lb.FAR == 0.40)
_el, _et = _lb.at_entry(_rows)
check("back at their entry is the site's Near entry: a shown confirmed break within 3% of its line, and not one past it",
      _lb.NEAR_ENTRY_BAND == 0.03 and _et == ["DDD"] and "close 30.00 is 2.0% above its line at 29.40" in _el[0]
      and re.search(r"NEAR_ENTRY_BAND = 0\.03;", open(pathlib.Path(__file__).resolve().parent.parent.parent / "setupFacets.ts", encoding="utf-8").read()))
_fl, _ft = _lb.fresh(_rows, _FRI)
check("fresh breaks are the ones confirmed in the ten days before the close and not given back: DDD, not EEE under its confirm, not that close's own",
      _lb.FRESH_DAYS == 10 and _ft == ["DDD"] and "confirmed 8 Dec on a close above 29.00" in _fl[0]
      and re.search(r"FRESH_DAYS = 10;", open(pathlib.Path(__file__).resolve().parent.parent.parent / "setupFacets.ts", encoding="utf-8").read()))
_flat = dict(t=["2026-11-%02d" % d for d in range(1, 31)] + [_FRI], h=[11.0] * 31, l=[9.0] * 31, c=[10.0] * 31)
_cache = dict(FFF=_flat, GGG=_flat, HHH=_flat, III=None)
_pend = [
    _row("FFF", 10.0, dict(direction="up", stage="forming", signal=10.6, target=13.0)),
    _row("GGG", 10.0, dict(direction="down", stage="signal", signal=10.2, confirm=10.1, target=8.0, timeframe="weekly")),
    _row("HHH", 10.0, dict(direction="both", stage="forming", breakUp=12.0, breakDown=9.5, goalUp=14.0, goalDown=8.0)),
    _row("III", 10.0, dict(direction="up", stage="forming", signal=10.1, target=13.0)),
]
_wl, _wt = _lb.within_reach(_pend, _FRI, "x", _cache, 0.5)
check("within reach: a forming setup against its signal, a signal against its confirm, an either-way one against the nearer side, in daily ATR",
      _wt == ["HHH", "FFF", "GGG"] and "breaks down on a close below 9.50, 0.50 away (0.25 ATR). Close 10.00 → 8.00" in _wl[0]
      and "signals on a close above 10.60, 0.60 away (0.30 ATR)" in _wl[1]
      and "close is already below 10.10, so it confirms at the next close if that holds" in _wl[2]
      and "Weekly: judged on a Friday's close." in _wl[2] and "Weekly" not in _wl[1]
      and _lb.within_reach(_pend, _FRI, "x", _cache, 0.2)[1] == ["GGG"])
check("a section shows its first lines and names the tickers of the rest, and an empty one says Nothing",
      _lb.capped(["- a", "- b", "- c"], ["A", "B", "C"], 2) == ["- a", "- b", "- and 1 more: C"]
      and _lb.capped([], [], 5) == ["- Nothing."])
check("a finished call is new where the file of the close before did not hold that row",
      _lb.new_rows('[{"ticker":"A","target":1},{"ticker":"B","target":2}]', '[{"target":1,"ticker":"A"}]') == [dict(ticker="B", target=2)]
      and _lb.new_rows(None, None) == [])
_lsrc = open(_lspec.origin, encoding="utf-8").read()
check("the ledger brief only reads: every command it runs is git show, log or rev-parse, and it opens no file for writing",
      set(re.findall(r'subprocess\.run\(\["git", "-C", ROOT, "([a-z-]+)"', _lsrc)) == {"show", "log", "rev-parse"}
      and _lsrc.count("subprocess.run(") == 3 and not re.search(r"open\(|os\.system|urllib|requests", _lsrc))
check("it leaves the Swing plan's tickers to the other brief, by the plan's own list",
      "sp.plan_tickers(sp.plan)" in _lsrc and {"NVDA", "TSLA", "QQQ"} <= {t.upper() for t in plan_tickers(plan)})

# --- what the short names stand for, on hover (12 Dec, on request) ---
print("\nshort names explained on hover")
def _pine_str(name):
    m = re.search(r'const string %s\s*= "([^"]*)"' % name, src)
    return m.group(1) if m else ""
check("the swing tags say what they are: HH, LH, HL, LL, and a plain swing high or low",
      all(w in src for w in ('tg == "HH" ? "Higher high: a swing high above the one before it."',
                             'tg == "LH" ? "Lower high: a swing high below the one before it." : "Swing high"',
                             'tg == "HL" ? "Higher low: a swing low above the one before it."',
                             'tg == "LL" ? "Lower low: a swing low below the one before it." : "Swing low"')))
check("VAH, POC and VAL are spelled out with the share of volume set in the inputs, and PW and its like as the previous period",
      'string band = str.tostring(vpVaPct) + "% of the volume"' in src
      and all(w in src for w in ('"VAH: value area high, the top of the prices that held "', '"POC: point of control, the price with the most volume"',
                                 '"VAL: value area low, the bottom of the prices that held "', '(prev ? ", previous " : ", this ") + vpWord', '(prev ? vpPrev + " " : "")'))
      and re.search(r'addTag\(p, "  " \+ nm, c\)\n        setTip\(ex\)', src) is not None)
check("VWAP and AVWAP are spelled out on their own labels, and on the label they fold onto",
      'string vwTip = "VWAP: volume-weighted average price, the average price paid this " + vpWord' in src
      and 'string avTip = "AVWAP: anchored VWAP, the average price paid by everyone who traded since the "' in src
      and "vwStub(vwMid, vpWord, vwTip)" in src and "setTip(tip)" in src and "setTip(avTip)" in src and ", vwTip)" in src and ", avTip)" in src)
check("a Fibonacci label says what the number is, drawn or folded onto a pasted line",
      _pine_str("FIB_SAYS").startswith("Fib: Fibonacci retracement. 0.618 is 61.8% of the swing given back from its high.")
      and 'setTip("Fib " + fNm.get(j) + "  " + mark + "\\n" + FIB_SAYS)' in src)
check("the dashboard's fib, value, ATR, last-signal and drawn rows explain themselves on their names",
      'tooltip = FIB_SAYS + (fibTip == "" ? "" : "\\n" + fibTip)' in src and 'tooltip = VP_SAYS + (vpTip == "" ? "" : "\\n" + vpTip)' in src
      and all(w in _pine_str("VP_SAYS") for w in ("VWAP:", "AVWAP:", "VAH, VAL:", "POC:", "PD, PW, PM, PQ, PY:"))
      and _pine_str("ATR_SAYS").startswith("ATR: average true range") and src.count("dTip(dash, r, ATR_SAYS)") == 2
      and 'table.cell_set_tooltip(tb, 0, r, t)' in src and src.count("dTip(dash, ") == 8
      and src.count("NEAR_SAYS)") == 4 and 'const string NEAR_SAYS = "Near swings: ' in src)
check("every explanation is one line of at most 300 characters",
      all(0 < len(_pine_str(n)) <= 300 for n in ("FIB_SAYS", "VP_SAYS", "ATR_SAYS"))
      and len(_pine_str("NEAR_SAYS")) + len(_pine_str("ATR_SAYS")) <= 300)

print("\nRESULT:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 1)
