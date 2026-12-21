# Piece: The Switch Yard 2.0 (grammar game; port of 1.0's row G-E3; seat 3G)

> **RULES 17 (HoS 2026-12-17): every picture in this game is a real picture: our art library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects. List every code-drawn stand-in in the HANDOFF and replace it.**
>
> **RULES 16 (HoS 2026-12-17): this game must be a great game.** It scores 4+ on every ingredient of `docs/v2-all/GREAT-GAMES.md` (story, suspense and a finale, movement, painted graphics, feel, dramatic mistakes, something new, progress, sound and music, the skill as the action). Score it before each review; lift the weakest first.


- **What the HoS asked, in his words (2026-12-16):** "the games get blended right into the lessons ... the teaching first half and the second half of the game". LANES: "port the newest 1.0 Switch Yard, never rebuild it".
- **Code:** `v2/app/games/switch-yard/` (`index.html`; `game.js` the game and the 3D yard; `kit.js` 2.0's copy of 1.0's world kit; `bank.js` the lines and cars; `sw.css`). Uses 2.0's three.js in `v2/app/lib/` and the painted set in `art/`.
- **Open it:** `/games/switch-yard/`; `?lv=<line>` or `?skill=<code>` opens a line; `&from=lesson` ends with "Back to the lesson" (games/half.js).
- **Status:** DRAFT, review asked (SW-1 in LANES.md). Plays start to finish at 1366x768 and 390x844.
- **Source of the port:** 1.0's Switch Yard was never merged to main; it is on branch `claude/work-game-G-E3-1` (2026-12-09): `src/GameSwitch.js` (lines and cars), `src/GameSwitchUI.html` (reasons, kid words, How to do it), `tools/game-switch/sample/src/yard.js` (the 3D yard after its gate 2 review 1). Ported as they were; changes are listed below.

## The game
The Golden City station. Reb Yona the stationmaster needs a signalman. A word car rolls in; the card at the top shows its sentence with the word lit (or the whole word group). He pulls one of the levers (2 to 4, one for each track, each in its train's colour): the lever IS the word's job (Noun, Action word, Describing word, Statement, Question, Naming part ...), or, on a two-word line, one of the car's two words. Right: the car runs down its track and couples onto its own train, the reason shows for a moment, the clock runs faster with a streak, the engine toots. Wrong: the car bumps to a stop before the wrong train, the switch is thrown the right way, the WHY card says why in kid words with "How to do it", then "Next car"; the missed car comes back 2 later (no pay) and a fresh car of the same track later. 12 cars a line (+ up to 2 review cars from lines he passed with the same levers); a line is done at 80% right the first time; stars 3 (all), 2 (done), 1. When the line ends, the trains leave on time.

## Part two of every core skill: coverage
| Lesson (2.0) | Code | Line | Levers |
|---|---|---|---|
| grammar/g2-1 sentences and fragments | GRAM.L02.01 | S1 (new) | Sentence / Fragment |
| grammar/g2-2 statements and questions | GRAM.L02.02 | S2 (new; no end mark on the car) | Statement / Question |
| grammar/g2-3 commands and exclamations | GRAM.L02.03 | S3 (new; no end mark) | Command / Exclamation |
| grammar/g2-4 the subject | GRAM.L02.04 | S4 (new) | Naming part / Telling part |
| grammar/g2-5 the predicate | GRAM.L02.05 | S5 (new) | the two words: which starts the telling part? |
| grammar/g2-6 join with and | GRAM.L02.06 | S6 (new) | Naming parts / Telling parts |
| grammar/g2-7 nouns | LANG.GRAM.L01.02 | 1.0's N2, N3, N4 | Noun / Action word |
| grammar/g2-8 plurals -s, -es | GRAM.L02.08 | E8 (new) | -s / -es |
| grammar/g2-9 proper nouns | GRAM.L02.09 | C9 (new; the lit word comes in small letters) | Common noun / Proper noun |
| grammar/g2-10 plurals that change | GRAM.L02.10 | E10 (new) | the two words (teeth / tooths) |
| grammar/g2-11 collective nouns | LANG.GRAM.L03.03 | 1.0's G1, G2 | One thing / Group |
| grammar/g2-12 the owner's mark | GRAM.L02.12 | O12 (new) | the two words (Eli's / Elis) |
| (1.0 ladder, Levels 1-4) | LANG.GRAM.L01.01-L04.07 | 1.0's 22 lines, word for word | as in 1.0 |
32 lines, 836 cars (1.0: 22 lines, 641 cars; new: 10 lines, 195 cars). g2-11 and g2-12 go into `games/half.js` when 3L builds their pages.

## Changes from 1.0 (and why)
- Kid words: Verb shows as "Action word", Describing as "Describing word" (the 2.0 lessons say noun and action word); a Noun "names a person, an animal, a place or a thing" (g2-7 teaches animals are nouns).
- Every reason starts with a capital (a grammar game must); the 1.0 reasons began with the lit word in small letters.
- Two-word "pick" lines (new) put the right word on either lever by the sentence, so the side never gives it away (the test checks 30-70%).
- 2.0's stage replaces 1.0's TLK pills and TLVoice; the levers are big DOM tiles in the trains' order (2x2 on a phone with 4 levers); no music file.
- The yard is built for each line with its number of tracks (1.0's sample had 2); an island platform between each two trains.

## Checks
- `node v2/tests/switch-yard.js` (NOBROWSER=1 for the bank only): every car's key is a lever and judged right, every other lever wrong, no key on the page, every reason; two-word lines balanced; every Level 2 grammar code opens a line; half.js names only lines that exist. Played with real taps: from a lesson (GRAM.L02.01) at 1366x768, 16 cars with 2 misses to the end card and back to the lesson ('half-done'); at 390x844 S5, E10 and J3 (4 levers) with a miss each. 0 FAIL (2026-12-16).
- `node v2/tests/half.js`: passes with the grammar lines mapped.
- Looked at as a boy (1366 and 390): S2 (statement, missed on purpose: WHY card, "Next car"), J3 on a phone (4 levers 2x2), D1. Fixed after looking: "Describing word" did not fit on a phone; reasons in small letters.

## Not yet / open
- Reb Yona is the shared game-guide picture; 1.0's GAME-E3-1 order (Reb Yona, the station) never came back.
- 1.0's twists per platform (green signal at 5 in a row, twin cars at the Junction, the empty siding) are not ported yet: next step after review.

## Review 1 (REV3, 2026-12-16): Needs work (`docs/v2-gallery/reviews/switch-yard-rev3.json`)
Scores: look 2, correctness 5, excitement 3, fun 3, feel 4. **No wrong answers:** all 192 new cars checked by hand, and 1.0's 641 cars match the 1.0 branch word for word. The lines are right and may open from the lessons now.
The 3 changes that matter most:
1. **Look:** the town is plain boxes with black-square windows and Reb Yona is a block figure; use the painted set (Look A) and order the station and Reb Yona.
2. **Excitement:** port 1.0's twists (green signal at 5 in a row, twin cars, the empty siding) and a big finish for each line.
3. **C9 wording:** the question is yes/no ("Does it need a capital?") but the levers are Common noun / Proper noun; make them match. Also the intro title shows in a serif fallback font.
Not checked here: every word spoken (G4), the 5-minute random-tapping and slow-CPU runs (G6).

## Review 1 fixes (3G, 2026-12-16): re-review asked (SW-1-FIX)
1. **Look:** Reb Yona is now the library's painted rebbe model (`game-guide`), a boy signalman (`game-boy`) stands by the lever frame and cheers on a right car; painted houses (`game-house-2`), pines (`game-pine-2`) and platform lanterns (`game-lantern-2`) line the yard; the far city stays instanced. Picture order GAME-E3-2 (Reb Yona, the engine, travellers, the station hall) is written in `docs/art-orders/GAME-E3-2.md`; it waits on a session with the image-account address to send it.
2. **Excitement:** 1.0's platform goals: green signal at 5 in a row (Market Line: the signal lamp turns green, a banner), heavy freight at 8 (Freight Line), the Junction's twin cars (the same word comes back in a new sentence with another job), the empty siding (Clock Line: "On the siding: 2 cars to win back", then "Empty siding!"). A passed line ends with "All aboard! On time!", the green signal, the boy's cheer, two whistles and the trains pulling out.
3. **C9:** the car asks "Common noun or proper noun?"; the intro title uses the game's own font.
Also: G6 (30 s of random tapping at CPU 4x, G6=1 for 5 minutes) is in the test and passes; a MISTAKES pass fixed "All other nouns add -s" to "Most other nouns" and added S3 cars where the first word misleads (836 cars).

## Later grammar skills open 1.0's lines (3G, 2026-12-16, while SW-1-FIX waits)
No new lines: 25 skills of Levels 2-5 in `program.json` now name the 1.0 line that teaches them (N1 nouns; N4 action verbs; P1 singular and plural; D1, D2 adjectives; T1, T3 tenses; P2 irregular plurals; A1, A2 adverbs; T2, T4, F2 irregular verbs; B1 concrete and abstract nouns), and `SWBANK.rung(code)` opens that line (bank.js `also`). Only exact fits were mapped; the rest stay "level to come". `v2/tests/switch-yard.js` checks every "line X" in program.json against rung().

## Re-review (2G2, 2026-12-16): Needs work (`docs/v2-gallery/reviews/switch-yard-rev-2g2.json`)
Look 3, correctness 5, excitement 3, fun 3, feel 4; no wrong cars (C9 checked again by hand). Fixed and working: C9 wording, intro font, 1.0's twists, the big finish, G6. Next: (1) the station, cars and far city are still code-drawn boxes, and at 1366 the signal lamp sits on Reb Yona's chest and the clock pole runs through him; the boy is hidden behind the Noun lever; send GAME-E3-2. (2) The Level 2 lines S1-O12 (where the grammar lessons send boys) have no twist: give them one. (3) The end card leaves "time." alone on a line at 1366.

## Review 2 fixes (3G, 2026-12-16; review by 2G2: `docs/v2-gallery/reviews/switch-yard-rev-2g2.json`)
- **Excitement on the Level 2 lines:** both Level 2 chapters get twists. The Sentence Line (S1-S6): golden cars (about every 5th new car has a brass roof and the tag "Golden car: get it right the first time!"; right the first time: "Golden car delivered!") and the express at 6 in a row (green signal, "The express is through!"). The Noun Line (E8-O12): golden cars and the siding (a missed car waits on the siding; "Empty siding!" when every car is won back). The end card counts "golden cars: X of Y". The intro says the chapter's goal. No money change: golden cars pay like any car (the server sets every amount).
- **Look:** at 1366 Reb Yona stands clear of the clock pole and the signal (clock and signal moved beside each other, Reb Yona to their left); the boy signalman stands left of the lever buttons, fully seen.
- **Feel:** the end card says "All aboard! On time." (no lone word on a second line).
- **Still waits on art:** the station hall, the cars and the far city are code-drawn shapes until order GAME-E3-2 (written in `docs/art-orders/GAME-E3-2.md`) is sent from a session with the image account's address and its pictures come back. Pictures are never drawn in code.
- Test: the 1366 run from the lesson must see a golden car and the end card's count. MISTAKES.md 24-25 added.

## Re-review SW-1-FIX2 (2L, session_012aQwm39Dp3x5v1Hp8qA3vY, 2026-12-16): the fixes pass; look waits on art
File `docs/v2-gallery/reviews/switch-yard-2l.json`. Golden cars, the express (S lines) and the siding (E/O lines) work at 1366 and 390 with real lever taps; Reb Yona and the boy are clear at 1366; no extra pay for golden cars or won-back cars. Left:
1. The pictures from order GAME-E3-2.
2. 390: "All aboard! On time." still leaves "time." alone on the second line.
3. 390: the teal lever ball covers the boy signalman; two banners can come at once (streak and golden car): let the second wait.

## Review 3 (2L): fixes pass; look waits on GAME-E3-2
Fixed after: the boy stands clear of the lever balls on a phone; "On time." never splits; a golden-car banner waits for a streak banner. `node v2/tests/switch-yard.js` all green.

**Note from REV4 (BLEND-2 review, 2026-12-16):** P1 "One or Many" only asks whether a noun is one or many, but its `also` includes GRAM.L04.08 (Level 4: spell plurals -s, -es, -ies, -ves) and GRAM.L05.12; a Level 4 boy who finishes that lesson gets a game that never makes him spell a plural. Not an exact fit: drop those codes from P1 (check GRAM.L03.14 the same way) until a plural-spelling line exists. Review: `docs/v2-gallery/reviews/blend-2-rev4.json`.


## Level 4 lines (seat 3G, session_019CjfB3iZzUBn1XCHhUmSbs, 2026-12-16): The Night Express
Five new lines so grammar/g4-1..g4-5 open the real game, not "Coming soon": K4 (four kinds), SS4 (simple subject), CP4 (compound subject, compound predicate or not compound), CS4 (compound sentence or not), CX4 (compound or complex). 100 cars, each with its why, in the lessons' own words; the rules each lesson teaches were checked against every car (What/How exclamations do not ask; calm commands; "not every and"; commas hidden or shown in both kinds so they never give the answer). New chapter twist: golden cars + the siding + the night express at 8 in a row. Review asked: SW-4.


**Rules 12 and 13 (3G, 2026-12-16):** every 2-lever line plays as cuts of 5 cars ("Tap every car for <track>", 2-3 right, counted only when all are right; the cars then roll to the trains he chose); two-word lines show one word per car ("Tap every car where the yellow word is ..."). Lines with 3-4 levers stay one car at a time. Andika on the page and plates. In SW-4.

## Takeover 2026-12-20 (session_018i8rBsgYzYB868t66bN2SU): a line for every grammar lesson that had no game (GAME-HALVES.md)
Quiet since 12-18, taken over. Every new line keeps its lesson's own rules (the header of `v2/app/grammar/<lesson>.js`: its words, its traps, what it leaves out), 20 cars, each with its why.
- **Level 3 (done):** two new chapters. The Hill Line (q3a: golden cars, express at 6): SB3 subject (g3-7), WS3 whole subject (g3-8, levers Whole subject / Only a part / Too many words), SU3 subject pronouns (g3-54), OB3 object pronouns (g3-55), PV3 he climbs (g3-56), OWN3 his, its, their (g3-57), MS3 mine, myself (g3-58), CT3 we're, I'll (g3-59), IT3 its, it's (g3-60). The Bridge Line (q3b: green signal at 7, the siding): AR3 a, an, the (g3-62), ER3 -er, -est (g3-64), SC3 spelling changes (g3-65), WW3 where or when (g3-67), CA3 ran faster (g3-68), MM3 more, most (g3-69), PRP3 the preposition (g3-70), PH3 the whole phrase (g3-71, levers Whole phrase / Stops too soon). g3-66 opens 1.0's A1 (fixes the half.js fail).
- **Level 4 (done):** The Morning Express (q4b: golden cars, the siding, express at 7): AV4 action verbs (g4-12), PA4 pronoun and its noun (g4-20), PP4 my, mine (g4-23), TH4 their, there, they're (g4-24, 3 levers with a gap), AO4 adjective order (g4-26), CE4 -er, -est spelled (g4-27), MO4 more, most (g4-28), GB4 good, better, best (g4-29), AC4 adverbs compare (g4-31), NG4 one no-word (g4-32), PH4 prepositions by meaning (g4-33), CB4 join two sentences (g4-34), TT4 to, too, two (g4-35, 3 levers). game.js: a 3-lever car with a gap now shows the gap and the filled sentence.
- **Level 5 (done):** The Harbor Line (q5a) and The Lake Line (q5b): FR5 What Is Missing? (g5-1), CQ5 Command, Exclamation, Question (g5-2), SP5 Were Waiting, Has Fixed (g5-3), CM5 Two Subjects, Two Verbs (g5-4), CJ5 And, But, Or (g5-6), RO5 Fix the Run-on (g5-7), SC5 Say It Once (g5-9), CX5 Because, When, If (g5-10), RF5 Run-on or Fragment? (g5-11), CP5 A Boat, or the Shoshana? (g5-12), SO5 Avrumi and I (g5-35), IN5 Everyone and Nobody (g5-37), PV5 He Climbs, Both Climb (g5-38), CC5 I'm, They'll, You've (g5-39), PO5 My Map Is Mine (g5-41), HO5 Here or Hear? (g5-43), OS5 Whose or Who's? (g5-44), TP5 There, Their, They're (g5-46), IC5 Can It Stand Alone? (g5-47), AP5 Zeidy, a Sailor (g5-48), CL5 Clause or Phrase? (g5-49). New 3-lever ops: frg (whole sentence / no subject / no predicate), ceq (command / exclamation / question, end mark hidden), sp, abo, rof, idc, clp.
- **Level 6, The Mountain Line (q6a, done):** KS6 four kinds (g6-1, kind4), FR6 fragment, run-on, whole (g6-2), CP6 compound subject, predicate, sentence (g6-3), NN6 common, proper, collective, compound (g6-4), PA6 owners and appositives (g6-5), DO6 direct, indirect, neither (g6-6), TI6 transitive, intransitive (g6-7), LV6 predicate noun, predicate adjective, direct object (g6-8, op lnp), PP6 four principal parts (g6-9), PF6 have, had, will have (g6-10, 3 levers with a gap), PG6 is, was, will be + -ing (g6-11), LL6 lie, lay, sit, set, rise, raise (g6-12).
- **Level 6, The Valley Line (q6b, done):** SO6 I or me (g6-13), AN6 pronoun and its noun (g6-14), PC6 its or it's (g6-15), IA6 everyone has, both have (g6-16), RI6 reflexive or intensive (g6-17), ID6 who, whom, this, those (g6-18), AJ6 find the adjective (g6-19), CA6 comparing adjectives (g6-20), AD6 comparing adverbs (g6-21), GW6 good or well (g6-22), DN6 one no-word (g6-23), PR6 whole phrase, stops too soon, not a phrase (g6-24).
- **Level 6, The Star Express (q6c, done):** PO6 pronouns after prepositions (g6-25), CJ6 conjunctions and pairs (g6-26), IJ6 ! or comma after an interjection, read from the next word's capital (g6-27), CL6 independent, dependent, phrase (g6-28), AC6 who, which, that (g6-29), AV6 tells when, why, maybe (g6-30), NC6 noun, adjective, adverb clause (g6-31), SS6 simple, compound, complex (g6-32), CS6 and, or, nor agreement (g6-33), IV6 there are, everyone is (g6-34), MU6 accept, affect, than (g6-40). Every Switch Yard lesson in GAME-HALVES.md now opens its own line.
- **Reviews (2026-12-20):** fresh rev1 and rev2 (`docs/v2-gallery/reviews/takeover-3g-rev1.json`, `-rev2.json`) found 3s and plain-word lines; both rounds fixed (a5a4211e8): no double period, the same mistake twice shows another car with the same rule and bolds the step that fits, longer RO5 pairs, phrases mid-sentence, PF6 mixed clues. game-mistakes 0, switch-yard bank 0, half 0. Played PF6 at 390 and RO5 at 1366 (same mistake twice).
- **Reviews 3-8 (2026-12-20):** each round fixed. Now: a mixed review round of 3 cars from earlier lines (3 levers or more) ends every run; the same mistake twice is keyed by one rule per car (the same right word, the same spelling change, the same why, or the same ending) and shows the matching How step in bold with another car of that rule; plain words; CX4, PF6, RI6, CJ5, CJ6, MU6, OWN3 cars fixed. **Fresh rev8 (f4a3da341): ingredient 11 a-f 4,4,4,4,4,4, feel 4, words 4.** game-mistakes 0, switch-yard 0, half 0; played at 1366 and 390.
- **Small things left (rev8, all minor):** CX5 hints repeat the How step words; PL9, IN5, SB3, HO5, CT3 still split one mistake into several keys; climb() orders by length; SU3 always the doer form; AO4, KS6, TT4, MM3 step words; deal() review comment.
