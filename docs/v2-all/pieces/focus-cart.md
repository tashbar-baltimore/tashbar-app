# Piece: The Fruit Cart (focus-training times facts; row C-FOCUS)

- **What the HoS asked, in his words (2026-12-20):** "let's do this for sure. For sure. Put this in as the rules for everyone to see." (the focus-training rules, `docs/games/FOCUS-TRAINING.md`; first trial: "times tables: he steers a cart down the road and catches the right product, skipping the near-miss mistakes"). Money: "all lessons and games will have money attached to it".
- **Code:** `v2/app/games/focus-cart/` (`bank.js` levels and judge, `game.js`, `cart.css`, `HANDOFF.md`); shared parts `v2/app/stage/focus.js` (for C-SKI and every later game).
- **Open it:** /all/ → "The Fruit Cart"; `/games/focus-cart/?lv=T1..T4`, `&skip=1` skips the story, `&fresh=1` a new day, `&steer=0&speed=0` the calm way.
- **The handoff:** passing SHOW ME in g3-math times1, times2, times3, times4 opens it on that lesson's level (`v2/app/games/half.js`).
- **Status:** building (DRAFT). Waiting for: picture order FOCUS-CART-1 (the student pulling a fruit cart, baskets of fruit); a fresh review; the HoS look.
- **Shared core it uses:** the lesson stage (money jar with the server's rates as PREVIEW, streak, sparks, voice, the gold button), the game kit (opening, miss bar, payoff, music), The Sky Bridges fact items and judge (`SKYBANK`) and its lesson steps (`SKYHELP.steps`).
- **Its own pull request to main:** none yet.

## How it plays
It is Friday; the towns need fruit for Shabbos. The student pulls the farm cart down a road of three lanes. Each fact (7 × 8) rolls toward the cart as a row of fruit baskets with numbers: one is the answer, the others are look-alikes, the real mistakes (54, 49, 64, 42 for 7 × 8). What is in the student's lane when the row reaches the cart goes in the cart. 10 baskets fill a town's stall; the sun goes down as the session goes on; after about 15 minutes the last town gets its fruit before Shabbos and the game ends by itself.

## FOCUS-TRAINING checklist (`docs/games/FOCUS-TRAINING.md`)
- [x] Focus training only in the game half, on a skill the lesson taught: it opens only from g3-math times1-4 after SHOW ME, on that lesson's facts (times2: 3, 4 and 6 times 3 to 9; times3: 7, 8 and 9 times 3 to 9, as the lessons ask).
- [x] Every catch and every skip is a real answer; the look-alikes are the skill's real mistakes (`FOCUS.lures`: the next fact in the table, the facts students mix up such as 54 for 7 × 8, the lesson's own quick way done wrong (9 × 6: 10 × 6 take away 10), adding instead of times, the digits turned around), each with its one-line reason.
- [x] A stall fills only with baskets caught right; a wrong basket knocks one out of the cart.
- [x] Pressure adjusts every 4 answers (speed, 1 or 2 look-alikes, how close they look, the fact card fades at the top); the skill never moves inside the game; 3 misses of 5 at the easiest pressure stop the road and show "How to do it"; the same fact, or the same kind of mistake, missed twice opens the lesson's way for it (gold button "Learn it"), with the fact's own numbers and its rows picture.
- [x] Session about 15 minutes and ends on its own (`FOCUS.session`, kept per day; "Come back tomorrow" after).
- [x] Steering and speed can be turned off (Settings, or `?steer=0&speed=0` from a teacher or parent link): the student taps the basket with the answer, with no clock.
- [x] No ADHD or health words anywhere (`v2/tests/focus-cart.js` checks).
- [x] No pressure on a shaky skill: the warm-up stays easy until 8 of the first 10 are right.
- [x] What it reports: right answers and which look-alikes caught the student (`FOCUS.report`, kept as `focus-cart-report`); reaction time is never a grade.

## 2026-12-21 (later): real race art and rivals ("do it don't wait, make it actually exciting for boys")
- Art made now with the Canva image tool (no waiting for FOCUS-RACE-1, which is cancelled): his red kart, rival karts Max (green), Eli (yellow), Sam (blue), the race gate with a blank board for the number, the start line and finish line scenes, the trophy. All in `art/pics/game-race-*` with catalog rows; cut-outs made from white backgrounds (script idea: flood-fill the white from the edges).
- Three rival karts race him (`RIVALS` in game.js): his place shows live (1st-4th), "You passed Max!" / "Max passed you!", a starting grid, rubber-band so the race stays close; after a win they get 5% faster, after 4th 6% slower (localStorage `focus-race-rivals`).
- NITRO: 3 right in a row fills the meter; the next 2 gates come at him from closer, so he jumps ahead. A wrong gate empties it and spins the kart out.
- Finish by place: 1st = 3 stars and the trophy, 2nd = 2, else 1; the payoff is the finish-line picture. The see-through "Best" kart is gone (the rivals replace it); best time is still kept.
- Checks: v2/tests/focus-cart.js 7 ok; game-mistakes focus-cart clean; art-catalog --check 0 problems; played full races at 1366 and 390, no page errors.
- NEXT: a fresh review (GREAT-GAMES, incl. 11 "It teaches"; also the calm-screen rule vs. shake/streaks), then refresh the look page artifact.

## 2026-12-21: rebuilt as The Downhill Run
- A downhill kart race against his own best run (builder: the cart was boring, it should be exciting, it need not be Jewish). Waiting for art FOCUS-RACE-1; needs a fresh review. Details: `v2/app/games/focus-cart/HANDOFF.md`.

## Reviews
- Reviews 1-5 (fresh, 2026-12-20): not ready; every change taken (`docs/v2-all/reviews/focus-cart.md`).
- **Review 6 (fresh, 2026-12-20): READY.** GREAT-GAMES 1-11 all 4 (11 a-f all 4), Words 4, Feel 4, FOCUS-TRAINING checklist 7/7, no wrong answers.
- Look page: https://claude.ai/artifact/WMhKPJ7sr2UdPDmUf3bUXK (private copy; the owner shares it with the HoS).
- game-mistakes: clean (254 items). Played at 1366x768 and 390x844. Art: FOCUS-CART-1 in.

## Open questions
- None for the HoS yet.
