# FIX2: rules 12 and 13 everywhere (HoS 2026-12-16)

What was changed, per lesson or game. Each seat adds its own section.
## Seat FIX2 HANDOFF (session_011aBuQpsJpUt6WAiopfswPi, 2026-12-16)
- Done: seat taken; this file restored (my first commit had overwritten the seats' sections by mistake; nothing lost).
- Next: a script that lists every counted 2-choice question in every built lesson (`docs/v2-all/program/choices.py`), then fix what no seat has fixed (Level 2 grammar, Word Study, Kindergarten, reading, writing), then the games' fonts.
- Decided: sorts into two bins where he places 4 or more cards, and the math `pairs` kind, are not guessing (all right by chance is 1 in 16 or less): they stay.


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
