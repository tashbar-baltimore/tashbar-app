# MK-FIX handoff: Level K math miss and more (seat MK-FIX, session_01T4M7XpxozMkyVf2M3nZWkN)

Taken over 2026-12-22 04:50 UTC from L-K1 (no K-math commit since 12-21 00:55). Lock `claude/claim-mk-fix`. Work branch `claude/trusting-franklin-bu3suh`, merged into `claude/v2-all`.

## Done
- **g0-math/miss** (missing numbers to 20): moved into the K picnic world (`kworld.js`, scene `K.SCENE`). Teach, together, practice and check act on the rock path: one rock lost its number, he taps the number that goes there. Some paths count back (`K.gap(v, { back: true })`, new additive option in `kworld.js`: `K.path({ back })` puts the biggest rock on the left), so the lesson's mistake (counting on when the row counts back) is met in the scene. Own reteach (walk the duck along the rocks). Practice is the short try (3 levels × 2) because a game follows (TEACH-PRACTICE-DEEPEN 1b).
- **Game half of miss:** `k-numbers/chart14.html?to=20` (new `to=20` mode of the Hundred Chart: rows 1-10 and 11-20 only, 3-4 gaps; id `u14-chart20`, title "Number Chart to 20"). The old 21-100 mode is unchanged.
- **g0-math/more** (biggest and smallest to 20): number rocks on the picnic blanket; he taps the biggest, the smallest, or lines them up (`K.order`). A one-digit rock sits among teen rocks (9 looks big; 12 has a full ten). Own reteach (count along the path; the number you say later is more).
- **Game half of more:** The Builders' Yard **K9** "Line up the loads: 1 to 20" (`games/yard/bank.js` C00, op `order` as C2; `help.js` OPS + K9 How to do it; `game.js` site "the wagon line"; `YORDER` and `v2/tests/yard.js` level list updated). 21 line-ups; a teen load is one beam and blocks.
- `half.js`: `g0-math/miss` → chart14?to=20; `g0-math/more` → yard K9.
- Their two S1 lines left `mistakes-baseline.json`. `v2/tests/g2-math-pv.js`: miss and more minPaid 24 → 9 (the lean shape, like next).

## Checks run (on the files as committed)
- `node docs/v2-all/program/mistakes.js -v g0-math/miss g0-math/more`: 0 found.
- `node docs/v2-all/program/game-mistakes.js yard`: 78 levels, 25,737 items, clean.
- `G2ONLY=g0-math/miss,g0-math/more node` (v2/tests/g2-math-pv.js): 0 fails at 1366x768 and 390x844 (misses at phone size); with `G2FAILB=1` (reteach path): 0 fails.
- Played the game halves at 1366 and 390: chart14?to=20 round 1 (11-20, gaps 13, 16, 19), Yard K9 (14, 11, 12, 2). No page errors.
- Fresh review: `docs/v2-gallery/reviews/mk-fix-rev1.json` (see the STATUS line for scores).

## Next
- Fix the fresh review's must-fix items, if any, then a person look on the look link at both sizes (VERIFY look, due 12-27).
- `v2/tests/half.js` and `v2/tests/yard.js` full runs (slow; GitHub's kit runs them).
