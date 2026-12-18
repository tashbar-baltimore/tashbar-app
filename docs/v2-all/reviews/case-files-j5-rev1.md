# The Case Files: fresh review (J5 REV1, 2026-12-18)

**Version:** 656497d36 (`git rev-parse --short HEAD`), 2.0 built with `node v2/build.js` (V2_OUT in the scratchpad), served to Playwright as http://v2.test/.
**Reviewer:** a fresh session that never built any of this game. No game code was changed.
**How:** Chromium with software GL (swiftshader), deviceScaleFactor 1, speech stubbed and logged, so I did not hear the voice or the music, and could not judge 60 fps.

**Played:**
- 1366x768, new boy (empty save): the title, the 3-painting opening, Market Street "Asking or telling: end marks" (M1), a whole run of 20 notes plus 6 re-asks, with 3 misses on purpose (notes 3, 9 and 15), How to do it after a miss (the WHY card), the payoff painting, the end card (17 of 20, 2 stars, passed), and the case board.
- "Crack the clue!" for Market Street (save with M1, M2 and M3 passed): the board, 10 mixed notes with 1 miss, the big clue, the payoff, and "Clue found!" with the clue pinned.
- Kinds at 1366 (?lv=): M3 (letter blocks and find the word), Q1 (tap the first and last spoken word, find, talking-marks stamp), T1 (tap every title word, letter blocks), F1 (fix stamp, find, seal a letter), U1, K1, W2, Z1, and the lesson level G232. About 35 notes, with a miss in most levels.
- 390x844 with touch taps: the opening (3 paintings), then 9 notes of M1 with 2 misses, How to do it on each miss. Also T1, F1 and M3 notes with a miss each at 390.

**Not played:** the finale (the Lantern Bridge and "Case closed"); chapters 2-7 in order (I opened their levels by ?lv); the lesson handoff (?skill=...&from=lesson); a 5-minute random-tap test. Fps, real sound and the voice were not checked.

**Bank check (node, `bank.js` loaded with `help.js`):** all **1,016 documents** in 45 levels (21 map levels and 24 lesson levels): the key is judged right and a wrong answer wrong, tiles are all different, the blocks can build the key, the fixed copy is checked for capitals, end marks and doubled marks, the shown copy is checked for a second mistake besides the key word, a tapped word that is on the note twice, "Clean" reasons on non-clean notes, reason length, and words for girls or women, non-kosher food, other religions and the Divine Name. I then read **about 450 documents by hand** across every level (about half of each map level and a third of each lesson level), plus every "Clean" list document.
- Clean: every key is right by its own reason; no girls or women, nothing unkosher, no Divine Name; reasons are short and plain.
- **14 documents are wrong or have two right answers** (all list below), plus 3 that a boy can hardly get right by tapping, and 1 that gives away the ending.

## Table A: the 10 GREAT-GAMES ingredients
| # | Ingredient | Score | What a boy sees |
|---|---|---|---|
| 1 | Story | 3 | A strong hook, shown in 3 painted scenes with a voice: "Two weeks before Pesach, the shul's tzedakah box is gone!" But the paintings are library scenes: a sunny shul with no empty shelf and no box, and a sunny square, while the game is at dusk. In play the story is a chip ("Case notes 2 of 5") and lines in a bubble. The clues are text only. By the fifth clue the board already says "nothing was stolen", so the mystery is over before chapters 6 and 7. |
| 2 | Suspense | 3 | "The big clue! Last 3 notes." darkens the street, and the music tightens: it works. But nothing threatens him inside a run, and "Crack the clue!" is the same desk with 10 notes. It does not feel like a boss. The banner said "Last 3 notes" while the tag said "4 left" (a re-ask counted). |
| 3 | Movement | 3 | The lantern lights with sparks, a quick-answer zoom with a named trick ("Hat tip!"), and the walkers speed up with his streak. But the people stand small and far up the street, the houses never move, and the miss "note blowing away" is a flat pink rectangle in the sky. |
| 4 | Graphics | 3 | The painted cast (Reb Tzvi, the boys, the baker) and the payoff paintings are lovely. The 3D street is one house shape repeated 20+ times on each side with the same windows. The board is a plain grid of beige cards with no pins, papers or string. The miss card is a code-drawn flat plane. |
| 5 | Feel | 4 | A tap answers at once: the stamp thuds, the word turns green, and the next note comes in 1.1-2.4 s. Quick answers zoom with a trick name, and the streak names climb ("3 in a row!", "Sharp eyes!"). |
| 6 | Mistakes | 4 | On the note itself his mistake is struck in red, then the fix glows gold. The lantern puffs out, the streak goes to 0, one short line appears, then Next. The same note comes back 2 later and a sister note 7 later. Ten wrong answers are clearly slower and further from the goal than ten right. |
| 7 | Something new | 3 | Six kinds of move across 21 levels and 7 places. But inside a level the screen does not change: M1 is 40 "tap the word or stamp Clean" notes (I played 26 of them in a row), and S1, W1 and W2 are all stamp-one-choice. Witnesses come only on Market Street and the Post Office (game.js:155). |
| 8 | Progress | 4 | The lanterns-lit bar, case notes 1-5, clues N of 7, stars per level, the saved place and the money jar (preview, from the stage). The board itself shows nothing he found: no pinned pictures, only a line of text under a finished place. |
| 9 | Sound | 4 | Not heard. The code plays library sounds: a tiptoe loop that opens up, a bell that climbs lantern by lantern, thunk, paper and soft-miss sounds, tense guitars for the clue, and winner music at the finale. Every line is spoken, but by the browser voice. The mute button is always there. |
| 10 | Skill | 3 | Finding the mistake is the move, the ladder runs from Grade 2 end marks to Grade 8 editing, and review is mixed in. But two levels teach opposite comma rules: C1's "How to do it" says no comma before "and" (help.js:12), while G213, G363 and G436 say "a comma after each one but the last" (help.js:33). So 13 notes are wrong under one rule or the other. A Grade 4-5 boy must also play 3 Grade-2 streets before he reaches his own skill (no placement unless a lesson opens it with ?skill). |

**Not done:** 6 scores below 4 (1, 2, 3, 4, 7, 10).

## Table B
| Point | Score | Why |
|---|---|---|
| Look (G8) | 3 | Painted people and paintings, but a box-house street, a flat board and a flat pink miss card. Sunny opening paintings and dusk play do not match. |
| Correctness | 3 | 14 wrong or two-right documents (13 of them from one comma rule taught both ways), 3 hard-to-tap missing opening marks, the "Last 3 notes" banner miscount, and two gold buttons on one screen after a miss. |
| Excitement | 3 | The hook and the big clue are exciting; a run is 20 of the same desk, and the chapter test does not feel bigger. |
| Fun | 3 | Fast and satisfying for 10 notes; by note 20 of the same kind at Market Street it is a worksheet with a street behind it. |
| Feel | 4 | Instant, clear, with zoom and tricks; a miss is short and shows the fix in place. |

## Wrong and two-right documents (14), with the fix
**A. One comma rule taught both ways (13).** C1's How to do it (help.js:12, example help.js:29 "eggs, milk and bread") says "but not before and", while the lesson levels G213, G363 and G436 (help.js:33) teach the serial comma ("rope, nails, and a hammer"). A boy who learned either rule taps the "wrong" word somewhere in this game.
- Marked **Clean** but missing the serial comma by G213's rule: **C1#1** "The baker sells challah, rolls and cake."; **C1#4** "Pack the pens, the ink and the paper."; **C1#9** "...on Monday, Wednesday and Friday."; **C1#10** "We need red, blue and green ink."; **C1#13** "Mendel brought nails, rope and a hammer."; **Z1#15** "The clerk sorted the letters, the notes and the bills." (bank.js:523).
- Two mistakes on the note by G213's rule (the comma after the second item is missing too, so tapping that word is also right): **C1#0** apples pears and plums; **C1#5** Eli, Avi and moshe (capital is the key; the list also lacks its second comma); **C1#6** boxes bags and a barrel; **C1#11** bread cheese and milk; **C1#15** coins notes and a list; **C1#18** and **C1#20** (fix kind; the fixed copy "eggs, milk and butter" / "ink, paper and pens" is wrong by G213's rule).
- **Fix:** use one rule in the whole game. The 2.0 lessons (G213, G363, G436) use the serial comma, so add the comma before "and" in these 13 documents (in the note and the fixed copy; the spot keys do not move). Change C1's steps to "A comma goes after each thing in the list but the last." and its example to "eggs, milk, and bread". Add a test that fails when a fixed copy has "X, Y and Z".

**B. A second mistake on a Clean note (1).** **U2#13** (bank.js:289) "The town hall opened its doors." is marked Clean, but the game teaches that Town Hall is a name with two capitals (G514#15, G635#15, and "Town Hall" on every other note). **Fix:** "Town Hall opened its doors."

**Hard to tap (3, not counted above):** **Q1#1** (bank.js:224) "Eli asked, Where is the cart?"", **Q1#7** and **Q1#12**: the missing opening talking mark sits between "said," and the first spoken word. The key is the word after the gap, but a boy can just as fairly tap "said,". **Fix:** accept either word next to a missing mark, or turn these into the multi kind ("Tap the first and the last word he said"), which already exists for this skill.

**Gives away the ending (1):** **F1#26** (bank.js:450), chapter 6: "We thank you for keeping the box safe." to Reb Ephraim, before the finale. The clue for chapter 5 (help.js:53) already says "nothing was stolen". **Fix:** write the letter about something else (e.g. "We ask to see the storeroom."), and make clues 5 and 6 point to the storeroom without saying the box is safe.

**Wording a weak reader will stumble on:** G338#14 and the G338 multi at bank.js:798 "The Hat Hop Hid In" (a title that is not a sentence; use "The Cat Who Hid In" or "A Place to Hide In"); "17 on the Lanterns lit" and "9 on the Crack the clue" on the end card (stage.js:98 builds "N on the <grower label>"; say "17 lanterns lit"). G514 names the boat "the Shoshana", a girl's name; a boy's name or a place name fits the school's rule on names better (e.g. "the Sea Hawk").

## NOTES

### MUST FIX (wrong answers, freezes, things a boy cannot do, rule breaks)
1. **One comma rule (13 documents, above).** C1 and Z1#15 against G213/G363/G436; help.js:12 and help.js:29. Add the test.
2. **U2#13:** "Town Hall" with capitals (bank.js:289).
3. **Q1#1, Q1#7, Q1#12:** accept the word on either side of a missing mark, or make them multi notes (bank.js:224 and the two Q1 rows after it).
4. **The big clue miscount:** game.js:174 shows "The big clue! Last 3 notes." from R.q only, but the tag counts the re-asks too ("4 left"). Say "The big clue!" with the real count (`left`), or keep re-asks out of the last 3.
5. **Two gold buttons on one screen:** after a miss, How to do it opens over the desk with a gold "Got it" while the gold "Next" stays below (game.js:305 and 324). Make "Got it" the plain style, or hide Next while the card is open (One door: one gold button per screen).
6. **F1#26 gives away the ending** (bank.js:450); the chapter 5 clue says "nothing was stolen" two chapters early (help.js:53).
- No freezes, no page errors (0 in every run), nothing wider than the screen, every tap target was big enough at 390.

### SHOULD FIX (one change per score below 4, weakest first)
1. **Story (3):** order the story paintings named in game.js:82-85 (GAME-E4-3): the shul at dusk with the empty shelf where the box stood, Reb Tzvi with his notebook on the dusk street, and the box safe in the storeroom for the finale. Put one painted "clue scene" on each "Clue found!" (the baker pointing at the cart track, the post office back door), so each clue is a picture he finds, not a sentence. Keep "nothing was stolen" for the last chapter (help.js:48-56).
2. **Suspense (3):** make "Crack the clue!" a different screen: the case board fills the view, each right note pins one red string toward the suspect's photo, and a wrong one lets a pin fall. Three misses lose the clue for this try. A timer only on streets he has passed (game.js:131, 138).
3. **Movement (3):** bring the people to the note. Reb Tzvi and the boys walk up to the desk end of the street and stay large in the lower third. The witness walks in from a door. Replace the flat pink miss plane (world.js:274) with the painted note paper tumbling down the street.
4. **Graphics (3):** 3-4 painted house fronts (bakery with awning, post office, the Herald press, a shul front) in place of one repeated house model. Make the case board look like a real cork board with the clue papers and pins (game.js:109-123 board()).
5. **Something new (3):** mix the kinds inside every level so no run is 20 of the same screen. M1 needs "stamp the end mark" (pick) and letter-block notes. S1, W1 and W2 need a find or fix kind. Give every place a witness (game.js:155, only c1 and c2 today).
6. **Skill (3):** after the comma fix, place a new Grade 4-5 boy at his grade. Offer a short 5-note "Where do I start?" or open at his grade's street from the board, rather than three Grade-2 streets first (game.js:22-25 nextStep).
- **Look, Excitement, Fun (3):** the same changes 1-5 lift these. The one change that would lift all three most is change 2: a chapter test he can see and lose, on the case board.
- Small: the "Again" tag is shown on the sister note too, which he has never seen ("One more like it" for the sister note, game.js:176). E1 pick notes ask "Stamp the right one." for "which part is extra?" (help.js:60; use "Which part is extra? Stamp it."). T2's steps do not mention addresses, but T2 has address notes (help.js:19). The order kind at 1366 covers the whole street (people hidden).

## Count
**14 wrong or two-right documents** (13 from the comma rule, 1 Town Hall), plus 3 that are hard to tap, 1 that gives away the ending, and 2 wording fixes.
