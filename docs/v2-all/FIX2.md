# FIX2: rules 12 and 13 everywhere (HoS 2026-12-16)

What was changed, per lesson or game. Each seat adds its own section.
## Seat FIX2 HANDOFF (session_011aBuQpsJpUt6WAiopfswPi, 2026-12-16)
- Done: `docs/v2-all/program/choices.js` (the rule 12 check for grammar and Word Study data, report `docs/v2-all/CHOICES.md`); Level 2 grammar g2-1 to g2-15 fixed (section below); g4-1 big step 1 now 6 lines.
- Next (exact): 1) read the math scan (runtime: every 2-choice question a boy is shown in g1-g5 math while the play test runs; scratch copy of `v2/tests/g2-math-pv.js` with a PV.ask hook that logs `TWO|...`) and fix or hand to 2L / 2L0; 2) reading (Review Rooms) and writing: look for 2-choice taps; 3) re-run `choices.js` after the seats fix the MISTAKES 47 warnings.
- Handed over: Snowline's 230 two-gate sorts to 1G (`docs/v2-all/pieces/snowline-HANDOFF.md`); g3/g4 "third choice never right" to 3L2/3L3. The Builders' Yard (compare has <, >, =), Sky Bridges (typed answers), Case Files (tap the word) and Switch Yard (3G's cuts) have no 2-choice moves.
- Known, not mine: `v2/tests/k-abc-unit1.js` fails "the menu shows Unit 1 games" on the branch as it was before FIX2 (same result on an untouched copy).
- Decided: sorts into two bins where he places 4 or more cards, and the math `pairs` kind, are not guessing (all right by chance is 1 in 16 or less): they stay (answers the 3L3 and 2L questions above). A "tap every" needs 4+ cards and 2+ wrong ones.
- Checks: `node docs/v2-all/program/choices.js -v` (exit 1 on any 2-choice question); play: `G2ONLY=grammar/g2-1,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`.

## Rule 13: fonts (seat FIX2, 2026-12-16)
Checked in a browser (every text element's font): the games and lessons on the shared stage already read in Andika. Changed:
- The Case Files (`games/case/case.css`): the documents, title, examples, sealed notes and chips were Georgia or system-ui; now Andika.
- Snowline and The Builders' Yard (`world.js`): the words painted on the gates and wagon boards were Nunito; now Andika, and the bold face loads at start.
- Quiz Showdown (`games/quiz-show/qs.css`): its own fonts (Trebuchet, Arial Black, Georgia) are now Andika, with its own @font-face.
- Kindergarten pages (k-abc, k-numbers, k-shapes: 145 files): a shared `v2/app/lib/fonts/andika.css` is linked from every page, and "Andika" is first in every font stack (system-ui, Fredoka, Nunito, Comic Sans).
- Left: emoji-only buttons (no letters); staff and review pages (`all/`, `program/`, `compare/`); Kodesh pages and Midbar Dash (Hebrew, outside the launch); writing, workbook, `math/*-print` and the old `games/*.html` ports (outside the core launch; same fix when they come in: link `lib/fonts/andika.css`, put Andika first).

## Level 2 grammar, g2-1 to g2-15 (seat FIX2, session_011aBuQpsJpUt6WAiopfswPi, 2026-12-16; 3L's lessons, 3L was waiting on a re-review)

Rule 12: 92 counted 2-choice questions, each fixed with a real choice (MISTAKES 47: every new choice is right somewhere, or the ask became "tap every"):
- "Which end mark? (. / ?)" and "statement or question?" (g2-1, g2-2, g2-3): "Tap every line that asks" (or tells) from 5 lines without marks; or he builds the line with both marks on the tiles; or "Which one asks?" from 3 lines without marks.
- "Is this a sentence? Yes / No" (g2-1): "Tap every sentence" / "Tap every fragment" from 5. "Which one is a sentence / fragment?": 3 lines. "Nothing is missing" is now the answer in one practice and one check item (it was never right).
- g2-6 "Which part is the same?": "Neither" is now right in one practice and one check item.
- "Add -s or -es?" (g2-8, g2-9, g2-10, g2-12): "Tap every word that takes -es" (or just -s) from 6, or he spells the plural.
- "Does it name a group?" (g2-11): "Tap every word that names a group" (or just one thing) from 6.
- "Does the s need a mark?" (g2-12): "Tap every owner" inside a line that also has plain plurals.
- "Which verb fits? (now)" and "Does the verb get -s?" (g2-15): "Tap every verb that fits" (3 of 6, both forms of each) or "Who fits? Tap every one" (3 of 6 doers).
- Written right? / dates / lists (g2-11, g2-13, g2-14, g2-15): a third way a boy really writes it wrong (small first letter, a comma in the wrong place).
- Openings (hookb) with 2: a third choice, or a "tap every".
- Big steps with 4 lines and 3 right (g2-2, g2-3): 6 lines, 3 right.

## Level 4 grammar, g4-1 to g4-10 (seat 3L3, session_019CjfB6guMhk3BUEHtjEAQG, 2026-12-16)

Rule 12 (no question that counts with only 2 choices), every pick with 2 choices fixed (69 in all):
- End marks: all three (`.`, `?`, `!`).
- Kinds of sentence: a third kind (question, statement or command).
- Sentence or fragment: third choice "a question". Which part is missing: third choice "nothing: it is whole".
- Joining words (and, but, or): a third word that does not fit that sentence (so, if, because), never a second right one.
- Joining words for complex sentences (because, until, if, while, when): a third that does not fit.
- Compound or complex: now simple, compound or complex.
- Is it compound? (g4-4): now "What kind of sentence is it?" A compound sentence, one sentence, or a fragment.
- Is it a run-on? (g4-6, and the openings of g4-7, g4-8, g4-9): a run-on, a fragment, or written right.
- Which part cannot stand alone? (g4-5): now he taps every word of that part.
- Which part needs capitals? (g4-7 opening): now he taps the words.
- Which one needs a comma / has the comma right: a third sentence.
- Who owns it? (g4-10): third choice "we cannot tell" (the apostrophe always tells).
- Singular verb for a group (g4-9): a third verb form (be, flying).
- Left as they are: "Who's right?" (two people, he taps the reason); sorts into two bins (he places 4 cards; FIX2 seat: say if these count).

Rule 13: the grammar pages use the shared stage (Andika), nothing set here.

## Math, Levels 2-5 (g2-math, g3-math, g4-math, g5-math; seat 2L, session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16)

Rule 12, every counted question with 2 choices fixed (32 in 26 lessons):
- Odd or even (engine helpers in `stage/pv.js`): `PV.oe(n)` (counters in pairs, 3 choices: "Even: 5 pairs", "Odd: 5 pairs and 1 left", a miscount) for num1; `PV.oeAll(want, must, lo, hi)` ("tap every odd number" from 6 cards) for num1, num2, len2, pat1, times1, times4.
- Is it right? now Yes, too big or too small (eq6, div6b, add5, sub5, est2, frac3b "is more / is less", frac3c "more / less than one whole").
- Counted choices: share0 (fair share: each plate has q, q + 1, or one plate has more; left over: none, or the right count and a miscount), times0, frac3e (n or n + 1 equal parts, or not equal), meas3a (area: Yes, or two counts), pat1 (in the 9s: Yes, or what the digits make).
- A real third choice: add2, add4, frac1 ("Same size"), geo1, len2, num2, meas3a ("Same area"), time1 ("Both hands together"), word3 ("Just 15"), div1 ("Putting groups together"); pv1 and pv3 "tap the biggest" of 3 numbers.
- Left as they are: "Who's right?" (two people); the `pairs` kind (he pairs every counter first, and the odd/even buttons open only when one or none is left; FIX2 seat: say if this counts).

Rule 13: the math pages use the shared stage (Andika), nothing set here.

## Level 3 grammar, g3-1 to g3-15 (seat 3L2, session_01BjE2DdT899YcWXEPcMi1ob, 2026-12-16)

Rule 12, all 105 counted picks with 2 choices now have 3 (never a second right one):
- What is missing? third choice "Nothing: it is whole". End marks for tell/ask (g3-2, g3-3, g3-4): third choice ",".
- Command or fragment: third "a question (it asks)". Command or exclamation: third "a question" (every line ends with !).
- Sentence or fragment / What is it?: third "a question". Which part is the fragment? (g3-9, g3-10): third "Both are whole."
- One predicate or two: third "no predicate at all". Simple or compound: third "a fragment".
- Does it need a comma? now "yes, before the joining word" / "yes, just after the joining word" / "no comma".
- One-off picks (hooks, joins, which one asks): a third sentence that is a known slip (a comma splice, "Abba knows who ate the cake").
- Sorts into two bins left as they are (he places 4 cards), as in g4.

Rule 14: every opening has `hook.pair` (two examples side by side) and `hook.point`; titles are short labels; every sentence starts with a capital (home lines, "The word is ..." whys). focus.py flags nothing in g3 but the g3-3 capital-fixing items it skips.
Also: teach-step highlights now count commas and periods as tokens (g3-9, g3-11, g3-13, g3-14 pointed one word off); every "pick one" big step lists its other right sentences in `alt`.


## Math, Level 1 (g1-math; seat 2L0, session_01RmCu9o2AUsN3KcDJWCEzwr, 2026-12-16)

Rule 12, every counted question with 2 choices fixed (5 in 3 lessons):
- pv1: "Is the underlined digit tens or ones?" is now "What is the underlined digit worth?" (40, 4, or the whole number 47); "Where is the 3 worth more?" (both the we-do and the practice item) is now "worth the most" of 3 numbers, the third with the digit in the ones place too.
- addsub: "Which one tells the story?" and the big moment's "+ or −?" now have a third choice that starts with the wrong number (the story starts with 6: 6 + 3, 6 − 3, 7 + 3); the why says which number the story starts with.
- add1 mixed review: "Which is more?" of 2 is now "Which is the most?" of 3.
- Left as they are: "Who's right?" (two people, as in Levels 2-5); clock reading (`tread`: he taps the hour from 12 and then the minutes, so he builds the time); `sign` has 3 (<, =, >). The lessons since (cback .. takt) already had 3 choices on every pick.
- Check: pv1, addsub, add1 reach Done at 1366 and 390 with misses, 0 fails.

Rule 13: the stage (Andika), nothing set here.

## The Switch Yard (seat 3G, session_019CjfB3iZzUBn1XCHhUmSbs, 2026-12-16)
- Rule 12: the 25 lines with 2 levers (S1-S4, S6, E8, C9, N2, N3, P1, P2, G1, A1, F1, B1, F2, CS4, CX4) and the 7 two-word lines (S5, E10, O12, N4, G2, A2, SS4) play as cuts of 4-5 cars, "Tap every car for <track>" / "where the yellow word is ..." with 2-3 right, paid only when every car is right (`cutLine`, `nextCut`, `send` in `games/switch-yard/game.js`). 3- and 4-lever lines stay one car at a time.
- Rule 13: `sw.css` loads Andika (body font); the 3D word plates use Andika.
- Test: `node v2/tests/switch-yard.js` plays cuts with real taps, 0 FAIL. In review as SW-4-FIX.

### Level 4 grammar, Who's right? (3L3, 2026-12-16, MISTAKES 56)
Every Who's right? in g4-1 to g4-15 (44 items) now has a third person (`c` in GR.who) with a real wrong answer, so none is a 2-way guess. All 15 Done at 1366 and 390, 0 fails.
