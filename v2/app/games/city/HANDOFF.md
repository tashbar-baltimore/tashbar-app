# City Rescue — HANDOFF (seat ADV-CITY)

- **Seat:** session_01MRZDZKboirjkST1PMyDqfu (claimed 2026-12-25 UTC; lock `claude/claim-adv-city`; work branch `claude/sweet-hopper-nqrac6`). Board row: `docs/v2-all/MONDAY.md` ADV-CITY.
- **What Meir asked (GAMES-2-REBUILD.md, adventure #11, City Rescue):** a real city adventure where the skill is the move. This seat matched it to Grade 6 ratios, unit rates and map scale (g6-math, the ratio rungs): a storm night in a city; he drives the rescue truck, and every rescue needs the math.
- **Not wired yet:** `games/half.js` HALF.map is not edited (COORD / G-SKY place a game on its lessons). `src/V2Money.js` knows the id `city` (GAMES list + name), so the server can pay it at game rates once it is wired.

## The game (one page)
- He drives a red rescue truck (gas, brake/reverse, steer; Shift = crawl for exact stops; on a phone: ◀ ▶ Brake Gas) through a top-down city of blocks, lots, brick shops with lit windows, trees, parked cars and water.
- Three districts, 6 calls each (18): **Hydrant Row** (snow, dark), **The Shelter Depot** (rain), **Harbor Low Streets** (dawn, flooded harbour row). Each district's street lights come back on when he finishes it; the title hub shows the three districts lit or dark.
- Four kinds of call, each a real move:
  1. **Map scale (hydrant):** "Hydrant: 300 m past the corner. 1 cm = 50 m." A cm ruler is painted along the street; the camera pulls back to show the whole ruler; he drives and stops the truck on the mark (6 cm), then Hook up. Stopping on 300 ÷ 100 or the 1-cm-off mark is named ("You used 1 cm = 100 m ...").
  2. **Ratio load (depot):** a recipe per pallet (2 lanterns : 6 batteries). He drives into the loading bay, a ratio table opens (Find 1 pallet, + a column), types how many to load, and the crane loads the pallets onto the truck; he drives them to the shelter and unloads. Adding instead of multiplying, and flipping the ratio, are named.
  3. **Fastest road (fork):** three roads, each "m in min"; he steers into the one with the best unit rate. The best is never the most meters or the fewest minutes. A wrong road is flooded: deep water slows the truck (unless he earned the high wheels).
  4. **Pump (cellar):** "200 gallons in 4 min. The cellar: 350 gallons." He sets the minutes and runs the pump; the water drains on screen.
- **Watch me** (call 1, the truck drives itself, unpaid), **Together** (call 2, unpaid), then 16 alone. A miss: the lesson's teaching (GKIT.miss / sameTwice → sendBack); the call comes back once at the end of the district, unpaid.
- First-try right = one **siren boost** (up to 3), fired when he chooses (T / Siren), refused near any place he must decide.
- **Earned gear:** high wheels (4+ first tries in district 1: flooded streets no longer slow him), the ladder (3 stars), the gold truck (Captain, 3 stars). Gear log on the title.
- **Missions:** Rookie (whole-number ratios, per-cm scales) and Captain (scales like "2 cm = 150 m", larger loads). Stars on first tries (≥10 = 3, ≥7 = 2).
- Pause (P / Esc / button), Calm mode (no rain/snow, softer light), keyboard and touch, adaptive quality (light layer at half resolution, capped particles).

## Catalog features used (GAME-FEATURE-CATALOG.md)
005 interactive measurement (ruler stop) · 014 pause · 016 free steering · 018 camera pull-back · 026 responsive scenery (water drains, lights on, fire out) · 028 weather per district · 033 branching roads · 038 resource load by ratio · 053 boost timing · 054 earned equipment · 057 hub restoration (district lights) · 063 missed-call revisit · 081/082 keyboard/touch · 086 calm.

## Files
- `v2/app/games/city/index.html`, `city.css` — page and layout (phone media query).
- `bank.js` — `window.CITYBANK`: missions, `deal` (3 districts × 6), `judge` (names slips), `howTo`, `watch`.
- `world.js` — `window.CITYWORLD.create(canvas)`: the city, truck physics, water, weather, particles, light layer, camera.
- `game.js` — the play: title hub, opening, calls, panels, misses, legs, payoff, end card (`half-done` back to the lesson), test hooks `window.__city`.
- `v2/tests/city.js` — bank checks (800 deals) and real-browser play at 1366 (real keys, full shift with three wrong answers) and 390 touch.

## Art
- Library only: `core-c45-p-snow`, `g7-essay-storm-branch`, `baltimore-map-with-key` (opening), `bake-shabbos-street` (payoff); library sounds named in game.js (no new sounds).
- The city and truck are drawn in code (canvas). **Art wanted later** (order when capacity returns, not sent): a top-down rescue truck sprite set (red, gold), top-down city tiles (roof, street, water), a siren sound.

## Proof (this seat, builder = B)
- `bash docs/v2-all/program/lane-checkout.sh --run ~/job v2/tests/city.js` → FAILS 0, OKS 13 at the newest commit on `claude/sweet-hopper-nqrac6` (bank 14,400 questions; idle 40 s pays nothing; pause freezes; full real-keys shift through 3 districts with 3 wrong answers named; boost refused on the ruler; each call judged once; first-try count = alone first-try rights; end card; phone fit and drive).
- Measured on the bot shift: about 5 real decisions a minute, a shift of 6.5–10 minutes, 8–19 s per call. No Chromebook FPS yet.
- Fixed in this seat after metrics: a load answer could be judged and paid again while the crane worked (Load reappeared); now one judgment per call (`it.paidOnce`), tested.
- Independent cold review: see the reviews line in MONDAY.md ADV-CITY (fresh reviewer, scores and MUST fixes).

## Next step
1. Apply any MUST/SHOULD left from the independent review (MONDAY row lists them).
2. COORD / G-SKY: wire `city` into HALF.map on the g6 ratio rungs (not this seat's file).
3. A Chromebook FPS check and a struggling cold play by a seat that built none of it.
