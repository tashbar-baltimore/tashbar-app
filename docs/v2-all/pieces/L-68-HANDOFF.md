# L-68 HANDOFF (Grades 6-8 lessons to the new bar; MATH-FINISH-PROMPT section 4)
Seat: session_01Ub8m78pXi2xXNNvttUtgyX, lock `claude/claim-math-finish-L-68`, from 2026-12-21. Works on `claude/v2-all`.

## Where it stands (2026-12-21, evening)
- 27 of 47 on scenes in the 1b shape with their own reteach, S1/W1 clean (prop7 by P8-L68-G6R):
  G6 vol7 prob7 quad7 ratio7 pct7 int7a int7b exp7 expr7 eq7 area7 stat7 frac7 (+ prop7), G7 int8 rat8a rat8b simp8 eq8 ineq8,
  G8 est9 rep9 pyth9 tran9 ang9 vol9 data9 table9.
  rev10 (docs/v2-gallery/reviews/m2-scene-rev10.json): expr7 int7a int7b pass; must-fixes in exp7 eq7 area7 stat7 frac7 all applied
  (eq7 and eq8: every move offered, n hidden then typed; frac7: scoops typed first; exp7: set B, 2⁴ labels; area7 slant; stat7 outlier).
  Play tests 0 fails: ratio7 pct7 int7a int7b expr7 area7 stat7 (both sizes and reteach). Queued (scratchpad q.sh, logs shFX, shFXb):
  exp7 eq7 eq8 frac7 rat8b simp8 ineq8 and the reteach of ineq8 eq8 eq7. shFR/shFRb (frac7 rat8a) were running.
  Not yet reviewed: rat8a rat8b simp8 eq8 ineq8 + the rev10 fixes (send as rev11).
- 20 still on the old shape (baseline S1): G6 dec7 fdp7 gcf7; G7 circ8 dec8 geo8 pct8 prop8 scale8 story8;
  G8 exp9 fn9 line9 nonlin9 real9 root9 slope9 solve9 sys9.
- Engine should-fix from rev10 (not mine to change alone): at 1366x768 the third Who's right card can sit below the fold.

## Plan (order: Sky Bridges units first; dec7 fdp7 dec8 open The Harbour Pilot, gcf7 The Builders' Yard: last)
1. DONE: L.reteach for the 12 (pattern: g0-math/join.js + kworld.js K.again: screen ids teach9 then we9; another way, never a repeat).
   Test: G2FAILB=1 run of v2/tests/g2-math-pv.js.
2. Units: G6 ratios (ratio7 pct7: done; prop7 goes with expressions), G6 integers (int7a int7b), G6 expressions (expr7 exp7 eq7), G6 area7 + stat7 + frac7;
   G7 rationals (rat8a rat8b), G7 equations (simp8 eq8 ineq8 story8), G7 proportion (prop8 pct8 scale8), G7 geo8 circ8;
   G8 numbers (real9 root9 exp9), G8 lines (line9 slope9 fn9 nonlin9 solve9 sys9); then dec7 fdp7 dec8 gcf7.

## Checks
- node docs/v2-all/program/mistakes.js <pages>; python3 docs/v2-all/program/audit.py
- G2ONLY=<pages> G2SHOTS=<dir> STDAUDIT=<dir>/std.json timeout 900 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js (add G2FAILB=1 for reteach)
- answer checkers: docs/v2-all/program/l6-checks/chkl6d.js, chkl6r.js (ratio7 pct7), l8-checks/chkl8d.js, chkl8e.js (N=300)

## Next step
1. Read shFX / shFXb (and shFR / shFRb): fix fails, look at screens at 1366 and 390 (ineq8 first: the answer line and the bags).
2. Fresh review rev11: rat8a rat8b simp8 eq8 ineq8 + re-check of the rev10 fixes.
3. Grade 7 in order: story8, prop8 pct8 scale8, geo8 circ8. Then Grade 8. Then dec7 fdp7 dec8 gcf7.
Every rebuilt lesson: 1b shape, scene acts in 8 of 12 practice+check keys, own reteach (teach9, we9), test entry minPaid = reviews + Togethers + 6 - 1,
off mistakes-baseline.json, a rule in l6-checks/chkl6r.js, and a line in the merge helper for the g2-math-pv.js entry.

## 2026-12-21: G6 ratios unit taken over (P8-L68-G6R on STATUS.md)
session_019CjfB6MSpfWwn1qSfFcun9 took the G6 ratios unit while this seat was quiet 12 h. ratio7 and pct7 were already on scenes with their own reteach. prop7 is rebuilt on the bakery counter and passes (mistakes 0, play test 0 fails both sizes and reteach, fresh review rev2 PASS). Off the baseline. L-68 keeps every other unit: the next unit in the plan is G6 integers (int7a, int7b). Step 1 of the plan above (reteach for the 12) was done in 836a717a4.
