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
1. Review 1 failed (card docs/v2-all/pieces/sky-bridges.md, "Review 1"); its correctness and feedback points are fixed. Next, the big ones:
   a second move so turns differ (e.g. every 5th bridge a two-fact span, a timed rush across the storm, a choose-the-beam bridge),
   juice (hit-stop and a camera kick on a landing, the boy reacting to a fall, music), and the look (rope-and-plank beams with sag,
   varied islands, better people when the art arrives).
2. G6: 5-minute random tapping, CPU 4x.
3. Review 2 by a fresh reviewer; then the HoS look.
4. Waiting on others: the Grade 2 fact lessons in 2.0 (v2/tests/half.js fails until they exist, on purpose).

## How to check
- node v2/tests/sky-bridges.js (NOBROWSER=1 for the bank only).
- Look: V2_OUT=<dir> node v2/build.js, serve <dir>, open /games/sky-bridges/index.html?lv=A2 (or ?skill=MATH.OPS.L04.04&from=lesson in a frame).
