# FIX-SNOWLINE-R7 (run 7 shard 23, job 159922993162)

Fail: `Snowline 1366x768: holding the arrows never brought his line onto gate 1` (candidate ab90c26ec, which already has 54bc2d520).

## Cause (the game, not the test)
- Held steering moves his line (st.tx) 7.5 m/s, but only inside frames, and each frame counts at most 0.05 s (world.js frame: `dt = min(..., 0.05)`): at most 0.375 m a frame.
- On letting go (FIX-SNOWLINE-STEER, 54bc2d520) his line is put back inside the board of the nearest gate, at most 1.45 m from its middle.
- To reach the next gate one tap must carry the line from that edge past the half-way point: 0.6 m with 3 gates (gates at -4.1, 0, 4.1), 1.15 m with 2 gates (±2.6).
- On a slow screen a 140 ms tap gets 0-2 frames, so the line goes less than that, and letting go puts it back on the same edge: every tap is undone, forever. A boy who taps on a slow Chromebook cannot steer; holding long still works.

## Repro (synthetic, no child data)
`snow-slow.js`: builds nothing; serve a v2 build (DIST=<dir>), slow every frame with a busy loop (CPU throttling does not slow the software renderer here), then tap like the test (140 ms down, 120 ms up, 40 taps).
- ab90c26ec, 60 ms a frame (about 8 fps): 2 of 2 moves never arrive in 40 taps; 150 ms: 1 of 1 arrives. Overall 3 of 4 needed moves fail. Normal speed: all arrive (3-6 taps).

## Proof fix: c339a9798 (branch claude/festive-wright-71rmhk-snowr7, on ab90c26ec; only snowline/world.js, 5 lines)
`this_lineLane(dir)`: once he has steered past the edge of a board toward the next gate, the next gate is his. It grows, and when he lets go he settles on it. So a tap is never undone. Cedar Peak uses the same world (free steering) and gets the same fix.
- Repro: 60, 150, 250 ms a frame: 7 of 7 moves arrive (1-11 taps).
- snowline.js: 40 ok, 0 FAIL (arrow steering ok at 1366 and 390). cedar-peak.js: 12 ok, 0 FAIL.
- Not checked: a real slow Chromebook; touch held sides on a slow screen (same code path as keys).
