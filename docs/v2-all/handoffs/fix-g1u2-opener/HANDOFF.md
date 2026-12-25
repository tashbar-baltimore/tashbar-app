# FIX-G1U2-OPENER (session_01CJTs1dqhHAdFw7VBeF1pj8, lock `claude/claim-fix-g1u2-opener`; seat free since 12-24 15:04 UTC)

Run 4 and run 5: `2.0 G1 Math unit 2: phone opener (at opener tapcount): Timeout`.

## Cause (a real bug for a boy, and a test that could not see it)
- Game (`v2/app/g1-math/u2.js`, "Now you! 6 is in the boat. Tap each new barrel"): the tap listener for the next barrel was set up only after the last barrel flew in and its number was said, so a quick second tap was **lost**; the boy had to tap again.
- Test (`v2/tests/g1-math-unit2.js`): it tapped until `said` held '7', '8', '9', but '9' was already said by Watch me ("9, 10, 11"), so for the third barrel it stopped tapping at once and waited forever at tapcount.

## Fix
- Game: one listener for the three barrels; every tap counts at once (each barrel only once), the barrel flies in, and the numbers are said in turn through the unit's speech queue (`sayNum`); `G.count` is the boat's count.
- Test: checks the count (`__g1.count`), and sends the last two taps **in the same instant**; both must count, and 7, 8, 9 must be said in order.
- Words (plain-words rule, HoS 12-20, since this lesson changed): "Today we learn a fast way to add and take away." -> "Today: start with the big number. Count on, or count back."

## Evidence
- Old game + new test: FAIL at both sizes ("quick taps on the barrels were lost (count 8, not 9)", then the same tapcount timeout as CI). Fixed game: `g1-math-unit2.js` ok (dock, lesson and 7 games at Chromebook and phone size).
- Real speed (no ?fast), made-up boy, 3 taps 250 ms apart: 1366 mouse and 390 touch: count 9, said "7", "8", "9" in order, then "How many in the boat now? Write it.", 0 page errors.

## For the G1 Math owner (seen, not changed here)
- During his own 6 + 3 turn the sign still says "8 + 3 = 11" from Watch me, and the boat's hatch shows 9 while the pad asks "How many in the boat now?" (he can copy it). Clear the sign to "6 + 3" and leave the hatch blank until he writes.

## FIX-G1U2-TEACH (2026-12-25, session_01T5wrcm8oP5WY38Hy7p6k1a; the two notes of REV-FIX-G1U2-OPENER)
- His turn's sign reads **6 + 3 = ?** (it still read the Watch me '8 + 3 = 11'), and **6 + 3 = 9** once he writes 9.
- While he taps and counts on, the boat's hatch shows **?**, not 7, 8, 9, so "How many in the boat now? Write it." is his own count, not a number to copy; it shows 9 when he writes it.
- Checks: `v2/tests/g1-math-unit2.js` 0 fails; real-speed play (Play tapped), three quick taps at 1366 mouse and 390 touch: count 9, said 7, 8, 9, wrong 8 explained, 9 praised, 0 page errors; pictures of the write step at both sizes show '6 + 3 = ?' and '?' on the boat.
