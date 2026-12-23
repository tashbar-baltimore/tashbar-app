# HANDOFF: The Valley Flight upgrade (seat G-FLIGHT, MONDAY section 2)

Seat: session_0185JPkz1NDK6c12fpbT68Hm, claimed 2026-12-22 13:55 UTC (C-GEO quiet since 12-21 01:14). Lock `claude/claim-g-flight`, work branch `claude/modest-faraday-hsz3wq`, merged into `claude/v2-all`.
HoS ask (MONDAY directive): "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk." Math unchanged.

## Done (12-22)
- Art order GAME-FLIGHT-1 was in the library but not in the game: placed. Title painting on the title card; the opening is the broken bridge, Zeidy by his plane, the valley with Zeidy and Shmuli cut-outs; Zeidy beside every level's opening line; the boss cards show the storm / night painting; payoff paintings per level (plane, valley + cut-out, storm, simcha for the last level).
- Suspense and danger (no timer): the storm boss is now a visible storm from its first turn (rain from storm 0.12, lightning flashes far off with thunder, the plane bumps in the wind); a storm meter (The storm ... The farm) fills by turns, faster on a miss; "The storm is close!" once at 75%. The night boss has "The dark" meter.
- Humor: Zeidy on the radio after about half the right turns (a small note, no tap, no voice so it never talks over a question), 8 lines for crates, 7 for fields, 4 for the storm, 4 for the night, never the same twice in a row. One wind gust a run at most (between turns, never while he thinks, off in Calm): the plane rocks, "Whoa! My hat almost flew to the next farm!"
- Victories: fireworks over the farm at 3 / 6 / 10 in a row and on every level passed (pooled sparks; none in Calm).
- Chizuk: shared STAGE praise now names what he did (`{ what: 'the point' | 'the field' | ... }`); the fast-answer pop-ups are plain words (CHIZUK note: no figures of speech).
- The storm reads as a storm from above: storm light darker (sun and sky light drop as it comes), bigger rain.
- **New: the game half of g3-math/geo3** (LEDGER M3-CONNEC-L23-G3, which waited on a game): chapter 3 "The first fields" (E1 Count the sides, E2 Square corners, E3 Zeidy's carpenter square, mixed), the lesson's own skills and words: triangle, quadrilateral, pentagon (the lesson's house shape), hexagon; square corners = right angles; rectangle vs rhombus. No square-corner marks on these fields (finding them is his job); after a miss on square corners the marks show. Each chapter opens by itself. half.js `g3-math/geo3` → E1,E2,E3; program.json row gets code MATH.GEO.L04.01 and the game; mk.py run (data.js, plan.js).
- Test: `v2/tests/flight.js` (new; the game had none): bank (226 items, one right answer each, 121 crossings tried per drop, miss lines ≤ 10 words, swap named) + page (1366 lesson run with the same slip twice, payoff painting, half-done; storm meter and radio; 390 field miss).

## Checks run
- `node v2/tests/flight.js`: 4 ok, 0 fails (bank 226 items; 1366 lesson run to the payoff and half-done; storm boss meter and radio; 390 field miss). `game-mistakes.js flight`: clean (11 levels, 226 items).
- `node v2/tests/half.js`: the map and every built lesson's rung ok; 1 FAIL not from this seat (g0-math/miss shows "On to K Numbers").
- Looked at 1366 (SwiftShader, simulated): title, opening 3 scenes, G4 storm intro, storm at 0.8, E1/E2 turns and misses, map. Phone not looked at yet.

## After the fresh review (12-22, docs/v2-gallery/reviews/flight-gflight-rev1.json: 0 wrong, no score below 3, one MUST)
- MUST fixed: on a phone the hint sat on the across numbers; it now sits right under the question card (flight.css) and goes away once he taps a crossing (game.js). The 'across' sign, cut off past 10 on a phone, sits under the middle of the across numbers there (world.js). Looked at 390 G4: numbers 0-10 and the sign clear.
- Quicker pace: the plane flies to the next field in about 2 s (was 3), shorter wait after a right answer.
- Small items fixed too: the hint sat on the across numbers at 1366 as well, so it is under the card at every size; the up numbers are smaller boards (8, 9, 10 no longer overlap at 1366); the field chip names this field during a miss card.
- Phone zoom: not changed. The grid already fills the phone's width (the camera is width-bound), and a tap snaps to the nearest crossing (world.js pickAt), so each crossing takes about a 29 px square.
- Humor: 12 more Zeidy radio lines (the flat sandwich, the hat that flew to town, nosy cows, the goat and the rope), a chapter-3 pool of its own, every line plain words and 10 words or fewer.
- Still open: a real Chromebook FPS; a person look.

## Next step
1. A person look at 1366 and phone on the board preview: /games/flight/index.html and /g3-math/geo3.html.
2. A real Chromebook FPS (the storm adds rain points and lightning; SwiftShader here is not a measure). Relative check 12-22 16:55 UTC, same container, software GL, 1366x768, 8 s of play: Flight 4.6 fps, Midbar Dash 3.8, River 3.6, Sky Bridges 6.9 (Cable Car, no WebGL, 58.5). So Flight is no heavier than Midbar Dash; pixel ratio is already capped at 1.5.
3. A person look at 1366 and phone on the board preview: /games/flight/index.html (map: The first fields), /g3-math/geo3.html → "On to The Valley Flight".
- Looked at 390x844 (simulated): title, storm intro, radio note, E2 land and miss. The radio note lasts 2 s so it is gone before the next turn's gates can be tapped.
- Not from this seat: v2/tests/half.js FAIL g0-math/miss ("On to K Numbers", want Finish).

## GAME LOOP FIRST (2026-12-23, session_0185JPkz9NQxTgRGsGV4c2vT; took over: this seat quiet since 12-22 16:50, two-hour rule)
Meir 12-22 11:58 ET: "a real normal racing game, not a quiz with effects" (MONDAY section 3, GAME LOOP FIRST, all game owners).
Work branch `claude/gifted-franklin-3i71t7` (based on v2-all ab1672f40). Not merged into v2-all and no lock branch pushed: this session may push only its own branch (ask the person before merging).
- **BEFORE:** the plane circled by itself; he tapped a ring, a crossing (then Drop) or a field, and the plane flew there on a set path.
- **NOW (world.js PILOT, game.js FLY):** he flies Zeidy's plane himself the whole run. Arrow keys / WASD (Right = across bigger, Up = up bigger, the grid's own directions) or a drag on the farm (the plane chases his finger; a tap flies it to that spot and it stops there). Speed, drift and banking; the camera leans a little after him and the whole farm stays in view.
  - Drop turns: a light drop line and a ring show the crossing under his shadow (where he is, never which is right); letting go glides him onto the nearest crossing; Space / Enter / the Drop button (bottom right) drops there. The crate falls from where he is and he flies on.
  - Ring turns: the ring he flies DOWN through (south, inside the hoop) is his answer. Brushing past or flying back north does not count, so a steering slip is never scored as a maths slip. A right ring: sparks and a boost; a wrong ring: he bounces off it and slows (the wrong door). New rings while he is down by them: the plane swings back up over the farm first. The rings stand below the across road at changing places; the numbers stay clear.
  - Land turns: Space / Land over a field; the landing itself stays a short set path.
  - Second job while he flies: a flock crosses the farm (after his first 4 turns, more with pressure, never in Calm sky); a bump knocks him aside (no answer is judged by it); the end card counts the flocks he flew round. The storm's wind pushes him east; he holds against it. The one gust a run shoves the plane (no card, no wait).
  - A quick right answer gives a speed boost on top of the trick. `?steer=0` keeps the old tap way for a boy who cannot steer.
- Checks: `node v2/tests/flight.js` 4 ok, 0 fails (it answers through `__flight.choose`). Robot flights (scratchpad `look/fly.js`, keys and taps, right and wrong) at 1366x768 and 390x844: drops, rings and fields answered by flying, a wrong ring bounces, 0 page errors. **Simulated only** (SwiftShader runs this game at about a quarter speed here).
- **NEXT (exact):** 1. a fresh review (another seat) playing it with keys and touch, scoring GREAT-GAMES + MONDAY section 2 and checking no steering slip is scored as a maths slip; 2. a person look on the board link once merged into v2-all; 3. a real Chromebook FPS. Then: a rival (Eli's crop duster racing him to the farm for the simcha, never near the answer), a tailwind reward ring after a streak, and Dot art for the plane from behind (level, banking, boost) and a painted valley panorama (order draft in `docs/art-orders/FLIGHT-ART-2.md`).
