# The Sky Bridges 2.0: HANDOFF (job claude/claim-v2-sky-bridges, branch claude/v2-sky-bridges)

HoS 2026-12-15: "our best games must be rebuilt in 2.0 now. Stop patching the 1.0 Sky Bridges ... rebuild The Sky Bridges in 2.0
(v2/app/games/), starting from your newest work." Rules: docs/v2-all/PROMPT.md (G0-G8).

## Done
- bank.js: 1.0 src/GameSky.js (branch claude/work-game-G-E1G-4) unchanged inside; SKYBANK: 22 levels in ladder order, 938 facts, items without
  their key, THE JUDGE.
- help.js: the card line, the spoken line, the lesson's steps (g3-math times1-4, div2 words; Grade 2 strategies), the WHY picture and line.
- world.js: three.js world. The typed number is the beam: planks grow out of the cart one by one (the count), right lands, short tips and
  falls (missing planks stay as glowing hollows), long sticks out with red extras. + and missing-piece and take-away and times and divide
  beams in the card's colours. Rock spires (bridges 7 and 14), the Great Gap (2 spires, then the market island), the storm that creeps in
  while he thinks (surge at bridge 10), crystals over every third gap (a right answer within 6 s catches one), evening from bridge 12,
  the finale (a lamp per crystal, rainbow, villagers cross his road). Gear by chapter: rope rails, bridge lamps, faster cart, eagle, golden beams.
- game.js: title, map (6 chapters, 22 islands), run of 20 (4 review from passed levels, misses weighted), reinforce (again at +2, a new fact
  of the level at +7), keypad + keyboard, WHY card with "Remember:" + the lesson's step, end card, handoff ?skill=&from=lesson, window.__sky.
- v2/tests/sky-bridges.js (bank + a whole road at 1366x768 with 2 misses + 4 facts of M4 at 390x844).
- Art: 5 pictures from the 1.0 branch brought into art/ with their catalog rows (game-tex-cliffrock, game-tex-lacquer, game-cloudsea-1/2, game-falls-2).

## NEXT (in order)
1. Look at the storm change and the phone (390x844) layout; fix what reads badly.
2. half.js lines: g3-math/times1..times4 and div2 → sky-bridges; node v2/tests/half.js.
3. Card docs/v2-all/pieces/sky-bridges.md, board.json entry, STATUS row B1; merge into claude/v2-all, build, push.
4. Play as a boy (1366 and phone, two misses), a fresh reviewer (G8: look, correctness, excitement, fun, feel all 5).

## How to check
- node v2/tests/sky-bridges.js (NOBROWSER=1 for the bank only).
- Look: V2_OUT=<dir> node v2/build.js, serve <dir>, open /games/sky-bridges/index.html?lv=A2 (or ?skill=MATH.OPS.L04.04&from=lesson in a frame).
