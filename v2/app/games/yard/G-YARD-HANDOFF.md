# The Builders' Yard: seat G-YARD (session_01T4M7Xq8Y8PHkaR8JdAisWX), MONDAY section 2

HoS ask (MONDAY START HERE 2): "danger that suits his age, big bursts in the scene ... a reward he feels"; "younger boys get clear action they can see". Improve, share the GFX kit, no rewrite, no new art.
Found: the yard is already fast (the next order is ready 0.15-0.6 s after a right load), with the crane, tricks on fast loads, rush orders, dusk finales and a cheering boy. Missing: a big reward burst and a funny moment for the youngest.

## Built 2026-12-22 (world.js on stage/gfx-kit.js; game.js 3 calls)
- `W.burst(streak)`: fireworks over the Stone Gate at 3, 6, 10 in a row, then every 5 (bigger from 6 and 10).
- At 5 and 10 in a row a cloud of dust puffs over the two builders, who wobble (a funny moment with no words).
- `W.party()`: a big two-volley firework when the gate's keystone goes in and when a finale (cart, mule, cornerstone) is won.
- Calm (STAGE.calm(): reduced motion, ?calm=1) sets `gk-still`: the kit cuts sparks to a quarter and one firework shell; no wobble.
- Nothing in the bank, the answers, the timing or the pay changed.

## Checked (SwiftShader, simulated, not a Chromebook)
- K1 at 1366: 7 orders, fireworks at 3, the dust poof at 5, 0 page errors. `YARD_ONLY=play node v2/tests/yard.js`: see below.

## Next
- A fresh review (another seat), a person look at 1366 and 390, Chromebook FPS.
- `YARD_ONLY=play`: bank, trades, K3 390, C2 390, J1 390, B4 1366 ok; B1 1366 (30 orders) times out here at 90 s, the same on the base code b81d925db (software rendering), so not from this change; GitHub's run is the check.

## Fresh review G-YARD 1 (fresh agent, not the builder): `docs/v2-gallery/reviews/yard-gyard-rev1b.json`
- Scores: reward 4, humor 4, nothing hidden 4, Calm **2**, suits a 5-year-old 4, no regressions 5; 0 page errors; next order still about 0.2 s after a right load.
- MUST (Calm lost after the first fireworks: game-kit.js's own still() cleared gk-still): fixed, Calm sets GKIT.still(true) too; checked on K1 &calm=1: gk-still on after each of 4 right loads, 0 errors. Same guard added to the Switch Yard.
- SHOULD fixed: the 10-in-a-row and finale volleys burst lower, below the order card. Left: daytime bursts start as solid colour (the kit's day look, GFX-KIT's), the dust joke is easy to miss.
- Next: a second read of Calm, the person look at 1366 and 390, Chromebook FPS.
## Fresh review rev1 (REV-G-YARD, 2026-12-22)
`docs/v2-gallery/reviews/yard-gyard-rev1.json`: 0 wrong, ships. Must-fix: (1) the fireworks read as soft blobs in the yard scale (sparks too big, burst too low, behind the order card); make sparks smaller and burst higher; (2) at 6 in a row three texts stack (chizuk line, streak banner, trick name): one at a time.

## REV-G-YARD MUSTs fixed (G-YARD, after rev1)
- Fireworks: the kit's `fx.fireworks(at, shells, colors, size)` takes an optional size (default 1, so every other game is unchanged); the yard passes 0.3 and aims each burst by screen place (left/right of the gate, under the order card), so he sees small rings of sparkles, not blobs. Looked at K1 1366: a blue and an orange ring beside the gate, clear of the card.
- One line at a milestone: at 3/6/10/every 5 in a row the streak name and the trick name are not shown; the fireworks and the praise line only (`quietPop` in game.js). Looked at 6 in a row, 1366: one line.
- Phone (under 700 px wide): the camera moves to the next wagon first, so the rings go up 0.7 s later, where he is looking (looked at K1 390: a ring above the gate, under the card).
- Checks: K1 1366 7 rights, K1 390, K1&calm=1 1366: 0 page errors.
- A record to beat (as in the Switch Yard): the end card keeps his best run in a row for each site (`P.lv[id].rec`, never money). From the second play on, a run of 5 or more that beats it shows "New record! N in a row!" with a firework volley; otherwise "Your record: N in a row." Checked K1 1366 with a record of 5 set first: 20 of 20 gave "New record! 20 in a row!", 0 errors (checked before THE HAUL was merged in; after the merge yard-haul.js passes, but the record line was not played again).

## THE HAUL (seat G-YARD taken over by session_01Cri5bNajhz95GWG2tNHeDm, 2026-12-22 18:45 UTC; MONDAY "GAME LOOP FIRST")
HoS ask (his words): "a real normal racing game, not a quiz with effects" ... "fit the skill into the choices (the route, the lane, the boost)".
- **Before** (`?haul=0`): every order is tap + / -, Send, the crane lifts; nothing he steers. **After:** every third right order he drives the load out himself (`haul.js`, `window.YDHAUL`): the mule wagon on the quarry road, 3 lanes (Up/Down, tap a lane, swipe), Hop (Space, button, swipe up) over stones, goats to steer round (a wandering-goat haul, a downhill haul with rolling stones), apples for a short trot, his best haul as a faint wagon to pass.
- **The skill is the route:** the "Your load" card shows his wagon's pieces (blocks in rows of 5, beams, slabs; no number). At the fork three sites show numbers with the real near misses (7/8/9; 14 and 4; 34 and 43 and 44; 349/394/439). The mule waits (no clock); he steers to the site and says Go. Wrong: crossed out, "This site needs N. Count your load again.", he goes round; a second miss shows the number and lights the right sign. The range comes from his level (K to 10 / to 20, Grade 1 to 99, then to 999).
- **Boost:** first tries since the last haul: 2 = the mule trots, 3 = gallops; 3 fast first tries = the quarry shortcut.
- **Not changed:** the bank, the orders, the pay (the haul pays nothing; the server pays only orders), mastery, the finales (no haul in a finale). The 3D yard rests while he drives (`W.rest`).
- Tests: `node v2/tests/yard-haul.js` (fork fair by lane and by size, real near misses, steer, hop, the mule waits 3 s, wrong then right, phone signs on screen and clear of the card, ?haul=0, calm): 0 fails. `v2/tests/yard.js` and `server-pay.js` drive the haul with `window.__YARD_ROBOT = { fork: 'right', speed: 8 }`.
- Looked at as a boy: K1 1366 (drive, fork, wrong, right), A3 390x844 (drive, fork 65/56/75, delivered). Simulated 49 fps at 1366 (SwiftShader, not a Chromebook).
- Next: the fresh review `docs/v2-gallery/reviews/yard-haul-rev1.json` and its fixes; a Chromebook FPS reading; a person look on the board link (`/games/yard/index.html?lv=K1`, before = same link with `&haul=0`).
- **Fresh review 1** (`docs/v2-gallery/reviews/yard-haul-rev1.json`, a reviewer that did not build it): 0 wrong answers (13 forks counted by hand); scores 3,3,3,4,4,2,3,4,4. MUST (3-digit loads too small to count) fixed: slabs fan as bold strips, beams and blocks keep full size (956 at 390: beams about 10 px). SHOULDs done: no haul in The Quarry; a first-try delivery makes the mule trot next haul; streak pill cleared; brighter lanes; phone card full width. Left: more at stake for a boy who never steers, the quarry painting's mirror seam, loads to 20 a little often the biggest number.
- `YARD_ONLY=play`: all pass now. The B1 30-order run had stalled with or without the haul: a second miss of the same kind opens the teaching card, and the test tapped only the first Got it (fixed in `v2/tests/yard.js`).

## 2026-12-23 15:50 UTC: taken over by session_01T4M7XoQFsLuFqVXaYwoq4j (quiet since 12-22 19:46); work branch `claude/laughing-gates-hau9k0`
The three SHOULDs that haul review 1 left open, all in `haul.js` only:
- **Loads to 20 were the biggest sign too often** (measured 27/32/41% smallest/middle/biggest over 20000 deals: 19 and 20 cannot be the middle or the smallest). The rank is now chosen first and a load that cannot give it is dealt again: 33/34/33% (10: 33/33/33, 99: 33/33/34, 999: 34/33/33). Near misses unchanged.
- **More at stake for a boy who never steers:** the first goat or stone of a haul is always in the middle lane he starts in, and about half the rest come there too; a bump now slows the mule for 1.4 s (was 0.9). At delivery the card and the voice say "No bumps: a smooth haul!" (a star) or "2 bumps. Steer round them next time!" (`YDHAUL.stats.smooth` counts smooth hauls). A no-input robot gets 1-2 bumps a haul now (was 1) and hears it.
- **Quarry painting mirror seam:** at 1366 the painting was one screen wide while a haul scrolls about half a screen, so the mirrored join crossed the screen. On wide screens it is now 1.55 screens wide; the join stays off the screen for a whole haul (looked at the end of three hauls). Phones were already wide enough.
### Checks
- `v2/tests/yard-haul.js` FAILS 0 (8 ok); `YARD_ONLY=play v2/tests/yard.js` FAILS 0; own no-steer play 3 hauls at 1366 and 3 at 390, page errors 0; looked at the delivery screens at both sizes.
### Next (exact)
1. A fresh review (not me) of these three changes.
2. Still waits on a person: Chromebook FPS, a person look on `/games/yard/index.html?lv=K1`.
- **Fresh review 2** (`docs/v2-gallery/reviews/yard-haul-rev2.json`, not me): Pass, no MUST; 0 bad deals in 200k per range. SHOULDs done: the bump line from 1 bump; Calm keeps random lanes and the gentle 0.9 s slow. Open: the 1.9x upscaled painting on wide screens (a person's Chromebook FPS and look decide; a wider quarry painting is the fix).

## 2026-12-24 06:10 UTC: taken over by session_01GJ5WbBe1vtrKfmhdu1cc34 (quiet since 12-23 16:07); work branch `claude/blissful-cerf-xqlk7q`, lock `claude/claim-g-yard-3`
Base: `claude/v2-all` dde92ffb5 (= the Games 2.0 baseline for the Yard: same link, any commit before this one).
HoS ask (Dec 23 2:33 PM, GAMES-2-REBUILD "Universal game features"): "one obvious Pause/Take a break (time stops, exact resume, no points from it)". COORD's game-accept run: Builders' Yard FAIL pause.
### Built: Pause / Take a break (game.js, haul.js, world.js, yard.css only)
- A Pause button (bottom left; on a phone under the order card, and bottom left on the quarry road), P on the keyboard, and leaving the tab. The break screen: "Paused. Take a break. Your load waits right here." with one gold Keep building (Escape or P also).
- While paused nothing moves: the 3D yard holds its last picture (`W.freeze`), the quarry road and the mule hold (`YDHAUL.pause`), every next step waits (`later()` in game.js and haul.js: a step that comes due runs when he comes back), CSS animations (the rush bell) stop, voice and music stop. Keys and taps go to the break screen only.
- Back: the same order, his load as he left it; the rush bell and the fast-load clock do not count the break; he hears the order again; the music comes back. The break pays nothing and changes nothing.
### Checks (emulated Chromium, not a Chromebook)
- `node v2/perf/game-accept.js .../games/yard/index.html?lv=K2`: **before (dde92ffb5) 2 FAIL (pause, both sizes); after: no FAIL** (pause: picture frozen, text unchanged at 1366 and 390; idle 30 s no gain; question 6 of 6; 0 errors).
- `node v2/tests/yard-haul.js`: FAILS 0, with a new pause check (an order, a load in the air, the quarry road; Escape, P, Keep building). `YARD_ONLY=play node v2/tests/yard.js`: FAILS 0.
- Looked at: K2 order 1366 and 390, the break screen 390, the quarry road 1366 and 390 (the button clear of Hop, the load card and the answers).
### Next (exact)
1. Games 2.0 slice: 3 levels that truly differ (new learner / growing / fluent), per GAMES-2-REBUILD "Year-long mastery play", on the existing loop (orders + THE HAUL).
2. Fresh review (not me) and a person look; Chromebook FPS.
### Built (2): the trot is banked and fired by him (haul.js, game.js, yard.css)
HoS (Dec 23 2:33 PM): "turbo or any speed reward is banked and fired by him, never automatic, and never eats the answer time". Before: first tries made the mule trot by itself all haul, and each apple gave an automatic burst.
- Now first tries before a haul (2 = one trot, 3 = two) and a first-try delivery put TROTS in his bag (at most 3); every 3 apples on the road add one. He fires one when the road is clear: the gold **Trot!** button (shows how many), → or D or T, or a swipe right. The mule trots 2.6 s at 1.5x with dust lines, a whoosh and "Trot! (1 left)". A trot he keeps rides to his next haul. At the fork the trot stops (no clock while he counts). Space/Enter still hop; at the fork → is Go.
- `YDHAUL.state` now shows `spd, trot, trots, slow` (tests).
- Checks: `v2/tests/yard-haul.js` FAILS 0 with a new trot check (banked 2, not trotting until →; then it fires and the bag goes down); looked at 1366 (fired: "Trot! (1 left)" above the bump word, the button dims while trotting) and 390 (Trot! 2 between Pause and Hop, clear of the hint).
### 06:20 UTC: Meir's 00:44 Yard verdict (MONDAY top) changes the plan
"crane ... fails to physically catch its load and then magically turns it into an unrelated block; donkey/mule haul is lame". So: the build-the-order haul I had started is dropped (not committed; patch kept outside the repo); Pause and the banked trot stay. The G-YARD claim stays with session_01T4M7XoQFsLuFqVXaYwoq4j until 08:00 UTC (COORD 05:49); this branch preps the flagship meanwhile and is theirs to take if they return.
### Built (3): the crane grips, carries and sets HIS load (world.js only)
- The hook comes down over the middle of his load; four sling ropes go from the hook to the load's top corners; the load rides up and across.
- At the gate the SAME pieces (his beams and blocks, their 10 / 1 labels) are set into the wall slot: they slide into place and lie along the wall like courses, on a stone bed (gold bed for a rush stone). Nothing is swapped for a dressed stone. A quick boy's next lift sets the last load at once (no loss). A miss still takes the last course away (the same holder falls).
- Not yet: the camera follows the crane only on big stones; the finished-gate picture still replaces the courses at the keystone; the trade and the three missions are next.

## Built (4): the trade is seen (Meir 00:44 "teach that trade explicitly")
- `W.trade(i, from)` (world.js): when his + makes ten blocks (or ten beams), ten real pieces stand on his wagon, hop and slide together (into a lying beam on Level K, a standing column on the others, side by side into a slab), then become the one bigger piece with a sparkle; the spoken line "Ten blocks make one beam!" stays. Runs on the capped frame clock, so a slow Chromebook still plays it all. `W.trading()` for tests.
- Phone: Pause now sits just under the order card (it covered "make 10." on a two-line question).
- Checks: YARD_ONLY=play yard.js and yard-haul.js 0 fails; looked at K3 1366/390 and B1 1366.
- Next: the three missions (wall by counting, bridge/tower by tens and ones, bigger build by trading); the gate walk-in still swaps his laid loads for a painted arch (fix); no haul in the flagship mission; K vs older; unlocks.
- Gate walk-in (06:30): the arch he built stays (his loads in each stone); the painted arch shows only when no load of his is in the wall. YARD_ONLY=race yard.js ok at 1366 and 390; looked at the walk-in.

## Built (5): three missions, three real structures (Meir 00:44)
- `missionOf(id)` (game.js): Level K (chapter c00) builds a **stone wall** (5 courses of 4, laid like bricks); tens and ones (chapter c0, B, E) build a **tower** (2 wide, 9 courses, 2 top stones, then its tiled roof drops on); adding, taking away and trading (C, J, D, W, R and the Quarry) build an **arch bridge** over water (2 tall ends, 9 arch stones, 7 road stones). 20 stones each, one per right load, each holding HIS load (setLoadInWall).
- World (world.js): `W.mission(kind)`, `W.finish()` (roof drop on the tower; gold top on the wall; gold road on the bridge; sparkles), `W.full()`, `W.missionNow()`. Textures only from the library (dressed-stone, goldstone, rooftile, water). The Gate Raising and the menu gate are unchanged (`archMode` and `mission(null)` reset it).
- Words: start "Today: build a tower by the mule stable."; bar "Tower stones"; the 20th stone: "The tower is finished! Up goes the roof." (wall / bridge lines alike); end card "A tower by ... is built." A pass with fewer than 20 right: the crew sets the rest, the finished build shows for 4 s (Skip) before the card.
- Checks: YARD_ONLY=play and race yard.js, yard-haul.js: 0 fails. Played A2 and D1 and K1 at 1366, B1 at 390 to the end; looked at half and finished builds.
- Next: no haul in the flagship mission (Meir: "no pointless donkey lane signs"); K vs older; unlock a machine or a route per finished build; ask COORD for a look link; REV-FLAG-BUILD cold play.
- No haul in the normal run (Meir 00:44 "no pointless donkey lane signs"): the road trip runs only with `?haul=1` (kept, tested in yard-haul.js, for a later decision). The banked trot lives in the haul, so the crane's own boost (zoom and tricks) is what he has now; a banked crane boost is a next step. game-accept A2: no FAIL at 1366 and 390.
- K or older (Meir 00:44 "distinguish K/older remedial mode"): `olderNow()` = `?older=1`, or a Grade 1-8 lesson opened the game (parent path `/g1-` to `/g8-`), or he already passed a Grade 2+ level. Then a Level K skill keeps its math, pieces and wall, but skips the little-children story and its sites are yard work (the tool chest, the cart shed, the lookout post ...), not toys. yard.js play: 8 ok, 0 fails.
- Payoffs and sound (07:05): the ten pieces click into one (`game-sfx-couple`); a finished build sounds (`game-sfx-water` bridge, `game-sfx-horn` tower, `game-sfx-sparkle` wall); on a finished bridge the yard mule (`game-e5-mule`) walks across the road he built, again during the 5 s payoff before the card ("The bridge is finished! Here comes the mule."). yard.js play + race: 0 fails.
- The other way (07:10): taking one when he has no blocks splits a beam into ten blocks on the wagon (`W.breakUp`): ten stand as the beam, spread out into nine on the wagon, the one he took lifts off; a slab into ten beams the same way. Spoken line unchanged ("One beam breaks into ten blocks!").
- Clear first action (07:20): on his very first order of a run, 5 s with no touch, the + buttons glow and pulse (no words, no answer shown; still glow with reduced motion); the first tap clears it. game-accept A2: no FAIL. (Playwright needs `{ force: true }` to click a pulsing button.)
- Keyboard and number pad on the piece panel (07:25): ← → pick blocks / beams / slabs (blue ring), ↑ or + puts one on, ↓ or − takes one off, Enter sends. Tested: built 16 by keys, sent, scored right.
- His builds across the year (07:30): each passed level counts its build (`P.built`); the end card shows "Your builds: 3 walls · 1 tower · 2 bridges".
- The larger structure (07:45, Meir "use trade/regroup for a larger structure"): the Quarry levels (chapter c2, Grades 3-5) build a **big bridge**: three piers, two arches of 5, a road of 4 long stones, water twice as wide; the mule crosses it ("The big bridge is finished! Here comes the mule."). Missions now: wall (K) → tower (tens and ones) → bridge (+, −, trading to 1,000) → big bridge (the Quarry).

## 08:01 UTC: G-YARD taken over (board + lock `claude/claim-g-yard-3`), owner quiet since 12-23 16:07 per COORD 05:49. REV-FLAG-BUILD pointed at `f4a9824a3`.
- Machines unlock by build (08:10): his first finished tower brings the second treadwheel (crane lifts faster), his first bridge the yard lanterns, his first big bridge the golden capstones (or their rungs, as before); "New for your yard" on the card. Checked on A2.
- Next: person look link (ask COORD on the row), REV-FLAG-BUILD cold play, Chromebook FPS; then year-long per-level changes inside each build kind.

## 2026-12-24 22:50 UTC: G-YARD-4, taken over by session_011zsETKcnCbpNDTD9c64vte (owner quiet since 08:09); lock `claude/claim-g-yard-4`, work branch `claude/eager-lovelace-pq7c9r`
Base: the flagship `74bcd3eaf` merged onto `claude/v2-all` (board files kept from the board). Job: REV-FLAG-BUILD's 3 MUSTs (`docs/v2-gallery/reviews/yard-flag-rev1.json` on `claude/clever-ptolemy-mkkphy`).
- **MUST 1, the crane (9a3dafffd, world.js + game.js):** the hook always came down 7.6, so his load hung below the wagon bed (signs under the wagon, the 1 on the ground). Now the hook comes over the middle of HIS load and stops just above it; the load is gripped where it sits (`sling.attach`, no jump), rises, swings and is set in the build. His first 3 loads of a run are carried in full before the next wagon comes (`R.shown`); later loads keep the fast pace. Tricks turn the load from its own pose. Looked at frame by frame: B1 1366 first and sixth load, B1 390 first.
- **MUST 2, honesty (9a3dafffd, game.js `right()`):** an order answered after How to do it is not right the first time (no pass, stars or unlock from it; the server already had ok:false). A fresh order of the same job comes 2 later, tagged "On your own" (at most 8 a run); the How to do it card says so.
- **MUST 3, three parts (02a3cde1c, game.js `stageOf`, `nearOf`):** a build job's run: part 1 (orders 1-7) Load it; part 2 (8-14) Check the wagons: three loaded wagons (the order and two real near misses), signs "Wagon 1/2/3" only, he counts the pieces and sends one; part 3 (15-20) Fix the load: the crew's near miss is on his wagon, he puts on and takes off pieces. Each part opens with a banner, fireworks and a spoken line. What he sends is still a number: judge, server check and pay unchanged. Not for reviews, again orders, the Gate Raising, keypad, K3, D5.
- Tests: `v2/tests/yard.js` now requires parts 2 and 3 in the B1 run.
- **Fresh review** (`docs/v2-gallery/reviews/yard-flag-rev2.json`): MUSTs 1-3 FIXED; scores fun 4, pace 4, depth 4, visual motion 4, honesty 5, words 4. Its new MUST (part 2 at 390: wagons still rolling in when the order came) fixed in fdebb9ea2 (buttons, keys, taps wait for `W.settled()`, cap 4 s); re-check PASS. Its SHOULD 1 (help in parts 2 and 3) fixed: own steps, an example that is not the answer.
### Next (exact)
1. COORD: integrate this seat's Yard commits (9a3dafffd, 02a3cde1c, fdebb9ea2 and the next) on the board; a person look at 1366 and 390 on `/games/yard/index.html?lv=B1` and `?lv=K1`.
2. SHOULDs left: part 2 at 1366 the pieces are small to count (a closer 3-wagon shot); part 3's miss line names his load, not the crew's; digit-swap misses like 880 for 808; a reload mid-run starts over (rev1 SHOULD 1); end card says two counts (rev1 SHOULD 2).
3. Person look at 1366 and 390; Chromebook FPS.

## 2026-12-25 13:50 UTC: G-YARD-5, taken over by session_012aQwm2dTR6Hmws2oujQJwv (G-YARD-4 quiet since 12-24 23:05); lock `claude/claim-g-yard-5`, work branch `claude/sleepy-davinci-3sltz0`
Base: G-YARD-4 `6d5bd7b43` merged onto board `eb848802c` (focus-cart kept from the board). Job: GAME-DEPTH-AUDIT Yard L1 ("actual physical crane grab, carry and snap of same labelled block ... no arbitrary lanes; Undo and drag accessible") and L2 ("one coherent build adventure").
**Before:** every load order was tap + / − on a panel, Send; the crane only moved after he answered. **After: THE CRANE CAB, he runs the crane.**
### Built (world.js `W.cab`, game.js "THE CRANE CAB", yard.css)
- A timber gantry crane over the loading place: four posts, two rails, a bridge that rolls between the supply stacks (behind) and his wagon (in front), a brass trolley, a rope and a hook that **swings** with every push (damped pendulum; Calm: barely). Supply stacks on pallets: real slabs (100), beams (10), blocks (1) with their value tags (no slab stack below 100). He stands at the crane, not behind the wagon.
- **Grab:** over a stack the hook comes down and each grab hangs one more real piece in the sling; the sling's running value counts on beside it (10, 20, 30 ...; up to ten pieces). **Drop:** over the wagon the pieces go in one by one (each one `change()`, so ten blocks still slide into one beam in front of him). **Lift off:** over his wagon the hook takes the piece under it (taking a block when he has none breaks a beam into ten, as before); **Put back** carries it to its stack. **Undo** puts back his last drop or lift (or empties the sling).
- Controls: arrows / WASD drive (bridge and trolley, settles onto the stop he lets go near), Space by position (over a stack: grab one more; over the wagon: drop or lift more; hold = repeat), Backspace/Z Undo, Enter Send; mouse/touch: drag in the yard and the crane follows, tap a stack = grab there, tap the wagon = drop (or lift the piece he tapped); a button per stack (tap = the crane grabs one), one big button that says what it will do (Grab / Drop in wagon / Lift off / Put back). Send waits while pieces hang in the sling. A gold ring shows where the hook will come down.
- Where: load orders (build, place, join, sum, est, near, jump, part) in normal runs, so Part 1 *Load it* (crane from empty), Part 3 *Fix the load* (lift off the crew's extras, crane on what is missing) and the add/take-away levels (start load on the wagon, he cranes on or lifts off). Not in the finales, keypad levels, The Quarry, K3, D5 or Part 2 (count the three wagons). Level K: bigger stacks, a closer camera.
- Earned equipment: the second treadwheel (first finished tower) now makes the crane drive and lift faster (`hoistSpeed` 1.6 also drives the cab).
- Nothing changed in the bank, the judge, what is sent, the server check or pay. `?cab=0` = the old + / − panel (kept for comparison and for the + / − tests).
### Catalog picks (GAME-FEATURE-CATALOG)
001 physical number building (real tens/ones carried and placed); 002 world-linked correctness (his load goes up into the tower/wall/bridge); 015 natural grip (the hook really grips the pieces it carries, same labels); 019 precision (swinging hook, landing ring, settle-on-stop assist, no false credit); 020 world manipulation (he operates the gantry); 032 three mission states (load it with the crane / check the wagons / fix the crew's load with lift-off), 037 build-and-test (finished builds tested: roof drop, mule crosses the bridge, existing); 054 earned equipment (faster crane from the tower); 081/082 keyboard and one-finger parity; 084 Undo. Families: 01-10, 11-20, 31-40, 51-60, 81-90.
### Checks (emulated Chromium + SwiftShader, not a Chromebook; no sound)
- `YARD_ONLY=cab node v2/tests/yard.js` (new): **1366 keys only**: drive to each stack, Space grabs, Send closed while the sling holds pieces, drive to the wagon, Space drops, Enter: judged right. **390 taps**: tap the wagon lifts a piece off, Send waits, button says Put back, Undo restores, a tapped block lands, buttons on screen, not wider than the screen, `?cab=0` gives + / −. Both ok, 0 page errors.
- Own play: B1 1366 keys 3 orders loaded exactly (112, 300, 278); D1 1366 and 390 lift-off/put back/undo; K1 1366 (4 blocks land, tally); B1 911x512 (150% zoom size) part 3 "Fix it! The crew loaded 575 / Build 755" with the crew load on the wagon. Looked at every frame named.
### Art brief (WRITTEN, NOT SENT: the owner of the next art pass sends it per CLAUDE.md (d))
- `game-e5-boy-crane` (1024x1536, transparent PNG → webp, Builders' Yard crane shot, standing left of the gantry, about 1.6 m tall in the world): "Original illustration in the same painted style as game-e5-workers and dash-act-yehuda: a frum boy about 9, white shirt, dark trousers, kippah, both hands on two tall wooden crane levers on a little timber platform, looking up and to the right at a hook; warm late-afternoon light; full body, feet on the platform; transparent background; no text." Until it comes, the existing Yehuda cut-out (thumbs up) stands at the crane.
### Next (exact)
1. Fresh review (REV-G-YARD-5, not me) at the exact SHA on the board row: cold play B1 (all three parts), D1 (take away), K1 at 1366 keys and 390 taps; does he choose the crane over the old panel feel; is it slower for a fluent boy (target: a 3-digit build in about 6 s by taps).
2. SHOULDs I know: on a phone the bridge beam crosses the stack row while over the wagon; the wagon's start sign stays (by design, it names the given number); the crane's own swing could matter more (a precise drop bonus) once a person has played it.
3. COORD: integrate this seat's Yard commits with G-YARD-4's (same branch); person look at 1366 and 390 on `/games/yard/index.html?lv=B1`, `?lv=D1`, `?lv=K1` (before: add `&cab=0`); Chromebook FPS.

## 2026-12-25 G-YARD-5 fix after REV-G-YARD-5 (NOT PASSED, 1 MUST) — same owner session_012aQwm2dTR6Hmws2oujQJwv
- **M1 fixed:** Send stayed shut after a piece lifted off the wagon was put back on its stack (the put-back path never ran `tally()`). `cabSync()` now sets Send from the load (`loadShut()`, the same rule `tally()` uses) whenever the sling is empty.
  Test: `v2/tests/yard.js` cab 390 now lifts twice and puts each back, then needs Send open on a load that is not the start.
- **SHOULD done:** keys let go glide the crane onto the stop just ahead (`W.cab.drive(0,0)` picks the nearest stack or wagon within 1.9 of a point 0.6 ahead), so a low frame rate no longer overshoots and a short tap reaches the next stack.
- **SHOULD done:** the k+7 sibling after a miss is a new order: its tag reads "One more like it:" (the k+2 re-ask stays "Again:"); both still pay nothing.
- Open SHOULD: fluent tap builds 4-15 s vs a 6 s aim (multi-grab idea); not changed here.
- Checks: `YARD_ONLY=cab node v2/tests/yard.js` all ok (1366 keys, 390 taps with put back).

## REV-G-YARD-5B SHOULDs fixed (DEC25, session_012aQwm2dTR6Hmws2oujQJwv)
- **SHOULD-1 (keys over the wagon):** each pile on his wagon is now its own stop (`cabStops()` in world.js: every stack, plus the middle of each place's pile from the load's `span`; the wagon's middle only when it is empty). Letting go of ← → over the wagon settles on the next pile; past the last pile it goes back onto it, never off the wagon. The settle pulls to the nearest stop only. Proof (own play, 1366, keys only): A8 37 + 10, from the blocks one ← tap → beams (−2.05), → → blocks (−0.49), stays there; A9 30 − 10: Space over the beams lifts a beam (load 30 → 20). 0 page errors.
- **SHOULD-2 (jump miss line):** the trade line ("Trade 10 blocks for a beam: 170.") now shows only when his load is the skipped trade (off by 10, 100, 110 or 90 the trade's way); any other miss keeps its pieces line. Proof (J3): 169 + 1 sent 160 → "Trade 10 blocks for a beam: 170."; 119 + 1 sent 130 → "1 beam too many."; 190 − 1 sent 89 → "1 slab missing."

## K1-YARD: the pre-reader Yard (DEC25, session_012aQwm2dTR6Hmws2oujQJwv, lock `claude/claim-k1-yard`)
The lane is Meir's K1 mandate, `docs/v2-all/K1-GAME-OVERHAUL.md`: "a child learning ABC cannot be assumed to read". It applies to the Level K load orders (K1 count 1-10, K2 ten and some more, K4/K6/K7 put together and take away, K5 count by tens), and to any load level with `?pre=1` (a G1 boy working at K level). `?pre=0` turns it off. game.js section "K1-YARD", css "K1-YARD".
- **The order is a picture.** It shows the number and its pieces in ten-frames (blocks; from K2 on, a blue beam is ten), and the voice reads it: "Load 3 blocks.", "You have 4. Put on 2 more.", "The crew loaded 6. Make it 4." A big ear button says it again. Take-away pieces are crossed out, and pieces to put on are dashed. The card has no words to read except the small tag beside its picture (an eye for Watch me, two hands for Together).
- **Only the stacks he needs.** K1 shows the block stack only. A beam stack appears only when the number is 10 or more (not on K1). On K1, ten blocks trade into a beam in front of him, as the mandate asks ("ten ones combine visibly into one ten").
- **Watch me.** It comes the first time he meets the level (`P.pre[lv].seen`) and again after the same mistake twice. The crane loads the smallest order by itself, one piece at a time. A hand shows each touch (the stack, then the wagon), the voice counts each piece as it lands, and a big number rises over the wagon. The panel cannot be touched, and nothing is scored or paid (`S.paid`; `send()` returns for a demo). It ends with the hand on Send and "3. Just right! Now you."
- **Together.** A new order. The hand shows the next touch (the stack, the wagon if the sling is full or the load is too big, or Send when the load is right). A wrong Send is not a miss: "You have 6. The order is 5. Take 1 off.", and his load stays. Nothing is scored or paid. A right Send says "Just right! Now you do one."
- **His own orders** are scored as always: the judge, the server and the money are unchanged.
  - Every piece that lands is counted with its number over the wagon, and aloud.
  - A miss says "You have 8. The order is 7. 1 block too many." The world shows it as before: extra pieces tumble off and missing places glow.
  - The same mistake twice brings Watch me back, then Together, then a new order. This replaces the text "How to do it" card for pre-readers.
- **Earned.** Counting all K levels together (`P.pre[*].wins`): 3 rights on his own, first try, earn a faster crane; 6 earn yard lanterns; 10 earn golden capstones. They go through `gear()` / `W.upgrades`, with a banner and a spoken line. Watch me, Together, a helped order or a repeated order never earn.
- **No voice.** `preSay` goes on by a reading clock, and the picture, the hand and the counting number still show every step.
- **Not in this slice:**
  - K3 (make ten), K8 (find the wagon) and K9 (line up) are tap and keypad kinds, not crane loads.
  - Part 2 "Check the wagons" orders keep their old card, which is spoken.
  - The money pill and the story opening are unchanged; the receipt lane is separate.
  - The Pause/Send/Grab buttons keep their words (button kit rule). Watch me shows them being pressed.
- **Checks:** `YARD_ONLY=pre node v2/tests/yard.js` runs four checks:
  - 1366 by keys, and 390 by taps: Watch me counted aloud and not scored; Together, a wrong load fixed and not a miss; his own picture order counted; the same miss twice brings Watch me back.
  - 390 with a voice that never speaks: the demo still runs on its clock.
  - Unlock: the 3rd own right earns the faster crane.
  - `PRE_ONLY=1366,390,mute,unlock` picks which to run.
- **Coordination.** Enterprise's K1-AUDITION (lock `claude/claim-k1-audition-2`) names Yard as its next audit. Read its findings when posted and fold them in. A fresh reviewer, never the builder, reviews this.
