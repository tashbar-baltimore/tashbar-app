# G-E1X: The Harbour Pilot (design, Games Sprint 1.3)

**Board row:** G-E1X ("The Sky Bridges, regions 2-3": Grades 5-8 fact gaps). Built as its own game, not a second skin on the Sky Bridges (master prompt 3b).
**One line:** he pilots a small cargo boat through a busy harbour to make the Erev Shabbos delivery; every right number is a channel he calls, and the boat surges through that gate.

## Skills (ids) and what the game may master
| Chapter (place) | Facts | Skill id | Masters? |
|---|---|---|---|
| 1 The Inner Harbour | 2-digit mental add and subtract (63 + 29, 81 - 47) | evidence under MATH.OPS.L05.03 | no (the lesson owns it) |
| 2 The Crane Docks | × and ÷ by 10, 100, 1000 (whole numbers, then decimals: 4.7 × 100) | MATH.PV.L06.01 | yes (PV is a GAME unit) |
| 3 The Ice Channel | integer add and subtract (-7 + 3, 4 - 9), sea level is 0 | MATH.NUM.L07.01 | yes (NUM is a GAME unit) |
| 4 The Tide Gauge | fraction, decimal, percent facts (3/4 = 0.75 = 75%) | evidence under MATH.FRAC.L05.04 and MATH.FRAC.L06.02 | no (FRAC is BOTH) |
| Boss: The Storm Crossing | all four, mixed, at speed | (chapter boss) | |

## The mechanic: the answer IS the move
- The boat sits at a gate of floating buoys. The fact is painted on the harbour master's board; he types the number on the core's pad.
- A right number is the channel he calls: the buoy with that number lights, and the boat surges through it to the next gate (instant wake, spray, a horn tone).
- A wrong number: the boat noses up to that buoy and stops gently. Then the miss picture shows for 2 seconds: a number line for integers, place-value columns for ×10, a 10-by-10 grid for percent. The item comes back 3 and 8 items later. No damage, no money lost, never the word "wrong".
- Streaks: 5 right in a row raises the sail (more speed); 10 in a row earns a horn salute from the shore.

## How it differs from every live game
- **Kind of play:** steering a boat through gates, not building or crossing a bridge.
- **Setting:** a harbour town with docks, cranes, ice floes and a lighthouse, not a mountain trail.
- **Story shape:** a delivery to make in time (the challah flour, the wine and the fish must reach the shul before candle lighting), not a climb to the top.
- **Goal:** each run delivers one crate. Each chapter opens a new dock. The whole game: every dock in the harbour is stocked for Shabbos.

## Chapters and their new twist (it grows)
1. **Inner Harbour (learn the rules):** calm water, wide gates, the harbour master calls each fact.
2. **Crane Docks:** the crane loads crates in tens, hundreds and thousands. The new twist: the crate size (×10, ×100) is shown on the hook, so he must read the place before he answers.
3. **Ice Channel:** the depth gauge goes below 0. The new twist: ice floes block the left or right half of the gate, so the sign matters (a positive answer goes to the right half, a negative one to the left).
4. **Tide Gauge:** the tide rises and falls as a fraction, a decimal and a percent. The new twist: two buoys show the same value in different forms, and either one is right. The core still takes one typed number; the item asks for the form the gauge shows.
5. **Boss, the Storm Crossing:** 20 mixed facts at speed, with wind, at the round's target. Winning lights the lighthouse.

## One round, second by second
1. A 1-second rise as the boat leaves the dock.
2. The fact appears (with read-aloud). He types it.
3. Within 100 ms the boat surges or stops.
4. Repeat 20 to 30 times.
5. The end card shows crates delivered, three stars (right, fast, no help) and his best.

Expected pace: 12+ answers a minute in chapters 1-3, and 8-10 in chapter 4.

## Difficulty, help and pay
- **Difficulty:** the core's picker. About 85% right; harder items as his streak holds, easier ones after two misses.
- **Push mode:** a faster target and more gates per run.
- **Help:** every item has a "How to do it" box with 2-3 steps and an example on other numbers.
- **Pay and mastery:** only the server's rules (CORE-API).

## Flat version and speed
- **Flat version:** the same harbour as a 2D side view; the boat slides gate to gate. Reduce-motion has no spray or camera moves.
- **3D:** the shared kit (G-3D) once it is live. Until then the flat harbour is the game, and the 3D world plugs in later.

## Build order
1. Server levels and answer check, with tests for every item kind (`src/GameHarbour.js`, `tests/lib/games.js`).
2. The flat harbour world on the core (`src/GameHarbourUI.html`). First playable.
3. Chapter twists 2-4, the boss, the story moments.
4. 3D on the G-3D kit.
