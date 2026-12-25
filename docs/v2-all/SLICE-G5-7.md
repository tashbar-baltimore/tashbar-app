# Grade 5-7 ready-lesson slice (COORD, Dec 25 17:23 UTC)
Meir (via Dot, 12:01 ET): "prepare separate grade5-7 ready-lesson release slice with initial/mid/late rung synthetic tests, exact scope/rollback". **Not released. No real student, no deploy: Meir names the exact scope first.**

## Exact scope
- Code: the private candidate `claude/v2-core-candidate` at `8fd4c389f` (run 11 `51821331426`).
- Lessons: the candidate's ready lessons (`V2_CANDIDATE`, ledger DONE) on Grade 5, 6 and 7 rungs: **238 lessons** (Math, Word study, Grammar G5/G6, Reading). There is no Grade 7 Grammar ladder.
- Who: only the made-up test boys named in the server setting `V2B_TEST_BOYS`, on the three test Chromebooks. Every other boy keeps the 51 approved lessons, unchanged.
- Switch: server setting `V2B_TEST_GRADES=5,6,7`. The test boys then get only the slice; empty = every candidate lesson.
- Signed in: the server opens his sitting, takes his answers and passes (`v2LessonStart`/`v2LessonSave`, also for a test boy's candidate lessons), and a finished lesson moves him up his ladder (saved; a new sign-in sees the next lesson).
- Money: the candidate pays 2.0 test boys (board V2Money, its pay table unchanged). Live 2.0 does not (`nomoney=1`). **HOS QUESTION: may a controlled test of the slice show the money jar, or should it run with no money as live does?**

## Test (tests/lib/v2slice57.js, in the candidate kit)
For every ladder and grade 5-7, a made-up boy at the first, middle and last rung. He signs in, his day gives a lesson at or after his rung in his own grade, its page and game exist, the server receives an answer, finishing moves him up, and a fresh sign-in sees the next lesson. A Grade 4 test boy gets nothing (the switch cuts).
Local result at 8fd4c389f: 33 boys: 32 receipts, 32 moved up, 32 saw the next lesson; **1 FAIL: Reading G5 last rung `/reading/t0047.html` gives no lesson** (no ready lesson there).

## Rungs with no ready lesson (a boy placed there is moved on to the next ready rung, a silent skip: the teacher must know)
- Math G5: `/g5-math/div6b.html#2`
- Word study G5: `ws4`; G6: `ws9`, `ws15`
- Reading G5: `r5-1`, `t0026`, `t0047` (the last rung: nothing after it); G6: `t0027`, `t0034`; G7: `r7-2`, `r7-3`
Until these are ready, a test boy is not placed on them.

## Rollback
- At once: empty `V2B_TEST_BOYS`. No boy gets any candidate lesson, and the 51 approved stay as they are.
- Code: site back to `ad0d95ee6`, server: revert `af15fc1ec` (the live reference, unchanged).

## Before it can be asked for
The full candidate run green (kits and 24 shards); a fresh reviewer plays one lesson per ladder and grade cold (both sizes); the gaps above ready or kept off; Meir names the exact scope and the money answer.
