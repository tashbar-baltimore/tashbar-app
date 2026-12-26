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

## REV-K1-TOWER fixes (after NOT PASSED on bac9f9a85)
- MUST-1 (the sea lines said aloud cut each other at every gate):
  - On Level 1, a boy who has tapped his answer is steered to the lit gap (the assist that used to start only after 2 bumps), and free rocks never bump him. So "Rocks!", "Follow the beam!" and "Bump!" no longer happen for him.
  - Any sea line that is still said (for example "Steer into a gap first.") is said only when nothing else is being said and no sea line was said in the last 3 s.
- SHOULD (How to do it on Level 1): Level 1 word and sentence messages get first-reader steps ("Hear the question again. Tap the speaker." / "Who means a person. What means a thing. A spot means a place." / "Look at each word. Tap the one that answers.").
- Test: Level 1 runs now use a stand-in voice that logs every line and every cut, and they fail if a sea line is cut off. It caught that the test's own quiet voice had been silencing the check, which is now fixed.
- The reviewer's own probe (docs/v2-all/handoffs/rev-k1-tower/tower-play.js) on the fix:
  - 1366 R1-1: 36 lines, 0 sea lines, 0 cut, done 8;
  - 390 R1-2: 32 lines, 0 sea lines, 0 cut, done 8.
  - It was 6/6 and 4/4 cut before.

## REV-K1-TOWER-2 fix (MUST: HoS DEC25 23:55, "not read to everyone by force")
- On Level 1, a message opens with **the question only** said aloud. The message itself is read:
  - on the speaker (🔊);
  - after a miss (when he presses Got it, the whole message and question are read);
  - when he has been quiet 12 s (idle).
- Levels 2+ are unchanged (the whole message is read as it opens).
- Test: the Level 1 runs check that the opening line is the question only and that the speaker reads the message (390 R1-2, 1366 R1-1). word-tower.js FAILS 0.

## Next
A fresh reviewer (seat REV-K1-TOWER-3), never this builder.

## PASSED (REV-K1-TOWER-3, Enterprise, exact 45abe947d)
- `K1-TOWER.patch` here: only the Word Tower files and their test. It applies clean on `claude/v2-all`, for COORD's K1/G1 transfer. Nothing in shared stage code. No deploy from this session.
