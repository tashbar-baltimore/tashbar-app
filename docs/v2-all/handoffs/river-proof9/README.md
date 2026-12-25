# River proof 9: exact `86cacd51a` on `claude/festive-wright-71rmhk-river10`

Answers REV-RIVER-FLAG-8 (NOT PASSED on `8dc48fd68`: 1 MUST, 2 SHOULD). Built on proof 8 `8dc48fd68`, which stays frozen. Three files: `v2/app/games/river/game.js`, `bank.js`, `world.js` (`8dc48fd68..86cacd51a`: +26 -18). No art, sound or money change.

**MUST-1, the lock never came for a boy who missed (game.js `next()`):** the lock waited for a stage-2 rope while `R.again` was empty. After any miss, `R.again` always holds the miss coming back or a cargo check, so the lock never came. Now the lock is a planned slot, once a run:
- It takes a new rope from the run's own list (never a rope coming back, a cargo check, a Watch me or a Together).
- It comes on stage 2's second rope or later, so the stage's own line is said first.
- If none came by then, it takes the last new rope before the gorge, in stage 1 or 2. That rope always comes from the list, because stage 3 starts only after it.
- What waits in `R.again` no longer holds it back.
- It never repeats a question still waiting to come back (a "Find the place" swap can pick one).
- Its spoken line waits for quiet (min 0.9 s), so a twin or stage line is never cut.

**SHOULD-1, fraction × whole (bank.js W6 (c)):** the right line and all three miss lines now name the step, e.g. "Multiply the top by 2: 3 × 2 = 6. The bottom stays 4. So 6/4 = 1 2/4." Before: "2 is 2/1. The bottom times 1 stays 6."

**SHOULD-2, the harbour tip:** the tip now sits on the card. The old hint line did not show at the wall. Touch: "Tap its place on the wall. Or use ◀ ▶." Keys: "Tap its place on the wall. Or use ← →. ↑ ↓ jump 1 whole." ↑ ↓ and numpad 8/2 move one whole (L marks), so 1 11/12 is ↑ then 11 → (or one tap), not 23 presses.

**Also:**
- The lock's question is plain: "Fill the lock to 2/3." (was "to the one equal to 2/3"); "Fill the lock to 2 tenths." (was "2 tenths as a decimal").
- No lock on "biggest / greatest / percent" ropes.
- The map clears any lock or wall (defensive: there is no way to the map mid-lock today).

## Evidence
Harness as in proof 8, plus:
- `MISSN=2,3,…`: miss the ropes at those harness counts. Counts step by 2 around cargo waves, so give a range.
- `STEPS` / `WALL`: longer runs for struggling play.
- `LOCK SEEN n ok | FAIL: no lock this run`: printed at the end of every run.

Run 1 is the new test the review asked for: a whole run with a stage-1 miss that must reach the lock.

| Run (build) | Misses | Lock | End |
|---|---|---|---|
| 1. W6 1366 keys, default (rope 3 missed), PRELOCK (wip build, then final tree code path unchanged) | stage-1 miss (miss box "Multiply the top by 3: 2 × 3 = 6. The bottom stays 5. So 6/5 = 1 1/5.") | THE LOCK counted, asked 6 right 5 | harbour 3/3; payoff "11 of 12 first try"; `LOCK SEEN 1 ok`, errs [] |
| 2. same again (later wip) | 2 | counted, asked 7 right 6 | harbour 3/3, errs [] |
| 3. W5 390 touch MISSN 1,3,5 (no PRELOCK) | Together miss | Together lock | harbour by wall taps (15→15, 4→4) |
| 4. W9 911x512 numpad PRELOCK MISSN 2,4,6 | 2 | counted, asked 7 right 6 | harbour 3/3 |
| 5. W7 boss 1366 (gorge 6, stage 2 short), MISSN 2 | 0 counted | Together lock at asked 4 (the fallback slot) | harbour 3/3 |
| 6. W5 1366 PRELOCK MISSN 2-8 / 7. W6 390 same | 4 misses in a row each | counted, asked 6 right 2 (both) | the 40-rope harness limit ended them in stage 3 |
| 8. W6 390 touch PRELOCK MISSN 2-8 HBMISS STEPS 80 | 4 in a row + harbour miss | counted, asked 6 right 2 | harbour 2/3; payoff "8 of 12 … Get 10 of 12 right to pass" (no false pass) |
| 9. Final tree: W5 911 numpad IDLEP MISSN 3 | 1 | after the miss: idle 30 s = no change (asked 5 right 4, n 0, no credit); paused, numpad 8 does nothing; then right, counted | wall idle 30 s and pause: nothing put, no credit; harbour 3/3 by numpad (↑ jumps); "11 of 12"; `LOCK SEEN 1 ok`, errs [] |
| 10. Final tree: W2 1366 / W0 390 LOCKONLY | 0 | "Fill the lock to 2 tenths." / "8 tenths." | |
| 11. Final tree: W6 390 touch MISSN 2-6 HBMISS | 4 in a row + harbour miss | Together lock after the misses (asked 5 right 1) | harbour 1 of 2 first try; payoff "8 of 12 … Get 10 of 12 right to pass"; `LOCK SEEN 1 ok`, errs [] |

Pace to the dock, fluent:

| Build | 1366 W5 | 390 W6 |
|---|---|---|
| proof 7 | 12.16 | 11.05 |
| proof 8 | 11.37 / 11.14 | 10.55 / 11.13 |
| proof 9 | 11.87 | 11.23 |

Struggling runs are 9.9–10.7 a minute.

Bank checks:
- `hball.js`: 0 bad harbour plans at 1366 and 390.
- `lfall.js`: lock ropes per level as in proof 8. W13-W16 have none and play as before.
- W6 (c) lines checked for every item: each says the step and the mixed number.

## Open
- An actual Chromebook: pending.
- Sound off and calm mode: not run.
- The miss box button still says "Next rope" after a lock miss.
- Runs 1-8 used the wip builds `11557d520` / `2c4972df0`. The final commit changed only the lock's wording and the pick that avoids a waiting rope; runs 9-11 are on the final tree.
