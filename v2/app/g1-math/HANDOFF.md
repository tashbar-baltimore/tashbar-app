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

## Batch L1-MATH-A (5 lessons): in the review queue (LANES.md), 2026-12-16
1. `g1-math/add1` Add with counters (MATH.OPS.L02.01, Sky Bridges). Snack stand.
2. `g1-math/addsub` Add or take away within 10 (MATH.OPS.L02.02, Sky Bridges). Zeidy's farm; he reads the sign.
3. `g1-math/count20` Count to 20 (MATH.NUM.L02.01, Builders' Yard "Coming soon"). Sukkah paper chain; two ten frames; big: count 5 chains, then hang them in order.
4. `g1-math/tens1` Count by tens to 100 (MATH.NUM.L02.01). Abba's bakery, trays of 10 (`G1M.trays`, the work mat with only the tray bin).
5. `g1-math/tens2` Tens and ones (MATH.PV.L02.01). Zeidy's figs; work mat trays + ones; one order starts with 12 loose figs (trade).
All five: Done at 1366 (3 stars) and 390 with misses (0 fails); audit: every rule but the independent review; MISTAKES walked (new 3f: check's first item never the kind the mixed review ends with).

## Batch L1-MATH-B (building while L1-MATH-A is reviewed; not queued until A passes and its notes are fixed)
6. `g1-math/tens3` Fill in the tens and ones (MATH.PV.L02.01). Abba's bakery rolls (g1-hop art). New stage kind `tno` (pv.js + pv.css `.tno/.tnb/.tnk`, robot line in g2-math-pv.js): ___ tens ___ ones boxes. Done at 1366 and 390, 0 fails.
7. `g1-math/tens4` Tens plus ones, 47 = 40 + 7 (MATH.PV.L02.01). Zeidy's garden (g1-ding art). The `stretch` kind with new `it.under: 100` (no hundreds tiles); the robot's wrong slip now uses the first digit that is there. Done at 1366 and 390, 0 fails.
8. `g1-math/addt` Add tens and ones: 30 + 6, 30 + 20, 34 + 20, 34 + 5 (MATH.OPS.L02.10). Snow day; `G1M.plus` draws two groups with +. Big: a snowball count in a chain. Done at 1366 and 390, 0 fails.
9. `g1-math/dbl` Doubles and doubles + 1 (MATH.OPS.L02.04, Sky Bridges doubles; half.js line). Toy ship (g1-ship art). Done at 1366 and 390, 0 fails.
10. `g1-math/pv1` What a digit is worth (the underlined digit; MATH.PV.L02.01). Bedtime page hunt (g1-reads art). Done at 1366 and 390, 0 fails. (The `digits` kind prints 'tens'/'ones' under the digits: a look cue for Level 1, so pv1 uses picks.)
All five built. Not queued yet: L1-MATH-A-FIX waits for its re-review (1L0 is reviewing it), and at most one batch of mine waits.

## Exact next step
1. When L1-MATH-A-FIX's re-review is back: fix any note (re-review again if asked), and when it passes add two lines to `docs/v2-all/CHANGES.md`.
2. Then for L1-MATH-B: STDAUDIT run of the five + audit.py + mk.py, walk MISTAKES (3e middle-of-three, 3f, 3g colors, 7 mixed has today's skill), then add queue row L1-MATH-B in LANES.md.
3. Meanwhile: review any open batch in the queue that is not mine; else the next Level 1 lesson from program.json Math grade "1" ("Count back 1, 2 or 3", MATH.OPS.L02.03, Sky Bridges C1) as the first of L1-MATH-C.

## How to run the checks
`G2SHOTS=<dir> STDAUDIT=<file> G2ONLY=g1-math/add1 node docs/v2-gallery/reviews/tools/rev3-runner.js v2/tests/g2-math-pv.js`; `node v2/tests/half.js`; `python3 docs/v2-all/program/audit.py <STDAUDIT file>`; `python3 docs/v2-all/program/mk.py`.

## Open problems / waits on
- Books 1.3, 1.4, Kindergarten Student 1, Preschool Math: too big to download (sources/math-her-books.md); build from 1.2 and the 10-20 book first.
- The Builders' Yard has no Level 1 rungs (waits on seat 2G, quiet).
