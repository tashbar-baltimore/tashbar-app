# HANDOFF: seats ART-PLACE-2, SKY-VALUES and VALUES-2 (session_011zsETJLoVZ126eSJ9srz8u)

Work branch `claude/sweet-mccarthy-7tcj1p`, merged into `claude/v2-all` after every step. Rows in `program/monday.json`.

## Done
- **ART-PLACE-2 (2026-12-23 ~01:50 UTC):** Dot's SKI1 #15 `ski-coach-hat.webp` placed in Cedar Peak (`games/cedar-peak/game.js` `hat()`, `peak.css` `.cp-hat`), with its catalog row (from aeadb29d2).
  Once a run, on his first right gate from the 4th on, Coach Shimon says a line ("My hat is skiing without me!") and his hat tumbles down the slope and lands in the snow ahead.
  The next gates wait until it lands (`rise`), and it is gone the moment they are up: never on screen while he picks. Calm or reduced motion: no hat.
  Test: `v2/tests/cedar-peak.js` counts one hat per run and none while he picks: 0 fails at 1366 and 390.
  Seen at 1366x768 and 390x844 (robot play on swiftshader; this is not a Chromebook FPS test).
  - Not done: the order says it lands ON a gate pole. That needs a screen-position hook in `snowline/world.js`, which is G-SNOW's shared file, so it lands in the snow beside the moguls instead.
  - The R78 reading scenes went to session_01TScHB3EmwQ75DqJuHjhUFs, and the ord6 and cable-car art to session_01T4M7XpGgVKnavCcFQcK2yA: they claimed first.
- **SKY-VALUES (2026-12-23 ~02:20 UTC):** fixed the value habit in 19 Sky Bridges levels (PT UN EL X7 P7 I7 I8 AZ F7 RB E8 GV FN SL SY NL RT PY PA2).
  - Before: on the written-out (EX7) levels, a 3-beam turn always showed the lesson's slip and then r + 1, so the right beam was always the smallest (or always the middle).
  - Now `deal3` in `sky-bridges/bank.js` deals the two wrong beams so that the right one is the smallest, middle or biggest about a third of the time each. The wrong beams are the lesson's slip and near misses (one off, two off, ten off).
  - `choices(k=3)` uses that set; Check the beam (k=2) is unchanged and still shows the slip.
  - Measured over 40 deals of every item: the right beam's place is 25-42% in each spot, with 0 items where a second beam is also right.
  - `game-mistakes.js --values`: Sky Bridges is clean; 4 value habits are left in other games (river W9 and W11, market m2-cap, and cedar-peak P3, which is the skill itself).

## Decided and why
- In a 3-beam turn the slip now shows about 2 times in 3, not always. When the slip is bigger than the answer and the deal needs the answer to be biggest, two near misses below stand in. Otherwise "never pick the biggest" would still beat chance.

## Next (exact)
1. Fresh review of SKY-VALUES by another seat (G-SKY's reviewer): deal 20 Who's right? turns in EL and F7 and look at them at 1366 and 390.
2. River W9 and W11 (G-WATER) and market m2-cap (G-MARKET): the same value fix, if their owners stay quiet for 2 hours.

## Checks
- `node docs/v2-all/program/game-mistakes.js --values`
- `node v2/tests/sky-bridges.js`, `node v2/tests/cedar-peak.js`

## Look (2026-12-23 01:40 UTC, EL at 1366x768 and 390x844, scratchpad skylook.js)
- Deals seen: 130/210/120 (right 130), 72/73/112 (72), 84/85/83 (85), 75/76/115 (75), 95/85/125 (85), 33/35/34 (35): the place varies, every wrong beam is a real slip or a near miss, and there were no page errors.
- For G-SKY (this was already there before the change): at 390 a 3-digit beam ("115") is crowded by the beam's pegs. Its digits touch the pegs.

## SKY-VALUES review (2026-12-23)
- Fresh review `docs/v2-gallery/reviews/sky-values-rev1.json` (sonnet, not the builder) scored correctness 5, no-guessing 4, distractors 4 and no regression 5, with no must-fix. Its one should-fix is done (bcae5b912): on clock cards every beam is under 60. sky-bridges.js still 0 fails.

## VALUES-2 (2026-12-23 ~02:45 UTC)
- **River W9.** Every other item now gets another real slip in place of one side, so the right channel is sometimes the biggest or smallest, not always the middle. The new slips: (a) the 0-on-the-end slip; (b) times the whole part only; (c) no point at all; (d) the point moved 2 places. On the spot share rope (e), the offsets 2 and 3 tenths sat too close, so the board always fell back to one on each side; they are now 2 and 4.
- **River W11.** (b) decimal to percent had both slips smaller (always the biggest); now every other item has the 3-places slip (400%). (c) percent to decimal has the no-move slip (45). New help lines: W9:nopoint, W9:point2, W11:threer, W11:stay.
- **Market m2-cap.** The jug was always [n, k, n + 1], with the right one in the middle. Now one of three real-slip pairs at random: the unconverted k with n + 1, k with n - 1, or n + 1 with one jug too many.
- Every level keeps its item count. `game-mistakes.js --values` shows only cedar-peak P3 ("Which is bigger?", where picking the biggest is the skill itself), and game-mistakes.js shows 0 to fix.
- Tests: market.js 0 fails; river-monkey 60 s per size, 0 page errors. The River has no full game test. W9 at 1366 and W11 at 390 were played through 8 gates each by script (rivlook.js) with no errors. Seen: "0.6 as a percent" is 600% / 6% / 60%.
- Left as it is: W11 (d) percent as a fraction is always the middle, but its choices are fractions, so the checker does not count them. Next for whoever takes it: a bigger real slip, such as 40% read as 40/10 next to p/100 that is not simplified.

## VALUES-2 review and WHO-G3 (2026-12-23 ~03:10 UTC)
- Fresh review `docs/v2-gallery/reviews/values-2-rev1.json` (sonnet, not the builder) scored 5/5/4/5 with no must-fix. Both should-fixes are done: a miss on a W9 division item now gets its own help ('W9:divpoint': sharing makes it smaller), and a miss on a W11 percent-to-decimal item gets 'W11:oneleft' (28% = 0.28, not 2.8). Before, they showed the multiply help and the move-right example.
- **WHO-G3 (MISTAKES 85, whocheck.js).** Naftali, and then Chaim, were wrong in every Who's right? of g3-54..60, so a boy could learn "never Naftali". Now Naftali says the right line in g3-57's 2nd Who's right? (pay 'Naftali got it!') and Chaim in g3-58's 3rd. g3-20 had Chaim right in all 3; now Naftali is right in the 2nd.
  - Each name keeps its own picture. The first Together items are unchanged, so the first-Together list is the same.
  - Results: whocheck shows the Grade 3 windows clean; gr-check output is the same as before; mistakes.js count 114 unchanged; robot Done at 1366 and 390 with misses (6 ok, 0 fails).
  - Left: Grade 2 (g2-22, g2-24..28) belongs to the LOOK-GR2 seat (active), and the g?-words ws8-12 Binyamin window is Word Study's. These 3 lessons go back to VERIFY (passes.py) for a person's look.

## CHECK2-REST (2026-12-23 ~03:40 UTC): tworight.js from 43 fails to 0
- I read each flagged build and its ask, then sorted them into two groups.
- **Also right, now accepted (lesson `alt2`):**
  - g3-8: the two names or things in another order, 8 builds, e.g. "Zeidy and Abba sang." The ask only says "Both of them sang."
  - g3-24: the list of three in any order (5 more orders).
- **Ruled out by the ask (lesson `notRight`, each with its reason):**
  - "Start with When / If / After / Because": g5-10, g6-28, g6-30 (L3, check).
  - "Fix this line / add the comma" to a sentence shown in its order: g3-3, g5-8, g5-14, g6-21, g6-22, g6-28 big and oops, g6-30 big and oops.
  - "Join them" where the two sentences shown give the order of events: g3-11.
- Robot play: all 11 lessons reach Done at 1366 and at 390 with misses (22 ok, 0 fails).
- What a boy sees that is new: in g3-8 "Zeidy and Abba sang." and in g3-24 "We need pens, paper, and stamps." are now marked right. Before, they were marked wrong.
- Left: the 151 warnings (tworight.js -w), and 4 pages it cannot read (g1-words ends and parts, g3-apos, reading r1-1 and r1-2): makers it does not load.
- Fresh review `docs/v2-gallery/reviews/check2-rest-rev1.json` (sonnet, not the builder) found no must-fix and scored correctness 4, fairness 4. Both should-fixes are done:
  - g3-11's join ask now says "Join them in the same order. Build it.";
  - g6-22 accepts "The room is now quiet." like its alt "Now the room is quiet.".
  - After the fixes: tworight 0 fails; g3-11 and g6-22 reach Done at both sizes (4 ok, 0 fails).

## Next (exact), for whoever takes these seats
1. A person's look at the changed lessons. passes.py sends them back to VERIFY: grammar g3-3 g3-8 g3-11 g3-20 g3-24 g3-57 g3-58 g5-8 g5-10 g5-14 g6-21 g6-22 g6-28 g6-30.
2. tworight.js -w: the 151 warnings, lowest level first.
3. whocheck: Grade 2 (LOOK-GR2's) and the g?-words ws8-12 window (Binyamin right in 3 of 5).
