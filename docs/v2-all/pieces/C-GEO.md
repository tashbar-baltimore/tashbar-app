# C-GEO: The Valley Flight (design card)

- **Piece:** The Valley Flight, a new 2.0 action game (board row C-GEO, `docs/games/BOARD.md`).
- **What was asked, in the asker's words (2026-12-20):** "The math lessons shp5, grid5 and geo3 (and the MATH.GEO and MATH.STAT rungs) have no game half ... Design a new game whose MOVE is the skill: he builds and names shapes, plots points on a real coordinate grid, and finds area and perimeter. Give it its own story, place and look, not a skin on Sky Bridges."
- **HoS line it must also meet (MATH-FINISH-PROMPT):** "The action games are better. The ones with the story." So this is an action game (a plane in the air, speed, suspense), not a shop or a worksheet.
- **Code:** `v2/app/games/flight/` (bank.js, help.js, world.js, game.js, flight.css, index.html); the plane model in `tools/game-art/models.js` (`game-plane-2`).
- **Open it:** `/all/` → The Valley Flight · `/games/flight/index.html`
- **Status:** building: chapters 1 and 2 playable (8 levels); review rev1 done and its fixes in; NOT done: graphics 2 and story 3 wait on art order GAME-FLIGHT-1 (stand-ins today).
- **2026-12-22, seat G-FLIGHT (session_0185JPkz1NDK6c12fpbT68Hm):** GAME-FLIGHT-1 art placed (title, opening, cut-outs, storm/night boss cards, payoffs); storm boss with rain, lightning and a storm meter; Zeidy's radio humor; a gust; fireworks; chizuk names what he did. **Chapter 3 built: the game half of g3-math/geo3** (E1 Count the sides, E2 Square corners, E3 mixed). Test `v2/tests/flight.js`. Handoff: `v2/app/games/flight/HANDOFF.md`.
- **Shared core:** `v2/app/stage/stage.js` + `game-kit.js` (opening, miss bar, music, payoff); three.js from `v2/app/lib` like The River Run.
- **Own pull request to main:** none yet.
- **Open questions:** C-GEO line in `docs/v2-all/STATUS.md` section F (who takes geo3, per3, area5, cgrid6, quad7: C-GEO or G-MOTO / M5).

## The story (shown, not read: 3 painted scenes, one voice line each)
Cast from the library's Grade 1 barn pictures: Zeidy, Shmuli and Eli.
1. The river took the bridge to Zeidy's farm.
2. The simcha is tonight. No truck can get in!
3. Fly Zeidy's plane. The roads have numbers. Drop it all!

Chapter 1 brings the crates (food, chairs) and lights the landing field before the storm (boss G4); chapter 2 lands on the right fields to set up the tables, ending with the night landing (boss F4) and the simcha at the barn.

## The place and the look
A green valley seen from a small plane, in 3D (three.js), painted textures from `art/pics/game-tex-*` and the library models (pines, rocks, peaks, houses, the shul). The valley floor IS a real coordinate plane: the across road (x) and the up road (y) are real roads with numbered posts 0-10; the hedges between Zeidy's fields are the grid lines, one field = one square. Every crossing is a real point he can drop on. Weather and light change by chapter: morning, a golden afternoon with wind, a storm at the end of chapter 1, night with lanterns for the finale.

## THE MOVE IS THE MATH (one move per lesson skill)
| Move | What he does | The skill | The look-alike (the real mistake) | A miss shows |
|---|---|---|---|---|
| Drop (plot) | Taps a crossing on the valley floor; the plane flies over it and the crate falls there | plot (x, y) | (y, x): up first | the crate lands where he said; a green path goes across x, then up y, to the right crossing; "Across 3 first. Then up 5." |
| Gate (name) | A flare marks a crossing; he flies through the sky gate with its name | name a point | (5, 3) for (3, 5); one off | the gate rings dull, the plane drops back; the path is drawn on the ground |
| How far | Two flares on one road; gates with numbers | distance along a line | counting the posts, not the jumps (one more) | the jumps light one by one |
| The 4th lantern | Three lanterns of the landing field are lit; he drops the 4th | a rectangle's corner | a corner that makes a slanted shape | the field outline is drawn, slanted |
| Fly the path | "From the mill, fly 3 across and 4 up. Drop there." | add to a point | up and across swapped | the path he flew is drawn |
| Land (shape) | Three fields below, each a shape; he picks the one to land on | name and sort shapes (sides, angles, parallel sides) | the lesson's own decoys: parallelogram for trapezoid, rhombus for square, isosceles for equilateral | the plane bounces and goes around; the field's sides light (equal marks, parallel arrows, square corners) |
| Count gate | Over one field: "How many pairs of parallel sides?" / "lines of symmetry?" | parallel pairs; symmetry | counting a slanted pair, the diagonal of a rectangle as a fold | the fold or the pairs are drawn on the field |
| Fence and seed (chapter 3, after the STATUS answer) | Drop the fence posts round a field / the seed sacks on a field | perimeter; area by squares | area for perimeter and back | posts count round the edge, sacks fill the squares |

No round can be passed by fast taps: a drop is one crossing of 100; a gate is 1 of 3 and every gate is a real slip.

## Levels (each lesson opens exactly its own skill and numbers; half.js `lv`)
**Chapter 1, The drops (g4-math/grid5: "I can name and plot points on a grid: across first, then up."; points 1-9, x ≠ y)**
- G1 Name the point (lesson Level 1): gates; the flare's crossing, 3 names.
- G2 Drop the crate (lesson Level 2): drops, then how far on one road.
- G3 The landing field (lesson Level 3): the 4th lantern of a rectangle, fly the path.
- G4 The storm (boss): all five moves mixed, 12 drops before the storm reaches the valley; a miss brings the clouds closer.

**Chapter 2, The fields (g4-math/shp5: "I can sort shapes by their sides, angles and parallel sides, and find lines of symmetry.")**
- F1 Sides and lines: triangles by sides; pairs of parallel sides; parallel or perpendicular roads.
- F2 Angles and names: triangles by angles; four-sided fields by name.
- F3 Lines of symmetry: the fold gates; mixed with names.
- F4 The night landing (boss): every shape move plus points from chapter 1 (earlier skill back).

**Chapter 3, The new field (planned; waits on the STATUS answer):** geo3 (lines, rays, angles; right angles), per3 and area5 (fence posts and seed sacks), cgrid6 and quad7 (points from a rule; four quadrants: the valley opens past the roads).

## Game feel (GREAT-GAMES)
- Suspense: the chapter boss has a storm (ch1) or the dark (ch2) closing in; a miss brings it closer. Never a timer on a learning level.
- Movement: the plane banks and dips, the prop spins, clouds drift, the crate's chute sways, farmers wave, smoke rises from the flare.
- Feel: a right drop lands with a thud, dust and a short freeze; a streak lights the plane's wing lamps and the music fills.
- A miss costs: the plane goes round (about a second, quieter), the streak is lost, the same skill comes again; 2 misses of one kind offer Back to the lesson.
- Focus training (`docs/games/FOCUS-TRAINING.md`): the second job is flying round the geese between drops (tap left or right); pressure (the plane's speed between drops) moves every 3 answers toward about 8 of 10 right, starting after 4 of his first 5; "Calm sky" turns it off.
- Progress: a map of the valley (chapters and levels, stars), the village fills with what he dropped, saved on the device; money only from the server.

## Art
Library first (textures, pines, rocks, peaks, houses, the shul). Made in code as a library model: `game-plane-2` (a small red high-wing mail plane, painted). Ordered as one kit (GAME-FLIGHT-1, `docs/art-orders/QUEUE.md`): title painting, 3 opening scenes, Dovi and Zeidy cut-outs, the village men waving, the chasuna payoff. Until it comes the opening uses library stand-ins and is labelled "waiting for art".
