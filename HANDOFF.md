ROW: G-E5 · WORK BRANCH: claude/work-game-G-E5-1 · GATE REACHED: 0 (gate 1: review 1 failed, page revised, review 2 next)

DONE
- Claimed G-E5 (lock claude/claim-game-G-E5, 2026-12-03 06:02 UTC).
- Design page docs/games/designs/G-E5.md: The Builders' Yard (game id `yard`, the My Kingdom island already named for G-E5).

NEXT
1. Gate 1 review by a fresh reviewer agent; fix what it finds.
2. Server side for chapter 1 (no kit needed): src/GameYard.js (GC_GAMES.yard, levels B1-B3, E1-E2, C1-C2, J1-J3, chapter c1, answer, target, masters), registered where GameSky.js is (src/Photos.js / src/Speed.js only for client files; check how GameTower.js is loaded), and a G-E5 block in tests/lib/games.js: every item's answer checked a second way, every lesson example present (design page section 2).
3. Wait for G-KIT (the director, the world, the voice, gamecheck.js) before gate 2: the 30-second sample is the Quarry Wagons scene (design page, scene 1).

DECIDED
- Name The Builders' Yard; guide Reb Shraga, the master builder; story: finish the Golden City's old quarter, ending with the new Beis Midrash's dedication.
- Mechanic: he builds the number (slabs = hundreds, beams = tens, blocks = ones); the hoist lifts exactly what he built.
- Chapter 1 = the Grade 2 place-value rungs in ladder order: PV.L03.02 (B1-B3), PV.L03.03 (E1-E2), PV.L03.01 (C1-C2), PV.L03.04 (J1-J3); boss The Gate Raising (typed).
- No dock crane (G-E1X has one): a treadwheel hoist.
- New core inputs needed after the kit: build (hundreds/tens/ones stacks with trade) and order (tap four in order). Choices exists.
- target 9000 ms to Grade 3, 7000 after.

OPEN
- G-KIT not live: gates 2-3 wait for it.

RUN
- node -e "require('./tests/lib/games.js')" is not a runner; run the games block with: node tests/run.js (GitHub runs it; locally run only the games part when it exists, see tests/run.js for a filter).
