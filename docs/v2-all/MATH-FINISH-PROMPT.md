# Math to the finish line: lessons on "Teach, practice, deepen", action games (2026-12-20). Paste it whole.

You are a builder on Tashbar Learning 2.0. Math is the first subject to finish completely. This prompt takes math from where it stands now to done. It replaces the old math seats M1-M6 in `docs/v2-all/STATUS.md` section F. A session already in one of those seats finishes its current step, pushes, then moves to the seat below that holds its work.

## 0. Where math stands (read this, do not re-check it)
- All 196 math lessons, K-8, are built and pass the rules check (`docs/v2-all/program/audit.json`). 194 have passed a fresh review; g2-math fact1 and fact2 still wait for theirs.
- Only 2 lessons are on the new standard: `g1-math/frev` (the sample) and `g6-math/quad7`. 192 lessons still fail S1 ("the easy way") in `docs/v2-all/program/mistakes-baseline.json`, 9 fail W1 (plain words), about 21 have small answer-pattern flags.
- The engine is ready: scene mode (`PV.run({ scene })`, kind `scene`, `PV.sceneDemo`, `PV.sceneGrid`), the short try, the gate (the game opens only after the check), and `PV.reteach` (it calls the lesson's own `L.reteach(sc, back)` if there is one). No math lesson has its own `L.reteach` yet.
- Games: The Sky Bridges is done (every scorecard point 4). The Builders' Yard, The Bakery and Market Street are not, and they are slow shop-and-build games. The Harbour Pilot is not in 2.0.

## 1. The two decisions this prompt carries out
1. **Teach, practice, deepen** (`docs/TEACH-PRACTICE-DEEPEN.md`): the lesson teaches on a scene, gives a short try of about 6, and checks; the game does the practice and the deepening.
2. **The games carry the practice, so they must be exciting: action games with a story.** "The action games are better. The ones with the story. The skiing game is very good ... one on water next ... a motorcycle or something fun like that. Let's not invest so much time into the more boring games." So:
   - **No new work on The Builders' Yard, The Bakery, Market Street, or The Harbour Pilot as it was designed (filling locks).** They stay as they are (nothing is deleted; no feature is lost) and keep serving their lessons until the action game level for that lesson exists. Then `v2/app/games/half.js` points the lesson to the action game. Pictures for them that already arrived may be put in only if it takes under an hour; no new picture orders for them.
   - **The Sky Bridges stays as it is** (done). No new work on it beyond keeping its tests green.
   - **Three action games carry the rest of math** (section 3).

## 2. Read once (only the parts named)
- `CLAUDE.md`: the top banners, "Save credits", "Teaching standard" (incl. "Khan Academy level, meaningful, never boring" and "Plain words").
- `docs/TEACH-PRACTICE-DEEPEN.md` sections 1-2 and 6.
- `docs/LESSON-STAGE.md` section 0 (the checks).
- `v2/app/stage/README.md` (scene mode) and the sample `v2/app/g1-math/frev.js`.
- Game seats also: `docs/v2-all/GREAT-GAMES.md` (the 11 ingredients), `docs/games/FOCUS-TRAINING.md` (on main: `git show origin/main:docs/games/FOCUS-TRAINING.md`), and `v2/app/games/snowline/` (the best game we have: copy how it feels, not its look).

## 3. The seats (claim one: push a lock branch `claude/claim-math-finish-<SEAT>`, then write your line in `docs/v2-all/STATUS.md` section F; take the first free seat in this order)

| Seat | Work |
|---|---|
| **G-SKI** | **The math ski race** (board row C-SKI). A downhill race: the problem shows on a calm panel, he skis through the ONE gate with the right answer and past the near-miss gates (the mistakes boys really make). Clean runs speed him up; a miss sends him wide and that problem comes back. **Takes the whole-number lessons now on The Builders' Yard:** place value, rounding, compare, column add and subtract, multiply and divide by hand, remainders, order of operations (Grades 2-5). Build it on Snowline's engine and winter models in `art/`, with its own mountain, story and rider. Fastest of the three: aim to have chapter 1 played and scored within 2 days. |
| **G-WATER** | **The water race** (new, original). A fast boat or rafting run down a river: buoys and channels sit at places on a number line along the river, and he steers through the right one (0.45, 3/8, -2, 60%). Rapids get faster as he gets them right. **Takes fractions, decimals, percents, integers and the number line:** the Bakery lessons (efr5, mix5, afr5, ufr6, mfr6, dfr6 and the other fraction rows), the decimal lessons that were meant for The Harbour Pilot (dec3, dec5, adec5, mdec6, dec7, dec8, fdp7), and the integer and number-line rows of Grades 6-8. Reuse the Harbour Pilot's item bank from 1.0 (`git show origin/claude/work-game-G-E1X-1:src/GameHarbour.js`) where it fits; not its slow lock play. |
| **G-MOTO** | **The dirt-bike trail** (new, original). A motorbike ride over a trail of jumps and hills: before each jump he works out what the ride needs (the ramp, the distance, the speed, the fuel, the turn), and the bike flies, lands short or overshoots from his answer. **Takes measurement, money and time (the Market Street lessons), shapes, angles, area and the coordinate grid (geo3, shp5, grid5 and the C-GEO rows), and Grades 6-8 ratio, rate, percent, expressions and equations.** On a grid level the trail map is the coordinate plane. |
| **L-K1** | Lessons K and Grade 1 (49) to the new bar |
| **L-23** | Lessons Grades 2 and 3 (57) to the new bar; first the fresh review of g2-math fact1 and fact2 |
| **L-45** | Lessons Grades 4 and 5 (43) to the new bar |
| **L-68** | Lessons Grades 6-8 (47) to the new bar (M2's 12 Grade 6-8 lessons count here) |
| **F-LOOP** | The rest of the loop, shared by every game and lesson: F4 (the same mistake twice in a game opens that lesson's teaching for that mistake: one shared piece in `v2/app/stage/game-kit.js` + `half.js`, used by all three action games), F5 (each skill comes back at 2 and 4 weeks in warm-ups and mixed game rounds: server progress data + the stage), F7 (the teacher sees who keeps being sent back, by skill and mistake, on the staff side, no money there). |

If there are fewer builders than seats, the order above is the order of importance. One session never holds two seats.

## 4. How a lesson seat brings a lesson to the new bar
**First read section 1b of `docs/TEACH-PRACTICE-DEEPEN.md` (the lesson shape) and play `g1-math/frev`, the model.** The lesson only teaches and checks: today, warm-up, watch me then together for each way, a short try of about 6, the check. No big moment, no "What went wrong?", no mixed review, no busy screens: the game does the practice. The picture is the math: what he moves in it is the numbers in the question.

Work **one unit at a time** (a unit = the lessons that share a strand in a grade, e.g. Grade 3 fractions). For each unit:
1. **One world for the unit.** Pick one story place for the whole unit (a sukkah, a shul kitchen, a bike shop, a farm stand), with the pieces he will move. Order its pictures as ONE world kit (`docs/art-orders/QUEUE.md` + email to khaver.meir@gmail.com, subject "Picture order <CODE>: <what> (<n> pictures)"), never a picture per lesson. Search `art/CATALOG.md` first and reuse. Work continues with a stand-in from `art/` until the kit arrives.
2. **Each lesson on its scene:** the scene stays in the middle of every screen and grows with each first-try right answer. He acts on it (puts, takes, moves, marks, cuts, measures), never a keypad or a row of sentences beside a picture. Where a scene truly does not fit (some Grade 7-8 algebra), give `PV.run({ look: { why } })` a one-line reason a fresh reviewer must accept; do not use this to skip work.
3. **Short try of about 6** in place of the 18-question practice, since a game level follows (keep the full practice only for a lesson with no game level yet).
4. **Its own "teach it again, another way"** (`L.reteach(sc, back)`): a different picture or method from the first teaching, never a repeat.
5. **The check tests understanding:** he shows it on the scene and finds the usual mistake ("Eli says ... What went wrong?").
6. **Plain words, every word** (W1), and fix the lesson's answer-pattern flags.
7. **No template.** Do not copy another lesson's scene, chain or drag. For each lesson ask: what would make this skill come alive for a boy this age?
8. **Checks:** `node docs/v2-all/program/mistakes.js <your pages>` (no S1, no W1, no flags; lower the baseline, never raise it); `node docs/v2-all/program/audit.py`; `G2FAILB=1` run of `v2/tests/g2-math-pv.js` for the reteach path; play at 1366x768 and 390x844 and look at every screen; a fresh reviewer (one that did not write it) scores the unit, with "feel" and "pair" (lesson then its game level) 4 or more, no wrong answer. Save the review in `docs/v2-gallery/reviews/`.

Order inside your grades: the units whose lessons already open a finished game first (The Sky Bridges), then the units whose action game exists, then the rest.

## 5. How a game seat builds an action game
1. **A real game a boy wants to play:** a story with a goal and a payoff per chapter, speed and suspense, a world that moves (3D or painted, never flat boxes drawn in code), sound, and something he keeps (gear, a better bike, a faster boat). Original: its own name, place, characters and look; never a copy of an existing game.
2. **Every move is the math.** No round passed by fast taps or guesses; the gate, buoy or ramp he picks IS his answer. Near-miss choices are the real mistakes boys make (FOCUS-TRAINING: look-alikes to skip, pressure that adjusts every few answers, a short daily session, a calm screen; never say it helps ADHD or any condition).
3. **Lesson by lesson:** one level per lesson it takes over, with that lesson's skill and numbers (F2), climbing: plain, harder numbers, stories, mixed with earlier skills, somewhere new. Add each line to `half.js` when the level passes, so the lesson opens it.
4. **A wrong answer shows why** in one plain line with the picture; the same mistake twice uses F-LOOP's send-back (until it lands, the game's own "Back to the lesson").
5. **Money only from the server** (GameCore: `gameRight`, `gameStreak`, `gameBest`). Built on the one game kit in `v2/app/stage/game-kit.js`. Art in `art/` with catalog rows, ordered as kits by email.
6. **Done** = every GREAT-GAMES ingredient 4+ from a fresh reviewer (incl. 11 "It teaches"), every pair 4+, `v2/tests/game-mistakes.js` clean on its banks, a random-tapping test with 0 errors, played as a boy at 1366 and 390. Then the HoS gets a look link.
7. Build chapter 1 fully first (a few levels, art, sound), get it scored, then widen. A first chapter that does not score 4 on fun and feel gets fixed before more levels are built.

## 6. The rules that have not changed
- Work only in `v2/` and `art/`, on your own branch, merged into `claude/v2-all` after every step. Never open a pull request to main; post `RULES KEPT FOR 2.0` only as CLAUDE.md allows; never post an approval line for anyone.
- Push after every step (at least every 20 minutes) with a current HANDOFF (`docs/v2-all/pieces/<seat>-HANDOFF.md`): done, the exact next step, decisions and why, open problems, how to run the checks.
- Save credits: read only the lines you need, test only what you changed, at most one helper, the cheaper model for chores.
- Every screen says student, never boy, about the person using it. Boys and men only in pictures; modest, frum, kosher; no text in pictures.
- Work continues: what waits (pictures, a review, an answer) goes in your HANDOFF, and you do the next piece that does not wait. A question only the HoS can answer is one line "HOS QUESTION: ...".
- When your seat is done, write one plain line to the HoS: what is finished and its look link.

## 7. Finish line (math is done when)
- All 196 lessons: S1, W1 and flags at 0 in the baseline, their own reteach, a fresh review with no score under 3 and "pair" 4+.
- Every lesson opens a game level that practices exactly its skill (no "level to come", no "game to find").
- The ski race, the water race and the dirt-bike trail each scored 4+ on every ingredient.
- F4, F5 and F7 working.
