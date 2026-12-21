# L-68 HANDOFF (Grades 6-8 lessons to the new bar; MATH-FINISH-PROMPT section 4)
Seat: session_01Ub8m78pXi2xXNNvttUtgyX, lock `claude/claim-math-finish-L-68`, from 2026-12-21. Works on `claude/v2-all`.

## Where it stands
- 12 of 47 on scenes in the 1b shape, S1/W1 clean, reviewed (rev5-rev7 in docs/v2-gallery/reviews/m2-scene-rev*.json):
  G6 vol7 prob7 quad7, G7 int8, G8 est9 rep9 pyth9 tran9 ang9 vol9 data9 table9. Missing for all 12: their own L.reteach.
- 35 still on the old shape (baseline S1): G6 area7 dec7 eq7 exp7 expr7 fdp7 frac7 gcf7 int7a int7b pct7 prop7 ratio7 stat7;
  G7 circ8 dec8 eq8 geo8 ineq8 pct8 prop8 rat8a rat8b scale8 simp8 story8; G8 exp9 fn9 line9 nonlin9 real9 root9 slope9 solve9 sys9.

## Plan (order: Sky Bridges units first; dec7 fdp7 dec8 open The Harbour Pilot, gcf7 The Builders' Yard: last)
1. L.reteach for the 12 (pattern: g0-math/join.js + kworld.js K.again: screen ids teach9 then we9; another way, never a repeat).
   Test: G2FAILB=1 run of v2/tests/g2-math-pv.js.
2. Units: G6 ratios (ratio7 prop7 pct7), G6 integers (int7a int7b), G6 expressions (expr7 exp7 eq7), G6 area7 + stat7 + frac7;
   G7 rationals (rat8a rat8b), G7 equations (simp8 eq8 ineq8 story8), G7 proportion (prop8 pct8 scale8), G7 geo8 circ8;
   G8 numbers (real9 root9 exp9), G8 lines (line9 slope9 fn9 nonlin9 solve9 sys9); then dec7 fdp7 dec8 gcf7.

## Checks
- node docs/v2-all/program/mistakes.js <pages>; python3 docs/v2-all/program/audit.py
- G2ONLY=<pages> G2SHOTS=<dir> STDAUDIT=<dir>/std.json timeout 900 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js (add G2FAILB=1 for reteach)
- answer checkers: docs/v2-all/program/l6-checks/chkl6d.js, l8-checks/chkl8d.js, chkl8e.js (N=300)

## Next step
L.reteach for vol7 (another way: the box fills one layer at a time, adding 15 + 15 + ... ).
