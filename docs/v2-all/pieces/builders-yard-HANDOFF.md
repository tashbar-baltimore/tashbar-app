# HANDOFF: The Builders' Yard 2.0 (branch claude/v2-builders-yard)

## Done (2026-12-15)
- Claim `claude/claim-v2-builders-yard`. Code in `v2/app/games/yard/` (bank wraps 1.0 `src/GameYard.js` unchanged; help from 1.0 `GameYardUI.html`; new 3D yard, game, page). Builds with `v2/build.js`. Played B1 at 1366x768 (24 orders, 2 misses): no errors.
- Fixed: a wall that would not build (read-only position), the opening's pieces row, the plan's crowded labels, repeat orders in a run, endless re-asks.

## NEXT (exact next step first)
1. Look at the phone (390x844) and the other jobs (C2 order, B4 has, E2 part, J4 hop) and fix what looks wrong (probe: scratch `probe.js`, drive `window.__yard`).
2. Write `v2/tests/yard.js` like `v2/tests/snowline.js` (bank, run with 2 misses, phone).
3. A fresh reviewer (G0-G8, 9 points); fix what it finds.
4. Chapters 2-4 of the design (trading, fractions, area): new levels, each beside its 2.0 lesson.
5. Art: GAME-E5-1 never came back (HOS QUESTION in the card).

## Decided (and why)
- Answers are BUILT (pegs, keypad, taps on wagons), never picked from a list, except 1.0's own tile kinds (which/has/stretch/cmp/hop).
- The proof of a right answer is the crane laying HIS load in the gate; the proof of a miss is his own load with the wrong places lit.

## How to run the checks
`V2_OUT=<scratch> node v2/build.js`; then play `/games/yard/index.html?lv=B1` (Playwright with swiftshader args, see `v2/tests/snowline.js`).
