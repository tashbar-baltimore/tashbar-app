# C-GEO HANDOFF: The Valley Flight

Session session_018i8rBvov6iy5BppMofqEJn, lock `claude/claim-game-C-GEO`, claimed 2026-12-20. Design card: `docs/v2-all/pieces/C-GEO.md`.

## Done (2026-12-20)
- STATUS section F line, with the question to G-MOTO (was M6) and M5: may C-GEO take geo3, per3, area5, cgrid6, quad7? No answer yet; geo3 NOT taken.
- `v2/app/games/flight/`: bank.js (8 levels, 162 turns: G1-G4 from grid5, F1-F4 from shp5), help.js, world.js (3D farm grid with numbered roads, sky gates, shaped fields, flares, lanterns, crates on chutes, birds, storm, night), game.js (title, opening, map, runs of 12 with 3 review turns, miss bar with the why and the path, same slip twice -> Show me how / Back to the lesson, pressure every 3 turns, birds as the second job, Calm sky, storm boss G4, night boss F4, gear, payoff, end card, half-done).
- `game-plane-2` model (tools/game-art/models.js) + catalog row.
- Game MISTAKES: `flight` registered, clean. half.js: g4-math/grid5 -> G1,G2,G3; g4-math/shp5 -> F1,F2,F3; GAMES 'flight'. program.json rows name the game; grid5 got code MATH.GEO.L05.03.
- /all/ link. Played by script: G1 (1366), G3 (390), F1 (1366): 0 page errors, 0 GKIT warnings.
- Picture order GAME-FLIGHT-1 (8 pictures, `docs/art-orders/C-GEO.md`) emailed 2026-12-20; stand-ins until then.

- Review rev1 (`docs/v2-gallery/reviews/c-geo-rev1.json`, on the GREAT-GAMES scoreboard): no wrong answers; 1 story 3, 2 suspense 3, 3 movement 3, 4 graphics 2, 5 feel 3, 6 mistakes 4, 7 new 3, 8 progress 3, 9 sound 4, 10 skill 4, 11 teaches 4; pair 4/4; words 3. Fixed after: the "0 lines" fold line, the flare ask ("Find the flare. Fly through the gate with its point."), side boards on the small fields sit by their own side, side boards on every quad name field (rhombus vs parallelogram by length), the plane's loop is low and in front (never under the card), each quick-answer trick now moves the plane (roll, loop, wing-over) with a camera swoop, the storm boss starts in rain. Crate is now the library model `game-crate-chute-2`. Played after: F2 (1366, one wrong) and G4 (390, one wrong) to the end, 0 errors, 0 warnings.

- 2026-12-21: G1 and G4 got grid5's "Which house is at (4, 8)?" (three lettered houses at the point, its swap and a neighbour; gates A, B, C). Played G1 at 390 to the end, 0 errors. Checked: no GAME-FLIGHT-1 picture in the Art Inbox yet; no answer from G-MOTO / M5 on the STATUS line yet.

- 2026-12-21 14:30 UTC: while C-GEO waits, took POOL P3-g3 (M3e: the right answer was always the middle number in g3-math/col3, frac3a, pv10k): fixed at aca0a0f7f, tested (mistakes: no M3e; robot play to Done at 1366 and 390, 0 fails), plus a phone size rule for Who's right card words in `v2/app/stage/pv.css`. Waits on a fresh review; the STATUS P3-g3 line has the details.

## Waiting (and what waits on it)
- Art order GAME-FLIGHT-1 (8 pictures, emailed 2026-12-20, not arrived 2026-12-21): the opening, payoff and boss-win pictures; graphics (2) and story (3) cannot reach 4 without it; then a fresh re-score; then RULES KEPT and its own pull request.
- G-MOTO / M5 answer on geo3, per3, area5, cgrid6, quad7: chapter 3 (area and perimeter) waits on it.

## Next step
1. When GAME-FLIGHT-1 arrives: pictures in, swap PIC in game.js, cut-outs as `who` in opening and payoff (three scenes, a voice line each; a painting for each boss win; say "chasuna" as the card has it); then a fresh re-score (graphics and story are capped by the stand-ins).
2. Graphics that do not wait on art: painted valley ground (fields of crops, a river with the broken bridge in the scene).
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
