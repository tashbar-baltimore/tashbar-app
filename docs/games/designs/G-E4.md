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
Check-question kinds per rung come from `src/CurriculumIndex.js` (CI_INDEX). The game has five moves (section 5); each check kind maps to one:

| Check kind | What the check asks | The game move that practises it |
|---|---|---|
| spotall | tap every line that is right | **Clean or mistake:** about 1 in 4 documents is already right and must be stamped "Clean"; a boy who taps a spot in a clean note misses. So every level trains the same judgment. |
| sort | sort each into bins (which mark; right or needs a capital; comma right or wrong) | **Stamp it:** the Post Office and press-room moves where the document gets one of 2-3 stamps (Send / Mend; . ? !; to / too / two) |
| pairs (match) | match each sentence to its mark or fix | **Pick the fix:** the mistake glows and 2-4 fix tiles come up; the same pairing, one at a time, at speed |
| type | type the fixed word or sentence part | **Set the type:** in the Print Shop and after, he types the fix on the type tray (a kit addition, section 8) |
| order | build the sentence in order | **Set the line:** 3-5 type blocks set in order (Q1, E1, W1, Z1) |
| mc | one choice | Pick the fix |
| write | write his own sentence | not in the game: writing stays in the lesson |

| Level | Rung's check kinds (CI_INDEX) | Moves in the level (every kind but write covered) |
|---|---|---|
| M1 | sort, pairs, order, spotall, type, mc | Stamp it (. ? !), Clean or mistake, Set the line (words + mark), Set the type (the mark) |
| M2 | sort, type, pairs, spotall, mc | Tap the spot (the tap gives the capital), Clean or mistake, Set the type (the day or month) |
| M3 | order, pairs, spotall, sort, type, mc | Tap the spot, Set the type (the word, letter by letter: this is the order kind), Clean or mistake |
| S1 | spotall, pairs, sort, mc | Stamp it (Whole thought / Not yet / Two thoughts run together), Pick the fix (the missing part) |
| A1, A2 | type, spotall, pairs, order, sort, mc | Pick the fix (can't, cant, can't'), Set the type (the contraction), Clean or mistake, Stamp it (one or more than one owner) |
| C1 | spotall, pairs, sort, mc | Tap the spot (several kinds of mistake in one note), Clean or mistake, Pick the fix |
| Q1 | type, pairs, sort, spotall, mc | Set the line (where the marks go), Set the type (the exact words he said), Stamp it (said or not said) |
| U1, U2 | sort, pairs, type, spotall, mc | Stamp it (to / too / two), Pick the fix, Set the type, Clean or mistake |
| K1, K2 | pairs, type, sort, spotall, order, mc | Tap the spot (where the comma goes), Set the type (the word before the comma), Stamp it (comma right or wrong) |
| T1, T2 | sort, type, pairs, spotall, mc | Tap the spot (which title words get a capital), Set the type (the line with its comma), Clean or mistake |
| X1 | spotall, pairs, sort, type, mc | Set the type (hoping, running, cried), Pick the fix, Clean or mistake |
| E1 | pairs, type, spotall, sort, order, mc | Tap the spot (where the extra part starts and ends), Set the type (the extra part), Set the line |
| F1 | pairs, order, spotall, sort, mc | Tap the spot (the friendly word in a formal letter), Pick the fix, Stamp it (formal / friendly), Set the line (parts of a formal letter) |
| W1, W2 | order, pairs, type, spotall, sort, mc | Tap the spot (the wasted words), Set the line (the short sentence), Set the type (one strong word) |
| P1 | pairs, type, order, sort, spotall, mc | Pick the fix (— or ...), Set the type, Stamp it |
| Z1 | type, pairs, order, spotall, sort, mc | every move: a whole front-page story, each of its mistakes found and fixed, then stamped "Clean" |

**Mastery means mastery:** a level is mastered at 90%+ right at target speed on two different days (the core's rule), with Clean documents in every round (so tapping anything never pays) and at least a third of each level's items in the typed or built form from the level's second visit on, so he produces the fix and does not only recognise it.

## 3. How it differs from every live and claimed game
| Game | Kind of play | Place | Story shape |
|---|---|---|---|
| The Sky Bridges | building a path, stone by stone | mountain valleys | a climb to the summit |
| The Word Tower | lock and key, an escape room | inside an old tower | waking a building room by room |
| The Harbour Pilot | steering and setting a boat's course | a harbour | a delivery in time for Shabbos |
| The Switch Yard | running a train yard: sorting with levers | a railway station | keep the timetable; the station grows |
| Snowline (claimed) | skiing through gates | a winter slope | a race against his own best |
| **The Case Files** | **an investigation: examine real documents, fix them, pin the clues, follow the trail** | **a valley market town: shops, a post office, a newspaper, a town hall, a print shop, a records room, a river bridge** | **a case to crack: who moved the tzedakah box, and where is it** |

Nothing here is a path, a lock, a boat, a lever or a gate. The thing in front of him is always a document, and his tools are a detective's: the lens, the pen, the stamp, the type tray.

## 4. The story (a real plot that moves only when he answers)
**The case:** two weeks before Pesach, the town's **tzedakah box** (the money that buys Pesach food for families who need it) is gone from Lanternford's Town Hall. **Reb Tzvi**, the editor of the town paper, the *Lanternford Herald* (white beard, round glasses, ink on his fingers, a grey coat; drawn as the kit's shared guide model with his own colours), hands the boy the case file: *"Every note in this town holds a clue. But a note with a mistake tells you the wrong thing. Set each one right, and it will tell you the truth."*
**Why the skill IS the story:** in Lanternford the mistakes are not decoration; they are what went wrong. Several key clues change their meaning when they are fixed (a comma, an apostrophe, their/there), and the fixed meaning is where the trail goes next. At the end he learns there was never a thief: old Reb Ephraim the gabbai moved the box to a safe place and left a hurried note with one comma missing, and the whole town read it wrong. The boy's corrected note sends everyone to the box, the families get their Pesach food, and the Herald prints his front page.
**Opening (8 s, skippable):** the empty shelf in the Town Hall; Reb Tzvi hands over the file; "Start at the market."
**A story moment per chapter (12 s or less, skippable, read aloud):** two lines from Reb Tzvi on the case board, then the camera flies to the next part of town.
**"Next time":** the round's end card names the next place the trail leads ("Next time: the Post Office. Someone mailed a letter that is not a whole thought.").

## 5. Chapters: each adds a new thing to DO (each chapter = one stretch of the ladder)
| Chapter (place) | Ladder stretch | Levels | New thing to DO | Chapter goal (hud) |
|---|---|---|---|---|
| 1 Market Street | Grade 2 marks and names | M1, M2, M3 | **The lens:** look over a shop sign or a stall's chalkboard and **tap the spot**; the pen fixes it | 12 clues pinned: the baker saw someone carrying a box at dawn |
| 2 The Post Office | Grade 3 sentences and apostrophes | S1, A1, A2 | **The stamp:** each letter gets SEND (a whole thought) or MEND (not yet); then squeeze the words | Sort the mailbag: 20 letters out on time |
| 3 The Herald Press Room | Grade 4 capitals, commas, talking marks | C1, Q1 | **Witnesses:** a witness speaks (read aloud); he **sets the talking marks** around the exact words; one note now hides 2-3 mistakes | 3 witness statements printed right |
| 4 Town Hall | Grade 5 mix-up words and commas | U1, U2, K1, K2 | **Meaning switch:** two readings of one notice, and the scene shows what really happened; the right comma or word picks the true one | the notice board cleared: the box left Town Hall on purpose |
| 5 The Print Shop | Grade 6 titles and suffix spelling | T1, T2, X1 | **The type tray:** he **types the fix** himself, letter by letter, and it prints | set the type for the Herald's evening sheet |
| 6 The Records Room | Grade 7 extra info and formal voice | E1, F1 | **The official letter:** a formal letter to the Rav and the town council; swap each friendly word for the formal one, set off the extra information | the letter sealed and sent |
| 7 The Lantern Bridge | Grade 8 clutter, dashes, the editor's eye | W1, W2, P1, Z1 | **Tomorrow's front page:** the whole story of the case, proofread before the press runs at dawn; every rung at once | the box found; the front page printed |

**Boss round per chapter** (the core's boss mode): the chapter's **case-board round**, 20 documents mixed from the chapter's levels and older ones, at speed; win it and the clues on the board join with red thread and point to the next part of town (the chapter's story moment). Win the boss = that chapter's levels count as passed (the core's rule).

## 6. Scenes (the director chains 6-8 a round, about 30 seconds each, never the same order)
Each scene is a real place in the town, with its own kind of document, so the same rule comes back in a new place:
1. **The baker's window** at dawn: the price board and the order slips (signs).
2. **The fruit stall**: chalkboard prices and labels (signs, lists).
3. **The notice board on the square**: posters, lost-and-found notes (notices).
4. **The post office counter**: letters and postcards slid across under the brass grille (letters).
5. **The sorting room**: the mailbag, the pigeon-holes (the stamp move).
6. **The Herald press room**: the editor's desk, galley proofs on the spike (articles, witness statements).
7. **The Town Hall stairs and council room**: minutes, the town notices (formal documents).
8. **The print shop**: the type cases, the hand press (the type tray).
9. **The records room**: ledgers, deeds, letters on the high shelves (formal letters).
10. **The Lantern Bridge** over the river at evening: the last notes, Reb Ephraim's house beyond.
11. **The case board** (Reb Tzvi's office): a 2-second breather between scenes where the clue card flies in and the thread is pinned; the next document is already sliding on screen (B1: never more than 3 seconds without a question).

Scenes change every 6-8 documents (about 30 seconds). A round of 20 documents passes through 3-4 places of the current chapter plus a review stop in an earlier chapter's place.

## 7. One round, second by second (a Grade 4 boy on C1, average)
| Time | What happens |
|---|---|
| 0-3 s | the press room; Reb Tzvi: "Three notes on the spike. Read them close." The first note slides onto the desk; the voice reads it. |
| 3-7 s | he taps "tuesday"; the pen stamps "Tuesday" in ink with a soft scratch; a clue card flies to the board (answer 1). |
| 7-11 s | the next note: "We need eggs, flour and sugar." He taps "Clean"; the stamp lands (answer 2). |
| 11-16 s | "Who moved the box." He taps the end: the mistake is the end mark; the tiles . ? ! come up; he picks "?" (answer 3). A miss: the note shows WHY in a picture for 2 seconds (the asking word "Who" lights up and the ? hooks onto the end); the same rule comes back 3 and 8 notes later. |
| ... | every 4-5 seconds a document; every 6-8 documents the scene moves (the camera walks out of the press room, down the stairs, to the notice board, about 2 s, while the next note is already on screen) |
| ~95 s | 20 documents; the round's end: stars, his best, the case board with today's clues, "Next time: the witness who saw the box". |

**Answers per minute expected:** Grades 2-3 (one-mistake notes) 14-16; Grades 4-6 12-14; Editor's Eye and the typed levels 12 (shorter typed fixes, one answer each). Floor 12 (B1), measured by the kit's checks.

## 8. Every item kind, with how its answer is checked (L2)
Every item is one document (a sign, a note, a letter, a line of a story) and **one** answer. Items are hand-written in a bank in `src/GameCase.js`, sentences of 12 words or fewer (Grade 2-3: 8 or fewer), modest, warm, frum town life, a wide mix of names, kosher food, no Divine Name.

| Kind | What he does | The answer string the server checks |
|---|---|---|
| **spot** | taps the word or gap where the mistake is (the pen applies the fix), or "Clean" | the token index of the mistake (`"4"`), or `"ok"` |
| **fix** | the mistake glows; picks one of 2-4 fixes | the fix text (`"Tuesday"`, `"?"`, `"there"`) |
| **stamp** | stamps the document with one of 2-3 stamps | the stamp label (`"send"`, `"mend"`, `"too"`) |
| **type** | types the fix on the type tray | the exact text, case and marks included (`"can't"`, `"hoping"`); the core's same-answer rule does not loosen letters |
| **line** | sets 3-5 type blocks in order | the blocks' order as a string (`"2,0,1,3"`) |

**How every answer is checked:**
1. The bank stores each item as the mistaken document and the clean one. A test checks that the two differ only at the marked spot, that the fix there turns one into the other, and that a "Clean" item has no difference at all.
2. Rule checkers per rung re-solve each item without the key: end marks (a question word or a question shape needs ?), capitals (a list of names, days, months and title words), list commas (a list of 3+ needs commas), contractions and possessives (a table), mix-up words (a table with sentence frames), suffix rules (drop e, double, y to i, with the exceptions listed), titles (small words lower-case unless first or last). Where a checker and the key disagree, the test fails.
3. Spelling items use only words from the rung's own lesson word lists, and every misspelling is checked not to be a real word ("bred" for "bread" is not allowed, since "bred" is a word).
4. Every two-answer trap is ruled out by hand: no document where two different taps would both make it right (for example a missing comma that could go in two places); such items are rewritten.
5. A fresh reviewer agent solves the whole bank blind (keys hidden) before the pull request; any disagreement is fixed or the item is dropped.
6. Every item has a "How to do it" box (the rule in kid words, and a worked example) and read-aloud; a miss shows WHY in a picture for 2 seconds (the mark's job drawn, or the two versions side by side with the true meaning shown in the scene).

**Kit and core additions this game needs (each its own small pull request, with tests):** two answer inputs beside the pad and the tiles: `input: 'spot'` (the document's words and gaps are the big tap targets, plus a Clean stamp) and `input: 'type'` (a letter tray with exact-text answers). The Word Tower and The Switch Yard can use them too.

## 9. The look (Look A, the HoS's pick) and the bar
- A real 3D town in the painted Look A (`docs/games/ART-BIBLE.md` on the kit's branch): cobbled streets, warm stone and timber, morning sun, the river and its bridge, life in the windows and on the street (a baker's cart, pigeons on the post office roof, smoke from a chimney, men in hats on their way to shul). Every model belongs to the story; nothing is decoration for its own sake.
- **The document is always the clearest thing on screen (B4):** the paper sits flat and calm in front of the scene, text at 48 px or more at 1366x768 (40 px on a phone), never covered; the scene softens behind it.
- **No text inside pictures:** the town's signs are blank boards and carved shapes in the art; the words a boy reads are drawn by the page on the document, never baked into a picture.
- **Feel:** the lens settles with a soft click; the pen's ink stamp; the rubber stamp's thump; the clue card's flight to the board; the thread pulled tight. A combo fills a row of the board; a mastered level lights a lamp in that street.
- **Flat version:** the documents on a painted still of each place; same moves, same speed.
- **Never tacky:** no cartoon detective clichés, no villain, no police, no handcuffs. A calm, smart town mystery with a warm ending.

## 10. Taste list check (gate 1)
1 real game, not silly: an investigation with a real ending. 2 and 15: 12-16 answers a minute, 400 a week is easy. 3, 4: its own kind of play, place and story (section 3). 5: the plot moves only on a fixed document. 6: 3D with a flat version. 7, 8, 9: curriculum on the ladder; covered lessons' old practice goes to the staff shelf when this passes gate 6. 10, 11: section 1, in order, none skipped without a reason. 12-14: section 9; the art director scores it. 16: section 2. 17: no reading comprehension or writing; the documents are short and the skill is the mark or the word. 18: first pull request labelled `hold` until the HoS says yes. 19: not kriyah.

## 11. Doors and registration
`GC_GAMES.case` with each level's `skill` and `masters` (every MECH and USE rung; SENT evidence only). `covers` = the 16 rungs' lessons, so each lesson's Done screen offers it; today's list makes it his Writing line when his next step is one of the mastered rungs; the Game Pavilion tile; My Kingdom region `hall` renamed The Case Files. `docs/games/COVERAGE.md` rows updated in the same pull request.
