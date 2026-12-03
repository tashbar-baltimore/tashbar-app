ROW: G-E5 · WORK BRANCH: claude/work-game-G-E5-1 · GATE REACHED: 0 (gate 1: reviews 1 and 2 failed and were fixed; review 3 failed (E2 input, story too close to Sky Bridges) and was fixed; review 4 failed (places table vs move lists, picture rule, B4 wording, a false reason) and was fixed; review 5 failed on one point (179 + 1 left out) and was fixed; review 6 failed on 4 small points (J4 tile count, answer clock, a wording slip, a count) and was fixed; review 7 failed (boss weighting vs the core, boss in one place) and was fixed; review 8 failed (boss length vs the core's 20-right rule) and was fixed; review 9 running)

DONE
- Claimed G-E5 (lock claude/claim-game-G-E5, 2026-12-03 06:02 UTC).
- Design page docs/games/designs/G-E5.md: The Builders' Yard (game id `yard`, the My Kingdom island already named for G-E5).

- Server side for chapter 1: src/GameYard.js (13 levels B1-B4, E1-E3, C1-C2, J1-J4; 16,075 items) and tests/lib/gameyard.js (every answer worked two ways, 54 lesson examples, ladder order, refusals, masters). Passes locally. NOT yet registered in tests/run.js and NOT on main: a game with masters but no page would put a broken line on boys' lists; register both together with the page (gate 3).

NEXT
1. Gate 1 review 3 (fresh reviewer); fix what it finds, review again with a new reviewer until PASS.
2. When G-KIT lands: the core inputs build (counting pegs), tag (hook tags), order (tap four in order) as one small core pull request with tests; free pad for the slip.
3. Wait for G-KIT (the director, the world, the voice, gamecheck.js) before gate 2: the 30-second sample is the Quarry Wagons scene (design page, scene 1).

DECIDED
- Name The Builders' Yard; NO mentor (review 3: a mentor taking on a young builder is The Sky Bridges' story). He runs the yard's dispatch office; families move into the new quarter before Pesach; ends with the Beis Midrash's dedication.
- E2 is written on the pad like every slip (a 0 is typed); one gold button (Send) on every screen.
- Mechanic: he builds the number (slabs = hundreds, beams = tens, blocks = ones); the hoist lifts exactly what he built.
- Chapter 1 = the Grade 2 place-value rungs in ladder order: PV.L03.02 (B1-B3), PV.L03.03 (E1-E2), PV.L03.01 (C1-C2), PV.L03.04 (J1-J3); boss The Gate Raising (typed).
- No dock crane (G-E1X has one): a treadwheel hoist.
- New core inputs needed after the kit: build (hundreds/tens/ones stacks with trade) and order (tap four in order). Choices exists.
- target 9000 ms to Grade 3, 7000 after.
- He WRITES the slip (free pad) in B2, E2, E3, J1-J3; then the load is built beside it as the proof. Build with counting pegs (3 taps a load). E1 = choose a part tag per hook.
- Every level has 6+ places (design page section 4 table). 179 + 1 = 180 and every crossing by 1 are in J3 (review 5: the lesson's own check item).
- B4 one right load until a several-answer tile input exists; L03.01 mastered by C1-C2; chapter 8 GEO rungs evidence only.

OPEN
- G-KIT not live: gates 2-3 wait for it.

RUN
- node -e "require('./tests/lib/games.js')" is not a runner; run the games block with: node tests/run.js (GitHub runs it; locally run only the games part when it exists, see tests/run.js for a filter).
