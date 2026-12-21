# Piece: The Last Cable Car (board row C-MEAS, the measurement game)

- **What the HoS asked, in his words:** "Measurement game: time and clocks, money and change, length, units, elapsed time (its own kind of play, place and story)" (games board C-MEAS); the 2.0 rules: "Teach these kids, and then reinforce it, and then deepen it."
- **Code (folders):** `v2/app/games/cable-car/` (index.html, bank.js, game.js, cable.css); test `v2/tests/cable-car.js`; map lines in `v2/app/games/half.js`; plan in `docs/v2-all/program/program.json` (and `mk.py`, `plan.js`, `data.js` made from it); bank checks in `docs/v2-all/program/game-mistakes.js`.
- **Open it:** /all/ → The Last Cable Car. From a lesson: pass the check of g3-math/time3, g3-math/unit3 or g4-math/unit5.
- **Status:** building; playable from end to end; **all 17 GAME-MEAS-1 pictures placed 2026-12-21** (cast, story, payoff, painted watch, units things); fresh review 2 next (CABLE-ART-2).
- **Shared core it uses:** stage.js (HUD, money jar from the server's rates, streak, mute), game-kit.js (opening, miss bar, music, payoff). Its own play code (the watch, the keypad, the trail).
- **Its own pull request to main:** none yet (waits for the art and a fresh review at 4+).
- **Open questions:** none.

## The game
The bunk's big trip, one day: the snowy peak, the treehouses, the lake, the farm, the fair, the beach, the lighthouse, the dock, and at dusk the last cable car home (6:45). He carries Rebbe's watch and keeps the trip on time. The light moves from morning to dusk stop by stop.

| Stop | Lesson (half.js lv) | What his hands do |
|---|---|---|
| T1 The Peak | g3-math/time3 | reads the watch to the minute (types the time); turns the hands to a time to the minute |
| T2 The Treehouses | g3-math/time3 | winds the watch on from the start, past the hour, to the end (a green band shows the minutes wound) |
| T3 The Lake | g3-math/time3 | two watches, start and end: types how many minutes (the miss shows the hop to the hour) |
| U1 The Farm | g3-math/unit3 | big to small: 4 pounds of apples = ? ounces |
| U2 The Fair | g3-math/unit3 | small to big (divide) and which is more (< = >) |
| U3 The Beach | g4-math/unit5 | meters, kilometers, grams, liters, hours, minutes: big to small |
| U4 The Lighthouse | g4-math/unit5 | two parts: 2 ft 5 in = ? in (times, then add) |
| U5 The Dock | g4-math/unit5 | which is more, two-part amounts against the small unit |
| FN The Last Cable Car | (free play, after T3 and U2) | everything mixed at dusk; the light darkens job by job, the last 3 rush |

From a lesson he plays that lesson's stops in a row, 6 jobs each (time3: 18 jobs, the 18-question practice), then the payoff and "Back to the lesson".
A miss: the marker goes back one flag, the world shows the right answer (the hands glow there, the hop to the hour, the units table), one plain line, How to do it. The same slip twice opens the teaching (the steps one at a time) and, from a lesson, Back to the lesson. A quick first-try right zooms the place and plays a trick (light rays, leaves, a ring of light, sparks). Money: STAGE (server rates, preview until signed in).

## Scores (builder's own, 2026-12-20; fresh review: see reviews/cable-car.md)
See `v2/app/games/cable-car/HANDOFF.md`.
