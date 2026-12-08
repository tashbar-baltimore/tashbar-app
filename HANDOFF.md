ROW: G-E6 · WORK BRANCH: claude/work-game-G-E6-1 · GATE REACHED: 1 passed; server for chapters 1-3 built (gate 3 work that does not wait for the look)

DONE
- Row claimed (lock claude/claim-game-G-E6, session https://claude.ai/code/session_015qUdtiwmiKCRasRRzBriUM). Taken over 2026-12-08 (quiet 5 days) by https://claude.ai/code/session_01Ub8m787SQukuA7a6e5vY2g.
- Gate 1: docs/games/designs/G-E6.md, passed by a fresh reviewer after one round of fixes (commits 4ebaa34db, 4711967ee, and the count fixes after them).
- Server, chapter 1 (Flight School: A1 Four ways, A2 Go around, A3 Read the key, A4 The week and the year; 81 items): src/GameMaps.js. Test tests/lib/gamemaps.js (in tests/run.js): one item shape [op, prompt, RIGHT, targets, extra], every answer re-derived from the valley, lists and calendar, ladder order, word-card cap, $4.00 for 20, mastery of SS.GEO.L02.02, HIST evidence only. Passes.
- Server, chapter 2 (The Globe Hall: B1 continents, B2 oceans, B3 landforms, B4 globe and map, B5 kehillos, B6 earlier and later; 101 more items, 182 in all). GM_PLACES is the one registry of place ids (name, kind, what it is in); the test re-derives names, "its country/continent", years, landforms, and was checked by planting three wrong answers (all caught).

- Server, chapter 3 (The Bay Room: C1 Maryland from the air, C2 How far? (op 'scale', typed on the pad), C3 Baltimore's years, C4 Baltimore's shuls and yeshivos; 73 more items, 255 in all), from the pack questions of SS.GEO.L04.01, SS.GEO.L04.02, SS.HIST.L04.01, SS.JHIST.L04.01 (packs/SocialMore.html). New data: Maryland places in GM_PLACES, GM_MD (positions, so direction items are re-derived), GM_YEARS (the events' years; the order lists must match them), GM_DEEDS (each traveller's place and year; a deliver item lights exactly one that fits). Two new ops: 'scale' (targets = the right miles plus the two usual mistakes, added or just the inches, for the "why" on a miss) and 'deliver' (extra = the traveller). Test re-derives miles and hours, Maryland directions, event years, list order and deliver fits; checked by planting 7 wrong answers (all caught).

NEXT
1. Work that does not wait for the look (master prompt Part 4, gate 0 WHO): the core's input 'world' as its own small pull request (design section 6, "Inputs"; model: the spot/blocks inputs on claude/work-game-core-inputs-1, #1311), with tests.
2. The shared map data file: move the MAPS outlines out of src/CoreKitActs.html into one file both lessons and the game read (no copy); add Natural Earth continents, oceans and the countries listed in design section 6, plus the US state outlines, with a catalog row for the source and licence.
3. Chapter 4 server levels (design table rows 12-18: GEO.L05.01 regions, GEO.L05.02 latitude and longitude, HIST.L05.01 explorers, HIST.L05.02 colonies, JHIST.L05.01 first Jews, HIST.L05.03 Pilgrims) in src/GameMaps.js, same item shape and the same way as chapter 3 (pack questions in packs/SocialMore.html; o[0] is right, t:'order' tiles are in order), with re-derivation checks in tests/lib/gamemaps.js. Wait for the core's 'world' input (step 1) only if the open core pull requests (#1311 inputFor, #1323, #1330, #1332) have landed; they all touch src/GameCoreUI.html, so a 'world' input built before them would clash. Leave out lesson-only questions (design section 1). Then the bank listing of every pack question with its game form (design section 1): every pack question of the 38 rungs with its game form or "lesson only: <reason>"; src/GameMaps.js server levels and answer(); tests (every answer re-derived; no two right targets; distractor rule; GEO lesson-only rule).
4. Gate 2 (the 30-second sample) waits for the kit (G-KIT) to be live.

DECIDED
- Island: The Map Tower (GK_REGIONS id 'maps' in src/GameKingdom.js).
- Game name: The Map Tower. Guide: Reb Gedalya (own guide; not Reb Ezra or Reb Shimon). Mechanic, rungs, chapters, scenes and item kinds: the design page.
- Look A (HoS, G-KIT): a real 3D world with painted surfaces (docs/games/ART-BIBLE.md on claude/work-game-G-KIT-1).

- Item shape for every kind: [op, prompt, RIGHT, targets ('|'), extra]; answer() is d[2] when it is a lit target. Valley, key map, lists, days and months live once in src/GameMaps.js (the page reads the same ids).
- Chapter 3 scale items: the pad answer is a whole number; hours items (push mode) are miles / speed, whole numbers only. The page will show the scale bar and fill the fuel tank to his number.
- A2 'Go around' stays on 4 directions (N, E, S, W): the rung (Grade 1) teaches only four, so the design's 'NE, SE, SW, NW from A2' is dropped (design page section 6 updated).

OPEN
- NEVER merge src/GameMaps.js before its page (src/GameMapsUI.html): src/DailyPlan.js puts a game that masters a boy's next lesson on his list by itself, so a server-only game would send boys to a game with no page. It goes live only in the game's own pull request (gate 5).
- Gate 2 waits for the kit (G-KIT) to be live.

RUN
- node -e "const r=require('./tests/lib/gamemaps.js').server(); console.log(r.fails, r.oks)" (the server check; GitHub runs it in the whole kit)
