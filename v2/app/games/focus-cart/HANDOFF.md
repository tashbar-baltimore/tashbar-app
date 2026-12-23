# HANDOFF: The Downhill Run, GAME LOOP FIRST, seat G-CART (session_015qUdtmpGrUMuMvnC96qe7r), 2026-12-23

Took over 02:00 UTC (quiet since 12-22 17:09, two-hour rule); lock `claude/claim-g-cart-2`, work branch `claude/vigilant-newton-uzx0a5` (merged into v2-all).
Ask (Meir, MONDAY section 3): "a real normal racing game, not a quiz with effects ... fit the skill into the choices (the route, the lane, the boost)".

## 2026-12-23 real-input pass (session_015qUdtmpGrUMuMvnC96qe7r, private branch claude/vigilant-newton-uzx0a5, NOT merged)
- Build checked: claude/v2-all 1b3936d6f (before) and that + this fix (after). Synthetic boy, SwiftShader emulation.
- Steps: `V2_OUT=<dir> node v2/build.js`, serve it, `node v2/tests/focus-run-input.js http://localhost:<port> 1366 768 <out>` and `... 390 844 <out>` (real arrows, Space, CDP touch hold, CDP swipes, touchscreen taps on the answer chips; 4 gates: lane tap right, arrows wrong).
- BEFORE: arrows, Space, touch-hold steer, chip taps OK; **a swipe did nothing** (no lane change) at both sizes; ring labels could be drawn behind the craft or a rival.
- FIX (run.js only): a horizontal swipe moves him one lane and holds it like a tapped answer; `portals.labelsOnTop` on (the shared race-loop option from the HoS "answers never hidden" fix).
- AFTER, both sizes: swipe right/right/left moved -10.2 > -3.6 > -0.2 > -4.1 (1366) and -9.5 > -3.4 > 0.2 > -4.1 (390); arrows, Space (hop 1.7 m), touch hold, chip taps all OK; 0 page errors. Pace: card shows 150-177 m before its gate, 10-14 s to think; a miss does not slow the run. Feedback: right card about 0.6-1.1 s; wrong card (product, why the look-alike is wrong, the way) about 2.5-2.9 s; right chip green, his miss grey. Ring labels about 13 px (390) / 16 px (1366) at 68 m, 23 / 30-37 px at 25-34 m, faded inside 14 m by design; the bottom answer chips (big, lane colours) are always readable. `node v2/tests/focus-run.js`: 3 ok.
- Emulated frame rate (not a Chromebook): 12 fps at 1366, 28 at 390 under SwiftShader.
- PENDING (physical, not tested): weakest real Chromebook frame rate (30+ needed) and audio (speech host blocked here). A person look.
- Owner next: merge this branch's focus-cart commit into claude/v2-all when the seat owner agrees.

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
