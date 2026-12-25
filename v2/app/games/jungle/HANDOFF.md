# HANDOFF: Jungle Rescue (seat G-JUNGLE, adventure #2 of Meir's 20)

## G-JUNGLE-2 depth upgrade (2026-12-25, session_01T5wrcksQfsfWNhLYhMvfid, took over under the two-hour rule)
| Field | Value |
|---|---|
| Seat / lock / work branch | G-JUNGLE (takeover) / `claude/claim-g-jungle-2` / `claude/stoic-volta-33yccw` |
| Base | `claude/v2-all` 8df8b7e (my claim commit on f734d14) |
| HoS ask, his words | "Build genuinely rich, immersive, skill-driven games ... not flat quiz reskins" (DEC25 08:20 kickoff); GAME-DEPTH-AUDIT row: "Coordinate success is real rescue interaction, not a separate card." |
| Files I own | `v2/app/games/jungle/*`, `v2/tests/jungle.js` |
| Not edited | `stage/*`, `games/half.js`, `lib/*`, the server |

**Baseline (cold play at 8df8b7e, 1366):** every turn of all three stages was the same move: read a point on the card, fly to a buoy, press Space (winch / crate / radio). Good controls, honest scoring, but one loop.

**What changed: two new missions where the answer BUILDS something and the world tests it** (both are the lesson's own second skill, so the game half now practises the whole lesson):
| Mission | Stage / lesson skill | What he does | The world answers |
|---|---|---|---|
| **Build the raft** | Stage 1, g4-math/grid5 'corner' (the 4th corner of a rectangle) | three rescue barrels float at three corners, roped on two sides; he works out the 4th corner, flies there, drops the last barrel | right: the two open ropes pull tight, the plank deck lays itself plank by plank, the family steps on, the flag goes up, the raft sails to dry land; wrong: red ropes from the two open corners show the slanted shape, the barrel sinks; the line names why ("A barrel is there. Find the empty corner." / "Across like (4, 4), up like (6, 8)." / "Its across matches one corner. Its up, another.") |
| **The zip line** | Stage 3, g6-math/quad7 'dist' (two points on one line, across 0 or not) | hikers wait on a tree platform, a rescue tree stands on the same line; he flies to the hikers, then picks a cable (3 spools, keys 1-3) | too short: the cable drops into the river (splash); too long: it sags into the water; right: it pulls tight and the three hikers ride it across one by one. Named slips: "Two sides of 0: add. 3 + 4 = 7." / "Same side: take away. 5 − 2 = 3." / "Count the steps between, not the posts." |

- Each new mission is **shown first** (I do: "New: build the raft" / "New: the zip line", kept per computer), then his first one is **coached** (we do), then alone; one of each is in the stage's **4-point check** (L1 check: rescue, raft, flare, walk; L3: rescue, mirror, zip, flare).
- While the world tests his answer, a **short cinematic shot** frames the raft / cable (a cable that runs up the grid is shot from the side) and the task card fades back, so he SEES what his answer built.
- No new false credit: the raft scores only from a real drop at a buoy he flew to; the zip replies stay locked until he is over the hikers; a fixed miss pays nothing (same rules as every point).

**Catalog features used (GAME-FEATURE-CATALOG):** 037 build-and-test, 005 interactive measurement, 002 world-linked correctness, 020 world manipulation, 026 responsive scenery, 047 dramatic recovery (a missed cable stays in the water until his next try, no lost credit), 064 skill-themed levels, 087 contrast/zoom resilience (fixes below), 092 frame instrumentation (`JR.W.state().fps`). Rejected as noise: timers, rival racers, extra currencies.

**Audit L1 fixes (phone):** the money jar's "earned / preview" line was clipped by the task card (card top was 6 px above the jar's bottom): the card now starts below the HUD (78 px / 74 px phone). On a phone the hint note now sits left of the mini-map and above Pause (it covered both).

**Checks (local, SwiftShader, not a Chromebook):** `node v2/tests/jungle.js` 7 ok 0 fails (bank: 2,520 points incl. 180 rafts, 180 zip lines; every crossing tried for every raft; every cable reply judged; miss lines 10 words or fewer). Looked at as a boy at 1366 and 390: the raft task, a swap miss (red ropes, "That is (9, 1). Across 1 first, then up 9."), the right drop (deck, family, flag, sailing); the zip task, arrived, a "posts" miss (cable in the water), the right cable (taut, riders). No page errors.

**Independent cold check (a fresh agent that built none of it, at 93587bc): NOT PASSED, 2 MUST, 6 SHOULD, all fixed at `e4aca9c` except SHOULD 8.** MUST 1: the cable choices were always [d, add/take-away slip, d+1], so the right cable was always the smaller of the close pair (19,999 of 19,999 seeds): now the near miss is d+1 or d−1 and sometimes a far one; over 20,000 seeds the right cable is smallest 39%, middle 39%, largest 22%, and the test fails if any place drops under 12%. MUST 2: on a phone an up-the-grid cable was hidden (card, map, helicopter): the shot now runs along the screen's long side, the card fades almost away, the map and note hide, the helicopter backs off. SHOULDs fixed: the zip demo is the other kind from his coached one (both kinds seen before he is alone); "Count the jumps between buoys, not the buoys."; "Empty corner: across like (6, 4), up like (8, 8)."; a missed barrel never sails with the raft; the button says Drop on a raft. Not changed (game-wide, every kind): a coached (we do) turn pays like a first try (SHOULD 8, for COORD/stage owner). Scores at 93587bc: skill is the action 3, accuracy 4, clarity 4, miss feedback 4, payoff 3 (raft 5), controls 4, phone 2, replay 3; their verdict on replay: "The raft, yes ... the deck lays itself and they sail off."
**Checks at e4aca9c:** `node v2/tests/jungle.js` 7 ok 0 fails. A timed real-key robot run of a whole stage did not finish under software GL here (too slow to be a measure); facts/minute on a Chromebook is still open.

**REV-G-JUNGLE-3 PASSED (0 MUST, 4 SHOULD) on 96bd7b9** (session_016N866v, fresh). SHOULD-2 fixed after it: a raft or zip miss line no longer says the answer (zip: "Two sides of 0: add the two parts." / "Same side of 0: take the smaller part away."; raft: "Across is right. Up: match a barrel beside it.", "Up is right. Across: match a barrel above or below.", "Empty corner: across like one barrel, up like another.", swap: "That is (x, y). Across comes first, then up."), so the coached retry is his own work; checked over 8,994 raft/zip turns (no line states the total or is over 10 words); `jungle.js` 7 ok 0 fails. Still open from that review: SHOULD-1 the zip close-up's axis boards (show the boards along the cable he picked; far tree on screen at 390), SHOULD-3 a page check that plays one raft and one zip line right and wrong, SHOULD-4 (see MONDAY line). Older lines that still say a total: Stage 2 "Times m, not add. m × a = b." (not part of this review).

**Still open (SHOULD):** the raft's empty corner can be seen by eye on the grid (the corners are visible), so a boy may place it by shape, not coordinates: next layer = call the barrels by radio only (no barrels drawn until he names the corner) in the check; on a phone a 9-step cable runs past the screen edges (the cable is seen, the end trees are not); hikers on the cable are small; picture order JUNGLE-ART-2 SENT (raft card, zip-line card, rope texture; Gmail 1a2ad8f8b6047f06); a real Chromebook frame rate; a fresh cold review (seat REV-G-JUNGLE-3, free).

---

| Field | Value |
|---|---|
| Seat / session | G-JUNGLE, session_01CJTs1cvzzbBNe6NGimrm4p, claimed 2026-12-24 (no earlier claim on Jungle Rescue) |
| Lock branch | `claude/claim-g-jungle` |
| Work branch | `claude/zealous-brown-ddkzbq` (base `claude/v2-all`) |
| HoS ask, his words | "Jungle Rescue — Flight: helicopter rescue, storms, waterfalls, coordinate navigation/supply calculations; safely fictional" (GAMES-2-REBUILD.md, Dec24 00:51); "an actual moving world with cinematic depth ... the skill drives action" (00:52) |
| Files I own | `v2/app/games/jungle/*`, `v2/tests/jungle.js` |
| Shared files NOT edited | `stage/stage.js`, `stage/game-kit.js`, `games/half.js`, `lib/*` (asks below) |
| Before | nothing: a new game. The closest old game for the same skill is The Valley Flight (`/games/flight/`, grid5, crate drops on a farm). |

## The game loop (one page)
**Goal:** the river flooded the jungle valley; he flies the rescue helicopter and brings everyone home. The valley IS the coordinate grid: the rescue map's lines lie on the water, an orange buoy floats at every crossing, orange number boards on the across axis, blue ones on the up axis; a small rescue map (top right) shows the grid and the helicopter.

**First 30 seconds:** the title flies over the live 3D valley (hills, flood, waterfalls, birds). One gold button. The stage card says the skill ("I can find a point: across first, then up") and one story line. First time: **Watch me** — base flies one point for him (across on the orange numbers, the column glows; then up, the row glows; the winch goes down). Then **We do**: his first point with the coached line following where he is ("Across 4 ✓ Now fly up to 1"). Then he is on his own.

**The move is the math (three stages, three different actions):**
| Stage | Lesson (skill) | What he does | The world answers | New in this stage |
|---|---|---|---|---|
| 1 Flood Rescue | g4-math/grid5 (MATH.GEO.L05.03) | flies to the family's point, holds over the buoy, lowers the winch; a walk from a point (blue smoke at the start); names a flare's point on the radio | right: the family climbs into the basket, sparks, base jokes; wrong: the basket comes up empty, the line names the slip ("That is (7, 4). Across 4 first, then up 7.") | hover and winch; roofs with people at the right point AND at its up-first swap |
| 2 Supply Run | g5-math/cgrid6 (MATH.GEO.L06.01) | camps sit on a rule (up = across + 3, up = 2 × across); supplied camps smoke green with a dotted rule line; he works out the next camp (or a far one) and DROPS A CRATE ON THE MOVE (no stopping) | right: the crate lands, green smoke, the rule line grows; wrong: red smoke at the wrong tent; "Times 2, not add. 2 × 3 = 6." | drop on the move; decoy tents at the swap and add-for-times points; the table on the radio |
| 3 Storm Night | g6-math/quad7 (MATH.NUM.L07.05) | night, rain, lightning, searchlight; WIND GUSTS push the helicopter (the second job: hold the line); base at (0, 0); hikers left of 0 and below 0; mirror points across the river (x axis) or the ridge (y axis) | sign slips named ("−3 across is left of 0."); wrong axis named | four quadrants, wind, searchlight, mirror kind |

**5-minute session:** 10 points (Stage 2 mixes "rule given", "find the rule from 3 camps" and far camps) (the first coached after a model), then a **check of 4 fresh points on his own** (no glow, no steps); 3 of 4 first try opens the next stage. Stars from first-try accuracy and the check, never from speed.

**A miss:** one line, the world shows it, he tries again at once (no wait). A second miss on the same point shows the steps and the glow; that point no longer counts for stars. Pause → **Skip this one** leaves it unattempted; it comes back last.

**No idle credit:** nothing scores unless he flew for that point (keys, stick) AND is over a buoy. Random winching: 1 crossing of 121 is right. The radio replies are three: the right one, the up-first swap, one off by one (or the sign slips).

**Earned, never bought:** each first-try right on his own banks a turbo (2 tanks, 3 after Stage 1); he fires it (T, Shift, number pad +, Turbo button); there is no clock, so a turbo never eats thinking time. Paints: jungle green (Stage 1), gold (Stage 2), night blue (Stage 3); Rescue Master wings (Dot's `game-rescue-wings`) for Stage 3. Personal best kept per stage.

**Focus training (FOCUS-TRAINING.md):** the second job is the eagles that cross his lane (a bump is a wobble and a joke, never a lost answer) and, at night, the wind. Every 3 answers, after his first 5, the pressure (speed, how often eagles come) moves toward about 8 of 10 first-time; the skill never moves. Calm (title or pause): no rain, no wind, no eagles, slower.

**Controls:** arrows / WASD / number pad 8 4 6 2 (7 9 1 3 diagonals) fly; Space / Enter / number pad 0 = winch or drop; 1 2 3 = radio replies; T / Shift / number pad + = turbo; P / Esc = pause. Touch: drag anywhere to fly (a stick appears under the finger), gold Winch/Drop button, Turbo button, Pause.

**Year-long levels (data-driven, next):** grid5 rectangle corner and distance on one line (Stage 1b "Bridge Repair": drop planks at the 4th corner); cgrid6 two rules compared (two supply lines, B is k times A); quad7 distance across an axis and inequalities (a no-fly storm zone x < −2); G7 coordinate transformations (translate a convoy). Each adds a new action, not new numbers.

## Art and sound
- Library only: `game-tex-meadow, -water, -granite, -bark, -planks, -cloth-white`, `game-falls-2` (waterfalls), `game-rescue-pano-storm` (storm sky), `game-rescue-wings`, models `game-house-2` (flooded houses), `game-boy`, `game-guide` (people, waving), `game-crate-chute-2` (supply crate with parachute), `game-eagle`, `game-peak-2`, `game-cloud`. Sounds: `game-sfx-wind` (rotor bed, its pitch follows his speed), `sfx-rain`, `sfx-thunder-1`, `game-sfx-sparkle`, `sfx-drop-1`, `sfx-land`, `sfx-launch`, `sfx-bump-1`, music `game-music-play` / `game-music-boss`.
- The helicopter is built from shapes in code in the colours of Dot's `game-rescue-heli-back` (white and rescue orange, hoist arm). It moves for real (rotor, tail rotor, nose-down into speed, banking, winch line and basket).
- **Art order to write and send (JUNGLE-ART-1):** a 3D or turnaround reference of the rescue helicopter; jungle canopy textures (top-down canopy, leaf atlas for instanced trees); a flooded stilt house; a jungle camp tent; a real helicopter rotor recording (none in the library; the wind loop stands in, no generated sound).

## Status (honest)
- STARTED 2026-12-24: playable end to end, three stages, title, model, coached, run, check, end card, pause, skip, calm, turbo, paints, map, sounds.
- **Fresh review 1** (`docs/v2-gallery/reviews/jungle-gjungle-rev1.json`, cold play, built none of it): 0 wrong answers; scores 4,4,3,3,4,3,4,4,3 (none below 3); 5 MUSTs, **all 5 fixed** in `0e594b499`: the ridge mirror slip named; flares are places he flies to (red dot on the map, replies locked until he is over it); the coached line uses the winch's own test; touch hints and phone Pause; edge rulers so the axis numbers are always readable. SHOULDs done: the coached glow, dimmed used replies, "That point is" wording, the gap mark, Stage 2 "Find the camps' rule" (no rule written), hover-snap, brighter night, one 0 at the corner.
- **Stakes, after review 1:** the flood rises with each point he finishes (suspense, never a clock: nothing is lost); an optional medicine kit drifts across the valley every half minute or so: fly through it to catch it (the earned turbo now has a purpose); kits caught show on the end card.
- **Fresh review 2** (`docs/v2-gallery/reviews/jungle-gjungle-rev2.json`): 0 wrong answers (33,600 points checked); all 5 review-1 MUSTs fixed; scores 5,4,4,4,4,3,1,4,4 (the 1 was only the mirror miss wording). 3 new MUSTs, **all fixed**: mirror points are shown before he tries one (river and ridge, both before the check) and then coached; the mirror lines use his numbers; the same named mistake on two points sends him back to watch, then coached (TEACH-PRACTICE-DEEPEN). SHOULDs done: keys 1-3 before the flare say so; Stage 3 card names the river and the ridge.
- Still open (SHOULDs): Stage 2 'find' points could ask for far camps; rulers and boards both show sometimes; a marker on the water under the flare; the shared end card says "you did it" after a failed check (ask of the stage owner).
- NOT done: a third cold look at the rev2 fixes (I looked at the Stage 3 card, the "New: the mirror point" model and the coached mirror point at 1366: the line reads "Over the river: across stays −5, up 1 becomes −1."; not yet a phone look of these); a real Chromebook frame rate; Meir's look; `half.js` and the server entry (asks below).

## Asks of shared owners (not edited here)
- **stage.js owner:** `S.finish(stars)` says "you did it" even when the check did not pass (2 of 4): please a "not yet" line for a stage not opened.
- `games/half.js` (owner seat): Jungle Rescue as a second game for g4-math/grid5 (L1), g5-math/cgrid6 (L2), g6-math/quad7 (L3); `?from=lesson&lv=L1` posts `half-done`.
- The server (`TLS.gameAuto`): game id `jungle` must be known to pay; until then the jar says preview.

## Checks run
- 2026-12-24 `node v2/tests/jungle.js` (simulated, SwiftShader): **6 ok, 0 fails**: the bank (2,520 points, every crossing tried: one right each, slips named, miss lines 10 words or fewer); Stage 1 at 1366 (idle and a winch with no flying score nothing, a held arrow flies, the up-first swap is a miss with its why, a fixed miss does not pay, a first-try right does, Pause stops and Go on resumes); Stage 2 (times-done-as-add named); Stage 3 storm (a lost minus named); the lesson run to "Back to the lesson" (posts half-done); 390x844 (card, map and gold button on screen and apart).
- Robot pilot with REAL keys only (arrows, Space, digits), every stage start to end at 1366: Stage 1 214 s (idle 8 s + Space = 0; one deliberate swap miss; check 4 of 4; passed; third turbo tank + green paint), Stage 2 161 s (check 3 of 4; gold paint), Stage 3 224 s (storm, wind; check 4 of 4; Rescue Master wings). No page errors. The robot found a double-answer bug (a second Space in the moment after a right answer skipped a point): fixed (`it.done`).
- Looked at (scale 1): title over the live valley, the model, the coached step, Stage 1 run, a miss, Stage 2 camps with the rule table, Stage 3 storm with the searchlight. Software GL runs about 20 fps here with quality dropped to 0; not a Chromebook measure.
