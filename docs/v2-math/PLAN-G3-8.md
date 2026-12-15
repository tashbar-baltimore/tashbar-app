# 2.0 Math, Grades 3-8: plan (the person working on 2.0, 2026-12-15: "just go from 2 to 8")

Every lesson follows the permanent template `docs/v2-g2-math/LESSON-TEMPLATE.md` on the shared engine (`v2/app/stage/pv.js` + `pv.css`, `v2/app/stage/`). Rules: `docs/LESSON-STAGE.md`, `docs/v2-gallery/STANDARD.md`. Content comes from the 1.0 Round 2 unit files (`src/U_G<n>_MATH_*.html`): the same skills, examples and story pictures, rebuilt as full 2.0 lessons.

Files: `v2/app/g<n>-math/<id>.html` + `<id>.js` (the html loads `../stage/pv.css` and `../stage/pv.js`). Test: one row per lesson in `LESSONS` in `v2/tests/g2-math-pv.js` with `page: 'g<n>-math/<id>'`.

## Order of work
Grade 3, then 4, 5, 6, 7, 8. Inside a grade, the unit order of the 1.0 skill map. One lesson at a time: build, test at 1366 and 390, look, HANDOFF, commit, push.

## Grade 3 (1.0: U_G3_MATH_*; every lesson has its library picture `core-math-<unit>04NN-today`)
| # | 2.0 id | I can ... | 1.0 | Status |
|---|---|---|---|---|
| 1 | times1 | multiply by 0, 1, 2, 5 and 10 | OPS.L04.04 | built, passes 1366 + 390 |
| 2 | times2 | multiply by 3, 4 and 6 from facts I know | OPS.L04.05 | built, passes 1366 + 390 |
| 3 | times3 | multiply by 7, 8 and 9 with quick ways | OPS.L04.06 | built, passes 1366 + 390 |
| 4 | times4 | find every times fact to 10 x 10 (break apart, turn around) | OPS.L04.01 | built, passes 1366 + 390 |
| 5 | div1 | divide by sharing equally or making equal groups | OPS.L04.07 | built, passes 1366 + 390 |
| 6 | div2 | divide by asking a times question backwards | OPS.L04.02 | built, passes 1366 + 390 |
| 7 | times5 | multiply by tens (small fact, then the tens) | OPS.L04.08 | built, passes 1366 + 390 |
| 8 | est1 | round to the nearest 10 or 100 | PV.L04.01 | built, passes 1366 + 390 |
| 9 | est2 | estimate first: is the answer about right? | OPS.L04.03 | built, passes 1366 + 390 |
| 10 | word3 | solve two-step stories | OPS.L04.09 | built, passes 1366 + 390 |
| 11 | pat1 | find the rule in a number pattern | ALG.L04.01 | built, passes 1366 + 390 |
| 12a | frac3e | a fraction names equal parts of a whole (taught first in the unit) | FRAC.L04.02 | built, passes 1366 + 390 |
| 12 | frac3a | find fractions on a number line | FRAC.L04.01 | built, passes 1366 + 390 |
| 13 | frac3b | equal fractions cover the same amount | FRAC.L04.03 | built, passes 1366 + 390 |
| 14 | frac3c | whole numbers as fractions | FRAC.L04.04 | built, passes 1366 + 390 |
| 15 | frac3d | compare fractions with the same top or bottom | FRAC.L04.05 | built, passes 1366 + 390 |
| 17 | meas3a | area by counting squares (sukkah mats; kind atile) | MEAS.L04.01 | built |
| 18 | meas3b | area by multiplying rows | MEAS.L04.02 | built, passes 1366 + 390 |
| 19 | meas3c | perimeter | MEAS.L04.03 | built, passes 1366 + 390 |
| 20 | meas3d | elapsed time | MEAS.L04.04 | |
| 21 | meas3e | liters and grams | MEAS.L04.05 | |
| 22 | geo3 | name four-sided shapes | GEO.L04.01 | |
| 23 | data3 | read and build scaled graphs | STAT.L04.01 | |

## Grades 4-8
Planned from the 1.0 units when Grade 3 is done (Grade 4: `U_G4_MATH_*` exist; Grades 5-8 from the 1.0 math map).

## What waits on what
- Kit art (scenes he acts on, objects as cut-outs): ordered once per grade world, like `docs/art-orders/G2-MATH-KIT.md`. Lessons run on the library pictures until it comes.
- 2.0 approver and the HoS look before anything goes live.

## Rules kept in every lesson (checked before each commit; HoS: "ensure that all lessons keep the rules")
- Template order and counts (test); instructions 8 words or fewer (test); check with no hints and no money (test); a miss gives why and a fresh item (test).
- Story picture from the library on the hook and Done; real objects as photos (cookies, coins); counters only as plain helpers or photos.
- Answers by acting on the picture outside the check; keypad only for warm-ups and quick recall.
- The big moment differs from the lesson before (Unit 1: arrays, arrays, quick-way moves, find every fact, deal/bags/fair ways), and a wrong move shows its result.
- One "Who's right?", one "What went wrong?" with a fix, mixed review of earlier lessons, at-home task.
