# HANDOFF: The Downhill Run, YEAR-LONG LEVELS, seat G-CART (session_01RanvkmNQFv2F4bBDimMPvS), 2026-12-24

Took over 03:15 UTC (no focus-cart commit since 12-23 02:43; two-hour rule). Ask (Meir 12-23 6:40-6:41 PM, GAMES-2-REBUILD.md last
section): every level gets ONE real change that uses the skill, academic and adventure both; not a reskin, not only new questions.

## The level map (half.js -> level -> loop -> the change -> transfer -> next)
| half.js lesson | skill | level | the change he meets (forms.js LEVELS, levelAsk) | wrong gates are | starts on |
|---|---|---|---|---|---|
| g3-math/times1 | MATH.OPS.L04.04 | T1 times 0, 1, 2, 5, 10 (new learner) | **skip**: "Count by 5: 5, 10, 15, ... What comes next?" | one or two steps short or too far | Pine Pass (course 1) |
| g3-math/times2 | MATH.OPS.L04.05 | T2 times 3, 4, 6 (growing) | **dbl**: "3 × 7 = 21. 6 × 7 = ?" (double the fact he knows; 3 = 2 groups and one more) | forgot to double, one group too many or short | Eagle Ridge (2) |
| g3-math/times3 | MATH.OPS.L04.06 | T3 times 7, 8, 9 (growing) | **near**: "10 × 8 = 80. 9 × 8 = ?", "4 × 8 = 32. 8 × 8 = ?", "5 × 8 = 40. 7 × 8 = ?" (the lesson's way) | took away 1 not one 8, added 4 not doubled, one group off | Canyon Drop (3) |
| g3-math/times4 | MATH.OPS.L04.01 | T4 every fact (fluent, older) | **more**: "6 × 7 = 42. 7 × 7 = ?" (one more group) | added 1, added the other number, no group or two groups added | Summit Sprint (5) |

- Loop unchanged (steer, speed, jump; fly through the answer's portal; right = boost, wrong = skid and the way). The level gate comes
  from the first race (weight 3 of 10 at warm-up, 4 after) beside fact, story, miss and make; each wrong gate's line names the slip.
- Transfer: the plain fact comes back 3 gates later (as before), so the way he used turns into the fact he knows.
- Next: 9 right opens the next course (as before); the start card names the level's mission in one line.
- Tests: `node v2/tests/focus-run.js` now also asks every level's own gate over every fact: one right gate, the judge agrees, no lane
  or size tell (20-47%), and the level gate is in the first race: 3 ok.

## Part 2 (same seat, 2026-12-24): each level changes the RACE, not only the gate (run.js LPLAY)
| level | the race change, driven by the skill | mission (start card, top-left line, end card) |
|---|---|---|
| T1 count by 2, 5, 10 | THE SUPPLY RUN: each right gate loads its answer of cones (equal groups) onto his craft; a live "Cones: 35 of 120" meter | Deliver 120 cones |
| T2 double (3, 4, 6) | THE TWINS: Max and Eli race side by side at one pace; a right double gate slows BOTH twins ("Double! Both twins slow down.") | Pass both twins |
| T3 7, 8, 9 | THE ROCKSLIDE: 1.7 times the rock fields on Canyon Drop; a right gate built from a fact he knows clears the next rock field (spray, rocks gone, no bump) | Hit 1 rock or fewer |
| T4 every fact | SAM THE CHAMP: a faster rival (pace 1.09) who pushes hard when he is close behind; a third turbo tank (earned ability) | Beat Sam the Champ |

Universal fixes (GAMES-2-REBUILD universal features, 2:46-2:47 PM), in this game's own code (the shared loop's pedals are flight-only):
- **Turbo he saves and fires:** no automatic surge after a right answer (`noAutoBoost`); 2 first-try gates in a row save one (tank of 2,
  3 at T4); T, Enter or number-pad + (or the Turbo pad) fires it; a fired turbo waits while a gate is near (loop's `turbo.safe`, 70 m), so
  it never eats his reading time; Turbo twice = DOUBLE TURBO. Meter top right.
- **Space = gas (held), B = brake**, J = jump (and a tap in the middle of the road), arrows still steer and ↑ ↓ still work; touch pads
  Brake, Turbo, Gas. On a phone the pads sit in a row under the answer tiles (a tap on an answer never lands on Gas).
- **Pause:** the ⏸ button in the top bar, P or Escape: everything stops (race, rivals, voice, the day's clock); Go on resumes from exactly
  there (the feedback timer shifts too); "Skip this question" leaves it unattempted and it comes back 2 gates later.
- **Rank by racing:** a rival far ahead no longer eases off for him (was a passive catch-up); a gate he never steered to or tapped is
  no answer: no pay, no rank help, it comes back ("Steer or tap to choose."). The idle count is `__run.G.idle`.
- Tests: `node v2/tests/focus-run.js`: the gates (every level's own gate over every fact, no lane or size tell) and, at 1366 and 390
  calm, right pays with no surge, Space gas, B brake, T fires a saved turbo, P pauses with the craft not moving and resumes: 3 ok.

## Part 3 (same seat, 2026-12-24): each level's race feels like its skill (feel.js, library art only)
| Level | Skill | What is different on the road | Skill link |
|---|---|---|---|
| T1 | count by 2s, 5s, 10s | rows of 3 crystals (art/models/game-crystal.glb) in one lane between gates; the count pops up as he grabs them (5, 10, 15) | each row counts by 2, 5 or 10; goal 200 crystals (crystals + right gate answers) |
| T2 | doubles | name tags over Max and Eli | a right double gate slows both twins (part 2) |
| T3 | from 10, 5 or 4 rows | real rocks (loop model game-rock-2, not road posts), steeper hills; each rock field falls onto the road ahead ("Rockslide ahead!") | a right near-fact gate clears the next field (part 2) |
| T4 | one more group | a gold "Sam the Champ" tag; racing close behind Sam for 1.6 s fills one turbo (once in 10 s) | a right "one more group" gate gives one more turbo |
Mission bar moved to 100 px at 1366 (it sat over the top-left message). Unchanged: Space gas, B brake, saved turbo (T), exact Pause, no credit for an untouched gate.
Checks: `node v2/tests/focus-run.js` 3 ok; bot (emulated Chromium, not hardware) T1 1366: 66 crystals, 9-12 grabbed without aiming, meter counts; T3 1366: 22-24 fields fell in 35-40 s, 1-2 cleared, no errors; T4 390: Sam tag seen. Not yet: a person, sound on real play, Chromebook FPS with the crystals and falling rocks.

### Independent play (fresh Claude reviewer, not the builder; emulated headless Chromium, not a person or hardware), 2026-12-24
Feel: T2 4, T1 3, T3 3, T4 3. Pause, turbo (saved after 2 right, fired by T), Space gas, wrong reveal and comeback worked; no page errors.
Its findings, fixed in the same pass:
- T3: no rockslide seen (a right "near" gate cleared rocks only 25-170 m ahead). Now it clears the next rock field ahead, however far; bot run at 390: 2 cleared in 45 s.
- T3/T1: the level's own gate was rare (about 30%). Now it is weighted one above plain facts (about half the gates), so the mission always ties to the skill.
- T4: Sam was hard to see. The mission bar now reads "Sam the Champ: N m ahead" / "You lead Sam by N m!" every second.
- Phone: the mission bar touched the answers (raised to 166 px), and "Turbo saved!" ran off the screen (it now wraps).
- Test: the wrong-gate step now keeps its lane through curves and always presses a key (the idle rule rightly refuses an untouched gate).
- Words: "That is 11 steps. Too many." and "One 4 short" rewritten plainly ("You counted 8 times. Stop at 7: 35." / "Double 12 is 12 + 12 = 24.").
Still open from it: T1, T3 and T4 still feel close to each other; the idle line was not seen by the reviewer.

## Waiting on
- A person plays the 3 representative levels (T1, T2/T3, T4) before it counts (Meir); a fresh review by another seat; HOS LOOK.
- Not done here: section 2 adventure for each level (a new obstacle or rival move per level). The courses already change per level.

---

# HANDOFF: The Downhill Run, GAME LOOP FIRST, seat G-CART (session_015qUdtmpGrUMuMvnC96qe7r), 2026-12-23

Took over 02:00 UTC (quiet since 12-22 17:09, two-hour rule); lock `claude/claim-g-cart-2`, work branch `claude/vigilant-newton-uzx0a5` (merged into v2-all).
Ask (Meir, MONDAY section 3): "a real normal racing game, not a quiz with effects ... fit the skill into the choices (the route, the lane, the boost)".

## Done
- `index.html` + `run.js` + `run.css`: the race on the shared 3D race loop (`stage/race-loop.js`, `race-look.js`; COORD's Hover Run proof 4
  in `lab/race4`, which Meir played, brought into the real game). He flies the whole race: hold left/right (anywhere on the road), Up
  faster, Down slower (more time to think), Space jumps rocks; touch: hold a side, or TAP an answer at the bottom and the craft flies to
  that lane and holds it to the gate (his own left/right takes over). The portal he flies through is his answer: right = boost (he
  passes rivals), wrong = skid, the right portal lights, the card shows the fact, the look-alike's reason and the lesson's way; the fact
  comes back 3 gates later as a plain fact. Nothing stops the race; the next card waits until the last answer was readable (1.3 s
  right, 3.2 s wrong) and its portals are still far ahead.
- `forms.js` (CARTFORMS): four gate kinds over the same facts and judge: the fact, a story (8 words or fewer a sentence), the missing
  number (7 × ? = 56), which fact makes 56 (look-alike facts share no tell). They open in order (first race: facts and a story; then
  all four, more turned-around kinds at higher pressure); never the same kind 3 times running. The right gate's lane and its place
  (smallest/middle/biggest) are dealt first, so neither is a tell (20-47% each; facts of 0 and 1 aside).
- 5 courses (Pine Pass, Eagle Ridge, Canyon Drop, Ice Bends, Summit Sprint): seeded bends, drops, ice shortcuts on the inside of bends,
  rock fields with an open line; 9 right opens the next course (kept per level); "Race again" goes straight in (no start card).
- Rewards and story: NITRO on 3 first-try gates in a row (boost 3.2 + fireworks), rival quips when passing (never about a mistake), a
  goat by the road on some courses (library kabc-pic-goat), harmless bonks, "3 gates to the finish!", "Final stretch!", photo finish,
  the Mountain Cup on a win (count kept). Stars come only from first-try right answers, never from the place.
- Kept from the old game: ?skill= / ?lv= level, FOCUS pressure (cruise speed 15-21.5 and look-alike closeness; warm-up 8 of 10), the
  15-minute day, How to do it (stuck, or the same fact missed twice: the race pauses), money jar (STAGE, server amounts), Calm,
  from=lesson hand-off. Rivals ease off / push when 70+ ahead / behind, so races stay close.
- `classic.html`: the old 2D run, unchanged: the BEFORE, and "Gates that wait for me" (steering off; a tap picks).
- `stage/race-loop.js`: a long answer on a portal panel (10 × 10) shrinks to fit (shared, small).
- Tests: `node v2/tests/focus-run.js` (gate kinds over every fact; keys, tap, right, wrong, fact comes back, card clear of the top
  bar, at 1366 and 390 Calm): 3 ok. `v2/tests/focus-cart.js` now plays classic.html.

## Before / after (playable)
- Before: `/games/focus-cart/classic.html?lv=T3` · After: `/games/focus-cart/index.html?lv=T3` (`&course=0..4`, `&calm=1`, `&fresh=1`).

## Next step (exact)
1. A fresh review by another seat (GREAT-GAMES + MONDAY section 2/3; re-solve the story and "which fact" gates).
2. Person look at 1366 and 390 on the board link once refreshed from v2-all; a real Chromebook FPS read (simulated here only).
3. Art: none needed (all library art: Dot's RACE-ART-1/2 hover craft, portals, panos, trophy). Optional: a rival voice per kart.

## Waiting on
- Fresh review; person look; Chromebook FPS.

---

# HANDOFF: The Downhill Run, seat G-CART (session_01MRZDZHk8im3V1Ht77Q2AZP), 2026-12-22

### G-CART after review 1 (2026-12-22, same seat)
- Review `docs/v2-gallery/reviews/g-cart-rev1.json` (0 wrong, ships); its 5 must-fix done (wobble not spin, none in Calm; no pass banner over the reason; one banner at a time; close-win words; plain jokes).
- Nice-to-haves done: the rolling rock (from race 2, and the last rock beat of race 1: a rock next to the gap rolls into it at 0.7 of the screen, "It's rolling! Steer again!"); rival karts fade to 45% during a rock beat so the rocks show on the phone; the rivals stay on screen at the photo finish (G.finShow); 2 × 0's look-alike says "Times 0 is always 0." (stage/focus.js waySlip, used only by this game).
- Fixed 15:39 UTC (1882e49a): the "N gates ahead" tags and the speech bubbles were cut off at the right edge by the road's tilt and zoom; they are now placed in screen space (`toRoad`/`onScreen`). The goat walks with the road and, on a phone, speaks while it is on the screen. Looked at 1366 (steering off) and 390.
- Speed (17:30 UTC): the road's 0.5 s CSS transition is off while the tilt is set (the tilt rewrites the transform every frame, so it was always mid-transition); when frames average over 30 ms for 150 race frames the world canvas drops a resolution step (screen, 1, 0.75; kept in localStorage `focus-cart-q`). Headless at CPU 4x: 14 -> 15 fps, and Calm (no tilt) 21 fps: the rest is the tilted full-screen layer in software drawing, which only a real Chromebook can measure.
- Also done: the karts start spread (Eli ahead, no kart covers his); the same rival calls out a pass at most once in 5 s.
- The goat (humor in the world): once a race (always in race 1, then half the time) a library goat (kabc-pic-goat) stands by the road at gate 7, bleats a cheer (sfx-animal-goats) while it is still ahead of him, and a rival answers ("Hi, goat! Bye, goat!").
- The stakes (review 1, story 3): The Mountain Cup. The opening says a win puts his name on the Cup; a win's payoff says "You won! Your name goes on the Cup!"; the end card shows the Cup (game-race-trophy) and "Your name is on the Cup!" when he won a race.
- Speed check (2026-12-22, CPU slowed 4x, headless software drawing, NOT a Chromebook): 1366 race 13 fps (p95 frame 100-117 ms), 390 race 28 fps; the version before this seat: 15 fps (p95 83 ms). A CPU profile of 15 s: about 14.4 s is the browser's own drawing ('(program)', software raster here), the game's JavaScript under 0.4 s in all; so the number is the container's missing graphics card, not the game code. Fixed anyway: the edge tags and rival fade no longer write to the page or measure it every frame. A real Chromebook run is still needed (PERF-HANDOFF).
- The jokes are heard (rev2, sound 3): rival quips and the goat are spoken with S.sayIdle, only when the voice is free; the next fact cancels them.
- Art order FOCUS-CART-2 sent 12-22 (docs/art-orders/FOCUS-CART-2.md): game-race-finish-2, the same boy as the red kart; when it arrives, point K.payoff and the end card at it.
- The Night Run is a set piece: the road goes dark, his headlight beam lights the road ahead (it flickers a little; steady in Calm), the rivals' lamps glow, the karts dim (the gate numbers stay bright); "The night run! Your headlight shows the way."
- Next (not done): recorded voices per rival (needs clips); a Chromebook frame-rate check.

HoS ask (MONDAY section 2, his words): "exciting, immersive, and replayable. Fast movement, academic decisions, humor, suspense,
age-appropriate danger. Satisfying victories." Lock `claude/claim-g-cart`; work branch `claude/jolly-mendel-kbidor`, merged into v2-all.

## Done (G-CART pass 1: humor, danger, suspense on the existing race; the math and the money untouched)
- **The hill:** the road and everything on it slopes down the mountain (3.5 deg, 6.5 on the "Steep drop!" stretches, half on a phone);
  the sky and far hills stay level, roadside pines stand upright on the sloped edge. Taps are mapped back through the tilt (`local`).
- **Danger between the facts:** after gates 3, 6 and 9, rocks (library `game-sky-rocks`) drop onto two lanes with a dust puff and roll
  at him; one lane is always open. No fact is on the screen then, and the race clock and the rivals wait (everyone is on the same rocks),
  so nothing runs while he thinks. A hit is a harmless tumble in a dust cloud (+0.6 s on his clock, never money, never a wrong answer);
  a clean pass is "Close one!" and a boost. Then the road kicks over a crest and the kart takes off (air, landing thump and dust).
- **Humor:** the three rivals talk in speech bubbles (QUIP in game.js): a funny line about himself when the boy passes him, a friendly
  dare when he passes the boy, a "Whoa! I am okay!" when a rival spins out on the rocks. Never a word about the boy's mistakes.
- **Suspense:** rivals out of view show as tags at the road's edge ("Sam > 2 gates ahead", "< Max"); a photo finish (white flash, "Photo
  finish! So close!") when a rival is within 0.7 s at the line; a win gets fireworks (sparks in the sky) and a fanfare before the payoff.
- **Light only, pooled:** one particle pool (at most 140): wheel dust (more on a boost), rock and landing puffs, fireworks.
- **Calm (reduced motion), steering off or speed off:** no rocks, no tilt, no fireworks, no flash; `?rocks=0` turns rocks off for a test.
- Checks: `node v2/tests/focus-cart.js` 7 ok (1366, 390, calm way); played whole races as a boy at 1366x768 and 390x844 (right, wrong,
  rocks dodged and hit), Calm, no page errors. Simulated frame rate (headless Chromium, NOT a Chromebook): 56 fps average, 95th
  percentile frame 33 ms.

## Next step (exact)
1. A fresh review by another seat (GREAT-GAMES ingredients + MONDAY section 2 humor/danger/suspense; check no line mocks a miss).
2. A real Chromebook FPS read (Dot): target 45+, never a steady 30.
3. A person look at 1366 and phone on the board link: https://tashbar-learning-v2--board-att1d7su.web.app/games/focus-cart/index.html

## Waiting on
- Fresh review (another seat); Chromebook FPS (Dot); the person look.

---

# HANDOFF: The Fruit Cart (row C-FOCUS), session_01RHWB46e2iEGSeWXz5Xef8t

Claim: lock branch `claude/claim-game-C-FOCUS`. Work lands on `claude/v2-all` (and `claude/jolly-ride-gd29hw`).

## Done
- `v2/app/stage/focus.js` (window.FOCUS): the shared focus-training parts for C-SKI and every later game: `lures` (real mistakes with a
  one-line reason, for ×, +, −, ÷), `pick` (as close as the pressure asks), `pressure` (warm-up 8 of 10, then every 4 answers up or down,
  `stuck` after 3 of 5 missed at the easiest step), `session` (15 minutes a day, ends by itself), `note`/`report`, `prefs` (steering, speed).
- `v2/app/games/focus-cart/`: bank.js (CARTBANK: levels T1-T4 = g3-math times1-4, Sky Bridges fact items, SKYBANK.judge), game.js, cart.css.
  Plays at 1366x768 and 390x844 (first look, scratch screenshots only).

## Also done (step 2)
- half.js: g3-math times1-4 open The Fruit Cart (was Sky Bridges); `focus-cart` in HALF.games. `node v2/tests/half.js`: the times lines pass;
  2 FAILs belong to other pieces (switch-yard A1 not in HALF.map for grammar/g3-66; g2-math/pv1 missed SHOW ME shows "Learn it again").
- `v2/tests/focus-cart.js` (bank, lures, pressure, words, page at 1366, 390 and the calm way): all ok.
- `docs/v2-all/program/game-mistakes.js` adapter: focus-cart 310 items clean.
- `docs/games/FOCUS-TRAINING.md` (brought into v2-all from main): money line fixed (HoS 2026-12-20), shared-code section.
- Card `docs/v2-all/pieces/focus-cart.md` with the checklist; STATUS.md B11; /all/ button.

## 2026-12-21 (later): real race art and rivals ("do it don't wait, make it actually exciting for boys")
- Art made now with the Canva image tool (no waiting for FOCUS-RACE-1, which is cancelled): his red kart, rival karts Max (green), Eli (yellow), Sam (blue), the race gate with a blank board for the number, the start line and finish line scenes, the trophy. All in `art/pics/game-race-*` with catalog rows; cut-outs made from white backgrounds (script idea: flood-fill the white from the edges).
- Three rival karts race him (`RIVALS` in game.js): his place shows live (1st-4th), "You passed Max!" / "Max passed you!", a starting grid, rubber-band so the race stays close; after a win they get 5% faster, after 4th 6% slower (localStorage `focus-race-rivals`).
- NITRO: 3 right in a row fills the meter; the next 2 gates come at him from closer, so he jumps ahead. A wrong gate empties it and spins the kart out.
- Finish by place: 1st = 3 stars and the trophy, 2nd = 2, else 1; the payoff is the finish-line picture. The see-through "Best" kart is gone (the rivals replace it); best time is still kept.
- Checks: v2/tests/focus-cart.js 7 ok; game-mistakes focus-cart clean; art-catalog --check 0 problems; played full races at 1366 and 390, no page errors.
- NEXT: a fresh review (GREAT-GAMES, incl. 11 "It teaches"; also the calm-screen rule vs. shake/streaks), then refresh the look page artifact.

## 2026-12-21: rebuilt as THE DOWNHILL RUN
- Builder: "this game seems very boring ... not what [older] boys would want to play"; "it doesn't need to be Jewish. it should be exciting".
  Decided with the builder: keep Grade 3 times facts and the lessons; make it a downhill race against his own best run.
- Done: 12-gate races, 3-2-1-GO, race clock, ahead/behind his best at every gate, his best run as a see-through kart (par pace before
  he has one), boost on a right gate (streaks, glow, road kick, shake), skid on a wrong one (time runs on), medals by time, new best kept
  per level, 5 courses (Pine Pass, Eagle Ridge with the eagle, Gold Rush with gold gates on any gate, Sunset Drop with the fading fact,
  Night Run with boss music). Everything else kept: look-alikes, pressure, Learn it, money for right answers only, calm way.
- WAITING FOR ART: order FOCUS-RACE-1 (docs/art-orders/FOCUS-RACE-1.md, emailed 2026-12-21): the kart sheet, gates with blank boards,
  a ramp, 3 opening scenes. Until then the racer is the Fruit Cart boy and the gates are dash-card boards; medals are CSS discs.
- Next: when FOCUS-RACE-1 arrives, swap BOX.walk/cheer/oops to the kart cells (boost/skid/jump), BOX.board to the gate cells, the
  opening to game-race-open-1..3; then a fresh review (the Fruit Cart reviews below no longer describe the game).

## Reviews so far (of The Fruit Cart, before the rebuild)
- Reviews 1-5 not ready; every fix is in (docs/v2-all/reviews/focus-cart.md). FOCUS-CART-1 art arrived and is in the game.
- **Review 6: READY** (every GREAT-GAMES ingredient 4, 11 a-f all 4, Words 4, Feel 4, FOCUS-TRAINING checklist 7/7, no wrong answers).
  Its non-blocking notes done after it: any fact with a 0 uses "Times 0 is always 0." (no "00" for 10 × 0), plainer "again" row line,
  first road says "Tap a lane to move the cart.". Not done: a second picture for the roadside friend (stand, then jump).

## Next step (exact)
1. Look page for the HoS: a private artifact copy of the game (https://claude.ai/artifact/WMhKPJ7sr2UdPDmUf3bUXK, owner shares it), because the
   claude/v2-all-look mirror (refreshed, step 7) times out in its test kit (the last 4 runs were cancelled at about 90 minutes), so #1479 posts no link. Tell the HoS:
   "The Fruit Cart is in the one spot: /all/ → The Fruit Cart."
2. What the HoS sends back is fixed in the next pass.
3. Going live: its own pull request to main (v2/ and art/ only) is opened only by a 2.0 seat allowed to (UPGRADE prompt says this
   seat never opens one to main); the BOARD.md C-FOCUS row on main still says "no money": fix it in that pull request.
4. Optional: a second friend picture (stand / jump on a right catch) for movement.

## Decisions
- Side view road with 3 lanes; the fact is one row of baskets; what is in his lane when the row reaches the cart is caught.
- Pressure knobs: speed, look-alikes (1 or 2), closeness (1-3), fact card fades at the top two steps. The skill never moves.
- Lessons' numbers: T2/T3 use the other factor 3-9 (review 1: 2 × 7 is a times2 fact, not times3).
- Money: the stage jar (server rates, PREVIEW), same as Sky Bridges.

## How to check
`V2_OUT=/tmp/site node v2/build.js`, serve it, open `/games/focus-cart/index.html?lv=T3&fresh=1` (`&skip=1` skips the story, `&ms=60000` a 1-minute session).

## Part 4: REV-G-CART MUSTs fixed (2026-12-24, session_01RanvkmNQFv2F4bBDimMPvS, the builder)
REV-G-CART (03, on `322053c6b`) found three MUSTs. Fixed in `run.js` only:
1. **T2 false "done" at 4th.** The mission was latched the moment he once passed both twins. Now it is judged at the finish (`twinsAhead() === 0`), the HUD says "Both twins behind you. Stay ahead to the finish!" / "One twin still ahead." and unlatches with "A twin passed you. Catch him!". Mission words: "Finish ahead of both twins." Probe: twins behind for 2.5 s (latched), then ahead to the finish: end card "Mission not yet ... You finished 4th!".
2. **T3 "hit 1 rock or fewer" could not be won** while steering to right answers. The mission is now the skill's own: every right answer clears the next rockslide (not only the level gate); "Clear 5 rockslides" (HUD "Rockslides cleared: N of 5"). Bot 1366 and 390: 11 right, cleared 11, mission done; rock hits still 6-8 but no longer decide the mission.
3. **T3 bank.** The level's own gate (near: 10, 5 or 4 rows) now opens the race and comes at least every third gate (not on comeback or review facts); review facts at most 2 a race and none in the first 3 gates (15%). Bot: T3 near gates 5-6 of 12, review 0 and 2; every non-review fact has a 7, 8 or 9 (bank check: 33 own facts all 7/8/9).
Checks: `v2/tests/focus-run.js` 3 ok, 0 fails; bot T2/T3 at 1366 and 390, 0 page errors. Emulated Chromium only.
**Next:** a fresh reviewer who is not session_01RanvkmNQ re-plays T2 and T3 (and spot-checks T1/T4, which share the level-gate change) at 1366 and 390.

## Part 5: answers that can't slip, typed numbers, true miss lines (2026-12-25, session_01RanvkmNQFv2F4bBDimMPvS, the builder)
Found in cold plays of the integrated build (1366 typed/keys, 390 taps; T1-T4; planned misses; turbo pressed whenever one was saved):
1. **A tap could choose the next, unseen gate.** For 1.3 s after a right answer (3.2 s after a miss) the old numbers stay on the answer buttons while the next gate is already open; a tap on them (a boy tapping the green answer again) set the next gate's lane and counted as his choice. Now he can choose only once the next gate's numbers show (`G.open`); a stale tap or typed digit does nothing; steering or a tap before the new card is cleared when it shows. Kit check added (fails on the old code: `acted:true`).
2. **Typing the answer (keyboard).** Top-row digits steer to the gate with that number, like a tap (a stray digit first is dropped; Backspace takes one back; the chosen answer glows). The number pad stays the steering pad (4/6 steer, 5 jump, 0 gas). A "which fact" gate is chosen by steering or a tap. Kit check added (1366).
3. **Miss line is true and said once.** It was "7 × 9 = 63 / That is 10 groups. Take away one 7: 63. / 10 × 7 is 70. Take away one 7: 63.". Now "Not 70. That is 10 groups of 7." then the way once. Every "That is N groups" names the group (`forms.js`).
4. **End card** fits at 1366x768 (it opened scrolled to the button with the stars cut off); mission line plain ("Mission done! You cleared 5 rockslides."); the crystal meter stops at "200 of 200"; the T1 banner says crystals, not cones.
Evidence (emulated Chromium, software GL; never a Chromebook number): 12 cold races; every planned answer reached its gate (typed and tapped), the only misses were the planned ones, idle 0, up to 12 turbos a race with no extra miss. T4 is won only when earned: all right and rocks jumped, 1st by 56-95 m; with 2 misses and no dodging, 2nd. Stars stay honest (T3 with 8 first-try of 12: 1 star). Checks: `v2/tests/focus-run.js` and `focus-cart.js` fails [], game-mistakes focus-cart clean, v2check fails [].
**Next:** a fresh reviewer who is not session_01RanvkmNQ cold-plays this SHA (taps on the old answer, typed answers, miss lines, end card at 1366/390).

## Part 5b: FIX-RUN-DEAL taken in (2026-12-25, `7034b6362`)
COORD 01:46 UTC: 70f0454fe (session_011zsETKcnCbpNDTD9c64vte) conflicted with part 5 in forms.js. Taken in by hand: the 7× near gate's second "8 groups" look-alike (p + c and 5c + 3c are the same number) is now the real slip 10 groups (5 groups doubled), worded like part 5: "That is 10 groups of 3. Add just 2 more 3s: 21."; run.js shows the fact as asked (7 × 3, not 3 × 7) and keeps part 5's single WHY line. 1320 deals of 7× near gates: right answer smallest/middle/biggest 35/35/30%, no repeated why. Kits fails [].

## Part 6: ADOPTED 19:43, three stages in every race (2026-12-25, session_01RanvkmNQFv2F4bBDimMPvS, the builder)
Row in `docs/v2-all/GAMES-2-REBUILD.md` ADOPTION GATE. Every race (any level, any of the 5 courses) is one run down the mountain in three stages, 4 gates each, the level's facts at every gate:
1. **Supply Run** (forest or meadow by course; few rocks): crystal rows count by the level's own numbers (T1 2/5/10, T2 3/4/6, T3 7/8/9, T4 3/6/9) and pop the count (7, 14, 21); goal: a crate per right gate, pack 3.
2. **Rockslide Canyon** (red canyon, steeper hills, 1.7x rocks that fall in front of him, paired rocks): each right answer clears the next rockslide; goal: clear 3.
3. **Summit Sprint** (snow peak, ice on every bend, sharper bends): Sam the Champ waits 28 m ahead; a right answer saves a turbo (banked, he fires it; it never burns near a gate), a draft behind Sam saves one; Sam pushes now and then when just passed; goal: beat Sam to the line.
Stage line on screen all race ("Stage 2 of 3: Rockslide Canyon. Rockslides cleared 1 of 3"); a banner at each stage; segments end at the stage line so the place changes with the stage. End card: 3 medals; all 3 earns the third turbo tank for that level (kept in localStorage, earned once); 9 right opens the next course; stars stay first-try accuracy. Level extras kept: T2 a right doubling gate slows the racers ahead; T4 "one more group" gate saves a turbo, Sam faster. No idle penalty: an unchosen gate only comes back.
**Also fixed (found in this cold play):** at lower picture quality only some road rocks were drawn but all of them bumped him (now every road rock is always drawn); a page error in falling rocks at low quality; road posts replaced by the library rock on every course.
**Evidence** (emulated Chromium, software GL; no Chromebook number). Cold races with the scratch driver (typed or tapped answers, jumps, steering back onto the road between gates, turbo whenever saved): fluent all-right T4 1366 typed: 1st, all 3 medals, tank 3 earned, 113.6 s (6.3 facts/min); fluent T1 390 taps: 1st, 3 medals, 111.9 s; T2 1366 with 2 misses: 3 medals (each stage goal met), 1st; struggling T3 390 (4 misses): 0 medals, 2nd, Sam 15 m ahead, 145 s (~5 facts/min, How to do it once); struggling T4 390 (3 misses): 1 medal, 2nd by 10 m; T1 390 (3 misses): 2 medals, 2nd by 16 m. Only planned misses in every run; idle 0. Kit: `v2/tests/focus-run.js` adds "three stages (forest, canyon, peak)" for all 5 courses; focus-run and focus-cart fails [], game-mistakes clean.
**Open / waiting:** a fresh cold review (five minutes, full race, both sizes, fluent and slow) by a session that is not session_01RanvkmNQ; Chromebook FPS (Dot); fluent racers win the summit by 220-300 m (Sam is close only for struggling racers; a reviewer may want him stronger for fluent ones); no new art used (all library). Stage banners can overlap a rival's line at 390.

## Part 7: a fair, close Sam, 15 gates, banners that are seen (2026-12-25, session_01RanvkmNQFv2F4bBDimMPvS, the builder)
Built on part 6 `eeeb9c9dd` (which stays as it is for REV-G-CART-4); this is a separate new candidate.
- **More facts a minute, learners not rushed:** 5 gates per stage (15 in a race), 152 m apart, same 2.8 km course. Stage goals are 4 of 5 (one miss still earns the medal). The next card opens only after the last gate (`openNext`). While he has not chosen yet and the gate is under 95 m away, the craft eases to 9 m/s (ice included); holding the gas or having chosen skips that, so a fluent racer is never slowed.
- **A fair Sam:** at the summit line Sam starts level (3 m, no 28 m head start) and keeps one fixed pace (24.4 m/s; T4 Sam the Champ 25 = full speed, never above). No speed-up when behind, no slow-down when ahead, no random push when just passed. He has turbos of his own at fixed places (1, T4 2), 1.6 s each, announced. The player beats him only by racing: full speed, no bumps, turbos he earned with right answers.
- **Banners:** one at a time (a new one waits its turn); a stage banner goes first (the one it stopped shows after it), stays 2.8 s on a dark backing; a banner hides any line on screen and rival lines wait until it is gone. Sam's line: "We start side by side. Race you to the finish!"; mission line "Side by side with Sam!" at 0 m.
- **Test:** `v2/tests/focus-run.js` adds a fair-Sam and banner check (level start, one pace ahead or behind, never above 25, a banner is not covered); the three-stage check reads the stage edges from the course. The wrong-gate step now waits for gate 2's card to be on screen before steering. Why: with `openNext` the card correctly waits 1.3 s for the last answer's line, and a steer before it does not count (part 5 rule). The old 190 m layout only passed because gate 2 opened in the same frame as gate 1's result. Measured: 390 calm failed 3 of 4 before this fix and passed 5 of 5 after it.
**Evidence** (emulated Chromium, software GL; no Chromebook). Scratch driver: holds the gas, fires a saved turbo when the next gate is over 80 m away, jumps rocks.
- Fluent, all right: T4 1366 typed 1st, 15/15, all 3 medals, 118.5 s (Sam about 9 m back near the line); T1 390 taps 1st, 15/15, 110.7 s, about 93 m clear. Earlier runs on the same Sam: T4 1366 +51 m, T1 390 +57 m, T4 390 +95 m, T3 1366 lost by 16 m (one rock). One summit miss: T1 390 won by 31 m; T4 1366 (2 misses) won by 1 m. **Facts a minute: 15 in 110.7-118.5 s = 7.6-8.1 (part 6: 6.3).**
- Struggling: T3 390, 3 misses, 2.5 s thinking: 2nd, 144.4 s, 1 medal, about 26 m behind Sam; T2 1366, 3 misses, 3 s thinking: 1st, beat Sam by about 29 m.
- Thinking time from card to gate (no answer, never touching anything): gas released 13.5-16.6 s (part 6: 12.2-21.4 s); gas held 5.5-6.4 s (part 6: 7.1-8.2 s). A boy holding full gas has less time than before; letting go gives more.
- The driver's own 2.2 s screenshot wait at a stage start made it miss the first gate of a stage (bot only; with the wait off, every gate right and idle 0 in 3 of 3 runs).
- Kits at this SHA: focus-run fails [], focus-cart fails [], game-mistakes focus-cart clean. Screens: stage banners read at 1366 and 390 (summit, canyon).
**Open / waiting:** a fresh cold review of this SHA by a session that is not session_01RanvkmNQ; Chromebook FPS (Dot); the open reviews of `eeeb9c9dd` and `7034b6362` are untouched by this.

## Part 7b: FIX-G-CART-6 (REV-G-CART-4 MUST + SHOULD 2), 2026-12-25, on top of part 7 `88364e1ff` (which stays as it is for REV-G-CART-5)
- **MUST, real cause fixed:** the canyon's LAST gate had no rockslide left before the canyon edge (it sat 40 m from the edge, and rocks never stand within 50 m before a gate), so its right answer cleared nothing and counted nothing. Measured on part 7: last canyon gate bare on all 5 courses (`RRRR-`). Now build() puts a rockslide 34 m past any canyon gate that has none ahead of it inside the canyon: all 5 courses `RRRRR`. A right answer at any canyon gate now clears a real rockslide; nothing is counted without a rock. (The review's CANYON.patch would have counted a 'Rockslide cleared!' with no rock; not used.)
- **SHOULD 2:** a gate he never answered (idle, or passed by) comes back as a first try, not as "You fixed ...".
- Test: the three-stage check also fails when a canyon gate has no rockslide ahead (fails on part 7's layout, passes now).
- Evidence (emulated): T3 1366 typed on Canyon Drop, miss at canyon gate 2, last canyon gate right: 'Rockslide Canyon: 4 rockslides cleared.' medal, "You fixed 8 × 7"; T4 390 on The Summit Sprint, gate 3 left untouched: it came back, answered right, no "You fixed" line, "14 of 15 gates right". focus-run fails [].
- **Run 6 flake 'a tap on the old answer chose the next gate' (1366), the cause:** the TEST read the state too late. It tapped the green answer and checked "no card open" after several round trips; on a slow machine the next card had already opened properly (it waits about 1.4 s after an answer: measured 1310-1475 ms, 4 of 4 races). Reproduced with the CPU slowed 20x: old check FAILS with the run-6 message `{"acted":true,"open":true}`; new check passes. The new check taps the old green answer inside the page on the first frame it shows, then checks the tap changed nothing and no card was open. Same check, made exact; nothing skipped. Kit focus-run fails [] (normal speed).

## Part 7c: FIX-CUP (REV-G-CART-5 MUST-C1), 2026-12-25, on top of `d75ddf1ee` (which stays as it is)
The MUST: a no-tap T2 boy won the Mountain Cup while a 15-of-15 T4 boy lost; jumps and ice decided the summit, not answers.
Cause found in real play (emulated Chromium, swiftshader): on the summit a boy with 15 of 15 right spent 386 of 621 samples (about 60%) off the road
at 9 m/s, because nothing held his line between gates (the tapped lane is let go at its gate) and the bends carried him off. Average 19.2 m/s against Sam's 25.
What changed (no trophy hidden, nothing faked; the race is the race):
- A bend does not push him while he is not steering (no tapped lane, no arrow, no finger); the same frame time as the engine (dt up to 0.25 s), so a slow computer is the same. The same for every boy, right or wrong.
- `pushCap: 25`: at turbo speed (37 m/s) a summit bend pushed 11 m/s, more than his 9 m/s steering.
- A wrong portal costs ground (speed x0.75 after the engine skid, skid 0.9 s) and one saved turbo. The draft no longer saves a turbo (feel.js): every turbo is a right answer.
- Sam on the summit: always 25 (his full speed, never more), his own fixed turbos (SAMT, unchanged), never bumps a rock.
- End card: a boy with fewer than a third right gets "Fly through the portal with the answer at every gate. Right answers save turbos." (no praise); no old Sam line behind the end card (SHOULDs).
- Test (focus-run, both sizes): a wrong portal costs a turbo and ground, Sam rides 25, a bend does not move him while he is not steering (with the hold 0.01 m; with it turned off 2.29 m at 1366 and 1.14 m at 390, so the check fails).
Results (actual engine and inputs; my scratch drivers, not kept in the project):
| who | runs | result |
|---|---|---|
| no tap at all (reviewer driver, every gate idle) | T1-T4 x 1366 and 390 (8) | 0 right, 2nd, no win, no Cup, no summit medal |
| every first try wrong | T1 390, T2 390, T3 1366, T4 1366 | 4th / 2nd / 2nd / 2nd, no win, no Cup |
| fluent (taps the answer 1.5 s after the card) | T1 390 15/15, T2 390 14/15, T3 390 c1 14/15, T4 390 c2 14/15, T2 1366 c1 11/15, T3 1366 12/15, T4 1366 13/15 | all won (1st), Sam 16-125 m behind |
| fluent, driver late | T1 1366 c2 12/15 (3 taps landed after the gate on this slow machine) | 2nd by 12 m |
The 1366 misses are the driver's taps arriving after the gate on this slow container (swiftshader), not the game: the same driver missed on the old build too.
Next: a fresh reviewer (REV-G-CART-6), not this session.

## Part 7d: FIX-CUP 2 (REV-G-CART-6 MUST-C2 + SHOULD), 2026-12-25, on top of `270aebc12`
The MUST: riding the road edge (off +-5.4, beside the portals) and never answering won 3 of 3 with the Cup and the Summit medal.
Cause (measured, line held at 5.4 vs 0, no answers): the edge hits no rocks (0 vs 6) and rides the inside ice on about a third of the summit
(+7 m/s), while a gate ridden past cost only the engine's 0.5 s skid. (My first try at a bigger skip cost did nothing: the engine sets its skid
after `pick` returns, so the cost now lives in `onResult`.)
What changed:
- A gate he rides past or never chooses costs more than a wrong one: speed x0.48 (engine 0.8, then 0.6), a 1.3 s skid, one saved turbo
  (`pickGate` returns `{ skip: true }`, `onResult` adds it; `onNone` the same at once). The line: "You went past the gate. Steer or tap to choose."
- The Summit medal and the Cup need 4 of the 5 summit gates right AND first place (`topOK`); the mission line shows "Right n of 4". First place
  without it: "You finished 1st!" and "The Cup needs 4 summit gates right. Fly through the answers!" (no Cup, no fanfare).
- Fewer than a third right: no stars, no praise line from the stage (its cheer line is taken out), headline ends with a full stop.
- Test (focus-run, both sizes): a gate ridden past costs a turbo and at least as much speed as a wrong one; the Cup needs 4 summit gates right.
Results (actual game; the reviewer's driver `rev-g-cart-5-driver.js` with EDGE, and an in-page fluent driver that sends the game's own DOM
pointer/key events, because Playwright round trips at 1366 on this container land taps after the gate):
| who | races | result |
|---|---|---|
| edge rider +-5.4, never taps | T1-T4 x 1366 and 390 (8) | all 2nd, no Cup, no medal |
| no tap (center) | T1 1366, T2 390, T3 1366, T4 390 | all 2nd, no Cup |
| every answer wrong (retries too) | T1 390, T2 1366, T3 390, T4 1366 | all 2nd, no Cup |
| every first try wrong | T2 390, T3 1366 | 2nd, no Cup |
| fluent, 1.5 s a card | T1-T4 x 1366 and 390, courses 0-2 (8) | all 1st with the Cup and 3 medals, Sam 44-136 m behind |
| about 4 of 5 right | T4 1366, T1 390 | 1st with the Cup |
| about 2 of 3 right | T2 390, T3 1366 | 1st, no Cup (3 summit gates right) |
| slow, 3.5-5 s a card, gas off while choosing | T1/T2 1366, T3/T4 390 | 15/15 first try, 2 medals, 2nd by 12-41 m |
| slow, 3.5 s, gas held | T2 1366, T4 390 | taps too late for the lane: 9-10 right |
No praise line on any race with few right. Next: a fresh reviewer (REV-G-CART-7).

## Part 7e: REV-G-CART-7 SHOULD-1, 2026-12-25, on top of `2728c6c76` (PASSED by REV-G-CART-7, 32 races)
"That is real speed!" only for a first place; a boy with every gate right on the first try who did not win reads "Every gate right on the first try. You know these facts!".
Test (focus-run, both sizes): a 3rd-place 15/15 end card has the facts line and not the speed line (with the old line put back, it fails at both sizes).
Run 8 shard 15 (candidate fb7df0609) and run 9 (f850da76a): both candidates carry the Downhill from before part 7 (no in-page stale tap, no wait for gate 2's card); see `docs/v2-all/handoffs/g-cart-run8/HANDOFF.md`.

## Part 8: G-CART DEPTH, two new things to do (2026-12-25, session_01RanvkmNQFv2F4bBDimMPvS, the builder; lock `claude/claim-g-cart-3`)
Built on `22f005708` (PASSED by REV-G-CART-8). HoS game-depth directive (GAME-FEATURE-CATALOG + GAME-DEPTH-AUDIT Downhill row, L2 "supply sled, rockslide jump, summit sprint").
```
GAME / skill IDs / grade: The Downhill Run, g3-math times1-4 (MATH.OPS.L04.04/05/06/01), Grade 3.
Owner + exact private SHA + baseline: G-CART session_01RanvkmNQ; this part's exact SHA is on the MONDAY line; baseline 22f005708.
Lesson button -> game -> receipt: unchanged here. Route note for COORD: half.js maps times1-4 to focus-cart, but the lesson files
  g3-math/times1-4.js still pass game 'sky-bridges' (not my files; route ownership open).
First 30 s / 5 min / full mission: 30 s first gates of the Supply Run; ~40 s THE DEPOT (brake, load rows of crates); ~65-75 s THE DITCH
  (stop at the edge, hold Jump, let go at a × b); then the Summit Sprint against Sam. One race is about 2 minutes.
Three different interactions (place | tool | goal):
  1 Supply Run / forest: steer through answer portals + LOAD THE SLED at the depot (Brake to stop, rows of crates) | pack 4 crates.
  2 Rockslide Canyon: portals clear rockslides + JUMP THE DITCH (hold, the number counts by the factor, let go) | clear 4.
  3 Summit Sprint / snow: portals + saved turbo he fires, fair Sam | 4 right and beat Sam.
Skill does what in the world: the depot asks "Load 24 crates. Each row holds 8." He adds rows (8 crates each, no running total) and taps
  Done: 3 × 8 is the load; the ditch is marked 3 × 8 and the number counts 8, 16, 24 while he holds: he lets go at 24 and lands on the
  wooden landing; 16 lands short in the ditch (he climbs out), 32 lands hard past it. Novice: rows of crates stay on screen to count;
  a second wrong load shows the way ("3 × 8 = 24. Load 3 rows."); the same fact missed twice opens How to do it (existing).
  Fresh equivalent: a missed fact comes back 3 gates later as a portal gate.
Catalog IDs: 001 physical number building (rows of crates), 002 world-linked correctness (the load packs the crate, the count is the
  jump), 017 terrain traversal (ditch, ledge, landing), 019 precision (brake to stop on the depot), 032 three different stage states,
  047 safe recovery (short landing climbs out, nothing lost), 053 turbo he saves and fires (kept), 051 progress only for unaided right.
  Rejected as noise: cosmetic racers (needs new art), weather, multiplayer, a third task at the summit (the race there is the point).
Fluent / struggling runs (emulated headless Chromium, software GL, real taps and keys; not a person, not a Chromebook):
  fluent T3 1366 keys: 1st, 15/15 first try, all 3 medals, 3 stars, race 115.6 s (126 s with the depot and ditch waits), idle 0.
  struggling T3 390 touch (3 gate misses, a load one row too many then fixed, a jump one step short, 2.5-3 s thinking): 4th, 1 star,
  10 right (7 first try), 5 misses, idle 0, Canyon medal only.
Wrong, helped, skip, pause, idle -> no false credit: a wrong load is scored once (the fix is not scored again); riding past the depot or
  Skip at the depot/ditch = no answer, no crate, ground lost (0.6 x speed and a 1.3 s skid, the same as an unanswered gate) and the fact
  comes back; a short or long jump is a miss with the line on the card for 3.6 s; the race and rivals wait while he loads or holds (no
  clock on thinking); Pause then Go on keeps it waiting (bug found and fixed: P used to un-wait the race at the depot); a calm reminder
  every 16 s of waiting, never credit.
Answer spread: the load is any number of rows (0 to the answer + 4); the jump is any count up to 3 groups past; no lanes to guess.
Keyboard / touch / 150% / calm: depot + / L / arrows add, − / Backspace take off, Enter Done; ditch J or Space held; touch buttons 56-72
  px; while a task is open only the task shows (stage bar, pads and turbo meter hidden). Calm at 390 tested. 150% not yet looked at.
Screens (looked at, scale 1, not stored): depot panel 1366 and 390 (rows of crates, the plain wrong line), ditch edge and the hold
  panel at 390 (big counting number), the depot deck and the ditch from the road. Art: library only (models game-crate-chute-2 with the
  chute hidden, game-plank-2; pictures g1y-crate, game-tex-planks tinted, game-tex-cliffrock dark); sounds already in art/sounds
  (gate, click, step, wind, crystal, soft-miss, stone-1, whoosh-2). Pending art (not ordered; no new art this pass): natural skier
  racers Meir asked for.
Chromebook: PENDING (Dot). Headless software-GL fps here is 9-24 and says nothing about hardware.
Review: needs a fresh reviewer (REV-G-CART-9), five minutes and a full race at 1366 and 390, fluent and struggling.
```
Checks: `node v2/tests/focus-run.js` 5 ok (two new depth checks: 1366 keys docking, waiting through Pause, wrong load scored once and
fixed, right jump lands and counts, next gate opens; 390 touch calm riding past = no credit and the fact back, one step too far = miss
past the landing). Mutations: with the race not waiting, or a long jump counted right, the depth checks fail. `node v2/tests/focus-cart.js`
7 ok. Test setup in the depth checks moves the craft ahead to just before each task (gates before it marked done); all after is played.
**Next step (exact):** fresh review REV-G-CART-9 at the exact SHA; then 150% look; then COORD route question (times1-4 lesson files).

## Part 8b: FIX-G-CART-9 (REV-G-CART-9 MUST-1 + SHOULDs), 2026-12-25, same seat, on top of `ab70afbe5`
- **MUST-1, the ditch gave fact credit for counting clicks:** the counter is gone. At the edge the panel asks "Jump the ditch: 4 × 8 = ?"
  ("Type the answer. Then tap Jump."); he types (digits / number pad keys, or the on-screen pad: 0-9 and ⌫, 53×48 px at 390) and taps
  Jump (Enter, J or Space). HIS number sets the jump: 32 lands on the wooden landing, less lands in the ditch, more lands hard past it.
  Only a typed number is scored; Jump with no number says "Type a number first." and nothing happens. After a miss the card shows
  the model: "Too far. You jumped 40. Count by 8: 8, 16, 24, 32." The real jump stays (0.9 s flight, landing by his number).
- SHOULD-1: no stage banner shows over an open task (it was "Steer to the open lane" while he is stopped). SHOULD-3: the teacher's record
  names the slip (`jump: short`, `jump: too far`, `load: too many rows`, `load: too few rows`; gates now `<kind> gate` instead of
  `undefined`). NIT: no keyboard hints on the task buttons on a phone. SHOULD-2 (depot asks the missing factor, 24 = ? × 8): kept on
  purpose, as the related-facts form like the "Which number is missing?" gate; the lessons' product form is the ditch and the gates.
- Test (`v2/tests/focus-run.js` depth checks): 1366 a robot that holds J 3 s and lets go without a number gets no jump and no answer
  (shown "?", "Type a number first."), then the typed product lands and counts; 390 touch the on-screen pad typing a × b + b and Jump is a
  miss past the landing, the fact comes back, the record says `jump: too far` and has no `undefined`. Mutation: with an empty number
  auto-filled to the answer, the 1366 depth check fails ("holding Jump without a number jumped"). Kit: focus-run 5 ok.
- Whole races (emulated headless Chromium, software GL; not a person, not a Chromebook): fluent T3 1366 keys 1st, 15/15 first try, 3
  medals, 3 stars, 113.8 s; struggling T3 390 touch (3 gate misses, a load one row too many then fixed, the ditch typed one group short)
  2nd, 1 star, 10 right (6 first try), 5 misses, idle 0; record caught {near gate 2, fact gate 1, load: too many rows 1, jump: short 1}.
**Next step:** a fresh reviewer (REV-G-CART-10) at this exact SHA. Routing (times1-4 lesson files vs half.js) is COORD's.

## Part 8c: FIX-G-CART-10 (REV-G-CART-10 MUST-1 + SHOULDs), 2026-12-25, same seat, on top of `daf0ea54a`
- **MUST-1 (mouse, then Enter):** the reviewer's patch `docs/v2-all/handoffs/rev-g-cart-10/CART10-ENTER.patch`, as given: Enter while a button INSIDE the task panel has focus is Done (sled) / Jump (ditch); it never clicks that focused button again (18 became 188; 8 rows became 9). The reviewer's `mixprobe.cjs` on the fix: sled 4 rows by mouse + Enter = Done, right, 36; jump 28 by mouse + Enter = jump, right, 28. `focus-run.js` 1366 depth now does exactly this (Take a row off by mouse, then Enter; the digits by mouse, then Enter). Mutation: with the patch reversed that check fails (5 → 4 ok).
- **Cut-off feedback:** everything Downhill says goes through `talk()` (run.js). A correction ("5 times 7 is 35.", "You loaded 40. The hut needs 35.") speaks at once and holds about its own length; any other line (the depot ahead, the next gate, the reminder) waits until what is being said is finished (stage praise too), at most 4.5 s, and the newest waiting line wins. How to do it speaks at once.
- **× and = are said as words** ("5 times 9 is what"), in every line Downhill says, gate cards included.
- **Touch hints:** the pads' B / T / Space letters are hidden on a phone or a touch screen (`(pointer: coarse)`), like the task buttons' Enter; the final-stretch banner says "Hold Gas" on touch, "Hold Space" with keys.
- **150% (short screen, about 911 x 512):** the ditch panel moves under the top bar and stays small (keypad on one row, 44 px keys), so the ditch stays in view below it. Phones and full-size screens are unchanged.
- **How to do it** waits for a correction to finish, then speaks (a cold race had it cut '4 times 4 is 16.').
- **Slow-frame racing:** Downhill's own frame loop (steering, the depot brake, the feel) used the raw frame time while the race loop caps its step at 0.25 s; on slow frames (150% zoom in software GL, a weak Chromebook) his steering ran ahead of the sled and wove across the road. It now uses the race loop's own step (0 after a 1.5 s stall, at most 0.25 s).
- **Racing after a stop (found while racing):** a pause (the depot, the ditch, How to do it, Pause) lets go of every held key in the race loop; a key still physically down came back only with the keyboard's auto-repeat (a stall) or never (a driver, or a boy who pressed another key meanwhile). Downhill now remembers the keys that are down and gives gas or brake back as soon as the race runs again (never while a task or Pause is open).
- **Why the reviewer's fluent player finished 4th:** the reviewer's driver (`c10play.cjs`) presses ↑ to add rows at the depot, which releases its held gas key, and never holds gas again: it cruised at 15 instead of 25 for the rest of the race (trace: v 15 from the depot on, at 1366 and at 150%, 180 s). With the same driver changed only to hold gas again after a stop, like a boy: **1366 keys fluent 15/15, won (all 3 medals, beat Sam), 134 s; 150% (911 x 512 at 1.5) keys fluent 15/15, 2nd, 129.7 s** (Sam's one fixed summit pace took the sprint; rank comes only from racing).
- **Races (emulated, real clicks/keys/taps, the reviewer's driver with the How-to cover found by getClientRects):** 150% keys fluent + mouse-then-Enter: 15/15, 0 page errors, 0 cut lines, no × or = spoken (twice). 390 touch struggling (2 wrong gates, 1 too-many load, 1 short jump): to the end card, 11/15 (2 on the second try), How to do it froze the race (0.0 moved in 3 s), the short jump shows "Count by 9: 9, 18, ... 54. Climb out!", 0 page errors; 2 cut lines, both after he acted (he left How to do it; he jumped). 1366 keys fluent: 15/15, 0 errors, 0 cuts. Tests: `focus-run.js` 5 ok, `focus-cart.js` 7 ok. Screens: 150% ditch panel top 62-318 of 512 with the ditch and landing in view below; 390 touch pads Brake / Turbo / Gas without letters.
- Emulated headless Chromium (software GL) only; Chromebook frame rate still pending (Dot). Next: a fresh reviewer (REV-G-CART-11), not this seat and not 3CC.

## Part 8d: REV-G-CART-11 SHOULDs, 2026-12-25, same seat, on top of `87a7420c2` (which passed)
- **Getting going again after a stop:** when a depot or the How to do it panel closes and he holds neither gas nor brake for 2 s, the toast and voice say "Hold Space to go." ("Hold Gas to go." on touch) and the Gas pad pulses (`G.regas`, end of `reheld()`, `#gas.nudge`). Holding gas or brake clears it.
- **390 ditch:** at phone width the jump panel sits at the top (top 112 to 393 of 844), so the ditch and the landing stay in sight below it.
- Nothing else changed: routes, gates, facts and money as passed. Checked (emulated Chromium only): `v2/tests/focus-run.js` 5 ok; regain prompt at 2.4 s at 1366, 0 page errors; 390 ditch picture in the scratchpad only.
