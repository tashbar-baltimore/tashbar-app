# FIX-G3-67-SETB (session_01T4M7XnZTz6DF62uWZKaGGp, 2026-12-25)

| Field | Value |
|---|---|
| Seat | FIX-G3-67-SETB (lock `claude/claim-fix-g3-67-setb`) |
| Work branch | `claude/confident-cray-hcs8o2` |
| Base | `claude/v2-all` ec486ff |
| Ask | Run 12/13 shard 23 fail: `g2-math-pv.js` grammar/g3-67 "a failed check (4 of 6) should give set B" |
| Files | `v2/tests/g2-math-pv.js` only (the wbuild line). No lesson change. |

## Cause (reproduced)
Not the lesson and not timing. The test plays a planned miss in a sentence build by swapping the first two words.
For g3-67's check item "Yesterday Hop hid in a boot." that gives "Hop yesterday hid in a boot.", which the lesson lists
as a right order (`C.alt`, two-right rule, MISTAKES 65). So the "miss" scored right, the check ended 5 of 6, and set B
rightly never came. The check draws 6 of 12 at random, so it failed only when that build was one of the first two
check items: 3 of 6 local runs under load, every one with that build as a planned miss.

## Fix
The wbuild driver now swaps the first neighbouring word pair whose order is NOT the sentence or any of its `alt` orders
(read from the page: `it.want`, `it.alt`, `PV.WTOK`; compared ignoring case, so it only ever picks a surely wrong
order). If no swap is wrong it fails by name. Everywhere the old swap was already wrong, it plays exactly as before.

## Checks (local quick signal only; GitHub's kit is the gate)
- Before: `G2ONLY=grammar/g3-67`, 6 parallel runs: 3 FAIL (checkA 5, checkB null); the planned misses printed.
- After: 12 parallel runs (2x6): FAILS 0 in all 12, checkA 4 / checkB 6 in all 12; 4 of them had "Yesterday Hop hid
  in a boot." as a planned miss.
- After: `G2ONLY=grammar/g3-6,g3-60..g3-66` (sentence-build lessons): FAILS 0, OKS 16.

## Next
Fresh reviewer (REV-FIX-G3-67-SETB): read the diff, run g3-67 a few times at 390 with misses. Then COORD takes it
into the candidate. Not deployed.
