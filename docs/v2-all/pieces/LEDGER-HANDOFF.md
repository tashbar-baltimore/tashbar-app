# LEDGER: handoff (session_01Ub8m75t8ANpLXAFDoYCn24, 2026-12-21)

The ask (CONTINUE-PROMPT section 5): "Coverage ledger in docs/v2-all/LEDGER.md: one row per subject, grade and unit ... Work comes from its gaps." Plus the play-throughs at both sizes and the weekly review.

## Done
- `docs/v2-all/program/ledger.js` writes `docs/v2-all/LEDGER.md` from the code only (program data.js + audit, half.js, Review Room files, play.json). Never edit LEDGER.md by hand.

## Next step
1. When the play run finishes: `node docs/v2-all/program/ledger.js --play <commit> out0 out1 out2 out3`, commit play.json + LEDGER.md.
2. Write `docs/v2-all/WEEKLY.md` (first entry) from the ledger numbers.
3. Hand each play-test failure to its seat (STATUS row note), or fix it if it is in the shared stage.

## Decided, and why
- Generated, not hand-kept: 10-15 seats change the code every hour; a hand ledger would be wrong by tonight.
- "Played" is the robot play (g2-math-pv.js, 1366 all right, 390 with misses). It is NOT a person looking; the ledger says so, and the last step of every row is a person looking.
- The rules column is read from audit.json as mk.py last wrote it (date in git); a seat that changes a lesson reruns audit.py + mk.py, then ledger.js.

## How to run
`node docs/v2-all/program/ledger.js` (2 s). Play test: 4 shards of `v2/tests/g2-math-pv.js` with `G2ONLY=`; about 40 minutes on 4 cores.
