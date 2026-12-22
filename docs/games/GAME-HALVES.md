# Game halves: which lesson opens which game

Made by `node v2/tests/half.js --doc` from `v2/app/games/half.js` (HALF.map) and `v2/app/stage/plan.js`. Do not edit by hand; run it again after each batch.

A lesson opens its game only after a passed SHOW ME. Set A missed: set B. Set B missed: "Learn it again" (the teaching again), then set C. Set C missed: Finish, 1 star, never the game.

## Ready now (719 lessons)

| Game | Lessons | First lessons |
|---|---|---|
| K ABC: The Picture Train (/k-abc/play.html) | 46 | k-read/r1, k-read/r2, k-read/r3, k-read/r4, k-read/r5, ... |
| K Numbers: Bead push (/k-numbers/beads.html) | 1 | g0-math/num610 |
| K Numbers: Give me (/k-numbers/giveme.html) | 1 | g0-math/count10 |
| K Numbers: Graduation (/k-numbers/grad-mixed.html) | 1 | g0-math/kreview |
| K Numbers: Count and jump (/k-numbers/jump.html) | 1 | g0-math/say10 |
| K Numbers: Match the number (/k-numbers/match4.html) | 1 | g0-math/num05 |
| K Numbers: More or less (/k-numbers/more7.html) | 1 | g0-math/more10 |
| K Numbers: Peek (/k-numbers/peek.html) | 1 | g0-math/look5 |
| K Numbers: Path race to 20 (/k-numbers/race13.html) | 1 | g0-math/next |
| K Numbers: Path race (/k-numbers/race6.html) | 1 | g0-math/order10 |
| K Numbers: Shake and Spill (/k-numbers/shake8.html) | 1 | g0-math/parts5 |
| K Numbers: Shake and Spill to Ten (/k-numbers/shake9.html) | 1 | g0-math/parts |
| K Numbers: Story builder (/k-numbers/story12.html) | 1 | g0-math/which |
| K Shapes: Clean-up boxes (/k-shapes/sort-colors.html) | 1 | g0-math/sort |
| The Bakery (bakery) | 7 | g1-math/half, g2-math/frac1, g3-math/frac3e, g3-math/frac3a, g3-math/frac3b, ... |
| The Last Cable Car (cable-car) | 3 | g3-math/time3, g3-math/unit3, g4-math/unit5 |
| The Case Files (case) | 37 | grammar/g2-13, grammar/g2-32, grammar/g2-33, grammar/g3-3, grammar/g3-6, ... |
| The Cedar Peak Cup (cedar-peak) | 4 | g2-math/pv1, g2-math/pv2, g2-math/pv3, g2-math/pv4 |
| The Valley Flight (flight) | 2 | g4-math/grid5, g4-math/shp5 |
| The Downhill Run (focus-cart) | 4 | g3-math/times1, g3-math/times2, g3-math/times3, g3-math/times4 |
| The Harbour Pilot (harbour) | 6 | g3-math/dec3, g4-math/adec5, g5-math/mdec6, g6-math/dec7, g6-math/fdp7, ... |
| Market Street (market) | 15 | g0-math/long, g0-math/where, g1-math/clock, g1-math/coins, g1-math/meas, ... |
| The River Run (river) | 7 | g4-math/efr5, g4-math/mix5, g4-math/dec5, g4-math/afr5, g5-math/ufr6, ... |
| The Sky Bridges (sky-bridges) | 72 | g1-math/add1, g1-math/addsub, g1-math/dbl, g1-math/miss, g1-math/ten, ... |
| Snowline (snowline) | 179 | g1-words/ws1, g1-words/ws2, g1-words/ws3, g1-words/ws4, g1-words/ws5, ... |
| The Switch Yard (switch-yard) | 178 | grammar/g2-1, grammar/g2-2, grammar/g2-3, grammar/g2-4, grammar/g2-5, ... |
| The Word Tower (word-tower) | 89 | reading/r1-1, reading/r1-2, reading/r1-3, reading/r1-4, reading/r1-5, ... |
| The Builders’ Yard (yard) | 57 | g0-math/count, g0-math/teen, g0-math/ten, g0-math/join, g0-math/take, ... |

## Built lessons that show "Coming soon" (the game has no line for the skill yet)

- **sky-bridges** (1): g3-math/meas3a
- **switch-yard** (3): grammar/g5-16, grammar/g5-17, grammar/g5-18

## Game rungs that wait for their lesson (68)

bakery B4, case M1, case M2, case M3, case S1, case A1, case A2, case C1, case Q1, case U1, case U2, case K1, case K2, case T1, case T2, case X1, case E1, case F1, case W1, case W2, case P1, case Z1, harbour K1, harbour K2, market k1-final, market m2-final, river W0, river W8, river W9, river W10, river W11, river W12, river W13, river W14, river W15, river W16, sky-bridges M1, sky-bridges M2, sky-bridges M3, sky-bridges M4, sky-bridges M5, sky-bridges M6, sky-bridges M7, sky-bridges M8, sky-bridges M9, sky-bridges MX, sky-bridges D1, sky-bridges UN, sky-bridges EL, switch-yard N1, switch-yard G2, switch-yard F1, switch-yard J2, switch-yard J3, switch-yard T4, yard B1, yard B2, yard B3, yard B4, yard E1, yard E2, yard E3, yard C1, yard C2, yard J1, yard J2, yard J3, yard J4

## Built lessons with no game in program.json (they end with Finish)

g1-math/unit1, g1-math/unit2

## Open problems

- Handoff map: switch-yard P2: its rung LANG.GRAM.L03.01 is ready and its lesson grammar/g5-17 is built, but HALF.map does not name it
