# Every 2.0 lesson's second half is a game: what is matched, what is missing (check of 2026-12-20)

**What the HoS asked, in his words (2026-12-20):** "we need all the games to obviously match the curriculum ... Make sure that all the games are being pointed in the right direction and are taking the place of the second half of the curriculum." Earlier (2026-12-15): "What needs to be learned is learned through a lesson, and then everything else is played through a game."

**The rule for every 2.0 builder:**
1. Every 2.0 lesson ends by opening its game level: the lesson teaches and checks, and the game is the practice. The one list is `v2/app/games/half.js` (HALF.map) on `claude/v2-all`; `node v2/tests/half.js` checks it.
2. **The game level practices exactly that lesson's skill and numbers, and the move in the game IS the skill** (cut the cake into fourths, load the tens, plot the point). Answering a quiz card to cross a bridge is not enough for a skill that has its own picture: shapes, the grid, graphs, measuring, time, decimals on a number line.
3. Whoever builds a lesson adds its line to HALF.map in the same commit, or writes in the lesson's card which game will take it and who is building it. Whoever builds a game level names the lesson it follows.
4. Re-run this check (the half.js test plus a count by subject) after every big batch, and update this page.

## Where it stands (built 2.0 lessons on `claude/v2-all`, 2026-12-20)

| Subject | Lessons built | Open their game | The game | Missing |
|---|---|---|---|---|
| Math K-8 | 196 | 176 | Builders' Yard 61 (counting, place value, adding, multiplying, dividing), Sky Bridges 80 (facts, Grades 6-8 rules), Market Street 15 (money, time, length, graphs), Bakery 7 (fractions), K Numbers and K Shapes 13 | 20: fractions Grades 4-5 (afr5, efr5, mix5, dfr6, mfr6, ufr6) wait for Bakery levels; decimals (dec3, dec5, adec5, mdec6, dec7, fdp7, dec8) wait for The Harbour Pilot (seat M6, building); shapes and the grid (shp5, grid5, geo3) have no game; g0 miss and more; g1 unit1, unit2 |
| Word Study Levels 1, 2, 4, 5 (no Level 3 built yet) | 107 | 102 | Snowline | Level 2 units 26-30 |
| Word Study Levels 6-7 | 30 | 0 | Snowline, "Coming soon" | all 30 (seat WS7 is free) |
| Grammar Levels 2-6 | 215 | 115 | Switch Yard 91, Case Files 24 | 100: Level 3 lessons 41-72 (23), Level 4 (13), Level 5 (25), Level 6 (39) |
| Reading Levels 1-6 | 26 | 19 | The Word Tower (key words, "guide the boat") | r1-1, r1-2, r1-3, r3-6 to r3-9 |
| Kodesh, Writing | none built in 2.0 yet | | | |

Games in 2.0 that no lesson opens yet: **Midbar Dash** (kriyah; waits for the 2.0 kriyah lessons) and **Quiz Show**.

## Matches that are there but are not the right kind of game
The Sky Bridges is a facts game: he answers and the bridge grows. It is the second half of about 25 lessons whose skill is a picture, not a fact, so the move is not the skill:
- **Shapes, angles, area, volume:** g3 per3, meas3a; g4 area5, ang5; g6 area7, vol7, quad7; g7 circ8, geo8; g8 tran9, ang9, vol9, pyth9.
- **Graphs, data, chance:** g4 plot5; g6 stat7, prob7; g8 data9, table9.
- **Time and units:** g3 time3, unit3; g4 unit5.

These move to new games when they are built: a **shapes and grid game (C-GEO)** and a **measurement game (C-MEAS)**. Until then they stay on The Sky Bridges, so no lesson is left without practice.

## What is broken today (`node v2/tests/half.js`, 2 fails)
1. Switch Yard rung A1 (LANG.GRAM.L03.05) is ready and its lesson grammar/g3-66 is built, but HALF.map does not name it.
2. A missed SHOW ME on g2-math/pv1 shows "Learn it again" while the test still expects Finish. Either the test is changed to the new rule (the same mistake twice sends him back to the teaching) or the lesson is fixed. The owner of the handoff (B3) decides which.

## Who closes each gap
| Gap | Who |
|---|---|
| Fractions Grades 4-5 in The Bakery | seat M5 |
| Decimals, in The Harbour Pilot | seat M6 |
| Shapes, grid, graphs, measuring (and moving the 25 Sky Bridges lessons above) | new rows C-GEO and C-MEAS (open) |
| Times facts focus game, math ski race | new rows C-FOCUS and C-SKI (open) |
| Word Study Levels 6-7 and Level 2 units 26-30 in Snowline | seat WS7 (open) |
| Grammar Levels 3-6, 100 lessons, in The Switch Yard and The Case Files | Switch Yard and Case Files owners (both quiet since 12-18: take over) |
| Reading r1 and r3-6 to r3-9 in The Word Tower | Word Tower owner (paused, waiting on picture order 4) |
| The 2 half.js test failures | handoff owner (B3) |
