# G-KNUM handoff: K Numbers year-long levels (THE APPLE PATH)

| Field | Value |
|---|---|
| Seat / session | G-KNUM / session_01GJ5WbBWitmPm2K6rTxPzoe (claimed 2026-12-24 05:19 UTC; seat released since 12-22 14:27) |
| Lock / work branch | `claude/claim-g-knum-2` / `claude/zealous-fermat-t5n3n8` (copied into `claude/v2-all`) |
| Base of `claude/v2-all` | 001cff5d7 |
| HoS ask, his words | "these games replace the daily worksheet all year ... give every level ONE real change that uses the skill ... First make 3 levels playable that truly differ" (GAMES-2-REBUILD.md, year-long levels, Dec 23 6:40 PM ET) |
| Files I own | `v2/app/k-numbers/path-levels.html`, `v2/app/k-numbers/shake-levels.html`, `v2/tests/k-numbers-levels.js` (all new); 2 additive lines in `path6.js` (exposes `scene`, `x(n)`, `top`); in `kitchen8.js` an optional `part` for `spill(n, red, part)` ('red' / 'rest'; without it nothing changes) and a new `fill(n, each)` |
| Not edited (owners) | `v2/app/games/half.js` (the lesson -> game map; ask below), `stage/*`, `frame.js` (K frame: unchanged) |
| Tests | `KLV_ONLY=path:1,cup:2` (or unset for all 8) with `v2/tests/k-numbers-levels.js`; regression of the path games: `KNUM_ONLY=race6.html,race13.html,hop12.html,shake8.html,hide8.html,bond8.html` with `v2/tests/k-numbers-games.js` |

## Esti's "no flying bits" (the open HOS QUESTION) is KEPT
No bursts, confetti or fireworks. The excitement comes from what he does: the apple he wins goes in the basket, the puddle splash and slip, Avi's race, the stone's shine and the frame's star. If the HoS later says K may have bursts, they go in `takeApple()` only.

## The loop (one page)
- **Goal:** Mendy brings apples to Bubby. The basket in the panel fills, one apple per apple he earns (he counts them too: "Two in the basket").
- **First 30 seconds:** Play -> a 20-second "Watch me" with the hand -> "Now you!" -> his first move. No waiting while he thinks; nothing moves until he taps.
- **The move is the skill (each level changes it):**

| Lv | Name | Skill (half.js / ladder) | What he does | New thing vs the level before | Check he cannot guess |
|---|---|---|---|---|---|
| 1 | Apple Path | MATH.NUM.L01.06 count on (g0-math/order10 now -> race6) | spin 1 or 2 dots, tap the stone where Mendy lands; an apple on that stone goes in the basket | apples to win (the baseline Path Race had none); apples sit on other stones too, so the apple is a look-alike to skip, never a hint | 11 stones; idle earns nothing |
| 2 | Puddle Path | MATH.NUM.L01.04 one more / one less (g0-math/more10's unit 7 neighbour build7) | same spin and land, but 2 stones are blue puddles: landing there, Mendy slips ONE hop back and he taps where he will be | a second, backward move (one less) and a new danger; every game lands him in both puddles; Avi slips once too (humor, once a game) | two taps per puddle turn, both must be right first time for the round's dot |
| 3 | Apple Pick | MATH.OPS.L01.01 how many more (adding within 10; g0-math/which, unit 12) | no spinner: one apple waits ahead; he picks the hop card (1, 2 or 3 dots + numeral) that lands right on it | HE chooses the move (the choice is the skill); a wrong card really hops too far or too short, so he sees why | dealt runs: never the same card 3 times running, every card is the answer, first answer varies |
| 5 | Apple Path Mix (chazara) | all three | each turn deals spin-and-land or pick-the-hops (3 of each, never 3 alike running); one puddle he lands in once | review over the days in fresh order, not repeated lesson screens | a pick turn never lands in the puddle; both moves every game |
| 4 | Apple Pick to 20 | MATH.NUM.L01.06 teen numbers (g0-math/next, unit 13) | Level 3's move on the path from ten to twenty, Mendy standing on the numbers | bigger numbers, the teen path | same as 3 |

- **5-minute session:** one level is 6-7 turns (about 2-3 minutes with talk); Yellow plays again with a fresh deal (new apples, new puddles, new plan); Green goes on.
- **Milestones over the year:** each level is saved under its own id (`path-lv1` ... `path-lv5`, stars like every K game). Built: the mixed review level (lv=5). Next: a level select on the K map once the half.js owner maps the lessons.
- **Wrong move:** the frame's gentle "oops", then what happened ("Too far!" / "Not far enough." / "One hop back, to one less."), we count it together, "Now you show me"; a second miss: the right stone or card shines.
- **Pause:** nothing is timed and nothing moves while he thinks; leaving by the home button and coming back starts a fresh deal (no points from it). No separate Pause button is needed in a turn game; if COORD wants one, it belongs in `frame.js` for all K games.

## Evidence (emulated Chromium on this server; NOT a Chromebook, not a child, no sound heard)
- `v2/tests/k-numbers-path-levels.js`, all 5 levels: 1366x768 play to the end with one wrong move (explained), 2+ stars saved under the level id, idle 2.5 s changes nothing, 60 dealt games per level end right on the flag (and lv3/lv4 card rules), every line 12 words or fewer, phone 390x844 fits with every tap target 64 px or more: **FAILS 0** (lv1, lv3, lv4 on the first run, lv2 after a test-only fix).
- Looked at every screen of a played game per level at 1366 and at 390 (screens of lv2/lv3 read clearly; the apple sits under the number sign, never on it).
- Before: `/k-numbers/race6.html` (Path Race: spin and land, the same 6 turns every game, nothing to win). After: `/k-numbers/path-levels.html?lv=1` .. `?lv=5`.

## Engine 2: BUBBY'S CUP (`/k-numbers/shake-levels.html?lv=1..3`, Shake and Spill on the kitchen8 cup)
Found first: the old Shake and Spill (shake8, shake9) deals the SAME six spills every game, so a replay is memory, not counting. Every level here deals fresh spills (each part 1-5 so one hand shows it, no spill twice, the hidden part never the same 3 times running; 60 deals checked by the test).

| Lv | Name | Skill | What he does | New thing |
|---|---|---|---|---|
| 1 | Bubby's Cup | MATH.OPS.L01.03 parts of 3-5 (g0-math/parts5 -> shake8) | shake, everything spills, show the red part and the yellow part on the two hands | fresh numbers every game (was the same six) |
| 2 | Still in the Cup | parts of 3-5, the hidden part | he counts the counters INTO the cup; only the red part spills; he shows the reds and how many are still inside; the cup tips out the rest to show him | one part hidden: the missing part from the whole he saw |
| 3 | Still in the Cup to Ten | parts of 6-10 (g0-math/parts -> shake9) | the same with 6-10 in the cup; the demo models counting on from the red part | bigger wholes, count on |

Ask for the half.js owner (same as above): `g0-math/parts5 -> /k-numbers/shake-levels.html?lv=1` (or lv=2 once the lesson has taught the hidden part), `g0-math/parts -> ?lv=3`.

## Fixed in the live K game halves (same lesson links, nothing else changed)
- `more7.html` (g0-math/more10, Which Is More?): the same six pairs every game, and the bigger number went right, left, right, left, so the pattern could win. Now a fresh deal: 1-10, two close pairs, the bigger side mixed, never 3 the same side running, never strictly alternating (300 deals checked: 0 bad).
- `shake8.html` / `shake9.html` (g0-math/parts5, g0-math/parts): the same six spills every game. Now dealt fresh (each part 5 or less; five at least twice in shake8). Play test FAILS 0 for all three.
- `story12.html` (g0-math/which, Story Builder): the signs went + - + - + -, so the sign was a pattern. Now three + and three - stories dealt fresh (never 3 alike running, never strictly alternating), numbers in the ranges the table was built for.
- `chart14.html` (g0-math/miss with ?to=20, and the Hundred Chart): the same rows and gaps every game. Now new gaps each game (the first number of a row always shows; the column round's gaps start at 34 because the voice says 4, 14, 24). Play test FAILS 0 for both; ?to=20 played to the end at 1366.
- `giveme.html` (g0-math/count10, Give me!): asked for 2, 3, 4, 5, 6 in that order every game (always one more than last time). Now the same five in a new order, two small ones first, never a +1 staircase. Play test FAILS 0.
- Every K Numbers game half now deals fresh each game.

## Asks for other seats
- **half.js owner (games/half.js):** when this passes its fresh review, map `g0-math/order10 -> /k-numbers/path-levels.html?lv=1`, `g0-math/which -> ?lv=3`, `g0-math/next -> ?lv=4`, and use `?lv=2` for the one more / one less lesson's game half. Until then nothing a boy sees changes (the page is only reachable by its link).
- **Fresh reviewer (not this session):** play each level 5 minutes at 1366 and 390, keys/touch, wrong on purpose, idle; score with GAMES-2-REBUILD "Quality gate" (K form: calm).

## Exact next step
Apple Path lv1-5 and Bubby's Cup lv1-3 BUILT and tested. Next: the fresh review of both (another session); then the half.js ask; next engine for my seat: the counting games (giveme/jump/beads/match4: a fresh deal and a real level change each), then a level select on the K map if Esti/HoS want it.
