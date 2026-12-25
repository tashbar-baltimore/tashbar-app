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
- **Next:** step 2, the river gauge and levee (new level R4).
