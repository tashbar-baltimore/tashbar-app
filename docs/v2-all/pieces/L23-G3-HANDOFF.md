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
Status 2026-12-22, after review 3 (`docs/v2-gallery/reviews/l23g3-s1-fresh3.json`: 0 wrong answers; feel 3 in 13 of 14, so not done):
**Done since review 3 (its top item everywhere): Watch me is played on the picture, then Together, for each way, in all 13 lessons with a game.**
`PV.playDemo(sc, title, item, moves)` (pv.js) puts the real task on the scene and presses its buttons for him (two lines of talk at a time; it never presses the last Check: it marks it), then "Your turn! I will help" and the Together for that way.
est1 (rounding line), frac3a (line and bar), frac3b (cover the half), frac3c (trays: 4/4, 6/3), frac3d (pans and the sign), frac3e (cut and shade), rem3 (dealing by rounds), dec3 (tenths tray, square of 100, cents), pv10k (discs: trade, 4,062, 5,308), est2 (round and build on the mat), word3 (two-step plan: chairs, shelves, juice), col3 (add, take away with trades, add back), mul3 (23 × 4, 214 × 3; teach1 stays the 20-and-3 model). Robot Done at 1366 and 390 for each; the robot now waits for a played demo (`#dmo`).
Also done since review 3: **growers show what he made** (`PV.keep(I, val)` in pv.js: each right answer's number or fraction is written on its can, slip, sefer, juice box or fraction piece; dec3 already wrote prices); **col3 I.back** is a column add; **geo3** right-triangle Watch me (taps the one square corner), its Together uses a turned triangle, `look.why` for the shapes drawn beside the picture; recorded play of all 14 at 0a8707a4e.
Review 4 (`docs/v2-gallery/reviews/l23g3-s1-fresh4.json`, build 3b6096340): **0 wrong answers; 7 of 14 pass (feel 4): est1, frac3d, pv10k, col3, mul3, rem3, dec3. Feel 3: est2, frac3a, frac3b, frac3c, frac3e, word3, geo3.**
Fixed after review 4 (commits after 3b6096340, up to 80bfdea94): word-list teach screens played or cut (frac3b teach3 cut, frac3c line demo, frac3d teach3 cut, frac3e bottom/top demo, mul3 teach1 cut, rem3 write R and check it demos, dec3 cents demo), geo3 Together after lines, est2 "makes sense" instead of "reasonable", word3 plain words, frac3a names the fraction after shading and shades the jumps to 1, no empty report box or take-home line on lean Done screens, demo hides the fbar Check.
Reviews 5-8 (`docs/v2-gallery/reviews/l23g3-s1-fresh5..8.json`), 0 wrong answers in each. **Passed (ship rule: feel 4, nothing below 3): est1, frac3a, frac3b, frac3c, frac3d, frac3e, pv10k, col3, mul3, rem3, geo3, dec3 (12 of 14).** Review 8 (build 0604a3796) failed est2 (feel 3, words 2) and word3 (feel 3, words 1).
Fixed after review 8 (589fa0ce1, eb39917a2):
- word3: the story's own things sit on the plan board (`it.pic(step)` on kind `two`, pv.js): boys on benches, packs, trays of cookies, apples, water bottles; step 2 adds (green) or takes away (pale); a right share puts the packs on the shelves. "He puts the same number of packs on each of 4 shelves." Cups stories are water bottles (the painted food set has no cup). Who's right: the story and its packs on the board; small cards. Every screen fits at 768 but the hook (803/870).
- est2: Done "Round first. Then check if the answer makes sense."; hook "Sam adds the coins. Is 1,008 about right?"; grower "My estimates"; mat shorter, no "box"/"tray" labels; answer cards two a row; Who's right cards small.
- frac3b: "?/6" on the empty bar, "Level 3: find the same share", small Who's right cards. frac3c: plain hook and hint.
- Stage (pv.js `PV.lock`): when an item ends, its shut number pad is hidden, so the why line and Next stay in view at 768 (every lesson with a pad). The same after a played Watch me.
Since: recorded all 14 at eb39917a2; review 9 passed word3 (13 of 14 pass); est2 fixed for review 9 (one name, close taught, take-away slips) at 2441f87ae; a played Watch me hides its shut mat buttons. Seat L23-G3 also took REV-M3 (MONDAY row): rev-m3-1 + fixes; round 2 review of est2 + div1, div4, time3 running (files l23g3-s1-fresh10.json, rev-m3-2.json).
**2026-12-22 evening: review 10 passed est2: all 14 L23-G3 lessons pass a fresh review (0 wrong answers in every review). REV-M3 done too (13 more Grade 3 lessons pass). Still open, not failing: est2 mat beside the picture (pictures 3); shared: the What went wrong item in lean checks (1b), the clock screen at 390.**
**2026-12-22 late: REV-M8 (this seat): 15 of 17 Grade 8 lessons passed rev-m8-1..3. Round 4 fixes (036cd70e7): exp9 small numbers (skip the zeros, faded, a Watch me for 0.00052, no minus power before it is taught), nonlin9 bigger grid, "mats" only, a Watch me laying a mat, no formula item; stage: a demo hides the grid Check `#plk`. Round 5 (`rev-m8-5.json`): nonlin9 PASS (feel 4); exp9 fail, feel 3 (too many number pads). Fixed after it: the power rules with 10 are in the sky (`I.rule10`: × 10ⁿ moves the point n right, ÷ moves it left, then he writes the power), a Watch me for 10³ × 10², the zeros that do not count are faded, no trailing zeros. NEXT: robot exp9 (+ add3n, count20 for the bworld line) and record it, sync, then fresh review round 6 of exp9 only. Also done: replayed 12 math lessons in VERIFY (checks), 11 FAILS 0; g1-math/addt failed the 8-word rule after 6aa9514b9, so the bworld join line became "Tap the 8. Put them with the 40." (addt FAILS 0).**
Old list:
1. Record the full run of the 14 at eb39917a2 (scratchpad aud18/play20, screens rev18) with audit.py and `ledger.js --play eb39917a2`; run a few other seats' pad lessons (g3 div1, times1; g2) once to see the PV.lock change is harmless.
2. Fresh review 9 on est2 and word3 (new reviewer, screens rev18).
3. Still open: est2 screens 800-920 px at 1366 (the mat Watch me, we1, teach3); frac3c board covers the challah; frac3e `fair` is a plain pick.
4. Shared (MONDAY.md note to CHIZUK): praise lines and toasts in stage.js; the 50 cent coin lands on Check; the guide is the baker in every lesson.

## Known, not fixed
- On a phone the fraction board covers most of the small picture while he works (the story picture comes back between questions).
- `v2/tests/mistakes.js` is red on the shared build for Word Study Level 2 words (WS2's), not this batch.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g3-math/est1`
- `G2ONLY=g3-math/est1 G2SHOTS=<scratch> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (one at a time: parallel runs time out)
- `node v2/tests/sky-bridges.js` (about 10 minutes)

- Recording checks for the ledger: `STDAUDIT=/tmp/aud.json G2ONLY=g3-math/est1,g3-math/est2,... node <runner> $PWD/v2/tests/g2-math-pv.js` where the runner saves `{fails, oks}` as JSON (run-test.js only prints); then `python3 docs/v2-all/program/audit.py /tmp/aud.json` and `node docs/v2-all/program/ledger.js --play <commit> out.json`.
- GR5-CONNEC (grammar g5-16..18): GR5-FIX2 claimed it 5 minutes before this seat; this seat dropped its claim.
