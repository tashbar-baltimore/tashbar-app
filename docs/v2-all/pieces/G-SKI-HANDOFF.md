# G-SKI HANDOFF: The Cedar Peak Cup, the math ski race (seat G-SKI, `docs/v2-all/MATH-FINISH-PROMPT.md`)

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

Session: session_015qUdtnG4eSiSG8t8VjUMvu (took over 2026-12-22 06:05 UTC from session_01Ub8m75wP8Bo44KhBCJA47o, quiet since 12-21 05:03) · lock `claude/claim-g-ski` · work branch `claude/gracious-bohr-g9gp2n` · updated 2026-12-22

## 2026-12-24: G-SKI taken over (session_01T4M7Xo8Exz79o3WJfFNBii, two-hour rule; quiet since 12-22 18:41 UTC)
Lock `claude/claim-g-ski-4` · work branch `claude/brave-maxwell-rhz0b6` (merged into `claude/v2-all` after each step) · base v2-all c3a14314a.
**HoS ask (his words, GAMES-2-REBUILD.md):** "Design genuinely good games from the ground up using what's good from the last edition. Take what's good, leave everything else." + the Cedar Peak play-test list (Dec 23 2:30-2:32 PM ET).
- **Step 1 DONE: CEDAR-PEAK-2 adopted** (session_0185JPkz9NQxTgRGsGV4c2vT's 2dac272f7 + d614a9ce5 + 5fed450ef + 737be7b2b, cherry-picked): Pause/exact resume, banked turbo he fires (T / button), Faster/Slower (Up/Down, touch pedals), finger steering that follows, pines clear of the gates. Its evidence: `docs/v2-all/handoffs/CEDAR-PEAK-2.md`.
  - Checks run here: `v2/tests/cedar-peak.js` **12 ok 0 FAIL**; `snowline.js` 40 ok, 1 FAIL = `ws-bank.js` stale against the Word Study units (G-SNOW's file, not this change; remade copy NOT committed, routed to G-SNOW); `snowline-monkey.js` 2 ok 0 FAIL.
  - `v2/perf/game-accept.js`: idle 30 s gains nothing (1366 + 390), no dead control, 0 page errors, headless fps 8 (1366) / 19-21 (390), software GL, not a Chromebook. Its pause verdict says FAIL "no visible Pause": **a bug in the checker**, not the game: it looks for `e.offsetParent`, which is always null for a `position:fixed` button. With `getClientRects().length` instead (scratch copy): 1366 pause frozen OK; 390 after a miss: the slope, gates and run clock stay frozen, but a few visuals still settle in the first seconds (the tip and section label fade, a snow puff, the skier's pose): **open, small**. Asked COORD (owner of game-accept.js) to fix the offsetParent test.
  - Fixed: the miss card's 4.5 s auto "ski on" kept counting during Pause (resume skipped the card at once, and a second same mistake could open Learn it again under the pause card). Now it waits while paused.
- **Step 2 (Games 2.0 slice, part 1) DONE, built and played (emulated):**
  - **Coach shows you first** (HoS item 4, "200 = two hundreds ... Make 220: two hundreds and two tens"): the first run of each level P1-P4 (not when a lesson just taught it, `from=lesson`) opens with WATCH ME: a card with the rule in 3 short lines, the place chart and the worked example (P1 220, P2 700+30+4, P3 482 > 428, P4 10 more than 395); a **Show me** button (or the end of Coach's voice, at least 7 s) starts Coach's ride: the gates of the example rise and the skier steers himself to the right gate (no score, no money). Then TOGETHER: one real gate of the level with the steps on the card (coached: no score, streak or money; a miss gets the normal miss card and nothing comes back). Then the run, on his own. A replay skips it (`P.taught`). Code: `TEACH`, `teachQueue`, `teachCard` in game.js.
  - **Snowball** (HoS item 7): 3 first-try right gates in a row pack a snowball (2 held at most; "Snowball packed!"). In the final stretch only, between gates only (never while a question waits), X or the Snowball button throws it: a snowball flies along the race strip, the Pine Ridge racer tumbles in the world ("Hey! Good shot!") and drops back 0.35 of a gate; 2 a race at most, 3.2 s apart. It never touches his answers.
  - Played: Watch me → Together → run at 1366 and 390: coached gate right = R.right 0, asked 0; next gates count (1, 2 ...); coached gate wrong = miss card, no score, then the run; replay = no teaching. Snowball: 2 throws at 1366 (X) and 390 (tap), need 7.88 → 8.23 → 8.58, button gone after 2, run to the end card, 0 page errors. `v2/tests/cedar-peak.js` now checks the coached first gate and that Watch me never scores: 12 ok 0 FAIL.
  - Art order **SKI2** (`docs/art-orders/SKI2.md`, queued for Dot): 3 more selectable racers + the rival's 3 missing poses, 2 earned suits, ski sounds.
  - **Supply Run (stage 2, a different action)**: in Build the number (P1), gates 5 and 13 of a run become a supply order for the ambulance ("Load 3 hundreds, 0 tens, 7 ones of blankets"). One row of flags per non-zero digit; each row shows that digit in the three places (3 / 30 / 300) and he skis to the one this place is worth; the place chart "on the sled" fills as he goes. Exact = one right answer ("Supply loaded: 307!"); a digit in the wrong place = one miss that says why ("The 7 is in the ones. It is worth 7, not 700.") with the chart. Never a finished number on a gate. Code: `supplyItem`, `supplyRow`, `supplyCard`, `supplyStep` (game.js); 'over' + kind 'supply' in help.js. Played at 1366: wrong place → miss card → run goes on; exact 205 → right. Test: `cedar-peak.js` plays the supply rows and fails if a row does not show its digit in 3 places or a P1 run has no supply run.
- **NEXT (exact):** (a) a racer picker + the earned suits when SKI2 arrives; (b) 3 stages that truly differ in one 5-minute mission (Meir 00:46): stage 1 slalom gates, stage 2 the jump line (pick the ramp, Space to jump), stage 3 the final stretch with snowballs; (c) the year-long level map below; (d) independent cold play by a seat that did not build it.
- **Year-long map (no new system, from bank.js):** c1 Lodge Run = MATH.PV.L03.02 P1 build (gates), L03.03 P2 stretch/squeeze (gates + Mogul Field), L03.01 P3 compare (sign gates + biggest-of-three), L03.04 P4 10/100 more/less (gates, The Wall slide). Later chapters, when their lessons are mapped in half.js: 4-digit place value (a longer course, night lanterns), rounding (ski to the nearest flag), add/subtract within 1000 (collect exact snow for the jump). Each new chapter = a new run on `ski-map-course` with its own section and danger.


## 2026-12-22 afternoon: HUMOR, DANGER, SUSPENSE pass + SKI1 art placed (session_011zsETJhg7b3MzrikJCvpFY, took G-SKI over at 13:50 UTC, quiet since 06:59)
Work branch `claude/relaxed-ride-mrnaxa`, merged into `claude/v2-all`. Lock `claude/claim-g-ski-2`.
- **SKI1 art placed** (it had arrived in `art/pics` but the game still used stand-ins): the racer (`ski-racer-back/left/right/air`) is the skier in the world; the Pine Ridge racer (`ski-rival-back`, no tint) is the rival in the world and on the race bar; Coach Shimon (`ski-coach`) on every card and in the world; the Cup (`ski-cup`) on the title and end card; the opening is the 3 painted scenes `ski-open-1..3`; a level's payoff is `ski-pay-c1`, the finale `ski-pay-final`. `.cp-rival` tint removed. Map: `ski-map-course`, the runs sit on the painted piste (summit to lodge), window glows on the lodge (looked at 1366 and 390).
- **Comic rival** (never about his answer): in the twist chase, on his first right chase gate, and once in the final stretch when he is ahead, the Pine Ridge racer shows off ("Watch this! Pine Ridge style!"), hops, sits down in the snow in a spray, pops up ("I am okay! I meant to do that."). A good-sport line at the end of the race (won or lost). Only visual: the race is still decided by gates only. Lines in a small bubble at the slope's edge (`.cp-say`, aria-live), never spoken over a gate word, never the same line twice in a row.
- **Danger he can beat:** in The Wall (its 2nd gate, no mogul rows in that stretch) a snow slide pours down the side slope onto his lane and piles up; he steers out (a near miss is a cheer; a hit is a soft stumble, "Poof! A powder shower. Shake it off!"; never money, never the answer). The gates rise only after the pile is behind him (existing `moundAhead` wait), so nothing runs while he thinks. One-time tip. Calm: less powder, no spin.
- **Near misses:** passing a rock or mound closer than 2.3 m: "Close one!" / "Phew! Right past it!".
- Shared world (`snowline/world.js`): only behind `opt.ski` / slide mounds; `onBump` gets a 3rd argument (distance). Snowline plays as before.
- Checks: `node v2/tests/cedar-peak.js` (new check 4: a slide in The Wall, the rival tumbles and talks), `node v2/tests/snowline.js`. Looked at 1366x768 and 390x844 (rival bubble, tumble, slide, story scenes).
- Simulated only; no Chromebook FPS. The slide adds at most ~15 pooled particles a frame for 1.3 s (the kit caps them).
- **Not done (needs art):** the hat that blows off and runs away (Meir's example) needs a cut-out of the racer's hat; there is none in the library and none drawn in code (RULES 17). Queued for Dot in `docs/art-orders/SKI1.md` section SKI1-2 (#15 `ski-coach-hat`: the racer wears a helmet, so it is Coach Shimon's knit hat).
- Fresh review `docs/v2-gallery/reviews/ski-fun-rev1.json`: 3-5, none below 3; MUST 1-2 fixed (no bubble while gates are up), plain lines, Calm: no slide.
- ski-g1-rev2 MUSTs fixed (opt.edge, opt.goal in world.js, Cedar Peak only): striped poles every 7 m down both edges follow the bend; the new ambulance (`ski-ambulance`) waits at the finish beside the course in the final stretch and comes closer with each right gate; course tips sit low on the snow, never over the gates. cedar-peak test 0 fails.
- **P3 second kind (ski-g1-rev1 open item, 15:20 UTC):** `top3` "Ski to the biggest number." (20 items woven into P3 as every third; made after P4 so P1-P4 items are unchanged, checked). The other gates are the real mistakes: the biggest ones digit with fewer tens (`ones`: "Same hundreds, so look at the tens. 7 tens wins.") and fewer hundreds dressed in 9s (`nines`: "Hundreds first. 3 hundreds beat 2 hundreds."); the miss chart shows all three rows with the deciding place lit. game-mistakes clean (197 items), cedar-peak test 0 fails; looked at 1366 and 390 (turn and both misses).
- **Close finish (suspense):** in the final stretch, at the last gate with the racers within 12% of each other: "Last gate! Side by side!" once; a close win says "What a finish! You won by a little." Only gates decide the race. cedar-peak test 0 fails (the close case did not come up in a scripted run with a head start; logic only).
- NEXT (exact): (1) Chromebook FPS; (2) a person look; (3) the hat (needs art); then the older items below. A fresh re-score of 11 and the P3/P4 pairs (rev2) can now include `top3`.

## 2026-12-22: MONDAY section 2 upgrade (downhill turns, moguls, a race that keeps changing)
- **The course bends.** `world.js` `opt.ski` (Snowline passes nothing: unchanged, its test plays as before): between gates a stretch of course curves (shader bend on the snow, ice and fence; props, gates, mounds, poles moved the same on the CPU). A turn pulls him to its outside; he steers into it (arrows or tap a side). Brushing the bank: speed and a snow burst, never money or the answer. Snow sprays off his skis in a turn; the view looks into the turn and banks a little (no bank with reduced motion; bends at 55% then).
- **Moguls and jumping.** Mogul rows across the slope; a jump (Space any time he rides, Up between gates, or tap the middle third of the slope) clears a row ("Clean jump!", sparkle); on the ground he bounces over it and slows. Space never clicks a focused button. An arrow held from steering never picks a gate (700 ms).
- **The race keeps changing.** Every 4 gates a new section (`SECTIONS` in game.js): Lodge Bowl (wide turns), Mogul Field (3 rows), Pine Chute (S-turns), The Wall (faster, turns and 2 rows); a banner and Coach's line when it starts, a one-time tip, the section name under the HUD. No rock in a mogul section.
- **The math never waits on a clock.** The next problem is on its card during the stretch; the gates rise only on straight, calm slope (the bend is forced to 0 while gates are up). Pace per gate in world time stays about 5 s (simulated).
- **Measure:** per run on the device (`cedarpeak1` `log`, last 12): gates, right, seconds, median answer ms, idle seconds (gaps over 8 s), clean jumps, bounces, banks, FPS; `plays` counts replays. Nothing shown to him.
- Checks: `node v2/tests/cedar-peak.js` all pass (new: the course bends, mogul rows come and are jumped, 4 sections in a run); `node v2/tests/snowline.js` plays as before (its one FAIL is `ws-bank.js` not current with the Word Study units, not from this change; left for Snowline's owner). Looked at 1366x768 and 390x844 (bend, moguls, tips moved off the bumps on a phone).
- **Simulated only** (headless SwiftShader): 20 FPS at 1366, 27 at 390. **No Chromebook result yet**; the 45+ FPS target needs a real Chromebook run. GFX-KIT (session_01A6aeydztWpWNa5jWaPmiTk) owns the shared camera / effects kit; when it lands, swap Cedar Peak's sprays and camera bank to it (not a rewrite).
- **GFX-KIT adopted** (its handoff step 1): with `opt.ski` the world loads `stage/gfx-kit.js`: adaptive quality (world only, key `cedarpeak`, `?q=0|1|2`) and the meter in place of Snowline's own pixel drop; its pooled spray in turns, sparks on a clean jump, fireworks for 3 / 6 / 10 / 15 clean gates in a row (`W.cheer`). The run log keeps the meter report (`gfx`). A new section's name flashes gold under the HUD (no banner over the slope).
- **Speed, simulated (no GPU here):** 4.8 FPS with the upgrade vs 4.9 FPS for the code before it, same machine, same page: no measurable cost. Chromebook still to do.
- CHIZUK hookup: `S.right(el, { what })` names what he did by problem kind (`WHAT` in game.js: the number, the worth, the parts, the bigger side), never the number itself.
- NEXT (exact): (1) a fresh review (another seat) of the 2-3 minute run before/after; (2) Chromebook FPS and pace check; (3) then the old items below (rev2 of 11 and P3/P4, chapter 2, SKI1 art).


## What it is
`v2/app/games/cedar-peak/`: a downhill race on Snowline's 3D slope (`../snowline/world.js`, now with an optional `pics` option; Snowline's
own pictures stay the default). Story: Cedar Peak needs a new Hatzalah ambulance; the Cup race raises the money; Coach Shimon trains you; the
Pine Ridge racer is the rival (the twist chase and the final stretch). The problem shows on a calm card; he skis the ONE right gate; the two
other gates are the real mistakes, each named by the judge (`mistake` key). A miss: one line naming the mistake, his gate crossed out by the
right one, and a place chart (hundreds, tens, ones; the place that matters lit). The same mistake on the same kind of problem twice in a run:
"Let us learn it again" (the lesson's steps and the picture) and a `half-teach` message to the lesson (for F-LOOP's F4); "Back to the lesson" there when opened from a lesson.

## Done
- Chapter 1, Lodge Run: 4 levels, one per lesson it took from The Builders' Yard: P1 g2-math/pv1, P2 pv2, P3 pv3, P4 pv4 (177 items, fixed seed).
- `half.js`: pv1-pv4 now open the Cup (`lv` P1-P4), and `cedar-peak` is in HALF.games. v2/tests/half.js follows pv1 into the Cup (passes). program.json / plan.js still say yard for pv1-pv4 (MAP wins); update them with the next program sync.
- `docs/v2-all/program/game-mistakes.js` reads the bank: clean (0 flags).
- `v2/tests/cedar-peak.js`: bank (every wrong gate a named mistake, its line at most 10 words, a chart), half.js lines, a 24-gate run at
  1366x768 with two same-kind misses to the end card, 4 gates at 390x844: all pass, 0 page errors.
- Looked at as a student (1366 and 390): title, story, gates, miss card, learn-it-again card, payoff, end card.
- Picture order SKI1 (14 pictures: racer, rival, coach, cup, ambulance, opening, map, payoffs) emailed 2026-12-20 (`docs/art-orders/SKI1.md`).

## Next step (exact)
1. Fresh review rev1 DONE (`docs/v2-gallery/reviews/ski-g1-rev1.json`): every ingredient 4 except graphics 3 (stand-ins) and 11 "It teaches" 3; pairs P1 4, P2 4, P3 3, P4 3; no wrong answers. FIXED after it: P4 across a hundred now has the no-trade gate (693 + 10 = 603, key `trade`); the 100-vs-10 lines are true; P3 misses say which number is bigger and why; the P1 worth line gives the reason; plain story words; P2 stack gate is 600103; the run climbs (plain kinds first). NEXT: a fresh re-score of 11 and the P3/P4 pairs (rev2). Still open from it: P3 is a 3-way sign pick where = is rarely right (think about a second P3 item kind: pick the bigger number of three).
2. Chapter 2 (Grade 2 add and subtract to 1,000: add1 sub1 add4 sub2 add2 add3, word1 word2), then Grade 3 (pv10k est1 est2 col3 mul3 rem3 word3), Grade 4 (mul5a-c div5a-b word5 pv5a-d add5 sub5 expr5), Grade 5 (mul6 div6a-b pv6a ord6 expr6 eq6). For each: generator with the lesson's numbers and its real mistakes, a miss line per mistake, a picture (the column / the chart), its half.js line, a MOODS key from Snowline's 12.
3. When SKI1 arrives: catalog rows, swap the stand-ins (`COACH`, `SKIER`, `CUP` in game.js, `pics` to createWorld), drop `.cp-rival` and `sledTint`, use `ski-map-course` in map().

## Decisions and why
- Fork of Snowline's game.js, not a shared engine refactor: Snowline is done (all 4s) and must not move; the slope (world.js) is shared, with defaults unchanged.
- Coach named Shimon, not Ezra: Reb Ezra is The Sky Bridges' guide.
- Levels: one per lesson, as the prompt says; items made from a fixed seed so the judge and the tests see the same item i.
- Compare gates are always `< = >` in that order (= right in 10 of 45).

## Open problems
- Graphics: stand-ins (Snowline's skier, Reb Nosson as Coach Shimon, a tinted skier as the rival, `sky-crest` as the Cup) until SKI1: graphics and story will score under 4 until then.
- Gear: only Racing wax (run 1); later runs bring the rest.

## How to run the checks
```
node docs/v2-all/program/game-mistakes.js cedar-peak -v
node v2/tests/cedar-peak.js          # SHOTS=<dir> saves a picture of each screen
node v2/tests/half.js
```
