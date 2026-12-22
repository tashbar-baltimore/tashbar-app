# L68-REST handoff (seat L68-REST, session_01MRZDZMb6rhpdKjXMsqWthH, branch `claude/compassionate-cannon-x23m69`, merged into `claude/v2-all`)

Taken 2026-12-22 04:50 UTC: L-68 (Math 6-8) quiet since 12-21 15:37. The 11 S1-only lessons went to S1-FIX; this seat has the rest
(regex in `monday.json` split, seat L68-REST): FIX g6 exp7 fdp7 quad7, g8 fn9 solve9 sys9 tran9; VERIFY g6 prop7 frac7 int7a int7b
expr7 eq7 ratio7 pct7 stat7 area7 vol7 prob7, g7 rat8a rat8b simp8 eq8 story8 ineq8 prop8 scale8 pct8 int8, g8 est9 rep9 pyth9 ang9 vol9 table9 data9.

## Done
- **S1 (scene rule) fixed, MISTAKES 0 found:** fn9 (jar chart: put jar x's coin stack at (x, y)); sys9 (put the bike where the lines
  cross, or on the point after set equal / swap in / add); solve9 (eq8's two-sides counter, now with x on both sides: take a box from
  both, a roll from both, rows); fdp7 (hundred grid on the picture, one tap fills up to a square, fraction parts coloured).
- exp7, quad7, tran9: their FIX lines were stale (0 found; robot reaches Done at both sizes).
- **Engine (`v2/app/stage/pv.js`, additive):** scene-grid plot takes `paths` (several solid lines); every crossing owns its whole cell
  (near taps snap; fresh review found 14 px targets at 390); `readout: true` shows "Your point: (x, y)".
- **Tool (`audit.py`):** each result stores `src`, a fingerprint of the lesson's own files, so a re-run on changed files restamps its
  pass in `passes.py` (before, a re-run with the same counts stayed stale forever). Run audit.py right after the run it reads.
- Fresh review `docs/v2-gallery/reviews/l68-rest-s1.json`: no wrong answers, none below 3, 5 must-fixes, all fixed in fde4596ae;
  re-review asked (`l68-rest-s1-rev2.json`).
- VERIFY batch: MISTAKES 0 found on all 29.

## Next step
1. Read the robot results for the 29 VERIFY lessons and the 9 scene-grid lessons (re-run after the engine change), merge with
   `python3 docs/v2-all/program/audit.py <aud.json>` and `node docs/v2-all/program/ledger.js --play <commit> <play.json>`, then
   `python3 docs/v2-all/program/passes.py && node docs/v2-all/program/ledger.js`. Fix any lesson that fails.
2. Act on the re-review; a person look at 1366 and 390 on every changed lesson is still needed (DONE needs it).

## Open (should-fix from the review, not blocking)
fn9: dots already on the chart let him continue a row without the rule (A.table, A.term). solve9: rolls one tap at a time; panels
cover most of the bakery picture. All four: the big moment is pick-then-type, not a hands-on build. sys9: grid sits over the back wheel.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g8-math/fn9 -v` (seconds); kit: `node v2/tests/mistakes.js`
- Robot + rules count: `G2ONLY=<pages> STDAUDIT=/tmp/aud.json node <runner> $PWD/v2/tests/g2-math-pv.js` (runner: launches chromium,
  calls the module with the browser, writes its {fails, oks} JSON).
