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
# JOURNEY-G57-GAMES — DONE (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26 ~03:45 UTC; lock `claude/claim-journey-g57-games`)
The DOT 18:00 ET next QA priority: "first-rung real linked game play / accepted server receipt / mastery/next and return, both widths and money configs, on G5-7".
**On** candidate `4bf441eb4`, same made-up boys and harness as JOURNEY-G57. Probe `journey-games.js`: the lesson by real taps (stage robot), then its
linked game PLAYED to its own end (its own "Back to the lesson", 'half-done') with right answers given through each game's own test hook
(the hook its kit test uses), at least 1.2 s apart; the device voice is a stand-in that ends each line. No day-round.
Runs: `JW=1366 node docs/v2-all/handoffs/journey-g57/journey-games.js` (money off), `JW=390 JMONEY=on node ...` (money on). ~45 min each.
Logs: `games-run-1366-money-off.txt`, `games-run-390-money-on.txt`.

## Result: FAILS 0 at both (53 checks each). Every game played to its end; 0 server saves refused (no 'time' refusals); every lesson saved
(v2LessonStart, v2LessonSave, v2bFinished); desk shows the next lesson; v2bMyDay moved every subject on; a fresh sign-in shows the next lessons.

| Boy | game: seconds, server saves accepted (1366 off / 390 on), paid at 390 (server) |
|---|---|
| G5 | yard 61/51 s, 1/1 save (whole round in one save), 28c; snowline 220/109 s, 20/18, 80c; switch-yard 271/97 s, 13/13, 44c; word-tower 59/61 s, 9/9, 8c |
| G6 | sky-bridges 101/96 s, 15/16, 58c; snowline 208/106 s, 20/16, 80c; switch-yard 311/104 s, 13/13, 44c; word-tower 56/51 s, 9/7, 6c |
| G7 | sky-bridges 88/71 s, 16/8, 54c; snowline 213/115 s, 20/19, 80c; word-tower 60/58 s, 9/9, 8c (no grammar: F1) |

Game money for a whole day (390, server): G5 $1.60, G6 $1.88, G7 $1.42.

## Honest limits
- Answers through each game's test hook, not real keys/taps (each game's own kit test covers its real input); always right first time
  (misses, reteach and the 'time' rule under fast play are other tests' job). Stand-in voice. Emulated Chromium, not a Chromebook. First rung only.
- Lesson pay not measured (only game saves); so "games pay far less than lessons" (HoS rule 7) is not checked here.

## New findings (owners)
- G1 (NIT, Yard): each Yard play opens TWO server rounds (2 x v2GameStart; the lesson's and Yard's own TLS.gameStart); one is never saved.
- G2 (question, money/COORD): per-game pay differs ~10x for a similar whole game: word-tower 6-8c, snowline 80c, switch-yard 44c, sky 54-58c, yard 28c.
- G3 (note): at 1366 snowline (~210 s) and switch-yard (~270-310 s) take about twice as long as at 390 (~105 s) for the same 20/12 answers.
- Earlier F1-F5 stand (above); F2 (desk: no round end) means a boy must finish the game, which these runs show is possible in 1-5 minutes.

---
# JOURNEY-G8-GAMES — DONE (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26 ~06:35 UTC; lock `claude/claim-journey-g8-games`)
DOT 19:00 ET: "G8 follow-up same receipt when capacity". Same probe (`journey-games.js`, `JG=G8`), candidate `4bf441eb4`, a made-up Grade 8 boy.
**FAILS 0 at 1366 money off and 390 money on (15 checks each).** Logs: `g8-games-1366-money-off.txt`, `g8-games-390-money-on.txt`.
- g8-math/fn9 -> sky-bridges played to its end, 103/89 s, 15/15 saves accepted, 56c (390, server)
- g8-words/ws1 -> snowline played to its end, 225/109 s, 20/19 saves accepted, 80c
- reading/r8-1 -> word-tower played to its end, 65/61 s, 9/8 saves accepted, 8c
- 0 saves refused; every lesson saved; desk and server moved on (slope9, ws2, r8-2); fresh sign-in shows them. No Grammar for Grade 8 (as G7, F1).
Same limits as JOURNEY-G57-GAMES (hook answers, always right, stand-in voice, not a Chromebook, lesson pay not measured).
