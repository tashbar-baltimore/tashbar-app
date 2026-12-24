# G-WATER HANDOFF: the water race (math: fractions, decimals, percents, integers, number line)

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

Seat from `docs/v2-all/MATH-FINISH-PROMPT.md` section 3. Lock `claude/claim-math-finish-G-WATER`.
Session: session_01XZmJ1bEH2v8bRuYzH2NKJY. Working branch `claude/brave-carson-lfxquw`, merged into `claude/v2-all` after each step.

## 2026-12-23 02:05 UTC-: PASS 2, THE RACE (session_01TScHB2ZrNaVsGXfwZz7GUQ, MONDAY "GAME LOOP FIRST" + "ABOVE MIDBAR DASH")
Took the seat over (river quiet since 12-22 18:02, two-hour rule; lock `claude/claim-g-water-4`, work branch `claude/focused-fermi-638txs`, lane copy at 3c3ca351e).
- HoS ask, his words: "Games go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks ... Never a quiz in a new skin."
- **Before (v2-all 3c3ca351e):** he steers and rows to each rope, but between ropes the river is empty except one rock now and then; nothing to race; a right answer only scores; on the x / ÷ decimal ropes (W9) and the percent ropes (W11) the right number was always between one too-big and one too-small mistake ("pick the middle" passed: W9 47 of 59, W11 8 of 8; and "0.4 as a percent" was always the biggest, 9 of 9).
- **After (world.js pass-2 block, game.js FUN.rival / rockKind / onFast / race on the end card):**
  - **The race to the harbour:** Reb Mendel the timber man (library `game-harbour-docker` on the wood cargo, same boat model) races his barge. He moves only while Yossi's boat moves, so a boy who stops to think loses nothing; a right answer rowed straight through, a fast-water boost and rowing hard win ground; a scrape or a rock costs a little. The race stays close (he eases when far ahead, pushes when far behind). The top tag says "You are ahead!" / "Reb Mendel is ahead"; passing him: banner + his warm line ("Hey! You passed me! Nice rowing!"); the end card: "You beat Reb Mendel to the harbour!" or "Reb Mendel got there first. Race him again!" and races won. It never decides a pass. While a rope waits, a barge that is ahead is drawn already through the rope, so it never sits over the choices.
  - **Right answers drive the boat:** each right rope opens a tongue of fast water 2.5-4.5 m to one side, about 30 m ahead; he steers into it and surges (1.8 s zoom, spray, whoosh, a varied banner). Not in Calm water.
  - **Changing routes and obstacles:** rocks come in formations that change through the run and never repeat back to back: one rock (ropes 1-3), then one / a pair with a gap to find / a slalom, then pair / slalom / a three-rock chicane (ropes 7+). Harmless bumps only slow him.
  - **Humor:** a gull (library `game-harbour-gull-up/down`, 2 frames) swoops onto Reb Mendel's barge once a run and flies off with his lunch ("Come back, gull! That is my sandwich!"); boat-to-boat bump lines; never a line about a wrong answer.
  - **Value habit (MONDAY 7): superseded on merge.** VALUES-2 fixed the same W9/W11 middle-answer habit on v2-all at 59604c98e (02:14 UTC, with its own review values-2-rev1 and per-slip help in help.js); its bank.js is kept, mine dropped (no duplicate). Still open there: the 3.5 x 0.2 'count' why line "7.0 has 1 place. You need 2" (the right 0.7 also shows 1 place).
- **Calm water:** no race, no fast water, no rocks, no gull (Calm turns the drama down; checked: a Calm run records no race).
- **Checks (simulated, headless software GL; NOT a Chromebook):** full 12-rope W0 run with real keys and a planned miss every 4th rope to the dock and end card: race won, 11 fast-water boosts, 6 rocks steered around, 0 page errors; end card fits at 1366x768 and 390x844. `river-monkey` 45 s a size, CPU 4x slower: 0 fails, 0 page errors. `v2/tests/game-mistakes.js`: 17 banks, 0 left. Robot with real keys W1 at 1366: 5 of 5 right, 4 boosts caught, 1 overtake, formations one + pair dodged, 0 page errors. Robot with touch (hold a side of the water, tap Row) W1 at 390x844 with a planned miss: overtake banner and line, miss + How to do it, 0 page errors.
- **Fresh review river-race-rev1** (`docs/v2-gallery/reviews/river-race-rev1.json`, a sonnet subagent that did not build it): 70 W9/W11 picks re-solved, 0 wrong keys, every why line true; suspense 3, steering 4, obstacles 4, humor 4, reward 4, skill is the move 4, words 3. **Its MUST fixed:** the barge bump never shoves the boat while a rope is near. **SHOULDs fixed:** no overtake banner while a rope waits; `W.clear()` also clears fast water and rocks; the race stops when he goes to the map; a counted miss lets Reb Mendel slip 8 m by (stakes without a clock). Rechecked: keyed W1 with a miss every 2nd rope (gull, slalom, 0 errors), river-monkey 30 s a size 0 fails, `--values` river clean.
- **SHOULD left:** the division why lines say "Point straight up" (pre-existing words; plainer: "The point stays in the same place").
- **Open:** a person look on the board preview, Chromebook FPS (the rival is one more boat model + 2 sprites; the fast water is one plane).
- **Next step:** after a person look, extend the race to the boss gorge (Reb Mendel's barge in the rapids) and replace "Point straight up".

## 2026-12-22 17:30-18:30 UTC: HE PILOTS THE BOAT (session_015qUdtmKWiuVGjkD76yBLtY, MONDAY "GAME LOOP FIRST")
Took the seat over (river quiet since 15:13, two-hour rule; lock `claude/claim-g-water-3`, branch `claude/gracious-archimedes-yczbk2`, merged into v2-all).
- **Before:** at every rope the boat stopped; he tapped a channel (or an arrow key picked one) and the boat steered itself there. Robot: the boat stood still at each rope.
- **After (world.js `input/row/linedUp/waiting/flew/snag`, game.js input block):**
  - Hold Left/Right (A/D, or hold the left or right side of the water) to steer; the current pushes the boat off line (more in white water, none in Calm water, a third while a rope is near so it never pulls him out of a channel while he thinks). The bank bumps and slows him.
  - Up/W rows hard (1.3x) and on through the next rope; Down/S back-paddles (0.4x). Space, Enter or the gold Row button rows on.
  - The channel he is in when he crosses the line 10 m before the rope (`COMMIT`) is his answer; `RIVERBANK.judge` decides. A neutral white ring marks the channel he is lined up with (the same on every channel).
  - A boy who thinks: the boat waits at the rope (12 m) with no clock; the Row button shows. A fluent boy holding Up never stops: it counts as a fast trick (boost) and "ropes you rowed right through" on the end card.
  - River rocks (library `game-rock-2.glb`) between ropes after a right rope when no crate comes; a bump only slows him (no score); "Nice steering!" for a dodge; a joke line now and then. None in Calm water.
  - The race: his time per run and best time per stretch (passed runs) on the end card; "Ride it again" is one tap.
- **Checks:** robot fluent 1366 (Up held, steering into the right channel): 0 s stopped, 0 page errors; robot thinking 390 with a planned miss: Row button, ring, miss and recovery, 0 errors; `river-monkey` 45 s both sizes 0 fails; end card checked. Bank unchanged (game-mistakes as before). Simulated only (SwiftShader).
- **Fresh review river-pilot-rev1** (`docs/v2-gallery/reviews/river-pilot-rev1.json`, a sonnet reviewer that did not build it): 4,4,4,3,4,4,3,4,3,4,3, feel 3, words 4; none below 3. Never-steer drivers fail (0/4 holding Up, 1/5 tapping Space). **Its MUST fixed:** a mouse-clicked button no longer takes the steering away (keys steer, Space rows; checked: moved -0.64, rowed). **SHOULDs fixed:** the ring shows only when he is really in a channel; finer steering (half speed) at a rope; the current pulls back toward the middle, never pins him to a bank; a one-time touch hint ("Hold the left or right side of the water to steer. Then tap Row."); the miss buttons say "Next rope", not "Row on". river-monkey 40 s both sizes 0 fails.
- **Open:** SHOULD 3 (on number-line ropes the right place is the middle of the three values 46% of the time; it was so before; a run still needs 10 of 12, and the places are real number-line places, so the fix is to vary the targets in bank.js, not to move channels); feel 3 (rivals on the river would lift it: the shared `stage/race-loop.js` once it is in v2-all); a Chromebook FPS; a person look.
- **Next step:** bank.js W1-W4 'spot' ropes: pick targets so the right value is lowest / middle / highest of the three about equally (game-mistakes G3 spread), then a fresh rev2. Candidates after that: the shared `stage/race-loop.js` (COORD proof, not yet in v2-all) for rivals on the river.

## 2026-12-22 15:20 UTC: river-fun-rev2 SHOULDs (session_011zsETJhg7b3MzrikJCvpFY)
- Fresh review rev2 (`docs/v2-gallery/reviews/river-fun-rev2.json`): no MUST, 0 wrong of 760 re-solved.
- SHOULD 1 fixed: on a phone the bank bubble is placed just below the question card (measured), never on it. Looked at 390.
- SHOULD 3 fixed: one laugh in the sudden rapids, a bank line 2.6 s in ("Splash! Now the keeper is all wet!" and two more; Calm has no surge, so none).
- SHOULD 2 (Chromebook FPS and pace in the fast water) still waits on a real Chromebook.
- Checks: river-monkey (MONKEY_MS=40000) 0 fails.

## Done
- 2026-12-20: seat claimed (lock branch + STATUS F line).
- 2026-12-20: **chapter 1 "The Upper River" playable** in `v2/app/games/river/` (bank.js, help.js, world.js, game.js, river.css, index.html):
  - bank: W1 efr5 (35 ropes), W2 mix5 (18), W3 dec5 (28), W4 afr5 (57) = 138; every right answer checked by a script (0 errors),
    every miss line 10 words or fewer, `game-mistakes.js river` clean (registered there).
  - 3D river (three.js): banks, pines, rocks, peaks, flowing water, wake; the marker rope = a number line with cork floats at every
    mark and boards at the labelled marks; lantern floats mark each channel; the boat waits 12 m before the rope (every mark readable);
    a wrong channel: the boat runs aground on a sand bar 7.5 m before the rope, every channel shows its number (his red, the right one
    green), one line why, "Row on" rows off and through the right channel; the rope comes back 2 later and one like it 6 later.
  - run of 12 (3 review ropes from earlier levels), pass 10; pressure every 3 ropes after 4 of the first 5; driftwood to steer around;
    "Calm water" switch; the rapids (last 4 ropes: faster, white water, boss music; won with at most 1 miss); trick names on fast
    right answers; gear (brass bell, long oars, keeper's flag); story opening (GKIT, harbour cast) and payoff; handoff `?lv=` /
    `?skill=` with "Back to the lesson"; the same mistake twice opens "How to do it" with "Back to the lesson" (until F4 lands).
  - checks: `v2/tests/river-monkey.js` (random tapping) 60 s per size: 0 page errors, no freeze. Looked at 1366 and 390: run, miss,
    reveal, title, opening, map.

## Review 1 (docs/v2-gallery/reviews/river-rev1.json): NOT DONE, scores 3,2,3,3,3,4,3,3,3,3,2; pairs 3,3,4,4
Fixed after it (2026-12-20):
- Bank rebuilt (243 ropes): every wrong channel comes from the number he sees, with its own why line (W1 compare: "3/4 is 9/12.
  5/6 is 10/12."; W3 compare: "Line them up: 0.200 is less than 0.250."); on a spot rope the wrong channels are on marks exactly when
  the right one is (none can be ruled out by place); no channel at 0; "1 tenth" grammar; W2 has 2-whole numbers (2 3/4 vs 11/4 vs
  5/4) and "which mixed number" boards; W3 has word boards ("Steer to 7 tenths": 0.7 / 0.07 / 0.007); W4 ropes in half-size parts so
  "added the bottoms" sits on a mark. Checked by script: 0 wrong keys, 0 untrue why lines, all 10 words or fewer, game-mistakes clean.
- Second job is academic: crates float down with a number; catch only the one equal to your last answer (6/8 for 3/4, 0.70 for 0.7,
  9/4 for 2 1/4), steer around the look-alike (the rope's own wrong channels). Driftwood is gone. Calm water turns crates off.
- Boss: W4's last 6 ropes are the gorge (the boat never fully stops, the rope swings, white water, boss music); other levels 4 rapids.
- World: people of the river on the bank at each rope (Reb Shimon at the first), cheering a right channel; spray from the lanterns and
  a camera kick on a right channel; a stretch per level (W1 morning pines, W2 golden bend, W3 misty narrows, W4 evening approach);
  the harbour shul in the bar grows nearer with every rope and level; the map has a river path with the shul at the end and the
  crates kept; reveal boards staggered and pulled in at the rope ends (phone); boards drop away after a right rope.
- Daily session: 5 runs a day, then "That is today's river" and only the map (FOCUS 2.4). Which look-alike caught him: P.slips
  (localStorage `riverrun1`), for F-LOOP F7 to send to the teacher's view.

## Review 2 (docs/v2-gallery/reviews/river-rev2.json): NOT DONE, scores 3,3,4,3,4,4,3,4,3,4,3; pairs 3,4,3,3
Bank: all items right, every why true. Fixed after it (2026-12-20):
- each run climbs easy -> hard (bank items carry h 1-3; game.js pickRun takes a third of each, in order);
- the same mistake twice teaches THAT mistake (help.js TEACH per level:slip) plus "This one: <rule>";
- W1 compares only efr5's kinds (one bottom a multiple of the other); mirror channels gone; near channels vary sides (G3c clean);
- W3 thousandths ropes and 0.5 = 0.50; W4 take away with mixed numbers, at most 10 adds + 5 takes per bottom;
- words: no "times", no ÷ in W2, no "shot the rapids"/"pushed"/"decide", "1 mark", same-bottom compare line;
- the gorge: rock walls close in, light darker; the harbour shul on the 3D horizon, nearer with progress; lanterns keep clear of boards.
Still open: "no lesson opens the game" (half.js lines come only after the level passes review: the rule); recorded voices (9);
painted scenery (4) and the painted map (8) wait on GAME-RIVER-1; one surprise per level (7).

## Review 3 (docs/v2-gallery/reviews/river-rev3.json): NOT DONE, scores 3,4,4,3,4,4,3,4,3,4,3; pairs 3,4,3,3
Fixed after it (2026-12-20):
- W4: take away that breaks a whole (2 1/4 − 3/4), sums within 1 on a 0-1 rope;
- W3: no mirror channels; thousandths on a 0.x-0.x+1 hundredths rope with swapped-digit look-alikes;
- W1: multiply lines only; compare ropes cut in the biggest bottom;
- the map ends the day after 5 rides (not when sent from a lesson);
- the twin rope is gold;
- revealed boards get their own heights when close;
- words: flood/keeper opening lines, level and payoff lines, plain trick names, "Pick the right number", map stop names.
Still open: W4 finale scene and painted backdrop (art: GAME-RIVER-1); recorded voices; lesson picture on the same slip twice.

## Review 4 (docs/v2-gallery/reviews/river-rev4.json): NOT DONE, scores 3,4,4,3,4,4,3,4,3,4,3; pairs 4,4,4,3
Fixed after it (2026-12-20):
- W4 take-away from a mixed number in afr5's words ("change it to a fraction first"), right lines whole;
- W2 boards: each wrong board has its own line; "You need 3 tenths";
- the question stays up during a miss;
- each stretch its own place (W2 the old lock gates, W3 an eagle, W4 the town's houses: library models);
- each level's payoff its own scene (focus on the harbour painting: the boat, the water steps, the shul, the whole harbour);
- end card "12 ropes right"; plain first hint.
Still open: recorded voices (9); painted scenery/finale/map (art order GAME-RIVER-1); the teacher's view of the look-alikes (F-LOOP F7).

## Review 5 (docs/v2-gallery/reviews/river-rev5.json): scores 3,4,4,3,4,4,4,4,4,4,4; pairs 4,4,4,4 (fun and feel 4)
Fixed after it (2026-12-20):
- each channel is one gold arch;
- "Show me how" draws this rope (marks, the right place green, his choice red);
- the gorge walls close in rope by rope;
- bigger boards in the mist on phones;
- no sevenths or ninths;
- take-away ropes 0 to 1;
- best streak capped at the ropes;
- hints match the rope kind; item 76 line fixed.
Under 4 and waiting on art (GAME-RIVER-1): story (its own finale and on-the-way paintings) and graphics (painted backdrop).
Also waiting: the teacher's view of P.slips waits on F-LOOP F7.

## Review 6 (docs/v2-gallery/reviews/river-rev6.json): 3,4,4,3,4,4,4,4,4,4,4; pairs 4,4,4,4
Story (1) and graphics (4) are the two points under 4: story waits on art; graphics' code part (boards on the phone) fixed after it.
Done since: half.js lines g4-math/efr5 mix5 dec5 afr5 -> river W1-W4 (dec5 moved from the Harbour Pilot); GAMES 'river'.
Chapter 2 The Middle River BUILT (bank W5 ufr6 61 ropes, W6 mfr6 41, W7 dfr6 37; all answers checked; game-mistakes clean; moods c5-c7;
cargo: wood for the new aron; How to do it + per-mistake teaching). NOT yet reviewed; no half.js lines for g5 yet.

## 2026-12-22 afternoon: HUMOR, DANGER, SUSPENSE (session_011zsETJhg7b3MzrikJCvpFY, took G-WATER over at 14:15 UTC, quiet since 06:55; branch `claude/relaxed-ride-mrnaxa`, in v2-all; lock `claude/claim-g-water-2`)
- **Sudden rapids:** once a run, after the 6th rope (before the fast water at the end), the river turns white with no warning ("Sudden rapids! Hold on tight!", a splash): about 5 s of white water between ropes, a crate may come down in it (the same academic catch), then calm ("Whew! Through the rapids!"). Never while a rope waits: the next rope comes only after (whenClear). Calm water: none.
- **The creaking rope:** at the first rope of the fast water the keeper says "Creak! That old rope groans. The right channel is the safe way." (the rope already sways there).
- **Warm humor:** the river's people (keeper, men, boy: library pictures) say a funny line after ropes 3 and 8 ("I rowed once. I went in circles!"); never about a miss; a bubble at the edge (`.rv-say`), removed the moment a rope's gates are up; never the same line twice in a row.
- Checks: `MONKEY_MS=40000 node v2/tests/river-monkey.js` 0 fails both sizes; `game-mistakes.js river` clean; a full W1 run with right answers (scratch look script): surge 1, crates caught in it, creak and bank lines, 0 page errors. Looked at 1366 and 390 (surge with crate, bubbles).
- Fresh review `docs/v2-gallery/reviews/river-fun-rev1.json`: 3-4, none below 3; its 5 MUST fixed: the creak line is short (10 words or fewer), shows before the rope rises, not in Calm; no second crate on the surge rope; the phone bubble sits at 15% (clear of the hint); plain lines (no idioms); 10 bank lines after ropes 2, 4 and 8. river-monkey 0 fails.
- NEXT (exact): real Chromebook FPS; a person look; a creak sound when one is in the library (none now).

## MONDAY 2026-12-22 (seat taken over by session_015qUdtjtnuV3Y8i7Fu6H4qE, two-hour rule; work branch claude/youthful-heisenberg-9jiq15, merged into claude/v2-all)
Done:
- **The voice read 7/12 as a date.** `STAGE.sayable` (v2/app/stage/stage.js) runs inside `STAGE.speak`, so every lesson, game, help and
  miss line reads 7/12 as "7 twelfths", 1/4 as "1 fourth", 2 3/4 as "2 and 3 fourths", 4.8 / 4 as "4.8 divided by 4"; real dates
  (12/21/2026, "Dec 7/12") stay dates. Test: `node v2/tests/sayable.js` (9 lines).
- **The bridge is a readable true number line** (world.js spawnGate): the rope spans the river (RA 7 -> 8.2), is twice as thick and
  sits higher; a white stake at every mark (a ruler's ticks; the corks stay); the label plaques are as big as the gap between labelled
  marks allows (up to 1.4x on a Chromebook, never bigger than before on a phone); every channel has its deep-water lane on the river at
  its TRUE place, before and behind the rope (a 'pick' lane slides with its channel); after he steers the right lane stays deep and the
  wrong ones show their sand. The camera moves in at the rope as far as the whole rope still fits (cam.push, 0 on a phone).
- **The shul comes closer during the run** (W.goal(R.asked / RUN) every rope, not the chapter share), **then the dock**: at the end of
  the 12 ropes the shul looms, the boat glides in beside a plank dock (library planks and bark), then the payoff (W.arrive / W.dockOff).
Looked at (swiftshader, about 5 FPS here: NOT a Chromebook number): W4 and W2 at 1366x768 and 390x844, gate, right, miss, reveal.
- **The river bends**: every lit material bends the far valley sideways (a shared uniform in Material.onBeforeCompile, only in front
  of the camera, capped at 250 m); the bend swings left and right between ropes and eases to 0 when a rope is within 36 m and at the
  dock, so the rope, its channels and the tap targets stay true. The rapids (last 4 ropes, the W4 gorge) bend 60% more.
Checks run (commit df297f946 + this): `node v2/tests/sayable.js` ok; `node docs/v2-all/program/game-mistakes.js river` clean (764);
`node v2/tests/game-mistakes.js` none new; `MONKEY_MS=60000 node v2/tests/river-monkey.js` ok at 1366 and 390, 0 page errors; a full
W1 run with every rope right (scratch full.js): 12 ropes -> the dock -> payoff -> end card, 0 page errors.
Not yet: FPS on the weakest real Chromebook (45+ target), answer pace vs paper,
a fresh review (another seat) of this version.

## Next step (exact)
00. Review 9 (W0 + chapters 2-5, `river-rev9.json`): no wrong number anywhere; ingredients 3,4,4,3,4,4,3,4,4,3,3; pairs W0 3, W5-W8 4,
   W9 3, W10 3, W11 4, W12 3, W13 4, W14 4, W15 3, W16 2. FIXED after it: W16 rat8b's decimal x decimal (-0.5 x (-0.4) = 0.2, the
   1-place slip), decimal / decimal, jumps below zero on the rope, "Different signs: minus."; W0 tenths slip has its own card
   (W0:tcount), hundredths on a 0-0.1 rope, "1 tenth"; W9 "1 jump", its own lines, share on the rope (4.8 / 4); W10 "1 part"; W12
   own lines; W14 divide on the rope; W15 different bottoms below zero (-3/4 + 1/2). Sea pictures ordered: GAME-RIVER-3 (SENT 2026-12-21).
   NOT done: W12 ropes in hundredths (1/3 is never on a hundredths cork, so the spot rule refuses it; it is on a rope cut in 30ths),
   pick ropes still long after the reveal when the point slips are far apart (that distance IS the mistake), a new play per chapter.
   2026-12-21 later: the rest of rev9's asks done: W0 money swap ($5.02 for $2.05; 45 cents is not $4.50); W10 "That is times." lines and a halves rope (Count the halves in 3: 3 / 0.5 = 6); W12 "0.3 is 3/10." lines, 0.16 for 1/6 is 'stop'; W15
   answers simplified (-2/4 = -1/2); W9 "4.5 has 1 place. You need 2.", "12 is too big. 4.8 / 4 is about 1.", 0.45 x 10 on a 0-5 rope;
   W14 drops "That is -9. 4 drops of 3 is -12." game-mistakes clean (767 items).
   Then: rope boards give way where a channel stands after the reveal (the pile-up), W10 picks alternate plus / 3-place slips,
   cargo pictures smaller. Monkey ok at 1366 and 390, 0 page errors. (A student who taps "Show me how" then "Got it" goes on; the
   scratch play.js only clicks .gk-gotit once, so its later shots repeat: not a game bug.)
   Review 10 (`river-rev10.json`): ingredients 3,4,3,2,4,3,3,4,4,3,2; pairs W0 3, W9 1, W10 1, W12 3, W15 4, W16 1 (false place-count
   lines: '4 has 1 place'). FIXED after it: place-count slips shown with their places (4.0, 0.040) and true lines; a teaching card per
   slip (W9 tenx/tcount/jump/add, W10 part/end/halves/tcount/count3, W8 count, W11 count); W0 money slips are the lesson's own
   ($1.03 for $1.30, $4.52 for $4.25, $4.50 for 45 cents), 0.18 for 81 hundredths, 0.03 for 30 hundredths, '1 tenth'; W9 'Too big.
   Point straight up: 4.8 / 4 = 1.2.'; W10 halves rope asks one thing; W12 'greatest', 'top' slip on the spot ropes; W15 wider rope
   with the sizes slip (-6.5 for -2.5 + 4); W16 '1 jump', 'minus'; decimals sit on the line (no raised full stop); 'Calm water';
   chapter 5 job: bring the old Sefer Torah home (W12 no longer says the river is done). Movement: pines sway, the bank group slumps
   on a miss. Graphics: floating crates are the painted crate cut-out, channel floats wear the painted float texture.
   Ordered GAME-RIVER-4 (SENT 2026-12-21): painted cut-outs for the boat from behind, 2 pines, rocks, 2 houses (review 10 holds
   ingredient 4 at 2 while the boat/trees/houses are library models made in code). Monkey ok both sizes, game-mistakes clean (764).
   NEXT: one new move per chapter (ingredient 7; e.g. chapter 3 a two-rope stretch, chapter 5 a tide that slides the rope's 0), then
   a fresh review rev11. When GAME-RIVER-3/-4 arrive: bring in, swap, review, then half.js lines and the HoS look link.

0. Review 8 (chapters 2-4, `river-rev8.json`): ingredients 3,4,4,2,4,4,3,4,4,1,3; pairs W5 4, W6 4, W7 4, W8 3, W9 1, W10 1, W11 1, W12 1.
   The 1s came from a real bug: fit() wrote pick-rope boards with 0 places (2.5 showed as 3). FIXED: boards only at 0, middle, end,
   each with its own places; W11 2.5/100 and 1/40 boards gone; W8 5 - 1.3 = 4.3 slip; "1 tenth"; W11 compare lines; new ropes that
   are the model: W9 jumps of a decimal (0.4 x 3 on 0-2 cut in tenths), W10 3 parts of 0.2 (rope 0-0.2 cut in 10), W11 decimals on
   the percent rope, W12 1/3 just past 0.33 (rope cut in thirtieths). NOT done from rev8: How to do it built from the rope's own numbers
   (it shows the rope picture, the TEACH lines are per mistake), pick boards above the arches in the gorge, a new play per chapter
   (ingredient 7). NEXT: screens (scratch rev10 = chapter 5, rev11 = W0/W9/W10/W12) and ONE fresh review of W0 + chapters 2-5 -> rev9.
   W0 = g3-math/dec3 (tenths, hundredths, money with a point), first level of chapter 1.
1. Review 7 (chapter 2): all its changes done except the How to do it card and a new rope kind.
2. Chapters 3 and 4 are BUILT (W8 adec5, W9 mdec6, W10 dec7; W11 fdp7, W12 dec8; 12 levels, 566 items, game-mistakes clean, chk PROBS []).
   W12 writes repeating decimals with the bar (0.3 with a combining overline, as dec8 does). Cargo stand-ins: oil barrels (c3), sefarim
   boxes (c4). Next: screens of chapter 2 again + chapters 3-4, then ONE fresh review of chapters 2-4 -> river-rev8.json; fix under 4;
   then half.js: ufr6 mfr6 dfr6 -> W5 W6 W7, adec5 mdec6 dec7 -> W8 W9 W10, fdp7 dec8 -> W11 W12 (move them off the Harbour Pilot,
   as dec5 was), and `node v2/tests/half.js`.
3. Chapter 5 "The Open Sea" is BUILT (below zero; ropes with 0 in the middle): W13 int7a (add, take away = add the opposite, the
   biggest below zero), W14 int7b (drops on the rope, times and divide signs), W15 rat8a (decimals and fourths below zero), W16 rat8b
   (decimals, fractions times wholes, divide fractions, signs). Slips from the lessons: added the sizes, kept the wrong sign, took away
   instead of adding the opposite, times-not-plus, divided instead of times, did not flip. bank text writes the real minus (U+2212);
   help.spoken says "negative" for a minus before a number. Checks: scratch chk5.js bad 0 long 0, game-mistakes clean (16 levels, 655).
   Still to review (rev9). half.js after it passes: int7a int7b rat8a rat8b -> W13-W16 (now on sky-bridges). Then g3-math/dec3 (its own
   level) and g4-math/neg5 (temperatures below zero) if it fits.
4. Art: GAME-RIVER-1 and GAME-RIVER-2 ARRIVED (brought into art/ on claude/v2-all by the art lane: cde41d48d, f5c0456be, c9d0c452a).
   2026-12-21: put in the game: title, the 3 opening scenes (open-1 shul waiting, open-2 flood, open-3 dock), the map backdrop,
   a painting per level payoff (pay-c1..c4 at the chapter ends, the timber yard for W5, parts of the title painting between), the
   painted float texture on every cork, the far-hills strip round the horizon, and the wood/oil/books cut-outs on the deck.
   GAME-RIVER-3 (sea: pano, pay-c5, sea-open; SENT 2026-12-21) not arrived: W16 uses pay-c1 until pay-c5 comes.
5. Still waiting: recorded voices; the teacher's view of P.slips (F-LOOP F7).

## Chapter 1 plan (decided 2026-12-20)
**Name: The River Run.** Folder `v2/app/games/river/` (bank.js, help.js, world.js, game.js, river.css, index.html), built like Snowline
(3D three.js world from `v2/app/lib`, STAGE + GKIT, `?lv=`/`?skill=` handoff, `postMessage('half-done')`), its own look.
- **Story (shown, cast reused):** Yossi (the harbour pilot boy, `game-harbour-pilot-*`) brings the new Sefer Torah down the river to the
  harbour shul for its hachnasas Sefer Torah. The spring flood washed away the channel buoys. The river keeper (Reb Shimon,
  `game-harbour-keeper`) strung marker ropes across the river, marked like a number line. Only the right channel is deep enough.
  Payoff: the men of the shul (`game-harbour-men-group`) at `game-harbour-shul-front`.
- **The move IS the math:** across the river floats a marker rope = a number line (0, 1, 2 ... and its tick marks). Three channels
  (buoy pairs) sit at their TRUE places on that line. Two kinds of gate:
  - `spot`: the rope's marks show, the channels carry no number; "Steer to 3/4" = find the place. The two wrong channels sit where the
    usual mistakes land (counted from the wrong end, counted the marks not the spaces, added tops and bottoms, 0.07 for 0.7 ...).
  - `pick`: the channels carry boards with numbers in shuffled lanes, the rope is in mist; "Which is more?" After he steers, the mist
    lifts and every buoy shows its number on the rope (the line teaches why).
- **Levels of chapter 1 (one per lesson that has NO game now):** W1 efr5 (equal fractions, compare), W2 mix5 (mixed numbers on 0-3),
  W3 dec5 (+dec3: tenths, hundredths, thousandths; compare), W4 afr5 (add and take away fractions, like bottoms). Later chapters:
  ufr6 mfr6 dfr6 (c2), adec5 mdec6 dec7 (c3), fdp7 dec8 (c4), then the G1-3 Bakery rows and Grade 6-8 integer rows.
- **Run:** 12 gates (short daily session), pass 10; 3 of 12 from earlier levels (his misses first). A miss: the boat scrapes the shallows
  and slows (the wrong channel is shallow: sand shows), one line why, the gate comes back 2 later and a new one like it 6 later.
- **Focus training:** pressure (river speed, how close the look-alike channels sit) moves every 3 gates toward ~8 of 10 right; starts
  only after 4 of the first 5 right; skill never moves; "Calm water" switch turns off speed-up and the logs to steer around.
- **Second job:** between gates, driftwood logs float down; he steers left/right around them (bump costs speed, never money).
- **Money:** only the stage/server (S.right / S.wrong; GameCore gameRight/gameStreak/gameBest).

## Decisions
- Chapter 1 uses only art already in `art/` (boat-3 glb, pines, rocks, peaks, water texture, harbour cast and paintings): no wait.
  A river world kit (raft or river boat from behind, painted buoys, the river paintings for openings) is ordered as ONE kit after
  chapter 1 plays, if the fresh review asks for it.
- The lessons it takes get their `half.js` line only when the level passes its review (rule: "add each line when the level passes").

## Open problems
- M6 started The Harbour Pilot in 2.0 (`v2/app/games/harbour/`) for decimals; the finish prompt says no new work on it as designed. Check what exists and reuse its item bank.

## Checks
- `node docs/v2-all/program/game-mistakes.js river -v` (bank check), `node v2/tests/game-mistakes.js` (all banks vs baseline).
- `MONKEY_MS=60000 node v2/tests/river-monkey.js` (random tapping at 1366 and 390, CPU 4x slower).
- Look: build with `V2_OUT=<dir> node v2/build.js`, open `<dir>/games/river/index.html?lv=W1` through a route (see river-monkey.js).

## PASS 3 (session_01CJTs1fWonm1NqQ7rebmATS, took over 2026-12-23 15:05 UTC; work branch `claude/ecstatic-volta-3lggs7`)
- **river-pilot-rev1 SHOULD 3 / MONDAY teaching gate 7 (value habit on 'spot' ropes), measured first** (5 seeded builds, where the
  right place falls among the three channels): W12 middle 79%, W3 middle 74%, W2 highest 74%, W7 lowest 71%, W10 middle 68%.
  "Always steer to the middle" could clear a W12 run (10 of 12 needed).
- **Fixed in `bank.js` (one shared place + two levels):** `push()` now collects every real slip that fits a 'spot' rope and takes the
  pair that puts the right place lowest / middle / highest where that level has had it least (ties keep the earliest, commonest
  slips; pick ropes unchanged). W3 tenths and the zoomed hundredths rope get a third real slip, counting from the wrong end
  (0.9 for 0.1). W7: every other "unit fraction ÷ whole" rope with b > 2 is now 2/b ÷ w = 2/(b·w), whose "forgot the top" slip
  (1/(b·w)) lands below the answer. Every new slip has its own why line.
- **After:** no level over 60% in one place (W16 60% low on 25 items; W10 58% middle; W2 57% high; W12 57% middle; the rest
  29-50%). `game-mistakes.js river` clean (766 items). Scratch measure: `tools/rspread.js` in the session scratchpad (loads
  bank.js with 5 seeds and counts low/mid/high per level for 'spot' ropes).
- **Played (emulated Chromium, not a Chromebook):** W7 at 1366 and 390 and W3 at 1366 with real ropes, a planned miss (recovery
  card "Dividing 1/3 by 2 makes it smaller.", Next rope), 0 page errors; W3 0.1 rope shows channels at 0.1, 0.2 and 0.9.
  `MONKEY_MS=40000 node v2/tests/river-monkey.js`: both sizes 0 page errors, 0 left the game.
- **Next step:** a fresh reviewer (not this session) checks the new slips' words and the spread; then W10/W12 a fourth slip each
  to bring them under 50%. Still open from before: person look, Chromebook FPS, rivals for feel.

## G-WATER pass 3 review + fixes (2026-12-23 22:50-23:16 UTC, session_01JPKZXDSYPw7HZBdZUg2t7c, took the seat over: quiet since 15:10)
- **Fresh review of pass 3 step 1** (9de81ffc2, the balanced 'spot' slips): `docs/v2-gallery/reviews/river-pass3-rev1.json`. The new slips are right math; over 20 deals no level has the right channel in one place over 60% (W10 58, W12 57, W14 57 middle: SHOULD more slips there). PASS. Merged into claude/v2-all with this pass (it had waited on the work branch `claude/ecstatic-volta-3lggs7`, which also holds LOOK-M8B math work: only the river commit was taken).
- **Found while playing and fixed (game.js, river.css):** Tab left the miss bar / How to do it for the HUD buttons: focus now stays in the open box and How to do it takes it. **Pause** (none before): button, P, or leaving the tab; boat, barge, clock and steering stop; a cover hides the rope; Escape / Keep going resumes the same rope; a How to do it that was open stays paused until Got it.
- **Checks:** game-mistakes.js FAILS 0, river-monkey.js FAILS 0, word-tower.js FAILS 0; plays W3 and W7 at 1366 (keyboard), W4 at 390 (touch) with misses, idle, pause, help: 0 page errors; pictures looked at (rope, miss, idle, paused, How to do it, end).
- **Next (exact):** another session re-checks the focus and Pause fixes (play any level at both sizes: miss, Tab, P, Escape); then the SHOULDs (more slips on W10 W12 W14; W0 review label); Chromebook FPS.

## PASS 4: YEAR-LONG LEVELS (2026-12-24 05:00 UTC on, session_01JPKZXDSYPw7HZBdZUg2t7c; work branch `claude/festive-wright-71rmhk-river`, before = v2-all d0a3a7429)
Asked (Meir 6:40 PM ET, GAMES-2-REBUILD last section + the Enterprise lane message): 3 levels that truly differ (new learner, growing,
fluent/older), each with one real change that uses the skill; strong teaching before he plays alone; W10/W12/W14 middle bias; exact
labels; a visible goal; no idle credit; 1366 keys + number pad and 390 touch.

**Skill → level → what changes (data, no new system):**
| River | Levels (skill, half.js) | What he does | The change that uses the skill |
|---|---|---|---|
| 1 The Upper River, new learner | W0-W3 (dec3, efr5, mix5, dec5) | finds the place on a rope with every board | the first run of a level: **Watch me** (the rope picture, the right place, the steps) then **Together** (the counting steps on the card, he finds it), then alone. Neither pays or counts; a fresh rope replaces each. Set once he gets Together right (`P.lvT`). |
| 2 Adding, growing | W4 (afr5; 59 add / take-away ropes) | sails the jump | a **lit start buoy** bobs at the first number ("Start at the light on 3/8."); Together and How to do it say "Start at the light on 3/8. Count 4 marks on." |
| 3 The River Mouth + Open Sea, fluent/older | W11-W16 (fdp7, dec8, int7a/b, rat8a/b; 41 spot ropes) | counts the marks himself | **sea fog**: only the end boards and 0 show ("Sea fog! Only the end boards show. Count the marks."); How to do it still shows every board. |
The goal stays in view: the harbour shul on the horizon comes nearer rope by rope (since 12-22), the race with Reb Mendel, fast water, the gull.

**Measured (exact SHAs):**
- Right place lowest/middle/highest on spot ropes over 20 deals (`rdist`): before d0a3a7429 W10 16/58/26, W12 14/57/29, W14 43/57/0;
  after 87748fca7 W10 15/45/40, W12 36/36/29, W14 29/36/36. Other levels unchanged. How: real slips on both sides (W10 halves r+1/r+2,
  tenths miscounts 0.2/0.3 since 0.1 sits too close to be its own channel; W12 a second count slip each way, the four 1/3-type ropes in a
  window where the tenths fall below, above or around; W14 products with room below, a second miscount on division).
- Idle: the boat waits before the rope until he rows (Row, Space, ▲, number pad 5/8); 10 s idle at W1, W4, W12: nothing judged, no pay.
- Pause: clock 44.94 → 44.99 (W1), 61.74 → 61.79 (W4 phone), 39.66 → 39.71 (W12) over 2.5 s.
- Plays (scripted player, held keys or held touch): W1 1366 keys, W4 390 touch, W12 1366 keys: Watch me → Together → counted ropes
  ("3 of 12" counts only from the third rope), misses with the miss box and Tab trapped, 0 page errors.

**Number pad:** 4/6 steer, 8 rows hard, 2 slows, 5 / Enter row.

**Next step (exact):** a fresh reviewer (not this session) plays W1, W4, W12 at 1366 (keys and number pad) and 390 (touch), new player
each (clear localStorage `riverrun1`), and scores feel/words; then extend the year from data: the start buoy (`from`) on the jump ropes of W5 and W8 (add with
different bottoms, add decimals); fog already covers W11-W16; then Chromebook FPS and a person look. Art: none missing for these three (buoy
is a lit float + a plank board, same as the rope's own).

**Open:** W2 the right place is highest on 57% (pre-existing, under the 60% line); W16 has only 5 spot ropes.

## RIVER RAPIDS MISSION (Meir 00:46 ET flagship bar; 2026-12-24 06:15 UTC on, session_01JPKZXDSYPw7HZBdZUg2t7c; PRIVATE branch `claude/festive-wright-71rmhk-rapids`, NOT merged)
Pass 4 (07b6f9c77, in v2-all) stays as it is for its independent review. This branch builds on it.
One run is now one mission in 3 stages that truly differ (the answer bank is untouched; every answer still goes through `B.judge`):
| Stage | When | What he does | What is new |
|---|---|---|---|
| 1 The Rope Bridges | ropes 1-4 | steer to the place on each rope (Watch me / Together the first time) | stage line in the HUD |
| 2 Flood Rescue | after the flood surge (moved from rope 6 to rope 4) | three crates float in the channels at once, each with a number; he steers into the crate that is the answer; the others sink | `W.crateWave` (pool 4), `W.onWave`; a moving target, no rope; the first wave ever has a gold crate (Watch me, does not count); if he catches none, nothing is judged and the wave comes again; the river darkens (mood); Reb Mendel leaves to fish out his logs (no barge over the crates) |
| 3 The Gorge | the last 4 (boss 6) ropes | fast water, rocks, the race again ("I got my logs back! Race you to the harbour!") to the dock | banner "Stage 3" |
A stage star only for 3 of 4 right on the first try (skill, never time); the end card lists the 3 stages with ⭐ or ☆.
**Added since e8e3f8306 (3cf227d96, 6c9224243):** the flood is a real scene in stage 2 (muddy brown water, grey storm sky, rain streaks, close fog, a stronger current); rescued crates ride on the deck (up to 4); a wrong crate is "full of stones" and slows the boat for 2.6 s; every first-try catch (not taught, not again) banks a boost for the gorge (cap 3; button `#boost` or key B; fires only on open water, never into a waiting rope or crate wave); the boat eases up to a crate wave and waits for him (no idle credit, nothing judged until he rows); shorter gaps between ropes (350/600 ms). End card: the 3 stage stars, "Crates you saved from the flood: n · boosts you used: n".
**Frame time (measured, headless software GL at 1366, so a real Chromebook GPU is faster):** 5.4 fps (183 ms a frame) before → 21.6 fps (50 ms) now. The cost was GPU fill, not the page (hiding the canvas: 83 → 17 ms). Fixes: adaptive resolution (drops to 0.55 when frames are over 40 ms, climbs back under 22 ms); no MSAA and anisotropy 2 on low-end machines (4 cores or fewer, software GL, or `?lite=1`). At 390: 14 → 33.6 fps.
**Checked at 6c9224243-era build (2026-12-24 07:10 UTC):** full missions to the dock end card, W4 at 1366 keys (3:59, ★★☆ stages, 3 crates saved, 1 boost fired) and W1 at 390 touch (4:07, 1 boost fired, bank reached 3), each with: a deliberate wrong rope (why box), a deliberate wrong crate (stones + why box), 10 s idle at a crate wave (crates wait 9 m off, asked count unchanged), pause at a wave (clock held), 0 page errors. game-mistakes, river-monkey, half: FAILS 0. **Not yet:** a person, a real Chromebook, an independent cold play.
**Next step (exact):** an independent cold play by a different session at 1366 keys + 390 touch on branch `claude/festive-wright-71rmhk-rapids` (newest SHA on the MONDAY G-WATER row). Open idea after review: let the gorge differ more by chapter (more rocks on later levels).

## RIVER GORGE PROGRESSION (rotation 07:00 ET; 2026-12-24, session_01JPKZXDSYPw7HZBdZUg2t7c; PRIVATE branch `claude/festive-wright-71rmhk-gorge`, NOT merged)
Built on the Rapids review baseline ead836392, which stays untouched on `claude/festive-wright-71rmhk-rapids` for REV-RAPIDS. Code SHA 5702344dd (this note is the commit after it).
**What changed (stage 3 only; the bank is untouched, every answer still goes through `B.judge`):**
- Each chapter's gorge is its own place, with cliff walls there from the start: c1 The Rocky Gorge (grey), c2 The Red Canyon (red), c3 The Dark Gorge (black), c4 The Sea Cliffs (pale), c5 The Storm Cliffs (slate). The name shows in the stage line and on the end stars.
- **Gorge rescue:** on every gorge rope a man is stuck on a log raft in a band of spray just past the rope, at the rope's right place. The spray hides him until the boat commits, so the number line is the only way to find him. Right: he jumps aboard (up to 3 stand on the deck). Wrong: the spray clears and he is seen at the right place, waving ("He was at the other place. He waits for the next rope."); the miss box shows why. "Men you found in the spray on the first try: n of m" on the end card. Help, again and one-more ropes never count toward it.
- **Fewer boards as the year goes on:** c1 every board; c2 every other board; c3-c5 only the ends and 0 ("Shadow! Count the marks.").
- **Every gorge rope is find-the-place:** a pick rope there is swapped for a find-the-place rope of the same level from the bank, with the right place spread left / middle / right (simulated 200 gorges a level: W0-W15 between 26% and 41% each). **Bank gap for its owner:** W16 has only 5 find-the-place items and none with the answer on the right (50/50/0).
- **Less waiting, same thinking:** ropes rise at 40 m (was 52), crate waves at 38 (was 46); the next rope 350 ms after (200 in the gorge). The boost works only before a rope is near and stops the moment he is reading one.
**Checked on the exact code (5702344dd build, finished by 2026-12-24 12:36 UTC, emulated headless):** full missions to the dock: W6 1366 **numpad** (3:36), W9 390 **touch** (3:33), W11 1366 keys (3:38). Each run: 4 gorge rescues, 2 deliberate misses (why box), 10 s idle at a crate wave (crates hold at 9 m, nothing judged), pause on a rope and on a wave (clock held), a boost fired, 0 page errors. Gorge looks: W13 Storm Cliffs at 1366 (miss reveal), W6 Red Canyon and W9 Dark Gorge at 390. **Wait between his answer and the next question (game seconds):** baseline ead836392 W6 median 5.92 / mean 6.35 → new 5.0-5.4 / 5.36-5.73. **Frame rate (headless software GL, run start):** 1366 20.1 fps (was 21.6), 390 34.6 fps. game-mistakes / river-monkey / half: FAILS 0. **Not yet:** a person, a real Chromebook, frame rate measured inside the gorge, an independent cold play.
**Next step (exact):** a cold play by a session that is not this one and not REV-RAPIDS's baseline review (seat REV-GORGE on MONDAY) at 1366 keys + numpad and 390 touch on a later level (W6, W9, W13).

### Gorge fixes after REV-GORGE (docs/v2-gallery/reviews/gorge-rev1.json, NOT PASSED, 1 MUST) — code 3843d84f4
- **MUST 1 (Reb Mendel seen behind the spray at another place):** on a rescue rope nobody else is on the water until he commits: the rival boat is hidden from the moment the rope rises until his channel is chosen, and the rope gets no bank person. The man and raft were already hidden until commit; at commit they are placed at the decided right place. Measured with an in-page watcher (every 100 ms while a rescue rope is up and not chosen): rival or man visible 0 times in 946 samples (W9 390 touch, W13 1366 numpad), 0 of 107 (W9 1366 numpad full), 0 of 246 (W16 390 touch full).
- **Phone marks (SHOULD):** on a gorge rope with more than 5 marks there is a number board every 5 marks (written like the rope's own labels: decimals, or fractions over the tick, minus as −), so he never counts more than 4 small marks; ends and 0 stay; c2 keeps every other bank board as well. Worst unlabelled run between boards, all spot items: W5, W6, W9, W10, W13, W14 = 4 (was up to 23). Seen at 390: W9 Dark Gorge rope 3, 3.5, 4, 4.5, 5.
- **390 banner (SHOULD):** stage 3 banner is only "Stage 3: <gorge name>!"; the rest is spoken and on the card.
- **W16 bank gap:** 4 minus-times-minus find-the-place items added (−3 × (−1.5) = 4.5, −2 × (−1.5) = 3, −4 × (−1) = 4, −2 × (−2) = 4; slips: the sign, and one jump short). Each checked by script through `B.item`/`B.judge`. W16 right place spread 34/30/37 (was 50/50/0).
**Checked on 3843d84f4 (emulated):** full missions to the dock W9 1366 numpad (pause, wave idle, wave pause, boost, 2 misses, 0 page errors) and W16 390 touch (second run; 0 page errors; the new W16 items came up as gorge rescues and were found). The first W16 390 run stopped at rope 2: the touch driver steered 19 s and ended in the −3 channel instead of −4.5 (an older W16 rope, channels 1.5 apart on a −5..5 rope); not seen again; a person on a phone should try close channels. River checks FAILS 0.
**Next step (exact):** a fresh independent replay (REV-GORGE-2 on MONDAY), not this session.

### Gorge fixes after REV-GORGE-2 (docs/v2-gallery/reviews/gorge-rev2.json, NOT PASSED, 2 MUSTs) — code 80a8c030f, branch `claude/sharp-wright-njnmx4-gorge` (from 3d52ca73a)
Taken over 2026-12-24 ~22:50 UTC by session_01GJ5WbCMFeN7t3fr8o6oUnb (lock `claude/claim-g-water-7`; the gorge branch was quiet since 15:32 UTC). This session also wrote REV-GORGE-2, so it may NOT review these fixes: REV-GORGE-3 is another session.
- **MUST 1 (blank rope):** world.js drew corks, ticks and boards only for ropes of 40 marks or fewer. Now every labelled mark (board, stick, cork) is drawn on any rope; only the small unlabelled marks are left out past 40. W9 items 8-11 ('0.35 × 10', 0 to 5 by 0.05) now show boards 0 1 2 3 4 5 (estimate between boards); W7 picks 7-19 keep their line after the mist lifts. In the gorge, `gorgeMarks` leaves a rope over 40 marks alone (its small marks are not drawn, so there is nothing to count and no 21 crowded boards).
- **MUST 2 (390 end boards):** at a rope the gorge walls ease back 4 m within 9 m of it (a pool where the rope is tied), eased so nothing pops. W16 '−4 × (−1)' at 390 with the walls fully in: before '−5' and '5' hidden by rock, after all five boards whole.
- **SHOULD 1:** while his barge is hidden on a rescue rope, Reb Mendel says nothing (`say` skips PIC.mendel), the gull does not start or show, and a hidden barge cannot bump.
- Not done (open): SHOULD 2 (two close arches stand on the '−2.5' board at 390), NICE (end channels at ±8.2 are past the boat's ±7.3), seen on the way and FIXED in the next commit (river.css only): the touch hint at 390 sat on top of the Pause button; on a phone it now sits above Pause.
**Checked on 80a8c030f (emulated, my own driver, held keys / touch):** full missions to the end card W16 390 touch (3:33, 14 ropes, planned miss, pause Tr held, 0 page errors, man shown 0 times before commit in 166 samples, the man at the right channel 7/7) and W9 1366 numpad (3:25, 12 ropes, planned miss, 0 page errors, 5/5); renders of the two MUST ropes at 1366 and 390; `game-mistakes.js river` clean (771); `sayable.js` ok; `MONKEY_MS=40000 river-monkey.js` ok both sizes, 0 page errors.
**Next step (exact):** REV-GORGE-3, a fresh replay by a session that is neither this one nor the River builder: on the newest commit of `claude/sharp-wright-njnmx4-gorge` (80a8c030f + the hint CSS), a W9 gorge (does a long rope show its boards), W16 at 390 touch (end boards whole with the walls in), any rescue rope (no Mendel line or gull while his barge is hidden).
