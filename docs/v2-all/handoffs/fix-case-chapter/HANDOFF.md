# FIX-CASE-CHAPTER (session_01CJTs1dqhHAdFw7VBeF1pj8, lock `claude/claim-fix-case-chapter`; G-CASE quiet since 2026-12-23 15:05)

Run 4 (51662898584, a1db34cb7), shard 13: `Case chapter test: TimeoutError ... waiting for '.cf-endcard'` (the other 34 Case checks passed). Case code is the same on the candidate and the board.

## What I could and could not find
- Not reproduced: 10 tries of the exact block (normal CPU; 6x and 8x slow-down; 3 at once x 3 each): every time two slips -> "The trail went cold!" end card in 50-67 s.
- The block tapped `#gotit`, which is **not one button**: the note's Next (`.cf-after #gotit`) and the "How to do it" card's Got it (`howTo()`, inside `#why`) share that id, and it never checked that a tap moved the game on, and a timeout said nothing about the state.

## Change (test only, v2/tests/case.js; nothing weakened; no game file)
- Taps the note's own Next (`.cf-after #gotit`), then waits (30 s) for the game to move on (the Next gone, Keep reading, or the end card).
- On a failure it says **where** it stopped (slip 1/2 Next, after Next, the end card) and **what the game showed** (armed, R.k, slips, cold, number of #gotit, #why open, Keep reading, end card, desk text). Checked with a forced fail: `stuck at the end card: ... {"armed":false,"nexts":0,"why":true,"keepon":false,"end":true,"desk":""}`.
- Full `node v2/tests/case.js`: **35 ok, 0 fails** (with the change).

## For the G-CASE owner (not changed here)
The two buttons with the same id `gotit` (Next on the note, Got it in How to do it) are a trap: `$('#gotit')` picks the first in the page, so a handler can attach to the wrong one if both are ever present. Renaming the How-to one (e.g. `gothow`) is the clean fix; it is the owner's game file.
If the chapter test fails again, its message now names the step and the state: send that line to the owner.
