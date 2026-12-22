# Money in 2.0 (seat MONEY, HoS 2026-12-20)

**What the HoS asked, in his words (2026-12-20):**
- "We will be using money big time in 2.0 ... all lessons and games will have money attached to it, and attendance and accomplishments will also have money. It will be a very central part of the experience."
- "the money should be linked with everything ... It should be a very small amount for games, much less amount than for hard work."
- "we want things to be realistic and accurate ... We want it to feel big ... They're working and they're earning, and they're growing."
- "everything we leave 1.0 alone." "Everything is brand new in 2.0."

**One line to check against:** every 2.0 lesson and game pays a 2.0 student, the server sets every amount, a whole day of games earns far less than one passed lesson, and 1.0's money is not touched.

## What is built (2026-12-21)
| Part | Where | State |
|---|---|---|
| The 2.0 pay table and the 2.0 ledger (tab `V2_Money`, never 1.0's `TL Money`) | `src/V2Money.js` (`V2M.PAY`) | built, test `tests/lib/v2money.js` |
| Lessons pay: each first-try right, 10 in a row, passing the check, no miss on the first set | `v2LessonStart`, `v2LessonSave`; browser `v2/app/stage/server.js` (`TLS.answer`, `TLS.passed`), `stage.js` (`STAGE.passed`), `pv.js` (`PV.check` calls it) | built |
| Games pay a little, all 2.0 games together at most $3 a day | `v2GameStart`, `v2GameSave`; every game on the shared stage sends its rights and misses by itself (`stage.js` → `TLS.gameAuto/gameAnswer`); The Builders' Yard sends its own rounds (`TLS.gameStart/gameSave`) | built: 14 games on the stage + the Yard; not yet Midbar Dash and The Quiz Show (not on the stage) |
| Every lesson page talks to the server (`stage.js` loads `stage/server.js` when the page did not) | `v2/app/stage/stage.js` | built; only approved lessons pay |
| The student's Bank (My Money → The Bank): balance, this week, today, games today, what he earned | `v2Money`; `v2/app/index.html` `v2Bank` | built |
| The Royal Road shows the jar to a 2.0 student (no more `nomoney=1`) | `v2/app/index.html` | built |
| A parent sees his own sons' 2.0 money (never staff) | `v2MoneySons`; Parent Clubhouse "Your sons" | built |

## The pay table (one place: `V2M.PAY` in `src/V2Money.js`; the stage's copy `STAGE.PAY` must match, the test checks it)
| What | Amount | Limits |
|---|---|---|
| Lesson: a first-try right answer (learning or practice) | 50 cents | once per item of that lesson, ever; at most 40 a lesson |
| Lesson: 10 first-try right in a row | $1 | |
| Lesson: passing the check | $10 | once per lesson, ever; only in a sitting open 3+ minutes with 3+ answers |
| Lesson: passing on the first set with no miss | $5 more | once per lesson |
| Game: a right answer | 2 cents | all 2.0 games together at most $3 a day |
| Game: 10 right in a row | 20 cents | same cap |
| Game: a new best on a level | 50 cents | once a day per level; same cap |

So one passed lesson pays about $15-$25; a whole day of games pays at most $3.

**HOS QUESTION: are these amounts right (a passed lesson about $15-$25, a whole day of games at most $3)? Any number is a one-line change in `V2M.PAY`.**

**HOS QUESTION: which attendance and accomplishments pay in 2.0, and how much (for example: on time each day, a full week, a unit finished, a level passed)?**

**HOS QUESTION: may the builder open the server pull request (`src/V2Money.js`; it goes live by itself when its tests pass and changes nothing a 1.0 student sees; no 2.0 student is paid until a lesson is approved for 2.0)?**

## Guards (the questions are made in the browser, so the server cannot re-work each answer)
Only approved lessons pay (`v2bApproved_`, from `LESSONS.json`); only known 2.0 games pay (`V2M.GAMES`); once-per-item and once-per-lesson keys; the games' day cap; time (no faster than a student can read, never more time than really passed); a pass needs a real check (4-12 questions, at most one wrong) in a sitting long enough to have done the lesson. Staff and parents only look. A 1.0 student is never paid by 2.0. Money is never taken away for a wrong answer.

## Still to do (in this order)
1. **Not paid, on purpose:** The Quiz Show is a class game show run by the teacher (team points on the board, no student signed in); Midbar Dash is Kriyah, whose turn comes later (KRIYAH-PLAN.md). Games on the stage send their score at `STAGE.finish`; a new best counts per game (a game's stage key names the game, not the level).
2. **The server half goes live:** a pull request to main with `src/V2Money.js`, `src/ApiRoute.js`, `tests/lib/v2money.js`, `tests/run.js` (1.0 side, goes live by itself when the tests pass; it changes nothing a 1.0 student sees). The 2.0 half (`v2/`) goes with the next 2.0 launch pull request.
3. **Attendance and accomplishments pay** (HoS): the staff side marks them; amounts in `V2M.PAY`; needs the HoS's list of accomplishments.
4. **The new money system** (HoS: the store, the canteen and the staff sign-out sheets): spending from the 2.0 ledger. Today a 2.0 student's Store, Canteen and Locked prizes rooms still call 1.0's store, which does not know him.
5. ~~A parent sees his son's 2.0 money~~ BUILT 2026-12-21: `v2MoneySons` (a parent's own sons only), shown under "Your sons" in the Parent Clubhouse's sign-up room (looked at 2026-12-21 at 1366 and 390: parent 5555 signs up a made-up son, "Earned: $30.52 · this week $20.52 · 2 lessons passed" shows under his name, clear at both sizes). Never on staff screens (CLAUDE.md: no money on staff or admin screens).
6. **Writing** (`v2/app/writing/index.html`, its own player) shows the 2.0 lesson rates (2026-12-21) but is a preview only: it is paid when it moves onto the shared stage.

## Fresh review (2026-12-21) and what was fixed
- Fixed: the pass is timed over the whole lesson (first opened, 3 real answers), so a reload near the end loses nothing; "10 in a row" counts only newly paid items (reopening cannot farm it); the jar takes back cents from a game round the server never saw; at most 60 game levels kept per boy; a game round's count is capped at 1000.
- Fixed too: a save the server refuses (signed out, a mistake) closes the sitting and takes back its preview cents, instead of trying again every minute.
- Still open (small): each save reads the boy's ledger (fine at school size; an index if it grows); a pass needs real answers and 3 minutes, but a boy who taps the check without reading can still pass it (the check itself is the guard).
