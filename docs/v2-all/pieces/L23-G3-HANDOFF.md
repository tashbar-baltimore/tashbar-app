# L23-G3 HANDOFF (Grade 3 math FIX batch, Monday core sprint)

Seat L23-G3, session_01T5wrcmCmzQTWTknGobFeSf. Taken over 2026-12-22 04:45 UTC from L-23 (session_019CjfB7V7iMvuKUk3MgxuAE, quiet since 12-21 16:05; two-hour rule). Branch `claude/nice-heisenberg-9134bq`, merged into `claude/v2-all` after every step (never force). Lock `claude/claim-math-finish-L23-g3`. Nothing goes live: no pull request, no RULES KEPT / APPROVED line.

Batch: M3-FIX (S1 on est1 est2 frac3a-e word3 pv10k col3 mul3 rem3 geo3 dec3; per3 review score 1) and M3-CONNEC (meas3a game half).

## Done (each: `mistakes.js` 0 found, off mistakes-baseline.json, robot `G2ONLY` reaches Done at 1366 and 390 with misses; screens looked at, scale 1)

| Lesson | What changed | Commit |
|---|---|---|
| meas3a | game half wired: The Sky Bridges new level **AA** "Area: rows times a row" (area items of AR only; perimeter is per3's AR). `half.js`, `bank.js`, `help.js`, `v2/tests/sky-bridges.js` level order; sky test 15 ok, exit 0 | 074717c62 |
| est1 | scene: the can-drive classroom; the rounding line hangs on the wall in the picture; drawn cans fill the box | 074717c62 |
| est2 | scene: the marble shelf; the line on the table; builds (place-value mat) and "count again" slips; 13 of 18 acts; marbles grow on the shelf | b01922c30 |
| word3 | scene: the juice stand; the two-step plan on a board on the ground (pick the sign there); 17 of 18 acts; juice boxes stack on the counter | 190fd7492 |
| frac3a-e | `PV.run({ board })`: every fraction model (line, bars, trays, pans, strips) sits on a board in the story picture; a drawn piece grows per right answer. frac3c, 3e: one or two items changed to act kinds (12 of 18); frac3d: shaded pans count as acts (`act: !bare`), one check item shades himself; frac3e oops choice lengths (M7c) | this commit |

**Shared engine (pv.js / pv.css), opt-in only, no other lesson changes:** `PV.toBoard(box, sels)`, `PV.BOARDSEL`, `PV.run({ board })`, `it.box` on kinds round, two, fline, fbar, trays, fcmp, fcut. A board low in the picture grows upward; it grows with its content up to the picture's height.

## EXACT NEXT STEP
1. rem3: `deal` is the act (cookies onto plates); `left` and `each` become deal-first (`then` pad), keep one in-head item per level; board on the scene for the plates (add `deal: '#pls'` style selectors to BOARDSEL if needed).
2. col3 (`col` items: mark act, column work on a board), mul3 (3 more acts), pv10k (discs on a board; 2 of 18 now), geo3, dec3.
3. per3: its fresh review (`docs/v2-gallery/reviews/l23-g3-area-fresh.json`) has a score of 1: read it, fix, ask a fresh reviewer (reviewer seat L-K1).
4. A fresh review of everything above (not this session), then regenerate: `python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js`.

## Known, not fixed
- On a phone the fraction board covers most of the small picture while he works (the story picture comes back between questions).
- `v2/tests/mistakes.js` is red on the shared build for Word Study Level 2 words (WS2's), not this batch.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g3-math/est1`
- `G2ONLY=g3-math/est1 G2SHOTS=<scratch> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (one at a time: parallel runs time out)
- `node v2/tests/sky-bridges.js` (about 10 minutes)
