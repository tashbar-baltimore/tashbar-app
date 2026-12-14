# HANDOFF: G-E1G The Sky Bridges, rebuilt for games master prompt 3.1

**Row:** G-E1G (BOARD). **Branch:** claude/work-game-G-E1G-4. **Design:** docs/games/designs/G-E1G-v31.md.

## Done
- Gate 1 design page written (2026-12-14). Chapter 1 first; the number he answers IS the beam length (D1 broccoli test passes).

## Gate 1 status
- Two fresh reviews (2/5, then 3/5); all 26 points fixed in the design page. Big change: the far cliff is in view; each gap has a random width and its own plank size, so nothing can be counted.

## Gate 2 in progress (2026-12-14)
- src/GameSkyUI.html: the 2D canvas world is deleted; new 3D world on the kit (floating islands, builder's cart, beam cut to his number in lacquered blue/gold planks, misses short/long with the glowing piece, the Great Gap finale with lanterns and rainbow on granite piers, flat fallback, ramp + reviewOk keep the last 3 stones on his level).
- Core: world.answer res now carries `his` (what he typed). Kit: `rope` texture id (file game-tex-rope.webp).
- Look harness: tools/screens/sky-bridges.js OUTDIR [levels] [ways] (normal, calm, slow, monkey).
- look6 (A2, A6): no page errors; plain meshes 0 (Look A); Chromebook software-3D 9-12 fps, calls 184/250, tris 10k; phone 27-40 fps.
- Fixed from pictures: dark/black planks (light lacquer + emissive floor), untextured model parts painted, the crane read as a gallows (now a plank cart), brick piers now granite.
- Art and sound orders: docs/games/designs/G-E1G-art-orders.md (NOT SENT yet; stand-ins in the game).

- Gate-2 review round 1 (2026-12-14): FAIL (look 2, flat 1, feel 2, excitement 2, fun 2; correctness 5). Fixed in round 1: miss keeps his beam + ghost of the right beam; long misses capped at 3 planks past the cliff; landing drop/bounce/dust/plank-by-plank light + tick; kick on every right landing; no sparkle glitter; pier fixed (no clipping, stepped); rock islands (32 segments, noise), far islands lower and varied; landmarks per island, market island with stalls, flock, piers rising from stone 14; finale rainbow/lamps fixed; phone framing tighter, bigger cut-outs, contact shadows, sway; painted flat version with its own finale; island-chain map; sky words (Beams, "Your beam:", map); +? why picture uses the real total; harness greyscale/blur copies; monkey stays in the round; 3D timers stop when it goes flat.
- NOT a game bug: "The Kingdom could not open" in the monkey run = the harness's stand-in server has no gcKingdom.

- Gate-2 review round 2: FAIL (look 2, flat 1, D1 3, feel 3, excitement 2, Grade 2 4, correct 5, D7 4, fun 2). Fixed: long miss props up and stays until the next item; glow + ghost; phone framing in the free band; chain pull-back every 5 stones; guide follows; wood planks; mill (sails spin on a landing) and well; rope streak glow at 5 in a row; grow-in; calm ramp; finale bow; flat version rebuilt (scrolling chain, props, tilted misses, finale crossing). Core: the typed number on the miss card is struck diagonally (still an <s>). Draw calls cut to 239/250 (fewer kept bridges/islands).
- look12 (A6, A2; normal + calm): no page errors either size; cb 3D calls 239, tris 16k; phone 3D 21-30 fps.
- Gate 3 server done (GameSky.js): order A2,A4,A3,A1,A5,A6,A7 | S1,S2,FX | M; rung tags; A7 missing piece; FX fact flash (target 2500); practices list; tests updated (games, gameduel, dailyplan, gapmap, kingdom) all pass singly.

- Round 3: FAIL (look 4, flat 3, D1 4, feel 3, excitement 3, Grade 2 4, correct 5, D7 3, fun 2). Fixed: miss camera in, streak swoop + villager crossings, finale villagers, blue-and-gold wrong sums, piers in cliff rock with banners, painted cloud sea, flat rainbow/wrong piece, core big typed number and round-sized star line. Art 1-4 ARRIVED and in art/ + the game. look14: plain 0, calls 249/250, no page errors.

- Round 4: FAIL (correct 3: capped long beam turned all blue). Fixed with the round-4 list (true-length long misses in blue/gold, steeper tilt, slower swing, thicker planks, landing lean-in, islands out of the gap band, cliff-rock pier caps, finale at bridge level, flat villagers, gold missing piece, a surprise every ~15 s). look16: plain 0, calls 228, no page errors.
- C-FLOW (the handoff) started in a separate worktree /home/user/tashbar-flow on branch claude/work-flow-C-FLOW-1 (plan in that branch's HANDOFF.md).

- Round 5: FAIL (correct 3: flat missing piece always gold). Fixed (plank-by-plank colours, ghost lifted, solid glow, longer payoff, phone framing, 25-degree long miss, shorter piers, lower swing, no grey props, windy gaps). look18: plain 0, calls 227, no page errors.

## NEXT (exact)
1. Gate-2 review round 17 with a NEW reviewer (brief: add a Round 17 section; pictures sky/look41 in the scratchpad, or run tools/screens/sky-bridges.js with `timeout 2400`). Rounds 13-16 all FAILED at about (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3): small fixes no longer move the 3s. In since round 13: hollow glowing missing planks (3D and flat), short miss falls into the gorge, lighter red extras, demo is only a short swing that falls, blue cloud sea, tapered pier with no banner, the storm rolls in on a miss, THE DAY MOVES ON (warm veil from bridge 12, golden by the Great Gap; flat gradient too), THE COUNT (planks grow one by one with ticks), nine island settings in turn, soft flat rainbow, plain zero hints. What the reviewers still ask for: (a) something new every 15 s (events, not just settings); (b) the phone play strip is ~150 px between the core card and keypad (a shared-core change, its own PR); (c) painted storm bank, walk cycles, flat house (art orders 10-12, emailed 2026-12-14, nothing back yet); (d) a countable count (60 ms a plank, land after the last one: needs the right-answer timers moved); (e) hide the core's speed chip at 0.0. Staff preview: https://claude.ai/artifact/5udUJjQsRpRvnjMAcrPjhN (rebuild with scratchpad site/tool/build-game.js + pack.js). C-FLOW 2a is PR #1472: blocked only by flaky test-kit part 1 (sign-in doorway, then pet-in-lesson; both pass alone; one re-run used, commented).
   C-FLOW step 1 is its own PR: tashbar-baltimore/tashbar-app#1469 (branch claude/work-flow-C-FLOW-1).
2. Gate 3 rest: C-FLOW handoff from the SHOW ME of MATH.OPS.L02.04 etc. ("game replaces practice"), first-round teaching (1+1 with the 2 key pulsing, then 2+2), masters gets the rung keys together with C-FLOW, Great Gap boss core change, handoff test.
3. OPEN (core): question card height; end card "Get a star for: 9 out of 10"; map card opacity.
4. Art 1-4 ARRIVED (in). Art orders 8-9 ARRIVED 2026-12-14 (in art/ and the game); were SENT 2026-12-14 (thread 1a2732a6c6ac4a75): check the inbox; add arrivals to art/ with catalog rows. Sounds 5-7 not found yet. Rim light on cut-outs and the waterfall wait on that art.

2. BEFORE ANY PR from this branch: tests/lib/games.js page() fails 9 checks on this branch (found 2026-12-14, the same with and without the round-16 count change): placement saves only 2 answers (needs 4) at 1366 and 390; mapTop / trail map / chapter goal at the top of the map; the River Gorge and High Falls 'grows' checks (stones lifted by runs of 3, gust counts, 20 in a row anchors every gust). They test the old world's hooks; the rebuild must either bring those back or the test must be updated to the 3.1 design in the same PR (never weakened). Run alone with a scratch runner like scratchpad flow/games.js.

## Decided and why
- Rebuild, not polish: the old mechanic fails D1 ("type, a stone appears"); the 2D canvas fails Look A / TASTE 22, 24.
- Level ids stay, so no boy loses progress; L03.03 mastery is kept.
- K-1 rungs stay with the K-1 math games.

## Open
- Try game-island-2 and game-plank-2 models.

## Checks
- `node tests/run.js` single parts: tests/lib/games.js (game core), tests/lib/gamecheck.js (ladder order).
