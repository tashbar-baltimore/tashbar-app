# Quiz Showdown — HANDOFF

**What the HoS asked (2026-12-16):** "upgrade this game big time ... make it in a way that any topic could be chosen, and it'll make a Jeopardy game out of it ... Make different templates. Make the different music options ... you don't have to add it yet to 2.0, but get it to the point that it will be able to absorb any ... It'll be in the arena." He will explain later how to add it to the Arena.

## Done
- A class quiz show run by the teacher, with no typing: a team answers out loud, the teacher shows the answer and taps ✓ RIGHT or ✗ WRONG, and the score goes up by itself. Turns go Team 1, 2, 3, ... Upgraded from the Sign of the Beaver game a 5th grader wrote (that game is the first ready-made game, `boards/sign-of-the-beaver.js`).
- Home: Play a game (ready-made games and My games), Make one from lessons, Make a new game, Open a game file, Continue.
- 5 looks (Forest Trail, TV Studio, Outer Space, Stadium, Gold Scroll) and 4 music choices (Game Show, Rock Arena, Silly, No music). Real recorded music by Kevin MacLeod (CC BY 4.0, credited on the Credits screen). The real Jeopardy theme is owned by Sony, so it is not used.
- 1 to 6 teams, 2 to 6 categories, 3 to 5 questions in each, a timer, 0 to 2 hidden bonus squares with bets, a final round with bets, a "take points away" choice, a podium tap to fix a score, "Oops, undo", ON FIRE streaks, new-leader banners, read-aloud.
- Game Maker (`maker.js`): type questions, add pictures, fill one category or the whole board from lessons, save in My games, download one file to email (opens with no internet), download/open a .json of the questions.
- Lessons: `boards/lesson-bank.js` holds 1,754 lessons (all subjects) taken from 1.0 by `tools/quiz-show/extract-lessons.js` and cleaned by `tools/quiz-show/clean.js` (no "Tap it" questions, no typing instructions, fraction answers as fractions).
- One-file build to email: `node tools/quiz-show/build.js out.html` (about 11 MB).

## G-QS-FIX (2026-12-25, session_01T5wrcm8oP5WY38Hy7p6k1a; REV-QUIZ-SHOW MUSTs)
- **Points, not dollars:** squares, scores, bets, the final and the Game Maker show points (`money()` in qs.js is the one place; `pts()` adds the word "points" where a number stands alone). The bonus square shows a trophy, not dollar bills. 2.0 money is real and only the server sets it (HoS 12-20).
- **One door back:** the show's menu has "◀ Back to the Arena" (goes back a page when opened from the Royal Road, else to the Royal Road; hidden in the emailed one-file game).
- **1366 setup:** START THE SHOW! stays at the bottom of the screen while the settings scroll. **Keyboard:** Space opens a game card, as Enter did.
- **Test:** `node v2/tests/quiz-show.js` (QSW=1366 or 390): 1366 the whole show to a winner, 390 menu, setup and board; no dollars, Back to the Arena, START on screen, 0 page errors (about 2.5 min; fails on the old code).
- Still open: "Make one from lessons" uses the 1.0 lesson bank (Arena owner decides the 2.0 source); 390 "WANTED" answer card overflow.

## Checks (run these)
- Build: `node tools/quiz-show/build.js /tmp/qs.html`
- Playthrough (Playwright, 1366×768 and phone): play the Beaver game through all squares, final and winner; make a game from 4 fractions lessons; download the email file and open it. Last run: no errors.

## Where it lives now
In the one spot, branch `claude/v2-all` (HoS 2026-12-16: "You can add it to the 2.0 arena now"): The Arena door on the Royal Road has the room "Quiz Showdown" (`TOOLS.quizshow` in `v2/app/index.html`), `/all/` has a button, the card is `docs/v2-all/pieces/quiz-show.md`, and `docs/v2-all/board/board.json` lists it (row G-QS). Nothing from 2.0 goes live for now. The older branch claude/practical-euler-l6dnj4 is superseded: work here.

## Next step
Wait for the review (docs/v2-all/reviews/quiz-show.md) and fix what comes back. Open: its own engine and buttons (not the lesson stage or button kit); a test in `v2/tests/`.

## HoS decisions (2026-12-16: "For all three. Yeah, go ahead, do that.")
- A teacher-run class quiz show with the answer on screen (for the teacher to reveal) is OK in the 2.0 Arena (exception to G1 and G7 for this game).
- Kevin MacLeod music (CC BY 4.0, with the credit line) is OK for 2.0.
- The Beaver game's free-license pictures go into the shared library. DONE: 5 new pictures (`art/pics/qs-*.webp`, originals in `art/originals/`) and the 8 songs (`art/sounds/mus-*.mp3`) have catalog rows; the other 11 pictures and every sound were already in the library. The game now names every file as `/pics/<file>` or `/sounds/<file>` and keeps no copies of its own (`node v2/build.js` copies them; `tools/quiz-show/build.js` puts them inside the one file).

## 2026-12-25 G-QS-FIX-2 (session_01T4M7XogVSThs6dthWizYv6, lock `claude/claim-g-qs-fix-2`): REV-QS-FIX MUST 1
- From the palace, Back to the Arena used to reload `/` and land on the gate, signed out (the palace keeps a boy only in memory).
- Now the Arena's Quiz Showdown room opens the show over the palace in a frame, like a lesson (`TOOLS.quizshow` -> `playLesson({..., bare: true})` in `v2/app/index.html`; a bare frame has no second Close). The show's Back to the Arena, inside that frame, closes it (`leaveShow` in `qs.js` posts `{tl2:'close'}`); opened alone it still goes back a page or to `/`.
- Test `v2/tests/quiz-show.js`: ?demo boy 8888 -> The Arena -> Quiz Showdown -> Back: no frame, not the gate, the room title is The Arena, at 1366 and 390. 25 ok, 0 fails; the same test on the old game code fails (no frame opens).
