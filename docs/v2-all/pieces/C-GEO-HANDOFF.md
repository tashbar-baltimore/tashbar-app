# C-GEO HANDOFF: The Valley Flight

Session session_018i8rBvov6iy5BppMofqEJn, lock `claude/claim-game-C-GEO`, claimed 2026-12-20. Design card: `docs/v2-all/pieces/C-GEO.md`.

## Done (2026-12-20)
- STATUS section F line, with the question to G-MOTO (was M6) and M5: may C-GEO take geo3, per3, area5, cgrid6, quad7? No answer yet; geo3 NOT taken.
- `v2/app/games/flight/`: bank.js (8 levels, 162 turns: G1-G4 from grid5, F1-F4 from shp5), help.js, world.js (3D farm grid with numbered roads, sky gates, shaped fields, flares, lanterns, crates on chutes, birds, storm, night), game.js (title, opening, map, runs of 12 with 3 review turns, miss bar with the why and the path, same slip twice -> Show me how / Back to the lesson, pressure every 3 turns, birds as the second job, Calm sky, storm boss G4, night boss F4, gear, payoff, end card, half-done).
- `game-plane-2` model (tools/game-art/models.js) + catalog row.
- Game MISTAKES: `flight` registered, clean. half.js: g4-math/grid5 -> G1,G2,G3; g4-math/shp5 -> F1,F2,F3; GAMES 'flight'. program.json rows name the game; grid5 got code MATH.GEO.L05.03.
- /all/ link. Played by script: G1 (1366), G3 (390), F1 (1366): 0 page errors, 0 GKIT warnings.
- Picture order GAME-FLIGHT-1 (8 pictures, `docs/art-orders/C-GEO.md`) emailed 2026-12-20; stand-ins until then.

## Next step
1. Read the fresh review `docs/v2-gallery/reviews/c-geo-rev1.json`; fix every wrong answer and every score under 4 that does not wait on art.
2. When GAME-FLIGHT-1 arrives: pictures in, swap PIC in game.js, cut-outs as `who` in opening and payoff; re-score graphics and story.
3. A crate-on-chute and field-hedge model in models.js (crate is code geometry today, graphics cap).
4. If G-MOTO/M5 say yes: chapter 3 (geo3, per3, area5: fence posts and seed sacks; cgrid6, quad7: four quadrants).

## Decided
- Action game in the air (HoS: "the action games are better"), its own valley and plane.
- Shapes are judged from straight above (top-down camera in chapter 2): a slanted view bends square corners and parallel sides.
- A drop needs a crossing tap, then Drop (a mis-tap never costs him); gates and fields answer on one tap.
- Chapter 2 opens without chapter 1 (shp5 never waits on grid5).

## Open
- `v2/tests/half.js` shows 2 failures in other pieces (switch-yard A1 map line; g2-math/pv1 missed SHOW ME), not from this game.

## Checks
- `node docs/v2-all/program/game-mistakes.js flight -v`
- `V2_OUT=<dir> node v2/build.js`, serve, open `/games/flight/index.html?lv=G1` (or F1, G4...).
- Scripted play: a Playwright script that reads `window.__flight.state()` and taps `W.screenOfGate(i)`, `W.screenOfField(i)` or `W.screenAtPoint([x,y])` then `#dropgo`.
