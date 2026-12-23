# FIX-FN9 handoff (g8-math/fn9, Dot's independent QA of 2026-12-23 12:55 UTC)

| Field | Value |
|---|---|
| Seat / session | FIX-FN9 / session_01GJ5WbC7PiR5LP4hi6bmBb2 (built and fixed none of fn9 before) |
| Work branch | `claude/affectionate-cannon-lo80nc` (pushed into `claude/v2-all`) |
| Base commit of `claude/v2-all` | 8ab6d56 |
| Ask, Dot's words (needs-fix.json) | hook a prediction, then why jar 1 to jar 20 is 19 gaps, then a new transfer; teach5 a non-arithmetic example and the name; teach3 the unit step in x; coin stack only where it is the real amount; header shows the real steps; check number typing |
| Files I changed | `v2/app/g8-math/fn9.js`; `docs/v2-all/program/l8-checks/chkl8a.js` (stand-ins + plot keys); `audit.json` (fn9 row) |

## Done (each defect)
1. **Hook:** jar 20 is now a guess (screen `hook2`: about 30 / about 60 / about 100, nothing scored, "Just a guess. We will work it out soon."). The old scored jar-20 pick is gone. teach5 shows the gaps (jar 1 to jar 4 drawn with +3 between: 3 gaps; so jar 20: 19), works 5 + 19 x 3 = 62 and shows "Your guess was ...". The new transfer he does himself is we4 (a new term on the chart), then the try and the check.
2. **teach5:** title "An arithmetic sequence: the same step."; step 2 is a non-example, 1, 2, 4, 8 (+1, +2, +4: not arithmetic).
3. **teach3:** "x goes up by 1. Each time, y goes up 4. So 4x."; picture "x: up 1 -> y: up 4"; rule box "When x goes up by 1, the step in y is the number times x."
4. **Coin stacks:** the chart point is a plain dot (no coin-stack picture); the grower no longer puts coin stacks by the jars: it labels the points he placed, e.g. (3, 7), on the table (PV.keep, as g3 est1). "Put its coins" -> "Put its point".
5. **Header:** "Answers 0 of 21" (9 Together + 6 Try it + 6 check), was "Jars 0 of 40".
6. **Number typing:** typed 7 + Enter on a pad (review1) by keyboard: right, cheer shown. The check has no pad (all chart, pick, who).
Kept: the y = 2x + 3 teaching, the chart practice.

## Tests (Claude, emulated Chromium, not a Chromebook)
- Robot (`run-test.js v2/tests/g2-math-pv.js`, G2ONLY=g8-math/fn9): Done at 1366 (3 stars) and 390 with misses (2 stars), FAILS 0. Screens looked at: hook2, teach3, teach5 (each step), a chart item and a check at 1366, a Try it at 390.
- mistakes.js: 0 found. tworight: 0. hint-answer: no fn9 line. chkl8a: 6300 items, 0 bad (it was broken before this seat: no PV.playDemo stand-in, and plot keys read as pad keys; fixed).
- audit.py: meets every rule (with `docs/v2-gallery/reviews` in the copy; without it, audit.py wrongly says "no review"). The earlier review predates this fix, so the fresh look below is still needed.

## Open
- **A fresh look by another session** (not me): 1366 + 390, teaching gate, then `look.js add` and a review score (pool row LOOK-M8 covers fn9).
- chkl8a still reports slope9 "sum not read" (60; its chart items predate the checker; not fn9): for the slope9 owner.
- Ledger not regenerated: `passes.py` in a lane checkout rewrites every row (missing review files); COORD regenerates it on a full copy.
