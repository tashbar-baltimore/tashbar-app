# HANDOFF: Jungle Rescue (seat ADV-JUNGLE, adventure #2 of Meir's 20)

Seat: session_011zsETHmABJJzRRh41fRmMB, claimed 2026-12-24 07:00 UTC. Lock `claude/claim-adv-jungle`, work branch `claude/youthful-bohr-1j4d84` (from `claude/v2-all` f18b25a2f).
Ask, Meir's words (GAMES-2-REBUILD.md, Dec24 00:51 ET): "Jungle Rescue | Flight: helicopter rescue, storms, waterfalls, coordinate navigation/supply calculations; safely fictional, no weapon mechanics." And 00:52: "an actual moving world with cinematic depth ... camera follows and reacts ... The game should look exciting before the first academic question."
Before: nothing (a new game). It reuses the 2.0 parts that work: three.js and the GFX kit (quality, chase camera, pooled sparks, pinned labels, frame meter), the stage (money only from the server, streak, chizuk, mute), the game kit (opening, miss bar, payoff), Dot's library art.

## The game loop (one page)
- **Goal:** a camp group is lost in the jungle after a night of rain; fly the rescue helicopter, find every hiker, supply every camp, beat the storm.
- **First 30 seconds:** the helicopter hovers over a flood meadow with a survey grid; the radio gives a point. Trainee: the helicopter flies the first point itself ("Start at the corner. Across first: 3. Then up: 5."), then he lowers the hoist and a boy rides up the line.
- **The move is the skill:**
  - Stage 1 FIND (the flood meadow): fly across, then up, to (x, y); slow down; lower the hoist on that crossing. A swapped point brings the basket up empty: "Swapped! Across 3 first, then up 5."
  - Stage 2 SUPPLY (the waterfall gorge): he flies up the river (cruise; Gas faster, Brake slows to think). Each camp asks for equal groups ("3 lamps, 10 batteries each"); three drop rings carry amounts; he flies through the right one and the crate parachutes to the camp, whose people cheer. Eagles cross the gorge, two fallen trees lie across it (climb over). A ring passed without steering is not an answer (it comes back).
  - Climb the waterfall (the helicopter rises with the land through the mist); the storm rolls in.
  - Stage 3 STORM (the ridge): rain, lightning, wind that pushes the helicopter; the clue moves from a camp ("They left the camp at (2, 3). They went 4 across, 2 up."); he works out the point, flies there and holds the hoist steady in the wind.
- **5-minute session:** 4 rescues + 6 drops + 2-3 storm rescues, about 4-6 minutes. Turbo banks one charge per first-try right (up to 3); he fires it when he wants (T / Turbo). Pause any time (P / Esc / button): nothing moves.
- **Long term:** three missions on the same valley that truly change the play: Trainee (Grades 3-4: the position read-out, facts of 2, 5, 10, one-way moves), Pilot (Grades 4-5: no read-out, facts of 3, 4, 6 and sharing, moves across and up, a breeze), Captain (Grades 5-6: the grid numbered every 2, facts 6-9, two-step supply with spares, moves back as well as across, strong wind). Stars per mission, gold pilot wings for 3 stars, a running count of hikers rescued.

## Controls (Meir 2:47 PM ET)
Space = hold to fly forward (gas), release = hover (stages 1 and 3) or cruise (stage 2); B / Shift / X = brake (and back up slowly); arrows or A D = slide; arrows or W S = up and down; H / Enter = hoist; T = turbo; 1 2 3 = steer to a drop ring (or tap its number); P / Esc = pause. Touch: a stick (slide and climb), Gas and Brake (hold), Turbo, Hoist.

## Files
- `v2/app/games/jungle/index.html`, `jungle.css`, `bank.js` (the math: deal, judge, miss lines, How to do it), `world.js` (the valley, grids, river, waterfall, storm), `game.js` (flight, stages, hoist, rings, HUD, pause, end).
- New library models (made in code like `game-pine-2`, painted with library textures): `art/models/game-jungle-tree-2.glb`, `game-palm-2.glb`, `game-fern-2.glb` (tools/game-art/models.js).
- Server: `src/V2Money.js` GAMES gets `jungle` (so a signed-in boy's rounds pay; the server sets every amount).
- Test: `v2/tests/jungle.js`.

## Status
See the board row ADV-JUNGLE in `docs/v2-all/MONDAY.md` and the evidence section below.
