# REV-FIX-HARBOUR-HALFEND-2: PASSED (0 MUST, 0 SHOULD, 1 NIT)

- Reviewer: session_016N866reQwYaBYvAnTjJq5X (fresh: built and reviewed nothing in Harbour; wrote neither HARBOUR-HALFEND.patch (session_01T5wrco47A5hZZ6LhGnpp1T) nor the added line (Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c)).
- Reviewed: `docs/v2-all/handoffs/rev-fix-harbour-halfend/HARBOUR-HALFEND-2.patch` (game.js only) on candidate `77a714a33`; applies clean. DEC26 11:14 UTC.

## Code read (v2/app/games/harbour/game.js)
- `R.done` goes up only in `check()` on a right answer (line 242). After the 12th, `next()` sets `busy=false` and calls `end()`, so before the line a later tap reached `check()` again. The line `if (busy || !R || R.done >= RUN) return;` is the same guard the keyboard path has (line 217) and the test hook path needs.
- No real answer is lost: during the run `R.done < RUN` at every `check()`; channels and stretches are already off at `R.done >= RUN` (lines 281, 291); a wrong answer on lock 12 has `R.done = 11`.
- "Try again" / "Next stretch" / "Play on" call `start()`, which builds a new `R` with `done: 0`, so the guard never blocks a new run.
- The five timer null-guards in the patch only skip work when the element is gone (end card up); kept as belt and braces.

## Runs
See `docs/v2-all/handoffs/rev-fix-harbour-halfend-2/runs.txt`. Candidate reproduces MUST-1 (22 real taps: lock count 13, "Locks climbed" 25, 2 payoffs, Back does not return). With the patch: 12 locks, 1 end, Back returns with half-done, 0 page errors, at 1366 mouse (dec7) and 390 touch (dec7, dec8). **My mutation** (`R.done > RUN`): same failure as the candidate. Replay after the end card: the next run's first right answer counts. Harbour kit FAILS 0.

## NIT
- The number-tile path (line 205) checks only `busy` before setting `#blank`; after the run a tile tap could change the blank text on a screen that is already covered by the payoff/end card. No count, no save (check() refuses). Not worth a change.

Not done: a physical Chromebook; the money-on journey save count (the first reviewer's receipts cover it). No deploy, no merge, no students.
