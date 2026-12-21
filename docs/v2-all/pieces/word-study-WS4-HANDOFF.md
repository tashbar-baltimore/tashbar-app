# Word Study seat WS4 HANDOFF: Level 4, 28 units to the bar

**Owner: session_016N866ut7J4quBHRzngUeSC** (wrote WS4 into STATUS first). This design and the WS4 orders were written by session_01T5wrckMiz7NRSEWdjMijBZ, which claimed WS4 a minute later, saw the clash, handed this over and moved to WS6. Owner: change anything here you judge better; it is yours. Card: `pieces/word-study.md`. Lessons: `v2/app/g4-words/ws1.js` ... `ws28.js` (maker `v2/app/g2-words/ws-unit.js`, owned by WS1).

## Done
- 2026-12-20 (by 01T5wrck): read the rules; listed all 28 units (skill, sort bins, words); designed each unit's scene, act and reteach (below); wrote picture orders WS4-1, WS4-2, WS4-3 in `docs/art-orders/WS4.md` and emailed them (see the status lines there).

- 2026-12-20 (owner 016N866ut): adopted this design and the sent orders as WS4's own (no second order sent). Plain-word (W1) fixes: ws7 "digraphs" (skill, sort line, done line) gone; untaught "consonant" lines in ws1, 5, 14, 16, 17, 21 said plainly; ws27 third bin renamed "not a person, not a thing to touch" (route was wrong under "an idea, action or time"). All 8 changed units play to Done at 1366 and 390 with misses, 0 fails.

- 2026-12-20 (owner): **ws1 on the new maker, waiting for art.** `scene` with the stand-in `ws-bg-library` (ws4-sc-shul-library not arrived): three piles, a spelling place, word pictures that grow; Glen Avenue Crew in Who's right?, the note and What went wrong?; mistakes.js 0 findings; plays to Done at 1366 and 390 with misses. All 28 Level 4 pages now load `games/half.js`, so a unit with a scene gets the short try of 6 (checked in a browser: `PV.half().ready` true for ws1; the test robot turns the game half off, so it still plays the long ladder). ws1 stays on `mistakes-baseline.json` until its fresh review.
- Looked at as a boy (1366 and 390): works; the spelling boxes on the stand-in are small on a phone. When the real scene comes, put the three piles SIDE BY SIDE or with short names (stacked shelves overlap on a 390 phone).

- 2026-12-20 (owner): **27 of 41 pictures are in** (scenes 15-28, cut-outs, poses; commit cde41d48d). Scenes 1-14 are NOT in the project (order file says so).
- **Units 15-19 on their real scenes:** campout signboards (15), bakery bowls (16), Purim baskets (17), woods stew pots (18), parade banners (19); spelling boxes on the scene; word pictures or cut-outs grow; Glen Avenue Crew everywhere (guide Avrumi, `cfg.cast` for the third speller, poses `ws4-pose-*`); hooks on the scene. mistakes.js 0 each; all play to Done at 1366 and 390 with misses; looked at the sort and spelling screens at both sizes. `ws-unit.js` gained `cfg.cast` (CHANGES.md). Still on the baseline until the fresh review.

- 2026-12-20 (owner): **Fresh review of Units 15-19: NOT at the bar** (`docs/v2-all/reviews/g4-words-ws15-19.md`). Fixed the same day: both wrong answers (ws15 meaning sort replaced by "starts with over?" with the first word hidden; ws16 note "taped" → "ripd"); every plain-words line it named (tapSay on every group, ws16 "just added" and "snowing", ws17 merrier sentence and clue, "odd!" line, ws18 hook point, ws19 frown sentence, "past of wind", hook label); placements (ws16 growers on the table, ws19 spelling on the yellow banner, ws18 wood only); ws17 and ws18 notes rewritten at their scenes; each group now has its own "teach it again" line (`reSay`, `reLit`, `reTry`, new in the maker, CHANGES.md). All 5: mistakes 0, play to Done at both sizes; G2FAILB=1 on ws15 shows the new reteach (looked at).
- **Still under the bar, not mine to fix alone:** feel 2-3 in all five (the same screens in the same order; cards in a side panel). Needs from WS1 (maker): a build/split act kind (compound words, syllables, prefix + suffix), the "The point" box removed. Needs from WS7 (Snowline): ws15's "a suffix that makes a thing" label (mk-ws.js 206-208 keyed by label, not unit), gates that show a misspelling. Pictures: Who's-right cards mix `ws4-pose-*` and `core-c45-cast-*` (only 5 poses exist; Binyamin has none).

## The exact next step
1. DONE: Level 4 Units 15-28 pass fresh review (r3: 15-22, 25; r4: 23, 24, 26, 27, 28) with the r4 line fixes applied; maker follows TEACH-PRACTICE-DEEPEN 1b; Units 1, 15-28 off `mistakes-baseline.json`.
2. 2026-12-21: Units 2-14 got the Glen Avenue Crew and every fix of a fresh content review (`reviews/g4-words-ws2-14-content.md`); all play to Done, 0 fails. 7 of the 14 scenes arrived by email reply (order file, ARRIVED line): Units 1, 2, 3, 4, 10, 11, 14 are wired (scene, places, at, grows, today; hook picture = scene), mistakes.js 0, off the baseline, robot plays them to Done. NEXT: fresh review of Units 1-4, 10, 11, 14 (feel, pair, words, every answer) and fix what it finds; then wire 5-9, 12, 13 the same way when their scenes come (watch the reply thread "Picture order WS4-1 ... sent again" in the 2.0g mailbox, and the Art Inbox).
3. Open, not mine: the build's extra empty box (asked WS6 on the card); 5 rhyme gates in every Snowline level (mk-ws.js, WS7); WS28 picture scored 3 (boards bare).

## The Level 4 world: Glen Avenue, one school year
The Glen Avenue Crew (cast notes `docs/core-growth/C45-map.md` section 5: Yehuda, Avrumi, Dovid, Binyamin, Tzvi Hirsch; Rabbi Feldman their rebbe) through one year on their street in Baltimore, Elul to summer, in unit order. Every scene is a place on Glen Avenue with **clear empty places where his word tiles land** (shelves, cubbies, jars, signs, train cars); the code draws only the word tiles, gaps and highlights. **What grows:** the picture of each word he spells right the first time comes into the scene (the `ws-w-*` word pictures already in `art/`, from WS-WORDS-1), so the scene fills with the very words he learned; units with few word pictures use one ordered cut-out (WS4-3). "Who's right?" and the guide use the Glen Avenue Crew (cast cards `core-c45-cast-*`, poses in WS4-3), never the Level 2 cast.

## Each unit: the scene, what he does to the word, and "teach it again, another way"
The act is always on the word itself. Acts are not the same two units in a row.

| Unit | Skill | Scene (picture) | The act (try and check) | Grows | Reteach, another way |
|---|---|---|---|---|---|
| 1 | short vowels, tricky y, ui, ea | The shul library, three empty shelves (Elul) | **Shelve it:** he hears the word, sorts its tile to the shelf of its vowel sound; then **fixes the wrong letter** on a spine label (bild → build) | word pictures (shelf, bell, mill, dock) | Sound boxes: he taps the box that holds the vowel sound; gym and jim side by side, same sound, different letters |
| 2 | long a six ways | Yeshiva office, a wall of six mail cubbies (a_e, ai, ay, eigh, ey, a) | **Mail it:** drop the long-a team tile into the word's gap (tr_y, w__gh), then into its cubby | gate, tray, rail, clay | Where in the word: a word train; ay rides at the end, ai in the middle; he moves the team to the car it rides in |
| 3 | long e many ways | Binyamin's Zeidy's fruit stand (Rosh Hashanah: honey, peaches) | **Label the jar:** fill the long-e team in the gap of each jar label, then spell the whole label | peach, honey, valley, key | Sort by the end: ey sits at the end (key, honey); e_e has a silent e; ee/ea in the middle |
| 4 | long i many ways | The park on a windy Chol Hamoed day, kites with blank tails | **Build the kite word:** pick i_e, igh, y or i and build the word on the kite's tail; one kite has a wrong word to fix | kite (WS4-3) | Two rules with pictures: y at the end of a short word (shy, pry); i alone before ld, nd, mb (child, wild, climb) |
| 5 | long o many ways | A moving truck on Glen Avenue, boxes on the curb | **Load it:** build the word on each box, then load it onto its shelf of the truck (o_e, oa/ow, o + two consonants) | mole, scroll, box | Old, bolt, most: o before ld, lt, st, ll says its name; he hears and taps the two consonants after it |
| 6 | prefixes un, in, re, sub | Dovid's basement workshop, a gadget board | **Snap on the part:** he snaps the prefix onto the base word to make it mean what the gadget needs ("Make it mean not safe.") | submarine, gear | Cover it: he covers the prefix with his thumb; the base word left is a real word; then puts it back and says what it adds |
| 7 | th, wh, ng, ch, tch | Tzvi Hirsch's bakery kitchen, recipe cards on a board | **Fill the recipe card:** drop th/wh/ng/ch/tch into the gap; tch only right after a short vowel | pitcher, chair, kitchen | Short vowel right before? tch (catch, kitchen). Long vowel or a letter between? ch (reach, chair). Two columns he sorts into |
| 8 | three-letter blends | The park sprinkler on a hot day | **Build the blend:** three letter tiles snap in front of the vowel (s-p-l + ash) | screw, splash drops | Slide it: he taps each of the three sounds and slides them together; three boxes, three sounds |
| 9 | ar and or | The backyard snow fort after a storm | **Brick the wall:** drop the ar or or brick into each word gap in the fort wall | fort, torch, horn, carpet | Mouth pictures: car (open) vs corn (round); he hears and taps which mouth |
| 10 | suffixes ness, ful, ly | The yeshiva chesed board in the hall | **Make it fit:** snap the ending that makes the sentence work ("a ___ boy": help + ful) | star (ws-cut-star) | What each ending does, with a picture: ful = full of, ness = a thing, ly = how he did it |
| 11 | er, ir, ur | Zeidy Benaim's garden, three flower pots | **Plant it:** the word in its pot (er, ir, ur); then spell it from memory | fern, shirt, bird, turkey | Same sound, three spellings: memory families with one picture each (bird, first, shirt, dirt = ir) |
| 12 | silent letters | Avrumi's Abba's sofer desk, the quill and blank parchment | **Put back the quiet letter:** the word is missing the letter you do not hear (nife → knife); he puts it in its place | knot, knife, lamb | kn at the start says n, wr says r, mb at the end says m; he hears it, then sees the hidden letter light up |
| 13 | soft c and soft g | The Purim play stage at school | **Tag the costume:** pick ge or dge for the word on each costume tag; tap the c that says s | wedge, bridge, badge | Short vowel right before? dge (badge). Long vowel or a letter between? ge (page, huge). c before e, i, y says s |
| 14 | plurals s, es, ies | The bakery's delivery van, boxes for many families | **Make it many:** drag s, es or y→ies onto the word on each box, then stack it | box | Hear the extra beat: box-es (two beats) after s, x, ch, sh; consonant + y: the y flips to i, then es |
| 15 | compound words | The Lag BaOmer campout | **Join two words:** two small word pieces snap into one (camp + fire) under its picture | campfire, railroad, snowstorm, fishbowl | Split it back: he finds the join; two small words he knows |
| 16 | ed and ing | Tzvi Hirsch's bakery Friday morning, challah dough | **Add the ending the right way:** on the dough bowl he chooses double, drop the e, or just add, and the word changes | challah (library) | Three rule cards with pictures: short vowel + one consonant, double it; silent e, drop it; else just add |
| 17 | y to i | The Purim seudah table, mishloach manos baskets | **Flip the y:** he taps the y, it turns to i, then adds er, est, ed or ly | basket | Look before the y: a consonant, flip it (cry → cried); a vowel, keep it (play → played) |
| 18 | oo in moon and book | Campout in the woods, two pots over the fire | **Two pots:** sort by sound, moon pot or book pot; then build ew, u, ui words | tooth, wood | Mouth pictures again, new pair: moon (lips tight, long) vs book (short) |
| 19 | oi, oy, ou, ow | The Lag BaOmer parade on Glen Avenue, a crowd | **Fill the banner:** the right team in the word on each blank banner; oy and ow at the end | coin, cloud, flag (WS4-3) | Where in the word: oi and ou inside, oy and ow at the end (or ow before n, l) |
| 20 | aw, augh, ough, al | Mr. Halpern's classroom, a blank chalkboard | **Fix the board:** each word on the board has a wrong team; he fixes it (chawk → chalk) | straw, chalk (WS4-3) | Families with a picture each: aw at the end (draw); al before k or l (talk, small); augh/ough in caught, taught, fought |
| 21 | closed syllables | Dovid's model railroad in the basement | **Cut the word into cars:** he taps between the two consonants (bas \| ket), each part rides its own car | train cars, fossil, basket | Find the two vowels, then the two letters between them; cut between those |
| 22 | open syllables | The class zoo trip, animal signs blank | **Cut and decide:** split ti \| ger or cab \| in, then send it to the open gate (long) or closed gate (short) | tiger, bison, spider, robot | Read both ways: ti-ger and tig-er; which is a real word? |
| 23 | vowel teams in two-part words | The lake trip, a frog on a log, a boat afloat | **Build the two parts:** drop the team part (croak, afloat) onto the right car | staircase, sleeve, frog (library) | Two vowels team up to make one sound; he taps the pair and hears one sound |
| 24 | er, or, ar at the end | The Glen Avenue shops, signs blank | **Finish the sign:** the right ending on each shop's word (doct__ → doctor) | ladder, collar, coin | Same sound, three spellings: memory families with a picture (or = a person who does it: actor, doctor) |
| 25 | -le endings | The park after rain, puddles | **Close the door:** before le he picks double letter, ck, or nothing (pud + dle, pick + le, ta + ble) | bubble, apple, pickle, marble, candle | Short vowel needs a door closed (double or ck); long vowel (ta-ble) stays open |
| 26 | -en, -in, -on | The frozen pond in winter | **Freeze the ending:** the quiet ending into the gap; he hears the whole word first | robin, penguin, raisin, wagon, lemon | Memory groups with a picture each: -en (frozen, golden), -in (robin, cousin), -on (wagon, lemon) |
| 27 | homophones | Tzvi Hirsch's bakery counter: a flour sack and a vase of flowers | **Pick by meaning:** the picture shows which one; he puts that spelling into the sentence on the scene | flour, flower (library) | Picture to spelling: each pair side by side with its picture (flour bag, flower; knight, night) |
| 28 | prefix and suffix | The school science fair, a table of block towers | **Stack it:** prefix block + base word + suffix block (un + kind + ly), the tower stands only if it is a real word | ribbon (WS4-3) | Peel it: take off one part at a time; the base word is left |

## Decided and why
- **One world, Glen Avenue, through the school year:** the card asks for one world per level and the same cast; the Glen Avenue Crew is the Grades 4-5 cast every other Level 4-5 subject already uses, and their cast cards are in `art/`.
- **The word pictures are what grows:** the scene fills with the words he learned (meaningful, and 70 of them are already in `art/`), instead of a coin or a star.
- **Orders kept small (41 pictures):** 28 scenes, 7 cut-outs, 6 guide poses. Everything else reuses the library (LESSON-STAGE.md: "you can't order every single thing").

## Wrong answers and W1 lines found (fix list)
- ws27 route: FIXED (bin renamed, see Done).
- Words each unit teaches (prefix, base word, suffix, plural, compound word, syllable, vowel team, homophone): its I do teaches the word first on the scene, and the file gets a `PLAIN-WORDS-TAUGHT:` line when it is rebuilt.
- (to be filled as each unit is read.)

## Open problems
- For WS1 (the maker): the hook still shows a "The point" box (LESSON-STAGE.md: no extra boxes like "The point"). (Guide face: done, `cfg.guide`, CHANGES.md; ws1 uses Avrumi.)
- The maker upgrade (WS1) LANDED 2026-12-20 (CHANGES.md): next is ws1 on it.
- Pictures WS4-1 to WS4-3: sent, not arrived.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g4-words/ws1`
- `python3 docs/v2-all/program/audit.py`
- `G2ONLY=g4-words/ws1 node v2/tests/g2-math-pv.js`
- `node v2/tests/snowline.js`; `node v2/tests/half.js`
