# K1-TOWER handoff (Word Tower, pre-reader layer on Level 1 floors R1-*)

Branch: claude/festive-thompson-de53d9. Only v2/app/games/word-tower/ (game.js, sail.js, bank.js, tower.css) and v2/tests/word-tower.js.

## Done
1. **Watch me** before his first message on a Level 1 floor: a message of its own (never one of his 8), a hand moves to the answer, which lights up, and a text line says the move ("Who means a person. Mendy is a person. I tap Mendy."). It works with the sound off. It never scores: there is nothing to tap, and only "My turn" (or the end of the voice, at least 8 s, at most 16 s) moves on. The world is paused while it runs.
2. **Plain hints** (bank.js HINT R1-1, R1-2, R1-4): "Who is people" changed to "Who means people. Find the boys who dig."; "X is a Y" changed to "X means a Y"; "Next comes when first is done" changed to "Next comes right after first."
3. **Idle re-ask**: after 12 s with no touch or key, the question and what to do are said once more, and the crew boy says "Read it with me: ...". It is never the answer, it happens once per message, and any touch resets the 12 s.
4. **Phone (3D sail)**: on a Level 1 floor no rock bumps the boat while a message is open and he has not answered. The sea's own warning lines ("Steer into a gap first.", "Bump!") are said aloud, not only written.
5. (1) Read-aloud is left as it was (it already reads the message and question). HOS QUESTION, for the reading owner: should Level 1 read the whole message aloud, or only the question, so that he reads the message himself?

## Checks (emulated Chromium, nobody listened)
`node v2/tests/word-tower.js`: FAILS 0. New checks:
- Watch me comes first on R1-1 (1366) and R1-2 (390): a hand, a lit answer, no .wt-ask, no [data-v], nothing scored;
- 13 s idle: reminders = 1, the same message stays, no rock hits (390 sail).
WT_SHOTS pictures were looked at for 1366 and 390.

## Next
A fresh reviewer (seat REV-K1-TOWER), never this builder.
