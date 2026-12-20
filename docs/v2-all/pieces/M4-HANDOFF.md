# M4 HANDOFF: The Sky Bridges to GREAT-GAMES (every level, every score 4+)
Seat M4, session_01Ub8m74rdbD4AdrvAk2kRrp, lock `claude/claim-math-M4`, taken 2026-12-20 02:27 UTC.

## Done
- seat taken (STATUS.md section F).

## Next step
- Read GREAT-GAMES, the Sky Bridges card and reviews; list every level with its last scores; find the storm and fuse rules.

## 2026-12-20 02:50 UTC: the storm and fuse rule (GREAT-GAMES 2, ALL-GAMES-great "Timers on a learning boy")
- Found: the fuse already ran only on roads he passed, but the storm still crept in by the clock on every road and could blow a crystal away ("Build faster!"), and crystals needed an answer within 6 s.
- Done (`game.js`): `R.practice = passed(level)` at the start of a road. On a first road the storm moves only with his answers (stormTick does nothing), the banners say "Keep building!" and "Build it right to catch it", and a right first try catches the crystal at any speed. Roads he has passed keep the creeping storm, the fuse and fast crystals. Zoom and tricks unchanged (a reward, never a cost).
- Test: `v2/tests/sky-bridges.js` now fails if the storm creeps on a first road. Run: `node docs/v2-all/program/run-test.js $PWD/v2/tests/sky-bridges.js` → FAILS 0, OKS 14 (68 levels, 2440 facts). `node docs/v2-all/program/game-mistakes.js`: sky-bridges clean.

## 2026-12-20 03:40 UTC: every chapter, not only the first six (GREAT-GAMES 1, 7, 8)
- Pictures checked: every person, house, shul, lamp, pine, rock, crystal, eagle, peak and sky in play is a painting from `art/` (GAMES-SKY-4/5/6). Only planks, ropes, the net and the islands' textured rock are 3D shapes with painted textures (GDIR scored graphics 4 with them). Nothing to order.
- Found: 11 chapters but one story (the opening), gear only for chapters 1-5, chapters 7 (11 roads) and 9 (12 roads) the same place all the way, and the boss only at a chapter's end.
- Done (`game.js`, `world.js`, `sky.css`):
  - CHSTORY: each chapter says who waits across its gaps at the start of every road (the Meadow boys and cheder, the baker's flour before Shabbos, the woodcutters, the water carriers, a chasan's family, the siyum, the shepherds, the sefarim for the new shul, the esrog seller before Sukkos, Kiddush Levanah under the stars, the orchard island); when the chapter's last road opens, the payoff says it ("Every island is joined. The sky is one again!").
  - Gear for chapters 6-9, light and effects only (RULES 17): a star trail behind the cart, beacons of light on every bridge, fireworks over the market, a shooting star on 5 in a row. The map shows the gear in two columns at 1366.
  - MOOD: chapters 7-11 each have their own light (gold, evening); the Star Bridge (c10) turns to a calm starry night at bridge 15 (no lightning); the Storm Gate stays the stormy night.
  - A chapter of 9+ roads also gets a Storm Gate half way (c7, c9).
  - Phone: the crystal chip is placed under the road's intro card (it covered its last line).
- Looked (scale 1): FN at 1366 (beacons, "The stars come out"), RL at 390 (Storm Gate, "Build it right to catch it", chapter payoff "Every island is joined"), AR intro at 390, the map at 1366 and 390 with 9 gear. 0 page errors.
- Checks: sky test FAILS 0 OKS 14; game-mistakes sky clean; half.js run.
- Self-score (GREAT-GAMES): story 4, suspense 4, movement 4, graphics 4, feel 4, mistakes 4, new 4, progress 4, sound 4, skill 4. Weakest three: story (lines, not scenes, for chapters 7-11), something new inside a long chapter, sound (no new sound per chapter).

## Next step
- A fresh GREAT-GAMES review (an agent that built none of the Sky Bridges) of the whole game, every chapter, both sizes, every score 4+: `docs/v2-gallery/reviews/sky-m4-*.json`. Fix what comes back.
