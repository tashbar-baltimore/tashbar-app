# C-GEO HANDOFF: The Valley Flight

Session session_018i8rBvov6iy5BppMofqEJn, lock `claude/claim-game-C-GEO`, claimed 2026-12-20. Design card: `docs/v2-all/pieces/C-GEO.md`.

## Done
- Lock pushed; STATUS section F line with the question to G-MOTO (was M6) and M5 about geo3 and the other geometry rows.
- Design card written (story, place, the move per skill, levels per lesson, feel, art).

## Next step
1. `v2/app/games/flight/bank.js` (levels G1-G4 from grid5, F1-F4 from shp5), register `flight` in `docs/v2-all/program/game-mistakes.js`, run it clean.
2. `game-plane-2` in `tools/game-art/models.js`, catalog row; world.js (valley grid in 3D), game.js, help.js.
3. half.js lines for g4-math/grid5 (lv G1,G2,G3) and g4-math/shp5 (lv F1,F2,F3); /all/ button.
4. Play at 1366 and 390; fresh review on GREAT-GAMES 1-11.

## Decided
- An action game in the air (HoS: "the action games are better"), its own valley and plane, not a skin on Sky Bridges or a shop.
- geo3 is not taken until G-MOTO / M5 answer on the STATUS line; shp5 and grid5 have no game today, so they are built now.

## Checks
- `node docs/v2-all/program/game-mistakes.js flight -v`
- `V2_OUT=/tmp/v2out node v2/build.js` then serve and open /games/flight/
