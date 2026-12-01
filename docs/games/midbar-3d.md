# Midbar Dash 3D

> **The HoS, after playing the 3D test run (2026-12-01):** "the 3D game is a different world ... it's not normal how much better it is ... let's sink all of our focus into the 3D games ... be crazy ambitious."

## What it is
The Kriah running game as a real 3D game: real dunes, canyon walls and a rope bridge, long sun shadows, golden fog, glow, a swooping camera, with the painted Midbar Zoomers and props standing in it. It runs on **the same learning engine** as Midbar Dash: `data.js` and `learn.js` are copied unchanged from `web/games/midbar-dash/` at build time, and a test fails if they ever differ. Every door is a real reading act from the engine's gates (hear, look-alikes, name, build, rule, meaning, siddur order); every answer is saved and sent as a `KRI.DASH.*` evidence row exactly like Midbar Dash.

**Not on the boys' menus yet** (the HoS chooses). It is published with the site at `/games/midbar-3d/`; the app's door (`src/MidbarDash.html`) can open it by changing its `SRC` (same messages: init, save, ev, pics, clips, say, ready, done, close).

## What a boy sees
- **Title:** the 3D oasis with his runner; kit buttons: **Play** (his current level), **🌍 Worlds** (a picture tile per world, then its levels with stars), Fix-It Tent, Daily Gate, Calm run; his light total; his runner (friends still lost are greyed).
- **The story** (first time in a world) and **meet cards** for each new sound (big letter, its name, its hook; "Say it with me!"). The rebbe's recordings are not made yet: the sound's written name shows; no computer voice ever says a Hebrew sound.
- **The run:** walls with three doors carrying the engine's choices (Hebrew in Frank Ruhl Libre); the prompt on the wall's sign and in the card at the top. The right door swings open in gold light onto a painted lit room; a wrong door opens on a dusty storeroom, throws him back, he falls and gets up, that door slams shut and dims, and only the right door lets him through (the answer is recorded once). Then the **How to do it** card (kit), which waits for **Try again**.
- **Doors that switch** on harder gates; **2-choice walls** in Calm run (the middle is solid: "Pick a door!"); **builder walls** one piece at a time.
- **The sandstorm** behind him (right doors push it back; if it catches him, up to 5 light of this run blows away); **the storm escape** halfway through a run (three walls back to back, faster; 2 of 3 right = "You outran the storm!").
- **The big moments (round 2; design doc section 4), one per level, each opened only by reading.** Halfway through a regular run (not in Calm run, the Fix-It Tent, placement or the Daily Gate) the world's own moment starts; every third level of a world uses the storm escape instead, so they rotate:
  - **W1 storm escape:** the storm surges; three walls back to back (2 of 3 right = "You outran the storm!").
  - **W2 canyon chase:** a big boulder rolls after him (the camera swings back to show it, a rumble that grows as it closes in); four walls back to back; each right door speeds him up and gains ground; then he ducks into a side cave and the boulder thunders past and smashes (dust, rubble). It never catches him.
  - **W3 bridge collapse:** planks and posts drop into the gorge just behind him; every right door holds the next span. The gorge now has real rock walls (layers of red and sandstone, mossy ledges, a river far down, waterfalls pouring from the rims).
  - **W4 dune slide:** the path tips down a huge dune face and he slides on his feet (sand spray, hiss); three slopes split by rock ridges, a word flag on each; the right one waves him on; a wrong one ends in soft sand (he sinks and stops), that flag droops, he climbs back up and only the right slope lets him on.
  - **W5 waterfall leap:** at a ledge beside a waterfall he leaps (slow motion, the camera swings to the side); three landing ledges, a word plaque over each; he steers in the air. A wrong ledge sinks and he splashes into the pool, swims, and climbs back; the leap comes again and only the right ledge holds.
  - **W6 night lantern run:** darkness falls; only a pool of light from his lantern; all three doors glow the same (no hint); the right one blazes only after he has gone through. Crickets.
  - Reduce motion: no shake, no slow motion, no camera swings (finale views cut instead of swooping).
- **The finales (end of a world, after the Great Gate's seals):** W1-3 the painted Great Gate's middle doors swing open on gold light, the freed friend runs out to him, they cheer together, and the friend runs beside him through the gate into camp; W4 Zeidy's lantern glows on a rock, floats into his hand and he carries it (it lights his way); W5 three clay jars fill from the spring one by one; W6 he runs into the great camp where Zeidy (clapping) and every freed friend cheer for him. Not in Calm run (the world can be finished there without them).
- **Camel ride** after 4 in a row until a miss (the painted camel and his own riding picture): faster, smashes rocks, pulls light to him, double light.
- **Chests to read** (run through the chest that says the sound: +5 light), **light orbs**, **rocks to jump** (each world its own 3D obstacle: boulder, red rock, crate on the bridge, rolling tumbleweed, mossy stone). Standing still never pays (a rock lands in his lane).
- **Each world its own place:** W1 oasis with a pool and palms; W2 red canyon with tall layered rock walls; W3 a swaying plank rope bridge over a misty gorge with a river far below; W4 tall dunes in late-afternoon light; W5 spring pools in green ledges; W6 the camp at dusk with lanterns along the path.
- **Gold Rush** (gilded walls) and on boss levels **the Great Gate** (W1-3: the painted Great Gate with the doors in its doorways; 7 seals); freeing a friend; freed friends run beside him.
- **His camp (round 3, 2026-12-01):** **⛺ My camp** on the title and end screens opens his own 3D camp. The light he earned by reading (light left = earned minus spent; the same "spent" as Midbar Dash's Treasure Tent) builds and grows 13 things, 3 levels each: his light flies in and the thing rises from the sand; the more he builds, the later the dusk and the more lanterns glow. The end screen says when he has light to build. **🔭 Whole camp** lifts the camera to see all of it (made for phones). **Go run!** starts his level; **Back** returns to the title. Saved as `cb` (one digit per thing). Every button is the kit's. No money, nothing for sale, no other boys.
- **What he collects (round 4, 2026-12-01):** in his camp, **🐪 Camel & trail**: camel glows and saddle blankets bought with light (Midbar Dash's own treasures: `tb` owned, `eq` worn), and his **trail of light** (opened by light earned, `tr`). On a camel ride the camel wears its glow and a striped blanket; while he runs, his trail of light streams behind him (not in Reduce motion). **📜 Zeidy's scroll** (title screen): every sound he has read, by world, gold when strong, and his **badges** (sounds read, light earned, camp builder, each world complete), worked out from what he has done so they never go away. New badges show on the end screen.
- **End:** he runs into the camp (tents, palms, lanterns); stars fly in; light earned and in all; friend freed; Next / Again / Worlds / Close (kit).
- Sounds all made in code (footsteps in sand, planks, hooves, door creak and slam, thud, wind that rises with the storm, chimes, fanfares) and a music loop per world.

## Rules kept
Boys and men only; no Divine Name (test); no money anywhere (light is the game's own points); buttons only from the kit; no real student data; Reduce motion: no shake, no slow motion, no swoop, no screen animations. Every English line 12 words or fewer (test).

## Speed (Chromebook)
Pixel ratio capped at 1.25; one shadow light; props are instanced (one draw per kind); planks, posts and lanterns are instanced; ground refilled one chunk a frame. **Adaptive quality:** below 45 fps the resolution drops (to 0.75), then depth blur goes, then bloom and soft shadows; it climbs back when there is room. Measured only in a test browser without a graphics chip (SwiftShader), which is far slower than a real Chromebook: **a real Chromebook check is still to do.**

## Where it lives
| Part | File |
|---|---|
| Source | `tools/midbar-3d/src/`: `camp.js` and `campitems.js` (his camp; demo in `tools/midbar-3d-camp/`), `main.js` (messages, screens, the run's learning side, which moment and finale), `play.js` (the 3D run: boy, doors, storm, camel, chests, camera), `moments.js` (the boulder and cave, slide flags and ridges, leap ledges and pool, night, the finales), `scene.js` (renderer, light, post, ground and the moments' ground, gorge walls, worlds, props), `audio.js`, `art.js`, `index.html` |
| Build | `cd tools/midbar-3d && npm install` once, then `node tools/midbar-3d/build.js` (esbuild; three.js 0.160.0 is bundled into `game.js`). Commit `web/games/midbar-3d/`. |
| Built game | `web/games/midbar-3d/` (served by `web/games/build-games.js` like Midbar Dash: `kit.js` made from the app's kit, `__V__` = version) |
| Licences | `vendor/three-LICENSE.txt` (MIT), `vendor/frank-ruhl-libre-OFL.txt` |
| Preview with no app | `node tools/midbar-3d/build.js --preview <dir>` writes `<dir>/index.html`: opens from a plain file, pictures packed in, a pretend app with a made-up boy (every level open; nothing saved) |
| Tests | `tests/lib/midbar3d.js`: files and licences; data.js and learn.js identical to Midbar Dash; game.js built from the current source; nothing from outside, no storage, no money, kit buttons only, lines 12 words or fewer; then a made-up boy plays a level to the end in a sealed frame (right doors, one wrong door counted once with the How-to card and the shut door, evidence rows, saves, end screen, no console errors); then each big moment (storm, chase, collapse, slide, leap, night) starts and finishes with one wrong pick counted once, the How-to card, and only the right pick letting him on; and each finale (gate x3, lantern, water, camp) plays to the end screen; his camp opens from the end screen (kit buttons only), the campfire is built once with his light and saved, and Go run! starts a run |
| Test hooks | `window.MD3` in the frame (made-up boys only): `auto(on, 'RW…')` self-playing (R right door, W a wrong door first), `fixed(on, steps)`, `startLevel(id)`, `ride()`, `escape()`, `moment(kind)` (the next run's moment starts after its first gate), `finale()` (end this run now with its world's finale), `camp()`, `CAMP` (the open camp), `campCode()`, `lightLeft()`, `log` |

## What is left
- The HoS chooses whether and where it goes on the menus (a door in the Game Pavilion, or Midbar Dash's own door switched to it).
- A real Chromebook speed check (and tuning the adaptive steps from it).
- The rebbe's recordings (the game already plays a clip when the app sends one).
- Boy frames for turning and running toward us, and props seen from more sides (they are flat pictures that face the camera).
- The big moments were looked at only in a test browser with no graphics chip (SwiftShader). The slide and leap reshape the ground ahead (one ground refill when they start): check that hitch on a real Chromebook.
- The Treasure Tent, Zeidy's scroll, trails of light and teach-it-back on the end screen are in Midbar Dash 2D only so far.
- Placement runs in 3D but its first screen is plain; Worlds 4-6 have no painted Great Gate (gilded walls instead; their finales are the lantern, the water jars and the great camp).
