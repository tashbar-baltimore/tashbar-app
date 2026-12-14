# HANDOFF: G-E1G The Sky Bridges, rebuilt for games master prompt 3.1

**Row:** G-E1G (BOARD). **Branch:** claude/work-game-G-E1G-4. **Design:** docs/games/designs/G-E1G-v31.md.

## Done
- Gate 1 design page written (2026-12-14). Chapter 1 first; the number he answers IS the beam length (D1 broccoli test passes).

## Gate 1 status
- Two fresh reviews (2/5, then 3/5); all 26 points fixed in the design page. Big change: the far cliff is in view; each gap has a random width and its own plank size, so nothing can be counted.

## Gate 2 in progress (2026-12-14)
- src/GameSkyUI.html: the 2D canvas world is deleted; new 3D world on the kit (islands, crane, beam cut to his number, misses short/long with the glowing piece, the Great Gap finale with lanterns and rainbow, flat fallback, ramp + reviewOk keep the last 3 stones on his level).
- Core: world.answer res now carries `his` (what he typed). Kit: new `rope` texture (game-tex-rope.webp).
- Look harness: tools/screens/sky-bridges.js OUTDIR [levels] [ways].

## NEXT (exact)
1. Run the look harness, look at every picture, fix what is wrong (first run found the missing rope texture).
2. Gate 2 (rest): build the 30-second sample in src/GameSkyUI.html on the kit (src/GameKitStage.html, Look A): near cliff, crane, plate, keypad, beam cut to the typed number, two-colour planks, land/settle, wrong = short/long with the gap glowing, camera dolly to the next gap. Server: GameSky.js skill tags per the design's rung table, new A7 and FX levels, masters per rung.
3. Look harness tools/screens/sky-bridges.js: frames tap→motion, greyscale scenes, monkey run.

## Decided and why
- Rebuild, not polish: the old mechanic fails D1 ("type, a stone appears"); the 2D canvas fails Look A / TASTE 22, 24.
- Level ids stay, so no boy loses progress; L03.03 mastery is kept.
- K-1 rungs stay with the K-1 math games.

## Open
- New art orders (beam lacquer planks, island underside, cloud sea): write docs/games/designs/G-E1G-art-orders.md at gate 2. Art never blocks: kit stand-ins until then.
- Three new sound clips (saw zip, wood thunk, chord).

## Checks
- `node tests/run.js` single parts: tests/lib/games.js (game core), tests/lib/gamecheck.js (ladder order).
