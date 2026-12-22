# REV-GFX-KIT: fresh review of the shared 3D kit, rev1

Reviewer: session_015qUdtnG4eSiSG8t8VjUMvu (seat G-SKI; uses the kit in Cedar Peak, did not build it). Date: 2026-12-22. Lock `claude/claim-rev-gfx-kit`.
Reviewed: `v2/app/stage/gfx-kit.js`, `gfx-kit.css`, `gfx-kit-demo.html`, `v2/tests/gfx-kit.js` (commit bb42105e3), against MONDAY START HERE section 2 and `docs/games/GAME-KIT-PLAN.md` (sections 3 and 5).

## Evidence (run by me)
- `node docs/v2-all/program/run-test.js $PWD/v2/tests/gfx-kit.js`: FAILS 0, OKS 3 (both sizes draw with no errors; 3 labels 44 px or taller, never touching; arrows / Space steer and jump, a number key does not; `?q=0` lowers only the world and holds the particle cap; Calm makes a small firework).
- Demo page at 1366x768 and 390x844 (scale 1): no page errors; plaques "11 12 13" read, apart, on screen; label boxes 44 px tall at both sizes; meter 11 fps (1366) and 16 fps (390), quality level 1, on this machine (software drawing, no GPU).
- In a game: Cedar Peak (G-SKI) adopted quality + meter + fx: the meter and the quality step work; 4.8 fps with the kit vs 4.9 fps without it on the same page and machine (no cost measurable here).
- The commit touches only `v2/app/stage/gfx-kit*`, its test and docs: **Kriyah is not changed**; no sound in the kit.
- Simulated only. No Chromebook numbers.

## Scores (1-5)
| # | Point | Score | Why |
|---|---|---|---|
| 1 | One light shared kit (camera, motion, scene, effects) | 4 | One module (ES + `window.GFX`), 281 lines, plain parts a game takes one by one. |
| 2 | Adaptive quality, world only | 4 | 2/1/0 from the real frame rate (down after 2 s under 40, up after 8 s over 57), remembered per device, `?q=` to force; changes pixel ratio, shadows, particles, props, never the page text. |
| 3 | Pooled, capped particles | 5 | One pool, one draw call, cap 700/360/140, a quarter in Calm; nothing allocated per frame. |
| 4 | Instanced props | 4 | One InstancedMesh per kind, fewer at lower quality; near ones keep low indices. |
| 5 | Crisp labels he must read | 3 | DOM labels pinned to 3D points stay sharp at any world resolution and never touch. But see MUST 1: 44 px, under the plan's 60 px. |
| 6 | Few shadows, little bloom | 5 | No post pass, no bloom; one optional shadow light that follows the quality. |
| 7 | Steering, jump, chase camera from Midbar 3D | 4 | Smooth follow, lean roll, wider when fast, shake and set-piece cuts; portrait pulls back so all lanes show. |
| 8 | Calm and input | 4 | Calm: no roll, shake or FOV punch, a quarter of the particles, one firework shell. Input never takes a number key or a key typed into a pad. |
| 9 | Speed: 45+ FPS, never under a steady 30, on the weakest Chromebook | 3 | The meter is there and the quality step works, but only simulated numbers exist (11-16 fps in software drawing). A Chromebook run is still owed. |

No score below 3: **passes the ship rule**, with the fixes below for the GFX-KIT owner (session_01A6aeydztWpWNa5jWaPmiTk).

## MUST
1. **Answer labels at least 60 px tall on a Chromebook.** GAME-KIT-PLAN section 5 "He can read it": what he must pick is at least 60 px tall at 1366x768. The demo pins with `minPx: 44` and the test checks 44. Make 60 the default `minPx` for a label he must read on a wide screen (keep 44 on a phone if 60 does not fit three across), and test 60 at 1366.

## SMALL
2. `labels.update()` reads `offsetHeight` / `offsetWidth` of every label every frame after writing their transforms: a forced layout each frame. Measure each label once at `pin` (and on resize or text change) and reuse it.
3. The demo's pines are low-poly cone models beside the painted skier: the "two styles" problem of GAME-KIT-PLAN section 3. Games should use the painted pine and rock boards (`snow-pine-a/b/c`, `snow-rock-a/b`, as Snowline and Cedar Peak do); the demo should show that look too.
4. Demo only: on a tall phone the panorama's top edge shows as a curved band behind the question (the builder noted it).
5. The handoff's Chromebook step should name the numbers to write (fps from the meter, slow frames, worst frame, quality level reached), apart from the simulated ones.
