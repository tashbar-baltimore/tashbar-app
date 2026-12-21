# LEDGER: handoff (session_01Ub8m75t8ANpLXAFDoYCn24, 2026-12-21)

The ask (CONTINUE-PROMPT section 5): "Coverage ledger in docs/v2-all/LEDGER.md: one row per subject, grade and unit ... Work comes from its gaps." Plus the play-throughs at both sizes and the weekly review.

## Done
- `docs/v2-all/program/ledger.js` writes `docs/v2-all/LEDGER.md` from the code only (program data.js + audit, half.js, Review Room files, play.json). Never edit LEDGER.md by hand.

- Play test of all 599 lessons at 1366 and 390 (robot, commit dca802540): 598 passed; g8-math/data9 failed at 1366 and passes at 22e3687a3 (fixed by L-68). Results in `program/play.json`.
- `docs/v2-all/WEEKLY.md` first entry. The outage plan moved to seat OUTAGE (`OUTAGE.md`), which merged this seat's draft.

## Next step
1. Run the rules check (`audit.py`) on the 70 built lessons it never counted, then `mk.py`, then `ledger.js` (owner seats may already be doing this for their own lessons: check git log first).
2. Play the 28 new lessons not in the g2-math-pv.js test list (they need a line there: ask their seat, or add them if the seat agrees).
3. Chromebook performance baseline (section 5): a throttled browser profile (4x slow CPU, slow 3G-like network), load time, layout shift, frame rate on one lesson per subject and one game; worst first.
4. Each week: a new WEEKLY.md entry from the ledger.

## Decided, and why
- Generated, not hand-kept: 10-15 seats change the code every hour; a hand ledger would be wrong by tonight.
- "Played" is the robot play (g2-math-pv.js, 1366 all right, 390 with misses). It is NOT a person looking; the ledger says so, and the last step of every row is a person looking.
- The rules column is read from audit.json as mk.py last wrote it; a seat that changes a lesson reruns audit.py + mk.py, then ledger.js.
- Unsent picture orders of other seats were listed, not sent: this seat cannot tell whether each is still wanted.

## How to run
`node docs/v2-all/program/ledger.js` (2 s). Play: 4 shards of `v2/tests/g2-math-pv.js` with `G2ONLY=`, each printing JSON {fails, oks}; about 85 minutes on 4 cores; then `ledger.js --play <commit> out0 out1 out2 out3`.
