# G-HOVER-FLIGHT: the Hover Run's free flight (lab/race6)

| Field | Value |
|---|---|
| Seat (MONDAY.md) / session | G-HOVER-FLIGHT / session_011zsETJC3tuAekwkzAKgd6V (claimed 2026-12-23 06:14 UTC) |
| Work branch | `claude/peaceful-goodall-00zdaj`, also pushed into `claude/v2-all` (board look link) |
| HoS ask, his words | Meir 2026-12-22 9:46 PM P2: "free flight over forests, ocean cliffs and mountain passes (up/down and side steering), clear answer rings (some fiery), safe near misses, depth, humor, suspense; Dot's art; keep the downhill flight and the math." 11:32 PM fix 3: varied landscape and meaningful features, keep race5's controls and academic loop. |
| Files I own | `v2/app/lab/race6/index.html`, `v2/app/lab/race6/flight-look.js`, `docs/art-orders/HOVER-ART-5.md`, this file |
| Shared file changed (opt-in only) | `v2/app/stage/race-loop.js`: `o.flight`, `o.heights`, `o.portals.fiery`, `o.onNear`. With none of them set, race5 and the Downhill Run run exactly as before (every new line is behind `FL` or the new options). |
| Look link | https://tashbar-learning-v2--board-att1d7su.web.app/lab/race6/ (board channel, rebuilt from claude/v2-all every 30 min) |

## What it is (proof 6)
- **He flies:** ← → steer, ↑ climb, ↓ dive. Phone: hold a side to steer, the top of the screen climbs, the bottom dives (a held finger can slide).
- **Real flight:** a dive trades height for speed, a climb costs speed (`o.flight.trade`); the early-answer turbo stays. A bend still pushes him (gentler bends than race5).
- **Rings at sides AND heights:** each gate stands its three rings in a new side spread and a new height shape (one high, one low, one between, order changing), always 1.8 over the land. The answer bar at the bottom keeps left / middle / right and shows ▲ or ▼ when a ring is above or below him.
- **One route, three lands + the finish:** pine FOREST (skim the treetops), OCEAN CLIFFS (open sea, Dot's far headlands, a cliff wall, sea rocks in his path, spray when he flies low), MOUNTAIN PASS (walls close in, snowy pines, two ridges to climb over, "Ridge ahead: climb!", an eagle crossing), the VILLAGE (houses, the finish gateway, the shul beyond).
- **Safe near misses:** treetops, sea rocks and ridges are a floor: he is lifted on a cushion of air with a short sound and a varied line ("Close one!", "Treetop shave!", at most one line every 5 s). Never a crash, never a lost answer, no penalty.
- **Fiery rings:** after two early right answers in a row the next rings burn orange (turbo rings).
- **Medals (earned by how he flies, never bought, saved with the hangar):** Wave Skimmer (4 s low over the sea), Treetop Ace (10 close calls), Ridge Climber (both ridges without a bump), Sharp Eye (5 turbos in a row). The end screen shows all four (earned, New!, or how to earn); close calls counted. Varied praise lines for a right answer and a turbo.
- **Pilots look forward:** Dot's HOVER-ART-4 rear views placed in race6 (rescue-back-r3, falcon-back-r3, skybolt-back-r2); race5 is COORD's.
- **Kept from race5:** CARTBANK facts and look-alikes, CARTBANK.judge as the only rule, a miss comes back 3 questions later with the why line, the card with the voice once + speaker button, the fluent lane (now: two early right answers; gap 110 m), the hangar (same 'hover-hangar' save), Race again.

## Measured (robot `r6bot.js` on the built site, software graphics in a container, NOT a Chromebook)
- Fluent (early right answers): 20 of 20, 104 s, about 11.5 facts a minute, at 1366 and 390. Steady (late answers): 16 of 16, 125 s, about 7.7 a minute. No page errors at either size.
- Phone end screen: Race again at 734-792 of 844 px (no scroll). race5 replayed after the race-loop change: 7 of 7 gates, no errors (unchanged).
- Near misses per race: 13 to 23 for the robot (it flies 2.5 over the land and does not look ahead at treetops).

## Next (exact)
1. Done: HOVER-ART-4 placed in race6.
2. HOVER-ART-5 (coast sky, sea-cliff texture, sea stack): send to Dot; place when READY.
3. A person look at 1366 and 390 on the look link; a real Chromebook frame-rate run (meter bottom right).
4. Medals for newly mastered facts; the server save of the hangar (with Meir).
