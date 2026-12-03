ROW: G-KIT · WORK BRANCH: claude/work-game-G-KIT-1 · GATE REACHED: 0 (in progress: the look is picked; director, world, voice and tests/lib/gamecheck.js not built yet)

DONE
- The look is chosen by the HoS from two 30-second samples of the same scene: **Look A, a real 3D world with painted surfaces** ("Yeah, definitely A.", 2026-12-03, in session https://claude.ai/code/session_01DTZeS7e71Nio4udSRQpGSU). Rules: docs/games/ART-BIBLE.md.
- Sample source: tools/game-kit/sample/ (sample.js: painted tiling textures, dunes, stone walls with towers, doors that open, palms with real shadows, camera lean-in so the answer is >= 60 px for 2.5 s, light burst through the door). Passes reading (2.6 s), no plain shapes, 180 draw calls.
- Look checks prototype: tools/game-check/check.js (plays a game as a boy: voice lead, two voices at once, answer size and clearness, plain shapes, variety, budget). Baseline on the old Midbar Dash 3D demo: docs/games/look-checks/midbar3d-baseline.md.
- Plan and rules: docs/games/GAME-KIT-PLAN.md, docs/games/GAME-KIT-PHASE2.md (2.0 wins over it), TASTE.md lines 19-23.
- Earlier work (Midbar Dash 3D demo, the game side of the checks tools/midbar-3d/src/check.js) is on claude/keen-turing-0sqg1p (last commit 29a4ea6a). It is a demo, never live.

NEXT
1. Make tests/lib/gamecheck.js (registered in tests/run.js) from tools/game-check/check.js, game-neutral: each game exposes window.GAMECHECK = { start(level), log() } returning the same log shape as tools/midbar-3d/src/check.js ckReport(); measure B1, B3, B4, B5, B6, B7, B11 (ladder order from src/Placement.js against GC_GAMES levels). First run it on the live Sky Bridges (G-CORE) game.
2. The world: tools/game-kit/src/stage.js from sample.js (textures, ground, sky arcs, sun and shadows, facing cut-outs, one-draw batches, flat version and reduce motion); three.js served from web/vendor/ (copy three.module.min.js 0.160.0 with its licence).
3. The voice (timed from distance and speed, one queue) and the director (6-8 scenes of ~30 s, never the same order).
4. First kit pull request "Games G-KIT: ...", label hold.

DECIDED
- Look A (HoS). Painted textures are made from the school's own pictures plus code; models in code are textured, never plain.
- Reading: answer >= 60 px and clear for 2.5 s before he must choose (stricter than B4's 48 px); done with bigger answer targets and a short camera lean-in.
- Passing a gate/door: a short warm light burst while the camera passes, so it never clips through a wall.
- The kit is game-neutral. Alef-beis is kriyah (HoS's lane, G-K3): the desert/letters scene is only the kit's test scene.

OPEN
- The sample's pictures (dash-* in art/) and the Hebrew font are on the Midbar Dash pull requests (#925, #958, both on hold), not on main. Until one goes in, build the sample from claude/keen-turing-0sqg1p, or the kit's own test scene must use art that is on main (docs/games/ART-KIT.md).
- tools/game-check/check.js plays the Midbar Dash 3D demo (that branch); it must become game-neutral (NEXT 1).

RUN
- cd tools/game-kit && npm install   (once)
- node tools/game-kit/sample/build.js <dir>   then open <dir>/index.html?look=A   (needs the dash-* pictures: see OPEN)
- node tools/game-check/check.js <game preview dir> <out dir> 1,3 8   (today: the Midbar Dash 3D preview from claude/keen-turing-0sqg1p, node tools/midbar-3d/build.js --preview <dir>)
