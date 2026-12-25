# FIX-KABC-R6-CLOCK (Run 10 shard 7 r16, shard 10 r25: round 6, late drag, past 240 s)

Base: candidate `b0c637975`. Patch: `KABC-R6-CLOCK.patch` (2 files, applies to b0c637975 as-is). No timeout change (240 s kept).

## What the trace shows: slow, real play, not a stuck step
- 1366 on swiftshader headless is render-bound: 3.5–4.3 frames a second at the start, about 9 after the game drops to the simpler picture. 390: 15, then 28.
- `kit3d.js` clamped the game clock at `dt = Math.min(0.05, real)`. Every tween is given in ms but runs on that clock, so at 3.5 frames a second every animation runs at 0.18x speed. A slow Chromebook (or GitHub runner) plays in slow motion.
- Round 6 at 1366 (in-page log, fixed clock, normal frame rate): step 12 at 78.0 s; drag down 78.4 → up 79.96 (each of the robot's 5 mouse moves waits for a frame); game moves to step 13 at 81.46 (1.5 s animation); drag 81.8 → 83.4; "You read it!" 85.2–85.7; "Which picture shows this word?" 85.8–86.7; step 14 at 86.8; tap; "Yes! hat!"; end at 88.4. Every step moves on; nothing waits on a lost input.
- The same play with frames capped in the page (old clock → fixed clock, one size, r25 slide):

| frames a second | old clock (0.05) | fixed clock (0.25) |
|---|---|---|
| 3   | 108 s | 60 s |
| 1.5 | 167 s | 74 s |

  At 1.5 frames a second under runner load, the old clock passes 240 s; this is the Run 10 failure at step 12/13 of 14.
- A 4x CPU slowdown (CDP) barely changes it (99.6 s vs 88.7 s): the cost is frames, not script.

## The fix
1. `v2/app/k-abc/kit3d.js:118`: `Math.min(0.05, real)` → `Math.min(0.25, real)`. The game keeps real time down to 4 frames a second; 0.25 still stops a jump after a tab switch. This changes only how fast animations finish on a slow machine; at 20+ frames a second nothing changes.
2. `v2/tests/k-abc-unit1.js` play(): the failure message now says how many steps moved, when the step last changed, `STUCK on this step` (no change for over 20 s) or `still moving, slowly`, and the page's frame rate.

## Proof (local, candidate + patch)
- Door test `KPATHONLY=k-read/r25#1,k-read/r16#3`: FAILS 0 OK 1 (164 s for both doors at both sizes; r25 1366 play 81.8 s, was 88.7).
- Slow case (limit 30 s): "did not reach its end in 33 s (still play, round 3, step 5, next drag; 7 steps, the last change 3 s ago: still moving, slowly; 10 frames a second)".
- Stuck-input mutation (game ignores pointerup): door test fails by name at both sizes, "round 2, step 4, next tap" (241–244 s). With the new message: "… the last change 32 s ago: STUCK on this step; 9 frames a second".
- Mutation removed; the 240 s limit, real completion to `#end.on`, and the regression checks are unchanged.

## For COORD / review
- Seat REV-FIX-KABC-R6-CLOCK is free. Do not self-clear.
- `v2/app/k-abc/world.js` does not have this clamp (checked); only kit3d.js.
- If a later run still fails, the new message says if it was slow (frame rate) or stuck (which step).
