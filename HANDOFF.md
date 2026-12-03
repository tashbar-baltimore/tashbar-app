ROW: G-K2 · WORK BRANCH: claude/work-game-G-K2-1 · GATE REACHED: 1 (design passed; gate 2 waits for the kit's world, G-KIT)

DONE
- Claimed G-K2 (lock claude/claim-game-G-K2, session https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm).
- Gate 1 PASSED (9th fresh review, 2026-12-03): docs/games/designs/G-K2.md. Reviews 1-8 rejected and each fix is in the git log (lookalike -> fixed sky of word families; Kodesh; coverage; BOTH = evidence only; boss rounds and chapter goals; only words each lesson teaches; no pasuk with a Name, even in part or as a run of words).
- Chapter 1 server side: src/GameStars.js (GC_GAMES.stars, levels A1-A4 = LK.CHU.L02.02-L02.05, 80 items, masters {}), tests/lib/gamestars.js (registered in tests/run.js): one right answer per item, fixed sky, taught-words list per rung, letter and day finds, made-order traces, phrases only from the 7 listed pesukim, no word pair from any pasuk with a Name (RUNS from tools/stars-runs.js over the whole Tanach), ladder order, evidence only.
- docs/games/COVERAGE.md row for LK.CHU.

NEXT
1. Chapter 2 server banks (does not need the kit): levels B1-B5 for LK.CHU.L03.01, L03.02, L03.03, L03.07 (see the design's chapter 2 row and coverage table). First add those rungs to TAUGHT in tests/lib/gamestars.js from each lesson's own pairs/sorts/board (src/OneBiteDataKodesh.html lines starting B["LK.CHU.L03.0x"]); only words a lesson teaches WITH their meaning; then write the items; then node tools/stars-runs.js <Tanach OSIS folder> and paste into RUNS; then a fresh reviewer on the new items.
2. Gate 2 (30-second sample of the observatory roof scene) once the kit's world exists (G-KIT NEXT 2-3: tools/game-kit/src/stage.js, director, voice, three.js in web/vendor/). Use the kit; never a private copy. Then src/GameStarsUI.html (TLGAME.register id 'stars', input from the kit), tools/screens/star-chart.js look harness.
3. GK_REGIONS 'study' games: add 'stars' only in the game's pull request (gate 6, label hold).

DECIDED
- Game id `stars`, The Star Chart, guide Reb Tuvia, island The Study Hall (observatory on the Study Hall roof). Look A (HoS).
- Mechanic: a fixed sky; each constellation a family; swing to the family (the sort), then the star (the meaning). Hebrew stars never move; nothing built from holy letters.
- Ladder = LK.CHU in curriculum-index id order; meaning rungs stay lessons; L02.06 (who speaks) stays a lesson; trop is not in this game (HoS, G-K3).
- LK.CHU is BOTH: masters {} (GAME-PLAN section 8, decision 2); every answer is evidence.
- Chapter 1 families: Day 1 light/day/night, Day 2 sky, Day 3 land/a tree (the L02.02 lesson's own sort); The Waters (water); front letters; said/happened lamps; Days 4-6 dim until later rungs.
- Kodesh: phrases only from Bereishis 1:13, 1:15, 1:19, 1:23, 1:30, 2:1, 2:6; other items are rows of single words that never repeat a word pair from a pasuk with a Name.

OPEN
- HOS QUESTION (for the pull request): Hebrew read-aloud from Ashkenazi recordings (G-K3 list), or no read-aloud of the Hebrew word until they exist?
- Kit B11 ladder check must read LK ladders from the curriculum index (Placement.js has none): tell G-KIT.
- For the lesson track (not this game): the L02.02 lesson spells לָיְלָה and שָׁמָיִם (pausal forms); the game uses לַיְלָה and שָׁמַיִם.

RUN
- node -e 'console.log(require("./tests/lib/gamestars.js").server())'   (the game's server checks)
- node tools/stars-runs.js <OSIS Tanach folder>   (after any bank change: copy its output into RUNS in tests/lib/gamestars.js; the Tanach text is never stored here; the Open Scriptures Hebrew Bible wlc/ folder works)
