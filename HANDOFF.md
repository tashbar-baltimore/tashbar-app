ROW: G-K2 · WORK BRANCH: claude/work-game-G-K2-1 · GATE REACHED: 1 (design v6 after review 5; sixth fresh review next; chapter 1 = A1-A4, 80 items, only words each lesson teaches with their meaning; tests pass)

DONE
- Claimed G-K2 (lock claude/claim-game-G-K2, session https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm).
- Design page docs/games/designs/G-K2.md: The Star Chart (aim a telescope at the star that holds the word's meaning), 18 Chumash word rungs LK.CHU.L02.02-L08.02, 25 levels, 5 chapters, 9 scenes, every meaning rung listed with why it is not a game.

NEXT
1. A NEW fresh reviewer checks design v2 (v1 rejected: too like The Word Tower, Hebrew stars moving, check kinds not covered, pace). v2: a fixed sky of word families (sort, then meaning), Hebrew stars fixed in place, item kinds aim/front/lit/find/trace/recall/count/hidden/binyan, a per-rung coverage table.
2. Server side (does not need the kit): src/GameStars.js with GC_GAMES.stars (levels A1-E2, skill per level, masters), the word banks taken from each rung's lesson (src/OneBiteDataKodesh.html lines 1041-1056 for L02-L04.03; packs/KodeshMore.html for later rungs), answer(); tests in tests/lib/games.js style: every answer, no Divine Name in any phrase, no two right stars.
3. Gate 2 (30-second sample) once the kit's world (G-KIT, claude/work-game-G-KIT-1) is usable.

DECIDED
- Game id `stars`, name The Star Chart, guide Reb Tuvia, island The Study Hall (GK_REGIONS `study`).
- The Hebrew word never moves (L3); only the telescope moves and meaning stars light. No pasuk or phrase with any Divine Name form, not even אלקים.
- Ladder = LK.CHU in curriculum-index id order (Placement.js plIdxList_). Meaning rungs (Rashi, translating a pasuk, summaries, who speaks) are LESSON, never levels.
- Mishnah/Gemara words come later (chapter 6 on), after chapter 1 passes gate 6.
- Look A (HoS, for every game).

OPEN
- HOS QUESTION for the pull request: Hebrew read-aloud from Ashkenazi recordings (G-K3 list) or no Hebrew read-aloud until they exist?
- Kit B11 check must read the LK ladder from the curriculum index (tell G-KIT).

RUN
- (no game checks yet; the kit's tests/lib/gamecheck.js is not on main)
