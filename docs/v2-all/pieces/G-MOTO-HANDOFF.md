# G-MOTO HANDOFF: The Trail Riders, the dirt-bike trail (MATH-FINISH-PROMPT seat G-MOTO)

Session session_018i8rBvkeQBGb82E91rDnAE took the seat over 2026-12-21 01:55 UTC (claimed 2026-12-20 16:47 by session_01Ub8m74rdbD4AdrvAk2kRrp, no work after). Lock `claude/claim-math-finish-G-MOTO`; working branch `claude/fervent-lovelace-iunwrt`, merged into `claude/v2-all` after each step.

## The ask (HoS words, MATH-FINISH-PROMPT 3)
"A motorcycle or something fun like that": a dirt-bike ride over a trail of jumps; before each jump he works out what the ride needs, and the bike flies, lands short or overshoots from his answer. Takes measurement, money and time (Market Street lessons), and Grades 6-8 ratio, rate, percent, expressions, equations.

## Decisions and why
- **C-GEO takes geo3, per3, area5, cgrid6, quad7** (its STATUS question): shapes, area and the grid stay in one game (The Valley Flight already flies a real grid); lanes stay narrow.
- Not taken: g3 time3, unit3, g4 unit5 (The Last Cable Car, C-MEAS, already serves them).
- Chapter 1 = the lowest grade first (Grade 2 Market Street): R1 len1 inches, R2 len2 centimeters and how much longer, R3 time1 clock to 5 minutes, R4 money1 count coins, R5 money2 change from a dollar (boss: the canyon).
- The move is the math: three ramps before each jump, each with a board (7 in / 8 in / 6 in; 3:20 / 3:04 / 4:20; 41¢ ...). The ramp he rides IS his answer (the bank's judge decides). Each wrong board is a real mistake from the lesson (ruler not at 0, counted the lines, read the minute number, hands swapped, counted coins not cents, gave the price as change). A smaller answer lands short in the sand pit, a bigger one overshoots into the bushes, so the jump shows which way he was off.
- Same skeleton as The River Run (G-WATER): game kit, stage money, the judge, review ropes, pressure every 3, daily 5 runs, calm switch, the same mistake twice opens the teaching for that mistake.

## Done (2026-12-21)
- `v2/app/games/trail/` chapter 1 "The Lower Trail" playable: R1 Ribbon Ridge (len1, inches), R2 Pine Hollow (len2, cm + how much longer + inch/cm), R3 Clock Tower Hill (time1), R4 Coin Creek (money1), R5 Red Canyon (money2, boss: the canyon jumps).
  - bank.js: 276 items from a fixed seed, no repeats, tiers h1-h3 (each run climbs); every wrong board a named lesson mistake (lines, early, empty, end, one, blue, add, unitless/unitmore/unitsame, num, swap, next, count, dimenickel, tens, drop, price, ten, stop) with a why line of 10 words or fewer and a teaching (help.js TEACH). The item on the page never holds which board is right.
  - world.js: 3D side-view trail (three.js): hills, pines, rocks, far peaks, the painted hills strip; a gate, plank ramp, sand pit and landing at each jump; right lands clean, smaller lands short in the sand, bigger overshoots (bank judge `land`). Moods per level; the red canyon wall on R5.
  - game.js: river skeleton: review items from earlier levels, missed jump back 2 later + one like it 5 later, pressure every 3 (bike creeps to the ramp, rides faster) after 4 of the first 5, calm ride, 5 rides a day, gear (tires, horn, flag), trick names on fast right jumps, payoff + end card, `?lv=` / `?from=lesson` with "Back to the lesson". Same mistake twice: `GKIT.sameTwice(slip, ...)` (F4), fallback = the teaching for that mistake. Second job (FOCUS): after a right jump a flag with the answer by another name (0 to 7, 20 after 3, coins in words) or a look-alike; hop to grab only the same one.
  - Money only from the stage (S.right / S.wrong).
- `docs/v2-all/program/game-mistakes.js trail`: clean. `v2/tests/trail.js` (bank + 1366 run with the same mistake twice + 390), `v2/tests/trail-monkey.js` (random tapping).
- Looked at 1366x768 and 390x844: title, map, waiting at the gate, in the air, landing, miss bar, the teaching card. Phone: camera fixed so the bike is on screen.
- Picture order MOTO1 (11 pictures) emailed 2026-12-21 (`docs/art-orders/MOTO1.md`).

## Next step (exact)
1. Read the fresh review `docs/v2-gallery/reviews/trail-rev1.json` (being written), fix every must-fix, re-review to all 4+.
2. Run `node v2/tests/trail-monkey.js` (random tapping, both sizes) to 0 errors.
3. When the level passes review: half.js lines for g2-math len1 len2 time1 money1 money2 -> `trail` with lv R1..R5 (they now open Market Street).
4. When MOTO1 arrives: catalog rows, swap the stand-ins (world.js bike texture, game.js PIC).
5. Chapter 2: Grade 6-8 ratio, rate, percent (unit-rate ramps: speed = distance / time is a natural fit), then expressions and equations.

## Open problems
- Graphics are stand-ins (a bicycle cut-out, the Emek photo) until MOTO1: graphics will score under 4 until then.
- On a phone the cm ruler (0-15) is small in the card.
- No "surprise" per level yet (GREAT-GAMES 7).
- Swiftshader (the test browser) runs the 3D slowly: a full run takes minutes in the test; on a real device it is about 1.5 minutes.

