# Focus training in our games (HoS rule, 2026-12-20)

HoS, 2026-12-20: "Yeah, let's do this for sure. For sure. Put this in as the rules for everyone to see."

**Binding on every game builder, for every new or rebuilt 2.0 game.**

## Where the ideas come from

EndeavorRx (Akili) is a video game that the FDA authorized in 2020 as a prescription add-on treatment for children 8 to 12 with ADHD. It is built on five ideas:
- two jobs at once: steering, while tapping only the right targets and ignoring look-alikes;
- difficulty that changes every few seconds, so he is always at the edge of what he can do;
- a fixed daily dose, about 25 minutes a day, 5 days a week;
- instant feedback on every response;
- a calm screen with nothing else going on.

Its results were real but modest. Boys did better on a computer attention test, and parents saw less change in daily life. We take its design ideas. **We do not take its claims** (see "What we may say" below).

## Rule 1: academics first, always

- **The lesson teaches; the game trains.** While a boy is learning something new (the lesson: review, I do, we do), there is no focus training: no second job, no speed, no distractions. New learning needs his whole mind.
- **Focus training goes only in the game half**, on a skill he has already been taught (the lesson's game, review, fluency practice).
- **Every tap is a real academic answer.** If a boy could do well without knowing the math or the reading, it is busywork, and it is not allowed.

## Rule 2: the five ideas, as they look in our games

1. **The second job is the academic job.** He steers (a cart, a boat, a runner) and catches the right answers on the way: "catch 7 × 8". The shapes he catches or skips are always real answers, words or letters, never meaningless shapes.
2. **The look-alikes are the real mistakes.** The answers he must hold back on are the ones a boy gets by the usual mistake for that skill: 54 for 7 × 8, "b" for "d", "their" for "there". Use the lesson's own "common mistake". Skipping them trains self-control and fixes the exact error.
3. **The pressure changes, the skill does not.** Every few answers the game adjusts the pressure only: speed, how many look-alikes, how close they look, whether the steering is on. Aim for about 8 of 10 right. **The skill level never moves inside a game**: he moves up his ladder only by finishing lessons. If he keeps missing even at the easiest pressure, the game stops and shows the skill's "How to do it", not more speed.
4. **A short daily session.** About 15 to 20 minutes of game after the day's lesson, every school day. A game round ends on its own; there is no endless play.
5. **Calm screen, instant feedback.** Each right or wrong answer shows at once, quietly, where he is looking (the calm-celebrations rule). Nothing moves on the screen that is not part of the task.

## Rule 3: protect the boy

- **No speed pressure on a shaky skill.** Pressure starts only once he gets the skill right at an easy pace (for example 8 of the first 10 right).
- **The extras can be turned off.** The steering and the speed can be switched off for a boy (by him, his teacher or his parent), and he still gets the full academic practice.
- **Measure what matters.** The game reports right answers on the skill, and which look-alikes caught him. Reaction time is not a grade.
- **Money, like every game** (HoS 2026-12-20: "all lessons and games will have money attached to it ... It will be a very central part of the experience"). The server sets every amount, never the page. Money pays for right answers only, never for speed or reaction time.

## What we may say

- **Never** say or write, on any screen, page, letter or message, that a game treats, helps, improves or is good for ADHD, attention problems or any condition. That is a medical claim; it needs clinical trials and the FDA. The government has fined companies for unproven "brain benefit" claims.
- **We may say:** "built with focus-training principles: it adjusts to each boy, trains focus and self-control, in short daily sessions."

## Check before a game goes live (add to the game's card)

- [ ] Focus training only in the game half, on a skill the lesson taught.
- [ ] Every catch and every skip is a real answer; the look-alikes are the skill's real mistakes.
- [ ] Pressure adjusts every few answers; the skill never moves inside the game; repeated misses lead to "How to do it".
- [ ] Session about 15 to 20 minutes and ends on its own.
- [ ] Steering and speed can be turned off.
- [ ] No ADHD or health words anywhere.

## First trial

Times tables: he steers a cart down the road and catches the right product, skipping the near-miss mistakes. It is built and looked at like any game (master prompt, `docs/games/PROMPTS.md`), then shown to the HoS before more games get it. Built as **The Downhill Run (was The Fruit Cart)** (row C-FOCUS, `v2/app/games/focus-cart/`, card `docs/v2-all/pieces/focus-cart.md`).

## The shared code (build on it, never copy it)

`v2/app/stage/focus.js` (window.FOCUS), made for The Fruit Cart and for C-SKI and every later game: `FOCUS.lures` (the real mistakes for a fact, each with its one-line reason, for times, add, take away and divide), `FOCUS.pick` (as close as the pressure asks), `FOCUS.pressure` (warm-up 8 of 10, then every few answers up or down, `stuck` when he misses 3 of 5 at the easiest step), `FOCUS.session` (about 15 minutes a day, ends by itself), `FOCUS.note`/`FOCUS.report` (right answers and which look-alikes caught him; never reaction time), `FOCUS.prefs` (steering and speed off, from Settings or `?steer=0&speed=0`). Test: `node v2/tests/focus-cart.js`.
