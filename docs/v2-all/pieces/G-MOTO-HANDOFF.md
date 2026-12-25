# G-MOTO HANDOFF: The Trail Riders, the dirt-bike trail (MATH-FINISH-PROMPT seat G-MOTO)

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

Session session_018i8rBvkeQBGb82E91rDnAE took the seat over 2026-12-21 01:55 UTC (claimed 2026-12-20 16:47 by session_01Ub8m74rdbD4AdrvAk2kRrp, no work after). Lock `claude/claim-math-finish-G-MOTO`; working branch `claude/fervent-lovelace-iunwrt`, merged into `claude/v2-all` after each step.

## 2026-12-25 UTC: G-MOTO DEPTH, the High Trail stops (session_01RanvkmNQFv2F4bBDimMPvS; lock `claude/claim-g-moto-4`; work branch `claude/clever-ptolemy-mkkphy`)
**The ask (Meir via COORD, 12-25):** "go all out now using motion, 3D, polished sound and real gameplay ... verify the actual level/skill before choosing ratio vs measurement. Use genuine route/cargo decisions and natural animation, order exact audio cues for shared sound lane; no static quiz, no deploy."

**Level and skill, checked first.** No lesson routes to Trail today: the Grade 2 lessons (len1, len2, time1, money1, money2) go to `market` (Market Street, being built now) and ratio7 / prop8 / pct7 / pct8 go to `sky-bridges`, both in `v2/app/games/half.js` and in the lesson pages. So the depth is on the High Trail (H1 ratio, H2 unit rate, H3 percent of, H4 percent of change, Grades 6-7), where it does not repeat Market Street's Grade 2 measurement. The routing question stays COORD's (the older HOS QUESTION below asks the same).

**What a boy does now (two new skill actions, both real cargo and route decisions; no list to pick from):**
1. **LOAD THE TRAILER** (before the first jump, Zaidy's yard). The words give the level's own problem ("For every 4 sacks of sugar, load 5 sacks of flour. The bakery wants 8 sacks of sugar. Load the flour."). He holds **Hold to load** (or Space): the crates drop one by one onto a wooden trailer hitched behind the bike (3D, library models game-plank-2 and the crate from game-crate-chute-2), each with a thump and a dust puff; −1 (or ↓) takes one off; **Hitch up** (or Enter) is his answer. Nothing counts until he hitches up; an empty hitch-up counts nothing.
2. **FUEL UP** (half way, at a hut, library game-house-2). The bike stops; "The bike rode 24 km on 3 liters. The next hut is 64 km away. Pump the liters." He holds **Hold to pump**; a gauge fills; **Cap the tank**.
- Each stop is 2 of his 10 (the run is load, 4 jumps, fuel, 4 jumps). H1-H4 each have both; R1-R5 (Grade 2) have none.

**Three mission states that change the ride (catalog 038 resource management, 047 recovery):** right load and fuel: a burst and a clean ride. **Too many** (sacks or liters): the bike is heavy (slower for the next 2 jumps) and, for the trailer, the top crate flies off at the next landing ("Too heavy! A sack fell off."). **Too few sacks:** at the next right jump one family gets none (no box delivered). **Too little fuel:** after the next jump the engine sputters (speed held low, grey smoke, "Out of fuel!"). The answer is never forced right: the miss card says why and the number ("Too many crates. It was 10."), the card shows every step, and the stop comes back 2 later with new numbers (not paid twice). The same slip twice sends him to the lesson (GKIT.sameTwice), like a wrong jump. Named slips: ratio: added / ratio: same as sugar / rate: same families / rate: km for 1 liter / percent: used the percent / change: only the change / change: wrong way, else load or fuel: too many / too few; all kept in P.slips for the teacher.
- How to do it before he answers shows every step but the last ("Now you work out the last step.") and marks the stop helped (no turbo credit).

**Motion (catalog 015, 026):** the trailer rides on a spring behind the bike: it follows the slope, bounces on landings, the crates jiggle with the bounce, a falling crate tumbles off backward and bounces on the dirt; new crates drop in from above. Sputter smoke while out of fuel.

**Sound (catalog 042, 044):** placeholders from the library play today (step = sack, water = pump, click = take off, lever = hitch / cap, stone-1 = crate falls). The exact cues are ordered for the shared sound lane: `docs/art-orders/SOUND-TRAIL-1.md` (11 cues: moto idle loop, rev, sputter, pump loop, fuel cap, sack drop, sack lift, trailer creak, crate fall, hitch clank, dirt landing; CC0 only, mono, under 30 KB). No audio was generated.

**Catalog features in this pass:** 002 (the right number hitches the real trailer, no cutaway), 005-like (he measures out the load himself), 015, 026, 036 (cargo delivered to families), 038, 042/044 (ordered), 047.

**Files:** `v2/app/games/trail/stops.js` (new: every item listed in full, the judge, the steps), `game.js` (stopRun / stopHow / stopDone / carry; pickRun puts the stops in; speedNow heavy; keys at a stop), `world.js` (trailer, hut, halt, rollOn, sputter), `trail.css` (the stop panel), `index.html` (loads stops.js); test `v2/tests/trail.js`.

**Tests (`node v2/tests/trail.js`; emulated headless Chromium with software GL, not a person and not a Chromebook):** 28 ok on the full run before the last edit; the only fail was "no fork came up" on the new H2 1366 play with 2 jumps (with the load stop first, the fork comes after the 2nd right jump, and a surprise can take it), so that play now has 3 jumps. A rerun then found two real things, both fixed: (a) when the answer was 20 the trailer was already full (capacity 20), so he could not over-load and "The trailer is full" gave the answer away: the trailer and the pump now go to 24 (`TRAILSTOPS.CAP`; the test checks every answer + 2 fits); (b) the stops shifted the fork's every-other-jump rhythm: the fork now counts jumps only (`R.stopsN`). Rerun of both stop plays after the fixes (H4 390 touch, H2 1366 keys): 16 ok, 0 fails, the fork in both. New checks: all 298 stop items recomputed from their words (whole numbers 2-20, one more and one fewer each a named miss with a WHY of 10 words or fewer, sentences of 12 words or fewer); 390 H4 by touch taps: an empty Hitch up counts nothing; 2 too many is a miss with its slip, the bike heavy, the stop back; the over-loaded trailer loses a sack at the next jump; the stop that comes back counts nothing; Ride/Hop pads 44 px+ once he rides on. 1366 H2 by keys: Space held loads, Enter twice counts once. **Mutations, each caught:** an empty Hitch up allowed ("empty hitch-up counted"); no sack falling off ("over-loaded trailer has 6 after the next jump"); the judge taking an answer 2 off (stop item check and the H4 too-many check both fail). `node docs/v2-all/program/game-mistakes.js trail`: clean.
Whole runs with a driver (`sr.js` in the session scratchpad): H2 1366, over-load then the stop back under-loaded, then fuel right: 8 jumps + 3 stops to the end card in 249 s, 0 page errors; the hints show "Too heavy! A sack fell off." and "One family got no potatoes. Too few were loaded."; slips kept: H2:load: too many, H2:load: too few.

**Later the same day (on top of `0af934848`):** the H3 fuel stop's pump and gauge stop at the tank's own size ("The tank holds 10 liters" now fills at 10, not 24; every answer is at most 90% of the tank, checked for all items). Phone look at the fuel stop: hut, loaded trailer and bike in view; H3 390 touch whole run 8 jumps + 2 stops to the end card, 0 page errors. Stop plays after the change: 16 ok, 0 fails.

**Not done / waits:** the real sounds (SOUND-TRAIL-1, shared sound lane); Chromebook frame rate (Dot; emulated headless numbers mean nothing); a fresh reviewer (REV-G-MOTO-DEPTH). Next step for the seat: once the sounds land, swap the placeholder names (listed in the order) and add the idle/pump loops.

## 2026-12-24 05:25 UTC: GAMES 2.0 pass, session_01T5wrcioM3B3xQJACpttZ34 (took over, two-hour rule; work branch `claude/optimistic-mendel-5bk2z4`)

| Field | Value |
|---|---|
| Seat / session | G-MOTO / session_01T5wrcioM3B3xQJACpttZ34 |
| Lock branch | `claude/claim-g-moto-3` |
| Base commit of `claude/v2-all` | c3a14314a |
| HoS ask, his words | "Design genuinely good games from the ground up using what's good from the last edition" + Dec 23 universal features (Pause, banked turbo he fires) + "Each new skill level must introduce at least one visible and meaningful change" |
| Files I own | `v2/app/games/trail/*` (new: `fork.js`), `v2/tests/trail.js` |
| Shared files NOT edited | `stage/stage.js`, `stage/game-kit.js`, `stage/gfx-kit.js`, `games/half.js` |

**The loop (1 page).** First 30 s: Zaidy's line, he holds Ride, the first ramp boards come up as he rides, he taps the right board, the bike flies the gap and the family's box lands at their door. 5-minute run: 10 jumps that climb plain -> hardest, rocks to hop between them (from Pine Hollow on), a fork after every other right jump (Clock Tower Hill on), flags (a look-alike to skip), one animal surprise, the big jumps over water at the end, a payoff on Dot's painted map. Milestones: 5 unaided right in a row banks a turbo he fires himself; gear per level (tires, horn, headlamp, bell); stars per level; 2 chapters (Lower Trail Grade 2, High Trail Grades 6-7).

**Year-long levels: what changes from level to level (not only the questions).**
| Level | Skill (half.js / lesson) | Ride | New this level | Second job |
|---|---|---|---|---|
| R1 Ribbon Ridge (new learner) | len1 inches | learn to ride and jump | no rocks: ride + ramp only | flags |
| R2 Pine Hollow | len2 cm | rocks arrive (hop or bump) | rocks | flags |
| R3 Clock Tower Hill (growing) | time1 | rocks | THE FORK: which time is earlier | fork + flags |
| R4 Coin Creek | money1 | creek in every gap (short = splash) | fork: which pile is more money | fork + flags |
| R5 Red Canyon | money2 | the canyon (boss) | fork: which buy gives more change from $1 | fork + flags |
| H1 Ratio Ridge (fluent/older) | g6 ratio7 | rocks | fork: which is the better buy | fork + flags |
| H2 Speed Switchbacks | g7 prop8 | rocks | fork: which rider is faster (miles in hours) | fork + flags |
| H3 Percent Pass | g6 pct7 | rocks | fork: which is more (percent of) | fork + flags |
| H4 The Summit | g7 pct8 | summit jumps | fork: which went up by more percent | fork + flags |
Every fork answer is worked out in `fork.js` from whole numbers and recomputed from the sign words in `v2/tests/trail.js` (2,800 pairs, 0 wrong; the right sign left/right about 50/50). The right sign = a shortcut (a free fire-trail burst); the other = "the long way round" (a slow, bumpy stretch, never a fall) with one line why. No money, no mastery: a second job on a skill the lesson taught. No clock: he can stop and read.

**Done (2026-12-24):**
- **MOTO1 art in v2-all** (from `claude/adoring-dirac-sgkwzr` 901fd1c9, game.js + world.js file-exact): rider side/air/sand, title, opening 1-3, map, Zaidy; the bike no longer starts inside a house.
- **Look SHOULDs fixed:** payoffs are Dot's painted trail map, a close look at the stretch he just rode (R5/H4: opening 1), no valley photo; the stock pictures are gone from the game. At 390 the ramp boards clear at 380 ms (was 700) so they do not sit over the bike. The 2-line jump tag: the coin price-tag style `.tr-tag` was also styling the HUD tag (34 px); now scoped to `.tr-buy .tr-tag`, and a phone gets "Jump 3/10 · boxes 1".
- **Pause / Take a break:** a Pause button (top left; on a phone under the HUD), P, or leaving the tab. The bike, the box in flight, the animal, the sparks and the hint clocks stop, nothing draws (a still picture), a cover hides the question; Keep going or Escape goes on from the same spot; the break is not counted as think time.
- **Turbo, banked and fired by him:** 5 right in a row with no How to do it banks one (at most 2); T or the orange Turbo button fires it on the trail between jumps: about 2.5 s nearly twice as fast, a fire trail, a rock in the way is smashed. It ends as the boards come up (never into his thinking time) and never touches the judge, money or mastery. End card: "Turbos you fired: n", "Shortcuts you found: n of m".
- **Checks:** `node v2/tests/trail.js` 18 ok, 0 fails (adds: fork answers, fork picked at R4 1366, Pause and resume at 390 H4 and 1366 R4, turbo button + T fires); `game-mistakes.js trail` clean (448 items); `v2/perf/game-accept.js` on R4, **baseline (v2-all c3a14314a): FAIL pause at 390 and 1366; after: no FAIL at either size** (idle 30 s gains 0, question stays up 6/6, 0 page errors). Its headless fps (baseline 35/10, after 33-60) is NOT a speed result: after this change the paused stretch draws nothing, which raises that number.
- Looked at (emulated Chromium, scale 1, NOT a person, NOT a Chromebook): the fork at 1366 (R4) and 390 (H4, docked under the card), the waiting gate at 390, the payoff and end card at 1366.

**Exact next step:** a fresh look by another seat at R1, R4 and H2 (the 3 representative levels) at 1366 and 390 with keys and touch: the fork's sign words, the turbo feel, Pause mid-question; then a person on a real Chromebook (frame rate, touch-hold on Ride). Then: SHOULD more prompt variety inside R1 (the not-at-0 ribbon more often).
**Waiting on:** nothing to keep building. Not built: a rival rider in the world (needs a second rider cut-out: art order to Dot if the reviewer wants it); Arena abilities (ARENA-RACE seat owns them).
**HOS QUESTION (kept from 12-22):** should g6 ratio7/pct7 and g7 prop8/pct8 send their game half to the High Trail instead of The Sky Bridges?

## 2026-12-23 14:25-14:45 UTC: fresh look + next fixes, session_01T5wrcnX8aQPP8sfW8K16vv (built none of The Trail before)
Played R1 as a boy at 1366x768 and 390x844 (emulated Chromium, not a Chromebook; headless software rendering ran about 8 fps, not a speed result).
- **FOUND: Dot's MOTO1 kit has been in `art/` since 12-21 but was never placed** (the rows above said "waits on MOTO1 art"). **Placed:** the rider is now `moto-rider-side` riding, `moto-rider-air` in the air, `moto-rider-sand` nose-down in the pit on a short landing (world.js `riderT`, `st.sand`); title `moto-title`; opening scenes `moto-open-1/2/3` (scene 3 no longer stacks a second rider over a picture that has him); map `moto-map`; Zaidy `moto-zaidy` on cards and payoff. Still stand-ins: the R5/H4 payoff (`moto-pay-c1` was never delivered) and `moto-gate` is not used (the 3D log gate stays).
- **FOUND+FIXED: at the start the bike sat hidden inside a house**, and then beside an orange square: the 3 recycled jump slots kept their house and unshaped ramp strips at the origin until their first jump. They stay hidden until placed.
- Checks: trail.js FAILS 0 (9 ok), trail-monkey FAILS 0 (2 ok), game-mistakes trail clean (448 items); my play script R1 at 1366 and 390 with a miss each, 0 page errors, nothing wider than the screen.
- **Open:** a look by another seat at the placed art; a person on a real Chromebook (frame rate, touch-hold); every R1 jump asks the same "How long is the ribbon?" (ribbon always from 0 in the jumps I saw; the not-at-0 mistake boards exist): a SHOULD for the owner, more variety of prompt per level.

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

### REV-G-MOTO-DEPTH SHOULDs (on top of `0af934848`, which passed)
- SHOULD-1: on H3 the trailer and the tank hold exactly the stated size (`cap: x.n[0]`), so filling to the top is never the answer; the test checks it.
- SHOULD-2: the pill reads "Stop n of 10" at a stop and "Jump n of 10" otherwise.
- SHOULD-3: the H4 flags carry their sign ("up 18 of 60" / "down 6 of 40").
- Sounds stay placeholders until the cues in `docs/art-orders/SOUND-TRAIL-1.md` are approved.
- Checked (emulated Chromium only): trail bank, fork, stops all ok; H4 390 and H2 1366 stop plays ok, 0 page errors; game-mistakes trail clean.
