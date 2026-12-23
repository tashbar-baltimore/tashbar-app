# Word Study seat WS3 HANDOFF: Level 3 (session_01MRZDZMAPpXnwDoENcex7qi)

## Done
- 2026-12-20: took WS3 (lock `claude/claim-word-study-WS3`, STATUS section H).
- 2026-12-20: wrote the 28 Level 3 rows in `docs/v2-all/program/program.json` (codes `WS.G3.U01`-`U28`, each with skill, "I can", the unit it builds on, 10 words, ladder code, game Snowline; `plan` `/g3-words/wsN.html`, `status` "planned (seat WS3)", so no row links a page that is not built). Word lists and why: `docs/v2-all/khaver-core/sources/spelling-g3-ours.md` (none of her Grade 2, 4 or 5 words; kosher; checked by script). `mk.py` rerun (data.js).

- 2026-12-20: picture orders WS3-1 (28 unit scenes) and WS3-2 (8 growing pieces) written in `docs/art-orders/WS3.md` and SENT. Other growing pieces come from the library `ws-w-*` (bins: screw, nail, rope, pipe, key, lock; snack stand: peach, lemon, honey, pretzel, milk; farm: hay, potatoes, plum, apple, basket; birds: bird, robin, eagle, heron; toys: robot, marble, wagon, train, bubble; garden: fern, shrub, leaf; grocery: box, milk, bag, jam, tuna, pickle; bakery: bun, pretzel, toast, `challah-on-shabbos-tray`; laundry: shirt, blanket, napkin; crane: `game-e5-crane`, wood, ladder; kitchen: kettle, pot, tray, saucer, pitcher; picnic: basket, napkin, blanket, apple; zoo: tiger, bison, pony, penguin, cub, fox; candle shop: candle, marble).
- 2026-12-20: ALL 28 units written in full in `docs/v2-all/pieces/ws3-units/` (`u01_07.py`, `u08_14.py`, `u15_21.py`, `u22_28.py`): 10 words in groups, sentences, clues, rhymes, review and heart words, hook, 3 "watch me", Who's right?, proofread note, What went wrong?, the scene with its growing pieces, the act, and a reteach "another way". `mk.py` there checks them (`check.js`: blanks match, 6 real fixes, right answers right, no grown-up words, every line 8 words or fewer, 10 words = the program.json row) and with `emit` writes `v2/app/g3-words/wsN.js` + `.html` (scene `at`/`places`: the clear middle the order asks for).
- 2026-12-20: WS1's maker upgrade landed; I added once to `ws-unit.js` that `cfg.reteach` may be data (`{way, teach:[...]}`), played on the "watch me" screens, then he writes a word (CHANGES.md).
- 2026-12-20: played units 1-28 locally (emitted, with a stand-in picture that is NOT committed): mistakes.js 0 findings on all; every unit reaches Done at 1366 (3 stars) and at 390 with misses. NOT committed: `v2/build.js` refuses pictures not yet in `art/` (correct: no stand-in scenes), so the pages wait for orders WS3-1/WS3-2.
- 2026-12-20: fresh reviewer (did not write them) read all 28 units. Before fixes: every answer right; lowest "teach" score 3 on units 6, 10, 12, 13, 20, 26, 27; no score under 3. Fixed every finding it gave: build pieces that spelled a wrong word (city/cities, ride/riding, smile/smiled, carry/carried, happy/happier now cut as cit|ies, rid|ing ...), rhymes that did not rhyme (lies/ponies, first/third, loud/crowd, spider/tiger, feel/reread, habit/grab it), rules said too strongly (ore "most often", aw/au, f doubled), grown-up words in lines ("consonants", "closed/open", "soft"), sentences that did not show the word's meaning (21 sentences rewritten; contractions show the two words, e.g. "___ ready. (I am)"), and words swapped: rowboat->window (U5), crowd->power and oyster->annoy (U12), haul->author (U13), grinned->hugged (U18), dried->stayed as a keep-y word (U19), bacon->bagel and hero moved to the long a/e pile (U26), toaster->raincoat and cartoon->teapot (U27). program.json words and "I can" lines updated (U1, U8). Replayed all 28 after the fixes.
- 2026-12-21: ready for the short lesson (TEACH-PRACTICE-DEEPEN 1b): every pile has a `reTry` line (`ws3-units/retry.py`), "Watch me" titles fit "My turn. Just watch.", check.js checks both. Played locally in the short shape (stand-in pictures, Level 3 levels made locally): ws1, ws15, ws24 reach Done at 1366 and 390.
- 2026-12-21: answer-key read of the 28 Level 3 Snowline levels (made locally with `mk-ws.js`, 1,175 items, a helper read them): 41 problems fixed: pile names that hid a group (shr only -> shr, thr; gn -> gn, mb; y -> y, ie / y, ey; cup/snow -> short / long or r; bb/pk -> same / different; ea oa -> ea, ai, oa, oo), 25 sentences rewritten so only one gate fits, 4 fits blocked in `mk-ws.js` BLOCK (G3U14 dishes, glasses; G3U26 pilot; G3U22 redo), unfamiliar rhyme words gone (caper, taper, armor, arbor, barber).

## Next step (exact)
1. When WS3-1/WS3-2 arrive (issue #1489, Art Inbox): check each against its line, add to `art/` with catalog rows; look where each picture's clear middle is and adjust `at`/`places` in `ws3-units/mk.py` if needed; `python3 docs/v2-all/pieces/ws3-units/mk.py emit`; add the 28 pages to `LESSONS` in `v2/tests/g2-math-pv.js` and to `HALF` map in `v2/app/games/half.js` (before `g4-words/ws1`: `'g3-words/wsN': { game: 'snowline', name: 'Snowline', skill: 'WS.G3.UNN', does: 'ski the gates for Level 3 Word Study Unit N' }`), then `node v2/app/games/snowline/mk-ws.js` once the rows list their lessons (`{ page: 'g3-words/wsN', minPaid: 27, product: 6 }`, before `g4-words/ws1`); in program.json set each Level 3 row's `lesson` to `/g3-words/wsN.html` and `status` "built"; `mk.py` (program); play at 1366 and 390 and LOOK at each screen; a fresh reviewer (every answer right, no score under 3, feel 4+, pair 4+ once WS7's level is there); commit.
2. WS7 makes Snowline levels for `WS.G3.U01`-`U28` (words in program.json `words`); until then each Level 3 lesson keeps the full practice (the maker gives the short try only when its level is there).
3. While waiting: nothing else blocks; check the Art Inbox when a session wakes.


## Taken over 2026-12-21 16:30 UTC by session_018i8rBvbTFErWYRpi4WkiFq (lock `claude/claim-word-study-WS3-art`)
- WS3-1 units 13-28 and all 8 WS3-2 pieces arrived 15:38-15:48 UTC (units 1-12 had been brought in at 15:19 by an art check, not placed). Checked each against its order line (boys only, modest, no words, the clear middle kept; u25 has a faint far tower in the trees with no symbol, noted in its row), brought into `art/pics/` with catalog rows.
- `mk.py emit` done: the 28 pages are in `v2/app/g3-words/` on their real scenes. New `ws3-units/place.py`: each scene's growing pieces go on the thing the picture was drawn with (the bins fill, cans on the shelves, boats on the water, planks on the bridge, cars couple on, doors open, birds in the nests ...), and the letter boxes move off the track (8), the fruit boxes (15) and the counter (22). Checked with a still of every scene with all its pieces.
- Wired: program.json Level 3 rows `lesson` + status "built (preview, fresh review pending)"; `half.js` g3-words/ws1-28 -> Snowline; `mk-ws.js` made Snowline G3U1-G3U28 (so each lesson plays the short try of 6 and opens its own level); `g2-math-pv.js` LESSONS.
- Checks: `mistakes.js g3-words` 28 lessons, 0 found; game-mistakes no new; ws13 played to Done at 1366 (3 stars) and 390 with misses (2 stars), screens looked at (Watch me, Together, Try 2 of 6, check, Done).

## Exact next step
1. The robot play of all 28 at 1366 and 390 (`G2ONLY=g3-words/ws1,... node` with a browser; 4 batches of 7 take about 25 minutes each).
2. Fresh review of the version a student sees (screens + data), scores incl. feel; fix every MUST; then the preview link on the board.


### 17:10 UTC: review fixes in, preview up
- Fixed from review r1: ws14 clue, ws22 bins, word lines in ws3, ws13, ws19, ws25, ws27, ws28 (and ws26 builds line). Replayed 9 units at 1366 and 390: 0 fails.
- Preview (private to the owner): https://claude.ai/artifact/T36F9pTYWNZeFChgZD5R4U
- Exact next step: when WS3-3 arrives (docs/art-orders/WS3.md), put each piece into its unit's grows in ws3-units/u*.py with GROW spots in place.py, emit, replay 2/16/17/21/27. Meanwhile: Done-screen grown scene in v2/app/stage/pv.js (shared, every lesson; own small change), Snowline G3U27 team-together items in mk-ws.js, letter box over pieces in ws17/18/21, ws4 teach i_e, ws9 teach gn, ws22 "? do"/"? pack".

## The Level 3 world and each unit's scene and act
**World (one for the level):** Shabbos Street on a Friday. A wind in the night mixed up every sign, label and tag on the street, and the Shabbos Street Club (Avi, Chaim, Dovid, Naftali: `core-f-cast-*` in `art/`, cast B23) fix the street before Shabbos. Each unit is one place on the street; the scene fills back in (shelves full, lamps lit, the bridge whole) with each first-try right answer. He always handles the word itself: builds it, fixes the wrong letter, sorts it to its shelf, cuts it at its parts.

| Unit | Place (scene, grows) | What he does to the word (the act) | Why it fits the rule |
|---|---|---|---|
| 1 short vowels + blends | hardware store, empty bins fill | hears the word, builds it sound by sound on the bin's tag | blends are two sounds he must both hear and place |
| 2 long a | paint shop, three shelves of cans | sorts each word to the a_e, ai or ay shelf, then builds it on its can | ay sits at the end, ai in the middle: the shelf shows where |
| 3 long e | snack stand on the boardwalk, baskets fill | drops the right long-e team (ee, ea, y, ey) into the gap on the basket tag | y and ey come at the end of two-part words |
| 4 long i | street at dusk, lamps light up | fixes the one wrong letter on each lamp's tag; the lamp turns on | igh vs i_e vs y: the wrong spelling is the usual mistake |
| 5 long o | lake boatyard, boats float back in | builds the word on the boat's side; oa in the middle, ow at the end | where the sound sits decides the spelling |
| 6 oo in moon | music room at night, instruments come out | sorts words to four jars (u_e, ew, ue, oo), then spells two from the jar | one sound, four spellings: the sort is the thinking |
| 7 soft c and g, dge | wooden bridge over the creek, planks go down | puts c or s, g or j, dge or ge on each plank; plank lands | c/g before e, i, y; dge right after a short vowel |
| 8 three-letter blends | the train yard, cars couple on | couples the three-letter front car (shr, thr, scr, spl, squ, str) to the word | he hears and places all three sounds |
| 9 silent letters | doors along the street open | puts the quiet letter in (k, w, g, b) so the door opens | he hears "nock" and must know the k is there |
| 10 ar, or, ore | farm stand, crates fill | drops the r team into the word on each crate | ore at the end, or in the middle |
| 11 er, ir, ur | bird park, three nests | hears the word, picks its nest (er, ir, ur), then builds it | same sound, three spellings: he must remember the word |
| 12 ou, ow, oi, oy | toy store shelves | sorts by where the sound is: end shelf (ow, oy), middle shelf (ou, oi) | the place in the word decides the spelling |
| 13 aw, au, al | the garden, plant markers | fixes the wrong spelling on each marker | aw at the end, au in the middle, al before l |
| 14 plurals -s, -es | grocery shelf, one item becomes two | puts -s or -es on the price tag; hears if the word "hisses" | -es after s, x, sh, ch, ss |
| 15 y to ies | fruit stand, berries fill | cuts the y, slides in ie, adds s; or just adds s after a vowel | consonant + y changes, vowel + y keeps |
| 16 -ed, -ing | park ball field | adds the ending, then sorts -ed words by what -ed says (t, d, id) | same spelling, three sounds |
| 17 double it | swimming pool, the board stretches | doubles the last letter before -ing/-ed when one short vowel + one consonant | the double keeps the vowel short |
| 18 drop the e | bakery (challah, cookies) | drags the silent e off before -ing/-ed goes on | the ending's vowel does the e's job |
| 19 y to i | laundry line drying in the sun | changes y to i on the tag, then adds -ed/-es/-er/-est; keeps y before -ing | i before every ending but -ing |
| 20 compound words | the sukkah-building yard, a crane | joins two word blocks into one word that names the picture | the two words make the meaning |
| 21 contractions | the bus, two words squeeze into one seat | lifts out the letters, the apostrophe takes their place | the apostrophe marks the missing letters |
| 22 prefixes | kitchen before Shabbos | snaps the front part on; the picture changes (pack/unpack, heat/preheat) | the front part changes what the word means |
| 23 suffixes | the shul's front garden being cleaned | adds -ful/-less/-ly; the picture shows the new meaning | the end part changes what the word means |
| 24 homophones | the market's sale day | puts the spelling that fits the picture into its sentence slot | same sound, different meaning, different spelling |
| 25 closed syllables | picnic in the park | cuts the word between two consonants (rab/bit), then spells each part | two consonants in the middle: cut between |
| 26 open syllables | the zoo trip | cuts after the long vowel (ti/ger) and hears it say its name | contrast with unit 25: one consonant, vowel long |
| 27 team and r syllables | the seashore | cuts the word, keeping the vowel team or r team together (pea/nut, cor/ner) | a team never splits |
| 28 consonant + le | the candle and toy shop before Chanukah | cuts before the consonant + le (can/dle, ta/ble) | the le takes the letter before it |

## Decided and why
- Our own words, not waiting for the book: the HoS answered (card, 2026-12-20).
- Order: review of Level 2's vowels in harder words first (units 1-13), then the endings and word parts Level 4 uses without teaching (14-24), then syllables (25-28) so Level 4's syllable units start from what he knows.
- No words from her other books, so Level 2 and 4 stay fresh; kosher food only (shrimp and church dropped).
- Rows carry `plan`, not `lesson`, until a page is built, so the program page never links an empty page.

## Open problems
- Pages wait only on the art (WS3-1, WS3-2) and on WS7's Snowline levels for the short try and the pair review.
- Pictures: WS3-1 and WS3-2 sent 2026-12-20; lessons are "waiting for art" until they arrive.
- For WS1 (engine): at 390 wide, letter boxes placed on the scene (`spell.at`) are about 20 px, small for a boy's finger to read; the tiles below are fine. Seen on g3-words/ws1 with a stand-in picture.
- Decided 2026-12-20: units 17, 18, 19, 24 got a few contrast words (camping, dusted, hunting, kicked; napping, tapping, hugged, wagged; crying, carrying, studying, stayed; wait, weight) so the sort is the unit's real choice (double or not; drop e or double; change y or keep it; which spelling means what) with the deciding letters hidden. A sort he can do by looks is the easy way.

## Checks
- `python3 docs/v2-all/program/mk.py` (rows into data.js).
- Per lesson, once built: `node docs/v2-all/program/mistakes.js g3-words/wsN`; `python3 docs/v2-all/program/audit.py`; `G2ONLY=g3-words/wsN node v2/tests/g2-math-pv.js`; look at 1366x768 and 390x844.

- 2026-12-21 11:27 UTC, check-in 3 of 3 (the last): no WS3-1 or WS3-2 pictures in the Art Inbox or on issue #1489. No more check-ins are scheduled; the art is still waited for. Whoever sees it arrive: follow "the exact next step" above.

## WS3-VER (VERIFY checks), taken 2026-12-22 by session_01AAtYyoqZhSTVbPSg8HsHsb (lock `claude/claim-ws3-verify`; WS3 quiet since 01:36)
- MISTAKES check: 28 lessons, 0 found.
- Fresh review on record: `docs/v2-gallery/reviews/g3-words-ws3ver-fresh.json` (independent agent, did not write them). 1 wrong answer (ws22 teach 2: "Two e's meet"), no other score below 3. Fixed in the unit source and emitted (commit c475166e2): ws22 line; ws13 aw/al rule (hint and teach 1 no longer contradict teach 3); ws20 tap line ("long or with r"); ws27 sort cards (blank `(?<k>...)` turns on TOEND: every card gapped from the first team to the end, so no team or r part shows).
- The shared MUST "What went wrong? right reason always first" does not reach Grade 3: the LEAN shape (unit has a Snowline level) has no oops screen (seen in the robot audit). For other grades it is open on `ws-unit.js` (owner WS1); not changed here.
- Robot play of all 28 at 1366 and 390 with STDAUDIT running (started on c442a78-era build; ws13, ws20, ws22, ws27 must be replayed after the fixes).
- Next: re-review of the four (fresh2 file), replay the four, `audit.py` + `mk.py` + `ledger.js`, then the person's look at 1366 and 390 on the board link.
- SHOULDs from the review left open (see the review file): "I can" lines that name one word (ws25, 27, 28); ws20 and ws26 sorts not the unit's real choice; ws16 mixed piles; hard rhyme words (drawl, farewell, lowly, stainless ...); ws12 heart word "own"; ws19 heart words; weak hints in ws1, ws21, ws22, ws24, ws25; ws28 "ti?tle".
- **WS3-VER DONE (checks), 2026-12-22:** robot 28/28 Done at both sizes, 0 fails; audit.py all 28 meet every rule after the ws25-27 rhyme fix (a rhyme set with one right card of three is a 2-way guess: now 1 of 4 or 2 of 4; an empty or short RHY list crashes `ws-unit.js` rhyme(k), keep the same number of sets); re-review fresh2 none below 3. Ledger: all 28 are VERIFY (look). Next for anyone: the person's look on the board link; optional SHOULDs (ws16, 20, 26 sorts that practise the unit's real choice).
