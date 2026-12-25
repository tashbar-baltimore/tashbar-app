# G-FLIGHT: natural movement and sound timing (Meir 885d17ab), on top of DEPTH-1

Branch `claude/gifted-franklin-3i71t7`, on top of DEPTH-1 (`fa495d16c`). Patch: `FLIGHT-CLOCK.patch`. Not for the release candidate (R4b stays frozen); its own review item. No new asset.

## 1. Natural movement (fixed, `world.js`)
- The world clock was clamped at 0.05 s a frame. On a slow Chromebook (swiftshader 1366: 3.5–9 frames a second) every scripted move ran in slow motion.
- Measured at real game speed, same machine and load (in-page timing of W.* promises):

| move | was | now | meant |
|---|---|---|---|
| boat route (W.sail) | 14.6–21.5 s | 4.5–6.2 s | 0.45 s a jump |
| crate drop (W.drop) | 5.2 s | 1.4–1.5 s | |
| rope (W.rope) | 6.1–6.2 s | 1.7–1.8 s | |
| gate (W.through) | 0.5–0.7 s | 0.5–0.7 s | (already short) |

- Change: the clamp is now 0.25 (real time down to 4 frames a second; 0.25 still stops a jump after a tab switch). What he steers and dodges (the plane in pilot mode, the pilot birds) keeps the 0.05 step (`dtP`): with real time, one slow frame carried the plane half a crossing, and the pilot drop check failed (first run of this change, now fixed).

## 2. Sound timing (found, for the shared game kit owner: not changed here)
- `GKIT.sound` (v2/app/stage/game-kit.js:40) plays each sound as a fresh `cloneNode()` of an `Audio` element.
- On an idle page a clone starts in 2–3 ms. In play at 1366 (busy page, swiftshader) the `playing` event comes 0.7–1.1 s after the call (26 sounds, every one), while a zero-delay timer set at the same moment runs after 150–190 ms. So the clone pipeline itself is the delay, not only the busy page.
- Effect: the right-answer sound (glide) and the landing sound come about a second after the moment they belong to, on a slow machine.
- Suggestion for the kit owner (route via COORD): decode each named sound once into Web Audio and start a buffer source (K ABC's kit already does this for its effects, kit3d.js:485–491); keep the mute, the volumes and the gesture rule. Applies to every game on GKIT, so it is not changed in this lane.
- Headless audio is not a Chromebook: confirm on a real Chromebook before and after.

## Proof
- Full `v2/tests/flight.js` on this branch: FAILS 0, OK 15 (local, swiftshader). The first run with the plane on real time too failed the pilot drop check; that is why the pilot keeps the 0.05 step.
