# Piece: Mrs. Khaver's curriculum = the 2.0 core

- **What the HoS asked, in his words:** "I want all of her stuff integrated ... let the best program win ... it's gonna have to have the color, the graphics, the energy, excitement ... digitalize it ... the students can answer it in their own Chromebook ... this is going to be the core curriculum ... the games ... will be complementing these core skills."
- **Code (folders):** `v2/app/g2-words/` (Word Study Grade 2), word kinds in `v2/app/stage/pv.js`. Plan: `docs/v2-all/khaver-core/PLAN.md`.
- **Open it:** `/program/` (the Core Program review page) → Word Study and Spelling → Grade 2; or `/all/` → "Core curriculum: Word Study, Grade 2".
- **Status:** building. Word Study Grade 2 Units 1-15 (`ws1`-`ws15`) play to Done at 1366x768 (3 stars) and 390 with misses (2 stars), 0 fails (`G2ONLY=g2-words/ws1,...,g2-words/ws5` with `v2/tests/g2-math-pv.js`). One unit maker for all 30 units: `ws-unit.js`; each unit is a data file `wsN.js` from her book (boys' names in sentences; Unit 4 "ham" → "jam", kosher rule). DRAFT, not reviewed. Units 6 and 8 have no proofread page in her book: the note is written in her style. Changes from her book in 11-15: "pew" → "mew" (no church words), Grandpa → Zaidy, the encyclopedia → "a book". Next: Units 16-20 (silent letters, then r-controlled vowels), then up to 30, then her Grade 4 and 5 books.
- **Shared core it uses:** the lesson engine `v2/app/stage/` (decision 4) and the games B1-B8.
- **Its own pull request to main:** none.
- **Open questions:**
  - HOS QUESTION: her books are mostly K-2, and on 12-15 you put K-2 later. Do her K-2 books (Sun Fun, Short Vowel Book, Grade 1 spelling, Number Sense Builders) jump the line, or wait until after Grades 2-5?

## Skill codes (for the Snowline seat, 1G)
Every Grade 2 unit has a code `WS.G2.U01`-`WS.G2.U30` and the reading-ladder rung it belongs to (`ladder`), in `docs/v2-all/program/program.json`. Each lesson (`ws<N>`) teaches unit N. Her word lists per unit: `docs/v2-all/khaver-core/sources/spelling-g2.md`. When a Snowline level for unit N exists, add `game` to its row and the line `'g2-words/ws<N>': { game: 'snowline', ... skill: 'WS.G2.U<NN>' }` to `v2/app/games/half.js`.
