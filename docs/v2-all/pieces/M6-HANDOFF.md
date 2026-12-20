# M6 HANDOFF: every math lesson K-8 opens its game level
Seat M6, session_01Ub8m74rdbD4AdrvAk2kRrp (also M4), lock `claude/claim-math-M6`, taken 2026-12-20 02:58 UTC.

## The list (2026-12-20 03:10 UTC): 44 lessons with no HALF.map line (index/unit pages left out)
g0-math miss, more (K: seat M1 brings K Numbers in as the K game halves) · g1-math add3n, eqs, story · g2-math cap1, data1, geo1, len1, len2, money1, money2, num1, time1 · g3-math dec3, geo3, meas3a, pat1, per3, time3, unit3 · g4-math adec5, afr5, dec5, efr5, grid5, mix5, shp5 · g5-math dfr6, mdec6, mfr6, ufr6 · g6-math area7, dec7, fdp7, pct7, prob7, quad7, ratio7, stat7, vol7 · g7-math dec8 · g8-math est9, pyth9, rep9.

## Done
- Sky Bridges, 7 new levels (168 cards, 4 kinds x 6, each worked by the lesson's own method, slip = the lesson's own mistake): chapter c8 AZ area7, PU pct7, RO ratio7, SD stat7, BX vol7; chapter c11 ES est9, PY pyth9. help.js steps and an example per card kind. HALF.map lines (with lv), program.json rows "The Sky Bridges, level XX", the test's level list and a PU play at 390. Independent solver from card text (`scratchpad chkm6.js`): 168 of 168, choices 3 different, one right.

- Mapped to levels that already fit: add3n -> Yard D6, story -> Yard W1, unit3 -> Sky UN, per3 and meas3a -> Sky AR.
- Part 2 (4 more Sky levels, 96 cards: EQ, OE, PT, EL; the other 6 I wrote, PB QI RP AG VC DT, were taken out again because seat M2 builds its own levels for prob7, quad7, int8, rep9, tran9, ang9, vol9, data9, table9 (messages 03:20 and 03:38; its levels CH QU SI RD MV PA CS BP TW are not on claude/v2-all yet at 11:00). Was: 4 kinds x 6, slip = the lesson's oops): EQ eqs (c1, after A7), OE num1 (c2), PT pat1 (c5, after MX), EL time3 (c7, after UN; code MATH.MEAS.L04.07 given by M6, the row had none), PB prob7 and QI quad7 (c8, after BX), RP rep9, AG tran9 + ang9 (`also`), VC vol9, DT data9 + table9 (`also`) (c11, after PY). A level's `also` codes open it too (game.js rung, SKYBANK.levels, the Sky map test). program.json rows set; mk.py run (plan.js now names every mapped lesson). half.js: num1 was the test's "no game" example; the test now takes the first Math lesson with no game.
- Checks: half.js 1 fail (switch-yard A1 grammar g3-66, not math, not M6); game-mistakes Sky G7c flickers 0-1 on old levels M3/D1 (random choices, threshold), new levels clean.

## Decided
- Whole-number skills go to The Sky Bridges (my game: M4); fractions to The Bakery (afr5, efr5, mix5, ufr6, mfr6, dfr6, fdp7, rep9 (prob7 and rep9 went to Sky after all: whole-number cards)); money to Market Street (money1, money2); decimals to The Harbour Pilot, which does not exist in 2.0 yet (dec3, dec5, adec5, mdec6, dec7, dec8): build it.
- Already fit an existing level: add3n -> Yard D6 (Add three numbers: find a ten, MATH.OPS.L03.05); story -> Yard W1 (Story orders: add or take away?, MATH.OPS.L03.06); unit3 -> Sky UN (change units); per3 -> Sky AR (area and perimeter).
- Shape sorting (geo1, geo3, shp5), the grid (grid5, quad7), eqs (true or false) and num1 (odd or even) need a game whose move is the skill; Sky's number beam fits eqs (8 + 5 = ? + 6) and num1 (pairs and one left over); shapes and the grid need another game (to decide).

## Next step
- Fresh review of the 17 new Sky levels (SKY-M6-A: every answer right, no score below 3; level points GREAT-GAMES) after the M4 re-score comes back.
- Left with no game (2026-12-20 05:00): seat M5 plans Market Level 2 shops for time1, money1, money2, len1, len2, geo1, data1 and cap1, and Bakery levels for dec3, dec5, adec5, fdp7 (M5-HANDOFF Next 3): do not build those twice; when M5 publishes them, add the HALF.map lines and program.json rows here. Still mine: Bakery fractions afr5, efr5, mix5, ufr6, mfr6, dfr6 (ask M5 first: Bakery is its game), mdec6, dec7, dec8 (Harbour Pilot or Bakery decimals), shp5, geo3, grid5 (a shape/grid game), prob7, quad7, int8, rep9, tran9, ang9, vol9, data9, table9 belong to seat M2 (its own levels); K miss and more (seat M1).
