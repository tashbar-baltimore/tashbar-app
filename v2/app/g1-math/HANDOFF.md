# Seat 2L0 HANDOFF: Math, Levels K-1 (Mrs. Khaver's Grade 1 book 1.2 and the 10-20 kindergarten book)

Session: session_01RmCu9o2AUsN3KcDJWCEzwr, took 2L0 2026-12-16 (PROMPT-V4; was REV3 until the review queue emptied).

## What 2.0 already had (never rebuild)
- `g1-math/unit1.html`, `unit2.html` (+ `u1.js`, `u2.js`, `kit3d.js`): 3D game units from `v2/curriculum/g1-math/MAP.md` (Unit 1 Orchard Hill: counting to 120; Unit 2 the Harbor: count on and back). They are games, not stage lessons; they do not take `?skill=` or post 'half-done' yet.
- `k-numbers/*`: Kindergarten number games and checks (ten frames, bonds, teen numbers).

## Decided (and why)
- Level 1 math lessons are stage lessons (pv.js + the G4 helpers in `g4-math/g4.js`), one file per lesson in `v2/app/g1-math/<id>.js` + `.html`, in her book 1.2 order (program.json Math grade "1"). Shared Level 1 pieces: `g1-math/g1m.js` (still frames, add/take/count item makers).
- New stage kind `tenf` (pv.js; CSS `.tf-*` in pv.css; robot line in `v2/tests/g2-math-pv.js`): counters on ten frames. '+': red counters are there, he taps empty boxes to put the blue ones; '-': he taps red ones to take them away; 'n': he counts. The keypad shows once he has put or taken them all. In the check they are already placed (it.qsay is the check line).
- Game halves: add facts → The Sky Bridges chapter 1 (MATH.OPS.L02.01 / .02; ready). Counting and tens → The Builders' Yard shows "Coming soon" (it has no Level 1 rungs). Orchard Hill (unit1) would fit tens lessons as a half once it takes `?skill=` and posts 'half-done' (a game seat's job, not this seat's).
- Pictures: the Level 1 cast and story art from `art/` (Shmuli and Eli's snack stand, farm, bakery; g1-*-bg world backdrops). `v2/app/g1-math/art/` files are not in the library, so lessons do not use them.

## Batch L1-MATH-A (5 lessons): PASSED review 2026-12-16 (3L2 g1-math-a-3l2.json, then 1L0 re-review g1-math-a-fix-1l0.json)
1. `g1-math/add1` Add with counters (MATH.OPS.L02.01, Sky Bridges). Snack stand.
2. `g1-math/addsub` Add or take away within 10 (MATH.OPS.L02.02, Sky Bridges). Zeidy's farm; he reads the sign.
3. `g1-math/count20` Count to 20 (MATH.NUM.L02.01, Builders' Yard "Coming soon"). Sukkah paper chain; two ten frames; big: count 5 chains, then hang them in order.
4. `g1-math/tens1` Count by tens to 100 (MATH.NUM.L02.01). Abba's bakery, trays of 10 (`G1M.trays`, the work mat with only the tray bin).
5. `g1-math/tens2` Tens and ones (MATH.PV.L02.01). Zeidy's figs; work mat trays + ones; one order starts with 12 loose figs (trade).
All five: Done at 1366 (3 stars) and 390 with misses (0 fails); audit: every rule but the independent review; MISTAKES walked (new 3f: check's first item never the kind the mixed review ends with).

## Batch L1-MATH-B (5 lessons): PASSED review 2026-12-16 (BLEND g1-math-b-blend.json, then 2L re-review g1-math-b-fix-2l.json; CHANGES lines written)
6. `g1-math/tens3` Fill in the tens and ones (MATH.PV.L02.01). Abba's bakery rolls (g1-hop art). New stage kind `tno` (pv.js + pv.css `.tno/.tnb/.tnk`, robot line in g2-math-pv.js): ___ tens ___ ones boxes. Done at 1366 and 390, 0 fails.
7. `g1-math/tens4` Tens plus ones, 47 = 40 + 7 (MATH.PV.L02.01). Zeidy's garden (g1-ding art). The `stretch` kind with new `it.under: 100` (no hundreds tiles); the robot's wrong slip now uses the first digit that is there. Done at 1366 and 390, 0 fails.
8. `g1-math/addt` Add tens and ones: 30 + 6, 30 + 20, 34 + 20, 34 + 5 (MATH.OPS.L02.10). Snow day; `G1M.plus` draws two groups with +. Big: a snowball count in a chain. Done at 1366 and 390, 0 fails.
9. `g1-math/dbl` Doubles and doubles + 1 (MATH.OPS.L02.04, Sky Bridges doubles; half.js line). Toy ship (g1-ship art). Done at 1366 and 390, 0 fails.
10. `g1-math/pv1` What a digit is worth (the underlined digit; MATH.PV.L02.01). Bedtime page hunt (g1-reads art). Done at 1366 and 390, 0 fails. (The `digits` kind prints 'tens'/'ones' under the digits: a look cue for Level 1, so pv1 uses picks.)

## Batch L1-MATH-C (3 lessons): PASSED review 2026-12-16 (REV3 g1-math-c-rev3.json; its fix-first notes done: clock toast at 7:00 and wake at 6:30, tset says Long hand / Short hand / half hour, ten says "fill the box with the first number", cback hook line and the number strip stops at 20)
11. `g1-math/cback` Count back 1, 2 or 3 (MATH.OPS.L02.03, Sky Bridges C1; half.js line). Hop hops back on the bakery floor tiles (g1-cake art). New stage kind `nline` (pv.js + pv.css `.nl/.nlb`, robot line): an 11-number line, he taps each tile Hop lands on; tapping the start again is the taught mistake.
12. `g1-math/clock` Tell time to the hour and half hour (MATH.MEAS.L02.02; book 1.4 "Clocks" from its title). Shmuli's loose-tooth morning (g1-tooth art). `tread` takes `it.mins` ([0, 30]) and `tset` takes `it.step` (30) and `noRing`. No game practices time (waits on 2G).
13. `g1-math/ten` Make a ten to add (MATH.OPS.L02.05, Sky Bridges; half.js line). Abba's roll boxes of 10 (g1-cake art). Taught mistake: after the 10, add only the rest.
After C: Level 1 has every book 1.2 skill. Books 1.3/1.4 wait on smaller copies. Next possible Level 1 lessons from the Grade 2 practice-book order (sources/math-workbooks.md) that are Level 1 skills: missing numbers (MATH.OPS.L02.06, Sky Bridges), add three numbers (L02.07), compare two-digit numbers (>, <, =). Or Level K from the 10-20 book order (extend `k-numbers`, never rebuild).

## Batch L1-MATH-D (3 lessons): built 2026-12-16, to the queue next
14. `g1-math/miss` Find the missing number, 8 + ? = 13, and take away by thinking addition (MATH.OPS.L02.06, Sky Bridges; half.js line). Zeidy's goat pens (g1-barn art). `tenf` takes `miss: true` (he puts counters up to the total, writes how many he put).
15. `g1-math/add3n` Add three numbers: find a ten or a double first (MATH.OPS.L02.07; no game yet). Snack stand (g1-snack art).
16. `g1-math/cmp` Compare two-digit numbers with >, <, = (MATH.PV.L02.02, Builders' Yard). Rugelach boxes (g1-hop art). The `sign` kind now uses it.why when given (PV.whyCmp talks about hundreds).

## Exact next step
1. Queue L1-MATH-D (miss, add3n, cmp) for review once its run is 0 fails.
2. While D waits: review open batches not mine; else Level 1 "10 more and 10 less" (MATH.PV.L02.03) or Level K from the 10-20 book (extend k-numbers, never rebuild).

## How to run the checks
`G2SHOTS=<dir> STDAUDIT=<file> G2ONLY=g1-math/add1 node docs/v2-gallery/reviews/tools/rev3-runner.js v2/tests/g2-math-pv.js`; `node v2/tests/half.js`; `python3 docs/v2-all/program/audit.py <STDAUDIT file>`; `python3 docs/v2-all/program/mk.py`.

## Open problems / waits on
- Books 1.3, 1.4, Kindergarten Student 1, Preschool Math: too big to download (sources/math-her-books.md); build from 1.2 and the 10-20 book first.
- The Builders' Yard has no Level 1 rungs (waits on seat 2G, quiet).

- 2026-12-16: Lesson 17 tenml (10 more and 10 less, MATH.PV.L02.03, g1-ding p2/p5/p7, hchart seq j ±10 with `line`; Builders' Yard) built: Done at 1366 and 390 with misses, 0 fails. First lesson of batch E; queue E only after L1-MATH-D passes. Next for E: Level 1 'add tens to a two-digit number' or 'subtract tens' (book order), then Level K.
- 2026-12-16: Lesson 18 takt (take away tens, MATH.OPS.L02.11, g1-pita p1/p6/p8, trays then hchart jumps up need = tens; Builders' Yard) built: Done at 1366 and 390 with misses, 0 fails. Batch E so far: tenml, takt. Next for E: balance scale true or false (MATH.OPS.L02.08), story problems within 20 (MATH.OPS.L02.09).
- 2026-12-16: L1-MATH-D PASSED (3L2, g1-math-d-3l2.json). Its notes done: miss pick has a one-digit wrong choice (the first number); rule 14 'The point' box (.hpoint) on the openings of miss, add3n, cmp, tenml, takt. Rule 12 fixed in pv1, addsub, add1 (FIX2.md, Level 1 Math). CHANGES lines written. Batch E: tenml, takt built; next lesson 19 'the equal sign: true or false' (MATH.OPS.L02.08), then 20 story problems (MATH.OPS.L02.09), then queue E.
- 2026-12-16: Lesson 19 eqs (the equal sign, MATH.OPS.L02.08, g1-pita2 p4/p3/p7; sign kind now takes la/lb labels for sums; tenf miss truck loads; no game yet) built: Done at 1366 and 390 with misses, 0 fails. Next: lesson 20 story problems within 20 (MATH.OPS.L02.09), then queue L1-MATH-E (tenml, takt, eqs, story).
- 2026-12-16: Lesson 20 story (story problems within 20, MATH.OPS.L02.09; story kind; harvest-market and market-square backdrops, hop-p2) built. Batch L1-MATH-E (tenml, takt, eqs, story) QUEUED in LANES: 10 OK, 0 fails. Exact next step: while E waits, review open batches not mine; else plan Level 1 next lessons (coins / time to 5 minutes / graphs are Level 2 per the Grade 2 order; check program.json Level 1 'Add and take away review (book 1.4)' row and Level K)  but do not queue until E passes.
- 2026-12-16: Lesson 21 coins (pennies, nickels, dimes, MATH.MEAS.L02.03; count + pay kinds; `pay` takes `bank` (Level 1: d, n, p), the robot follows it; hop p4/p1 and the class pushka) built: Done at 1366 and 390 with misses, 0 fails. First of batch F (Level 1 measurement, shapes, data): next measure with units (MATH.MEAS.L02.01, rmeas), shape rules (MATH.GEO.L02.01), halves and quarters (MATH.GEO.L02.02), picture graphs (MATH.STAT.L02.01). Queue F only after E passes.
- 2026-12-16: Lesson 22 meas (measure with cubes, MATH.MEAS.L02.01; new stage kind `units` (rope + cubes, + 1 cube to the end, then write) with robot line; pita p4/p3/p7) built: Done at 1366 and 390 with misses, 0 fails. Batch F so far: coins, meas. Next: shape rules (MATH.GEO.L02.01), halves and quarters (MATH.GEO.L02.02), picture graphs (MATH.STAT.L02.01). Register helper: scratchpad reg.py (program.json row, catalog uses, html, LESSONS).
- 2026-12-16: Lesson 23 shp (shape rules, MATH.GEO.L02.01; trace, shapes, dots kinds; a square is never a wrong rectangle; sukkah pictures geo0501, meas0401, craft-sticks frame) built: Done at 1366 and 390 with misses, 0 fails. L1-MATH-E: story fixed, re-review asked. Batch F so far: coins, meas, shp. Next: halves and quarters (MATH.GEO.L02.02), picture graphs (MATH.STAT.L02.01).
- 2026-12-16: Lesson 24 half (halves and quarters, MATH.GEO.L02.02; equal, shade kinds; whole/half/quarter each the answer; cake-cover, frac0403, cake-p8) built: Done at 1366 and 390 with misses, 0 fails. Batch F so far: coins, meas, shp, half. Next: picture graphs (MATH.STAT.L02.01) as the 5th, then queue F once E passes.
- 2026-12-16: Lesson 25 graph (picture graphs, MATH.STAT.L02.01; PV.bars pic, bset; snack-cover, snack-p3, snack-p5) built. Batch F COMPLETE (coins, meas, shp, half, graph), each Done at 1366 and 390 with misses, 0 fails. Exact next step: when L1-MATH-E passes its re-review, write its CHANGES lines, run all of F together, audit, queue L1-MATH-F. Level 1 is then complete through her book 1.2 and the Level 1 skill list (OPS .01-.11, PV .01-.03, NUM .01, MEAS .01-.03, GEO .01-.02, STAT .01).
- 2026-12-16: MATH-G8 reviewed (reviews/math-g8-2l0.json: fact1 Needs work, fact2/add1/frac3e Pass). Batch F (coins, meas, shp, half, graph) run together: 10 OK, 0 fails, audit lacks only the review; QUEUE it as L1-MATH-F as soon as L1-MATH-E passes its story re-review (1L2 has it).
- 2026-12-16: LEVEL K started. Decided: Level K core lessons live in `v2/app/g0-math/` (audit.py reads `g0-` as Kindergarten: 8 practice questions) and use g1-math/g1m.js; program.json Math gets a "K" grade first (regk.py in this HANDOFF's how-to below). k-numbers stays as it is (its pages are older games and openers; never rebuilt). Order = her 10-20 book: (1) teen: numbers 11-20 as 10 and some more [BUILT, Done 1366/390, 0 fails; Hop's hops, g1-hop p2/p8/p7], (2) next: after and before, to 20 [BUILT, 0 fails; the bell path; engine: practice "never the same item twice" now ignores the miss note `res`; robot: wrong hchart tap is 2 away], (3) miss: missing numbers to 20 [BUILT, 0 fails; Splash!, ship p6/p5/p8], (4) more: biggest and smallest to 20 [BUILT, 0 fails; the snack stand, snack p7/p2/p6], (5) join: the same, one more, put together [BUILT, 0 fails; Abba's toast, tooth p4/p3/p6]. These five are batch L0-MATH-A (queue after L1-MATH-F passes: one batch waiting at a time).
  How: `python3 v2/app/g0-math/tools/regk.py page code skill game pic1,pic2,pic3` (v2/app/g0-math/tools/regk.py) adds the K row and catalog uses; add `{ page: 'g0-math/<page>', minPaid: 24, product: 5 }` to v2/tests/g2-math-pv.js LESSONS; html = teen.html with the title and script name changed.
