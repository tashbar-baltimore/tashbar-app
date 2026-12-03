# Look checks: today's Midbar Dash 3D (baseline, 2026-12-03)

The first run of the look checks (`tools/game-check/check.js`, Game Kit plan section 5) on the current Midbar Dash 3D demo, World 1, 8 gates, at Slow and Fast. This is the full list of what is wrong, measured, not by eye. The overhaul (Phase 2) must turn every line to PASS. Nobody fixes these in the old game: it stays a demo.

| Check (the rule) | Slow | Fast | What it means |
|---|---|---|---|
| Sound on time (the rebbe's sound at least 3 s before the doors) | PASS (shortest 3.8 s) | **FAIL** (shortest 2.2 s) | At Fast, the sound for some gates starts barely 2 s before he reaches them: "the sound is behind the runner". |
| Never two voices at once | **FAIL** (4 times) | **FAIL** (7 times) | English helper lines ("A sandstorm is behind you!", "Ouch! Steer around the rocks.") talk over the rebbe's letter sound; a letter sound sometimes starts again over itself. |
| He can read it (letter at least 60 px, nothing in front, for 2.5 s before he must choose) | **FAIL** (4 of 6 gates) | **FAIL** (5 of 6 gates) | The door letters become big enough only about 1.5 s before the doors, and things (the boy, flying birds, the rocks and critters on the path, the top sign) pass in front of them. |
| Looks finished (no plain shape drawn in code on screen) | **FAIL** (6 kinds) | **FAIL** (6 kinds) | Plain brown boxes (the wall bodies and door frames), plain sand-coloured wall faces, plain rocks: seen for most of the run. |
| Something new at least every 15 s | PASS (longest 12.6 s) | PASS (longest 7.3 s) | The gate looks, dangers and flying things added on 2026-12-03 do count as new things. What a boy *does* still does not change (the plan's set pieces). |
| Budget (at most 250 draw calls, 400k triangles) | PASS (187 calls) | PASS (181 calls) | Fine. |

Notes on the measurements
- "In front of the letter" is a straight line from the camera to the middle of the right door's letter; a see-through edge of a picture can count, so the reading numbers are a little strict.
- The full numbers (every gate, every overlap, every shape and how many seconds it was seen) are in the report below, as the tool wrote it.

## The report

### Run: 2026-12-03 03:31 UTC

#### Speed: Slow

| Check | Result |
|---|---|
| Sound on time (≥ 3 s before the doors) | PASS: shortest 3.79 s |
| Never two voices at once | **FAIL**: 4 times |
| He can read it (≥ 60 px, clear, ≥ 2.5 s) | **FAIL**: 4 of 6 gates too short |
| Looks finished (no plain code shapes) | **FAIL**: 6 kinds on screen |
| Something new every 15 s | PASS: longest stretch 12.6 s (from 30.4 s) |
| Budget (≤ 250 draw calls, ≤ 400k triangles) | PASS: 187 calls, 47k triangles |

Gates: #1 sound 7.17 s, readable 1.17 s (in front: PlaneGeometry+PlaneGeometry+PlaneGeometry); #2 sound -, readable 4.73 s (in front: PlaneGeometry); #3 sound 13.2 s, readable 2.63 s; #4 sound 7.47 s, readable 1.1 s (in front: PlaneGeometry+PlaneGeometry+PlaneGeometry); #5 sound -, readable 0.73 s (in front: PlaneGeometry+PlaneGeometry+PlaneGeometry); #6 sound 3.79 s, readable 0.5 s (in front: BufferGeometry+BufferGeometry+BufferGeometry, BoxGeometry+BoxGeometry+PlaneGeometry, BoxGeometry+PlaneGeometry+PlaneGeometry, PlaneGeometry+PlaneGeometry+PlaneGeometry)

Voices at once: 13.53 s: sound md-name-beis + English "A sandstorm is behind you! Right doors push it back!"; 30.37 s: English "Oh no! The storm is catching up! Pick right doors!" + sound md-name-alef; 56.88 s: sound md-name-gimmel + sound md-name-gimmel; 61.05 s: sound md-name-alef + sound md-name-alef

Plain code shapes on screen (shape #colour: seconds seen): Box #5a3416: 210, Buffer #e9c48a: 31, Buffer #9a7448: 30, Icosahedron #d8a070: 24, Box #9a7448: 23, Box #e9c48a: 21

New things: 13.53 danger rock, 13.53 gate look 1, 20.32 fly birds, 20.32 gate look 2, 30.37 gate look 3, 43 danger roll, 50.1 moment [object Object], 56.88 second area, 60.32 camel ride, 63.07 danger rock, 63.07 gate look 5

#### Speed: Fast

| Check | Result |
|---|---|
| Sound on time (≥ 3 s before the doors) | **FAIL**: shortest 2.22 s |
| Never two voices at once | **FAIL**: 7 times |
| He can read it (≥ 60 px, clear, ≥ 2.5 s) | **FAIL**: 5 of 6 gates too short |
| Looks finished (no plain code shapes) | **FAIL**: 6 kinds on screen |
| Something new every 15 s | PASS: longest stretch 7.3 s (from 22.3 s) |
| Budget (≤ 250 draw calls, ≤ 400k triangles) | PASS: 181 calls, 47k triangles |

Gates: #1 sound 4.4 s, readable 0 s (in front: BufferGeometry+BufferGeometry+BufferGeometry, PlaneGeometry+PlaneGeometry+PlaneGeometry); #2 sound -, readable 3.1 s; #3 sound 7.65 s, readable 0.74 s (in front: PlaneGeometry+PlaneGeometry+PlaneGeometry); #4 sound 5.12 s, readable 0.14 s (in front: BufferGeometry+BufferGeometry+BufferGeometry, PlaneGeometry+PlaneGeometry+PlaneGeometry); #5 sound -, readable 0 s (in front: BufferGeometry+BufferGeometry+BufferGeometry, PlaneGeometry+PlaneGeometry+PlaneGeometry); #6 sound 2.22 s, readable 0 s (in front: BufferGeometry+BoxGeometry+BufferGeometry, BoxGeometry+BoxGeometry+BufferGeometry, BoxGeometry+BoxGeometry+PlaneGeometry, BoxGeometry+PlaneGeometry+PlaneGeometry, PlaneGeometry+PlaneGeometry+PlaneGeometry)

Voices at once: 11.32 s: sound md-name-beis + English "A sandstorm is behind you! Right doors push it back!"; 13.17 s: English "A sandstorm is behind you! Right doors push it back!" + sound md-name-beis; 27.45 s: English "Oh no! The storm is catching up! Pick right doors!" + sound md-name-alef; 32.73 s: sound md-name-beis + English "Ouch! Steer around the rocks."; 37.6 s: English "The storm is surging! Read fast and RUN!" + sound md-name-gimmel; 37.6 s: English "The storm is surging! Read fast and RUN!" + sound md-name-gimmel; 37.6 s: sound md-name-gimmel + sound md-name-gimmel

Plain code shapes on screen (shape #colour: seconds seen): Box #5a3416: 124, Buffer #e9c48a: 18, Buffer #9a7448: 17, Box #9a7448: 14, Box #e9c48a: 14, Icosahedron #d8a070: 12

New things: 11.32 fly hawk, 11.32 gate look 1, 15.35 danger rock, 15.35 gate look 2, 22.3 gate look 3, 29.63 danger critter, 34.4 fly birds, 34.4 moment [object Object], 37.6 second area, 39.47 camel ride, 40.72 gate look 5

