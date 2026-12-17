# Piece: Mrs. Khaver's curriculum = the 2.0 core

- **What the HoS asked, in his words:** "I want all of her stuff integrated ... let the best program win ... it's gonna have to have the color, the graphics, the energy, excitement ... digitalize it ... the students can answer it in their own Chromebook ... this is going to be the core curriculum ... the games ... will be complementing these core skills."
- **Code (folders):** `v2/app/g2-words/` (Word Study Grade 2), word kinds in `v2/app/stage/pv.js`. Plan: `docs/v2-all/khaver-core/PLAN.md`.
- **Open it:** `/program/` (the Core Program review page) → Word Study and Spelling → Grade 2; or `/all/` → "Core curriculum: Word Study, Grade 2".
- **Status:** building. Word Study Grade 2 Units 1-15 (`ws1`-`ws15`) play to Done at 1366x768 (3 stars) and 390 with misses (2 stars), 0 fails (`G2ONLY=g2-words/ws1,...,g2-words/ws5` with `v2/tests/g2-math-pv.js`). One unit maker for all 30 units: `ws-unit.js`; each unit is a data file `wsN.js` from her book (boys' names in sentences; Unit 4 "ham" → "jam", kosher rule). DRAFT, not reviewed. Units 6 and 8 have no proofread page in her book: the note is written in her style. Changes from her book in 11-15: "pew" → "mew" (no church words), Grandpa → Zaidy, the encyclopedia → "a book". Next: Units 16-20 (silent letters, then r-controlled vowels), then up to 30, then her Grade 4 and 5 books.
- **Shared core it uses:** the lesson engine `v2/app/stage/` (decision 4) and the games B1-B8.
- **Its own pull request to main:** none.
- **Open questions:**
  - ANSWERED (HoS 2026-12-16: "Yeah, why not?"): her K-2 books (Sun Fun, Short Vowel Book, Grade 1 spelling, Number Sense Builders) come in NOW, as Levels K and 1 (seats 1L0 and 2L0 in LANES.md).

- **Note from 1L2 (2026-12-16, WS-G5-E review):** `ws-unit.js` now shows a third speller in the Together Who's right? when a unit's `who` has `c:` (a second, different wrong spelling, not a real word; RULES 12, MISTAKES 63). All 56 Level 4-5 units have it; the Level 2 units show 2 spellers until `c` is added to each `who`.

## Skill codes (for the Snowline seat, 1G)
Every Grade 2 unit has a code `WS.G2.U01`-`WS.G2.U30` and the reading-ladder rung it belongs to (`ladder`), in `docs/v2-all/program/program.json`. Each lesson (`ws<N>`) teaches unit N. Her word lists per unit: `docs/v2-all/khaver-core/sources/spelling-g2.md`. When a Snowline level for unit N exists, add `game` to its row and the line `'g2-words/ws<N>': { game: 'snowline', ... skill: 'WS.G2.U<NN>' }` to `v2/app/games/half.js`.

## Snowline (the game half of Word Study; seat 1G)
- **Lessons done to skill 15; game levels done to skill 15.** Snowline levels WS1-WS15 = Word Study Grade 2 Units 1-15, same codes (`WS.G2.U01`-`U15`), 706 items from her unit lists, kinds: read the word, sort it to its spelling pattern, the word that fits her sentence, the rhyme. Every run mixes in all earlier units (more review as the levels go up). Lesson Done → "On to Snowline" opens the same level (`HALF.map`, `?skill=`).
- **How to add a level:** when the lesson seat adds `g2-words/wsN.js`, run `node v2/app/games/snowline/mk-ws.js` (codes come from program.json; it fails if a code is missing), add the `half.js` line and the `game` field in program.json, `<script src="../games/half.js">` on the ws page, then `node v2/tests/snowline.js` and `node v2/tests/half.js`.
- **Decided:** the old Grade 3 ladder rungs (c9+) stay in `bank.js` but are not played until their lessons exist. Answer keys a reviewer finds unclear go in `BLOCK` in mk-ws.js, never edited by hand in ws-bank.js.
- **Answer-key review 1 (fresh reviewer, 2026-12-16):** 16 items had two right gates (a decoy also fit the sentence or also rhymed), a non-word (sox, joe) or no gate for the word (we): all left out through `BLOCK` / `NOTWORD` in mk-ws.js. 706 items remain.
- **Next:** levels for Units 16+ as the lessons land; then gate 6 (HOS LOOK).
- **LANDED for 1G (1L, 2026-12-17): Units 16-20** (`g2-words/ws16`-`ws20`, codes WS.G2.U16-U20, `lesson` set in program.json). Word lists in each file's `groups`; sound-alike words carry a `cue` (deer/dear, pair/pear, fare, there/where): a Snowline gate that asks for one of them needs the sentence, never the bare word. Their game half says Coming soon until levels WS16-WS20 exist.
- **LANDED for 1G (1L, 2026-12-17): Units 21-30** (`g2-words/ws21`-`ws30`, codes WS.G2.U21-U30, `lesson` set in program.json): Snowline levels WS21-30 can be made from their `groups` (Units 21-25 passed review; 26-30 in review).
- **REQUEST from 1L0 (2026-12-16): Level 1 slopes WS.G1.U01-U10** (lessons `v2/app/g1-words/ws1`-`ws10`, codes in program.json; their game half says "Coming soon" until then).
  Each unit file calls `L1U(cfg)` (not WSU): `cfg.words` (12 words), `cfg.SENT` (one-blank sentences, 6 words or fewer), `cfg.heart`, `cfg.chain`; Units 6-10 also `cfg.pat.sort` (two sound piles of picture words) and `cfg.pat.read`.
  Rhyme families: `RIME` in `v2/app/g1-words/l1-unit.js` (first word is the spoken target). Pictures only from the one-name lists there (MISTAKES 34). A Level 1 boy reads only CVC words in Units 1-5.
- **Not mine:** `v2/tests/half.js` fails on sky-bridges A1-A6 (math rungs with no lesson): the Sky Bridges seat.

- **Rules check (2026-12-16, LAUNCH-PROMPT 4b):** the Core Program page now shows each lesson as MEETS THE RULES or FAILS with the reasons (`docs/v2-all/program/audit.json`, from `audit.py`). Fix this seat's FAILS before building more; the independent review goes in the same batch (`docs/v2-gallery/reviews/`).

## Word pictures (seat ART-PX, Pixabay; prompt `docs/v2-all/program/PIXABAY-PROMPT.md`)
HANDOFF (2026-12-16, session_01JPKZXFxD9HeENJjxthcf2T)
- **How it works:** `v2/app/g2-words/ws-unit.js` has `PIC` (word -> `/pics/px-<word>.webp`, written out in full so the 2.0 build copies it). The picture shows on that word's spelling items, never in the test. Catalog rows: `art/CATALOG.md`, `px-*`, author and Pixabay page on each.
- **Done (2026-12-16, 63 pictures):** Grade 2 Units 1-15: cat pin hut tub bun fog grass crack milk belt bag cap jam rake pipe box fox dog lock pot cone rope plum ice mice cage trash phone sting splash shrub throne nail train hay steak light coat toast bee (same picture as sting) leaf pony keys cube music. Grade 4 Units 1-9: shelf bell mill dock gate tray peach honey valley mole scroll submarine chair pitcher kitchen screw carpet fort torch. Look: flat drawings on white.
- **Turned down after a close look:** home (window bars make a cross), key (an old key whose cut-outs make a cross; a yellow key with a printed serial number), reef (the fish fills the picture), float/mow/clay (the picture would make him spell boat, mower, pot), "can" in G2 U1 ("I can help").
- **No good picture found:** cub, mule, huge, barge, space, spring, fin, cape, five, hike, queen (a woman), sleigh, menu, rubber band, door bolt, subway (printed numbers), ram's horn, spoonful, cash (printed numbers).
- **Next:** Grade 4 Units 10-28 (concrete words: bird shirt turkey knife knot thumbs lamb circus city stage bridge badge wedge clams benches babies campfire railroad snowstorm fishbowl bedroom food tooth wood foot coin cloud crowd town straw blossom fossil blanket basket napkin bison clover tiger paper robot spider cabin planet river ladder anchor doctor collar cellar pebble bubble puddle apple pickle marble candle table robin penguin raisin wagon lemon dragon flower flour knight...), then Grade 5 Units 1-20, then Grammar and Grade 2-4 math word problems (step 8). Pixabay rate-limits after many downloads in a row: the save script waits and retries.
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

### Word pictures: switched to a storybook set (2026-12-16, seat ART-PX)
- HoS looked at the Pixabay drawings: "pretty dumb ... lame. We're used to great pictures." He chose option 1: a matching watercolor storybook set from his image account.
- Done: `PIC` in `v2/app/g2-words/ws-unit.js` is now empty, so no clip art shows (the mechanism and `cfg.pics` stay). The 63 `px-*` files already in `art/` stay in the library (nothing is deleted without the HoS); the 40 drawings never committed were dropped.
- Ordered: `docs/art-orders/WS-WORDS-1.md` (152 pictures, `ws-w-<word>.png`), sent as a reply in the WS-KIT-1 email thread.
- Next: when the pictures arrive, check each against its line, add it to `art/` (original, 800px WebP, catalog row), then fill `PIC` one unit at a time and test with G2ONLY at 1366 and 390.
- 2026-12-16 06:00: WS-WORDS-1 batch 1 (36 of 152) arrived in the Drive art inbox, all checked and passed (milk: the clean re-send `ws-w-milkb.png`). In `art/` as `ws-w-<word>` and in `PIC` for G2 Units 1-10. G4 U13-14 turn `badge` off (there it is a prize pin; ours is a police star). G2ONLY ws1, ws3, ws6, ws8, ws10 and G4 ws13: 0 fails; looked at ws8 at 1366 and 390.
- A scheduled check runs every 3 hours (HoS 2026-12-16: "check pictures that come in ... send them to the right place ... so the builders that need them can know"): new WS-WORDS-1 pictures go in as above; pictures for other orders get a note to their builder (GitHub issue "Picture arrivals").

## Re-review 3 of WS-G2-A, 2026-12-16, by REV1 (session_01BjE2DZ2iqoc2VZDc1hhDvv)
Every point of re-review 2 is fixed, and the new world-kit pictures pass the picture rules. **ws1, ws2, ws4, ws5, ws6, ws7, ws11, ws13 and ws14 now MEET THE RULES.** Then I tested every rule the units state against 5 common words (VERSION 3, A.2). Six units still teach a rule that breaks:
- ws3: "Short vowel, then /s/ at the end? Write ss." breaks on bus, yes, this, us and gas. Say "Often ss".
- ws8: "g before e says /j/" breaks on get, gear and geese. Say "often". "c before e says /s/" is right.
- ws9, and ws10 teach 3: "Short vowel, then /ch/ ... tch" breaks on much, such, rich and which. Say "Often tch" and name those four.
- ws12 teach 3: "i before ld or nd says long i" breaks on wind. Say "often". ws12 Who's right? why: "y at the end says long i" breaks on pony and happy. Say "In a one-part word".
- ws15 teach 3: "/k/ at the end of a long word: c" breaks on attack and backpack, and "long word" is teacher talk. Say "At the end of a two-part word, /k/ is often c".
- Not wrong, but worth doing: the ws4-ws7 sort hints say "Silent e at the end? Then a says its name". Add "most often" or name the heart words that break it (have, give, come).
The rules that held: ck, ll and dge after a short vowel; c before e; ai/oa/ow/y with "often".
- Picture check 2026-12-16 09:07 UTC: nothing new since 05:34 (quiet check 1). WS-WORDS-1 still open: 116 of 152 to come.
- Picture check 2026-12-16 12:09 UTC: nothing new (quiet check 2). WS-WORDS-1 still open: 116 of 152 to come.

## Level 1 Word Study (seat 1L0, session_0185JPkvHnppgFTTxCeAQUBp)
- Units 1-5 (short a, i, o, e, u): `v2/app/g1-words/ws1`-`ws5`, maker `l1-unit.js` (Level 1: hear the sounds, picture sorts, word chain). Codes WS.G1.U01-U05. Review asked (WS-G1-A). HANDOFF: `v2/app/g1-words/HANDOFF.md`.
- For 1G (Snowline): the game half asks for skill WS.G1.U01-U05; "Coming soon" until Level 1 slopes exist. Words per unit: the `words` list in each ws file.
- 2026-12-16 15:30: the other 116 WS-WORDS-1 pictures came in (14:00-14:13 UTC); all 152 checked against the order and the picture rules (candle has a Magen David on its holder: fine), stray edge bits from the sheet removed on 23, in `art/` and in `PIC` (Grades 2, 4, 5). G2ONLY g2 ws11, ws14; g4 ws3, ws13, ws22, ws25; g5 ws3, ws14, ws16: 0 fails; looked at g5 ws14 at 1366 and 390. Word pictures are DONE.
- Same check: 69 pictures for 8 other orders (Sky Bridges, Case Files, Builders' Yard, Snowline, Midbar Dash, reading guides, reading upgrade UP-1, Woodshop) routed to their builders on issue #1489 (comment of 15:00 UTC); none placed by this seat.

## Level 1 Word Study (seat 1L0)
- **Code:** `v2/app/g1-words/` (maker `l1-unit.js`, units `ws1`-`ws10`, answer-key check `check-keys.js`, HANDOFF.md). Codes WS.G1.U01-U10.
- Units 1-5 (short a, i, o, e, u; batch WS-G1-A): reviewed, all Pass; review points fixed (pictures with a second name out of sorts and rhymes; new rhyme families).
- Units 6-10 (blends; sh, th; ch, tch, wh, ph; long a (a_e); long i (i_e); batch WS-G1-B): review asked 2026-12-16. Pattern mode of the same maker: letter teams are one tile, sorts by sound, short-or-long by ear for magic e, word chains.
- Her Grade 1 lists were read only in part: our own words in her pattern (said in each unit file). Game half: Snowline Level 1 slopes still to come (1G).

## Review WS-G1-B (REV4, session_011aBuQqRSLkTiZtmf5vcdfs, 2026-12-16): ws7 Pass; ws6, ws8, ws9, ws10 Needs work
File `docs/v2-gallery/reviews/g1-words-b-rev4.json`. 10 OK, 0 fails; check-keys 0 fails; no wrong answer key. Maker pattern mode: Pass with two changes.
Must fix (scores below 3):
- **ws6 (words 1):** the oops shows "The **fag** waves in the wind." That is a slur; use a misspelling that is no word (e.g. "We ride the **sed** in snow.", w: sled). MISTAKES 38.
- **ws8 (mistakes 1):** the oops RIGHT option "After a short vowel, ch at the end is spelled tch." and the Who's-right hint state the rule with no exception, while much and rich are today's words (MISTAKES 1). Say "most" and name this word.
- **ws9, ws10 (mistakes 2):** "Long a/i needs a magic e at the end." and "Does the a say its name? Then add e." are not always true (rain, day, my, night). Say it for this word: "cake needs a magic e."
The 3 changes that matter most:
1. ws6 oops: replace "fag".
2. ws8/ws9/ws10: no bare rule in an oops answer or hint ("most", or about this word); much and rich get a miss why that names them as the few ch words.
3. Maker: "Say it slowly" by sound units (sh · i · p, c · a · tch, c · a · k · (e)), not letters (MISTAKES 39); spelling boxes = sound units + 1 in pattern mode.

## Review WS-G1-B (ws6-ws10), 2026-12-16, by 3L3 (did not build them) - for 1L0
- Units 11-15 (long o/u magic e; long e; long o; long i; ar, or; batch WS-G1-C): reviewed by REV3 2026-12-16, all Pass, 0 wrong (`docs/v2-gallery/reviews/g1-words-rev3-c.json`). Notes: ws12 hook title marks 'bell' (short e) on a long-e lesson, mark 'teeth'; ws15 picture sort is only ar vs a (add or vs o); ws14 sort has no y/igh picture; ws11 teach1 'it is con'.
Result: no wrong answers; ws7-ws10 Pass 4; ws6 Needs work. Review: `docs/v2-gallery/reviews/g1-words-b-3l3.json`.
The 3 changes that matter most:
1. ws6 oops (fix first): 'The fag waves in the wind.' - flag without the l is a slur. Use frog / fog ('A green fog can hop.', right choice 'A sound is missing: f, r, o, g.'). Read every misspelling aloud before it goes in (MISTAKES 38).
2. ws6 hook: the title is 'A new bell!' but bell has no blend; make it about clap.
3. Maker: the missing-sound question shows two answer boxes for a one-tile answer (sh, ch); check it does not send a boy looking for two tiles.
