ROW: G-E6 · WORK BRANCH: claude/work-game-G-E6-1 · GATE REACHED: 1 (passed: design page reviewed and fixed)

DONE
- Row claimed (lock claude/claim-game-G-E6, session https://claude.ai/code/session_015qUdtiwmiKCRasRRzBriUM).
- Gate 1: docs/games/designs/G-E6.md, passed by a fresh reviewer after one round of fixes (commits 4ebaa34db, 4711967ee, and the count fixes after them).

NEXT
1. Work that does not wait for the look (master prompt Part 4, gate 0 WHO): the core's input 'world' as its own small pull request (design section 6, "Inputs"; model: the spot/blocks inputs on claude/work-game-core-inputs-1, #1311), with tests.
2. The shared map data file: move the MAPS outlines out of src/CoreKitActs.html into one file both lessons and the game read (no copy); add Natural Earth continents, oceans and the countries listed in design section 6, plus the US state outlines, with a catalog row for the source and licence.
3. The bank src/GameMapsBank.js: every pack question of the 38 rungs with its game form or "lesson only: <reason>"; src/GameMaps.js server levels and answer(); tests (every answer re-derived; no two right targets; distractor rule; GEO lesson-only rule).
4. Gate 2 (the 30-second sample) waits for the kit (G-KIT) to be live.

DECIDED
- Island: The Map Tower (GK_REGIONS id 'maps' in src/GameKingdom.js).
- Game name: The Map Tower. Guide: Reb Gedalya (own guide; not Reb Ezra or Reb Shimon). Mechanic, rungs, chapters, scenes and item kinds: the design page.
- Look A (HoS, G-KIT): a real 3D world with painted surfaces (docs/games/ART-BIBLE.md on claude/work-game-G-KIT-1).

OPEN
- Gate 2 waits for the kit (G-KIT) to be live.

RUN
- (no game code yet)
