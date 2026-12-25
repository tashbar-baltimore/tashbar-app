# Grade 5-7 ready-lesson slice (COORD, Dec 25 18:32 UTC update; first written 17:23 UTC)
Meir (via Dot, 12:01 ET): "prepare separate grade5-7 ready-lesson release slice with initial/mid/late rung synthetic tests, exact scope/rollback". **Not released. No real student, no deploy: Meir names the exact scope first.**

## Exact scope
- Code: the private candidate `claude/v2-core-candidate` at `4bf441eb4` (run 13 `51844902573`). Reviewed: REV-COORD-RECEIPT and REV-SLICE-57 PASSED on `8fd4c389f`; since then the times route (REV-FIX-TIMES-ROUTE PASSED; restored `5219fab3d` per Meir 4739eaa78, Grade 3, not in this slice), the lesson status re-read from the ledger, and the money switch below.
- Lessons: the candidate's ready lessons (`V2_CANDIDATE`, ledger DONE) on Grade 5, 6 and 7 rungs: **237 lessons** (Math, Word study, Grammar G5/G6, Reading). **There is no Grade 7 Grammar ladder** (REV-SLICE-57 SHOULD-1): a Grade 7 test boy gets Math, Word study and Reading only.
- Who: only the made-up test boys named in the server setting `V2B_TEST_BOYS`, on the three test Chromebooks. Every other boy keeps the 51 approved lessons, unchanged.
- Switch: server setting `V2B_TEST_GRADES=5,6,7`. The test boys then get only the slice; empty = every candidate lesson.
- Signed in: the server opens his sitting, takes his answers and passes (`v2LessonStart`/`v2LessonSave`, also for a test boy's candidate lessons), and a finished lesson moves him up his ladder (saved; a new sign-in sees the next lesson).
- Money (Meir 12-25: "use both no-money and test-only money configurations, default no-money remains live"): server setting `V2B_TEST_MONEY`. **Default (unset): no money**: his sitting, answers, pass and ladder move are received and saved, nothing is paid, the page shows no jar. `on`: test-only money (board pay table unchanged). Live 2.0 stays no money.

## Test (tests/lib/v2slice57.js, in the candidate kit, run with money off and on)
For every ladder and grade 5-7, a made-up boy at the first, middle and last rung. He signs in, his day gives a lesson at or after his rung in his own grade, its page and game exist, the server receives an answer, finishing moves him up, and a fresh sign-in sees the next lesson. A Grade 4 test boy gets nothing (the switch cuts).
Local at `84070ca51`: **money off 0 FAIL, money on 0 FAIL**: 33 boys each, 33 receipts, 33 moved up, 33 saw the next lesson after a new sign-in; the Grade 4 control gets nothing. Money off pays $0 and the start says nopay; money on pays. Browser (play-k1, K and G1 at 1366 and 390): money on 32 ok / 0 fail; `PK1MONEY=off` 0 fail (lesson and game round received, nothing paid, no jar). t0047 is now ready (DONE on the board on the same files).

## Rungs with no ready lesson (a boy placed there is moved on to the next ready rung, a silent skip: the teacher must know)
Re-read from the board ledger: `d7d45dfc1` (`c893c2021`), then after LOOK-SLICE57 (`7f1640d65`: r5-1, t0033, t0040, t0041, r7-2, t0005, t0014, t0021, g4-math/add5 opened) and after LOOK-STALE-14 (`4bf441eb4`, ledger `10c128cb5`: g5-words/ws4, g6-words/ws9, g6-words/ws15 opened, all fresh looks on the candidate's exact files). Now:
- **Every slice lesson with a person look is open.** Outside the slice still gated: `g3-math/frac3e` (board file differs from the looked candidate version; FIX-FRAC3E-LOOK owner), `g8-math/sys9`, `g8-math/est9` (VERIFY look).
- Math G5 `/g5-math/div6b.html#2`: the page is DONE, but this second rung on the same page has no candidate row. **FIX-SLICE-GAPS** (ladder data).
Until they are ready, a test boy is not placed on them.

## Rollback
- At once: empty `V2B_TEST_BOYS`. No boy gets any candidate lesson, and the 51 approved stay as they are.
- Code: site back to `ad0d95ee6`, server: revert `af15fc1ec` (the live reference, unchanged).

## Before it can be asked for
The full candidate run green (kits and 24 shards); a fresh reviewer plays one lesson per ladder and grade cold (both sizes); the gaps above ready or kept off; Meir names the exact scope (and whether the test uses no money or test money).
