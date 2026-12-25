# Valley Flight: game-depth plan (HoS directive 2026-12-25; GAME-FEATURE-CATALOG.md, GAME-DEPTH-AUDIT.md)
Owner G-FLIGHT, session_0185JPkz9NQxTgRGsGV4c2vT. Baseline: R5 `e2c699954` (on the accepted R4 proof `634b0f745`, which stays frozen). Built on top, private, no deploy.

## Baseline audit (builder's own, from code and my last full plays; a fresh cold play is still needed)
0 absent / 1 exists but clumsy / 2 compelling and tested.
- Skill as a playable action: **2**. He flies the plane and drops on a crossing; sandbags close the island; the night boat finds the open way.
- Mission variety: **2**. Day point drops (chapter 1), shape fields (chapters 2-3), and the flood: rooftops, the island, the night boat.
- Input and movement: **1-2**. Free flight with keys and touch, pause, 44 px buttons.
- Art and readability: **1**. Approved models and boards over the water.
- Sound and chizuk: **1**.
- Progression and replay: **1**. Levels and a saved count (`P.saved`), but nothing he saves shows anywhere, and no tool is earned.
- Accessibility: **1-2**.
- Chromebook performance: **not measured** (pending a real device).

## What is missing (audit: "regional flood maps, readable conditions, changing weather and real consequence (saved groups), collected rescue equipment")
1. What he saves changes nothing in the world.
2. Every action is the same: fly, then drop on a point.
3. The water never rises because of anything he does or predicts.

## Chosen catalog IDs (8) and why
- **037 build-and-test + 005 measurement: the rope (new action 1).** Two roofs stand on one row or one column. He sets the rope length on the reel (fewer, more; keys, touch, number keys) to the distance between them (the difference of the across, or of the up, numbers), then fires it. Too short falls into the water; too long sags into the water; both are shown, and the miss card names the two numbers. Right: the rope holds and the boys cross. Skill: distance on a grid line (5.G.2).
- **026 responsive scenery + 028 weather + 045 safe hazard: the river gauge (new action 2).** Buoys show the water height at hours 0, 1 and 2 as points (hour, height). He drops the buoy for hour 3 (the rule adds the same amount each hour), then builds the levee to the hour-4 height. The rain comes, the water rises to the true height, and the levee holds or spills (shown; he rebuilds it; no credit is lost or given for the rebuild). Skill: a number pattern as ordered pairs on the grid (5.OA.3 with 5.G.2).
- **054 earned equipment.** The rope reel is earned at the end of The rooftops and used from then on. It changes what he can do: the boat is no longer the only way to a stranded roof.
- **057 visible hub + 036 rescue.** The boys he saves stand on the shelter hill by the shul, and stay there between visits (local, from `P.saved`; no money, no server write).
- **063 missed-skill revisit + 065 teaching interruption.** Kept from the current game: the same slip twice gives "Show me how", and a missed kind comes back as a new example.
- **Rejected as noise for this game:** turbo, rivals, cosmetics, a timed challenge, daily rotation.

## Three mission states after this layer
1. **Rooftops by day:** drop the raft on the right roof.
2. **The island:** drop sandbags to close the shape.
3. **The rising river (new):** read the gauge, build the levee, then rope the stranded roofs before the water comes.
The night boat stays as the climb.

## Order of work (push after each)
1. The rope: a new kind `rope` in R3 and the new level. Bank checks (one right length; too short and too long named).
2. The river gauge and levee: new level R4 "The rising river" (chapter 4 becomes 4 levels), with water that rises from his own prediction.
3. The shelter hill: the boys he saved, on the hill, kept between visits.
4. The proof in the audit's standard form, at 1366 and 390, with a full play and a deliberate miss, pause and idle. Chromebook frames/s stay "pending" until a real device is used.

Art: only approved library models (boy, house-2, boat-3, sandbag, crate, shul-2). Any new need goes into the art queue, not drawn in code.

## Progress
### Step 1, the rope: built (see the commit after a777a63be)
- **Bank:** new kind `rope` in R3 (12 of its 24 turns; the night boat's route turns stay). Two roofs on one road, 2-5 apart. Any length 1-10 can be fired; only the distance holds. Misses are named: "Too short. 6 take away 3 is 3.", "Too long. ...", and "Count the jumps, not the posts: 3." for one too many.
- **Controls:** the reel has − and + (56 px), the length in big numbers, and Fire (the one gold button). Keys: 1-9 and 0 (10), − and +, arrow up and down, Enter or Space to fire. On a wide screen it sits bottom right, clear of the farm. On a phone it sits under the card, so the camera keeps the whole grid and its numbers below it (the first try covered the bottom rows; fixed).
- **World:** the rope flies out from one roof. Right: it holds roof to roof and the boy slides across, and it counts a family. Too short: its end drops into the water. Too long: it reaches past the roof and sags into the water. It is a lit rope, 0.26 m thick, so it shows at night (the first try was too thin to see; fixed).
- **Earned:** The rooftops ends with "Now you have a rope reel." and The night boat starts with "Use your rope too."
- **Checks:** `flight.js`: bank check for rope (one length holds; short, posts and long named; miss lines 10 words or fewer). New play check 2g: at 1366 a number key and Enter, at 390 a touch on − / + and Fire. A short rope falls (the rope is drawn) and the miss card says "Too short" and counts nothing; the right length counts a family; the reel buttons are 44 px or more, on the screen and not covered. I looked at screenshots at both sizes (not stored).


### Step 2, the rising river: built
- **New level R4 "The rising river"** (chapter 4 now has 4 stages; R3 stays the boss). 16 turns, each with two parts.
- **Part 1:** lanterns show the water at three hours as points, for example (4, 0), (5, 2), (6, 4). He drops the lantern for the next hour (7, 6).
- **Part 2:** he builds the wall as high as the water one hour later (8, 8).
- The water goes up 1 or 2 each hour, starting at hour 0 to 4, and is never over 8.
- **Misses are named:** "Hour goes across: 7. Then up." (the swap); "The water goes up again: + 2." (the same height again); "Hour 7 is 7 across." (the wrong hour).
- **World:** his lantern stays. Then the rain comes, the water fills the grid row by row up to his wall of sandbags along that row, and the rows above stay dry; it counts a family.
- **Words:** the start line is "The river is rising! Read the water each hour. Build the wall in time." The done line is "Your walls held the river. The town is dry!" "How to do it" has 4 steps (hour goes across; how much each hour; add it once; once more for the wall).
- **Checks:** bank (one right crossing per part, each miss named, a steady rise, at most 8). New play check 2h at 1366 (mouse) and 390 (touch), tapping the crossings on screen: the same height again shows "goes up again"; the lantern, then "Build the wall", then the water fills to his row and counts a family.

### Step 3, the shelter hill: built
- Every boy he saved (rooftops, the island, the rope, the boat, the river) stands on the open slope in front of the houses by the shul, facing the farm. At most 30 are drawn; the newest one waves.
- The count stays on this computer between visits (`P.saved`, local only; no money, no server write).
- **Check:** in 2h, the hill shows every boy saved, and still does after a reload.

### Test fixes on the way (my own test, nothing weakened)
- 2e played on to a route turn (R3 now mixes in the rope).
- The storm radio check calls the radio and reads it in one step: a cloud bump's own line could come in between and make it fail at random.
- After a reload, the test waits for the game before reading it.

## Proof in the audit's standard form (G-FLIGHT depth, private)
- **Game / skill / learner:** Valley Flight, MATH.GEO.L05.03 (grid5) and L05.02 (shp5), Grades 4-5.
- **Owner + SHA:** 03, exact `fa495d16c` (`claude/gifted-franklin-3i71t7`); baseline R5 `e2c699954` (on accepted R4 `634b0f745`).
- **Three different interactions:** (1) fly and drop on a crossing (rooftops, the river's lantern and wall); (2) set a length on the reel and fire (the rope); (3) close a shape with sandbags (the island), and turn at the open corner, then say how far (the night boat).
- **Skill does what in the world:** a right rope holds and a boy slides across; a right wall holds the river; a right raft brings the boat. A miss shows what happened (the rope falls or sags; the miss mark on his crossing) with the reason.
- **Catalog IDs:** 037+005, 026+028+045, 054, 057+036, 063/065 kept. Rejected as noise: turbo, rivals, cosmetics, timers, daily rotation.
- **Wrong, help, pause, idle:** unchanged from R4/R5 (same slip twice gives "Show me how"; pause stops world and clock; 30 s idle gives a hint, never credit). New turns use the same judge and the same counts.
- **Keyboard and touch:** rope keys 1-9, 0, − +, arrows up/down, Enter/Space; touch − / + / Fire 50-56 px; crossings by tap.
- **Art and sound:** library only (house-2, boy, crate, lantern-2, boat-3, shul-2) and the existing sounds; nothing new ordered.
- **Chromebook:** not measured; pending a real device. The rope is two cylinders, the river at most 80 flat squares, the hill at most 30 boys.
- **Independent review:** needed. A fresh reviewer plays R3 (rope) and R4 (river) through, with a miss, pause and idle, at 1366 and 390. Review seat REV-G-FLIGHT-DEPTH-1.
- **Run:** full flight.js FAILS 0, OK 15 at `fa495d16c`. Bank mutations: a rope that holds one too long fails ("R3#1 rope: rope lengths 4 hold (want 3)"); a wall at the lantern's height fails ("R4#0 gauge part 2: right 7,6 (want 7,8)").
- **Patch:** `FLIGHT-DEPTH-1.patch` = diff e2c699954..fa495d16c (game and test only).
