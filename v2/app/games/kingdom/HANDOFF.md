# Kingdom Defense — HANDOFF (seat ADV-KINGDOM)

- **Seat:** session_013cXNjcWtSdwoUcTKJdD8a4 (claimed 2026-12-25 UTC; lock `claude/claim-adv-kingdom`; work branch `claude/relaxed-gates-aphju9`). Board row: `docs/v2-all/MONDAY.md` ADV-KINGDOM, `docs/v2-all/program/monday.json`.
- **What Meir asked (GAMES-2-REBUILD.md, adventure #19):** "Kingdom Defense: Construction/strategy: defend community from storms/floods and fantastical obstacles by calculating repairs; no weapon-specific features." Plus the DEC25 depth directive (MONDAY 08:15–08:23 ET): not a flat quiz reskin; 6–10 catalog features across 4+ categories, at least 2 new skill actions, three different mission states, replay, honest credit.
- **Skill:** Grade 3 area and perimeter. `g3-math/meas3a` ("I can find the area: rows times mats in a row", plus a missing side) shows "Coming soon" today because Sky Bridges has no AR level yet; `g3-math/per3` (perimeter). Builds on times4 (facts to 10 × 10). Grade 3 standards 3.MD.5–8, including L-shapes split into rectangles (3.MD.7d) and perimeter of rectilinear shapes (3.MD.8).
- **Not wired into `v2/app/games/half.js` yet:** which game is meas3a / per3's second half is COORD's call (G-SKY owns that row). A one-line HALF.map change and the money id line below are ready to hand over.

## Baseline → this build
Baseline: nothing (adventure #19 had no seat, no code). The audit lists it under "lack verified distinct current proof".

## The game (one page)
A storm is coming to a valley village (houses, the shul on the hill, pines, cobbled roads, a stream with two floodgates). He drives the repair cart (gas, brake, steer; a compass points to the nearest job) to each glowing job. The math IS the build:
1. **The roof (area).** A shed with no roof; the lengths are marked. He types how many square boards to load (one board = 1 square foot). The boards go down row by row from what he loaded ("Row 2: 8 boards"). Too few: the empty squares glow red (a hole). Too many: the extra boards pile on the grass.
2. **The sandbag wall (perimeter).** A garden by the stream; one bag per foot of edge. He loads the bags, then *drives the cart round the edge*: a bag drops on each foot he passes. Too few: the cart runs empty and the gap glows red. Too many: all the way round with bags left over (a pile).
3. **The floodgate (a missing side).** "54 boards fill the gate. They stack 6 high. How wide?" As he sets the number the plank stretches and the stone posts slide to its ends; then the boards stack row by row. Too narrow: boards left in the pile. Too wide: a gap in the top row.

After each wave of three jobs **the storm comes** (darker sky, rain, wind, thunder, the stream rising); the camera visits each thing he built, it holds ("The roof is dry!"), and its lantern lights. Nothing runs on a clock: the storm comes only when the jobs are done.

**Three nights**, each a different place in the skill: Night 1 · Grey Clouds (small; the board lines drawn on the roof; all four garden sides marked; "Watch me" first: Reb Yona the builder does one of each, unpaid, step by step); Night 2 · The Wind (bigger; only two sides marked: opposite sides match); Night 3 · The Big Storm (L-shaped roofs and gardens: split into two boxes; add all six sides; gates to 9 × 9). Night 2 opens with 2 stars on Night 1, Night 3 with 2 stars on Night 2.

**A miss:** the world shows it first (hole, pile, gap), then one line names the real slip ("You added. 3 rows of 4 is times.", "That is the inside. Bags go round the edge.", "You took away. Think: 6 times what is 54?"), "How to do it" shows the steps, and he does the same job again (practice, unpaid). The same slip twice opens the steps by itself. **Every kind he missed comes back** after the second storm with new numbers ("Once more").

**Replay and earned gear (changes play, not a menu icon):** 2 stars on Night 1 earns **Fast wheels** (the cart's top speed goes from 8 to 11); 2 stars on Night 2 earns the **Cart lantern** (a real light on the cart that lights the road in the Night 3 storm). Every run deals new numbers; the title village keeps the lanterns he lit.

Money: `STAGE.right` / `STAGE.wrong` only (one right per first-try job). Game id `kingdom` is **not yet** in `src/V2Money.js`'s game list, so the jar shows "preview" until COORD adds `'kingdom'` there (one word, line 46, and `kingdom: 'Kingdom Defense'` on line 176), as was done for `canyon`.

## Catalog features chosen (GAME-FEATURE-CATALOG.md) and why
| ID | Feature | In the game |
|---|---|---|
| 001 | Physical number building | boards and bags are real counted objects; the rows build in front of him |
| 002 | World-linked correctness | the right number closes the roof / rings the garden / shuts the gate; the wrong one leaves a hole, a pile or a gap |
| 005 | Interactive measurement | the floodgate plank stretches foot by foot as he sets it; the posts move to its ends |
| 010 | Multi-step academic strategy | Night 3: split the L, find each box, add (roof); six sides added (wall) |
| 016 / 011 | Free steering, gas and brake | the cart drives anywhere in the village; driving round the garden is the wall build |
| 026 / 028 / 045 | Responsive scenery, weather, safe hazard | each night darker and wetter; the storm, the rising stream; nothing harmful, no weapons |
| 037 | Build-and-test mission | every wave ends with the storm testing the three builds |
| 054 | Earned equipment | Fast wheels, Cart lantern (both change play) |
| 057 | Visible hub restoration | lanterns lit stay lit in the title village |
| 063 / 065 | Missed-skill revisit, adaptive teaching | missed kinds come back with new numbers; the same slip twice opens How to do it |
| 014 / 081 / 082 / 083 | Pause, keys, touch, typed input | P / Esc; arrows / WASD; Steer ◀ ▶, Gas, Brake; type digits or −10 −1 +1 +10, Enter |

Rejected as noise for this genre: rival racers, turbo, combat or "defense" towers (Meir: no weapon-specific features), timers.

## Files
- `v2/app/games/kingdom/` index.html, game.js (the play), world.js (the village), bank.js (the math), kingdom.css, HANDOFF.md.
- `v2/tests/kingdom.js` (below). New library models made in code: `game-sandbag-2`, `game-board-2`, `game-cart-2`, `game-shed-2` (wall / beam / door pieces laid along any outline), `game-floodgate-2` (two posts that slide) in `tools/game-art/models.js`, catalog rows in `art/CATALOG.md`.
- Library art used: game-house-2, game-shul-2, game-pine-2, game-rock-2, game-fern-2, game-lantern-2, game-guide, game-boy, game-plank-2, game-crate-chute-2; textures game-tex-meadow / cobble / trail / water / planks / plaster / dressed-stone / cloth-white; sky game-race-pano-meadow; opening and payoff paintings game-flight-title, dash-w6-sky-1, game-race-pano-meadow; sounds sfx-rain, sfx-thunder-1, game-sfx-wind, game-sfx-water, sfx-place-1/2, sfx-drop-1/2, game-music-kingdom, game-music-boss and the kit's own.

## Checks (how to run)
- `node v2/tests/kingdom.js` (add `SHOTS=<dir>` to save looks). Last run on this branch: **6 ok, 0 fails**:
  - bank: 10,800 jobs (600 deals × 3 nights): every area / perimeter / missing side true, every How to do it sum true, every slip a real wrong number, every miss line 10 words or fewer, answers ≤ 100;
  - idle 90 s: no pay, no job opened, nothing done, no storm by the clock;
  - pause stops the cart with gas held;
  - Night 1 played by a robot with the real keys (arrows to drive and to drive round the garden, digits and Enter): 3 Watch me unpaid; roof too few (hole) and wall too many (pile) named with the bank's line, How to do it, retried unpaid; both kinds came back; 2 storms, 6 lanterns; pay = 3 first tries; payoff, end card;
  - Night 3 all right: 6 jobs (4 with a corner cut out), 3 stars;
  - 390 × 844 touch: Steer, Gas, Brake, the panel and its buttons on screen, nothing wider.
- Looked at as a boy (scratch screenshots, not stored): title, drive, roof job, the hole on a miss, How to do it, laying sandbags, the L-shaped shed, the floodgate, phone job.

## Status
Proof 1 at `442dbea35` (posted on MONDAY DEC25; seat REV-ADV-KINGDOM FREE). That commit added: shed walls laid from the shed kit along the outline (L-sheds match the L-roof), the gate plank stretching live as he sets the dial, and the storm opening on a sky-wide shot (rain streaks, the stream rising inland) before it visits each build.

## REV-ADV-KINGDOM fixes (review of 442dbea35: PASSED with 1 MUST, 5 SHOULD)
- MUST (390) fixed: on a phone the jobs line sits under the night name, full width; it no longer wraps into a narrow column over the compass label.
- SHOULD 1 fixed: the compass never points through a house: when the straight way is blocked within 24 m it turns to the nearest clear way.
- SHOULD 2 fixed: on Night 1 each Watch me is followed at once by his own job of the same kind at the same place (new numbers), so his first own number comes in the first minute, not after the storm.
- SHOULD 3 fixed: on a phone the Watch me panel is one line while Reb Yona's cart drives round the garden, so the bags show.
- SHOULD 4 fixed: the first opening scene and the payoff show this village itself (a picture taken from the game's own 3D world: the stream, the houses, the hills), not the farm painting with an airplane.
- SHOULD 5 fixed: the top of the sky picture fades into the sky colour; no hard line on the title.

## Next (exact)
1. A NEW fresh independent reviewer (not this session, not the REV-ADV-KINGDOM reviewer): REV-ADV-KINGDOM-2 at the new exact SHA: check the 6 fixes at 1366 and 390.
2. COORD: add `kingdom` to `src/V2Money.js` (see above) and decide the HALF.map line for meas3a / per3 (suggested: `'g3-math/meas3a': { game: 'kingdom', name: 'Kingdom Defense', skill: 'MATH.MEAS.L05.02', does: 'load the boards a roof needs, and stretch the gate to the missing side' }`, and per3 'ring the garden with sandbags').
3. Art order (not blocking; written, not yet sent): 2 paintings for the opening (the storm over the stream; scene 1 and the payoff now show the game's own village), and a recorded cart-wheels-on-cobbles loop. Until then library landscapes stand in.

## Open problems
- Real Chromebook frame rate not measured (emulator only). About 90 pines, 30 rocks, 60 ferns instanced; houses and sites are plain meshes.
- The storm does not yet test a wrong build (every build is right before the storm comes, by design: the miss is shown at once).
