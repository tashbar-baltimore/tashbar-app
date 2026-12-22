# L23-VER handoff (Math Grades 2-3 VERIFY)

Seat L23-VER, session_015qpxB7YViKddtndJpY8BC1, branch `claude/vigilant-archimedes-oc2ac1`, merged into `claude/v2-all` after each step.
Taken over 2026-12-22 05:25 UTC from L-23 (no g2-math commit by L-23 since 12-21 16:05). L23-G3 keeps the Grade 3 FIX part.

## Scope
- M2-VERIFY: all 27 `g2-math` lessons (pv1-4, add1-4, sub1-2, fact1-2, word1-2, money1-2, time1, len1-2, frac1, geo1, data1, num1-2, cap1, share0, times0).
- M3-VERIFY (13): `g3-math` div1-4, pat1, times1-5, sq1, time3, unit3.

## Done
1. Rules check (audit.py) and robot play at 1366x768 and 390x844 on all 40, at c442a78c5: all reach Done at both sizes; `mistakes.js g2-math` 0 findings. LEDGER rows moved to **VERIFY (look)**.
2. Played as a student from the screenshots (fact2, money1, money2, word2 phone, len1 phone, time1) and fixed what a student would trip on:
   - `mkt2.js` Pay question: two areas were both called "the counter". Now one.
   - `mkt2.js` change coins slid under the count-up line (money2, 7 coins). They now shrink to fit above it.
   - Engine `stage/pv.js` PV.check: "Try a new set" could open with the exact question the student had just missed (len1 at 390; the robot's "no new question at check" in len1 and div3 was this). A new set now never repeats a question of the set just done.
3. Engine, second fix: the first check set never opens with the question asked just before the check (div3: the mixed review ended on 25 ÷ 5 and the check began with 25 ÷ 5). div3 + len1: 9 runs at both sizes, 0 stalls.
4. Re-run after those fixes (my 40 + a sample of every subject at both sizes): see the last commit on this seat.

## Next step
- The person look at 1366 and phone size (12-27; HOS QUESTION open on sampling). Nothing here is DONE without it.
- Should-fix, not blocking: on 1366x768 the Next button after a typed answer sits below the fold in money2 (page is 968px tall); the stage scrolls to it, but check this in the person look.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g2-math`
- Robot + rules count: `G2ONLY=pv1,add1,... STDAUDIT=/tmp/aud.json node runj.js $PWD/v2/tests/g2-math-pv.js > play.txt` (runj.js: launch chromium, call the module, print `{fails, oks}` as one JSON line), then `python3 docs/v2-all/program/audit.py /tmp/aud.json`, `node docs/v2-all/program/ledger.js --play <commit> play.txt`, commit, `python3 docs/v2-all/program/passes.py && node docs/v2-all/program/ledger.js`.
- Grade 2 pages are bare names in G2ONLY (`pv1`, not `g2-math/pv1`).
