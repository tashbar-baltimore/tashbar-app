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

## 2026-12-20 (after M4 DONE): what is left, and the plan
- 19 math lessons still have no game (program.json): K miss, more (M1); geo3, shp5 (shapes); grid5 (grid); div6b (Yard level to come, M3);
  the fraction lessons efr5 mix5 afr5 ufr6 mfr6 dfr6 (Bakery "level to come", M5 not answered yet); the decimal lessons dec3 dec5 adec5 mdec6 dec7 dec8 fdp7.
- The Harbour Pilot is NOT in 2.0. It exists only as a 1.0 build on branch `claude/work-game-G-E1X-1` (last 2026-12-14; gate 2 never passed, look 2 in 6 reviews):
  server items `src/GameHarbour.js` (10 levels: D1-D3 tenths/hundredths/cents MATH.FRAC.L06.02, K1-K5 x/÷ powers of ten MATH.PV.L06.01, I1-I2 integers MATH.NUM.L07.01; answers checked in BigInt millionths),
  3D scene `src/GameHarbourUI.html` (canal locks climbing to a shul; fill the lock to the mark = read the gauge), design `docs/games/designs/G-E1X.md`, picture orders `docs/games/designs/G-E1X-picture-orders.md`, harbour pictures already in art/ on that branch.
## 2026-12-20 (evening): the Harbour Pilot built, then stopped by MATH-FINISH-PROMPT
- Built in 2.0 (`v2/app/games/harbour/`, design `docs/v2-all/pieces/harbour.md`): 15 levels in 7 chapters, one per decimal lesson (dec3 dec5 adec5 mdec6 dec7 fdp7 dec8); the 7 lessons open it (half.js lines, Math map rows); `v2/tests/harbour.js` FAILS 0 OKS 4; `game-mistakes.js harbour` clean (15 levels, 900 items). Played at 1366x768 and 390x844 (miss, teach again, payoff, end card looked at).
- Then `docs/v2-all/MATH-FINISH-PROMPT.md` (HoS 2026-12-20, later): "No new work on ... The Harbour Pilot as it was designed (filling locks)"; the decimal lessons go to the G-WATER water race. So the Harbour stays as it is and serves its 7 lessons until G-WATER's levels exist; then half.js points them there. Its fresh review was stopped (not needed). Picture order H1 (canal boat) was sent before I read the prompt: if it arrives, it may go in only if it takes under an hour.
- **For G-WATER: reuse `v2/app/games/harbour/bank.js` + `help.js`.** They already hold, per decimal lesson, checked items (7,500 checked: every answer judged right, slips judged wrong), the slip each boy really makes, a one-line why per item, a mistake key (`mistake(it, typed)` = slip / over|under + T|H|K) for "the same mistake twice", and teach steps with two examples each that never hold the answer. Numbers are whole thousandths (`toK`, `fmt`).
## Next step
- M6 is replaced by the MATH-FINISH seats. Session takes the first free seat there.
## (old) Next step

- M6 builds The Harbour Pilot in 2.0 (`v2/app/games/harbour/`) for the decimal lessons dec3 dec5 adec5 mdec6 dec7 dec8 fdp7:
  1. Read G-E1X.md and GameHarbour.js on that branch (git show origin/claude/work-game-G-E1X-1:<path>); keep its item bank and its one big idea (fill the lock to the mark: he reads and sets a decimal on a gauge; the boat climbs a lock per right answer, Erev Shabbos delivery to the shul).
  2. Levels matched to each lesson's skill and numbers (F2): dec3 tenths/hundredths and money; dec5 to thousandths, compare/order on the gauge; adec5 add/subtract (fill then add the next load); mdec6/dec7 x and ÷ by 10/100/1000 and by a whole; dec8 fractions as decimals; fdp7 fraction-decimal-percent.
  3. Build on the 2.0 kit (GKIT opening/payoff, stage money from the server, help.js teach-again) the way The Sky Bridges does; pictures from art/ (bring the branch's harbour pictures in with catalog rows), order what is missing.
  4. half.js lines + program rows; tests (v2/tests/harbour.js); game-mistakes; fresh GREAT-GAMES review.
- Meanwhile ask M5 again (STATUS) about the Bakery fraction levels; shapes/grid (geo3 shp5 grid5) need a game: a later seat.
