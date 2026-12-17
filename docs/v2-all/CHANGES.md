# Changes to the shared 2.0 core (one line each, newest last)

Every change to `v2/app/stage/` (the lesson core) or the one look and button kit goes here, with what it changes for every piece.

- 2026-12-15 · Math builder · The lesson player moved from `v2/app/g2-math/pv.js`, `pv.css` to `v2/app/stage/pv.js`, `pv.css` (HoS decision 4). How to use it: `v2/app/stage/README.md`. Lessons load `../stage/pv.js` and `../stage/pv.css`. No change to how any lesson looks or plays.
- 2026-12-15 · Math builder · `stage.js` state adds `bonuses` (how many $1 streak bonuses were paid) and `misses` (each wrong tap: screen, item number, question), for the tests. Nothing a boy sees changes.
- 2026-12-15 · Math builder · New answer kind `atile` in `v2/app/stage/pv.js` (tap each floor square to cover a shape; the grid measures the card and keeps square cells on a phone). First used by `g3-math/meas3a`. No change to other lessons.
- 2026-12-15 · Core curriculum builder · Word study answer kinds in `v2/app/stage/pv.js` + `pv.css`: `spell` (hear a word or read a clue, tap letter tiles into sound boxes, 🔊 Hear it; `PV.tilesFor` makes the tiles), `sort` (tap a word card, then its pile; Check when all are placed), and `findall` option `inline` (tap the words right inside a text, for proofreading). Test steps for both in `v2/tests/g2-math-pv.js`. First used by `g2-words/ws1`. No change to other lessons.

- 2026-12-16 (core curriculum): `.spbox` sound boxes grow to fit letter teams (dge, tch); was a fixed 70px width.
- 2026-12-16 · Core Program grammar (Lane B) · New answer kind `wbuild` in `v2/app/stage/pv.js` + `pv.css`: build a sentence from word tiles (tap a tile to add it, tap a word in the line to take it back, Check; `n` the sentence, `extra` decoy tiles, `alt` other right word orders, `low` shows the first tile small so the boy capitalizes it). Also `PV.WTOK`, `PV.wjoin`, `PV.shuf`, and the `.gw` word chips that light up in a "Watch me" sentence (hA naming part, hB telling part, hC capital or mark, hD). The test answers it (`v2/tests/g2-math-pv.js`). Nothing else changes.
- 2026-12-16 (core curriculum): on phones, sound boxes shrink (40px) and wrap, so 7-letter words fit at 390px.
- 2026-12-16 (seat 1L2): sound boxes on phones 38px (not 40), so 8-letter Grade 4 words (concrete, squeaky) fit at 390px.
- 2026-12-16 ws-unit.js: a unit with its own letter teams says only its group words with them; warm-up, review and heart words use a broad team list (BROAD), so kneel is kn · ee · l, not k · n · e · e · l.
- 2026-12-16 ws-unit.js: a group may give tapSay, its whole "Tap every word ..." line (homophones sort by meaning).

## 2026-12-16 · seat 2L (Math): big-number tools in the lesson player
- `pv.js`: new kinds `discs` (place-value discs to the millions: lay, take back, trade 10 for 1, break 1 into 10) and `col` (add or subtract in columns from the ones; + types each column's total and carries, − taps "Trade 1 from the left" first, across zeros each 0 becomes 9). New helpers `PV.PLACES7`, `PV.fmt` (commas), `PV.big`, `PV.wordsL` (words to 999,999).
- Additive changes only: the place chart takes 4-7 places (labels and a comma; 2-3 places unchanged); `PV.pad(host, cb, max)` takes more digits when an item sets `max` (default 4 unchanged); `digits` labels numbers over 3 digits; `sign` and `rank` show commas only from 10,000; `whyCmp` explains numbers over 999 place by place. CSS added at the end of `pv.css`.
- Test steps for `discs` and `col` in `v2/tests/g2-math-pv.js`. Every lesson in that test re-run after the change.
- 2026-12-16 ws-unit.js: no silent-e note when the last letter team already holds the e (fare = f · are); in units with their own teams (Grades 4-5), a fill-in-the-blank spelling says the word first.
- 2026-12-16 (seat 1L): `pv.js` story photos (`L.photos`) now also show on warm-up screens (the hook question and the review items), so no warm-up screen is words only (STANDARD.md, pictures). `ws-unit.js` passes the unit's hook and note pictures as `photos` (Grades 2, 4, 5 Word Study).
- 2026-12-16 (seat 2L): `pv.js` new kind `area` (area model: multiply each place part, then add the parts); `deal` takes `rem: true` (stop when the plates cannot each get one more; a left over smaller than the plates); `col` also takes the minus sign `−` as subtract; the `round` line (`bigr`) and `sign` (`bigs`) fit 5-6 digit numbers on a phone. Additive only; test steps for `area` and deal `rem` added.
- 2026-12-16 (seat 2L): `PV.ladder` ignores tool-added keys (`_steps`) when it checks for the same item twice in a row, so area and col items no longer repeat. HALF.map: g4-math/fact12 and g3-math/times5 (The Sky Bridges); both pages load games/half.js.
- 2026-12-16 (seat 1L, after the independent review g2-words.json): `pv.js` spell items take `boxes` (more boxes than letters, the sentence gap no longer shows the length); `ws-unit.js` gives every spelling item tiles with the unit's competing spellings, a silent-e lure and a doubled letter, says heart words as heart words (no false silent-e rule), keeps dge and n-g-e (range) right, lowercases names (Joe), and Units 11-15 now name their letter teams. Grades 2, 4 and 5 Word Study all use it.
- 2026-12-16 (seat ART-PX) ws-unit.js: word pictures. A `PIC` map (word -> `/pics/px-<word>.webp`, Pixabay drawings in `art/`) puts a picture of what the word means above the sound boxes on that word's spelling items (practice, together, warm-up, review, fixes), never in the spelling test. The img has no alt text and no picture has letters, so it never gives the spelling away. Only words whose picture fits their meaning in every unit that uses them are in PIC; a unit may add or turn one off with `cfg.pics`. Every Grade 2, 4 and 5 unit gets them with no change to its own file.
- 2026-12-16 (1L2): `v2/app/g2-words/ws-unit.js`: a unit may set `heart: []` when it has no true heart word; the mixed review then uses a review word instead (so rule-following words are never called heart words). Units with heart words are unchanged.
2026-12-16 (seat ART-PX) ws-unit.js: `PIC` emptied (HoS found the Pixabay clip art lame); storybook word pictures ordered as WS-WORDS-1 (docs/art-orders/WS-WORDS-1.md).
2026-12-16 (seat ART-PX) ws-unit.js: `PIC` filled with the first 36 storybook word pictures (WS-WORDS-1, G2 Units 1-10); g4-words ws13/ws14 turn `badge` off (`pics: { badge: null }`).

## 2026-12-16 (1L): shared stage shows "Builds on"
- `v2/app/stage/pv.js` + `pv.css`: when a lesson passes `builds` to `PV.run`, the first screen shows "Builds on: ..." beside the "Today: I can ..." line (RULES.md NEVER BEND 3). Lessons that pass no `builds` look the same as before.
- `v2/app/g2-words/ws-unit.js` (also used by g4-words, g5-words): passes `builds`; every fill-in-the-blank says the word first (a blank alone can fit two words); both "Fix it" spells use extra boxes, so the boxes never give away the length.

## 2026-12-16 (seat 2L, session_012aQwm39Dp3x5v1Hp8qA3vY): Builds on, no emojis, big-moment steps counted
- Every Math lesson (g2, g3, g4: 50 lessons) now passes `builds` to `PV.run`, so its first screen shows "Builds on: ..." in kid words (RULES.md NEVER BEND 3, MISTAKES 15). They showed none before.
- Emojis taken out of the Math lessons (the at-home line, order slips; MISTAKES 10). The engine's hint bulb is untouched.
- `v2/tests/g2-math-pv.js` (rules-check count): a big moment built on the work mat (`PV.mat`: pack a truck or van, then Send) now counts one step per mat, like one question. Before, a mat counted 0, so 5 different trucks showed "1 step". Mats inside a question are not counted twice.

## 2026-12-16 REV2 (session_0185JPkwjujQZgcuURgNaXNs): test robot
- Test robot: a wrong "stretch" slip never repeats a tile (565 broke the 390 run of pv2: the robot planned 5 + 60 + 5 and stuck); a boy can always clear a part by tapping it.
- 2026-12-16 (seat 2L): `pv.js` `PV.ruler` with `cm: true` now sits in a `.rwrap` strip that scrolls sideways on a phone (the 30 cm ruler is drawn 820 px wide there, so its numbers are readable; before they were about 6 px). The `rmeas` slide-the-ruler kind gets the same strip in cm. `rcut` takes `why` as a function of the length he cut, so a lesson can show the real result of a wrong cut. Only len1 and len2 use these; both re-tested at 1366 and 390.
- 2026-12-16 (seat 2L): `pv.js` lesson photos: when a lesson lists both keyed photos (shown only where their word is named) and plain story photos (no key word), a screen that names none of the keys now shows a plain story photo in turn. Before, plain photos were never shown once any photo had a key. No lesson mixed the two before this change, so no other lesson changes. 13 Math lessons got story photos from `art/` (pv5a-c, pv10k, col3, money1-2, times2, times5, div1, div2, word3, frac1): "a picture on every screen" now met.

## 2026-12-16 BLEND (session_011aBuQsUyEB9yyCFTy1sAVr): the game half of every lesson (PROMPT-V4 section 4)
- `stage/pv.js`: every lesson now ends, after a passed check, with "On to <its game>". A ready level opens the game over the lesson (`games/half.js`); a level not ready shows the game's picture and "Coming soon", and Finish still gives the stars. A lesson that is the whole job ("none" in the map) shows Finish. The stage loads `games/half.js` and `stage/plan.js` itself: no lesson page has to.
- `games/half.js`: `HALF.games` (each core game's name and picture from art/) and `HALF.pick` (the lesson's own `game`, then `HALF.map`, then the plan from program.json, then the family's game). New ready lines: g2-math/num2 (Sky Bridges R1), g3-math/div1 (Sky Bridges D0), grammar/g2-1, g2-2, g2-9 (The Case Files S1, M1, M2).
- `mk.py` also writes `v2/app/stage/plan.js` (each built lesson's game and skill code from program.json). The makers `ws-unit.js` and `gr-unit.js` pass a unit's `game` to the stage.
- `v2/tests/half.js`: a game rung with no built lesson waits (listed, not a fail); a built lesson whose rung is ready must be in `HALF.map`; new steps for "Coming soon" and for a lesson with no game. Lesson tests (`__noHalf`) are unchanged.
## 2026-12-16 REV3 (session_0185JPkwjujQZgcuURgNaXNs): MATH-G4 passed review
- Grade 4 place value (g4-math pv5a read and write to a million, pv5b each place is 10 times, pv5c compare and order) passed independent review: no wrong answers, no score below 3.
- Each meets every rule except the aim of a 5-step big moment; the builder's next 3 changes are on `docs/v2-all/pieces/math.md`.
- BLEND-1 fixes (REV3's review, 2026-12-16): a game that never posts 'half-done' is never "ready" (`HALF.games.<id>.back: false`; Snowline until seat 1G adds its handoff), so no lesson can trap him; the game overlay has a safety exit ("Back to the lesson" after 20 s unloaded or 6 minutes of play). Grammar g2-1 to g2-10 open The Switch Yard on their rung (seat 3G made the same change at the same time; its lines kept); the interim Case Files lines are gone. `v2/tests/half.js` checks every mapped game hands back, every game bank (not only mapped ones), plays the Switch Yard door and the safety exit.

## 2026-12-16 3G (session_019CjfB4qjrsoymqPqk8UCLH): The Switch Yard 2.0 plays; grammar lessons hand off to it
- `v2/app/games/switch-yard/` is 1.0's Switch Yard (never merged to main; from `claude/work-game-G-E3-1`) on 2.0's stage: its 22 lines word for word plus a line for each Level 2 grammar lesson. Waits on review SW-1.
- Shared `games/half.js`: grammar/g2-1 to g2-10 now open their Switch Yard line (g2-1, g2-2, g2-9 moved from The Case Files to their exact lines). `program.json` names each line; `mk.py` re-run. `v2/tests/half.js` passes.
- 2026-12-16 (2L): `G4.worked` (v2/app/g4-math/g4.js) takes one picture per step (an array): the picture changes with each Show me. div5b's Learn screens use it to draw the long division as it grows.
- 2026-12-16 (2L): the rules check counts each load of a ranking big moment (`window.__big.rank`, e.g. pv3 Load the van) as one step, as the work mat counts one per truck. pv3's van now takes 5 orders. Every Math lesson now meets every AIM FOR rule the audit checks.
- 2026-12-16 (2L): pv.js gets three more Grade 4 kinds: `area2` (2-digit × 2-digit as four parts of an area model, then the sum), `qr` (divide: a quotient box and a remainder box), `ldiv` (long division by 1 digit: per place he types the quotient digit, then what is left; the product shows and the next digit comes down by itself; zeros in the quotient). Each sets `it._steps` for the test; solvers in `v2/tests/g2-math-pv.js`.
- 2026-12-16 (2L): pv.js gets three Grade 4 kinds: `expr` (an expression from PV.X; he taps the sign to do first, writes what it makes, and it gets shorter), `barq` (a bar model with a letter, or `rows` of same-size boxes for times as many; he picks the sign, then works it out), `mcol` (multiply in columns: each column's total, one digit written, the rest carried). The math test plays all three.

## 2026-12-16 REV3: MATH-G4c passed review; MATH-G3-FIX re-reviewed
- Grade 4 Math batch 3 (`v2/app/g4-math/` expr5, cmp5, mul5b, mul5a) passed independent review: no wrong answers, every score 3 or more (`docs/v2-gallery/reviews/math-g4c-rev3.json`).
- MATH-G3-FIX re-review: 15 of 16 fixed lessons pass (`math-g3-fix-rev3.json`); div1 waits on one 9-word line. `audit.py` now reads a review file that lists "supersedes" after the files it replaces.
- **BLEND passed review (2026-12-16, re-review by seat 2L):** every core lesson now ends with its game half: the real game where its level is ready (Builders' Yard place value, Sky Bridges times and divide, Switch Yard Grammar 2), "Coming soon" with the game's picture where not, and no game can trap a boy.
- **Waits:** Snowline's "Back to the lesson" (seat 1G) before the Grade 2 spelling lessons open it; a game for 19 built math lessons and a row in program.json for 5 of them (seat 2L, request in math.md).
- 2026-12-16 (seat 1G, session_011aBuQsUyEB9yyCFTy1sAVr): Snowline hands back to the lesson ("Back to the lesson" on its end card when opened from a lesson). The Grade 2 spelling lessons ws1-15 now open Snowline on their unit's slope instead of "Coming soon".
- 2026-12-16 (2L): `PV.run({ shufPicks: true })` (every g3-math and g4-math lesson): pick choices come in a new order each time, so the right one is never always first (MISTAKES 3c); `keep: true` on an item keeps its order. frac3b's big moment has a fourth tray (2/5 = 4/10), 5 steps.
- MATH-G5-FIX passed re-review (REV3): sq1's wrong oops answer fixed, share0 teaches the left-over, div3 says one thing per line.
- Still to do there: a picture on div3's first two screens.
- SW-1-FIX2 passed re-review (2L): The Switch Yard 2.0 has every Grade 2 grammar lesson's line, with golden cars, the express and the siding on the Level 2 lines; no wrong cars in 836; the last 3 phone points (boy clear of the levers, "On time." kept together, banners one at a time) fixed after.
- Still to do there: the look (station hall, cars, far city) waits on picture order GAME-E3-2 being sent from the image account; then a fresh review for the 5s.

## 2026-12-16 2L (session_012aQwm39Dp3x5v1Hp8qA3vY): Grade 5 Math batch 6 built; engine adds
- Five new Grade 5 Math lessons play to Done (draft, waiting on review MATH-G6): big numbers to the billions, multiplying by 2 digits, dividing by tens, long division by 2 digits, order of operations.
- Engine (v2/app/stage/pv.js, pv.css): place chart to the billions drawn in periods (PV.PLACES10); new kind `mul2` (two rows, then the total); `[ ]` brackets in expressions; the voice reads <sup>n</sup> as 'to the power of n'; `.tok-pic .arc.on` draws array squares as the lesson's token picture.
- Fixed REV3 notes: div3's first two screens have the pushka picture; times0's kiddush trays show real food.
- Engine: `it.then` on any item: after he gets it right, the next part asks (shade first, then say Yes or No). Fraction lessons frac3a-e now review today's skill and make him shade or count before he picks; frac3d sometimes has equal pans.
- MATH-G6 review fixed: a Grade 5 order-of-operations item could have a negative answer (now never); the 10-place chart stays on one line with the words above it; long typed answers fit a phone.
- Grade 5 Math batch 6 passed review (MATH-G6-FIX): billions and powers of ten, multiplying by 2 digits, dividing by tens, long division by 2 digits, order of operations now meet every rule (g5-math pv6a, mul6, div6a, div6b, ord6).
- Waits on 2L: some practice picks always have the right number in the middle, and one always answers '× first' (scored 3, not blocking; listed on the math card).
- Level 2 grammar passed review (GRAM-G2-FIX): sentences and fragments, the four kinds of sentences, subjects, predicates, joining with and, nouns, plurals, and the rest of grammar g2-1 to g2-10 now meet every rule.
- Waits on art: a story picture on the grammar practice screens (pictures scored 3, not blocking).
- Level 3 grammar passed review (GRAM-G3-A-FIX): fixing fragments, statements and questions, capitals and end marks, commands, exclamations (grammar g3-1 to g3-5) now meet every rule; the end marks no longer give the answer away.
- Waits on 3L2: g3-5 could say "The end marks are hidden." as g3-2 does (a small note, not blocking); story pictures on practice screens (pictures scored 3).
2026-12-16 (seat ART-PX) ws-unit.js: `PIC` now has all 152 storybook word pictures (WS-WORDS-1, Grades 2, 4, 5). Pictures that arrived for other 2.0 seats (Sky Bridges, Case Files, Builders' Yard, Snowline, Midbar Dash, reading guides, UP-1, Woodshop) are listed on issue #1489: take yours from the Drive art inbox.
- Level 1 Math passed review (L1-MATH-A): add with counters, add or take away within 10, count to 20, count by tens to 100, tens and ones (g1-math add1, addsub, count20, tens1, tens2), on a new counters-on-ten-frames screen; the add lessons open The Sky Bridges.
- Waits on 2G: The Builders' Yard has no Level 1 levels yet, so the counting and tens lessons show "Coming soon" for their game half.
- Level 3 grammar lessons 6-10 passed review (GRAM-G3-B): end marks for commands and exclamations, subjects, long subjects, fixing fragments by joining, predicates (grammar g3-6 to g3-10) now meet every rule.
- Done by 3L2: the three g3-7 subject picks now have a second name among the choices, the g3-10 mixed choice matches its sentence, and two g3-9 joins put the phrase at the end (no comma question).

## 2026-12-16 (1L): rules 11-13 (HoS: words he can read, no guessing, the simple a and g)
- RULES.md NEVER BEND 11, 12, 13; MISTAKES.md 0a-0c; PROMPT-V4 section 0; seats FIX1, FIX2.
- `docs/v2-all/program/decodable.py` + `docs/v2-all/DECODABLE.md`: words a Level 2 boy must read that use a pattern not yet taught.
- Level 2 Unit 1 rewritten to 0 flagged words (story, sentences, meanings, the note to fix, the opening).
- Word Study maker: the 2-word opening question is now "tap every word with ..." from 6 cards (all Word Study units, Levels 2, 4, 5).
- Stage font: Andika (round a and g) for every lesson on the stage. Tested: g2-words ws1, ws15, g4-words ws1, g5-words ws1 reach Done, 0 fails.
- Level 1 Math lessons 6-10 passed review (L1-MATH-B): fill in the tens and ones, tens plus ones (40 + 7), add tens and ones (30 + 6, 34 + 20), doubles and doubles + 1, what the underlined digit is worth (g1-math tens3, tens4, addt, dbl, pv1).
- Waits on 2G: the Builders' Yard has no Level 1 levels yet (tens3, tens4, addt, pv1 point to it).

## 2026-12-16 (1L): rule 14, his eye goes to the point
- RULES.md NEVER BEND 14; MISTAKES.md 0d; PROMPT-V4 section 0; seat FIX3; `docs/v2-all/program/focus.py` + `docs/v2-all/FOCUS.md` (861 sentences with a small first letter to look at, 62 Word Study openings to put side by side).
- Stage: `.hpair` (examples side by side, numbered, a picture each) and `.hpoint` ("The point" box). Word Study maker: `hook.pair` + `hook.point`.
- Level 4 Unit 27 (homophones) opening rebuilt as the model: flour beside a bowl of flour, flower beside a flower, the point in its own box. The maker's tap-every opening uses a bin's own words (tapSay) when it has them.
- Level 5 Math: all seven lessons now pass review (place value to billions, multiply big numbers, divide by tens, long division by 2 digits, order of operations, write and read expressions, letters for unknowns); the right answer is no longer always the middle choice, and the bar rule (not "the opposite sign") teaches how to find n.
- Waits on 2G: the Builders' Yard has no Level 5 levels yet, so these lessons end their game half with "Coming soon".
- Word Study maker (`ws-unit.js`): a sort pile named by letters can hide them on the cards (group `blank`: "ki?en", tap to hear), so a boy sorts from memory, not by looks; a word said two ways gets a short cue ("lead (the metal)"). Used in Levels 4-5 (1L2); Level 2 units unchanged until 1L turns it on.
- Level 1 Math: count back 1, 2 or 3; tell time to the hour and half hour; make a ten to add: all three pass review and meet every rule (three small word fixes asked of 2L0: the toast time, the clock buttons' names, the make-a-ten rule line).
- The Builders' Yard has a Level 1 chapter, The Little Yard (count on by 1 and 10, tens and ones, add tens and ones): the Level 1 place-value lessons now open it instead of "Coming soon" (waits on its review, YARD-2). Real people in the Yard still wait on art order GAME-E5-2.
- WS-G1-C passed review (REV3): Level 1 Word Study ws11-15, long vowels and ar/or, 0 wrong answers.
- Small notes left: the long-e hook marks the word 'bell'; the ar/or sort never sorts or.
- Level 1 Math lessons 11-13 passed review (L1-MATH-C): count back 1, 2 or 3 on a number line, tell time to the hour and half hour, make a ten to add (g1-math cback, clock, ten).
- Waits on 2G: no game practices telling time yet (clock).
- Level 1 Word Study is complete (seat 1L0): all 16 units (short vowels, blends, digraphs, magic e, long vowel teams, ar/or, ou/ow/oi/oy) passed review (WS-G1-A to D) and meet every audit rule; every review note is fixed (the ar/or sort now also sorts or; the long-e hook marks 'teeth').
- Waits on: rules 11-14 pass for Level 1 (1L0 doing it now: only taught spelling patterns in what he reads, no 2-choice questions, one point per screen); Snowline has no Level 1 slopes yet, so these lessons end with "Coming soon" (1G).
- Level 3 grammar lessons 11-15 passed review (GRAM-G3-C): compound predicates, simple sentences, compound sentences with and/but/or, commas in compound sentences, nouns in both parts (grammar g3-11 to g3-15).
- Waits on 3L2: g3-12 needs a teach step that shows two joined sentences; g3-15's "Pick a place" step (both scored 3, not blocking).
- Level 3 grammar lessons 11-15 passed review (GRAM-G3-C): compound predicates, simple sentences, compound sentences with and, but, or, commas in compound sentences, nouns (grammar g3-11 to g3-15, the campout story) now meet every rule.
- All fifteen Level 3 grammar lessons now ask every counted question with 3 choices and open with two examples side by side and the point in a box (rules 12 and 14); the review's small notes on g3-12 and g3-15 are done.
- Level 1 Math lessons 14-16 passed review (L1-MATH-D): find the missing number (8 + ? = 13), add three numbers (find a ten or a double first), compare two-digit numbers with >, < and = (g1-math miss, add3n, cmp; Sky Bridges for missing numbers, Builders' Yard for compare).
- Waits on 2G: no game practices adding three numbers yet; the Builders' Yard has no Level 1 compare rungs yet.
- Level 2 Word Study Units 2-6 passed review for rule 11 (FIX1-A, FIX1-A-FIX): every word a boy reads in them is a word he has been taught to read by that unit (g2-words ws2-ws6).
- Waits on FIX1: Level 2 Word Study Units 7-15 still have words he has not been taught to read (DECODABLE.md); being fixed five units at a time.
- WS-G45-FIX passed re-review 3 (REV3): Level 4-5 Word Study, the last 3 wrong answers fixed (g4 ws10 gap sort, g4 ws15).
- Left, small: 'eddies' in one g5 rhyme set.
- Level 1 Word Study, rules 11-14 (seat 1L0, passed WS-G1-RULES-FIX): a Level 1 boy now reads only what he has been taught (titles, story lines, sentences, the note to fix; new check `check-read.js`); "What went wrong?" shows his word with one spot marked; no 2-way questions; the point sits in its own box.
- Also: each picture has its own small speaker button, so hearing a word never picks it (MISTAKES 45). Waits on: Snowline Level 1 slopes (asked in the Snowline HANDOFF).
- Level 2 Word Study, rule 11 (seat FIX1, passed FIX1-A, FIX1-B, FIX1-C-FIX): in Units 1-15 a boy now reads only spellings his unit has taught (345 untaught words swapped this morning, `decodable.py` now 0); heart words are only words that truly break the rules; false "always" rules now say "often".
- Also: Zeidy spelled one way; Unit 15 rhymes fixed. Waits on: nothing.
- Level 1 Math lessons 17-20 (seat 2L0, passed L1-MATH-E and L1-MATH-E-FIX): 10 more and 10 less on the hundred chart, take away tens, the equal sign (both sides the same), and story problems where he picks + or − from the clue words (a "how many did he put in?" story takes adding up too).
- Also: after he adds up, the story shows his own sentence (9 + 7 = 16). Waits on: nothing.
- The Switch Yard, Level 4 (seat 3G, passed SW-4 and SW-4-FIX): a new platform, The Night Express (at night, golden cars, the siding, the express at 8 in a row), with six lines: four kinds of sentences, the simple subject, compound subject or predicate, compound sentence or not, compound or complex, and spelling plurals (-s, -es, -ies, -ves). Grammar g4-1 to g4-5 and g4-8 now end with their game.
- Also: every Switch Yard line with only two choices now comes as a group of cars, "Tap every car for ...", counted only when every car is right (no guessing); the game reads in the round a and g. Waits on: nothing.
- Word Study Levels 4 and 5, all 48 units (seat 1L2, passed WS-G45-FIX after three re-reviews): every rule is true (or says "often" and names the words that break it), real heart words, no sort a boy can do by looks: the deciding letters are hidden as one gap and he taps 🔊 to hear the word, or the piles go by meaning (not / again / under; a thing / describes / tells how).
- Also: no hurtful word on a card (ripple, not cripple), words said two ways carry a short meaning, and on the "Fix the note" screen a word and its period never split. Waits on: nothing.
- The Switch Yard, more lines (seat 3G, passed SW-5): verbs for now (runs or run), run-ons, names at night (common or proper), plurals and groups (mice, a herd of cows), who owns it (cat's or cats'); Level 2 past lessons open Then and Now and Irregular Past, Level 4 irregular verbs opens Sang, Brought, Thought. A cut now asks in a plain sentence ("Tap every run-on."), and on a phone it deals 4 cars so the yard stays in sight. Waits on: nothing.
- 2026-12-16 Level 5 spelling ws27 (uni, bi, tri, cent) passed its re-review.
- 2026-12-16 Level 5 spelling ws28 (able or ible) passed its re-review: every wrong answer fixed.
- Word Study Level 5, Units 21 and 23-26 (seat 1L2, passed WS-G5-E re-review): suffixes on a base word, prefixes pre/dis/mis/in, less and ness, ion (tion, ssion, sion: the sion tap now asks by sound, /zhun/), Latin roots port, spect, tract, miss; every rule says where the base word changes.
- Every Level 4-5 Word Study "Who's right?" now shows three boys spelling the word, two of them wrong, so a guess pays a third of the time (shared builder `ws-unit.js`, a unit's `who.c`).
- Level K math "what comes right after / right before" and "count by tens: what comes next?" (g0-math next, tens), Level 1 shapes (g1-math shp: a square on dots must have 4 same sides and page corners) and Level 1 spelling ai / ay (g1-words ws9b: the true rule, ai never at the end) now meet every rule (seat FIX4, passed FIX4-A, 3G). Level K trays show their 10 rolls; on a phone the "10 in a row" banner no longer covers the question.
- Waits on nothing. The reading stage's guides now have a face for each mood (12 pictures in art/); the reading lessons they show in live on the review-room branch.
- 2026-12-16 Level 6 math batch 1 (powers, primes and GCF/LCM, integers, the smart ways to multiply) passed its re-review.
- 2026-12-16 Level 6 math: the "multiply first" question now has one right answer every time.
- The Switch Yard, five more lines (seat 3G, passed SW-6): will bake (not bakes), is, are, was or were, has, have or had, bunnies and trays (y to ies), and the crew agrees (sings or sing); each opens from its grammar lesson (Level 2 lessons 17-19, Level 3 lesson 19, Level 4 lesson 14). Waits on: nothing.
- The Switch Yard, five more lines at the Night Express (seat 3G, passed SW-7 and SW-7-FIX): find the helping verb, is/are or was/were before -ing (every car says when), does the yellow verb link or help, can, may or must, and I or me; each opens from its grammar lesson (Level 4 lessons 15-17, 19 and 21). Waits on: nothing.
- 2026-12-17: RULES 16 (HoS: "another level of exciting ... all the ingredients of a great game"): every 2.0 game scores 4+ on the 10 ingredients of `docs/v2-all/GREAT-GAMES.md`; new seat GDIR (game director) scores every game and names the changes; PROMPT-V6 section 2 and 5.
- 2026-12-17: RULES 17 (HoS): game art is painted for each game by his image account and emailed back; code draws only movement, light and effects; every code-drawn person or thing is a listed stand-in with an order sent the same day.
- 2026-12-17 (1L): Level 2 spelling Units 16-20 (silent letters; er/ir/ur/or; or/ore/oar/ar; eer/ear/ere; are/air/ear/ere) meet every rule: review WS-G2-B Pass, 0 wrong answers, its 3 small notes fixed (ws17 title, ws19 quote marks, ws20 tense). Units 1-15 now show 3 spellers in Who's right? (re-review WS-G2-A-WHO asked).
- Waits: the Unit 16-30 opening pictures wait on order WS-KIT-2 being sent (`docs/art-orders/WS-KIT-2.md`; kit backgrounds until then); their Snowline game half waits on levels WS16-20 (seat 1G). Zaidy (Level 2 Word Study, the WS-KIT cast) vs Zeidy (most of 2.0): one spelling for the whole app is a decision for the HoS.
- 2026-12-17: RULES 17 widened (HoS): game pictures come from our art library first, then Pixabay, then an order from his image account (main cast and story pictures); never drawn in code.
- 2026-12-17 3L3: Level 4 grammar Lessons 26-35 (g4-26..g4-35) now meet every rule (GRAM-G4-F-FIX2 and GRAM-G4-G passed; notes fixed).
- Waits: their game half (The Switch Yard has no line yet for GRAM.L04.25-34 except A2 for adverbs: 'Coming soon' until seat 3G adds them); the big-moment note shows twice (gr-unit.js, seat 3L).
- 2026-12-17 3L2: Level 3 grammar Lessons 16-20 (g3-16..g3-20: concrete and abstract nouns, proper nouns, singular and plural, y to ies, end marks for the four kinds) now meet every rule (GRAM-G3-D passed, 1L2; its 3 notes fixed: Shabbos is 'a day', no 'showed/saw courage' in the see-or-touch lesson, g3-20 'after the').
- Waits: their game half (The Case Files has no Level 3 lines for MECH.L03.04/05; the Switch Yard lines for g3-16 and g3-18 are in): 'Coming soon' until seats 3G/3G2 add them.
- 2026-12-17 2G: The Builders' Yard meets RULES 15 (YARD-R15-FIX passed, 2L, 0 wrong; both small notes fixed): every piece shows its value at a glance (slab 100, beam 10, block 1 on the pieces, the pile tags and the buttons), and a wrong load shows itself (extras tumble off face up, missing pieces glow with a bright +n marker); plus GDIR's code-only changes (quicker turn, recorded sounds and music, moving yard, a different day per chapter, sunset Gate Raising, a lost tool to find).
- Waits: the Yard's people, title and story opening wait on the paintings GAME-E5-2/3 (not in the Art Inbox by 2026-12-17 04:30 UTC); GREAT-GAMES 1 and 4 stay below 4 until they come. Next: YARD-K (Kindergarten rungs, planned in the HANDOFF).
- 2026-12-17 3L: Level 2 grammar Lessons 21-25 (g2-21..g2-25: contractions with not, pronouns, I and me, my/his/our/their, I'm/he's/we're) now meet every rule (GRAM-G2-D-FIX passed, REV5, 0 wrong; the g2-24 big note names the tub's owners, no quote marks on teach lines).
- Waits: nothing for these five (pictures reused from earlier Level 2 lessons). Next: Level 2 grammar batch 6 (g2-26..30: adjectives, a/an/the, -er/-est, adverbs, prepositions).
- 2026-12-17 1L: Level 2 spelling Units 21-25 (ws21-ws25: ou/ow, oi/oy, the sounds in moon and book, aw/au/augh/al, short ea/ou/y) now meet every rule (WS-G2-C-FIX passed, REV5, 0 wrong); Units 1-15 Who's right? has three spellers (WS-G2-A-WHO passed); "Zeidy" everywhere in 2.0 (HoS: pick).
- Waits: opening pictures for Units 16-30 (order `docs/art-orders/WS-KIT-2.md`, written, not sent: a session with the image account's address sends it); Snowline levels WS16-25 (seat 1G). Next: Units 26-30 (syllables).
- 2026-12-17 2L2: Level 7 math batch 1 now meets every rule (MATH-L7-A passed, REV3, 0 wrong, all 4s): rat8a add and subtract rationals, rat8b multiply and divide them, dec8 decimals that end or repeat, simp8 the sharing rule and like terms, eq8 two-step equations (class trip to the Yam HaMelach); REV3's three small notes fixed (repeat bar on the digit, the "In 4ths" line when a fraction was reduced, brackets on −4).
- Waits: a game half for Level 7 ("(game to find)", ask 2G2 or BLEND for a chapter); int8 waits on a rebbe (ribbis). Next: Level 7 batch 2 (story8, ineq8, prop8, scale8, pct8).
- 2026-12-17 2L0: Level 1 Math lessons 21-25 (coins, meas, shp, half, graph) and Level K Math lessons 1-13 (teen, next, miss, more, join, take, parts, ten, tens, which, long, where, count) now meet every rule (L1-MATH-F-FIX passed, 3G2, 0 wrong; K-A/B/C and FIX4-A passed before): coins has no price tag on the coin to name and Shmuli's and Eli's handfuls, size asks on one uncut cake, arrows on the where choices.
- Waits: game halves for 7 Level K lessons (next, miss, more, parts, which, long, where: no game practices them yet); Math 1.3, 1.4 and KG Student 1 in smaller copies (her drop folder is not shared with the builders' account). Next: the two-person Who's right? in pv.js (RULES 12, 3G2's engine note), once for every math lesson.
- 2026-12-17 3L4: Grammar Level 6 lessons 1-5 now meet every rule (GRAM-G6-A passed, REV4 plus re-review, 0 wrong answers): g6-1 kinds of sentences, subject and predicate; g6-2 fragments and run-ons; g6-3 compound subjects, predicates and sentences; g6-4 kinds of nouns; g6-5 possessives and appositives (story: The Winter Newsletter, library pictures). Every Who's right? boy gives a reason; who is right rotates (MISTAKES 83, 85).
- Next: Grammar Level 6 lessons 6-10 (objects, transitive and intransitive, linking verbs, principal parts, perfect tenses).
- 2026-12-17 BLEND: 14 built math lessons (Level 3 time3, geo3, per3, unit3, dec3; Level 6 exp7, prop7, dec7, gcf7, frac7, int7a, int7b, expr7, eq7) now show their rules check, their Core Program link and their game half (mk.py reads a built row's `plan` page as its lesson); grammar g2-26 opens The Switch Yard D1, g6-math expr7 and eq7 open The Sky Bridges V7 and Q7 (BLEND-3 passed, 0 wrong). All 198 game lines open from their lesson at 390 with 0 page errors.
- Waits: 102 built lessons still end on "Coming soon" until their game has a line (Yard 41, Switch Yard 37, Case Files 13, Sky Bridges 10, Snowline 1: `v2/app/stage/COMING-SOON.md`); the Level 3 lessons with "none yet" wait on a game for time, shapes, perimeter, units and money.
- 2026-12-17 BLEND: on phones the "10 in a row! +$1.00" banner now sits on the top bar, over the streak and money it announces, not on the question (BLEND-4 passed, 2G2). Every lesson on the shared stage gets it.
- Waits: nothing. Optional later (2G2's note): start the money tick when the banner leaves, so he sees the number go up.
- 2026-12-17 BLEND: at 10 in a row the money jar now goes up with a bump when the banner leaves, so the boy sees his $1.00 land (BLEND-5 passed, FIX4); the real total never changes. Every stage lesson gets it.
- Waits: nothing.
- 2026-12-17 FIX4: Level 3 grammar Lessons 21-25 (irregular plurals and group words, spelling plurals, special nouns, commas in places and letters, combining sentences) now meet every rule: REV5's three wrong answers fixed (three sheep, no bare glasses) and re-review GRAM-G3-E-FIX passed, 0 wrong.
- Waits: nothing; 3L2's next batch (g3-26..) as its HANDOFF says.
- 2026-12-17 3L: Level 2 grammar Lessons 26-30 (adjectives, a/an/the, -er/-est, adverbs, words that tell where) now meet every rule (GRAM-G2-E passed, FIX4, 0 wrong); every "Who's right?" boy gives a reason, and the small notes are fixed (spell blanks say where Hop is, tiles that made other words swapped).
- Waits: nothing; 3L builds Lessons 31-33 (and/but, quotation marks, book titles) next.
- 2026-12-17 FIX4 (3L3 quiet): Level 4 grammar Lessons 36-40 (commas, quotation marks, titles, short forms, letters) now meet every rule: Dr. and St. (also Drive, Saint) are out of every sort, a told sentence after "said" takes one end mark, and every Who's right? shows each boy's answer and his reason (GRAM-G4-H-FIX3 passed, 0 wrong).
- Waits: nothing; 3L3's next Level 4/5 batch as its HANDOFF says.
- 2026-12-17 day: PROMPT-V6 sections 1-2 for a fresh morning (every seat taken over from its HANDOFF, finish the half-done first); reviews first; 2L links the 9 Level 6 math lessons; seat GSHARED builds the shared game parts once; game seats never wait for a re-score; section 4: work answers from the screen, vary who's right, re-test after every fix.
- 2026-12-17 2L: Level 3 math time3, per3, unit3, dec3, geo3 and Level 6 math exp7, prop7, dec7, gcf7, frac7, int7a, int7b, expr7, eq7 (all passed review) are linked in program.json, the board and the all page; the last MATH-L3-G notes are fixed (per3 triangles drawn to their own lengths).
- Waits: nothing; 2L builds Level 4 math next (12 skills missing, 5 a batch).

- 2026-12-17, 3G2 The Case Files: every sound now reaches the live site (named in full, preloaded at the first tap); review CASE-GDIR-2-FIX passed (REV4).
- Next: the story shown at the start and a cheering payoff at each win (CASE-GKIT, waits for review); then suspense.

- 2026-12-17, GSHARED: the shared game parts are in the stage for every game (`v2/app/stage/game-kit.js`, `GKIT`): a 3-picture opening that plays itself with a voice line and Skip, the miss in one short line, recorded music and sounds, and the payoff shown with the story's people; reviews GSHARED-1 and GSHARED-1-FIX passed (REV5, 2G2).
- Waits: each game seat switches its game to it (`docs/v2-all/program/GSHARED.md`); Sky Bridges and Case Files have begun.
- 2026-12-17 15:25 UTC (REV3, WS-G2-D-FIX2): Level 2 spelling Units 26-30 now meet every rule (ws27-29 passed re-review, 0 wrong answers); all of Level 2 spelling (Units 1-30) meets the rules.
- Waits: 1L/FIX4 to rotate who is right in the Who's right? of ws16-30 (Avi right in all 15, MISTAKES 85) and name the sound in ws27's o/e tap.
- 2026-12-17 16:05 UTC (REV3, MATH-L4-A): Level 4 math ang5, shp5, efr5, mix5, afr5 meet every rule (review Pass, 0 wrong answers); all 347 built lessons meet every rule.
- 2026-12-17 18:30 UTC (REV3, GRAM-G2-F): Grammar Level 2 Lessons 31-33 (joining sentences with and/but, quotation marks, book titles) meet every rule (review Pass, 0 wrong answers); all of Level 2 grammar is done and all 350 built lessons meet every rule.
- Waits: nothing for these five; three small notes for 2L's next edit (efr5 equal-share ask, shp5 scalene in angle items, ang5 unused code).

- 2026-12-17, 3G2 The Case Files: the story is shown in three paintings at the start, and Reb Tzvi's town cheers at every win (CASE-GKIT passed, REV4).
- Next: the big clue (the last 3 notes in a darkening street), waits for review as CASE-SUSP; story pictures wait on GAME-E4-3.

- 2026-12-17, 3G2 The Case Files: the last 3 notes of a run are the big clue, in a darkening street with one lantern and tense music (CASE-SUSP passed, REV3).
- Next: the walkers jog as his streak climbs (CASE-MOVE, waits for review); then sound and something new in each chapter.

- 2026-12-17, 2G The Builders' Yard: The Tiny Yard (Level K, K1-K5) meets every point (YARD-K-FIX passed, REV4); the GAME-E5 paintings are in the yard: Reb Avraham, the workers, the family, the mule, the title painting, the painted Golden City (YARD-ART passed, REV4).
- Waits: the Gate Raising arch and the family walking in, the 3-picture opening (GKIT), the painted mountains and boy (YARD-GDIR-5 asked); right half of the Golden City waits on a HoS answer (golden dome); wagons, crane and cone pines are still code (no painted ones in the library).
- 2026-12-17, 2L Level 4 Math: five new lessons passed review (MATH-L4-A, REV3, all 4, every answer right): angles in degrees with a protractor (ang5), sorting triangles and four-sided shapes and lines of symmetry (shp5), equivalent fractions (efr5), mixed numbers (mix5), adding and taking away fractions (afr5); linked on the board and the all-lessons page. Stage: the gold sparks after a right answer stay on the screen (a phone no longer slides sideways).
- Waits: nothing. Next: Level 4 batch B (decimals, adding decimals, changing units, area and perimeter, line plots).

- 2026-12-17, 3G2 The Case Files: Reb Tzvi and the boys jog up the street as his streak climbs (CASE-MOVE passed, GDIR).
- Next: the lantern bells and the witnesses (CASE-SOUND-NEW, waits for review); the town's pictures wait on GAME-E4-3.
