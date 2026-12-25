# FIX-KABC-SLOW (G-KABC owner, session_0185JPkz9NQxTgRGsGV4c2vT), 2026-12-25

**Asked (COORD, run 8 51759794818):** "k-read/r25 at 1366, timed out once in the game player (frame.waitForSelector 30 s) ... consider a longer wait in play() for slow runners."

**What happened (job 160012116155, shard 10):** its share k-read/r5, r11#1, r16#3, r25#1 took 620 s. The r25 game is played to its end. Here it takes about 82 s at 1366. The door test gave play() 240 s; on the slow runner the game was still going at 240 s, the loop stopped, and the 30 s wait for the end screen failed with a message that did not say where the game was.

**Fix (2 test files, no game file, no check weakened):**
- `v2/tests/k-abc-paths.js`: the door test gives play() 480 s (it is a limit, not a wait: a game that ends sooner goes on at once).
- `v2/tests/k-abc-unit1.js` play(): when the loop runs out of time, it fails at once by name: "the game did not reach its end in N s (still play, round r, step s, next drag)". The unit tests and route-u23 use the same play(); a game that ends is unchanged.

**Checks:** `KPATHONLY='k-read/r25#1'` door test: FAILS 0 (both sizes, the whole game, Next back). Mutation: limit 20 s fails both sizes by name ("did not reach its end in 20 s (still play, round 2, step 2, next drag)").

Patch `KABC-SLOW.patch` applies to the board and to candidate f850da76a (both files are the same there). For COORD; review seat REV-FIX-KABC-SLOW free. I do not self-clear.
