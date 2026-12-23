# GFX-KIT: the shared 3D kit (MONDAY START HERE, section 2)

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

Seat GFX-KIT, session_01A6aeydztWpWNa5jWaPmiTk, claimed 2026-12-22 06:01 UTC (lock `claude/claim-gfx-kit`).

## Done
- `v2/app/stage/gfx-kit.js` (ES module, also `window.GFX`): borrowed from Midbar 3D PR925 head 0781be06 (`play.js` steering, jump and chase camera; `scene.js` quality 2/1/0 and pooled particles), kept to `docs/games/GAME-KIT-PLAN.md`.
  - `quality(renderer, {key})`: levels 2/1/0 chosen from the real frame rate (down after 2 s under 40 fps, up after 8 s over 57). Only the **world** changes: pixel ratio 1.5 / 1.0 / 0.7, shadow map 1024 / 512 / off, particle cap 700 / 360 / 140, props 100 / 75 / 50 %. `?q=0|1|2` forces a level. `shadowLight(light)` makes one shadow light follow the quality.
  - `chaseCam(camera)`: smooth follow, lean roll, a wider view when fast or on a streak, `shake(k)`, `shot(pos, look, secs)` for a short set-piece cut; portrait pulls back and widens so all lanes stay on screen.
  - `steer({lanes})`: lane slide with lean, `jump(v)` with gravity and `onLand(fall)`.
  - `input({left,right,jump,el})`: arrows / A D / Space / W and swipe; never takes a number key or a key typed into a pad or field.
  - `fx(scene, camera, Q)`: one pooled, capped particle system, one draw call: `spray`, `splash`, `dust`, `sparks`, `fireworks`. Soft light made in the shader (no picture drawn in code); sparks add light; fireworks are solid colour by day (`F.night = true` makes them add light); everything fades near the camera.
  - `props` / `propsFromModel`: instanced props from library models, fewer at lower quality.
  - `labels(camera, box)`: the answers as crisp DOM labels pinned to 3D points (sharp at any world resolution); `minPx` keeps a label he must read big enough; labels with the same `row` are pushed apart so they never touch and stay on screen.
  - `meter()`: fps, slow frames, worst frame, idle gaps, for the tests and the Chromebook log.
  - Calm (reduced motion / `GKIT.still`): no roll, shake or FOV punch; a quarter of the particles; one firework shell.
- `v2/app/stage/gfx-kit.css`: the plaque look (`.gfx-plaque`, `.gfx-right`), Andika.
- `v2/app/stage/gfx-kit-demo.html`: the model page, library art only (snow texture, day panorama, the painted skier, snow pines and rocks as instanced models); 3 gates with number plaques, sparks on a right gate, fireworks every 3 in a row, a small snow puff on a miss.
- `v2/tests/gfx-kit.js`: no drawing in code, no bloom or post pass, no timer of its own; at 1366x768 and 390x844: no page errors, 3 labels on screen 44 px or taller and never touching, ArrowLeft / Space work and a number key does not, `?q=0` lowers only the world and the particle cap holds under 3000 asked, Calm makes one small firework. Passed on this machine (2026-12-22).

## Looked at (scale 1, my own look)
1366x768 and 390x844 on the model page: plaques readable and apart on the phone; fireworks read in colour on the bright sky; the miss puff no longer covers the skier. The demo page's own sky shows the panorama's top edge on a tall phone (demo only; the games have their own sky domes).

**Speed:** this machine has no graphics card (software drawing, 11-45 fps): those numbers are simulated, not Chromebook results. The 45+ fps target still needs a run on the weakest real test Chromebook (open `/stage/gfx-kit-demo.html`, read the meter bottom right).

## How a game uses it
```js
import GFX from '../../stage/gfx-kit.js';
const Q = GFX.quality(renderer, { key: 'river' }), M = GFX.meter(), cam = GFX.chaseCam(camera), F = GFX.fx(scene, camera, Q), L = GFX.labels(camera, playBox);
// each frame: const dt = M.tick(now); Q.tick(dt); ... cam.update(dt, { x, y, z, lean, speed, streak }); F.viewHeight(canvas.clientHeight); F.tick(dt); L.update(); renderer.render(scene, camera);
```
Add `<link rel="stylesheet" href="../../stage/gfx-kit.css">` for the plaques.

## Next
1. The game seats (G-SKI Cedar Peak, G-WATER River, G-MOTO Trail) adopt the kit: quality + meter first (the cheapest win), then fx for snow spray / splash / dust, then labels for the answers.
2. A real Chromebook run of the model page and each game (write it apart from the simulated numbers).
