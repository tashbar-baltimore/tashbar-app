# FIX-KIT-FLAKES-2 — HANDOFF (session_01T5wrco47A5hZZ6LhGnpp1T)

Seat: two kit lines that failed once and passed on a rerun. Candidate base `61fc5dd38`; branch `claude/fix-kit-flakes-2`.

## 1. sky-bridges.js 'Sky 1366x768 A2: TimeoutError: page.waitForFunction 60000' — CAUSE FOUND (test), FIXED
- Reproduced under load (3 CPU burners, 2 runs side by side): 2 of 8 runs hung, then 1 of 6 again with a probe.
- At the hang: the road's 2nd deliberate miss was on a **pick** move. The test's miss value (right + 3) is not on the beams, so it taps
  any wrong beam; sometimes that is the **same "short" mistake as the first miss**. Opened on its own (not from a lesson), the same
  mistake twice calls `GKIT.sendBack` -> `alone()`, which opens the lesson's own teaching over the game ("Learn it again",
  `/g1-math/dbl.html?sendback=short2&sbskill=MATH.OPS.L02.04`, loaded, PV up). Nothing in the test closed it, so the wait at line 113 hung.
  The game is right (F-LOOP); the test predates the "Learn it again" path. Not load at all: a random wrong pick (load only changes the deal).
- Fix (test only): `teachUp` also sees `.gk-sendback`; when it is open the kit checks it is a real lesson page for this mistake
  (`/<dir>/<page>.html?sendback=<how>&sbskill=MATH.*`), that the lesson loads (PV), taps its back button (a boy who leaves early), and
  then the game's own steps come up as before (#why, Keep building).
## 2. sky-bridges.js A2 'the Sky Dash did not play out ... cleared 0' — CAUSE FOUND (test), FIXED
- 4 of 14 runs under load. The world moves by real time (`raw`, up to 0.25 s a frame); a stone and the boy close at 7-11 units a second.
  The kit's jumper jumped only when a stone was 0.5-1.5 ahead, so at 5-10 frames a second it skipped that window or jumped when the stone
  was nearly under him (still low: a bump). Now it jumps 0.9-3.2 ahead (the stone comes under him 0.1-0.45 s into a 0.75 s jump).
  Unloaded: 12 and 10 stones jumped (was about 1).
- GAME NOTE for the Sky owner (not changed here): the jump and the stone hit are frame-rate dependent. At 4 frames a second he is up for one
  frame only, and a stone can pass through him in one frame (no bump, no clear). A slow Chromebook would see that; a sub-step (or "did the
  stone pass him since the last frame") would fix it.
## 3. word-tower.js R2-5 at 1366 — NOT REPRODUCED
- 0 fails in 7 runs on the candidate (3 under 3 burners, 4 under 4 burners with 2 side by side; home in 62-72 s).
- Coverage note for the Tower owner: the kit picks floors by index (B.levels[8]/[1]/[0]); the bank now starts with R1-* floors, so it plays
  R2-5, R1-2 and R1-1, not the R6-3 two-boat night / R3-2 fog / R3-1 its comments name. Comments are stale; K1-TOWER's checks rely on the indexes.
## Tests run
- Patched sky-bridges.js, whole file: 18 ok / 0 fail. A copy that forces the same mistake twice: 18 ok / 0, MT took the teaching path.
- Under load (3 CPU burners, 3 runs side by side): patched sky-bridges.js 18/0 twice; the forced copy 18/0 and it went through
  "Learn it again" (MT -> /g3-math/times5.html?sendback=short2), back, own steps, Keep building. Before the patch: 6 fails in 14 loaded A2 runs.
## Next step
- COORD: take the sky-bridges.js patch (test only, no game change) into the candidate. Then this seat is done.
