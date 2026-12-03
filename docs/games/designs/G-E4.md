# G-E4: The Case Files (design page, Games master prompt 2.0, gate 1)

**Board row:** G-E4 (plan #3 of the English games, `docs/games/STATUS.md`). Its island in My Kingdom was "The Fix-It Hall" (`GK_REGIONS` in `src/GameKingdom.js`); it is renamed **The Case Files** (region id `hall` kept).
**Asked for (the HoS's words, 2026-12-02/03):** "real games that really matter, that kids really want to play ... it should mirror our skill ladder". The starter: "a calm mystery in a town; every mistake he fixes in a note, sign or letter (capitals, punctuation, usage) is a clue."
**The mechanic in one sentence:** every clue in the case is a real note, sign or letter in the town, and it can be trusted only once it is set right: he taps the exact spot of the mistake in the document (or stamps it "Clean" when it has none) and picks or types the fix; the fixed document becomes a clue card pinned on his case board, and the trail moves on to the place it names. No fix, no clue, no next step.

## 1. The rungs, in the ladder's order (`src/Placement.js` LANG_K8)
The game takes the **mechanics and usage strand** of the language ladder (LANG.MECH, LANG.USE, and the game half of LANG.SENT), in the ladder's own order.

| # | Rung (skill id) | Rung name | Lesson that teaches it | Levels | Masters here? |
|---|---|---|---|---|---|
| 1 | LANG.MECH.L02.01 | Asking or Telling | LANG.MECH.L02.01 | M1 Which end mark? (. ? !) | yes (MECH is GAME, GAME-PLAN section 3) |
| 2 | LANG.MECH.L02.02 | Proper Names | LANG.MECH.L02.02 | M2 Big letters for names, days and months | yes |
| 3 | LANG.MECH.L02.03 | Pattern Speller | LANG.MECH.L02.03 | M3 Fix the spelling (short vowels, digraphs, silent e, vowel teams) | yes (he types the word, so he produces it) |
| 4 | LANG.SENT.L03.01 | Whole Thought | LANG.SENT.L03.01 | S1 Whole thought or not? (fragment, run-on, sentence) | no: SENT is BOTH; evidence only (the lesson check decides) |
| 5 | LANG.MECH.L03.01 | Apostrophe Basics | LANG.MECH.L03.01 | A1 Squeeze it (contractions); A2 Whose is it? (possessives) | yes |
| 6 | LANG.MECH.L04.01 | Capital Check | LANG.MECH.L04.01 | C1 Capitals, end marks and list commas, together | yes |
| 7 | LANG.MECH.L04.02 | Talking Marks | LANG.MECH.L04.02 | Q1 Who said what? (quotation marks) | yes |
| 8 | LANG.USE.L05.01 | Mix-Up Words | LANG.USE.L05.01 | U1 to / too / two; U2 their / there / they're, your / you're, its / it's | yes (USE is GAME) |
| 9 | LANG.MECH.L05.01 | Comma Rules | LANG.MECH.L05.01 | K1 Commas after opening words; K2 Commas in joined sentences | yes |
| 10 | LANG.MECH.L06.01 | Title Style | LANG.MECH.L06.01 | T1 Titles; T2 Addresses, yes, no and names | yes |
| 11 | LANG.MECH.L06.02 | Suffix Spelling | LANG.MECH.L06.02 | X1 Drop the e, double it, y to i (typed) | yes |
| 12 | LANG.MECH.L07.01 | Extra Info | LANG.MECH.L07.01 | E1 Commas, brackets and dashes around extra information | yes |
| 13 | LANG.USE.L07.01 | Formal Voice | LANG.USE.L07.01 | F1 Formal or friendly? Swap the word that does not fit | yes |
| 14 | LANG.USE.L08.01 | Cut the Clutter | LANG.USE.L08.01 | W1 Cut the wasted words; W2 One strong word | yes |
| 15 | LANG.MECH.L09.01 | Punctuation Pro | LANG.MECH.L09.01 | P1 Dashes and ellipses | yes |
| 16 | LANG.USE.L09.01 | Editor's Eye | LANG.USE.L09.01 | Z1 Proofread the front page (every earlier rung, mixed) | yes |

21 levels, 16 rungs, 7 chapters (section 4). Each level uses only its own rung and the rungs before it: C1 mixes capitals and end marks (rungs 1-2) with its new list commas; Editor's Eye mixes every earlier rung, and may also use the earlier grammar rungs a boy has passed by then (tense, agreement), which the Editor's Eye lesson's own check uses ("One verb breaks the tense"). No level shows a mark or rule from a later rung: no quotation marks before Q1, no commas after opening words before K1, no dashes before E1.
A level opens when he has passed the rung before it (in the game or in the lesson); placement ("find my case") starts him at his rung, never at M1 when he is past it.

### Rungs between the first and the last that this game leaves out, and why
| Rungs | Why not here |
|---|---|
| WRIT.* (all writing rungs: sentences, paragraphs, essays, research, handwriting) | writing stays a lesson (GAME-PLAN section 3: LESSON); no game ever |
| LANG.GRAM.* (nouns, verbs, plurals, tense, pronouns, agreement, clauses, modifiers, voice) | the grammar strand: row G-E3 The Switch Yard sorts it (its chapters 1-4 so far). The fix-a-grammar-mistake rungs (L04.01 pronouns, L04.02 agreement, L05.01 tense lock, L07.01 pronoun case, L08.02 modifiers) are listed in `docs/games/COVERAGE.md` as a gap for a later Case Files chapter or a Switch Yard chapter, whichever the board gives them; they appear here only inside Editor's Eye, as earlier rungs. |
| LANG.MECH.L01.01 Sound It Out | Grade 1: Kindergarten and Grade 1 boys get only their own games path (L5) |
| Math mistakes (the board row's "later worked math") | another ladder; mixing ladders breaks B11. Math has its own games (The Sky Bridges, The Harbour Pilot). |

## 2. Finish line: each level against its rung's check questions (Part 1, item 5)
Check-question kinds per rung come from `src/CurriculumIndex.js` (CI_INDEX). The game's moves are introduced one chapter at a time (section 5) and stay for every later chapter. Each check kind maps to a move:

| Check kind | What the check asks | The game move that practises it (chapter that brings it) |
|---|---|---|
| spotall | tap every line that is right | **Clean or mistake** (ch 1): about 1 in 4 documents is already right and must be stamped "Clean"; a tap on a clean note is a miss. In every level. |
| sort | sort each into bins | **Clean or mistake** is the two-bin sort (right / needs fixing) from ch 1; **the pigeonholes** (ch 2) is the three-bin sort (whole thought / not yet / two run together; one owner / more than one; to / too / two) |
| pairs, mc | match each to its mark or fix; one choice | **The pen** (ch 1): the mistake glows and 2-3 fix tiles come up; exactly one tile is right (the checker proves it) |
| type | type the fixed word or part | **The letter blocks** (ch 1): he builds the fixed word or mark block by block from a tray of letters and marks (exact text; curly and straight quotes and apostrophes count the same) |
| order | build it in order | **The letter blocks** for a word (ch 1: "Spell fish: tap the letters in order"); **the talking marks** (ch 3) and **the seal** (ch 6) for parts of a line or letter, set in order |
| write | write his own sentence | not in the game: writing stays in the lesson |

| Level | Rung's check kinds (CI_INDEX) | Moves in the level |
|---|---|---|
| M1 | sort, pairs, order, spotall, type, mc | the pen's three-tile mark tray . ? ! (sort by mark, pairs, mc), Clean or mistake (spotall), letter blocks: the words and the mark in order (order, type) |
| M2 | sort, type, pairs, spotall, mc | Clean or mistake, the pen (two spellings of the name; only one is right), letter blocks (the day or month) |
| M3 | order, pairs, spotall, sort, type, mc | Clean or mistake, the pen, letter blocks (the word, letter by letter in order) |
| S1 | spotall, pairs, sort, mc | the pigeonholes (sort, pairs), Clean or mistake (a whole thought is the Clean slot), the pen: the one missing part that makes it whole (mc; only one tile can) |
| A1, A2 | type, spotall, pairs, order, sort, mc | the pen, letter blocks (the contraction, in order), Clean or mistake, the pigeonholes (one owner / more than one) |
| C1 | spotall, pairs, sort, mc | Clean or mistake, the pen, the pigeonholes (which kind of mistake: capital, end mark, comma) |
| Q1 | type, pairs, sort, spotall, mc | the talking marks (where they open and close), letter blocks (the exact words he said), the pigeonholes (said / not said), the pen, Clean or mistake |
| U1, U2 | sort, pairs, type, spotall, mc | the pigeonholes (to / too / two), the pen, letter blocks, Clean or mistake, the meaning switch |
| K1, K2 | pairs, type, sort, spotall, order, mc | the lens on the gap (where the comma goes), letter blocks: the opening word and its comma, built in order (type, order), the pigeonholes (comma right / wrong), the pen, Clean or mistake, the meaning switch |
| T1, T2 | sort, type, pairs, spotall, mc | the headline press (every title word that needs a capital), the pigeonholes (capital / small), letter blocks, the pen, Clean or mistake |
| X1 | spotall, pairs, sort, type, mc | letter blocks (hoping, running, cried), the pigeonholes (drop e / double / y to i), the pen, Clean or mistake |
| E1 | pairs, type, spotall, sort, order, mc | the lens (where the extra part starts and ends), letter blocks (the extra part), the pen (which marks), the pigeonholes, the seal (marks in order) |
| F1 | pairs, order, spotall, sort, mc | the pen (the formal word for the friendly one), the seal (parts of a formal letter in order), the pigeonholes (formal / friendly), Clean or mistake |
| W1, W2 | order, pairs, type, spotall, sort, mc | the lens (the wasted words), the pen (the short version), letter blocks (one strong word), the pigeonholes, the seal (the short sentence's given words in order) |
| P1 | pairs, type, order, sort, spotall, mc | the pen (— or ...), letter blocks, the pigeonholes, the seal (where the dash or dots go), Clean or mistake |
| Z1 | type, pairs, order, spotall, sort, mc | the press run: every move, one document at a time |

**Mastery means mastery:** a level is mastered at 90%+ right at target speed on two different days (the core's rule), with Clean documents in every round (so tapping anything never pays) and at least a third of each round in the letter-block form from the level's second visit on, so he produces the fix and does not only recognise it.
**Editing, never writing (Part 1 items 7, 17):** in F1, W1, W2 and Z1 he only picks, orders or fixes given words and parts; he never composes a sentence of his own.

## 3. How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges | building a path, stone by stone | mountain valleys | a climb to the summit |
| The Word Tower | lock and key, an escape room | inside an old tower | waking a building room by room |
| The Harbour Pilot | steering and setting a boat's course | a harbour | a delivery in time for Shabbos |
| The Switch Yard | running a train yard: sorting with levers | a railway station | keep the timetable; the station grows |
| Snowline (claimed) | skiing through gates | a winter slope | a race against his own best |
| **The Case Files** | **an investigation: examine real documents, fix them, pin the clues, follow the trail** | **a valley market town: shops, a post office, a newspaper, a town hall, a print shop, a records room, a river bridge** | **a case to crack: who moved the tzedakah box, and where is it** |

Nothing here is a path, a lock, a boat, a lever or a gate. The thing in front of him is always a document, and his tools are a detective's and a printer's: the lens, the pen, the letter blocks, the pigeonholes, the press.
**Not a border-desk game:** there is no approve-or-deny gate, no officials, no papers to reject. Nothing is turned away: every mistake is fixed, and the fixed document becomes a clue that moves the case on.

## 4. The story (a real plot that moves only when he answers)
**The case:** two weeks before Pesach, the town's **tzedakah box** (the money that buys Pesach food for families who need it) is gone from Lanternford's Town Hall. **Reb Tzvi**, the young editor of the town paper, the *Lanternford Herald* (about 30, short dark beard, black hat, sleeves rolled up under a printer's apron, ink on his fingers; his own model, ordered by the ART line, not the white-bearded guide of The Word Tower or The Switch Yard), hands the boy the case file: *"Every note in this town holds a clue. But a note with a mistake tells you the wrong thing. Set each one right, and it will tell you the truth."*
**No clue depends on a mark a boy has not reached yet** (no comma-after-an-opening-word or joined-sentence clue before chapter 4). **Why the skill IS the story:** in Lanternford the mistakes are not decoration; they are what went wrong. Several key clues change their meaning when they are fixed (a comma, an apostrophe, their/there), and the fixed meaning is where the trail goes next. At the end he learns there was never a thief: old Reb Ephraim the gabbai moved the box to a safe place and left a hurried note with one comma missing, and the whole town read it wrong. The boy's corrected note sends everyone to the box, the families get their Pesach food, and the Herald prints his front page.
**Opening (8 s, skippable):** the empty shelf in the Town Hall; Reb Tzvi hands over the file; "Start at the market."
**A story moment per chapter (12 s or less, skippable, read aloud):** two lines from Reb Tzvi on the case board, then the camera flies to the next part of town.
**"Next time":** the round's end card names the next place the trail leads ("Next time: the Post Office. Someone mailed a letter that is not a whole thought.").

## 5. Chapters: each adds a new thing to DO (each chapter = one stretch of the ladder)
| Chapter | Ladder stretch | Levels | New thing to DO | Its places (scenes) | Chapter goal and the clue it pins |
|---|---|---|---|---|---|
| 1 Market Street | Grade 2 marks, names, spelling | M1, M2, M3 | **The lens, the pen and the letter blocks:** tap the spot or stamp Clean; pick the fix; build the word block by block | the baker's window, the fruit stall, the notice board on the square | 12 clues pinned: **the baker saw a cart with a brown box leave at dawn** |
| 2 The Post Office | Grade 3 sentences, apostrophes | S1, A1, A2 | **The pigeonholes:** each letter flies into one of three slots (whole thought / not yet / two run together; one owner / more than one) | the counter under the brass grille, the sorting room, the mail cart in the yard | the mailbag sorted: **the cart's letter was addressed to the Town Hall's back door** |
| 3 The Herald | Grade 4 capitals, commas in a list, talking marks | C1, Q1 | **Witnesses and chains:** a witness speaks (read aloud) and he sets the talking marks where the words open and close; a proof with 2-3 mistakes is a chain of single fixes, one answer each | the press room, the editor's desk, the street outside where witnesses wait | 3 witness statements printed: **two witnesses saw Reb Ephraim the gabbai near the cart** |
| 4 Town Hall | Grade 5 mix-up words, commas | U1, U2, K1, K2 | **The meaning switch:** two readings of one notice; the scene acts out each; the right word or comma picks the one that really happened | the town hall steps, the council room, the clerk's window | the notice board cleared: **the box left Town Hall on purpose, for safekeeping** |
| 5 The Print Shop | Grade 6 titles, suffix spelling | T1, T2, X1 | **The headline press:** tap every word of a headline or title that needs a capital, then pull the press | the type cases, the ink room, the loading dock | the evening sheet printed: **the town now knows nothing was stolen** |
| 6 The Records Room | Grade 7 extra info, formal voice | E1, F1 | **The seal:** set the parts of a formal letter in order (greeting, body, closing), swap each friendly word for the formal one, and seal it | the high shelves, the reading table, the clerk's office | the letter to the Rav and the council sealed: **permission to open the gabbai's storeroom** |
| 7 The Lantern Bridge | Grade 8 clutter, dashes, the editor's eye | W1, W2, P1, Z1 | **The press run** (from W1 on, in every level of the chapter): tomorrow's front page comes off the press one block of the story at a time, and each block must be clean before the press turns | the river path, the bridge at evening, Reb Ephraim's door, the press room at dawn | **the box found; the front page printed** |

**Boss round per chapter** (the core's boss mode): the chapter's **case-board round**, 20 documents mixed from the chapter's levels and older ones, at speed; win it and the clues on the board join with red thread and point to the next part of town (the chapter's story moment). Win the boss = that chapter's levels count as passed (the core's rule).

## 6. Scenes (the director chains 6-8 a round, about 30 seconds each, never the same order)
Every chapter has at least 3 places of its own (22 in all, table above), each with its own kind of document, so the same rule comes back in a new place. **A run is 36 documents (about 3 minutes, the core's limit is 40): 6 scenes of 6 documents, about 30 seconds each,** through the current chapter's 3-4 places plus review stops in earlier chapters' places, never in the same order twice. A boy who stops early still finishes a full round at 12 documents (the core's rule); something new (a new document kind, a witness, a clue card) comes at least every 15 seconds (B9). Between places: **the case board** (Reb Tzvi's office), a 2-second breather where the clue card flies in and the thread is pinned, while the next document is already sliding on screen (B1: never more than 3 seconds without a question).

## 7. One round, second by second (a Grade 4 boy on C1, average)
| Time | What happens |
|---|---|
| 0-3 s | the press room; Reb Tzvi: "Three notes on the spike. Read them close." The first note slides onto the desk; the voice reads it. |
| 3-7 s | he taps "tuesday"; the pen stamps "Tuesday" in ink with a soft scratch; a clue card flies to the board (answer 1). |
| 7-11 s | the next note: "We need eggs, flour and sugar." He taps "Clean"; the stamp lands (answer 2). |
| 11-16 s | "Who moved the box." He taps the end: the mistake is the end mark; the tiles . ? ! come up; he picks "?" (answer 3). A miss: the note shows WHY in a picture for 2 seconds (the asking word "Who" lights up and the ? hooks onto the end); the same rule comes back 3 and 8 notes later. |
| ... | every 5 seconds a document; every 6 documents the scene moves (the camera walks out of the press room, down the stairs, to the notice board, about 2 s, while the next note is already on screen) |
| ~180 s | 36 documents; the round's end: stars, his best, the case board with today's clues, "Next time: the witness who saw the box". |

**Answers per minute expected:** 12 (B1's floor) at every grade; the mastery target is 5 seconds a document at every grade: one answer per document, documents of 12 words or fewer (Grades 2-3: 8 or fewer per sentence). The voice reads a document on its first visit, and starts as the document slides in, so it never waits for the voice to finish (B5: the choices come 3 s after the voice starts). The letter-block levels are measured on their own; if one falls below 12 a minute, its words get shorter (a block is a common letter group, for example "ight", never a whole word). Measured by the kit's checks.

## 8. Every item kind, with how its answer is checked (L2)
Every item is one document (a sign, a note, a letter, a line of a story) and **one** answer. A document with several mistakes (C1, Z1) is a **chain**: each mistake is its own item, shown one after another on the same paper, each checked on its own. Items are hand-written in a bank in `src/GameCase.js`, sentences of 12 words or fewer (Grade 2-3: 8 or fewer), modest, warm, frum town life, a wide mix of names, kosher food, no Divine Name.

| Kind | What he does | The answer string the server checks |
|---|---|---|
| **spot** | taps the word or gap where the mistake is (the pen applies the fix), or "Clean" | the token index of the mistake (`"4"`), or `"ok"` |
| **fix** | the mistake glows; picks one of 2-4 fixes | the fix text (`"Tuesday"`, `"?"`, `"there"`) |
| **pick** | the pigeonholes, a stamp, or an end mark | the slot's label (`"whole"`, `"notyet"`, `"runon"`, `"too"`, `"?"`) |
| **type** | builds the fix with the letter blocks | the exact text, case and marks included (`"can't"`, `"hoping"`); curly and straight quotes and apostrophes count the same; nothing else is loosened |
| **line** | sets 3-5 given parts in order (talking marks, the seal) | the parts' order as a string (`"2,0,1,3"`) |
| **multi** | the headline press: every word that needs a capital | the sorted word indexes (`"0,2,4"`) |

**How every answer is checked:**
1. The bank stores each item as the mistaken document and the clean one. A test checks that the two differ only at the marked spot, that the fix there turns one into the other, and that a "Clean" item has no difference at all.
2. Rule checkers per rung re-solve each item without the key: tense and agreement (for Editor's Eye: one time word per sentence, a table of verb forms; **Z1 offers a grammar mistake only when the boy's ladder place is past that grammar rung**, otherwise only MECH and USE mistakes), end marks (a question word or a question shape needs ?), capitals (a list of names, days, months and title words), list commas (a list of 3+ needs commas), contractions and possessives (a table), mix-up words (a table with sentence frames), suffix rules (drop e, double, y to i, with the exceptions listed), titles (small words lower-case unless first or last). Where a checker and the key disagree, the test fails.
3. Spelling items use only words from the rung's own lesson word lists, and every misspelling is checked not to be a real word ("bred" for "bread" is not allowed, since "bred" is a word).
4. Every two-answer trap is ruled out by hand: a pen or pigeonhole item has exactly one tile that works (a fragment's fix tiles hold only one part that makes it whole); the comma before "and" in a list is never tested and no Clean item hinges on it (the lessons allow both); no document where two different taps would both make it right (for example a missing comma that could go in two places); such items are rewritten.
5. A fresh reviewer agent solves the whole bank blind (keys hidden) before the pull request; any disagreement is fixed or the item is dropped.
6. Every item has a "How to do it" box (the rule in kid words, and a worked example) and read-aloud; a miss shows WHY in a picture for 2 seconds (the mark's job drawn, or the two versions side by side with the true meaning shown in the scene).

**Kit and core additions this game needs (each its own small pull request, with tests):** answer inputs beside the pad and the tiles: `spot` (the document's words are the big tap targets, plus a Clean stamp), `blocks` (letter blocks with exact-text answers), `line` (parts in order) and `multi` (several taps, then Done). Other games can use them too.

## 9. The look (Look A, the HoS's pick) and the bar
- A real 3D town in the painted Look A (`docs/games/ART-BIBLE.md` on the kit's branch): cobbled streets, warm stone and timber, morning sun, the river and its bridge, life in the windows and on the street (a baker's cart, pigeons on the post office roof, smoke from a chimney, men in hats on their way to shul). Every model belongs to the story; nothing is decoration for its own sake.
- **The document is always the clearest thing on screen (B4):** the paper sits flat and calm in front of the scene, text at 48 px or more at 1366x768 (40 px on a phone), never covered; the scene softens behind it.
- **No text inside pictures:** the town's signs are blank boards and carved shapes in the art; the words a boy reads are drawn by the page on the document, never baked into a picture.
- **Feel:** the lens settles with a soft click; the pen's ink stamp; the rubber stamp's thump; the clue card's flight to the board; the thread pulled tight. A combo fills a row of the board; a mastered level lights a lamp in that street.
- **Flat version:** the documents on a painted still of each place; same moves, same speed.
- **Never tacky:** no cartoon detective clichés, no villain, no police, no handcuffs. A calm, smart town mystery with a warm ending.

## 10. Taste list check (gate 1)
1 real game, not silly: an investigation with a real ending. 2 and 15: 12 answers a minute, so 400 a week is three or four short visits. 3, 4: its own kind of play, place and story (section 3). 5: the plot moves only on a fixed document. 6: 3D with a flat version. 7, 8, 9: curriculum on the ladder; covered lessons' old practice goes to the staff shelf when this passes gate 6. 10, 11: section 1, in order, none skipped without a reason. 12-14: section 9; the art director scores it. 16: section 2. 17: no reading comprehension or writing; the documents are short and the skill is the mark or the word. 18: first pull request labelled `hold` until the HoS says yes. 19: not kriyah.

## 11. Doors and registration
`GC_GAMES.case` with each level's `skill` and `masters` (every MECH and USE rung; SENT evidence only). `covers` = the 16 rungs' lessons, so each lesson's Done screen offers it; today's list makes it his Writing line when his next step is one of the mastered rungs; the Game Pavilion tile; My Kingdom region `hall` renamed The Case Files. `docs/games/COVERAGE.md` rows updated in the same pull request.
