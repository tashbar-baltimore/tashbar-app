# POOL-BITE handoff (session_01RanvkmNQFv2F4bBDimMPvS, 2026-12-23)

**Done.** The word "bite" is gone from every file a boy sees in `v2/app` (rule: `tests/lib/v2check.js` line 20; `require('./tests/lib/v2check.js')()` gives FAILS 0). Fix commit **9ed8fa0f3**. Each swap keeps the item's skill and its answer:

- Words: g2-words/ws15 (story: "for a snack"), ws16 (gnat: "a tiny bug that flies"), g6-words/ws15 (rhyme item now riding / hiding, sliding / ride, closing: still drop-the-e), g6-words/ws9 ("for the snake poison", both places), g7-words/ws10 (rhyme item now white / quite, kite / quiet, wit).
- Grammar: g2-30, g3-63 picture lines ("chews"); g3-16 picture lines ("eats it"); g3-48 picture line and two comma items ("ate a big piece", "ate a piece", all three choices each).
- Reading: t0010 (Pickle "ate a little. Then he ate it all."; the wrong choice "They are scared of him."; hint and picture lines to match), t0027 ("a dog that might growl"), t0032 ("animals eat the cactus"), t0034 ("the next time you eat a bagel", text and proof), t0052 ("one small piece", text and proof), r4-7 ("took a taste", text and choice).
- Quiz Show bank `games/quiz-show/boards/lesson-bank.js`: two slip-stitch questions ("how much ... does each stitch catch") and the front-teeth answer ("cut food into pieces"). This file is made by `tools/quiz-show/extract-lessons.js` from 1.0 lessons: running it again would bring the 1.0 wording back; whoever runs it next swaps these again or adds the word to `tools/quiz-show/clean.js`.

**Checks (robot = emulated Chromium, not a child or real hardware):** 36 plays to Done, FAILS 0 (1366 all right, 390 with misses) for the 15 changed lessons plus reading r3-2 r3-3 r3-5, whose checks the 18:38 sweep (a8adba6fc) had made stale. Rules audit 772/772 meet; S1 mistakes 0 for all 18. Records: play.json and audit.json.

**Not done here:** I did not open the changed screens by eye (text swaps only). The changed lessons need a fresh look by a session that did not change them: g2-words/ws15 ws16, g6-words/ws9 ws15, g7-words/ws10, grammar/g2-30 g3-16 g3-48 g3-63, reading/r4-7 t0010 t0027 t0032 t0034 t0052 (and r3-2 r3-3 r3-5 if their old look went stale with a8adba6fc). I may look at r3-2 r3-3 r3-5 (I did not change them).
