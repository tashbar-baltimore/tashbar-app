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

## NEXT (exact)
1. Gate-2 review round 2 with a NEW reviewer (reviews/gate2-brief.md, pictures look9 + look10).
2. Gate 3 (also what review 1 listed as gate-2 #2): lesson handoff from MATH.OPS.L02.04 SHOW ME (C-FLOW), first-round teaching (1+1 with the 2 key pulsing, then 2+2), GameSky.js level order A2,A4,A3,A1,A5,A6,A7 + rung tags + covers/skills incl. L02.*, A7 and FX levels, FX target 2500, tests (games.js, gameduel.js, dailyplan.js), migration test, boss core change.
3. OPEN (core, not this game alone): the struck-through typed number on the miss card can misread (1 like 4); tests/lib/games.js pins the strike, so change it only with the core owner. Question card height (core). End card "Get a star for: 9 out of 10" (core).
4. Art orders SENT 2026-12-14 (thread 1a2732a6c6ac4a75): check the inbox; add arrivals to art/ with catalog rows.

## Decided and why
- Rebuild, not polish: the old mechanic fails D1 ("type, a stone appears"); the 2D canvas fails Look A / TASTE 22, 24.
- Level ids stay, so no boy loses progress; L03.03 mastery is kept.
- K-1 rungs stay with the K-1 math games.

## Open
- Art orders written, not sent (docs/games/designs/G-E1G-art-orders.md). Try game-island-2 and game-plank-2 models.

## Checks
- `node tests/run.js` single parts: tests/lib/games.js (game core), tests/lib/gamecheck.js (ladder order).
