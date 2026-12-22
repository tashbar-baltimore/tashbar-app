# Game Kit, Phase 2: the brief

> **Master prompt 2.0 (HoS 2026-12-03) wins over this page.** This work is now board row **G-KIT** (gate 0: director, world, voice, checks `tests/lib/gamecheck.js`). Start from `HANDOFF.md` on the G-KIT work branch. The kit is an engine for every game, not Midbar Dash: the alef-beis is kriyah (the HoS's own lane, row G-K3), so the World 1 scenes below are only the kit's test scene, never a new letters game.

**Decided by the HoS, 2026-12-03:** Look A, a real 3D world with painted surfaces ("Yeah, definitely A."). Plan: `GAME-KIT-PLAN.md`. Look rules: `ART-BIBLE.md` section 1 and 2. The approved sample to match or beat: `tools/game-kit/sample/` (`node tools/game-kit/sample/build.js <dir>`, open `index.html?look=A`). Baseline of what is wrong today: `look-checks/midbar3d-baseline.md`.

**Goal:** the kit (director, stage, voice, look checks) and World 1 complete: 8 set pieces and the palace, every check passing, then a fresh reviewer, then one page for the HoS. Midbar Dash 3D stays a demo; nothing goes live and no pull request until the HoS approves World 1.

## Build order (each step ends with the look checks passing on what exists)
1. **Stage** (`tools/game-kit/src/stage.js`) from the sample: painted tiling textures (sand, sandstone blocks from the school's wall picture, wood, rock), ground with dunes, sky and horizon arcs, one sun with shadows, cut-outs that face the camera with real shadows, see-through rims bled, one-draw batches for small things. Budget 250 draws.
2. **Voice** (`voice.js`): one queue, never two voices; the rebbe's sound starts at least 3 s before the doors at every speed (start it from the distance and the speed, not from a timer); English lines wait or are dropped, never overlap.
3. **Director** (`director.js`): a run is 6 to 8 set pieces of about 30 s; something new at least every 15 s; never the same set piece twice in a row; calm after hard; the story moves each run.
4. **Learning**: keep `web/games/midbar-dash/learn.js` and `data.js` exactly as they are.
5. **World 1 set pieces**, one at a time, each with its picture checked by eye at 1366x768 and phone size: fortress gates (from the sample: doors open, warm light burst as he passes through), stepping stones over the oasis pool, tent market with hanging signs, camel ride with letter flags on dune tops, cave with a lantern, storm chase, gorge bridge of planks, the palace (order 9 pictures).
6. **Reading rule in every set piece**: the answer at least 60 px and clear for 2.5 s before he chooses (the sample does it with taller doors, bigger letters and a gentle camera lean-in).
7. **Look checks** (`tools/game-check/check.js`) run on the kit game at Slow, Medium and Fast; all lines PASS; then a fresh reviewer scores 4 or 5 on every point; then the HoS page (a 60 s video, a picture of each set piece, the scores, the play link).

## Working within the weekly limit (HoS 2026-12-03)
Work in small, finished steps; commit and push after each one so a new session can pick up from this file. Record videos and run the full checks only at the end of a step, not after every change (frame shots of a few moments are enough while building).
