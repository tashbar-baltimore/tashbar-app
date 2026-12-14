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

## NEXT (exact)
1. Check look7 (normal, slow, monkey): no errors, monkey 5 min clean, slow run usable.
2. Fresh gate-2 reviewer plays the sample (pictures + video) with the gate-5 briefs: fun 5, feel 5, broccoli test. Fix what it finds.
3. Art orders SENT 2026-12-14 (thread 1a2732a6c6ac4a75): check the inbox; add arrivals to art/ with catalog rows.
4. Gate 3: server changes in src/GameSky.js (level order per ladder, A7, FX, practices L02.*, FX target 2500) + tests (games.js, gameduel.js, dailyplan.js pin A1..S2), migration test; boss core change; C-FLOW handoff.

## Decided and why
- Rebuild, not polish: the old mechanic fails D1 ("type, a stone appears"); the 2D canvas fails Look A / TASTE 22, 24.
- Level ids stay, so no boy loses progress; L03.03 mastery is kept.
- K-1 rungs stay with the K-1 math games.

## Open
- Art orders written, not sent (docs/games/designs/G-E1G-art-orders.md). Try game-island-2 and game-plank-2 models.

## Checks
- `node tests/run.js` single parts: tests/lib/games.js (game core), tests/lib/gamecheck.js (ladder order).
