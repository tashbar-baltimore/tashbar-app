# Piece: The Case Files 2.0 (capitals, punctuation and usage game; row G-E4)

> **RULES 17 (HoS 2026-12-17): every picture in this game is a real picture: our art library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects. List every code-drawn stand-in in the HANDOFF and replace it.**
>
> **RULES 16 (HoS 2026-12-17): this game must be a great game.** It scores 4+ on every ingredient of `docs/v2-all/GREAT-GAMES.md` (story, suspense and a finale, movement, painted graphics, feel, dramatic mistakes, something new, progress, sound and music, the skill as the action). Score it before each review; lift the weakest first.


- **What the HoS asked, in his words (2026-12-15):** "It should be rebuilt with a whole nother level of excitement, of function, of graphics, of upgrades, of purpose ... comparable to something that you would buy." "Games need to be made to be part two of every core skill and complement and review and reinforce."
- **Code:** `v2/app/games/case/` (`index.html`, `game.js` the game, `world.js` the 3D town, `bank.js` the 536 documents and THE JUDGE, `help.js` the lesson's words, `case.css`). Uses 2.0's three.js and GLTFLoader in `v2/app/lib/` and the shared models and textures in `art/`.
- **Open it:** `/games/case/` in the 2.0 app; `?lv=<level>` or `?skill=<rung>` opens a level (ready for the handoff, `games/half.js`, once the writing lessons are in 2.0).
- **Status:** DRAFT, not reviewed. Plays start to finish at 1366x768 and 390x844. No fresh reviewer yet; G6 (5-minute random tapping, CPU 4x) not yet run.
- **Shared core it uses:** the lesson stage `v2/app/stage/` (preview money, streak, sparks, stars, voice, the gold button).

## The game
Lanternford, two weeks before Pesach: the tzedakah box is gone from the shul. He helps Reb Tzvi, editor of the Lanternford Herald, read
every sign, note, letter and front page in town, because one wrong mark can send the whole town the wrong way. Each document lies on his
desk over a 3D dusk street; he taps the very word with the mistake (or stamps Clean), stamps the right mark or word, builds a misspelt
word with letter blocks, taps every word a rule needs (title capitals, the first and last spoken word), or seals a letter part by part.
2.0's judge checks it. Right: the word is fixed on the page and the next of 20 lanterns lights down the street; he and Reb Tzvi walk on
to it. Wrong: the lantern flickers, the WHY card shows his note next to the fixed one with the word lit, the reason, and "Remember" with
the lesson's steps. Seven places in town (Market Street, the Post Office, the Herald, Town Hall, the Print Shop, the Records Room, the
Lantern Bridge), each with its own building at the street's end. When every level of a place is read, "Crack the clue!" (10 mixed
documents, 9 to win) pins that place's clue to the case board. The seventh clue closes the case: there was no thief; Reb Ephraim the
gabbai moved the box to keep it safe, and one missing comma fooled the town.

## Comparable to a game you would buy (G0)
Measured against (never copied): the case board and chapter clues of a good kids' detective story game; the "find the mistake on the
document" desk of a paperwork puzzle game; the town that lights up as you work of a cosy lamp-lighting game. Today: a real 3D street
(cobbles, plaster, brick and tiled houses with lit windows, twenty lanterns, the chapter's building, the river and bridge), Reb Tzvi and
the boy on the shared painted models, documents on paper with ink stamps and letter blocks. Not yet: 1.0's people pictures
(GAME-E4-1) never came back; the shared models stand in.

## Part two of every core skill (G00): coverage
| Skill (rung) | Levels | Kinds of document |
|---|---|---|
| LANG.MECH.L02.01 end marks | M1 | stamp the mark, find the mistake |
| LANG.MECH.L02.02 capitals: names, days, months | M2 | find it, build it |
| LANG.MECH.L02.03 spelling | M3 | find it, build it |
| LANG.SENT.L03.01 whole thought (evidence only) | S1 | stamp whole / not yet / run-on |
| LANG.MECH.L03.01 apostrophes | A1, A2 | find, fix, build, stamp |
| LANG.MECH.L04.01 capitals, end marks, lists | C1 | find, fix, build |
| LANG.MECH.L04.02 talking marks | Q1 | find, tap first and last spoken word, stamp |
| LANG.USE.L05.01 to/too/two, their/there/they're, its/it's | U1, U2 | stamp, find, fix, build |
| LANG.MECH.L05.01 commas after openers, in joined sentences | K1, K2 | find, fix |
| LANG.MECH.L06.01 title capitals, commas with yes/no/names | T1, T2 | tap every word, find, fix |
| LANG.MECH.L06.02 spelling with endings | X1 | build, find, fix |
| LANG.MECH.L07.01 commas, brackets, dashes | E1 | find, fix, stamp |
| LANG.USE.L07.01 formal or friendly | F1 | find, fix, stamp, seal the letter |
| LANG.USE.L08.01 cut wasted words, one strong word | W1, W2 | stamp |
| LANG.MECH.L09.01 dashes and dots | P1 | stamp, find |
| LANG.USE.L09.01 editor's eye | Z1 | find, fix, build |
21 levels, 536 documents (1.0's bank, unchanged; the key is worked out from the note and its fixed copy, never typed by hand).
- **Complements:** "How to do it", the examples and the reasons are the lessons' own words (from 1.0).
- **Reviews:** 4 of every 20 documents come from levels he already passed, the most missed more often.
- **Reinforces:** a miss shows his note beside the fixed one with the word lit and the reason; the same document comes back 2 later, then a new one of the same rule 7 later (at most two). No document repeats in a run.
- **Not covered yet:** the 2.0 writing lessons are not built, so no lesson hands off to it yet (the handoff takes `?skill=<rung>`).

## Checks
- **Game MISTAKES check (claude/claim-v2fix-1, 2026-12-18):** `node docs/v2-all/program/game-mistakes.js case -v` (runs in the kit as `v2/tests/game-mistakes.js`; baseline may only go down). Found: G7c (MISTAKES 7c) F1: the right tile is the only longest in 6 of 10 pick items; W2: in 13 of 20 (e.g. 'stopped / sprinted / strolled', 'shouted / whispered / asked', 'heavy / huge / tiny'): give the decoys the same length or longer. For the owner to fix; the check passes now, a new one fails it.
- `node v2/tests/case.js`: bank in order, all 536 documents (key, judge, tiles, blocks, letter parts, reasons, no key on the page); played with real taps: M1 at 1366x768 with 2 misses to the end card (pay counted only for first-try rights), Q1, X1 and F1 at 390x844 with a miss each; every tap target 64px or taller; nothing wider than the screen. 0 FAIL (2026-12-15).
- Played as a boy (2026-12-15): 1366x768 and 390x844 title, case board, M3 (letter blocks), Q1 (talking marks), T1, W2 (one strong word), F1, X1, the WHY card. Fixed: double "?." in Reb Tzvi's line; a clean note's WHY card now shows one line; the intro no longer takes taps.

## Open questions
- ANSWERED 2026-12-16: GAME-E4-1 was never emailed; sent again as GAME-E4-2 from the HoS's account to his image account (Gmail thread 1a27f230e0d99864), the same 6 items word for word. Check each against its line when it arrives.

## Review 1 (REV3, 2026-12-16): Needs work
Scores: look 3, correctness 4, excitement 3, fun 3, feel 4 (file `docs/v2-gallery/reviews/case-files-rev3.json`). 0 wrong keys in all 536 documents (checked by hand); `v2/tests/case.js` 0 FAIL.
The 3 changes that matter most:
1. K1 marks a short opening with no comma wrong ("Before Pesach the families ..."), but the fixed copies of C12, C17 and Z16 show "On Tuesday the press ran all night." as right. Keep K1's mistakes to clause openers and long openers, or add the comma to those fixed copies.
2. WHY card: for a missing mark, don't strike out the word (it says the word was wrong); show a caret or gap where the mark goes.
3. Put the story on the play screen: the case board's pins, a line from Reb Tzvi between documents, and the people pictures (GAME-E4-1).

## Fixes for review 1 (3G2, session_0185JPkwjujQZgcuURgNaXNs, 2026-12-16)
1. **One comma rule:** every document whose fixed copy opens with a short phrase now has the comma (M25, M211, M212, M225, C12, C17, C125, W12, Z10, Z16, Z120), in the note and the fixed copy alike, so the game never shows "On Tuesday the press ran all night." as right while K1 marks "Before Pesach the families ..." wrong. Keys unchanged (spot keys are word positions; type keys drop the comma).
2. **WHY card:** the note strikes only what is wrong (hop~~e~~ing, ~~t~~uesday, clerk~~,~~); a missing mark gets a red caret where it goes (Pesach‸, isn‸t, ‸Where); a word mostly changed is struck whole (~~totally~~).
3. **The case on the play screen:** a strip under the top bar: "📌 N of 7 clues" and the place; at 5, 10 and 15 lanterns a line from Reb Tzvi; in a chapter test, "N of 9 to crack the clue". The people pictures still wait on GAME-E4-1 (HOS QUESTION above).
- Small: A222 is now "The four horses' barn"; F118 is now "The council requests a reply by Friday." (plainly formal).
- **Bug found by the test (it failed before these fixes too):** a missed document's "new one of the same rule" could be a document already later in the run, so he saw it twice. The re-ask now picks only a document the run does not hold.
- The bank now differs from 1.0's GCF_BANK in these 13 documents (2.0 only).

## Re-review (2G2, 2026-12-16): Needs work (`docs/v2-gallery/reviews/case-files-rev-2g2.json`)
Look 3, correctness 5, excitement 3, fun 3, feel 4; no wrong keys (the 13 changed documents read by hand; no fixed copy left with a short opener and no comma). Working: one comma rule, the caret for a missing mark, the case strip. Next: (1) Reb Tzvi is still only a hat behind the panel: move him clear of it; (2) let each right document add to the case on screen (the strip sits at "0 of 7 clues" all chapter); (3) "The glowing word is wrong" on a missing-mark fix: "Something is missing after the glowing word"; F118's reason wording.

## Fixes for re-review 1 (CASE-1-FIX by 2G2; 3G2, 2026-12-16)
1. **Reb Tzvi and the boy in view:** they walk 12.5 m ahead of the camera, so they stand above the document panel at 1366 and 390 (the boy cheers, Reb Tzvi waves when he speaks), not a hat behind the paper. Painted people still wait on GAME-E4-1.
2. **The case grows every few documents:** the strip shows 5 case notes per run (🔎 □□□□□); every 4 first-try right documents fills one with a pop and a line from Reb Tzvi ("Two notes. Someone moved that box."); a chapter test still pins the place's clue to the board.
3. **Words:** a fix document about a mark (C1, K1, K2, T2, E1) now asks "Look at the mark after the glowing word. Stamp the right way to write it."; F118's reason reads "It requests a reply by Friday: polite and exact. Formal."
- `node v2/tests/case.js`: 0 FAIL.
4. **The street's houses** are now the shared painted house (`art/models/game-house-2.glb`: lit cross-barred windows, a plank door, a tile roof), sized to each lot and tinted four ways; the code-drawn boxes stay only as a fallback if the model fails to load.
- **G6 (2026-12-16):** CPU slowed 4x at 1366x768: 10 rounds (M2, S1, A2, C1, U2, K2, T2, E1, W1, Z1) played to the end card with misses, then 1,764 random taps in 5 minutes: 0 errors, nothing wider than the screen.

## Re-review 2 (REV4, 2026-12-16)
Verdict: Needs work. Scores: look 4, correctness 5, excitement 4, fun 4, feel 4. Every one of the 536 documents is right (0 wrong); all 4 fixes from re-review 1 are in and work, and the painted houses make the street a real town. Full review: `docs/v2-gallery/reviews/case-files-rev4.json`.
The 3 changes that matter most:
1. The painted people (GAME-E4-1) in, so Reb Tzvi and the boy match the painted street.
2. One case counter, not two: "0 of 7 clues" stays at 0 while the 5 note boxes fill, and nothing says what a note does. Make each note a clue, or label the notes ("5 notes open the box").
3. Make a filled note happen in the world (Reb Tzvi walks to the next door, the note is pinned on the board); on a phone, put the strip on one row.

## Fixes for re-review 2 (CASE-1-FIX2 by REV4; 3G2, 2026-12-16)
1. **One counter, one goal:** a single chip: "📌 0/7 · Town Hall · Case notes 1 of 5 □□□□□" (the place hides on a phone so it stays on one row); Reb Tzvi says what the notes are for ("Five notes finish this street.").
2. **A note happens in the town:** when a note fills, Reb Tzvi holds up a paper that flutters up toward the boy and away, while the boy cheers.
3. Waits on art: the painted people (GAME-E4-1; HOS QUESTION above).
- `node v2/tests/case.js`: 0 FAIL.

## Re-review 3 (CASE-1-FIX3, 2L, session_012aQwm39Dp3x5v1Hp8qA3vY, 2026-12-16): the fixes pass; people wait on art
File `docs/v2-gallery/reviews/case-files-2l.json`. One chip, one row on a phone; Reb Tzvi says what the notes are for; a filled note rises from his hand while the boy cheers. Left:
1. The painted people (GAME-E4-1).
2. The chip starts with an emoji pin and shows a bare "0/7" on a phone: use the game's own pin picture or the word, e.g. "Clues 0/7 · Notes 1 of 5" (MISTAKES 10).
3. Optional: two lines of writing on the note paper.
- Chip: 'Clues N of 7' in words instead of the pin emoji and bare 0/7 (2L's CASE-1-FIX3 note). `node v2/tests/case.js` 0 FAIL.

## 3G2 takeover (session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16 22:30 UTC)
- No emoji left in the game: the clue pin on the case board and the "Pinned to the case board" result is a small red pin head drawn in CSS; the "Hear it again" button is the speaker icon the other 2.0 games use. `node v2/tests/case.js`: 0 FAIL; looked at the board (390) and a K1 document (1366), 0 page errors.

## Takeover 2026-12-20 (session_018i8rBsgYzYB868t66bN2SU): a level for every grammar lesson that had no game
Quiet since 12-18, taken over. Lesson levels as seat 3G2 built them (20 documents, the lesson's rules from its file header). **Level 3 (done):** G341 whole sentences and end marks (g3-41; three "What is missing?" picks), G343 apostrophe two jobs (g3-43), G345 talking marks with said after (g3-45), G348 the comma after a leaning part first (g3-48), G372 commas after Yes, Well, First (g3-72). **Next:** g5-36, g5-40, g5-42, g5-45, g6-36 ... g6-39.
**Level 5 (done):** G536 talking marks around his exact words (g5-36; "said that" lines stay Clean), G540 short forms Mr., Dr., initials, a.m. and p.m. (g5-40; times only in fix and pick documents, never a tap note, as the lesson says), G542 owners and -self words (g5-42; every owner note says how many own it), G545 our poem (g5-45; a "/" word on a note now starts a new line, so a poem shows its lines). **Level 6 (done):** G636 commas (g6-36; no note asks about the last comma of a list), G637 semicolons and colons (g6-37; a colon between two whole sentences is never offered as wrong), G638 talking marks and titles (g6-38; "slanted letters" for a book or newspaper name), G639 apostrophes, hyphens, dashes, parentheses (g6-39; a dash and a hyphen never share a choice set). Every Case Files lesson in GAME-HALVES.md now has its level.
**Reviews (2026-12-20):** fresh rev1 and rev2 fixed: G545 end-mark pick at a line break, G636 opening parts named plainly, G637 clean semicolon pair (The snow fell; the wind blew.), G638 question mark inside the closing mark. **Reviews 3-8 (2026-12-20):** runs climb pick, fix, spot, multi and mix in earlier lessons of his grade; the same mistake twice is keyed by a rule table (LRULE in help.js, 22 lesson levels; a step guess for the other 15) and shows that How step in bold with another note of the same rule; "No mark" is a choice in comma picks; comma fixes choose between the word as it is, with a comma, or with a period, and some need the comma taken out; a crash on a miss (from c2e70afba) was found by rev5 and fixed. **Fresh rev8 (f4a3da341): ingredient 11 a-f 4,4,4,4,4,4, feel 4, words 4.** case 0, game-mistakes 0.
**Small things left (rev8, all minor):** LRULE tables for G324, G505, G338 (the step guess picks the wrong step there); G306/G320 one frame word decides; G411 "more than one" hint; colon frames in G505.
