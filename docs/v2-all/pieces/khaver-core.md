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

## Snowline (the game half of Word Study; seat 1G)
- **Lessons done to skill 15; game levels done to skill 15.** Snowline levels WS1-WS15 = Word Study Grade 2 Units 1-15, same codes (`WS.G2.U01`-`U15`), 706 items from her unit lists, kinds: read the word, sort it to its spelling pattern, the word that fits her sentence, the rhyme. Every run mixes in all earlier units (more review as the levels go up). Lesson Done → "On to Snowline" opens the same level (`HALF.map`, `?skill=`).
- **How to add a level:** when the lesson seat adds `g2-words/wsN.js`, run `node v2/app/games/snowline/mk-ws.js` (codes come from program.json; it fails if a code is missing), add the `half.js` line and the `game` field in program.json, `<script src="../games/half.js">` on the ws page, then `node v2/tests/snowline.js` and `node v2/tests/half.js`.
- **Decided:** the old Grade 3 ladder rungs (c9+) stay in `bank.js` but are not played until their lessons exist. Answer keys a reviewer finds unclear go in `BLOCK` in mk-ws.js, never edited by hand in ws-bank.js.
- **Answer-key review 1 (fresh reviewer, 2026-12-16):** 16 items had two right gates (a decoy also fit the sentence or also rhymed), a non-word (sox, joe) or no gate for the word (we): all left out through `BLOCK` / `NOTWORD` in mk-ws.js. 706 items remain.
- **Next:** levels for Units 16+ as the lessons land; then gate 6 (HOS LOOK).
- **Not mine:** `v2/tests/half.js` fails on sky-bridges A1-A6 (math rungs with no lesson): the Sky Bridges seat.

- **Rules check (2026-12-16, LAUNCH-PROMPT 4b):** the Core Program page now shows each lesson as MEETS THE RULES or FAILS with the reasons (`docs/v2-all/program/audit.json`, from `audit.py`). Fix this seat's FAILS before building more; the independent review goes in the same batch (`docs/v2-gallery/reviews/`).

## Word pictures (seat ART-PX, Pixabay; prompt `docs/v2-all/program/PIXABAY-PROMPT.md`)
HANDOFF (2026-12-16, session_01JPKZXFxD9HeENJjxthcf2T)
- **How it works:** `v2/app/g2-words/ws-unit.js` has `PIC` (word -> `/pics/px-<word>.webp`, written out in full so the 2.0 build copies it). The picture shows on that word's spelling items, never in the test. Catalog rows: `art/CATALOG.md`, `px-*`, author and Pixabay page on each.
- **Done, Grade 2 Units 1-10 (31 pictures):** cat pin (U1 warm-up) · hut tub bun fog (U2) · grass crack milk belt (U3) · bag cap jam rake (U4) · pipe (U5) · box fox dog lock pot cone rope (U6) · ice mice cage (U8) · trash phone sting (U9) · splash shrub throne (U10). Look: flat drawings on white.
- **Checked against every unit's sentence:** "can" (U1, "I can help") gets no picture; "home" was rejected (its round window bars make a cross).
- **No good picture found (left without one):** plum, cub, mule (only donkeys), huge, barge, space, spring, fin, cape, five, hike, wag, fix, six. (Unit 7 has pictures only for its warm-up words box and rope.)
- **Next:** Grade 2 Units 11-15 (nail train hay leaf bee queen keys coat toast toe cube music menu ...), then Grade 4 Units 1-28, Grade 5 Units 1-20, then Grammar and Grade 2-4 math word problems (step 8). Tools: scratch scripts `pxfind.py` (contact sheet per word, banned tags dropped) and `pxsave.py` (large image -> `art/originals` + 800px WebP) are short; rewrite them from the prompt if the scratchpad is gone.
- **How to check:** `G2ONLY=g2-words/ws1,...` with `v2/tests/g2-math-pv.js` (0 fails at 1366 and 390), then `audit.py`.
## Review WS-G2-A (Units 1-15), 2026-12-16, by REV1 (session_01BjE2DZ2iqoc2VZDc1hhDvv; did not build them)
Result: **Needs work** (file `docs/v2-gallery/reviews/g2-words.json`). All 15 reach Done at 1366 and 390 (30 OKs, 0 fails), and the rules check finds nothing else wrong. Fixed since the first review: the had/has blanks, decoy tiles, extra boxes, Dan's note.

**Every wrong answer:**
- ws1, ws2, ws9: a sentence blank that two words fit, and Units 1-10 do not say the word (ws-unit.js `spellSent` says it only when `cfg.teams` is set): "I have ___ sefarim." (six or ten), "The ___ is baking in the oven." (bun or pie), "Is ___ a good book to read?" (that or this).
- ws12: "Long i before t? Write igh." (teach 1, the WE3 hint, the What went wrong? why) is false (kite, bite, white). "Long i at the end of a short word: y." (Who's right? why) is false, and the unit's own tie, lie and high show it.
- ws13: "Long o before st or ld? Just o." is false for st (cost, lost), and the unit's own toast shows it. Keep ld; teach most as a word to learn.

**The 3 changes that matter most:**
1. In ws-unit.js `spellSent`, say the word for every grade (`hear: w + '. ' + ...`). One fix, every unit.
2. Show the lesson it builds on: ws-unit.js never uses `cfg.builds` (RULES.md NEVER BEND 3), and `builds` is empty in ws6-ws15. Fill it and show it under the "I can" line.
3. Rewrite the false rules in ws12 and ws13 (above). Then ask for a re-review in the queue.

Smaller notes, one per unit, are in the review file's `change` lists (for example: the ws1/ws2 hookb emojis; the ws11 clue for break; the ws8 "out of range" sentence; the Fix it spell showing exactly as many boxes as letters).
