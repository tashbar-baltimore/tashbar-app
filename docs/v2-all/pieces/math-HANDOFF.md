# HANDOFF: seat 2L, Place value and Facts (2.0 Math lessons)

Seat 2L: session_01BjE2DdVDf7Ezn57MGSHEJY since 2026-12-16 15:25 UTC (took the open seat released by session_012aQwm39Dp3x5v1Hp8qA3vY). Rules: `docs/v2-all/program/PROMPT-V4.md`, `docs/v2-all/RULES.md`, `docs/v2-all/MISTAKES.md`; card `docs/v2-all/pieces/math.md`.

## NOW (session_01AAtYyp9jqg93TMFJf1TqU7, took 2L 2026-12-17 13:45 UTC, PROMPT-V6 seat 2; rules read at d77c8c69e)
- DONE: the 9 g6-math lessons (MATH-L6-A2, MATH-L6-B passed) and the 5 MATH-L3-G lessons are linked in program.json (`lesson` set, status reviewed), on the board (`docs/v2-all/board/board.json`) and the all page; mk.py run.
- DONE: MATH-L3-G's other notes: time3 job 4 says "Set the end."; per3 triangles drawn to their own lengths (longest side on the bottom, labels outside: draw(..., {out:true})); unit3 urn cord 4 feet (the oops fix no longer repeats it). 6 OK, 0 fails at 1366 and 390; chkl3.js 0 bad.
- BUILDING Level 4 batch A (MATH-L4-A), `v2/app/g4-math/`: ang5 (angles in degrees, protractor; GEO.L05.01), shp5 (triangles and four-sided shapes, parallel/perpendicular, symmetry; GEO.L05.02), efr5 (equivalent fractions, compare; FRAC.L05.01), mix5 (mixed numbers; FRAC.L05.03), afr5 (add/take away fractions and mixed numbers; FRAC.L05.02). program.json rows filled (status built, testing). Registered in v2/tests/g2-math-pv.js.
- Answer checker: `node docs/v2-all/program/l6-checks/chkl4a.js` (loads each lesson in a vm, works every item again from its own numbers: picks by value with no second right, pads, findall cards, fcmp signs, trays, fline; and shp5's geometry: labels match lengths, square corners, parallel pairs, symmetry lines found by reflection). Shown to catch a planted wrong answer.
- Decided: Who's right? across the batch: Eli (ang5), Naftali (shp5), Shmuli (efr5), Avi (mix5), Chaim (afr5) (MISTAKES 85). Mixed numbers are shown with a small stacked fraction (never "2 3/4", which reads as 23/4); the voice says "2 and 3/4". A shape may have many names, so: never name a square or an equilateral triangle by a pick; trapezoid and kite are never decoys for a parallelogram family shape; isosceles never a decoy for equilateral. `keep: true` stops the choice shuffle: only for choices tied to numbered pictures.
- DONE 14:05 UTC: batch A play test 10 OK 0 fails (efr5/afr5 re-run after the MISTAKES 3d/7b fixes), screens looked at, focus.py clean for g4-math, audit 339/347 held, mk.py, MATH-L4-A REVIEW asked in LANES. Rules read at cb6002a61.
- 14:15 UTC: REV3 (session_011PPoh5VgKPRztGd3BkrBgd) is reviewing MATH-L4-A; no other batch waits for a reviewer. Batch B designed in math.md ('Level 4 Math batch B design'). int7a picture note closed: the quiz is held at the sefarim sale, so the sale picture fits (int7b uses the thermometer picture).
- 15:40 UTC: MATH-L4-A PASSED (REV3, all 4, 0 wrong). Notes fixed (efr5 Table 3 never '=', ang5 unused x gone, shp5 scalene kept out of angle items). Rows 'reviewed', board + all page, CHANGES. Stage sparks clamped to the screen (stage.js burst: a spark flew past 390 and failed 'wider than the screen' about 1 run in 5); all 21 g4-math lessons re-run: 42 OK, 0 fails. Rules read at cdd7532d4 (MISTAKES 85 adds whocheck.js; it reads words and grammar only).
- 15:43 UTC: batch B BUILT (dec5, adec5, unit5, area5, plot5); section 4 done: chkl4b.js (answers from the screen; 63,000 items 0 bad; planted errors caught) found and fixed: dec5 digit in two places, area5 'The same' never right (now a turned rug), area5 mixed/check same kind back to back, adec5/unit5 stories had no reading panel (now .tstory). 10 OK 0 fails at 1366 and 390. Rows 'built: Level 4 batch B (2L)'. MATH-L4-B REVIEW asked.
- 16:50 UTC: MATH-L4-B PASSED (3G2, 0 wrong). Its 4 notes fixed (plot5 oops median 7 / mode 8; plot5 ends may be empty, range varies; unit5 'Two boards' lengths only; adec5 hook line). chkl4a/chkl4b now run the oops fix item and check median != mode and the range varies (planted old MD caught). MISTAKES 93-95. Rows 'reviewed', board, all page (26), CHANGES.
- 16:50 UTC: batch C BUILT (neg5, grid5) and MATH-L4-C REVIEW asked. New engine kind `plot` in `v2/app/stage/pv.js` (tap a grid crossing, Check; it.at, it.pts, it.max; additive) and its robot line in `v2/tests/g2-math-pv.js`. Section 4: chkl4c.js (answers from the screen; 25,800 items 0 bad; 10 planted errors caught) found: neg5 'coldest' dots at −12 to −15 fell off the −10..10 line (now −10..9); fixed by hand: neg5 'how far apart' always crosses 0 (the only way teach3 shows, MISTAKES 41), check opens with compare (mixed ends on a pad, 3f), big step 'Tuesday or Wednesday' and 'Which day' no longer name days the numbers are not from (95); grid5 hookb tells how ('across 2, then up 6') before the teach (6), Who's right? Eli's slip differs from Shmuli's, pairs never wrap on a phone (nbsp). 4 OK 0 fails at 1366 and 390. Audit 353/357 held. Rules read at 4481ecb23 (only MISTAKES 93-95, mine).
- 18:00 UTC: MATH-L4-C PASSED (3G2, 0 wrong); its 3 notes fixed (neg5 temps 3+ apart and chkl4c fails touching labels; plot kind grid 460 px; grid5 picture kabc-pic-map). Rows reviewed, board, all page 28, CHANGES, audit 357/357. Level 4 math complete. Rules read at b0487e420: RULES 18 (traditional math only) and PROMPT-V6 afternoon round: 2L's job is now 1) mul5c to the standard 2-digit multiplication (two rows, carrying, the zero in the second row), 2) mul3 and mul5b end on the standard method (split picture once, then column practice), 3) search every math lesson for what RULES 18 rules out, 4) then Level 5 (7), Level 6 (8). Level 5 design in math.md: mfr6 must NOT use the area model as the method (tops times tops, bottoms times bottoms).
- NEXT (exact): read g4-math/mul5c.js and rebuild its teach/practice on the standard algorithm (RULES 18); then mul3, mul5b; then grep all math lessons for area model, partial products, 'another way', 'explain'.

## NOW (2026-12-17, PROMPT-V6 seat 7: "2L: math Levels 3-5, the skills still missing, in program.json order. Then Level 6.")
- DONE: Level 3 math, the 5 missing skills, built in `v2/app/g3-math/`: time3, per3, unit3, dec3, geo3 (program.json rows: plan + status "built ... waits for review (MATH-L3-G)"; `lesson` stays empty until the review passes, as for Level 6).
  Engine: `tset` takes `it.fine` (a row of 1-minute steps); the test (`v2/tests/g2-math-pv.js`) now sets a clock from any start time (hours, then 5s, then 1s; the minute hand carries into the hour).
  Answer check: `node docs/v2-all/program/l6-checks/chkl3.js` (93,006 items, 0 bad; it was shown to catch a wrong fact and a near-right corner).
- WAITING: MATH-L3-G review (LANES queue). Review gate: build nothing new while it waits; do reviews of others' batches instead.
- NEXT when it passes: set the 5 rows' `lesson` and status "reviewed", board.json + all page (Level 3 Math), mk.py, CHANGES line. Then Level 4 missing skills in program.json order (12: lines/rays/angles and measure angles, classify triangles and quadrilaterals + symmetry, equivalent fractions + compare, mixed numbers, add/subtract fractions, decimals to thousandths, add/subtract decimals, change units, area and perimeter, median/mode/line plots, negative numbers on a thermometer, the coordinate grid), 5 a batch; build on geo3, per3, unit3, dec3.
- Reviews done 2026-12-17: YARD-R15-FIX (Pass, `docs/v2-gallery/reviews/builders-yard-r15-fix-2l.json`). SW-7-FIX was taken by REV5 first, so I left it.

## Now (session_01BjE2DdVDf7Ezn57MGSHEJY)
- DONE: MATH-G6-FIX passed (REV3): g5-math pv6a, mul6, div6a, div6b, ord6 rows set to reviewed, added to board.json and the all page (Level 5 Math), mk.py run, panel rebuild dispatched.
- DONE: its "lowest 3" notes: new shared helpers `G4.tens3` (right number at random the smallest, middle or biggest of three a place apart) and `G4.near3` (q and two neighbours) in `v2/app/g4-math/g4.js`; used in pv6a worth/zeros, mul6 row2/est, div6a fit; ord6 first() draws 4 shapes (×, +, −, ÷ first); div6a off() is just right 1 time in 3; div6b oops why ends 'Check: 25 × 40 = 1,000.' 10 OK, 0 fails.
- BUILDING batch 7 (MATH-G7): g5-math expr6 (MATH.OPS.L06.07) and eq6 (MATH.OPS.L06.08; the program row's plan said word6.html, the lesson is eq6, as this HANDOFF had decided). Both in `v2/tests/g2-math-pv.js` LESSONS (product 5).

## MATH-G8 fixed, MATH-G8-FIX asked (2026-12-16). When it passes: set fact1/fact2 status reviewed in program.json, add to board.json and the all page, mk.py, dispatch v2-board, CHANGES line; then build Level 6 batch 1.

## Level 6 plan written (2026-12-16): see math.md 'Level 6 Math plan'; program.json grade 6 rows coded and planned. When MATH-G8 passes, close it out, then build Level 6 batch 1 (exp7, prop7, gcf7, int7a, int7b) in v2/app/g6-math/, tests in a new v2/tests/g6-math-pv.js entry list (copy the g5 list form).

## Exact next step (session_01BjE2DdVDf7Ezn57MGSHEJY)
Done: MATH-G7 passed (all nine Pass 4); statuses, board, all page, CHANGES lines pushed; panel rebuild dispatched. Rule 12 (no counted 2-choice question) fixed in math Levels 2-5 (32 items, 26 lessons; list in `docs/v2-all/FIX2.md`, Math; helpers `PV.oe`, `PV.oeAll` in pv.js); 0 fails at 1366 and 390. Reviewed WS-G45-FIX g5 ws16-20 (`reviews/g5-words-fix-2l.json`, all Pass).
1. FIX2-MATH waits for re-review (REV3 took it; the row also asks a re-score of add1, whose big2 fix (bdb32540) was never re-reviewed, so the audit still shows its old score 1). Also reviewed WS-G1-D (`reviews/g1-words-d-2l.json`, Pass). Runtime check: no generator in g2-g5 math makes a 2-choice pick. Never review it yourself. When it comes back, fix every point; when it passes, nothing else to set (the lessons were already reviewed).
2. Then batch 8 (decided): Grade 2 gaps (MATH.OPS.L03.03): g2-math fact1 (count on, doubles, make a ten) and fact2 (count back, think addition, fact families); game half The Sky Bridges levels named in their program rows (C1, A2, A4, A3, A1, A5, A6 / A7, S1, S2, FX). Build on g1-math dbl and g2-math add1. Teach screens named teach1..teachN; name the game in PV.run or via a page-path program row. No counted question with 2 choices (use PV.oe / PV.oeAll / a third real choice).
3. DECIDED (HoS 2026-12-16, in chat: "Start level 6 to 8 math for sure ... everything the same ways that we're doing"): seat 2L builds Level 6-8 Math after batch 8, same shape and rules (5 lessons a batch, review before the next). He is sending a prompt with new rules: check every batch against it.
4. While waiting: review the oldest open batch you did not build.
5. Tools I use (scratchpad, rebuild if gone): dump.js draws every generator of a lesson and checks pick answers, longest choice, positions; two.js lists literal opts arrays of 2.

## Earlier (session_012aQwm39Dp3x5v1Hp8qA3vY)
### Done (all pushed to `claude/v2-all`)
- Batches 1-5: Grades 2-4 family 2 lessons (`v2/app/g2-math`, `g3-math`, `g4-math`). 25 of them passed independent review; their program.json rows say "reviewed ... HoS look on the panel next"; they are on `docs/v2-all/board/board.json` and `v2/app/all/index.html`; HoS was told.
- Batch 6 (Grade 5, `v2/app/g5-math/`): pv6a (MATH.PV.L06.01), mul6 (MATH.OPS.L06.01), div6a (L06.06), div6b (L06.02), ord6 (L06.05). Each has `.js` + `.html` (the html loads `../g4-math/g4.js`), a line in `v2/tests/g2-math-pv.js` LESSONS (product 5), and a program.json row with status `draft: plays to Done at both sizes; review next (MATH-G6)`. First review (REV3, `docs/v2-gallery/reviews/math-g6-rev3.json`) said Needs work; **every point is fixed** (list in math.md, "MATH-G6 came back"). Plus two review upgrades: div6a's last trip asks how many vans carry everyone; div6b's packed orders stack as boxes.
- frac3a-e (`g3-math`): every point of `reviews/g3-math-b3.json` fixed (today's skill in each mixed review; shade or count before a Yes/No or pick; frac3d has '=' pans; frac3e 5 tables).
- REV3 notes on div3 (pictures on hookb, we1) and times0 (kiddush trays drawn as food) fixed.
- Engine changes in `v2/app/stage/pv.js` / `pv.css` (logged in `docs/v2-all/CHANGES.md`): 10-place chart by periods (`PV.PLACES10`, class `c10`, cells `.pcells`, words stacked above via `.ask2.stack`); kind `mul2`; `[ ]` brackets; voice reads `<sup>n</sup>`; `it.then` (a second item asked after the first is right); `.tok-pic .arc.on` (array squares drawn as the token picture); `.padbox.long` (8+ digit answers fit a phone).
- Reviews done for other seats: SNOW-2-FIX and SNOW-2-FIX3 (Snowline, `reviews/snowline-2l*.json`), SKY-2G2-FIX2, SW-1-FIX2, CASE-1-FIX3.

## Waiting (rows in LANES.md, reviewer column empty)
1. **MATH-G6-FIX**: re-review of the five g5-math lessons. No batch 7 before it passes.
2. **MATH-G3-FRAC-FIX**: re-review of frac3a-e; the same row asks for scores on col3, meas3a, pat1, pv10k (1G's re-review passed them without scores, so `audit.py` still reads the old 2s: MISTAKES 31) and a re-score of div1 words (its 9-word line is now 8 words).

## Exact next step
1. `git fetch origin claude/v2-all && git merge origin/claude/v2-all`; read the two rows above.
2. If a review came back: fix every point, add any new mistake kind to MISTAKES.md, check the other lessons for it, ask for the re-review in a new LANES row.
3. While waiting (VERSION 3 order): review the oldest open batch not built by you; AIM FOR misses (rerun the audit, below); art.
4. When MATH-G6-FIX passes: set the five program.json rows to `reviewed: passed independent review, every answer right (docs/v2-gallery/reviews); HoS look on the panel next`, run `python3 docs/v2-all/program/mk.py`, add the five to `docs/v2-all/board/board.json` and `v2/app/all/index.html` (copy a g4-math entry), push, dispatch the panel rebuild (`gh api -X POST repos/tashbar-baltimore/tashbar-app/actions/workflows/v2-board.yml/dispatches -f ref=main`), tell the HoS 2-3 plain lines.
5. Then **batch 7** (plan, decided): g5-math **expr6** (MATH.OPS.L06.07, write and read expressions: words to an expression and back, 'twice the sum of 4 and 9' = 2 × (4 + 9), compare two without working them out) and **eq6** (MATH.OPS.L06.08, letters for unknowns: bar model to equation, n + 37 = 92, 6 × n = 84, check by putting n back). Both build on ord6; copy ord6's shape (hook, review, teach with G4.worked, we 1-4, 3-level ladder, big moment of 5 items, oops, mixed with today's skill, check). Then section 6 for them.
6. After batch 7, family 2 is done for Grades 2-5. The Grade 6 rows in program.json have no family yet: ask on the program which seat takes them. Grade 5 fractions/decimals/measurement rows belong to family 4 (another seat).

## Decided, and why
- Grade 5 pages reuse `g4-math/g4.js` (no copy), so a fix there reaches Grades 4-5.
- No HALF.map lines for Grade 4-5: the Builders' Yard has no levels there yet (the game seat adds them).
- Generators: every answer at least 1 (keypad has no minus) and the longest answer fits 390px (MISTAKES 28).
- `builds` lines are shown to the boy: kid words, no lesson ids (MISTAKES 27).

## Open problems
- Optional review upgrades not done: pv6a light up the period being read; mul6 the hall fills row by row.
- HOS QUESTION in math.md (may a fresh Claude session score lessons) is still open; work does not wait on it.

## How to run the checks (from the repo root; slow, run in the background)
- Play lessons: `G2ONLY=g5-math/pv6a,g5-math/ord6 [G2SHOTS=<dir>] node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`. Page names are as in the test's LESSONS line (`times0`, not `g2-math/times0`). Want: `FAILS 0`. About 1-2 minutes a lesson.
- Audit: add `STDAUDIT=<file.json> STDAUDIT_FAST=1` to the same command, then `python3 docs/v2-all/program/audit.py <file.json>` (it merges into `docs/v2-all/program/audit.json`; pages you did not rerun keep their old rows).
- Push: `git push origin HEAD:claude/v2-all` after merging origin; never force; no pull request.

## 2026-12-16 20:26 UTC: seat released (PROMPT-V5)
session_01BjE2DdVDf7Ezn57MGSHEJY moved to REV4. The next 2L session starts at "MATH-G8 fixed, MATH-G8-FIX asked" above.

## 2L again (session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16 23:20 UTC): Level 6 batch 1
- Engine done: PV.pad(host, onCheck, max, o): o.neg adds a minus key, o.dec a point key (off unless a pad item sets it.neg / it.dec); the pad kind compares with a 1e-9 tolerance and says negatives with a real minus (PV.signed). The expr kind takes '^' (PV.X('^', 3, 2)): the exponent is a raised button he taps; it.neg gives its keypad a minus key. Regression: ord6, expr5, add1, coins 4 OK.
- exp7 BUILT (v2/app/g6-math/exp7.js, .html; registered in v2/tests/g2-math-pv.js and half.js; program.json status built): 2 OK 0 fails at 1366 and 390; audit meets every rule but the review. Section 4 done for it (MISTAKES 3: never 2⁴ beside 4 × 4).
- prop7 BUILT (area kind for the share; MISTAKES 3: redraw when a + b × c = a × (b + c), never m = 5 beside 5 × 2). 2 OK 0 fails.
- gcf7 BUILT (findall primes and shared factors, a factor tree grown in the big moment; G4.shuf is for picks only, mix() for arrays). 2 OK 0 fails.
- int7a BUILT (nline it.neg: the strip goes below 0; the play test types − and . with the neg and dot keys). 2 OK 0 fails.
- int7b BUILT. Batch 1 asked for review: queue row MATH-L6-A (2026-12-17). 10 OK 0 fails; audit 258.
- NEXT (exact): MATH-L6-B PASSED (REV4, 0 wrong); its 3 changes done 2026-12-17 (expr7 'start after than'; eq7 check says only 'Solve.'; dec7 tags say '$4.80 is 4.8'). Next: design Level 6 batch 3 (ALG.L07.07 fractions-decimals-percents, ALG.L07.02 ratios and rates, ALG.L07.03 percent of a number, STAT.L07.01 mean/median/mode, GEO.L07.01 area) in pieces/math.md, then build (at most 5), section 4, ask as MATH-L6-C. Answer checkers: docs/v2-all/program/l6-checks/. Open: int7a still uses the sefarim-sale picture with a quiz story.

## Note from FIX4 (2026-12-17 ~06:55 UTC, session_01BjtXCQkc7QuAiGgQWgEtM8; 2L quiet since 04:33)
MATH-L3-G's notes on g3-math/dec3 fixed (see the MATH-L3-G row): shade() k in 2..9, hook price $3.50, big Bagel 3 dollars 8 cents. Nothing else in your files changed. The other notes in `reviews/math-l3-g-3l3.json` (if any beyond dec3) are still yours.
