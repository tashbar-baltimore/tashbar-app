# REV-FIX-G1U2-OPENER: fresh review of the G1 Math unit 2 opener fix

**Reviewer:** session_01T5wrcm8oP5WY38Hy7p6k1a, lock `claude/claim-rev-fix-g1u2-opener`, 2026-12-25. Built none of it (fix by session_01CJTs1dqhHAdFw7VBeF1pj8).
**Version:** exact `a47f3a8fe` on `claude/fix-g1u2-opener` (u2.js, v2/tests/g1-math-unit2.js, handoff).
**How:** read the diff; my own build; the unit's test unchanged; my own driver (not the test's) playing the opener at **real speed** (no `fast=1`, full graphics, Play button tapped), a boy's three quick taps 180 ms apart (1366 mouse, 390 touch), a wrong 8 then 9; the same driver on the old u2.js. Emulated, headless, no real data.

## Result: PASS (the fix). Two older teaching problems for the G1 owner.
| check | 1366 mouse | 390 touch |
|---|---|---|
| three quick taps count | 9 | 9 |
| said after the taps | 7, 8, 9, then "How many in the boat now? Write it." | same |
| wrong 8 | "6 in your head, then 7, 8, 9." | same |
| right 9 | "Yes! 9. You counted on!", then count back starts | same |
| page errors | 0 | 0 |
| old u2.js, same driver | taps lost: the lesson stayed waiting, no Write step within 50 s | |

`node`-run `v2/tests/g1-math-unit2.js` on a47f3a8fe: **0 fails** ("the dock, the lesson and 7 games play to the end at Chromebook and phone size").

Code: one `S.onTap` listener for all three barrels, `o.taken` stops a double count, `n === 9` ends it, numbers queued with `sayNum` and awaited (`await vq`) before the Write step. Right. The test now sends two taps in the same instant and checks `__g1.count === 9` and the order 7, 8, 9.

Plain words: "Today: start with the big number. Count on, or count back." Clear for Grade 1.

## For the G1 owner (pre-existing, not this fix; both seen at 390, picture 2-after-taps)
1. **The answer is on the screen when he is asked to write it:** the boat's hatch shows **9** above the number pad while the guide asks "How many in the boat now? Write it." He copies, he does not count on. Hide the hatch number until he writes (or show it after).
2. **The old sign stays up:** during his 6 + 3 turn the sign still reads **"8 + 3 = 11"** (the Watch me problem). Change it to "6 + 3 = ?" for his turn.

**Verdict:** the fix PASSES. The two items above are teaching problems a boy meets on the first screen of the unit; they belong to the G1 owner before release.
