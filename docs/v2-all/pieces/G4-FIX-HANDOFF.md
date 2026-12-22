# G4-FIX handoff (seat G4-FIX, session_011zsETLPEPqzVHRfAgcdjBz)

Batch M4-FIX from LEDGER.md (taken over 2026-12-22 04:55 UTC; L-45 quiet since 12-21 17:52). Branch `claude/hopeful-heisenberg-lwvu4p`, merged into `claude/v2-all` after each step.
Lessons: g4-math add5 sub5 mul5a mul5b mul5c div5a div5b shp5 adec5 grid5, g5-math div6b. All failed only S1 (no scene he acts on).

## Done
- **grid5** (coordinate grid): the grid lies on the yeshiva yard from above (`m2-fair-map-top`, reused from g6 quad7); the clue envelope (`kabc-pic-envelope`) is the piece he puts at a crossing. 17 of 24 practice and check questions are acts on the scene (plot on the yard); the I do screens are `PV.gridDemo` on the yard; found clues grow on the grass. mistakes.js 0 (off the baseline). Robot play: Done at 1366 (3 stars) and 390 with misses (2 stars), 0 fails. Looked at: hookb and practice 16 at 1366, big at 390 (grid about 22 px a square on a phone, like quad7).

- **mul5b** (multiply by 1 digit in columns): the supply room picture is now the scene (`scene: { pic, grows }`); every first-try right answer lays a pencil (`ws-cut-pencil`) on the counter, two rows of 12. Its column work (`mcol`) already counted as acts. Shared fix in `stage/pv.css`: in a scene lesson's task column the four sign buttons (`.opbtns`, barq "Which sign finds n?") shrink to fit (they ran off the screen at 1366). mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at review2 at 1366, practice at 390.

- **Shared, `stage/pv.js` col kind: `it.on = [x0, y0, x1, y1]`** (% of the scene picture): the column work (carries, the two numbers, the answer) is written ON the scene, on the story's own sheet or board, the keypad beside it; same steps and checks. Under 700 px wide the columns stay in the task card (the sheet in the picture is too small to read on a phone). An item using it is marked `act: true` (he writes in the story's own book). CSS `.pv-oncol` in `pv.css`. **Free for col3, mul3 (Grade 3) and the Grade 5 column lessons to reuse.**
- **add5** (add big numbers in columns): the bakery back room (`core-c45-b5-ch10`, its own picture) is the scene; every column sum is written on the big blank chart sheet on the table (`SHEET`); a first-try right answer puts a roll on the table. 12 of 18 practice and check questions are acts. mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at practice at both sizes.

- **sub5** (subtract across zeros): the shul's fund board in its own picture (`core-math-pv0501-today`) is where every subtraction is worked (col it.on `BOARD`), trades and all; a first-try right answer stacks a brick for the shul (`m2-cut-brick`) by the pallet. 12 of 18 acts. mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at practice at both sizes.

- **Shared, `stage/pv.js`: `PV.workOn(it, sel)`**, called by the `mul2`, `qr` and `ldiv` kinds: with `it.on = [x0, y0, x1, y1]` the written work (the two rows, the answer line, the long division) moves onto that place in the scene picture, shrunk to fit; keypad and step line stay in the card; under 700 px nothing moves. CSS `.pv-onwork`, `.pv-onin`. Reusable by any seat (g5 mul6, div6a; g3 rem3, mul3).
- **div5b** (long division by 1 digit): every division is worked on a shipping list on the library shelves (`LIST`), and a first-try right answer brings a crate of seforim (`game-river-cargo-books`) onto the carpet. 12 of 18 acts. mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at an ldiv screen at 1366 and practice at 390.

- **div6b** (g5, long division by 2 digits): worked on Zeidy's order sheet on the big table in its own picture (`core-math-ops0502-today`, `SHEET`); a first-try right answer adds a packed box (`g4-bake-box-top`) along the table's front. 12 of 18 acts. mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at a level 3 ldiv at 1366 and level 1 at 390.

- **mul5c** (2 digits × 2 digits, two rows): worked on a picking tally board over the trees (`TALLY`) in its own orchard picture; a first-try right answer puts an apple (`kabc-pic-apple`) on the grass. Levels 2-3 and the check now ask one more full multiplication instead of a row pick / estimate (8 of 12 practice, 4 of 6 check are acts; row 1, row 2 and estimate items stay). mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at we1 (the board) at 1366 and practice at 390.

- **div5a** (divide with a remainder; tens and hundreds): every division is written on the packing list hung in the shul hall (`LIST`, PV.workOn on the `qr` kind); the tens-and-hundreds items are now the same act (R 0) instead of a keypad. A first-try right answer adds a packed bag (`g2-farm-bag`) on the counter's edge. 12 of 18 acts. mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at both sizes. PV.workOn now centers its panel before shrinking it (the qr line ran off the right edge); div5b, div6b, mul5c replayed after it: Done at both sizes, 0 fails.

- **mul5a** (multiply by tens and hundreds): the scene is now the row of yellow buses (`row-of-yellow-buses`; the old bus-seat photo stays in PIC.seats); 6 × 40 and 30 × 40 are planned in two steps (the fact, then × 10 or × 100) on the bus order board in the sky (`two` kind with `it.box`, L23-G3's PV.toBoard), like the 14 × 20 items already were; a first-try right answer parks a bus (`m2-cut-trip-bus`) in the lot. 9 of 12 practice, 4 of 6 check are acts; the "use the fact" and "how big" items stay. mistakes.js 0, off the baseline; robot Done at 1366 and 390, 0 fails; looked at both sizes.

- **g4-math/shp5** (2026-12-22): street scene (`core-math-geo0401-today`), kites (`ws4-cut-kite`) fly up in the sky with each right answer. New acts: tap every fold line where the halves match (the rectangle's corner lines are the decoys; "None" card so 0 is an answer), tap each pair of parallel sides (highlighted blue), tap every pair of parallel/perpendicular lines, sort triangles into Equilateral / Isosceles / Scalene piles. 17/24 acts; big moment window and awning are acts too. mistakes.js 0; off the S1 baseline; robot Done 1366 (3 stars) and 390 with misses (2 stars), 0 fails; screens looked at.

## Next
add5, sub5 (Builders' Yard columns), then mul5a-c, div5a-b, div6b, adec5, shp5. Then one fresh review (a reviewer agent that did not write it) of the whole batch, its must-fixes, and the ledger.

## How to check
- `node docs/v2-all/program/mistakes.js -v g4-math/grid5`
- Robot: `G2ONLY=g4-math/grid5 node <runner>` where the runner launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)` (G2SHOTS=<dir> saves every screen).
