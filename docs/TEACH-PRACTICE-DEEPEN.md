# Teach, practice, deepen: how every 2.0 skill is learned (HoS 2026-12-20, binding)

The HoS: "Teach these kids, and then reinforce it, and then deepen it." "We have to be sure that the game accomplishes the same thing. And how do we ensure that he knows what he's learning before he starts the game in its fundamental way? And all he needs is practice after that." "Yes ... write this into the plan for everyone to see, and ... go back and fix what we did wrong."

Every skill has three parts. The lesson teaches, the game practices and deepens, and the skill comes back later so he keeps it. All three meet the bar in CLAUDE.md, "Khan Academy level, meaningful, never boring" and "Plain words, every word".

## 1. The lesson teaches (and makes sure he understood)
- **Teach:** a short review of what it builds on, then he watches it done ("I do") and does it with the guide ("we do"), working on the lesson's scene. This is where he understands, so this is where the most care goes.
- **A short try:** about 6 questions he does on his own, acting on the scene. When a game level follows the lesson, this replaces the 18-question practice ladder; a lesson with no game level yet keeps its full practice until it gets one.
- **The check is the gate.** The game opens only when he passes the check on his own, without hints. The check tests understanding, not just answers: he shows it ("Show 8 + 5 on the chain") and finds the usual mistake ("Eli says 8 + 5 = 15. What went wrong?").
- **Not yet? Teach again, another way.** A boy who does not pass is never sent to the game confused: the guide shows it again in a different way, then a new short try and check.

## 1b. The lesson shape when a game follows (HoS 2026-12-20, binding: "just simply teaching ... no busy work and empty slides ... most of the reinforcement is gonna be done in the game"; the model is the Grade 2 reading "Why?" lesson and the Grade 1 paper chain, `v2/app/g1-math/frev.js`)
The lesson only teaches and checks. In this order, and nothing else:
1. **Today:** one line, what he will learn, on the picture.
2. **Warm-up:** one or two questions on the skill it builds on.
3. **Watch me** for each way of the skill: "My turn. Just watch." It plays by itself on the picture, one short line at a time (`PV.sceneDemo`), and ends "Your turn! I will help".
4. **Together** right after each Watch me: he does one on the picture, with the help line showing.
5. **On your own:** a short try of about 6, each done on the picture.
6. **The check**, then the game.

Rules for every screen:
- **The picture is the math.** What he puts, takes, moves or marks in the picture IS the numbers in the question (9 + 4: 9 links, then he puts 4). Nothing in the picture is decoration that grows on its own.
- **One thing at a time.** Teach one way, let him do it, then the next way. Never three ways in a row before he touches anything.
- **He always knows what to do:** the question is the big line; one short line says exactly what to tap.
- **No busy work:** no big moment, no "What went wrong?" screen, no mixed review, no take-home slips, no screen with only words, when a game follows. The game does the practice, the mistakes and the mixing (section 2). The rules check (`audit.py`, `mistakes.js`) no longer asks for them in a lesson with a game.

## 2. The game practices and deepens
- **The same skill, the same numbers.** Every lesson opens one level of its game (`v2/app/games/half.js`), with the lesson's skill and range (a "to 20" lesson gets a "to 20" level), and enough rounds to make it stick.
- **The levels climb, to deepen:** the plain skill first, then harder numbers, then story problems, then mixed with earlier skills, then the skill used somewhere new.
- **Every round needs the skill.** No round he can pass by tapping fast or guessing.
- **A wrong answer shows why,** in one plain line with the picture.
- **The same mistake twice sends him back.** Repeated misses of one kind ("he forgets to take the 1 from the 4") open the lesson's teaching part for that exact mistake, then he returns to the game.
- **Learned means he passed the game level,** not only the lesson.

## 3. The skill comes back
- Two weeks and four weeks after he learns a skill, it comes back: in lesson warm-ups and in mixed rounds of his games. He learned it only if he gets it right again then. A miss sends him to a short reteach.

## 4. His teacher sees who is stuck
- A boy who keeps being sent back (from the check, or from the game) shows up for his rebbe or teacher on the staff side, with the skill and the mistake. No money or T$ on staff screens.

## 5. How it is checked
- **Lessons:** the MISTAKES test (W1 plain words, S1 the easy way) and a fresh reviewer's "feel" score (STANDARD.md).
- **Lesson and game together:** a reviewer plays the lesson and then its game level, and confirms the game practices exactly what was taught and climbs. Write it in the review as `"pair": {"score": 1-5, "why": "..."}`; under 4 is a fail.
- **Games:** the Great Games scorecard (`docs/v2-all/GREAT-GAMES.md`), ingredient 11 "It teaches", 4 or more.

## 6. Go back and fix what we did (the fix list; claim a line in `docs/v2-all/STATUS.md`, oldest first)
| # | Fix | Where | Status |
|---|---|---|---|
| F1 | Score every 2.0 game on ingredient 11 "It teaches" (same skill, every round needs it, wrong answers show why, sends back, climbs); fix each under 4 | `GREAT-GAMES.md` scoreboard, `v2/app/games/` | open |
| F2 | Every lesson-game pair: same skill and range; a reviewer plays both and writes "pair" | `half.js`, reviews | open |
| F3 | The gate in the stage: the game opens only after the check is passed; a miss opens "teach it again, another way", then a new try and check | `v2/app/stage/pv.js` (PV.run, the check and the handoff) | **done in the engine (M1, 2026-12-20):** the game opened only after a pass already; now a second fail plays `PV.reteach` (the lesson's own `L.reteach(sc, back)` if it has one, "another way"; else its learn and together screens again), then set C; a third fail ends with `PV.log.stuck` for F7. Each lesson still owes its own `reteach` (another way). Test: `G2FAILB=1` in `v2/tests/g2-math-pv.js`. |
| F4 | The send-back: the same mistake twice in a game opens the lesson's teaching for that mistake | games core, `half.js` | **built in the core (F-LOOP, 2026-12-20):** `GKIT.sameTwice` / `GKIT.sendBack` (game-kit.js), half.js hides the game and the lesson teaches (`PV.reteachFor`: the lesson's `reteachFor[key]`, else `reteach`), then "Back to the game". The Sky Bridges uses it. Each action game calls it on its misses; each lesson may add `reteachFor` for its game's mistake keys. Test `v2/tests/sendback.js`. |
| F5 | The comeback, now chazara over days (HoS 2026-12-22): each skill returns in its game 1, 3, 7, 14 and 28 days after he learns it, moved by mastery | progress data (server) and the stage | **built (F-LOOP, 2026-12-23):** `src/V2Loop.js` schedule per skill; right on his own moves up from the day he played, helped (a send-back or worked steps, `GKIT.coach`) is never mastery, a miss steps back and tells his teacher, a skipped day stays due; his day says "Chazara: <lesson>"; staff see each review on his card. Test `tests/lib/v2loop.js`. |
| F6 | Lessons with a game level: cut the 18-question practice to a short try of about 6, in the same pass that brings the lesson to the "Khan Academy level" bar (S1) and plain words (W1) | every lesson; the lists in `docs/v2-all/program/mistakes-baseline.json` | open (sample first: `g1-math/frev`, then the HoS plays it) |
| F7 | Teacher view: boys who keep being sent back, by skill and mistake | staff side | **built (F-LOOP, 2026-12-21; chazara misses added 2026-12-23):** "Needs me now" on Today (`v2Now`). |
