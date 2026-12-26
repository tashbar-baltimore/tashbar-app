# JOURNEY-G24-GAMES — IN PROGRESS (session_012D4Av6HF3r7TXAumKnNgpV, 2026-12-26)

**What:** the G2-4 twin of JOURNEY-G57-GAMES: made-up G2, G3, G4 boys, candidate `4bf441eb4`, real server code; each first-rung lesson by
taps, then its linked game PLAYED to its own end (drivers.js, right answers at a boy's pace through each game's hook), v2GameStart/v2GameSave
must be accepted, lesson saved, desk and fresh sign-in move on; money off and on (JMONEY=on).

**Run** (from a candidate checkout with v2, src, server, tests, art; this folder copied to docs/v2-all/handoffs/journey-g24-games/):
`JG=G2,G3,G4 JW=1366 [JMONEY=on] [JONLY=Math] node docs/v2-all/handoffs/journey-g24-games/journey.js`

**Games on the real G2-4 first day:** cedar-peak (G2 math), focus-cart (G3 math), yard (G4 math), snowline (all word study), switch-yard
(all grammar), word-tower (all reading). case (G3 g3-3) only on a candidate-only day (JAPPROVED_EMPTY=1).
Drivers: cedar-peak, focus-cart, case mine; yard, snowline, switch-yard, word-tower = JOURNEY-G57-GAMES' loop (credited in drivers.js).

## So far
- **G2 cedar-peak (1366, money off): PLAYED to its end** (20 gates, 228-236 s), **20 of 20 v2GameSave accepted**, 1 v2GameStart, handed back,
  lesson saved, day moved on (pv2).
- **FINDING M1 (stage/COORD): with money OFF (the Monday default) the game end card says "$0.22 earned"** while the server paid nothing
  (his jar: balance 0). The lesson's Done also prints "$0.00 earned" behind its "You did it!" card. Cause: `v2/app/stage/stage.js` finish
  line hides the amount only for the `?nomoney=1` URL flag; the server's `nopay` answer (stage/server.js) only adds body.st-nomoney, which
  hides the jar (stage.css) but not this line. Fix: `NOMONEY-END.patch` (one line: also hide it when body has st-nomoney). Affects every
  game and lesson that ends through STAGE.finish. JOURNEY-G57-GAMES ran money off too and did not flag it.

## Next step
Finish the G3 focus-cart run, then all of G2-4 at 1366 money off and 390 money on; then the same with the patch applied (the M1 check
must pass); then the record docs/v2-gallery/reviews/journey-g24-games.json and the MONDAY line.
