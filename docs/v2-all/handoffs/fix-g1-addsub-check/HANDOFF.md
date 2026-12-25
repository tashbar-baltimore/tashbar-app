# FIX-G1-ADDSUB-CHECK (session_01T4M7XnZTz6DF62uWZKaGGp, 2026-12-26)

Seat FIX-G1-ADDSUB-CHECK, lock `claude/claim-fix-g1-addsub-check`. Work branch `claude/confident-cray-hcs8o2`.
Ask: run 13 shard 4 (new): `g2-math-pv.js` g1-math/addsub at 390 with misses, "no new question at check" (pumps 10 − 6, info), no Done.

## Cause (deterministic, reproduced)
The check's "Read the sign" pumpkin item (`sign()` via `mix()`) can be 10 − b. The robot's planned miss (`it.auto(true)`) "puts"
instead of "takes"; with all 10 places full the pile only says "All 10 places are full.", nothing changes, and Check says
"Read the sign. Then put or take." (no answer). The robot tries 5 times, then the test stops. It hit only when a 10 − b item was one
of the two planned misses (random draw). Nothing a boy sees is wrong: he can always take, and the info lines are right.

## Fix
`v2/app/g1-math/addsub.js` `it.auto` only (the robot hook): for 10 − b the miss takes one too few (b − 1), or two when b is 1. No
screen, wording or scoring change. No other lesson has this hook (`grep "add !== !!wrong"`).

## Checks (local)
- Every subtraction forced to start at 10 (local only, not committed): OLD 3 of 3 runs with a 10 − b planned miss fail with the CI
  text; NEW 4 of 4 runs with one (10 − 1, 10 − 2, 10 − 6 twice) FAILS 0.
- Unforced `G2ONLY=g1-math/addsub` 20 runs (4 + 16, parallel): FAILS 0.
Next: a fresh reviewer, then COORD takes it into the candidate. Not deployed.
