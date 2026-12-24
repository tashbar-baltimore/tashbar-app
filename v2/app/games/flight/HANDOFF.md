# HANDOFF: The Valley Flight upgrade (seat G-FLIGHT, MONDAY section 2)

Seat: session_0185JPkz1NDK6c12fpbT68Hm, claimed 2026-12-22 13:55 UTC (C-GEO quiet since 12-21 01:14). Lock `claude/claim-g-flight`, work branch `claude/modest-faraday-hsz3wq`, merged into `claude/v2-all`.
HoS ask (MONDAY directive): "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk." Math unchanged.



## THE FLOOD: a rescue adventure in three stages (chapter 4, G-FLIGHT, 2026-12-24)
Seat: session_0185JPkz9NQxTgRGsGV4c2vT (CORE29/RR-FIT seat; NOT the earlier 0185JPkz1NDK owner). Took the Valley Flight over 2026-12-24 ~10:30 UTC on COORD's instruction ("use latest MONDAY/GAMES-2-REBUILD 30284e87 and your existing Valley flight owner claim to produce a genuinely immersive 3-stage rescue adventure using coordinate/geometry action, with normal approved assets only and no competing Hover edits. No production, no duplicate"); the last owner (session_011zsETGENyZkiAU3QYzCzpR, pass 3 bcae80d72, 12-23 16:16 UTC) was quiet for more than 2 hours. This seat can push only `claude/gifted-franklin-3i71t7`: no lock branch, so COORD adopts the claim from this file.
Not a duplicate: Jungle Rescue (G-JUNGLE keeps it) is a helicopter hoist by grid points in a jungle; this is the existing Valley Flight plane and valley, the lesson's own geometry (g4-math/grid5 points, rectangles and distance on one road; g4-math/shp5 shapes), no new game folder, no Hover file touched.
- **Story:** the rain did not stop; the river is over the valley; families wait on their roofs. Opening (once, chapter 4): storm, broken bridge, the valley with Zeidy and Shmuli (GAME-FLIGHT-1 paintings already in the library).
- **Stage 1, The rooftops (R1, grid5):** a lake round the farm, water on some fields; three roofs stand in the water at the point, its up-first swap and one post off, a boy waving on each. "Drop the raft at (4, 2)." / "From the red flare, fly 2 across and 5 up. Drop the raft." He flies there (keys, held finger, or a tap) and drops; a right raft brings the rescue boat (game-boat-3) and the boy climbs down into it; a wrong roof gets the lesson's line (across first, then up). The grower is "Families".
- **Stage 2, The dry field (R2, shp5):** the water is higher; the low fields are under water (never under a field he can pick); he lands on the shape Zeidy names (by name, parallel pairs, sides, corners), 20 turns.
- **Stage 3, The wall at dark (R3, boss, grid5 + shp5):** a storm and a meter "The water ... The farm" that rises with every turn and more on a miss; the lake rises with it. Close the rectangle wall (the 4th sandbag), how far the boat must go to the family (gates 3 numbers, jumps not posts), rafts on roofs, landings on named shapes; 24 turns.
- **Growing adventure:** the lake rises each stage (0.25, 0.45, 0.5 + the boss meter); families saved are kept (P.saved) and shown on the map and end card; Zeidy's radio has its own rescue lines; each stage has its payoff painting.
- **Art:** library only: game-tex-water, game-house-2, game-boy, game-boat-3, crate-chute-2 (sandbags), the GAME-FLIGHT-1 paintings. No new order (FLIGHT-ART-2 stays held).
- **Code:** bank.js chapter c4 (roof, roofwalk, boatfar, wall; R2/R3 land items carry d.flood); world.js FLOOD block (flood, wet, roofs, rescue, boatAt, sandbag; floodNow/roofsShown for the test); game.js (FLOODK, floodStory, build, choose, stormStep, hud, radio, end card); help.js steps R1-R3. Test `v2/tests/flight.js` 2e "flood".
- **Follow-up 2026-12-24 ~13:00 UTC (after b1ef7d6bf; b1ef7d6bf stays the exact commit for the fresh review, this seat can push only one branch):**
  - Skill-linked suspense in stages 1 and 2 (the boss keeps its meter): a miss raises the lake and sends more fields under, the far edge first (the lake creeps in); 3 right in a row lowers it ("The water is going down!"). Never a timer.
  - Phone stage 2 played at 390 with misses: 12 rescues, passed, nothing off the screen; the water visibly spreads after misses.
  - Fixed: "How to do it" Got it could fire twice (a double Enter), starting two turns at once; the run then ended early and a falling crate touched a plane already put away (page error). Got it now acts once; the drop checks the plane after the fall.
  - Test 2e also checks that an R1 miss raises the water.
  - Robot: R1 1366 with a miss every 2nd turn: 40 turns, 0 page errors, nothing wider than the screen. Seen (whole game, older than the flood, not changed): a miss on a "one more like it" turn queues 2 more turns, so a boy who misses about half keeps getting turns and the run does not end by itself; for the next reviewer / owner to decide (cap the extra turns per run?).
- **Bounded re-teach and honest end (2026-12-24 ~15:30 UTC; fixes the open question above):** only a miss on a fresh turn brings the same turn back (2 later) and a new one like it (6 later), at most 4 times a run (RETEACH); a miss on those queues nothing. So a run is at most 12 + 8 = 20 turns and always ends. Only fresh first-try turns count toward passing (a re-teach never earns the level). Every miss stays in P.miss (that level weighs 3x in the next runs' review). End card when not passed: no praise line (the shared stage's lines say "you did it"), stars only from half the pass mark (0 right = 0 stars, title "Not yet."), and "The ones you missed come back next time." Robot every turn missed: R1 1366 and R2 1366 = 20 turns, honest end, 0 errors; test 2f = R2 at 390, 20 turns, end card on the screen.
- **Not done / next:** a fresh review (not me) playing the three stages with keys and touch at 1366 and 390; a person playing it; Chromebook FPS (the flood adds one lake mesh and up to ~25 water squares a turn, sharing one material).

## GAME LOOP FIRST: he flies the plane (G-FLIGHT takeover, 2026-12-23)
Seat: session_01TScHB567MRyDhH3FtTcjH9, took over 2026-12-23 02:00 UTC (Valley Flight quiet since 12-22 16:50, two-hour rule). Lock `claude/claim-g-flight-2`, work branch `claude/cool-babbage-0iqsua`, merged into `claude/v2-all`. Before: `7ad760a12` (v2-all's flight before this pass).
Ask, Meir's words: "a real normal racing game, not a quiz with effects"; "Games go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; humor, danger and suspense ... Never a quiz in a new skin."
- BEFORE: the plane circled by itself; he tapped a gate, a field or a crossing (+ Drop) and the plane flew a scripted path there. Birds came only between turns (tap to climb).
- NOW: he flies it, all the time. Arrows / WASD point the plane (two keys for a slant); a held finger flies it toward the finger; it never stops. **The move is the answer:** the gate he flies through; the crossing under the plane when he presses Space or Drop (a gold ring shows the crossing under him, never the answer; 0.4 s grace after he passes it); the field under him when he presses Space or Land (the field glows while he is over it). The judge (bank.js) is unchanged.
- Action that changes every turn: green **tailwind rings** on the field middles (2, 3 on a streak; a burst of speed); a right answer gives a tailwind, a miss a wobble; **birds fly a lane across the farm while he flies** (FOCUS-TRAINING second job: steer round them; a bump only slows him, with a joke); the storm level's **crosswind** pushes him and **dark clouds drift across his route** (a jolt and a joke, nothing lost); past the valley's edge the plane turns back by itself. Calm: slower, no birds, no wind, no clouds, one ring.
- Code: world.js PILOT block (pilotStep, overNow, gates crossed by the plane's path, tailwind rings, squalls, flockLane, putPlane/pilotState/gatesAt/fieldsAt for the robot); game.js "his answer is where he flies" block + input (keys, pointer). drop/through/touchdown take the plane from where he is when piloting.
- Test: `v2/tests/flight.js` 2d "pilot": a held arrow and a held finger fly the plane; the gate he flies through is judged; Space over the right crossing drops there (right).
- Replay: flight time and a record per level on the end card (only after the level, never during).
- Checks: `node v2/tests/flight.js` 5 ok, 0 fails (simulated, SwiftShader). Looked at 1366 (robot flying G1/G2 with real keys and a held mouse) and 390 (F1 roads gates, G2): plane, gates, ring and labels clear, nothing wider than the screen.
- Next: a fresh review (another seat) of the pilot pass; a person look at 1366 and phone; Chromebook FPS (the pilot adds no draw calls beyond 2-4 rings and 2-4 clouds).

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

## REV-G-FLIGHT2 (2026-12-23, session_011zsETGENyZkiAU3QYzCzpR, fresh reviewer; built none of it)
Review `docs/v2-gallery/reviews/flight-gflight-rev2.json`: 0 wrong, pace 2 (MUST). Changed: world.js straight-flight speed build-up (1.5x, Calm 1.2x) and TURN 3.2; game.js G1 opening line. Next for a builder: make the trip to his answer short (gates ahead of the plane, or a hover while he aims a drop), then measure answers per minute against the before numbers in the review.


## Pass 3 (G-FLIGHT, session_011zsETGENyZkiAU3QYzCzpR, 2026-12-23)
- Tap to fly: `W.goTo(pickAt result)` flies straight to a crossing / field / gate; `hooks.arrive` drops or lands on arrival (game.js `arrive`); a drag over 18 px turns the tap into steering; arrow keys clear it. Gates: line up 7 m in front, then through; only the tapped gate counts while flying to it.
- `steered` (game.js): a gate counts only after a key, a tap or a finger for this question; `putPlane` (test hook) counts as steering.
- Measuring pace: the emulator runs about 9 fps and frame() caps dt at 0.05, so time it in game seconds (sum of min(0.05, dt) per frame), not the wall clock. Tap bot: game time median 3.6-3.9 s an answer.
- Next: a fresh review by a session that built none of it; a Chromebook frame-rate reading.
