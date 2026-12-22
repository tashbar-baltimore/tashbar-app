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
| rem3 | scene: the cookie table; he deals on the table in the picture (`deal` on the board), then answers from the dealt plates, which stay on the scene; 12 of 18 acts; cookies grow on the window ledge | 05f11b076 |
| col3 | scene: the bakery; the Friday order he works in columns is pinned on the wall in the picture; column work counts as the act (like mcol); 12 of 18; rolls fill the shelf | 440c6ec15 |
| mul3 | scene: the classroom carpet; the column problem slip lies on the carpet; chumashim stack grows | 69d4a95a2 |
| pv10k | scene: the seforim library (core-math-pv0401-today); the truck slip sits on the table; he builds every number with discs (words, expanded form, trades); seforim stack grows; 12 of 18 acts; robot Done 1366 + 390 | this commit |
| fresh-review fixes | review `docs/v2-gallery/reviews/l23g3-s1-fresh.json`: frac3e wrong answer fixed (big2 Zeidy's cake), est1 never asks a multiple of 10 and Level 2/3 harder, halfway line says 'Halfway rounds up', est2 on the tzedakah box picture with the line on the scene, frac3a-d wording and balance, rem3 more names; robot Done 1366 + 390 for each | this commit |
| geo3 | scene: the sukkah wall with the carpenter square; paper chain grows on the top beam; he taps every square corner of a shape (`trace` with `find`, new in pv.js), finds square corners among turned angles and rays among lines (findall); 18 of 24 acts; robot Done 1366 + 390 | 7d37e0159 |
| dec3 | scene: the canteen (tall); each right answer writes a price in chalk on its board; new kind `hsq` (pv.js): a square of 100, a row tab shades a tenth, a square a hundredth; pay counts as an act; 16 of 24 acts; robot Done 1366 + 390 | this commit |
| frac3a-e | `PV.run({ board })`: every fraction model (line, bars, trays, pans, strips) sits on a board in the story picture; a drawn piece grows per right answer. frac3c, 3e: one or two items changed to act kinds (12 of 18); frac3d: shaded pans count as acts (`act: !bare`), one check item shades himself; frac3e oops choice lengths (M7c) | this commit |

**Shared engine (pv.js / pv.css), opt-in only, no other lesson changes:** `PV.toBoard(box, sels)`, `PV.BOARDSEL`, `PV.run({ board })`, `it.box` on kinds round, two, fline, fbar, trays, fcmp, fcut. A board low in the picture grows upward; it grows with its content up to the picture's height.

## EXACT NEXT STEP
Status 2026-12-22 (third fresh review `docs/v2-gallery/reviews/l23g3-s1-fresh3.json`, build 8e6ae98e4): **0 wrong answers in all 14; feel 4 only frac3a; the rest feel 3 (geo3 2), so they FAIL the ironclad bar and are not done.**
Fixed after review 3 (17df43956): mul3 words, rem3 check, frac3d =, dec3 write items, frac3e/word3/geo3/frac3c lines. Robot run of those 9 at both sizes is going (scratchpad run4); then record (audit.py, ledger.js --play 17df43956).

The one thing left that keeps feel at 3 in all 13 lessons with a game (review 3, top item everywhere):
1. **Watch me on the picture, then Together, for each way** (TEACH-PRACTICE-DEEPEN 1b; model `v2/app/g1-math/frev.js`). Today teach1-3 are word lists beside a still model (`G4.worked` / `worked()`), then we1-4 in a row. `PV.sceneDemo` only plays 'scene' pieces (put/take), so it cannot play a number line, discs, trays, a deal, columns. Plan: add a generic `PV.playDemo(sc, title, it, moves)` in pv.js that shows the item's real model on the scene board (the same kinds the lessons use: round, fline, trays, fcmp, fcut, deal, discs, hsq, col/mcol) and plays `moves` (clicks on its own buttons, one line each, 700 ms apart) with no input, ending 'Your turn! I will help'; then reorder each lesson as teach1, we1, teach2, we2 (teach3, we3), short try, check.
2. Growers are counters, not the math (est1 cans, est2 coins, frac3* pieces, pv10k seforim, word3 juice boxes): either make the grower show what he made (as dec3 now does with it.onRight) or write look.why.
3. Pictures covered by the board: est2 (tzedakah box), frac3c-e (challah, kugel, cake): move boards to a free band.
4. geo3 (no game): put the shape on the plywood wall board, or look.why.
5. pv10k: the trade button hands him the trade (show it only after a miss); frac3e cut is More/Fewer taps (give an unequal cut to fix); col3 I.back is a sum in his head.
Then a fourth fresh review; ship rule: feel 4, nothing below 3.

## Known, not fixed
- On a phone the fraction board covers most of the small picture while he works (the story picture comes back between questions).
- `v2/tests/mistakes.js` is red on the shared build for Word Study Level 2 words (WS2's), not this batch.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g3-math/est1`
- `G2ONLY=g3-math/est1 G2SHOTS=<scratch> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (one at a time: parallel runs time out)
- `node v2/tests/sky-bridges.js` (about 10 minutes)

- Recording checks for the ledger: `STDAUDIT=/tmp/aud.json G2ONLY=g3-math/est1,g3-math/est2,... node <runner> $PWD/v2/tests/g2-math-pv.js` where the runner saves `{fails, oks}` as JSON (run-test.js only prints); then `python3 docs/v2-all/program/audit.py /tmp/aud.json` and `node docs/v2-all/program/ledger.js --play <commit> out.json`.
- GR5-CONNEC (grammar g5-16..18): GR5-FIX2 claimed it 5 minutes before this seat; this seat dropped its claim.
