# HANDOFF: The Last Cable Car (board row C-MEAS; lock branch claude/claim-game-C-MEAS)

Seat: session_018i8rBuPTtxk7ezJUKMibRk, 2026-12-20; taken over 2026-12-21 04:05 UTC by session_018i8rBufPMNMpzCDEAbRbME. Card: `docs/v2-all/pieces/cable-car.md`.

## Done
- The game, playable end to end (bank.js, game.js, cable.css, index.html): 9 stops (T1-T3 time, U1-U5 units, FN the last cable car).
- half.js: g3-math/time3 (lv T1,T2,T3), g3-math/unit3 (lv U1,U2), g4-math/unit5 (lv U3,U4,U5) open it; taken over from The Sky Bridges (its EL and UN levels stay in its bank, unmapped). program.json and mk.py (GID 'last cable car') changed; plan.js and data.js made again with `python3 docs/v2-all/program/mk.py`.
- No other measuring lesson is without a game (checked every g0-g8 lesson with clock, length, capacity, weight or unit words: all mapped).
- Tests: `v2/tests/cable-car.js` (bank worked twice; 1366 trip with the same slip twice → teaching; 390 miss layout; the map). game-mistakes.js adapter: clean.
- /all/ button. Picture order GAME-MEAS-1 emailed 2026-12-20 (`docs/art-orders/GAME-MEAS-1.md`).

## Decided (and why)
- Its own story and place: the bunk's one-day trip (Market Street already has Erev Shabbos and the clock tower). The library's six unused painted places carry it until GAME-MEAS-1 arrives.
- The day moves with the work (light from morning to dusk), never a timer. The miss cost: the trail marker goes back one flag and the job comes again as a new one.
- The watch: drag the long hand (the short hand follows like a real watch), or the short hand alone; −1 / +1 for the last minute. No digital readout while setting (it would give the answer away).
- Type the number for read, how long and units; tap < = > for compare. From a lesson, the lesson's stops in a row, 6 jobs each (18 for time3 and unit5, 12 for unit3).

## Fresh review 1 (bea9a1aaf, `docs/v2-all/reviews/cable-car-rev1.json`)
Scores 1-11: story 2, suspense 2, movement 2, graphics 3, feel 3, mistakes 4, new 3, progress 3, sound 3, skill 3, teaches 3; words 1; feel 3;
pairs time3 4, unit3 4, unit5 3. No wrong answers (3000 runs a level).
Fixed after it: the three wrong lines (the "past the 7" line now uses his numbers; "next hour" only when the job crosses 12; no finale time
other than 6:45 for the last car); plain words (multiply, not times; "Turn the hands to the end time"; "Compare ... Tap <, = or >"; level names;
"on the trail"); the watch only goes forward on minutes later; unit5 opens on multiply-then-add (U3 mixes one unit and two parts, the board,
the rope, the boat); the units stops are now the lesson's table he fills (? cell takes his typing; after the first job the middle columns
hide, so he multiplies instead of adding on; a miss puts the right number in the table).

## 2026-12-21 04:05-05:10 UTC: GAME-MEAS-1 placed (session_018i8rBufPMNMpzCDEAbRbME, took the seat over; quiet since 12-20 18:00)
- All 17 pictures in play: cc-title (start and map), cc-open-1..3 (the story; cc-open-3 is also the last-car payoff), Rebbe Adler beside the
  card (`cast()`, `pose()`: the watch on time jobs, thinking on units jobs and after a miss, thumbs up after a right, cheering at a stop's end;
  hidden on a phone, where he stands in "How to do it" instead), the bunk walking one step a job (`walk()`, `--cc-p`; a miss walks them back;
  1366: in the open space left of the card; phone: the gap above the card), the bunk walking on between stops, the payoff with the bunk and
  Rebbe cheering, cc-car (glides on the Peak; at the Last Cable Car it comes in from behind the card job by job), the painted watch face and
  hands (code still draws the 12 numbers, the green answer hands and the wound band; the face's centre and the hands' pivots are measured in
  game.js: CX, CY, VX, VY, VS, FS, `hand()`), cc-jugs (gal, qt), cc-rope (yd), cc-apples-sack (lb). The watch is bigger (300 px; phone 210).
- Fixed: a wrong answer on a read or set job said "Count to the next hour. Then count to the end." (the "how long" line). Now: "Short hand: the
  hour. Long hand: the minutes." New test line in `v2/tests/cable-car.js` (flags 11 jobs on the old bank, 0 now).
- Checks: cable-car.js 4 ok 0 fails; game-mistakes cable-car 540 items clean; half.js 0 fails; looked at 1366x768 and 390x844 (job, miss,
  How to do it, between stops, payoff, map, story, dusk finale). Catalog rows: "used by" filled for every cc-* picture.
- Look page (screens at 1366 and 390, private): https://claude.ai/artifact/LjPJDcEU1jynud1QVsD2N6
- Not changed: ft still uses wood-board-grain-lines, m/km tape-measure-hook, kg bake-scale, L cn-food-water (no GAME-MEAS-1 picture for them).

## 2026-12-21 05:40 UTC: fresh review 2 (`docs/v2-all/reviews/cable-car-rev2.json`, a fresh agent) and its must-fixes
- Scores 1-11: 3 2 3 4 3 4 3 3 3 4 3; words 1; feel 3; pairs time3 4, unit3 4, unit5 4; 0 wrong answers (5000 runs a job).
- FIXED (must-fixes): "Count to the next hour..." only on a later/long job that crosses the hour (else "Count on from the start to the end.");
  the 'half' slip ("Add the minutes after the hour too.") only when it crosses; finale doors open before 6:45 (`before45`). Test lines added
  (the old bank fails them: 560 problems).
- FIXED (words): T2 "turn the hands on" (not "wind"); "Past the 5 is 25. Then count the small marks."; how-long lines say where it ends
  ("The walk starts at 10:15. It ends at 11:01." / "We line up at 5:15. The car comes at 5:51."); the top bar is "Whole trip" (the dots are
  this stop). Also: the teaching opens on every repeat of a mistake (was only the 2nd); no full table on small-to-big jobs (he could count the
  columns); the bunk is hidden on a phone (it floated in the sky).
- Still open from rev2 (in its order): 3 suspense (a corner watch with the trip's real time moving to 6:45; the next car coming in on the
  last 2 jobs of a stop), 4 story (the opening on a lesson trip too; each stop's times fit its time of day and end before 6:45), 5 feel (units
  and compare jobs act on the scene: pour quarts into the gallon jug, a balance that tips), 6 right-answer kick, 7 idle motion for Rebbe and
  the boys (and the boys passing in front of Rebbe), 8 a surprise every two stops, 9 a souvenir per stop on the map, 10 Rebbe's voice lines.
  Two-part hours and minutes are always multiples of 5 (small note).

## Next (in order)
0. **Fresh review 2 (asked 2026-12-21, CABLE-ART-2):** a reviewer who did not build it plays it at 1366 and 390 and scores the 11 GREAT-GAMES
   ingredients; the graphics, story and movement scores were waiting on these pictures. Then fix its notes.
1. Still under 4: suspense (and story and movement until review 2 says otherwise). A stronger rush in the last 3 jobs of each stop and a run-of-5 trick; then a fresh review 2.
2. DONE 2026-12-21 (above): when GAME-MEAS-1 arrives (Drive "Tashbar Art Inbox"): add to art/ with catalog rows; put in Rebbe Adler beside the card (pose by right/miss/think), the bunk walking along the trail at the bottom of each place (the progress), the cable car gliding on the peak and dusk, the opening scenes and the payoff cheer, the painted watch face and hands (replace the code-drawn marks and hands), the jugs/rope/apples for units.
3. Fresh review again; when every score is 4+, open the pull request to main (v2/ and art/ only) and post RULES KEPT FOR 2.0.

## Open problems
- Graphics and story wait for art (no people yet). FN and the map's farm share g1-harvest-market-bg with The Fruit Cart (focus-cart) until the kit.

## How to check
- `node v2/tests/cable-car.js` · `node -e "require('./v2/tests/half.js')().then(r=>console.log(r.fails))"` · `node docs/v2-all/program/game-mistakes.js cable-car -v`
- Look: `V2_OUT=/tmp/x node v2/build.js`, serve it, open /games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2,T3&from=lesson at 1366x768 and 390x844.

## 2026-12-21 06:30 UTC: rev2 items 3 and 4 done
- 3 suspense: in every stop's last 3 jobs "The car is coming!" (banner once), the stronger music, the light pulses, a red tag "The car: N more" in the trail, and a cable car comes in on the cable one step a right answer (`--cc-q`; the finale keeps the whole-level car). No timer. Looked at 1366 and 390.
- 4 story: each stop's times fit its time of day (Peak 8-11, Treehouses 9-12, Lake 12-2; the finale's doors before 6:45, tested).
- 06:45: 6 (the boys jump on a right answer) and 7 (the Rebbe breathes while he waits) DONE.
- NEXT: rev2 items 5, 8-10 (units/compare act on the scene, a surprise every two stops, souvenir per stop on the map, Rebbe voice lines), then fresh review rev3.
- 07:50: rev2 1 (story) DONE: a boy who comes from a lesson sees the 3-scene opening once too (Skip is there). The boys walking past Rebbe in the finale is kept: they walk with him to the car.
- 08:05: rev2 7 (surprise) DONE for time stops: on every second stop of a trip, job 3 is "The watch stopped!": he sets the stopped watch by the station clock. Units stops still need their own surprise.
- 08:25: rev2 5 (feel) DONE in part: a right units answer lays out the big units one by one with the small units counted on (1 ft: 12 in, 24 in ... + 11 in); on a compare the bigger side grows and the sign fills in. A pour or a balance needs art.
- Still open: 7 for units stops; 8 (keepsakes) and 5 (pour, balance) wait on order `docs/art-orders/GAME-MEAS-2.md` (written, TO SEND); 9 (recorded Rebbe lines) waits on a HOS QUESTION in that order. Then fresh review rev3.
- Seen on the way (not this lane): `v2/tests/half.js` fails "Handoff g2-math/pv1: Learn it again did not start the teaching again" since the L-23 yard commits; left for the L-23 seat.

## 2026-12-21 10:10 UTC: fresh review 3 (`docs/v2-all/reviews/cable-car-rev3.json`, commit dc688fec0) and its fixes
- Review: 1-11 = 4 4 4 4 3 4 3 3 3 4 4; words 3 (was 1); feel 4 (was 3); pairs 4/4/4; 0 wrong answers in 76,000 jobs.
- FIXED: every finale time is before the 6:45 last car (`by645` in bank.js; tested); "The car comes in N jobs"; the slips "same" ("You wrote the same number. Change it to quarts.") and "other" ("Read the job again. Check each number."); the start card "Keep the trip on time."; the payoff "We made the last cable car home!"; at 390 the stop name stays on one line and the tag sits under it.
- 10:30: rev3 5 DONE: the scene pushes in a little on every right answer; on every 3 in a row the Rebbe cheers and the boys jump high, with a sparkle.
- Preview page of tonight's screens (both games, version 1b07f502e): https://claude.ai/artifact/SSiCwzzYeTHuVAwm5hemgz
- 10:45: rev3 7 DONE for units stops: on every second stop, job 3 is "Someone needs help!": a man at the stand asks for the same kind of job.
- Still open, in rev3.s order: 8 keepsakes and 9 recorded Rebbe lines (order GAME-MEAS-2, TO SEND); 10 compare jobs on a balance or a strip (needs cc-balance from GAME-MEAS-2); the shared banner covers the start of the question for about 2 s at 1366 (stage owner); the "then add N" line could wait until the first miss.

- 2026-12-21 15:40: recorded voices are not made yet ("another few days"). Item 9 (Rebbe's recorded lines) WAITS on the voices; until then the device voice reads them. Nothing to order.

## 2026-12-22 G-CABLE (MONDAY section 2; session_01DTZeS8dgEMZRkCwh8X49HY, lock `claude/claim-g-cable`, work branch `claude/intelligent-bardeen-ixry0j`)
Took the seat over (cable-car quiet since 12-21 15:09, two-hour rule). HoS ask, his words: "Upgrade ALL games to be genuinely exciting,
immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk."
- **The ride (movement, danger, suspense):** between two stops of a trip the bunk rides the cable car: the place he leaves slides away and the
  next one slides in, the car sways on its cable (pivot at its grip). Half way something happens, in turn: a gust of wind (the car swings hard),
  a bump at a cable tower, the car slows. The car stops, safe; the event is on the scene (orange pill + label by the car, never over the job);
  Rebbe needs one job from the stop just finished (review of what he just mastered; paid like any job, the trip bar counts it). Right: the car
  rides on and comes in at the next stop ("Go on" card, as before). A miss: the usual miss, then a new ride job. No timer anywhere.
- **Compare in two steps (rev3 item 10, "the dullest 20 s"):** step 1 is the lesson's move, "change it to the small unit first": both amounts
  at the top, the units table and the pad for the left amount (`CABLEBANK.conv`, judged by `judge()`, its own slips and why lines). Step 2: both
  amounts on one measuring strip in the same small unit (two bars grow), then he taps (or types) the sign. A miss on step 1 shows the right
  number and goes on to step 2; the item pays only if both steps are right the first time.
- **Keyboard everywhere:** the watch turns with the arrow keys (Shift: 5 minutes), Enter sets; digits, Backspace/Delete and Enter on the pad;
  < = > (or , .) on the signs.
- **Rebbe's humor (warm, true, never about a wrong answer):** a bubble by him (1366) or under the bar (phone) on 3, 6 and 9 in a row, when the
  car comes, on the finale's last job ("The doors are open. One more job and we ride!"), and on each ride; never the same line twice in a row;
  never spoken over a job, never over the card (tested).
- Faster: the next job comes 0.2-0.3 s sooner after a right answer.
- Checks: `node v2/tests/cable-car.js` 5 ok, 0 fails (new 2d: watch by keyboard, compare in two steps, the ride's job and arrival, bubble
  off the card); `node docs/v2-all/program/game-mistakes.js cable-car` 540 items clean. Looked at 1366x768 and 390x844: the ride (gust, label,
  car), compare step 1 and step 2 (the strip), a bubble, the arrival. Simulated only; no Chromebook FPS yet (DOM + CSS transforms only, no 3D).
- **Fresh review 4** (`docs/v2-all/reviews/cable-car-rev4.json`, a fresh agent, commit aaa91f062): 1-11 = 4 4 4 4 4 4 4 3 3 4 4; words 3; feel 4;
  pairs time3 4, unit3 4, unit5 4; **0 wrong answers in 112,000 jobs** (plus every compare's first step). Up from rev3: 5, 7, 10.
  FIXED after it: compare step 2 miss says the strip's numbers ("3,000 milliliters is more than 2,750. Tap >."); "Nine in a row" only at 9
  (later: lines with no count); the finale's last job says "The doors are open..." and the finale's last stretch has its own cue; no
  "The car is coming!" banner over the jar, bubble or miss bar (the red tag and Rebbe say it); compare step 1 said in full words, two-part
  minutes in 5s; on a phone the ride's event (car big, the label) shows for about 2 s before the job card.
- **Still under 4 (next, in order):** 8 progress he keeps (a keepsake per stop on the map; a trip clock toward 6:45), 9 Rebbe's recorded
  voice (waits on the voices, HOS QUESTION in GAME-MEAS-2), words 3 (break up the run of "big to small" at The Farm; hide "then add N"
  until the first miss), the 56-minute jobs (lesson max 55). Then a person look at 1366 and phone, and a real Chromebook frame rate.
- Playable (board, rebuilt from claude/v2-all every half hour): https://tashbar-learning-v2--board-att1d7su.web.app/games/cable-car/index.html?skill=MATH.MEAS.L04.07&lv=T1,T2,T3&from=lesson
  (units: `?skill=MATH.MEAS.L05.01&lv=U1,U2&from=lesson`, two-part: `?skill=MATH.MEAS.L05.02&lv=U3,U4,U5&from=lesson`).
- **12-22 later: rev4 item 8 (progress he keeps) in part:** every stop he finishes sends a postcard of its own place (its painting, no new
  art). The end card shows the trip's postcards (new ones flip in with "New!", "2 new postcards for your trip!"); the map keeps them all
  ("Postcards: 2 of 9", the missing ones blank). Looked at 1366 and 390 (end card, map). Still open for 8: a trip clock toward 6:45.
- **12-22 later: more rev4 notes done:** no "minutes later"/"how long" job over 55 minutes (0 in 180,000); The Farm's six jobs now have a
  compare (big to small first) in the middle; "then add N" on two-part jobs shows only after a miss. Tests 5 ok; game-mistakes clean.
- **Fresh review 5** (`docs/v2-all/reviews/cable-car-rev5.json`, commit ace627704): 1-11 = 4 4 4 4 4 4 4 4 3 4 4; words 3; feel 4; pairs
  4/4/4; **0 wrong answers in 168,000 jobs** (+27,000 compare first steps); 8 of the rev4 notes fixed. FIXED after it: a stop's stars count
  only its own misses (the end card the trip's); a compare's miss table ends at the real amount (gal 1 2 … 5 / qt 4 8 … 20 over "20 < 21");
  on a phone Rebbe's bubble no longer sits on the job (phone: the ride's event label only); the visitor comes once a stop with a line for
  its place ("The lighthouse keeper needs help."); "The canoe ride starts at … It ends at …".
- **Still open (next, in order):** 9 sound (Rebbe's recorded voice; waits on the voices); finale times in order toward 6:45 with a small trip
  watch (decide: a second clock may confuse boys learning to read the watch); the phone miss bar covers the stop name row; The Farm still
  mostly big-to-small (that is the stop's skill). Then a person look at 1366 + phone and a Chromebook frame rate.

## G-CABLE 12-22 (late): finale in order, phone miss bar
- The Last Cable Car's evening now runs in order: snack (ends 5:17-5:29), the watch (5:30-5:39), the walk (starts 5:40-5:45), line up (starts 6:10-6:15, car 6:22-6:34), doors (6:35-6:44). Each job starts after the one before ends; all before 6:45 (bank.js FWIN/inWin; the old by645/before45 removed). New test line in `v2/tests/cable-car.js`.
- Phone: the miss bar sits under the stop-name row (cable.css `.gk-miss.gk-top{top:112px}` at <=700px; game-kit.css untouched).
- Checks: cable-car.js 5 ok 0 fails; game-mistakes cable-car 540 items clean; looked at 390 (Farm miss, finale miss) and 1366 (Farm miss).
- Still open: a person look, Chromebook FPS, recorded voice; the claimed fresh review (claude/claim-rev-g-cable) has no file yet.

## G-CABLE 2026-12-23: THE SKY LINE, the game loop first (session_0185JPkvc2SPVbKe7jkx2jbJ; took the seat over at 01:00 UTC, quiet since 12-22 16:34; lane copy at ab1672f40; work branch `claude/hopeful-gauss-lvuupg`)
HoS ask, his words (MONDAY "GAME LOOP FIRST", 2026-12-22): "a real normal racing game, not a quiz with effects"; games "above Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks ... quick decisions that need the skill; replay across levels. Never a quiz in a new skin."
- **Before:** every job was a card in front of a still painting (type the time, turn the hands, type the number); the car moved only between stops. Still playable with `?card=1`.
- **After (`sky.js`, a 2D canvas, side on):** every stop is a ride he drives. Three cables one above the other: Up/Down (arrows, W S, tap above or below the car, swipe, the big buttons) hops the grip to the next cable, the car swinging under it; Right/D faster, Left/A brake (to a dead stop: no clock on his thinking; the car also eases off by itself before each gate). On the line: gust clouds (shove and slow the car), the eagle that flies down the line (humor: "That eagle has no ticket!"), tall snowy pines under the low cable, crystal rows (count, a record per stop, 60 and 150 in all unlock Wind fins and a Crystal magnet), the gold cable (free speed), the blue rival car (Rebbe Gross's bunk; it stays in the race; passing it and beating it in are cheered), and after every gate the course changes (Valley Run, Windy Ridge with cables riding up and down, Eagle Canyon, Crystal Run). Each stop's keepsake (GAME-MEAS-2 #4) is hidden once on the line; he keeps it in his trip box on the map.
- **The skill is the move:** every job is a gate of three platform boards across the three cables (`CABLEBANK.choices(e)`): the answer and two slips boys really make (the hour hand read as the next hour, the number the long hand is near read as the minutes, 5s and small marks miscounted; minutes taken away like hundreds, only to the hour; added instead of multiplied, used 10, one group too many or few; the two numbers side by side, the small part forgotten). Every board is judged by `judge()` (one right, slips named); places shuffled fairly (33/33/33 on every stop, tested); a compare keeps < = > in order and keeps its two steps (first change to the small unit at a gate, then the sign at a gate, with the strip, and the balance on a weight compare). Set-the-watch jobs are **tower stops**: the car pulls in and stops, he turns the hands (the old watch, keys too), a right setting launches the car.
- **A right gate** swings open, the car bursts through faster (bigger with the streak), sparks. **A wrong gate** stays shut: the car bumps it and stops dead, swinging; the true board turns green, the why line and model show in the ask card, the miss bar (How to do it, Got it), the trail goes back one flag, the same slip twice opens the teaching (and Back to the lesson); after Got it the car hops to the true cable and rolls on slowly. 10 wrong gates: 45 s for the stop; all right: 18 s (test, 4x speed).
- **Placed GAME-MEAS-2** (Dot, delivered 12-22): cc-jug-gallon and cc-jug-quart (gal, qt jobs), cc-balance (pounds and kilograms compare; tips to the heavier side on a right sign), cc-keepsakes (scaled to 1098x122 for the 1100 px limit). Catalog rows from COORD's aeadb29d2.
- **Art order** `docs/art-orders/GAME-MEAS-3.md` (TO ORDER, nothing waits on it): the bunk inside the car, the rival car, the gate, towers, a painted eagle, a goat, the station.
- **Checks:** `node v2/tests/cable-car.js` 8 ok 0 fails (2a/2b/2d now run the card game with `&card=1`; new 1b boards for 39,334 gates; new 2e: T1 driven to the end card at 1366 with wrong gates and tower stops, the wrong-on-purpose timing, 390 boards and controls); `node docs/v2-all/program/game-mistakes.js cable-car` clean; `node tools/art-catalog.js --check`. Robot runs at 1366 and 390 of T1, U1-U2, U3-U5 to the end card: no page errors; simulated 60 fps, 0 slow frames (headless, NOT a Chromebook).
- **Looked at** 1366x768 and 390x844: the ask over the cables, the three boards, the miss (the car stopped, the true board green), a tower stop, the strip and balance, a keepsake found, the end card (blue car, crystals, record, keepsake, unlock).

### Next (in order)
1. A fresh review (a reviewer who did not build it) on GREAT-GAMES 1-11 and the words, at 1366 and 390; fix its notes.
2. A real Chromebook frame rate (the canvas drops to quality 0 under 30 fps by itself).
3. Between stops of a lesson trip the old one-job review ride is skipped in the Sky Line (the next stop starts at once); FN still mixes every skill. Decide whether a review gate from the stop before should open each next stop.
4. GAME-MEAS-3 when it arrives (how to place: in the order).

## Fresh review 1 of the Sky Line (12-23, a reviewer that did not build it; played T1, T2-T3 at 1366 and U2 at 390, 49-60 fps simulated)
Scores: feel 3, learning drives the action 3, art 4, suspense/rival 2, rewards 3, boards legible 4, wrong choices 3, words 2, phone 3.
Fixed the same day:
- Words: a gate job says "Steer to the end time." (it said "Turn the hands", with no hands to turn); T2 "Minutes later: find the end time"; "Add 1 more minute: 12:01."; "The long hand went past the top. It is the next hour."; "2 more jobs, then the car comes"; U2 "Small units to big: divide". Every joke or figure-of-speech line in sky.js is now a plain line ("Wind! The car slows down.", "Tall trees are on the low cable. Hop up.").
- A real race: the blue car rides about as fast as he does holding Right; a gust, an eagle, a tall tree or a wrong gate (the blue car rides on while his car stops) can lose it, a right gate's boost wins it. It waits at a tower stop and while any card is up (never a clock while he thinks). Robot runs on T2: all right won, 3 wrong won, 6 wrong with crashes lost ("The blue car won this time." on the end card).
- Wrong boards for small-to-big jobs are real mistakes: multiplied (576 for 48 in), the same number (48), took away; big-to-small adds "the same number".
- The section banner never shows over a tower card or a teach card; the teach card's answer line shows only with the last step; "New record!" only when there was a record before.
Still open (review): tower stops are a card over the scene (dock beside a real tower clock: next big step); a miss card covers the phone scene; one progress bar instead of three counters; gates on a phone come close to the car.
