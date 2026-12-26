# JOURNEY-G24 — DONE (session_012D4Av6HF3r7TXAumKnNgpV, 2026-12-26)

**What (Meir DEC25 15:14 ET):** "independently verify the complete student journey incl. sign-in, teach, practice, linked game, save and return
at Chromebook sizes". play-k1 covers K/G1 and JOURNEY-G57 covers Grades 5-7; Grades 2, 3, 4 had no journey check.

**On:** candidate `claude/v2-core-candidate` `4bf441eb4`, real server code (server/runtime.js on a stand-in Firestore), V2B_TEST_GRADES=2,3,4,
V2B_TEST_BOYS = only the made-up boys, money off. Real Chromium 1366x768 (mouse/keys) and 390x844 (touch). A made-up teacher signs up a made-up
Grade 2, 3 and 4 boy each, one at a time, at the first rung of his grade on every ladder.

**Probe:** `journey.js` = JOURNEY-G57's probe with one change: the real approved list is kept (G57 sets V2B_TEST_APPROVED='[]', which drops the
51 approved lessons; set JAPPROVED_EMPTY=1 for that). Run from a candidate checkout with v2, src, server, tests, art:
`JG=G2,G3,G4 JW=1366 node docs/v2-all/handoffs/journey-g24/journey.js` (about 20 min a size). Pictures looked at, not stored.

## Result: FAILS 0 at both sizes, 57 checks each, in BOTH runs
- **Real list (approved + candidate), the Monday path:** `run-1366.txt`, `run-390.txt`.
- **Candidate only (G57's setting):** `run-candidate-only-1366.txt`, `run-candidate-only-390.txt` (G2 sub2/ws6/g2-7/r2-1, G3 times5/ws1/g3-3 (Case Files)/r3-6, G4 add5/ws7/g4-7/r4-1): also FAILS 0.

| Boy | Math (game) | Word Study (game) | Grammar (game) | Reading (game) |
|---|---|---|---|---|
| G2 | g2-math/pv1 (cedar-peak) | g2-words/ws1 (snowline) | grammar/g2-1 (switch-yard) | reading/r2-1 (word-tower) |
| G3 | g3-math/times1 (focus-cart) | g3-words/ws1 (snowline) | grammar/g3-1 (switch-yard) | reading/r3-1 (word-tower) |
| G4 | g4-math/pv5a (yard) | g4-words/ws1 (snowline) | grammar/g4-1 (switch-yard) | reading/r4-1 (word-tower) |

Per boy, screens only: code at the Royal Gate -> Start -> desk shows exactly the 4 lessons the server gives, all his grade, no sideways scroll ->
each lesson answered by real taps (16-49 s), check passed -> its game opens -> one 20 s round, no page error -> hands back -> server got
v2LessonStart, v2LessonSave, v2bFinished -> desk shows the next lesson in that subject -> a fresh sign-in shows the next lessons.

Also checked by hand: the Yard "Write it in digits" slip shows only H T O at first (G4, 108,960 asked); it grows a period as he types
(H T O H T O) and 40,000 was judged right (`yard-slip-check.js`, 1366 and 390, 0 errors). Not a bug.

## Honest limits (same as G57)
Games opened for one round, not played to a level end (games' own tests do that); v2GameSave not exercised; money off; first rung only;
Chromium at Chromebook size, not a real Chromebook.

## Findings
- **F1 (note, JOURNEY-G57 / COORD):** G57's probe empties the approved list, so its "first rung" lessons are the first CANDIDATE lessons; a
  real test boy also gets the approved ones (here G2 math starts at pv1 'Zeidy's Kiddush', not sub2). G57's G5-7 table may not be the true
  first day; re-run it without V2B_TEST_APPROVED='[]' if that matters.
- **F2 (NIT, F-LOOP, = G57 F3):** `v2Comeback` not defined on the server; every desk load logs it (18 per run). Caught; nothing breaks.
- **F3 (NIT, desk/COORD):** desk tile names are mixed: approved lessons show short names ("Zeidy's Kiddush", "Short a and short i"),
  candidate lessons the long form ("Grade 2 Word Study · Unit 7 · Short u and long u", "Level 2 Reading · Lesson 1 · ..."), and Reading says
  "Level" where the others say "Grade".
- **F4 (NIT, ONE-DOOR):** the desk has 4 gold Start buttons (one per subject); ONE-DOOR says one gold Start for boys. Same on G5-7; owner decides.

Next step for whoever continues: none for this seat. Optional: second rung (JRUNG), money on.

## Follow-up JOURNEY-G58-REAL (same session, 2026-12-26): FAILS 0 at both sizes, 68 checks each
`JG=G5,G6,G7,G8`, real approved list. Logs: `run-g58-real-1366.txt`, `run-g58-real-390.txt`.
- **F1 settled:** with the real list, Grades 5-7 get exactly the first lessons G57 tested (pv6a/exp7/rat8a, ws1, g5-1/g6-1, r5-1..r7-1):
  there are no approved lessons on their first rungs, so G57's result stands as the true first day.
- **Grade 8 (new):** g8-math/fn9 (sky-bridges), g8-words/ws1 (snowline), reading/r8-1 (word-tower); answered, game round, saved, moved on
  (slope9, ws2, r8-2), fresh sign-in shows them. No Grammar for G8 ("Not part of your work yet"), same as G57 F1 for G7.
