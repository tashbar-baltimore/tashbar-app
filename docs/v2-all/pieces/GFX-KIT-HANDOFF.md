# GFX-KIT: the shared 3D kit (MONDAY START HERE, section 2)

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

## THE HOVER RUN (race proofs, COORD session_01JPKZXHCAZ6Jw2Y2MzeX8iG): Meir's playtest 2026-12-22 9:46 PM and art note 9:52 PM ET
Proofs: `v2/app/lab/race4/` (what Meir played), `v2/app/lab/race5/` (priority 1 below). Board look link: https://tashbar-learning-v2--board-att1d7su.web.app/lab/race5/ (not the 2.0 site).
- **Fixed 001b74b98:** on slow software graphics (under 4 frames a second) the race stood still (4th, 0 of 12, no question, keys dead); the race now keeps its own clock. The blue band behind the start is gone.
- **P1 (race5, in progress):** almost no dead flight (the next question opens as he passes a gate); the question stays big until answered and is replaced, never vanishes; spoken once, a speaker button says it again, no overlap; an early right choice gives a 1.6 s turbo (trail, sound, "Turbo!", passing racers, the next question sooner); Up is faster; a wrong ring is a harmless wobble and a lost boost, the right answer and why show, the fact comes back 3 gates later, slower cruise after misses; the rings move at every gate. Proof: cadence, cause and effect, ring places, controls, finish and Race again at both sizes.
- **P2 (after P1):** free flight over forests, ocean cliffs and mountain passes (up/down and side steering), clear answer rings (some fiery), safe near misses, depth, humor, suspense; Dot's art; keep the downhill flight and the math.
- **P3 (after P1, never delaying it):** the Arena: solo and private-room races of 2-4 (later up to 10), one times-table mode first, the same difficulty for all, accuracy gives the boost, no predictable choices, real racers shown, no public matching, no student data shown; on the current sign-in and session; first with made-up players, disconnect tests, 2-4 clients.
- **Later, only with a free owner:** an older-grade helicopter rescue concept (fly a storm over mountains, lower a ladder or hoist to lift stranded people; no combat, no injury), on the flight kit, with an exact order to Dot.
- **Art (Meir 9:52):** the red craft reads as a blob. Wanted: a Jewish boy ace pilot (payos, a black yarmulke under an open aviator helmet with goggles, long sleeves, a confident face) on a real-looking personal racing drone (guarded spinning fans, a sculpted frame, mechanical detail, blue and gold boost, never weapons). One starter craft plus two very different earned craft (e.g. blue and white Falcon, gold and black Skybolt: different wings and ducts, not paint swaps; no text). Dot makes a hero craft test first, in the 600 x 800 transparent sprite size; the full order (poses, rivals, hangar) goes out once that test is accepted. The old pictures stay as fallbacks.
- **Proof 5 done, bc7d1a2de (lab/race5):** the next question shows about 1 s after a gate (2.6 s after a miss); an early right answer gives a turbo at about 38 (cruise 17, a late right answer 25); a wrong ring wobbles and drops to about 6 for a moment, the fact comes back 3 gates later; new ring places every gate; the question spoken once, with a speaker button; the hangar with the Rescue Racer (starter), the Red Racer (kept), the Falcon (earned on all 14 right the first time: unlocked, saved, still there after reopening). Robot rounds at 1366 and 390, every key, no errors. **Not done yet:** a boost look (the code trail read as balls, so it is off; Dot's boost poses replace it); saving in the server profile (needs a server call, with Meir; now on this device); more medals (facts newly mastered, improvement, streaks); Arena; free flight.
- **Meir 9:56:** the Falcon is good as ONE optional rider but too plastic to be the style. The style is grounded and real (rugged gear, matte metal), riders and craft with their own personalities. **SKY RESCUE ACADEMY:** young pilots prove the skill in air races, earn wings and craft, then use the same skill in civilian helicopter rescues (a stranded traveler in mountain weather; no combat, no injury); a short opening and earned chapter places, no long scenes. Art: order `docs/art-orders/HOVER-ART-3.md` (poses for both crafts, the Skybolt test, the first rescue pieces).
- **HOVER-ART-3 delivered (13 of 13, matched to Dot's receipt):** the Rescue Racer and Falcon left, right and boost poses are in race5; the Skybolt is the third craft, earned by finishing 3 races (fair to a boy who takes longer), a visual test seen from above (ask Dot for a from-behind version). The six Sky Rescue pieces (helicopter, traveler, hoist basket, storm sky, airfield, wings) are READY TO PLACE for a Sky Rescue owner; no seat yet.
- **Fluent lane (Dot 2026-12-23: a 7-9 s gate is only 7-8 facts a minute):** gate spots every 55 m; the next question is 165 m on, or 120 m on after a right answer chosen early while he flies fast by his own choice (Up or a turbo). Any miss or slowing down goes back to 165 m with the full why line; nothing is timed, nothing is skipped. Bends push no harder above speed 24 (pushCap), so speed never costs a right answer. Pylons are off in race5 (no safe place for them between close gates).
- **NEXT for whoever takes the race:** 1) check the fluent lane's facts a minute and accuracy against the steady pace (robot `r5bot.js` modes fluent and steady; the numbers are in the race5 commit); 2) the server profile save for the hangar (with Meir; now on the device); 3) medals for newly mastered facts and improvement; 4) a Sky Rescue concept with the six pieces; 5) the Arena (P3) and free flight (P2).
- **Earned, never bought (Meir 9:52):** the first new craft unlocks on an accurate 12 of 12 round; later medals for newly mastered facts, improvement and streaks; saved in the player's existing profile; a short hangar to choose, with clear goals; no payment, no random prizes, nothing that slows a boy who takes longer. In the Arena every craft has the same speed (looks only; accuracy gives the boost). Solo: earned trails, chizuk, new courses. Proof: a real unlock, saved, and still there after reopening.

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


### Meir’s race5 playtest — Dec 22, 11:32 PM ET
Meir called the new version a great upgrade, especially the sound. Next acceptance fixes (open, not passed):
- Pilot looks forward when flying straight: use a centered neutral rear-facing view, head aligned to flight direction, bank/turn pose only while actually steering, then return to neutral. Check both directions and straight flight. Dot can supply corrected neutral art if needed; keep grounded realistic aviation, not plastic toys.
- Answers must never be obscured by the rider, scenery or effects. Reserve readable screen space for the persistent question and every answer; test each lane, banking, boost, different camera positions and desktop/small screen. Keep actual gate positions unambiguous.
- Extend varied landscape and meaningful features (forest, ocean cliffs, mountains, suspense, rewards, faster fluency cadence), improve voice and audio without reintroducing overlapping or interrupted speech. Preserve the working race5 controls and useful academic loop. Use the already delivered HOVER-ART-3 assets, route additional exact requests through the art board; avoid duplicate work. Show a playable private before/after and test; do not publish.
