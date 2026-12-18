# Piece: Quiz Showdown (the class quiz show on any topic; row G-QS)

> **RULES 17 (HoS 2026-12-17): every picture in this game is a real picture: our art library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects. List every code-drawn stand-in in the HANDOFF and replace it.**
>
> **RULES 16 (HoS 2026-12-17): this game must be a great game.** It scores 4+ on every ingredient of `docs/v2-all/GREAT-GAMES.md` (story, suspense and a finale, movement, painted graphics, feel, dramatic mistakes, something new, progress, sound and music, the skill as the action). Score it before each review; lift the weakest first.


- **What the HoS asked, in his words (2026-12-16):** "upgrade this game big time ... make it in a way that any topic could be chosen, and it'll make a Jeopardy game out of it to be used between different people, or just pick the topic and then we'll make a Jeopardy out of those lessons ... Make different templates. Make the different music options ... It'll be in the arena." Then: "You can add it to the 2.0 arena now."
- **Code (folders):** `v2/app/games/quiz-show/` (`index.html`, `qs.js` the show, `maker.js` the Game Maker, `qs.css` with the 5 looks, `credits.js`, `boards/sign-of-the-beaver.js`, `boards/lesson-bank.js`, `HANDOFF.md`). Tools: `tools/quiz-show/` (`extract-lessons.js` makes the lesson list from 1.0, `clean.js` cleans it, `build.js` makes one file to email). Every picture, sound and song is in `art/` (`qs-*`, `mus-*` and existing library files).
- **Open it:** `/all/` → "Quiz Showdown"; a boy or teacher reaches it on the Royal Road: The Arena door → Quiz Showdown.
- **Status:** DRAFT, not reviewed. Played through as a teacher at 1366×768 (every square, a bonus, the final, the winner; a game made from 4 lessons; the email file opened alone) and the home screen at phone size, no errors.
- **Shared core it uses:** its own engine (a teacher-run show, not a lesson). It does not use the lesson stage or the button kit; moving its buttons onto the kit is open work if the HoS wants it.
- **Its own pull request to main:** none.

- **Game MISTAKES check (claude/claim-v2fix-1, 2026-12-18):** `node docs/v2-all/program/game-mistakes.js quiz-show -v`. Found G3c (MISTAKES 3c): of the 862 lesson-bank questions that say 3+ choices aloud ("Which part shows the pictures? The keys, the pad, or the screen?"), the right one is said FIRST in 739. A team learns to call out the first one. The order comes from the 1.0 lesson questions that `tools/quiz-show/extract-lessons.js` copies; the fix for the owner: when the extractor copies a question, move the right answer to a random place in its spoken list (and the shown answer stays the same). The check passes now; it fails if this gets worse.

## What it is
A teacher runs it for the class: Team 1 picks a square, the question shows (and is read aloud), the team answers out loud, the teacher taps "Show the answer" and then ✓ RIGHT or ✗ WRONG; the score goes up by itself and the turn passes to the next team. Hidden bonus squares with bets, a final round with bets, ON FIRE streaks, new-leader banners, confetti and fireworks, undo, a tap on a podium to fix a score.
Games: ready-made (Sign of the Beaver, written by a Tashbar 5th grader), My games (saved on that computer), a Game Maker (type questions, add pictures, 2-6 categories, 3-5 questions each), "Make one from lessons" (search or browse 1,754 lessons in every subject; each picked lesson becomes a category), and one file to email that opens with no internet.
Looks: Forest Trail, TV Studio, Outer Space, Stadium, Gold Scroll. Music: Game Show, Rock Arena, Silly, or none (Kevin MacLeod, CC BY 4.0, credited).

## HoS decisions (2026-12-16: "For all three. Yeah, go ahead, do that.")
- The answer shows on the screen for the teacher to reveal: OK for this class game (not a G1/G7 failure for this piece).
- Kevin MacLeod music with its credit line: OK for 2.0.
- The Beaver game's free-licence pictures go into the shared library: done.

## Open
- Not on the lesson stage or button kit (its own engine, named here).
- Lesson questions come from 1.0's tap questions; the teacher judges answers said a different way (10/8 for 5/4).
