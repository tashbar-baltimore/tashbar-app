# Case Files REV2, fresh review, 2026-12-20

**Version:** 6a784557f (`git rev-parse --short HEAD`, branch claude/gallant-franklin-55k7bn), built with `V2_OUT=<scratch> node v2/build.js`, served to Playwright as http://v2.test/.
**Reviewer:** a fresh session that did not build this game. No game file was changed; this file is the only edit.
**How:** Chromium, software GL, deviceScaleFactor 1, speech stubbed (voice and music not heard, fps not judged).

**Played:**
- 1366 and 390, new boy: title, the 3-picture opening, the first note.
- 1366: a whole M1 run (22 notes): a miss on note 3, a miss on its "Again" re-ask (the "same mistake again" card came up), a miss on the sister note, How to do it after a miss, the big clue (count right: "3 left"), the payoff picture, the end card (19 of 20, 3 stars).
- 1366 and 390: G303, G436, U2, W2, F1, T1, Q1, E1, Z1 by `?lv=` (a right answer and a miss in each).
- 1366: the case board with Market Street passed, the chapter test c1 (10 notes, 1 miss), "Clue found!" with the c1 story painting, the board with the clue pinned.
- 1366 and 390: lesson handoff in an iframe (`?skill=MECH.L04.02&from=lesson`): G436 opened, a miss, then the same miss on its "Again": the steps card with "Keep reading" and "Back to the lesson"; "Back to the lesson" posted `half-done` to the parent.
- No page errors in any run.

**Not played:** chapters 2-7 tests and the finale; a 5-minute random-tap test.

**Bank check (node):** all 1,016 documents in 45 levels: every key judged right, tiles all different. Read by hand: about 300 documents (every 6th in every level, plus all of E1, W1, W2, P1, Z1, C1, G306, G320). REV1's must-fixes are in: one comma rule (C1 and Z1#15 now use the serial comma), U2#13 "Town Hall", the Q1 missing-opening-mark notes now start with the spoken word, the big-clue count, one gold button after a miss, F1#26.

## Table A: GREAT-GAMES ingredients 1-10
| # | Ingredient | Score | What a boy sees / the one change for a score under 4 |
|---|---|---|---|
| 1 | Story | 3 | The opening's first picture is strong now (the boys at the empty shelf), and each "Clue found!" shows its own story painting. But pictures 2 and 3 are sunny library scenes while the game is at dusk, and clue c4 ("The box left Town Hall on purpose, to keep it safe", help.js:52) gives away the ending 3 chapters early. **Change:** rewrite CLUE c4-c6 (help.js:52-54) so "no thief" comes only at c7 (e.g. c4 "The cart's box went in by the back door", c5 "Someone has a key to the storeroom", c6 "The Rav says: open the gabbai's storeroom"). |
| 2 | Suspense | 3 | The big clue darkens the street and the music tightens. The chapter test is the same desk and street with 10 notes; nothing is at risk inside it. **Change:** make "Crack the clue!" its own screen: the case board fills the view and each right note pins a string to the suspect's photo (game.js start/next when R.boss). |
| 3 | Movement | 3 | Lantern sparks, the note flying in the sky, walkers speed up with his streak. The people stay small far up the street; the houses never move. **Change:** bring Reb Tzvi and the boys forward, large in the lower third beside the desk, reacting to each answer (world.js walk/guide). |
| 4 | Graphics | 2 | Painted cast, painted bakery and shop fronts, and the story paintings are lovely. But Town Hall, the Herald, the Print Shop, the market stalls, the press and the Lantern Bridge are drawn in code (world.js:125-155: `hall()`, `box()`, `stall()`, torus bridge), and GREAT-GAMES 4 caps that at 2. The case board is a plain grid of beige cards. Chapter 7 "The Lantern Bridge" still shows the bakery street (c7 adds nothing, world.js:155). **Change:** painted fronts (or library models) for the 5 place buildings and the bridge, ordered as one picture order. |
| 5 | Feel | 4 | Instant thud, the word turns green, zoom with a trick name on quick answers, streak names climb. |
| 6 | Mistakes | 4 | His wrong word struck in red, then the fix glows gold on the note; one short line; the note comes back 2 later, a sister 7 later. |
| 7 | Something new | 3 | M1 now mixes tap and stamp notes. But S1, U1, W1, W2 and P1 are still 20 "stamp one of three" notes; witnesses come only in c1 and c2 (game.js:163); every chapter is the same street. **Change:** give each of those five levels a second kind (a find or a letter-block note) in bank.js. |
| 8 | Progress | 4 | Lantern row, case notes 1-5, clues N of 7, stars, the clue pinned on the board. |
| 9 | Sound | 4 | Not heard. Library sounds named in full: climbing bell per lantern, thunk, soft miss, tense music for the big clue and the test. |
| 10 | Skill | 4 | Finding the mistake is the move; one comma rule now; every key I read is right. |

## Table B: ingredient 11 "It teaches"
| Point | Score | Why / the one change for a score under 4 |
|---|---|---|
| (a) a lesson's level practices that lesson's skill and words | 4 | `?skill=` opens the matching G-level; its 20 notes are only that skill, with the lesson's steps and example (LHOW/LEX). The bridge line "You learned it in the lesson" is in the code (game.js:155). |
| (b) no passing by fast taps or guesses | 4 | 17 of 20 first tries needed; guessing a 3-stamp note is 1 in 3. Weak spot: 6 multi notes need EVERY word tapped, and the counter "0 of 5" tells him so (G233:0, G233:5, G338:0, G338:1, G338:6, G438:0). |
| (c) a wrong answer shows why in one plain line with the picture | 4 | On the note itself, then one line. 17 lines are over 16 words (G320:3 and G320:11 are 23). |
| (d) the same mistake twice sends him back to the teaching | 3 | Works (seen at 1366 and 390, standalone and from a lesson, with "Back to the lesson"). But the card shows the level's steps, not the teaching for that mistake: in C1 ("Capitals, end marks, lists") a capital or end-mark mistake gets only list steps (help.js:13); E1's steps teach only commas though its notes have brackets and dashes (help.js:21); Z1's steps ("Read it like an editor") teach no rule at all. **Change:** in teachAgain (game.js:359) pick the steps by `mistakeOf()` (capital -> M2 steps, mark:? / mark:. / mark:! -> M1, mark:, -> the comma level, word -> U1/U2/X1), and fix C1's and E1's steps in help.js. |
| (e) the levels climb (harder, stories, mixed, somewhere new) | 3 | The ladder climbs Grade 2 to 8, C1 and Z1 mix, the chapter tests mix. But a Grade 4-8 boy starts at M1 (Grade 2): nextStep() (game.js:23) always returns the first unpassed map level, and "Play on" after a lesson level goes there too (game.js:410). The 7 places all look like one street. **Change:** from a lesson level, "Play on" (and the board's Go) opens the first unpassed map level at or above that lesson's grade (map L0x of the lesson skill to the chapter), with earlier chapters open. |
| (f) earlier skills come back in mixed rounds | 4 | 4 of 20 notes review passed levels, the most-missed first; chapter tests mix the chapter's levels; Z1 mixes everything. |
| Words (weak Grade 2-3 reader) | 3 | Mostly plain. Problems: 17 "why" lines over 16 words; "Tell: a dot. Ask: ?. Shout: !" (help.js:6) is symbols a weak reader cannot read; the end card says "19 on the Lantern row"; G338:0 and G338:14 "The Hat Hop Hid In" is not a title; the fix-kind ask "Look at the mark after the glowing word. Stamp the right way to write it." is 15 words. **Change:** cut every "why" line to 12 words or fewer (G320:3 -> "How ... shows strong feeling, not asking. It ends with !"). |

## Table C (G8)
| Point | Score | Why |
|---|---|---|
| Look | 3 | The story paintings and painted cast are lovely; the code-drawn place buildings, a flat board, and sunny pictures on a dusk game pull it down. |
| Correctness | 4 | No wrong key found. Four two-right risks in M1 and one rule break (below). |
| Excitement | 3 | The hook and "Clue found!" pictures excite; a run is still 20 notes at one desk, and the test does not feel bigger. |
| Fun | 3 | Quick and satisfying; by note 20 of S1 or W2 (all stamps) it is a worksheet with a street behind it. |
| Feel | 4 | Instant, clear, zoom and tricks, a miss shown on the note. |

## MUST FIX
1. **Two gold buttons on the case board** when a chapter test is ready: the top "Crack the clue!" (`#go`) and the gold "Crack the clue!" in the place card (`.cf-bossbtn`), game.js:125 and 128 (One door: one gold button per screen). Make the card button plain, or drop it.
2. **Two right answers in M1 (4 notes):** M1:1 "The box was on the shelf?", M1:5 "Reb Tzvi has a big case file?", M1:14 "Avi will help us look?", M1:16 "The post office is next to the shul?" offer "X!" as a wrong stamp, but a telling sentence said with feeling may end with !. Replace the "!" decoy with the word and no mark (e.g. "shelf").
3. **The teaching card teaches the wrong rule in C1 and E1** (11 d): C1 steps are lists only (help.js:13) though most C1 notes are capitals and end marks; E1 steps are commas only (help.js:21) though E1 has bracket and dash notes. Give C1 and E1 steps for every rule in them (and see (d) above).

## SHOULD FIX (top first)
1. **Start a boy at his grade** (11 e): "Play on" after a lesson level and a new boy's board go to M1 (game.js:23, 410). Open the map at the lesson's grade.
2. **Teaching for the mistake he made** (11 d): pick the steps in teachAgain by `mistakeOf()` (game.js:344-367), most of all in Z1 and the chapter tests.
3. **Graphics 2:** painted place buildings and bridge for c2-c7 (world.js:125-155), a cork case board; this also lifts Look and New.
4. Story: keep "no thief" for c7 (help.js:52-54); paint the 2 sunny opening scenes at dusk (game.js:98-99).
5. Multi give-away: in the 6 notes where every word needs a capital, add a small word that stays small (G233:0, G233:5, G338:0, G338:1, G338:6, G438:0), and rewrite "The Hat Hop Hid In" (G338:0, G338:14).
6. Words: why lines to 12 words; "Tell: a period. Ask: a question mark. Shout: an exclamation mark."; end card "19 lanterns lit".
7. Small: the sister note is tagged "Again" though he never saw it (game.js:184; say "One more like it"); G514 still names the boat "the Shoshana" (a girl's name; use "the Sea Hawk").

## Count
0 wrong keys in about 300 documents read; 4 two-right risks (M1); 6 give-away multi notes; 1 gold-button rule break; 2 teaching cards with the wrong rule (C1, E1). Not ready: Graphics 2; Story, Suspense, Movement, New, 11 d, 11 e, Words at 3.
