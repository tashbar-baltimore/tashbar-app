# Math seat M1 HANDOFF (Math K-2 lessons)
Seat taken 2026-12-20 by session_01WBvMWzA3VnZy6ERdhw9c1x, lock `claude/claim-math-M1`, work on `claude/v2-all`.
Takes over the Level K Math part of K1M (`docs/v2-all/K1-MOVE.md`, quiet since 2026-12-18 18:18).

## The 10 Kindergarten lessons that failed (2026-12-20)
- 8 had no independent review: count10, num05, num610, order10, more10, parts5, sort, kreview (audit.py "none yet").
- 2 failed mistakes.js: miss (M3e, gap answer always the middle number), where (M7c, 'between' always the longest).

## Done
- miss: gap slips now one each side, or two on one side (never always the middle). where: even-length arrow labels.
- say10, count10: warm-up line "One row of 4" (K1M-B note: the ten frame shows one row of four).
- mistakes.js g0-math: 0 found. g2-math-pv.js on miss, where, say10, count10: 0 FAILS (1366 and 390).

- Fresh review K1M-C (`docs/v2-gallery/reviews/k1m-c-m1.json`): 8 Pass, 2 Fail (count10 hop past 10; kreview oops had two right choices). Both fixed, plus notes: run line no '0 and 8 more' (pv.js, CHANGES), 'the biggest' not 'the most', 'How many more make 5?', order10 'Smallest first.'. Needs a re-look of count10 + kreview (K1M-D).
- Grade 1 missing lesson built: `g1-math/frev` (add and take away review, her book 1.4; pick a fast way; sukkah paper chain; game half Sky Bridges C1,A2,A3,A5,A7,S2). 0 FAILS at 1366, mistakes.js 0, half.js ok. Review with K1M-D.
- Score-3 notes left (not blocking): more10 tray gaps (long still often = most), oneMore start; where grid uses dots not the Hop/jam pictures; parts5 run line.

- Grade 2 missing lesson built: `g2-math/cap1` (cups, pints, quarts; pounds and kilograms; Zeidy's shul kitchen, the Kiddush urn; library pictures only). 0 FAILS at 1366 and 390 with misses; mistakes.js 0; screens looked at (jar pictures enlarged, oops choices one-right). Game half: none yet, asked M5 (LANES M1-ASK-M5). On /all/ and program.json (MATH.MEAS.L03.05).

- Fresh review K1M-D (`docs/v2-gallery/reviews/k1m-d-m1.json`): cap1 Pass, count10 and kreview re-looks Pass; frev Fail (2 wrong: 3 + 3 / 3 + 4 doubles where count on also fits; oops 12 − 6 = 6 where Eli is right). Both fixed (doubles from 4; answer never equals the number taken), plus: adding items offer only adding ways. cap1 notes done: glass / bottle / pitcher pictures, '1 quart is', big2 no longer gives 24, warm-up shows the two strips. Replayed 1366 and 390, 0 FAILS; screens looked at.
- K Numbers as game halves: g0-math/parts -> Unit 9 Shake and Spill to Ten (shake9), which -> Unit 12 Story builder (story12), next -> Unit 13 Path race to 20 (race13) (half.js, ladder.js, program.json). Units 10, 11, 14 stops stay the play behind the Yard rungs (ten, join, take, tens keep their Yard K3-K5 halves; M3's game). miss (K-M17) and more (K-M18): no K Numbers stop fits (chart14 is 21-100): left for M6.

## Next step
1. (done) Fresh review K1M-C (agent that built none): the 8 + miss + where -> `docs/v2-gallery/reviews/k1m-c-m1.json`; fix its notes; audit.py.
2. (done) Fresh review K1M-D. NOW: re-look of frev (K1M-E), then audit.py on the K-2 math pages; then 'MATH SEAT M1 DONE' if every K-2 lesson meets the rules: count10, kreview re-look + g1-math/frev + g2-math/cap1. (Grade 1 frev done.) (program.json ladder).
3. K Numbers Units 9-15 rebuilt on the live Units 1-8 as game halves of K-M9..K-M14, K-M19, K-M23.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g0-math`
- `STDAUDIT=/tmp/a.json STDAUDIT_FAST=1 G2ONLY=g0-math/<id>,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` then `python3 docs/v2-all/program/audit.py /tmp/a.json`
