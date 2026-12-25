# JOURNEY-G57 — DONE (session_01T5wrco47A5hZZ6LhGnpp1T, 2026-12-25)

**What (Meir DEC25 15:14 ET):** "independently verify the complete student journey incl. sign-in, teach, practice, linked game, save and return
at Chromebook sizes", for the older grades (play-k1 covers K/G1; v2slice57 is server-only).

**On:** candidate `claude/v2-core-candidate` `4bf441eb4`, real server code (server/runtime.js on a stand-in Firestore), the G5-7 slice switch
(V2B_TEST_GRADES=5,6,7, V2B_TEST_BOYS = only the made-up boys, approved list empty), money off (default). Real Chromium, 1366x768 (mouse/keys)
and 390x844 (touch). A made-up teacher signs up a made-up Grade 5, 6 and 7 boy each, one at a time, at the first rung of his grade on every ladder.

**Probe:** `journey.js` (here). `JG=G5,G6,G7 JW=1366,390 node docs/v2-all/handoffs/journey-g57/journey.js` from a checkout with v2, src, server,
tests, art (names). About 25 min per size. Logs: `run-1366.txt`, `run-390.txt`. Pictures were looked at, not stored (rule).

## Result: FAILS 0 at both sizes (53 checks each)
Per boy, through the screens only: his code at the Royal Gate -> Start -> desk shows exactly the lessons the server gives him, all his own grade,
no sideways scroll -> each tile: the lesson answered with real taps by the stage robot (v2/tests/g2-math-pv.js), check passed (20-55 s) -> its game
opens over it -> one short day-round with no page error -> "Great playing!" hands back -> "Back to <subject>" -> server got v2LessonStart,
v2LessonSave, v2bFinished -> desk now shows the next lesson in that subject -> v2bMyDay moved every subject on -> a fresh sign-in (new page)
opens the desk with the next lessons.

| Boy | Math (game) | Word Study (game) | Grammar (game) | Reading (game) |
|---|---|---|---|---|
| G5 | g5-math/pv6a (yard) | g5-words/ws1 (snowline) | grammar/g5-1 (switch-yard) | reading/r5-1 (word-tower) |
| G6 | g6-math/exp7 (sky-bridges) | g6-words/ws1 (snowline) | grammar/g6-1 (switch-yard) | reading/r6-1 (word-tower) |
| G7 | g7-math/rat8a (sky-bridges) | g7-words/ws1 (snowline) | none (see F1) | reading/r7-1 (word-tower) |

## Honest limits
- The games were NOT played: each was opened, left for one 20 s round (window.HALF_DAY + HALF_ROUND_MS, games/half.js) and closed by its own
  "Great playing!" card. Whether a boy can finish a game level is the games' own tests. Game saves (v2GameSave) were therefore not exercised;
  v2GameStart was. Money off only. Only the first rung of each grade. No real Chromebook (Chromium at Chromebook size).

## Findings (owners)
- **F1 (SHOULD, ladders/COORD):** a Grade 7 boy gets no Grammar ("Not part of your work yet"): the GRAMMAR ladder has rungs for grades 2-6 only
  (MATH/WORDS 0-8, READING 1-8). Grade 8 the same. If Monday's slice includes Grade 7, say so to teachers or place G7 on the Grade 6 grammar rung.
- **F2 (SHOULD, desk/BLEND):** from the DESK (index.html playLesson) a game half has no day-round end: half.js ends a round only with
  `?day=/day/...` or `window.HALF_DAY`, and the desk passes neither. So the lesson is saved only when the game says half-done; otherwise the safety
  "Back to the lesson" shows after 6 minutes and the lesson is NOT saved ("Play the game to finish"). A boy who cannot finish a game level cannot
  finish the lesson from the desk. Decide: the desk's lesson opens as a day lesson (round end), or this is intended.
- **F3 (NIT, F-LOOP F5):** the desk calls server `v2Comeback` (index.html:1577) and stage/server.js calls `v2ComebackDone`; neither exists in src/
  on the candidate or main (no src/V2Loop.js): "v2Comeback is not defined" on every desk load. Caught; nothing breaks.
- **F4 (NIT, Switch Yard):** at 390 the opening card's gold "Start the line" sits over the end of step 3 and the Example (G5 and G6);
  he must scroll the card under the button to read them.
- **F5 (note, desk):** after a save the desk re-orders its tiles (the finished subject moves). Not wrong; a boy may look for it where it was.
- Snowline shows its plain "Snowline" title for a few seconds at 390 while it loads (G5, G6); not a failure.

Next step for whoever continues: none for this seat. Optional: re-run after COORD's next candidate; add JRUNG=2 (second rung) if wanted.

---
# JOURNEY-G57-GAMES (same session, claimed DEC26 ~01:50 UTC; lock `claude/claim-journey-g57-games`) — IN PROGRESS
The DOT 18:00 ET next QA priority: the linked games PLAYED to their end, accepted server receipts, lesson saved, next and return, both widths, money off and on.
Probe: `journey-games.js` (journey.js + a robot that plays each game with right answers through the game's own test hook, >= 1.2 s apart;
no day-round). `JW=1366 node ...journey-games.js` (money off), `JW=390 JMONEY=on node ...` (money on).
- G6 1366 money off (first run): sky-bridges 104 s / 15 saves accepted, snowline 214 s / 20, switch-yard 262 s / 13, word-tower 59 s / 9;
  0 refused; every lesson saved; desk and server moved on.
- Full run G5-7, 1366 money off + 390 money on: running.
