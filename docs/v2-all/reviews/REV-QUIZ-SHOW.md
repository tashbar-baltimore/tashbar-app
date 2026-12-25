# REV-QUIZ-SHOW: independent cold play of Quiz Showdown (the Arena's class quiz show)

**Reviewer:** session_01CJTs1dqhHAdFw7VBeF1pj8, lock `claude/claim-rev-quiz-show`, 2026-12-24 23:30 UTC. Built none of Quiz Showdown.
**Version:** `claude/v2-all`, last Quiz Showdown change 9ed8fa0f3 (game code unchanged since 2026-12-23 21:41 UTC).
**How:** `node v2/build.js`, served the build, played as a teacher running a class show with real clicks only (made-up teams, emulated, no sound): Play a game -> Sign of the Beaver Showdown -> NEW GAME -> setup -> START THE SHOW -> every square (13: every third answer WRONG, the rest RIGHT), the hidden bonus square (bet), FINAL TRAIL (bets, judge each team), the winner card. Also opened "Make one from lessons".

## Result: playable end to end at every size; NOT PASSED (2 MUSTs)
| size | teams | result |
|---|---|---|
| 1920x1080 (desktop / class board) | 3 | all 12 squares + bonus + final, "Team 1 WINS THE SHOWDOWN!", 0 page errors, 0 missing files, nothing off screen at the end |
| 1366x768 (Chromebook) | 2 | same; a tie ("IT'S A TIE! Team 1 & Team 2 share the win!") shown right; 0 page errors, 0 missing files |
| 390x844 (phone) | 2 | same; 0 page errors, 0 missing files |

Fixed since the GDIR score of 12-17: all three category names show from the first second at every size (no "PERSON" alone), and the answer photo no longer covers the category title.

## MUST
1. **No way back to the Arena or the Royal Road.** The Arena room opens `/games/quiz-show/`; inside it, 🏠 (`#tbHome`) and every Back go only to the show's own menu, and the menu has no exit. On a Chromebook in full screen (the ⛶ button) the only way out is the browser. One door: the show needs one button back to where it was opened (the Arena), e.g. on its menu.
2. **Scores, squares and bets are dollars.** $100-$400 squares, team scores $1,100, "How much do you bet? ... ALL IN! $600", a dollar-bills bonus picture, "You have $0". In 2.0 money is real and set only by the server (CLAUDE.md, HoS 12-20); a show paying out "$1,100" in front of the class, next to the real money jar, teaches the opposite. Flagged on 12-17 (GDIR change 2), still there. Fix: points (`money()` in qs.js:12 is the one place for the board, scores and bets; the $0 strings at qs.js:686/693; the bonus picture default qs.js:647).

## SHOULD
- **1366x768 setup:** START THE SHOW!, Back, "Read aloud" and "Take points away" are below the fold; the teacher sees no start button until he scrolls (1920 fine).
- **390 answer card:** "WANTED" and the cowboy picture are wider than the narrow card (letters past its edges). A class show runs on the board, so phone is secondary.
- **Make one from lessons** uses the 1.0 lesson bank (`boards/lesson-bank.js`, 1,754 1.0 lessons, 1.1 MB). 1.0 is being deleted (HoS 12-20) and Meir 12-23 asks the Arena picker to start from an approved 2.0 lesson's skill; the Arena owner (Yosef lane) should decide the source.
- **Pick a game:** the game cards are `div`s, not buttons, so a teacher on a keyboard cannot open one (Tab skips them).
- No test in `v2/tests/` plays the show (its HANDOFF lists this as open). The driver used here, `qs-play.js`, can become one.

## Not tested
Real device, sound and music, real speech, Open a game file, the email build, the Game Maker editing.

**Seat G-QS-FIX free** for a builder who is not this reviewer (2 MUSTs, then a fresh look by another seat).
