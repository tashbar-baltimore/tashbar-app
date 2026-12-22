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
Second fresh review done (`docs/v2-gallery/reviews/l23g3-s1-fresh2.json`, build 7b6cbd1e7): 0 wrong answers; feel 3 for most. Fixed since (f70bc2496, e9a56b543):
plain words (est2, frac3d words 1 -> fixed; dec3, frac3a, frac3e, geo3, pv10k), frac3c eighths, geo3 shapes from bigger sets, rem3 deals a round a tap,
no board on bare compare items, and **F6 lean shape on all 12 lessons with a game** (short try of 6 acts; big moment, What went wrong?, mixed review cut; `lean: true` and `game` in PV.run).
1. A run of all 16 with STDAUDIT is going (out: scratchpad run2/aud.json, play.json). When it is green: `python3 docs/v2-all/program/audit.py <aud.json>` and `node docs/v2-all/program/ledger.js --play <commit> <play.json>`; commit audit.json/play.json/ledger.
2. Still open from review 2 (feel 3): Watch me screens are text bullets, not played on the picture (`PV.sceneDemo` only does scene pieces); growers are drawn decoration, not the math (dec3 could write the prices he wrote); boards cover the picture's subject in est2, frac3c-e; col3/mul3 are a column worksheet beside the picture; word3 picture fits only the juice stories; frac3b practice is one kind; frac3e cut is "More" taps. Then a third fresh review.

## Known, not fixed
- On a phone the fraction board covers most of the small picture while he works (the story picture comes back between questions).
- `v2/tests/mistakes.js` is red on the shared build for Word Study Level 2 words (WS2's), not this batch.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g3-math/est1`
- `G2ONLY=g3-math/est1 G2SHOTS=<scratch> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (one at a time: parallel runs time out)
- `node v2/tests/sky-bridges.js` (about 10 minutes)

- Recording checks for the ledger: `STDAUDIT=/tmp/aud.json G2ONLY=g3-math/est1,g3-math/est2,... node <runner> $PWD/v2/tests/g2-math-pv.js` where the runner saves `{fails, oks}` as JSON (run-test.js only prints); then `python3 docs/v2-all/program/audit.py /tmp/aud.json` and `node docs/v2-all/program/ledger.js --play <commit> out.json`.
- GR5-CONNEC (grammar g5-16..18): GR5-FIX2 claimed it 5 minutes before this seat; this seat dropped its claim.
