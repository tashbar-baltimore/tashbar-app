# DIAG-RUN13-DESK (Enterprise, session_01JPKZXDSYPw7HZBdZUg2t7c)

Candidate `4bf441eb4`. Run 13 (51844902573) shard 19: attempt 1 job 160284184761 `G1 1366: Start did not open his desk`; attempt 2 job 160337187406 `K 1366` and `G1 1366` the same. 390 passes in both.

## What happens (not a Start failure: navigation timing on a slow machine)
- The CI screenshots `v2-k1-*-1366-stuck-start.png` (artifacts 17878390028, 17881304310) show him AT the doors with the gold Start showing. A tap at that point works (hit test lands on the button, `body.haswork atdoors`, no page open, no flash).
- `royal/road.js` line 78: each frame moves the walk by at most 0.12 s. The walk to the doors is about 10 s of walk; `#mstep` (the gold Start) is `visibility:hidden` until `body.atdoors` (index.html line 114), then its position keeps easing for a few seconds.
- `play-k1.js` waits 2.5 s after sign-in, then 3 tries of click (10 s) + desk wait (10 s). While Start is hidden or still moving, Playwright's click waits ("element is not stable") and times out. Locally at full speed, try 1 always times out and try 2 works (desk at ~22 s).
- 1366 has about 3 times the pixels of 390, so SwiftShader on a busy CI runner draws about 2 frames a second there: the walk becomes about 60 s of wall time and all 3 tries are used up before he stands at the doors. 390 draws faster and passes.

## Reproduced
Same test on the candidate, frames held to N per second (an init script that delays requestAnimationFrame), 1366, K boy:
- normal speed: pass (desk on try 2). 3 fps: pass, desk at 43 s on try 3. **2 fps: `FAIL K 1366: Start did not open his desk`**, the CI line; the end state is the CI screenshot (atdoors, Start shown and hit-testable).

## Patch for COORD (test only, `PLAY-K1-WALK.patch`, +6 lines, applies to `4bf441eb4`)
Before the 3 tries, wait up to 2 minutes for the gold Start to show (a fail of its own if it never does), and add a NOTE line when the walk took over 30 s. The 3 tries and `Start did not open his desk` are unchanged: nothing is weakened.
- patched, 2 fps: pass (NOTE: the walk to the doors took 60 s), desk on the first tap, lesson, game, pay and sign-out all ok.
- mutation (go() ignores `@today`): `FAIL K 1366: Start did not open his desk`, so the check still bites.
- patched, full run at normal speed, both widths (castle, K and G1 at 1366 and 390): 32 ok, FAILS 0.

## For the owner of the Royal Gate road (SHOULD, not done here, no shared edit)
On a slow machine a real boy waits as long as the test did: the walk is frame-capped, and Start stays hidden until he arrives (60 s at 2 fps). A walk timed by the clock (or Start shown once the walk passes a time limit) would fix it for him. This is for COORD to route.
