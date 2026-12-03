ROW: G-KIT · WORK BRANCH: claude/work-game-G-KIT-2 (taken over 2026-12-03 07:21 UTC by https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm from claude/work-game-G-KIT-1, quiet since 05:20) · GATE REACHED: 0 (in progress: look picked; game checks server half done; browser half, world, voice, director not built yet)

DONE
- The look is chosen by the HoS from two 30-second samples of the same scene: **Look A, a real 3D world with painted surfaces** ("Yeah, definitely A.", 2026-12-03, in session https://claude.ai/code/session_01DTZeS7e71Nio4udSRQpGSU). Rules: docs/games/ART-BIBLE.md.
- Sample source: tools/game-kit/sample/ (sample.js: painted tiling textures, dunes, stone walls with towers, doors that open, palms with real shadows, camera lean-in so the answer is >= 60 px for 2.5 s, light burst through the door). Passes reading (2.6 s), no plain shapes, 180 draw calls.
- Look checks prototype: tools/game-check/check.js (plays a game as a boy: voice lead, two voices at once, answer size and clearness, plain shapes, variety, budget). Baseline on the old Midbar Dash 3D demo: docs/games/look-checks/midbar3d-baseline.md.
- Plan and rules: docs/games/GAME-KIT-PLAN.md, docs/games/GAME-KIT-PHASE2.md (2.0 wins over it), TASTE.md rows 20-24 (renumbered after main's row 19).
- Earlier work (Midbar Dash 3D demo, the game side of the checks tools/midbar-3d/src/check.js) is on claude/keen-turing-0sqg1p (last commit 29a4ea6a). It is a demo, never live.
- Game checks, server half: tests/lib/gamecheck.js server() (registered in tests/run.js) runs on EVERY game in GC_GAMES with no game named: B11 (every level a real rung of its ladder: Placement.js K-8 lists, or plIdxList_ from the curriculum index for subjects with no list, e.g. LK; levels in ladder order), answer key (items, none twice, one right answer each), masters real, target speed. Live breaks held in tests/gamecheck-baseline.json (only shrinks): The Word Tower has 7 levels out of ladder order. Checked also on The Star Chart (G-K2 branch): passes.
- Game checks, browser half: tests/lib/gamecheck.js page(pg) (registered in tests/run.js after the word tower page check): a simulated boy plays 3 levels of every game on the page in staff preview at 1366 and 390 px and measures B1 (dead time after an answer, answers a minute at 1.5 s thinking; a game may set window.__TLGAME_PACE[id]=4 for build games), B3 (screen reacts within 100 ms; a miss holds its why 1.8 s+), B4 (question text, or the key tiles in a choices game, >= 48 / 40 px), B5 (read-aloud line for every item), B6 (no page error, no TODO/undefined/NaN/null text, a canvas), B7 frames a second with the CPU slowed 4x (reported only, CI has no GPU). Takes about 70 s for two games. Sky Bridges passes all; The Word Tower's key tiles are 25-27 px (baseline, page).

NEXT
1. DONE except: B7 as a gate (needs the stage's own frame counter and flat fallback), and the voice-lead measure (B5's 3 s before the doors) for moving games through window.GAMECHECK once the kit's voice.js exists. Old text: each game exposes window.GAMECHECK = { start(level), log() } returning the same log shape as tools/midbar-3d/src/check.js ckReport(); measure B1, B3, B4, B5, B6, B7 (B11 and the answer key are done in server()). Without GAMECHECK, drive the core itself (TLGAME.open with a stubbed google.script.run as tests/lib/games.js page() does) and measure what the core shows: answers a minute, feedback time (wrap world.answer), the question card's font size (48 px / 40 px phone), a spoken line per item, no page errors or TODO text. First run it on the live Sky Bridges (G-CORE) game.
2. The world: tools/game-kit/src/stage.js from sample.js (textures, ground, sky arcs, sun and shadows, facing cut-outs, one-draw batches, flat version and reduce motion); three.js served from web/vendor/ (copy three.module.min.js 0.160.0 with its licence).
3. The voice (timed from distance and speed, one queue) and the director (6-8 scenes of ~30 s, never the same order).
4. First kit pull request "Games G-KIT: ...", label hold.

DECIDED
- Look A (HoS). Painted textures are made from the school's own pictures plus code; models in code are textured, never plain.
- Reading: answer >= 60 px and clear for 2.5 s before he must choose (stricter than B4's 48 px); done with bigger answer targets and a short camera lean-in.
- Passing a gate/door: a short warm light burst while the camera passes, so it never clips through a wall.
- The kit is game-neutral. Alef-beis is kriyah (HoS's lane, G-K3): the desert/letters scene is only the kit's test scene.

OPEN
- The Word Tower (G-E1W, live) levels out of ladder order (tests/gamecheck-baseline.json): its owner reorders or splits them, then removes the lines.
- The sample's pictures (dash-* in art/) and the Hebrew font are on the Midbar Dash pull requests (#925, #958, both on hold), not on main. Until one goes in, build the sample from claude/keen-turing-0sqg1p, or the kit's own test scene must use art that is on main (docs/games/ART-KIT.md).
- tools/game-check/check.js plays the Midbar Dash 3D demo (that branch); it must become game-neutral (NEXT 1).

RUN
- cd tools/game-kit && npm install   (once)
- node tools/game-kit/sample/build.js <dir>   then open <dir>/index.html?look=A   (needs the dash-* pictures: see OPEN)
- node tools/game-check/check.js <game preview dir> <out dir> 1,3 8   (today: the Midbar Dash 3D preview from claude/keen-turing-0sqg1p, node tools/midbar-3d/build.js --preview <dir>)
