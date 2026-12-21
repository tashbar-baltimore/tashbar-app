# Case Files REV3, fresh review, 2026-12-20

**Version:** a92ca61d6 (branch claude/gallant-franklin-55k7bn), built with `V2_OUT=<scratch> node v2/build.js`, served to Playwright as http://v2.test/.
**Reviewer:** a fresh session that did not build this game and did not write REV1 or REV2. No game file was changed; this file is the only edit.
**How:** Chromium, software GL, deviceScaleFactor 1, speech stubbed (voice and music not heard, fps not judged), `GKIT_SPEED=20` for the opening.

**Played:**
- 1366 and 390, new boy: title, opening, first note.
- 1366: a whole M1 run (22 notes): a miss on note 3, a miss on its "Again" (the "same mistake again" card came up: end-mark steps), a miss on the sister note ("One more like it"), the big clue (3, 2, 1 left), the payoff picture, 3 stars.
- 1366 and 390: S1, W1, W2 multi notes (a half answer, the miss line, then a right one).
- 1366 and 390: lesson handoff in an iframe (`?skill=MECH.L03.01&from=lesson` -> G303): a miss, the same miss on its Again -> steps card with "Keep reading" and "Back to the lesson"; the end card; "Play on" opened G306.
- 1366 and 390: chapter test c1 from the board (board has ONE gold button now): won with one slip (pins, "One slip left" -> "No slips left!"); lost with two first-try slips ("The trail went cold!" ends it after 4 notes).
- 1366: C1 with two missed question marks: the card teaches the question mark (not lists).
- No page errors in any run.

**Not played:** chapters 2-7 tests and the finale; a random-tap test.

**Bank check (node):** 1,294 documents in 58 levels. Read by hand about 140: M1:18-39 (and the 4 REV2 decoys), S1:20-26, W1:19-25, W2:19-25, G233:0/5, G338:0/1/6/14, G438:0, G514:0-19, G213:0-5, G303:0-5, G436:0-5, G639:0-7, G545:0-5, C1:0-8, E1:0-8, Z1:0-6, G341:12. Every key is right except the two-right risk below. Why lines: only 1 over 16 words now (G341:12, 17 words); 216 are 13-16 words.

## REV2 list: done or not
| REV2 item | Now |
|---|---|
| MUST 1 two gold buttons on the board | Done. Only `#go` is gold when a test is ready (the card button shows only for a chapter that is not the next one, which cannot happen in play). |
| MUST 2 M1 "!" decoys | Done (M1:1, 5, 14, 16 offer the word with no mark). |
| MUST 3 C1, E1 teach the wrong rule | Done. C1 and E1 steps cover every rule; in C1, E1, Z1 and chapter tests the card picks the steps by the mistake (seen: C1 two "?" -> question-mark steps). **New gap:** a spelling mistake there gets the "which word does not fit what it means" steps (see MUST FIX 2). |
| SHOULD 1 start at his grade | Partly. From a lesson level "Play on" climbs the lesson ladder (G303 -> G306). The standalone board still starts every boy at M1. |
| SHOULD 2 teach the mistake he made | Done (gap above). |
| SHOULD 3 graphics | Partly. Painted stall (c1) and press (c3), library mailbox and clock. Post Office, Herald, Town Hall are still code boxes with textures, the bridge is a torus, the board is flat beige cards. GAME-E4-4 is sent, not arrived. |
| SHOULD 4 story | Clues c4-c6 no longer give the ending away. The payoff picture after a level is still a sunny market at noon. |
| SHOULD 5 multi give-away | Counter now says "N tapped". The 6 all-capital title notes and "The Box We Hid It In" (G338:0, G338:14) are unchanged. |
| SHOULD 6 words | Why lines cut (1 over 16). End card still says "19 on the Lantern row". |
| SHOULD 7 small | "One more like it" done. G514 still names the boat "the Shoshana" (G514:3, 8, 12, 18). |

## Table A: GREAT-GAMES ingredients 1-10
| # | Ingredient | Score | What a boy sees / the one change for a score under 4 |
|---|---|---|---|
| 1 | Story | 4 | A clear mystery, a clue pinned per place, "no thief" kept for c7. Sunny payoff picture on a dusk game is the weak spot (GAME-E4-4 brings dusk openings). |
| 2 | Suspense | 4 | The chapter test can now be lost: pins fill, "One slip left", "No slips left!", the trail goes cold after two slips. The big clue darkens the street. |
| 3 | Movement | 3 | Lantern sparks, walkers speed up, zoom; but Reb Tzvi and the boys stay small far up the street behind the desk. **Change:** world.js walk/guide: bring the cast forward, large in the lower third beside the desk, reacting to each answer. |
| 4 | Graphics | 2 | Street, cast, stall, press and story paintings are good; but the Post Office, Herald and Town Hall are code boxes (world.js:113 `hall()`, used c2-c5), the bridge is a torus (world.js:126), c7 is the bakery street, and the case board is flat beige cards. GREAT-GAMES 4 caps code-drawn at 2. **Change:** apply GAME-E4-4 (hall fronts, bridge, cork board) the day it arrives. |
| 5 | Feel | 4 | Instant thud, word turns green, zoom and trick names. |
| 6 | Mistakes | 4 | His wrong word struck, the fix glows on the note, one line, Again 2 later. |
| 7 | Something new | 4 | S1, W1, W2 now mix stamps with tap-the-words notes (6 each); M1 mixes tap and stamp; witnesses in c1-c2. Places still look alike (that is Graphics). |
| 8 | Progress | 4 | Lantern row, case notes 1-5, clue pins, stars, the board. |
| 9 | Sound | 4 | Not heard; library sounds named; tense music in tests. |
| 10 | Skill | 4 | Finding and fixing the mistake is the move. |

## Table B: ingredient 11 "It teaches"
| Point | Score | Why / the one change for a score under 4 |
|---|---|---|
| (a) a lesson's level practices that lesson's skill | 4 | `?skill=MECH.L03.01` opened G303, 20 notes of that skill, the lesson's steps and example, the bridge line. |
| (b) no passing by fast taps or guesses | 4 | 17 of 20 first tries; the counter no longer gives the count. The 6 every-word-a-capital titles can still be passed by tapping everything. |
| (c) a wrong answer shows why in one plain line | 4 | On the note, then one line (seen at 1366 and 390). |
| (d) the same mistake twice sends him back to the teaching for that mistake | 3 | Works for end marks, capitals, commas, apostrophes, talking marks, brackets, dashes. But in a chapter test, C1/E1/Z1, a spelling mistake (M3 in the c1 test, X1 in c5, Z1:1 "recieved", Z1:5 "happyer") is `mistakeOf()` = 'word' and gets "Which word does not fit what it means?" (seen: c1 test, M3:23 missed twice). Also in lesson levels (20 notes, 20 in a run) "One more like it" is the SAME note a third time (seen: G303:3), because `miss()` finds no free note. **Change:** game.js teachFor: a 'word' mistake from a spelling level (M3, X1, or a `type` note) uses that level's own steps (H.howTo(it.lv)). |
| (e) the levels climb | 4 | From a lesson, Play on climbs the lesson ladder; the map climbs Grade 2 to 8; C1, Z1 and tests mix. Weak spot: Play on opens the next lesson's level (G306) whether or not he has had that lesson. |
| (f) earlier skills come back | 4 | 4 of 20 review notes, the most missed first; tests and Z1 mix. |
| Words (weak Grade 2-3 reader) | 3 | Mostly plain. Still: end card "19 on the Lantern row"; W2 ask "Tap the words one strong word can say." (unclear which words: the verb is in W2:20-21, not in W2:22-25); "Look at the mark after the glowing word. Stamp the right way to write it." (15 words); the cold end card says "2 of 10 right" after only 4 notes; "The Hat Hop Hid In" (G338:0, G338:14) is not a title. **Change:** help.js:72 W2 multi ask -> "Tap the words that one strong word can take the place of." with W2:20-21 rewritten (MUST FIX 1), and the end line "19 lanterns lit". |

## Table C (G8)
| Point | Score | Why |
|---|---|---|
| Look | 3 | Lovely street, cast and paintings; code-box halls, flat board, and a sunny payoff on a dusk game. **Change:** GAME-E4-4 applied. |
| Correctness | 3 | Every key read is right, but W2:20 and W2:21 have a second right answer (below). **Change:** MUST FIX 1. |
| Excitement | 3 | The test now has stakes, but it is the same street and desk; a run is 20 notes at one desk. **Change:** the chapter test on its own screen (the case board fills the view, each right note pins a string), game.js start() when `boss`. |
| Fun | 4 | Quick; multi notes break up the stamps in S1, W1, W2. |
| Feel | 4 | Instant and clear at both sizes. |

## MUST FIX
1. **Two right answers in W2 multi:** W2:20 "Dov ate very fast at lunch." key = ate, very, fast (-> gobbled), but tapping "very fast" (-> "rapidly") is also right; W2:21 "walked very slowly" the same ("very slowly"). W2:22-25 do not include the verb, so the rule changes note to note. Make all six the same shape: only "very + word" is tapped (e.g. W2:20 "Dov was very hungry at lunch." -> starving; W2:21 "The hill was very steep." -> sheer), bank.js.
2. **Teaching card teaches meaning for a spelling mistake** in chapter tests, Z1 (and E1/C1 if a word note comes): game.js teachFor (about line 385): when the mistake is 'word' and the level is a spelling level (M3, X1) or the note is `type`, use H.howTo(it.lv); in Z1 use spelling steps for Z1:1, Z1:5-like notes.

## SHOULD FIX (top first)
1. **Graphics 2:** apply GAME-E4-4 (hall fronts c2-c5, bridge c7, cork board) when it arrives; paint the level payoff at dusk.
2. **Sister note = same note** in 20-note lesson levels (game.js miss(), the `free` list is empty): when no free note, take one from the run's queue not yet shown, or say "Again", never "One more like it".
3. **Play on from a lesson** opens the next lesson's level (G306) before he has had that lesson: open only lesson levels whose lesson he finished (or replay passed ones mixed), else the map level of his grade.
4. Movement: cast large in the foreground (world.js).
5. Cold end card: "2 right, two slips. The trail went cold." not "2 of 10 right".
6. Words: "19 lanterns lit"; the 15-word mark-fix ask -> "Fix the mark after the glowing word."
7. Leftovers from REV2: G338:0/14 "The Box We Hid It In"; the 6 all-capital title notes; "the Shoshana" (G514:3, 8, 12, 18).

## Count
0 wrong keys in about 140 documents read; 2 two-right notes (W2:20, W2:21); 1 teaching gap (spelling in mixed rounds); 1 sister bug. Not ready: Graphics 2; Movement, 11 d, Words, Look, Correctness, Excitement at 3.
