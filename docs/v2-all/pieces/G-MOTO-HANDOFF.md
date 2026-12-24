# G-MOTO HANDOFF: The Trail Riders, the dirt-bike trail (MATH-FINISH-PROMPT seat G-MOTO)

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

## 2026-12-24 GAMES 2.0 (Meir Dec 23 1:38 PM ET + Dec 24 00:04 ET finish sprint): session_01T5wrcnEi6xHWFwsXspDD8g owns G-MOTO
| Field | Value |
|---|---|
| Seat / session | G-MOTO / session_01T5wrcnEi6xHWFwsXspDD8g (took over 05:40 UTC; last Trail owner commit 12-22 21:45; the 12-23 and 12-24 commits were looks by other seats) |
| Work branch | `claude/happy-ramanujan-suvry7` (this session cannot push lock branches or v2-all: COORD takes the branch in) |
| Base commit of `claude/v2-all` | c3a1431 |
| HoS ask, his words | "Design genuinely good games from the ground up using what's good from the last edition. Take what's good, leave everything else." |
| Files I own | `v2/app/games/trail/*`, `v2/app/lab/trail2/*`, `v2/tests/trail*.js` |
| Shared, NOT edited | `stage/*.js` (stage owner / COORD), `stage/gfx-kit.js` (GFX-KIT), `games/trail/bank.js` answers unchanged |
| Tests | `v2/tests/trail.js`, `v2/tests/trail-monkey.js`, `v2/tests/trail2.js` (new), `game-mistakes.js trail` |

**Step 1, baseline:** `games/trail/` at v2-all c3a1431 is the saved baseline (before). The slice is a separate page, `/lab/trail2/`, which loads the same bank and help (the answers and the teaching are not touched). Brought in first: the MOTO1 placement 3d3ba5459 (rider side/air/sand, title, opening, map, Zaidy), already looked at by session_015qUdtmpGrUMuMvnC96qe7r (feel 4, words 5, fair 5).

**Step 2, the loop (one page):**
- *Goal:* Zaidy's Shabbos boxes reach every family on the hills before Shabbos. Each family's house is past a jump.
- *First 30 seconds:* the title, then straight onto the bike. Level 1 opens with a coached jump: Zaidy shows one (Watch), he does one with the ruler lit (Together), then alone. He holds Ride, hops a rock, sees the boards come up, rides the right ramp, the box flies to the door.
- *The move is the skill:* the ramp he rides is his answer (the bank's judge). Too small lands short in the sand, too big overshoots. In **Coin Creek** the coins he grabs on the trail ARE the jump's power: make exactly the amount on the sign; short of it splashes into the creek, over it flies past the landing.
- *Riding:* → / D / Ride ▶ = gas (hold), ← / A / Brake = brake, Space / ↑ / Hop = hop, 1-3 = ramp, T / Enter / Turbo = fire a turbo, P / Esc / ⏸ = take a break. Nothing moves unless he rides; no clock on his thinking; he can stop at any time.
- *Turbo:* every first-try right answer he did alone charges one cell (3 at most). He fires it on the flat: speed lines, a roar, sparks. It switches off by itself when the boards come up, so it never eats his thinking time. Two cells at once = a double boost.
- *5-minute session:* one level = 10 jumps (with 2 review jumps from earlier levels, missed jumps return 2 later plus one like it 5 later), the big jumps at the end, the payoff, stars from first tries only. 5 rides a day.
- *Milestones:* gear per level (tires, horn, flag, headlamp, bell), boxes delivered, best first-try streak, Coin Creek's exact-change medal, beating cousin Dovi on the switchbacks.
- *Three levels that play differently (Year-long levels):* **R1 Ribbon Ridge** (new learner, len1): the coached first jump, no rocks before jump 2, no rival. **R4 Coin Creek** (growing, money1): the Coin Run: coins in the air on the flat, the sign says the amount, hop to grab; the board shows what he has. **H2 Speed Switchbacks** (older, prop8): cousin Dovi races him to the summit farm; Dovi rides steadily, so only his own riding and right answers (and the turbos they earn) put him ahead; idle, he falls behind; a miss never moves Dovi.

**Step 3 to 6:** below as they are done (slice, play as a boy at 1366 and 390, numbers, independent review).

Session session_018i8rBvkeQBGb82E91rDnAE took the seat over 2026-12-21 01:55 UTC (claimed 2026-12-20 16:47 by session_01Ub8m74rdbD4AdrvAk2kRrp, no work after). Lock `claude/claim-math-finish-G-MOTO`; working branch `claude/fervent-lovelace-iunwrt`, merged into `claude/v2-all` after each step.

## 2026-12-22 21:20 UTC: GAME LOOP FIRST pass, session_01BjE2DdaTvBLeagdB3Dn9zs (took over 20:35 UTC, two-hour rule)
The MONDAY ask: the move is play, not "tap a board and the bike rides itself".
- **He rides it himself:** hold → (or D, or the green **Ride ▶** button) and the bike speeds up; let go and it rolls to a stop. Nothing moves until he holds it (`W.gas`, world.js `pedal`). After he picks a board the bike always reaches its ramp (never stalls with the answer in).
- **Rocks between jumps:** one rock on the flat before each gate from jump 2 on (none before jump 1: he learns to ride first). Hop it (Space, ↑, the blue **Hop** button, or a tap on the trail) or bump it: a dust puff, a wobble, the bike slows to a crawl, the banner "Bump! Hold on, boxes!" once a run. Rocks never touch money, the judge or the landings, and never come at a wrong answer.
- **The boards come up while he rides** (16 m before the waiting line), so a fluent boy picks without stopping; a boy who is thinking rolls to a stop at the line (no clock). The rock sits in that stretch, so he may be reading the boards as he hops (two jobs at once).
- The next gate is picked at least 26 m ahead (was 14) so there is room for the rock.
- Hints: "Hold Ride ▶ (or the → key) to ride. Hop over rocks!" until he has ridden once; "Hold Ride ▶ to ride." if he sits still 6 s; "Tap the ramp with the right answer. Keep riding to it." On a phone the hint sits above the two buttons.
- Unchanged: the judge, the landings, pressure every 3 (creep at the line), flags (hop works the same), Calm ride, money (stage only), the canyon, the surprises.
- Test: `v2/tests/trail.js` now checks the bike waits until he holds Ride and that both buttons are 44 px or more, then holds → like a boy through every run.
- **Needs:** a fresh look and play by another seat (rocks, feel of the throttle at 1366 and on a phone); a person on a real Chromebook (frame rate, touch hold on the Ride button).

## 2026-12-22 16:26 UTC: taken over by session_01MRZDZHk8im3V1Ht77Q2AZP (two-hour rule), the trail-rev2 must-fixes
- **The big jumps rise (ingredient 2):** every level's last 3 jumps (`bossStart`, already there) now look different, not only sound different: fast water in every gap from there on (`W.canyon` turns on the gap water that only Coin Creek had), a 45% higher arc, a slow look at the top of each big jump (none with reduced motion), and a short landing in them splashes into the water.
- **One surprise a level:** after a right jump between jumps 3 and 5 (never in the big jumps), an animal steps onto the trail ahead (`W.cross`, library pictures only: R1/H1 goat, R2/H2 rabbit, R3/H3 hen, R4 ducks, R5/H4 turtle). The bike brakes with a little skid, Zaidy says one funny line ("A turtle! This could take a while."), it walks off into the field, then the next gate comes (no question waits on it, no clock). No flag on that jump.
- **End-card streak line:** counts first tries only (`R.fbest`): "best: 6 first tries in a row", shown only when 4+ and less than the first-try total, so it never contradicts "8 of 10 right on the first try".
- **Bug found and fixed:** help.js TAG had `off` and `unit` twice, so Grade 2 ribbons read "Sale price" and inches-and-cm read "Price of 1". The Lower Trail now keeps "Measure" / "Inches and cm".
- The camera rises with the bike and pulls back a little in the big jumps, so the high arc stays under the card (1366 and 390 looked). The delivery sparks go up above the roof (they sat on the house front and read as flames in Red Canyon).
- Checks: trail.js 6 ok, trail-monkey.js 2 ok, game-mistakes clean; driver plays R1, R2, R4, R5 at 1366/390: every surprise seen and heard, the big jumps over water, 0 page errors.
- Still open: art MOTO1 (the rider; stand-in bike picture), Chromebook FPS, a person's look and listen, wobbly cargo (MONDAY idea, not built).

## The ask (HoS words, MATH-FINISH-PROMPT 3)
"A motorcycle or something fun like that": a dirt-bike ride over a trail of jumps; before each jump he works out what the ride needs, and the bike flies, lands short or overshoots from his answer. Takes measurement, money and time (Market Street lessons), and Grades 6-8 ratio, rate, percent, expressions, equations.

## Decisions and why
- **C-GEO takes geo3, per3, area5, cgrid6, quad7** (its STATUS question): shapes, area and the grid stay in one game (The Valley Flight already flies a real grid); lanes stay narrow.
- Not taken: g3 time3, unit3, g4 unit5 (The Last Cable Car, C-MEAS, already serves them).
- Chapter 1 = the lowest grade first (Grade 2 Market Street): R1 len1 inches, R2 len2 centimeters and how much longer, R3 time1 clock to 5 minutes, R4 money1 count coins, R5 money2 change from a dollar (boss: the canyon).
- The move is the math: three ramps before each jump, each with a board (7 in / 8 in / 6 in; 3:20 / 3:04 / 4:20; 41¢ ...). The ramp he rides IS his answer (the bank's judge decides). Each wrong board is a real mistake from the lesson (ruler not at 0, counted the lines, read the minute number, hands swapped, counted coins not cents, gave the price as change). A smaller answer lands short in the sand pit, a bigger one overshoots into the bushes, so the jump shows which way he was off.
- Same skeleton as The River Run (G-WATER): game kit, stage money, the judge, review ropes, pressure every 3, daily 5 runs, calm switch, the same mistake twice opens the teaching for that mistake.

## Done (2026-12-21)
- `v2/app/games/trail/` chapter 1 "The Lower Trail" playable: R1 Ribbon Ridge (len1, inches), R2 Pine Hollow (len2, cm + how much longer + inch/cm), R3 Clock Tower Hill (time1), R4 Coin Creek (money1), R5 Red Canyon (money2, boss: the canyon jumps).
  - bank.js: 276 items from a fixed seed, no repeats, tiers h1-h3 (each run climbs); every wrong board a named lesson mistake (lines, early, empty, end, one, blue, add, unitless/unitmore/unitsame, num, swap, next, count, dimenickel, tens, drop, price, ten, stop) with a why line of 10 words or fewer and a teaching (help.js TEACH). The item on the page never holds which board is right.
  - world.js: 3D side-view trail (three.js): hills, pines, rocks, far peaks, the painted hills strip; a gate, plank ramp, sand pit and landing at each jump; right lands clean, smaller lands short in the sand, bigger overshoots (bank judge `land`). Moods per level; the red canyon wall on R5.
  - game.js: river skeleton: review items from earlier levels, missed jump back 2 later + one like it 5 later, pressure every 3 (bike creeps to the ramp, rides faster) after 4 of the first 5, calm ride, 5 rides a day, gear (tires, horn, flag), trick names on fast right jumps, payoff + end card, `?lv=` / `?from=lesson` with "Back to the lesson". Same mistake twice: `GKIT.sameTwice(slip, ...)` (F4), fallback = the teaching for that mistake. Second job (FOCUS): after a right jump a flag with the answer by another name (0 to 7, 20 after 3, coins in words) or a look-alike; hop to grab only the same one.
  - Money only from the stage (S.right / S.wrong).
- `docs/v2-all/program/game-mistakes.js trail`: clean. `v2/tests/trail.js` (bank + 1366 run with the same mistake twice + 390), `v2/tests/trail-monkey.js` (random tapping).
- Looked at 1366x768 and 390x844: title, map, waiting at the gate, in the air, landing, miss bar, the teaching card. Phone: camera fixed so the bike is on screen.
- Picture order MOTO1 (11 pictures) emailed 2026-12-21 (`docs/art-orders/MOTO1.md`).

## Review 1 (`docs/v2-gallery/reviews/trail-rev1.json`): NOT DONE. 0 wrong of 276. Ingredients 3,3,3,2,3,4,3,3,4,4,3; pairs len1 4, len2 3, time1 4, money1 4, money2 4
Fixed after it (2026-12-21): "early" board never equals the ribbon's start; no next-hour board at 5-25 minutes past; change line "You counted one
ten too many."; boards and voice say inches / centimeters; R2 to 22 cm; the ruler shows only a little past the ribbon (readable at 390);
R5 prices 21-98 (the lesson's range); flags "from 2 to 9", "45 minutes after 7"; no "fuel box"; TEACH.num/next at most 12 words; every
level ends on the big jumps (faster, boss music; the canyon on R5); hit-stop and camera kick on a clean landing; trick word under the bike on a phone.

## Next step (exact)
1. DONE 2026-12-21 02:35: `node v2/tests/trail.js` all 5 pass (bank, same mistake twice, full run to the end card at 1366, 390); `MONKEY_MS=60000 node v2/tests/trail-monkey.js` 0 page errors both sizes. After that: the ruler crop moved into the bank (the "empty part" board always matches the ruler shown; caught by looking at 390) and the card stacks on a phone so the ruler gets the full width (bank recheck: 0 bad, game-mistakes clean; the full page test not re-run after this last change).
2. Still open from review 1 (each ingredient to 4): story visible during the run (the hilltop town nearer per jump, families at the landings); movement (people cheering at landings, the creek on R4); one new trail feature per level (ingredient 7: log ramp, creek splash, clock tower, canyon); a painted trail map (waits MOTO1 item 9; until then draw the stops on the map card bigger); use shared `v2/app/stage/focus.js` for the pressure if it fits; coin/change flags shorter (coin pictures instead of words).
3. Fresh re-review (rev2); then half.js lines: g2-math len1 len2 time1 money1 money2 -> game 'trail', lv R1..R5 (now Market Street, half.js lines ~603-607).
4. Lesson side (L-23 seat owns g2 lessons): ask L-23 to add `reteachFor` for this game's mistake keys (lines, early, empty, end, one, blue, add, unitless, unitmore, unitsame, num, swap, next, count, dimenickel, tens, drop, price, ten, stop) when they rebuild len1/len2/time1/money1/money2; until then the send-back gets the lesson's own reteach.
5. When MOTO1 arrives: catalog rows, swap the stand-ins (world.js bike texture, game.js PIC).
6. Chapter 2: Grades 6-8 ratio, rate, percent, then expressions and equations.

## MONDAY sprint upgrade (session_013qbMrgsQxV7v9WjPFqTwpi, took the seat 2026-12-22 06:10 UTC; lock `claude/claim-g-moto`, work branch `claude/intelligent-ramanujan-lnvfg1`)
The ask (MONDAY.md START HERE, section 2, G-MOTO): "climb, real ramp and setup decisions, the creek, the family delivery; for older boys, ratio / rate / percent or distance / speed choices that are real math." One playable before/after first, then reuse the GFX-KIT kit when it lands; not a rewrite.

Done (2026-12-22):
- **Climb:** the whole trail climbs (`world.js` `rise(x)`, CL 0.05; every height rides on it, camera, sky strip and canyon wall follow).
- **Progress he can see:** a hilltop town (houses and a shul on a green hill) starts at the right edge and comes nearer with every jump (`W.progress(asked / 10)`); it stays visible behind the end card.
- **The family delivery:** a family's house beside every landing; a right landing throws the Shabbos box from the basket to the door, a small burst, and their windows light up. Counted on the jump tag ("boxes home: 3") and on the end card. Extra practice jumps ("one more like it") deliver nothing, so the count never passes the jumps.
- **The creek:** Coin Creek (R4) has water in every gap; a short jump splashes into it. **Ribbon Ridge** (R1) has ribbons on its gates.
- **Bursts that mean something:** sparks over the bike at 3, 6 and 10 in a row and when all the big jumps are made (pooled, 120 at most; none with reduced motion).
- **Chapter 2, The High Trail (Grades 6 and 7), 172 items:** H1 Ratio Ridge (g6 ratio7: ratio table, price of 1, map scale), H2 Speed Switchbacks (g7 prop8: miles in 1 hour, from 0.5 hour, the bottles proportion, how far at that speed), H3 Percent Pass (g6 pct7: percent of, sale price, 6% tax), H4 The Summit (g7 pct8: percent of change, up and down). Each wrong ramp is the lesson's head-on mistake (added in a ratio table; $1 more per item; 25% off is $25 off; divided by the new number; forgot the sign), with its own teaching. Pictures: ratio table, map scale, the percent bar cut in equal parts showing percents only, start and new bars. Map has a chapter switch; each chapter opens at its own first level; reviews come only from the same chapter. Gear for chapter 2: the headlamp (H2), the summit bell (H4).
  - Decision: these 4 lessons keep sending their game half to The Sky Bridges (half.js unchanged); the High Trail is their replay ride. **HOS QUESTION:** should g6 ratio7/pct7 and g7 prop8/pct8 send their game half to the High Trail instead of The Sky Bridges?
- Checked: every chapter 2 answer recomputed from the problem text by a separate script (172 of 172 right, no wrong board equal to the right one); bank check clean (448 items, 9 levels); `game-mistakes.js trail` clean; `v2/tests/trail.js` now also rides 3 jumps of H4 at 390x844.
- Looked at (test browser, simulated): R4 creek and house at 1366; the town at 1366; the box in flight at 390; H1, H3 at 1366; H4 at 390 (a wrong ramp shows "60 is the change. Divide it by the start."); the chapter map at both sizes; the end card ("Shabbos boxes you brought home").
- Not measured: frames per second on a real Chromebook (the test browser draws 3D in software). Added cost: 3 landing houses (5 meshes each), the town (about 40 small meshes), one points system.

- **RULES 17 kept:** the houses, the hilltop town and the shul are the shared library models `game-house-2` / `game-shul-2`; the box in flight is `game-crate-chute-2` with its chute hidden; the town hill wears the meadow picture. Code adds only light (a warm glow on a delivered house), water and particles. The gate ribbons I first drew in code were taken out.
- **On the shared GFX kit** (`v2/app/stage/gfx-kit.js`): adaptive quality 2/1/0 (key `trail`; `?q=` forces one), the frame meter (`W.meter()`, also in `__trail.state().meter`), and the kit's one pooled particle system for dust, creek splash, sparks and the milestone fireworks (my own two particle systems removed). Test browser (software drawing): 14 fps, settles at quality 0; a real Chromebook number is still to take.

Next step (exact):
1. Fresh review of chapter 2 by another seat (rev2 for the whole game), file `docs/v2-gallery/reviews/trail-rev2.json`.
2. Done 12-22 (kit quality, meter, effects). Left: the kit's chaseCam does not fit a side view, so the trail keeps its own camera.
3. Ramp setup decisions for chapter 2 (choose the speed from the rate before the jump) once the review agrees the board move reads well for older boys.
4. A real Chromebook play: FPS, his answer pace against paper, idle gaps.

## Open problems
- Graphics are stand-ins (a bicycle cut-out, the Emek photo) until MOTO1: graphics will score under 4 until then.
- On a phone a long cm ribbon (ruler to about 20) still has small numbers.
- No "surprise" per level yet (GREAT-GAMES 7).
- Swiftshader (the test browser) runs the 3D slowly: a full run takes minutes in the test; on a real device it is about 1.5 minutes.


## Note from session_01CJTs1dWh2xQj9JWjiAMBQE (2026-12-23 01:40 UTC): a parallel Trail pass, NOT merged
I held G-MOTO from 14:20 UTC; my session stalled, and the seat passed on (17:10, then 20:35 GAME LOOP FIRST). My pass is on `claude/relaxed-planck-76rgf1` at dd2bdec04 (world.js and game.js). It overlaps this seat's later work (surprises, the crossing, the end-card streak), so I did not merge it. Two pieces that are not in v2-all, for the seat owner to take or leave:
- **Wobbly cargo:** the library crate on the basket wobbles with the ride and under pressure, tumbles out on a miss, bounces or splashes, and hops back (`cargoFrame`, `cargoTumble`, `cargoBack`).
- **Sunset over the big jumps:** the sky goes toward sunset with each big jump; it moves only on a jump, never on a clock (`W.dusk`, `duskFrame`).
Checked there (SwiftShader only): `v2/tests/trail.js` 6 ok, 0 fail; no page errors at R1 1366, R3 390, R5 1366.
