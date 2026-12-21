# Word Study WS5 HANDOFF: Level 5, 28 units (session_01T5wrcjgr9cy41TZCzVnzJU)

- **Done (2026-12-20):** seat taken (lock `claude/claim-word-study-WS5`, STATUS section H); all 28 units checked: W1 (plain words) clean, only S1 (no scene) fails; a scene and an act designed for every unit (below); picture orders WS5-1 (Units 1-14) and WS5-2 (Units 15-28), 56 pictures, written in `docs/art-orders/WS5.md` and emailed.
- **Done (2026-12-20, later):** WS5-2 pictures arrived and were checked; Units 15-28 are on their scenes (`scene: { pic, alt, places, at, grows }` at the top of each `ws<n>.js`): the sort piles sit on the blank signs in the picture, he spells each word on the sign at `at`, and the unit's cut-out is added to the scene with each first-try right answer. Each played to Done at 1366 and 390 (with misses), no errors; `mistakes.js` 0 each; off the S1 list in `mistakes-baseline.json`. Fresh review asked: `docs/v2-all/reviews/ws5-g5-u15-28.json`.
- **Done (2026-12-20, after the review):** fresh review (`reviews/ws5-g5-u15-28.json`): answers 5 except ws22 3, ws17/18/19 4; **feel under 4 in 12 of 14 units, pair under 4 in ws18/20/22/24, pics 2 in ws15/17/18/23/25.** Fixed what is WS5's: the unclear answers (ws22 bins, ws19 ture/sure/cher, ws18 two meanings, ws17 cues), plain words in skill/done/hint lines (ws15-19, 26, 27), slash sound marks to quotes, piles moved off faces and off the top edge (ws15-18, 20, 23, 25, 27), ws28 cards get a meaning cue each so "lik__" (drop the e) is not mistaken for "not a whole word". The shared fixes (maker sameness, rhyme item in the test, Snowline pairs) are on the card for WS1 and WS7.
- **Done (2026-12-21, night):** Level 5 pages now load `games/half.js`, so Units 15-28 play the 1b shape (Today, warm-up, Watch me + Together per way, try of 6, check). **Review 2** (`reviews/ws5-g5-u15-28-r2.json`): 9 of 14 pass feel and pair; ws17, 18, 21, 22, 28 under 4. Fixed after it: plain Today lines (`today:`) in ws15, 16, 19, 24-27; a Together word per Watch me spelled the same way (`teach[i].we`) in ws20, 21, 24, 25 (ws24 now watches happiness, then he spells emptiness); ws22 piles "people or an animal / a thing or place / not a thing" with a meaning cue on every card; ws17 prefix blanks; ws18 garbled lines; ws19 searcher split as sear · cher; ws20 reluctance sentence; ws24 pile name; ws28 sentences without the rule-breakers (sensible, capable, convertible, collapsible); piles moved off faces at 390 (ws15, 16, 17, 22, 23). Maker: a lone letter is a pile key only for "short/long" vowel piles (ws17 asked "discour_ge" with vowel tiles). Snowline (`mk-ws.js`): G5U22 twins (every fit sets the word against its sound-alike), HANDSPELL rule gates for G5U21 (completly) and G5U28 (possable). All 14 play to Done at 1366 and 390; mistakes.js clean; game-mistakes none new.
- **Done (2026-12-21, later):** review 3 (`reviews/ws5-g5-u15-28-r3.json`): 10 of 14 at the bar (ws18, 21, 22, 28 under 4 on pair; words 2 in ws16, ws18, ws22). Fixed after it: plain skill/Today/Done lines (ws16, 17, 20, 22, 23), ws18 conduct line, ws20 watch-me note, ws15 game rule line, piles off faces at 390 (ws23, ws24). Maker: a sort never shows two look-alike cards. Snowline: `SORTBLANK` (G5U21, G5U28: the sort hides the lesson's own blank, read by `help.js` `ownBlank`), `TWINFOCUS` (G5U22: reads of words that have a twin fit are left out; 35 rounds, 20 fits).
- **Done (2026-12-21, review 4 `reviews/ws5-g5-r4.json`):** ws21 and ws28 pass; ws16, 18, 22 fixed after it: ws22 sorts are now sentence picks between the two spellings (`twins`), ws18 sorts by the loud part in Together and Try (`we.sort`, `trySort`), piles off Tzvi, short pile names; Today lines ws18, 21, 28; G5U16 ending spell gates; G5U18 reads of loud-round words left out.
- **Taken over 2026-12-21 13:55 UTC by session_01BjtXCRejRF6GSzUycpfPpn** (WS5 quiet since 05:50). Reviews 5 and 6 were done and fixed (commits 05:43, 05:50); not yet re-reviewed.
- **Exact next step (was):** a short fresh review 5 of ws16, ws18, ws22; then Units 1-14 the day WS5-1 arrives (same recipe: measure the blank signs in % of the picture, at least 30% apart when piles are one above the other; tests: the commands below).
- **G5U18 round kind `loud` built** (help.js, bank.js AT, mk-ws.js LOUD): the word as said, three meanings.
- **Uneven groups from the book (left as is, the sort draws evenly):** ws20 16 ance / 4 ence, ws25 7-2-2, ws28 8-3-2. They matter in Snowline "find" items (WS7).
- **Open:** WS5-1 (Units 1-14) not arrived. The **split** and **snap** acts (card) would make Units 10-13 and the prefix/suffix units deeper than sort + spell; not built yet. Each unit still uses the maker's own reteach (one word of each group shown whole with the rule letters lit), not its own "another way" from the table below.
- **Placing piles:** the piles are centered on (x, y) and grow both up and down as words land, so keep piles in one row, or 30%+ apart in height, and away from the bottom edge.

## Decided and why
- **World of Level 5: Glen Avenue, Baltimore,** with the Glen Avenue Crew (cast `docs/core-growth/C45-map.md` section 5; they are 11 in Grade 5), because the library already has their cast cards (`core-c45-cast-*`), so every picture can match them. One place in the neighborhood per unit, never the same place twice, each with a job where the word matters.
- **Grows:** one cut-out per unit, ordered, plus the unit's own word pictures (`ws-w-*`) where they exist, so the things he spelled fill the scene.
- **Acts** use the five things he can do to a word: sort it, build it, fix the wrong letter, split it, snap on a piece. Each unit uses the one that IS its rule (a split rule is a split; an ending rule is snapping the ending), and no two units in a row use the same scene or the same main act.

## Scene and act, one line per unit (reteach = "teach it again, another way")
| Unit | Rule | Scene (order #) | Main act (try and check) | Reteach, another way |
|---|---|---|---|---|
| U01 | short vowels, tricky ones | Zeidy Benaim's woodpile (1) | sort each log-word onto the rack of its vowel sound; fix the label ("laff") | say it slowly, hold the vowel; tricky ones shown as a family (rough, tough, enough) |
| U02 | long vowels | train yard (3) | build the word on the car door: pick the team (ai, ay, a_e, ey ...) | one long sound, many spellings: a car per spelling, the same sound |
| U03 | you, moon, book | the sukkah (5) | hang each word on its chain (you / moon / book) | the three key words said side by side, he matches by ear |
| U04 | ar, air, or | the marsh boardwalk (7) | build the word on the trail sign: choose ar, air/are/ear, or/ore/our | the sound first, then the spellings that make it, sorted on the boardwalk |
| U05 | /er/: er, ir, ur, or, ear | the beach flags (9) | fix the wrong er-spelling on each flag | word families (shirt, squirt, thirst) built one by one |
| U06 | aw, oi, ou | the park fountain (11) | slide the word into the pipe of its sound | mouth shape for each sound, then the spellings |
| U07 | plurals s, es, ies | the zoo reptile room (13) | snap s, es or y-to-ies onto the sign; the tank fills | the rule as three questions: ends in s/x/ch/sh? consonant + y? else s |
| U08 | ed and ing | Dovid's word machine (15) | set the lever (double, drop e, y to i, just add); the word comes out | short vowel + one consonant = double, shown on 3 words, then e, then y |
| U09 | contractions | Purim packing table (17) | two words in the box, he taps the letters that drop out; the ' takes their place | full words and short words read side by side in a sentence |
| U10 | closed syllables | the lumberyard (19) | saw the board between the two middle letters (jog/ger, den/tist) | clap the parts, then find the two letters in the middle |
| U11 | open or closed | the Glen Avenue shops (21) | cut the word; the first door opens (long sound) or stays shut | try both cuts and say each; keep the one that is a real word |
| U12 | two vowels, not a team | the lighthouse (23) | split between the two vowels (ri/ot, pi/a/no) | say it: two sounds = two parts |
| U13 | vowel teams stay together | the bleachers (25) | split the word, keeping each team in one seat | teams in color first, then split around them |
| U14 | le, al, el | the farm stable (27) | hang the ending on the stall door; count the letters before le | consonant + le words built from their last part back |
| U15 | er, or, ar at the end | the museum hall (29) | build the end of the nameplate | job words (director, governor) take or; three ar words learned by heart |
| U16 | /ul/, /un/ at the end | the mountain trail (31) | fix the end of the word on each marker and climb | each ending with its family (mountain, captain; signal, global) |
| U17 | prefixes (un, dis, re, sub, over, mis, non) | Dovid's robot bench (33) | snap a front piece on; the gadget changes to match | the base word stays whole: cover the prefix, read the base |
| U18 | homographs | the Chanukah stage (35) | shine the light on the loud part to match the sentence | the two meanings acted out, then the loud part |
| U19 | cher, ture, sure | the attic treasure map (37) | build the ending; each right one moves along the map | listen: /cher/ after a whole word (ranch + er) is er; else ture |
| U20 | ance or ence | the ambulance garage (39) | match base to ending (attend → attendance, absent → absence) and label the bag | ant goes with ance, ent goes with ence, shown on pairs |
| U21 | suffixes | the science fair volcano (41) | snap the ending; decide if the base changes | each ending once, with the one change it makes |
| U22 | homophones | the seaside town (43) | tag each place with the word that means it | the meaning picture next to each spelling |
| U23 | pre, dis, mis, in | the Friday kitchen (45) | snap the front piece that makes the sentence true | each front piece with its meaning, one picture each |
| U24 | less and ness | the lake campsite (47) | snap less or ness; y to i (emptiness) | "without" vs "being", two sentences each |
| U25 | ion | the siyum hall (49) | build the word: tion, ssion, sion; drop the e of the base | base, then ending, shown on decorate → decoration |
| U26 | Latin roots | the harbor port (51) | build the word from blocks on the crate | each root with its meaning and a picture |
| U27 | uni, bi, tri, cent | the bike shop (53) | build the word that matches how many | count the wheels, then the front piece |
| U28 | able or ible | the yard sale (55) | tag each thing: cover the ending, is the rest a whole word? | the cover test on 4 words, slowly |

## How to run the checks
- `node docs/v2-all/program/mistakes.js g5-words/ws<n>` (0 findings needed)
- `python3 docs/v2-all/program/audit.py`
- play (it exports a function that needs a browser): a 4-line runner that launches playwright chromium and calls `require('v2/tests/g2-math-pv.js')(browser)`, with `G2ONLY=g5-words/ws15,g5-words/ws16 G2SHOTS=<folder>` for pictures of every screen; about 50 s a unit; game: `node v2/tests/snowline.js`, `node v2/tests/half.js`
