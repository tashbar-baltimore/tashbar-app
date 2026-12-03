ROW: G-E6 · WORK BRANCH: claude/work-game-G-E6-1 · GATE REACHED: 1 passed; server for chapter 1 built (gate 3 work that does not wait for the look)

DONE
- Row claimed (lock claude/claim-game-G-E6, session https://claude.ai/code/session_015qUdtiwmiKCRasRRzBriUM).
- Gate 1: docs/games/designs/G-E6.md, passed by a fresh reviewer after one round of fixes (commits 4ebaa34db, 4711967ee, and the count fixes after them).
- Server, chapter 1 (Flight School: A1 Four ways, A2 Go around, A3 Read the key, A4 The week and the year; 81 items): src/GameMaps.js. Test tests/lib/gamemaps.js (in tests/run.js): one item shape [op, prompt, RIGHT, targets, extra], every answer re-derived from the valley, lists and calendar, ladder order, word-card cap, $4.00 for 20, mastery of SS.GEO.L02.02, HIST evidence only. Passes.

NEXT
1. Work that does not wait for the look (master prompt Part 4, gate 0 WHO): the core's input 'world' as its own small pull request (design section 6, "Inputs"; model: the spot/blocks inputs on claude/work-game-core-inputs-1, #1311), with tests.
2. The shared map data file: move the MAPS outlines out of src/CoreKitActs.html into one file both lessons and the game read (no copy); add Natural Earth continents, oceans and the countries listed in design section 6, plus the US state outlines, with a catalog row for the source and licence.
3. Chapter 2 server levels (B1-B6: continents and oceans, land and water, globe and map, kehillos, timelines) in src/GameMaps.js, same item shape (ops place, landform, slot, year, word), with their pack questions (node scratch dump of packs/SocialMore.html per rung) and re-derivation checks in tests/lib/gamemaps.js. Then the bank listing of every pack question with its game form (design section 1): every pack question of the 38 rungs with its game form or "lesson only: <reason>"; src/GameMaps.js server levels and answer(); tests (every answer re-derived; no two right targets; distractor rule; GEO lesson-only rule).
4. Gate 2 (the 30-second sample) waits for the kit (G-KIT) to be live.

DECIDED
- Island: The Map Tower (GK_REGIONS id 'maps' in src/GameKingdom.js).
- Game name: The Map Tower. Guide: Reb Gedalya (own guide; not Reb Ezra or Reb Shimon). Mechanic, rungs, chapters, scenes and item kinds: the design page.
- Look A (HoS, G-KIT): a real 3D world with painted surfaces (docs/games/ART-BIBLE.md on claude/work-game-G-KIT-1).

- Item shape for every kind: [op, prompt, RIGHT, targets ('|'), extra]; answer() is d[2] when it is a lit target. Valley, key map, lists, days and months live once in src/GameMaps.js (the page reads the same ids).
- A2 'Go around' stays on 4 directions (N, E, S, W): the rung (Grade 1) teaches only four, so the design's 'NE, SE, SW, NW from A2' is dropped (fix the design page line in section 6 when next touching it).

OPEN
- NEVER merge src/GameMaps.js before its page (src/GameMapsUI.html): src/DailyPlan.js puts a game that masters a boy's next lesson on his list by itself, so a server-only game would send boys to a game with no page. It goes live only in the game's own pull request (gate 5).
- Gate 2 waits for the kit (G-KIT) to be live.

RUN
- (no game code yet)
