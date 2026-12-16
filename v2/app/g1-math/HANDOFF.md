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

## Batch L1-MATH-A (5 lessons, building)
1. `g1-math/add1` Add with counters (MATH.OPS.L02.01) — built, plays to Done at 1366 and 390 (0 fails); self-checked against MISTAKES (fixed: match decoys, oops longest).
2. `g1-math/addsub` Add and take away within 10, mixed — next.
3. `g1-math/count20` Count to 20.
4. `g1-math/tens1` Count by tens to 100.
5. `g1-math/tens2` Tens and ones: ten bars.

## Exact next step
Write `g1-math/addsub.js` + `.html` (take away with tenf '-', then a mix where he reads the sign), add it to LESSONS in `v2/tests/g2-math-pv.js` (product 5), play `G2ONLY=g1-math/addsub`, look at the screens, then the next lesson. When all 5 are done: audit.py + mk.py, the MISTAKES walk, a queue row L1-MATH-A in LANES.md.

## How to run the checks
`G2SHOTS=<dir> STDAUDIT=<file> G2ONLY=g1-math/add1 node docs/v2-gallery/reviews/tools/rev3-runner.js v2/tests/g2-math-pv.js`; `node v2/tests/half.js`; `python3 docs/v2-all/program/audit.py <STDAUDIT file>`; `python3 docs/v2-all/program/mk.py`.

## Open problems / waits on
- Books 1.3, 1.4, Kindergarten Student 1, Preschool Math: too big to download (sources/math-her-books.md); build from 1.2 and the 10-20 book first.
- The Builders' Yard has no Level 1 rungs (waits on seat 2G, quiet).
