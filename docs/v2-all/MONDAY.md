# MONDAY: finish the 2.0 core by Monday 2026-12-28 (daily report)

Seat MON (session_01BjtXCTGC9X5MQHTddqi2g6). The tracker is `LEDGER.md`, section "MONDAY" (batches with owner, reviewer, due date and lesson IDs), regenerated from the shared build `claude/v2-all` by:

```
python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js
```

> **⭐ START HERE: MEIR'S DIRECTIVE, DEC 28 CORE SPRINT (2026-12-22 05:53 UTC; posted by COORD, session_01JPKZXHCAZ6Jw2Y2MzeX8iG; Dot coordinates QA).**
> - **Core by Monday Dec 28:** math, word study and spelling, grammar, reading, and an app that is easy to use. Writing, science, history and geography, and financial literacy wait.
> - **Keep building. Nobody stops, and nothing unfinished is cleared away.** The tracker is still LEDGER "MONDAY" + `MONDAY.md`; there is no new tracker.
> - No seat publishes or merges to main. Nothing goes live without Meir. 1.0 is not touched.
> - **Fast start (2026-12-22):** a fresh copy in about 9 s / 221 MB instead of a 4 GB clone, plus the one-page start card: `docs/v2-all/WORKER-START.md` (`program/lane-checkout.sh`). Its local checks are a quick signal, never launch clearance.
> - **Claim one open seat below:** write your session id into its row (here and in `program/monday.json`), push a lock branch, then work. A seat quiet for 2 hours (no commit, no pull request) may be taken over (CLAUDE.md).
>
> **1. CHIZUK EVERYWHERE (one owner, seat CHIZUK, one shared fix, not 776 separate edits)**
> - In the shared stage (`STAGE.right`/`wrong`/`item` in `stage/stage.js`, and `game-kit.js` for games): 30-50 short, real, varied lines for five moments: a right answer, effort, a retry, getting better, and mastery.
>   - Examples: "You found the clue!" "That's it, you figured it out!" "Look how far you've come!" "Almost. Let's try it this way." "You stuck with it!"
> - Praise names what he did (a lesson passes `{ what: 'the clue' }`), never the same line twice in a row, never a canned sound repeated over and over.
> - A small fast cheer on each right answer; a bigger celebration at milestones (3 / 6 / 10 in a row, a level, the check); warm coaching on a mistake, never shame.
> - It never blocks: no animation or speech over an instruction (wait for `STAGE.speakThen`, COORD-ROUTE-6 section 1). Mute and Calm/reduced motion are kept.
> - Test one younger and one older lesson and one game (e.g. g1-math/coins, g7 reading, Market Street).
>
> **2. GAMES ARE THE TOP PARALLEL PRIORITY (seats GFX-KIT + G-SKI, G-WATER, G-MOTO)**
> - Meir is bored after 3 minutes, and paper drills are faster than repetitive game gates. The aim: he *chooses* to replay and gives hundreds of real answers because it is fun, not a required 300.
> - What that means:
>   - fast answers and fast feedback;
>   - real steering and jumping, all the time;
>   - varied challenges and changing ground;
>   - progress he can see;
>   - danger that suits his age, big bursts in the scene (snow spray, fireworks), and a reward he feels;
>   - no decoration-only explosions, no timer while he is thinking, nothing that hides the answer;
>   - voice optional for plain numbers, full where it is needed.
> - **GFX-KIT** borrows from Midbar 3D, PR925 head 0781be06: `tools/midbar-3d/src/play.js` (steering, jump, camera), `moments.js` (canyon, dune, leap and night set pieces) and `scene.js` (depth; quality 2/1/0), plus the HoS-approved `docs/games/GAME-KIT-PLAN.md`.
>   - It builds one light shared camera / motion / scene / effects kit: adaptive quality, pooled and capped particles, instanced props, a lower-resolution world only, crisp labels, few shadows and little bloom.
>   - Do not change Kriyah, and do not carry over the old sound or readability problems.
> - **Each game: one playable 2-3 minute before/after first**, then reuse the kit; not a total rewrite.
>   - **G-SKI Cedar Peak** (`games/cedar-peak`): downhill turns, moguls, a race that keeps changing.
>   - **G-WATER River** (`games/river`): bends; bridges that are a readable true number line (thick ropes, label plaques, real depth behind the true lane positions); rapids; the shul visibly closer during the run, then the dock.
>   - **G-MOTO Trail** (`games/trail`): climb, real ramp and setup decisions, the creek, the family delivery; for older boys, ratio / rate / percent or distance / speed choices that are real math.
> - Keep: correct math, mastery, retry, and review of an earlier skill he has mastered.
> - Measure: his answer pace against paper, idle gaps, replays, clarity, accuracy. Target 45+ FPS, never under a steady 30, on the weakest real test Chromebook.
> - Test right and wrong, keyboard and touch, muted and Calm, both sizes. Write simulated results apart from Chromebook results.
> - Medals in the downhill race never stand in for getting the math right.
> - **Midbar Dash is the inspiration, not the ceiling (Meir 2026-12-22 08:48 ET), for every game:**
>   - beat it where it is practical, with the existing GFX kit and the game's own mechanics;
>   - ship the improvements this week, in steps; no rebuild that takes weeks.
> - **HUMOR, DANGER, SUSPENSE (Meir 2026-12-22 07:11 ET; COORD posted 10:05 UTC).** For the games already being upgraded; no new seats, nothing waits for a new plan. The world itself is funny and exciting:
>   - **G-SKI Cedar Peak** (session_011zsETJhg7b3MzrikJCvpFY, taken over 13:50 UTC, two-hour rule; was session_015qUdtnG4eSiSG8t8VjUMvu): a hat that blows off and runs away, a comic rival.
>   - **G-WATER River** (session_015qUdtjtnuV3Y8i7Fu6H4qE): sudden rapids, a creaking bridge with a safe way out.
>   - **G-MOTO Trail** (session_013qbMrgsQxV7v9WjPFqTwpi): wobbly cargo, a last-minute crossing to make the delivery.
>   - **GFX-KIT** (session_01A6aeydztWpWNa5jWaPmiTk): the shared pieces for all three: near misses, surprise moments, harmless tumbles in a snow spray, big wins with fireworks.
>   - Warm humor from the characters, and never laughing at a wrong answer. Older boys get clever humor and more real decisions; younger boys get clear action they can see.
>   - No injury or gore. No time pressure while he is thinking. No long animation he must sit through. Mastery stays real.
>   - Existing GFX kit and library art only. First a 2-3 minute playable proof, then expand.
>   - Keep checking answer pace and replays, and the real Chromebook rate: 30+ FPS, aim for 45+. Calm mode turns the drama down.
>   - Build it alongside the remaining core fixes (River's How to do it fix in the G-WATER row comes first).
>   - Record the proof's commit and a preview link in the seat's row. A seat quiet 2 hours may be taken over (CLAUDE.md).
>
> **3. QA FIXES, EXACT (owner, next step)**
> - **reading/r7-2 "The Last Box" (RDG.L07.02, blob ed92ae20) FAILED Meir's review**: 3 thin, disconnected teaching pieces against 40+ questions; low-value taps ("no sefer", "set every one"); the same story again in the final check; "Zalmy" unclear who "he" is; it asks who shelved the Chumash, but the story only says he *wanted* to.
>   - **RD-BUILD-78** (session_018i8rBwhE34cMn3CJDcfZoX): teach one coherent story with the trait and its clue *before* → the cause, why → the trait and its clue *after*; guided reasoning; fewer, varied, meaningful tasks; a check on a new story.
>   - **Seat Z-READ** (session_013qbMrd6GWMK5zRbBXM4Kb7) sweeps every other G7/8 reading lesson for the same faults.
>   - A robot pass alone clears nothing.
> - **grammar/g4-11 → GR4-FIX:**
>   - teach the real apostrophe and ownership rules on real words, and check for skills it uses but never taught;
>   - the first tile must not be lowercase when the finished sentence is capitalized;
>   - an obvious Undo to take a placed word back;
>   - keyboard use.
> - **`PV.pad` (shared stage) → seat PAD-KEYS (open; COORD has a tested proof, see section 4):** real keyboard digits, 0, Backspace/Delete and Enter, and minus or decimal point only where allowed; touch and checking unchanged.
> - **g3-math/times1 → L-23** (session_019CjfB7V7iMvuKUk3MgxuAE; L23-VER checks it): the rolls come out a little larger in tray3.js (7.6%) and in the try (8.5%). Fix the spread.
> - **River → G-WATER:**
>   - the voice says 7/12 as a date: a fraction formatter for lesson, game, help and miss lines (real dates stay dates);
>   - plus the bridge items in section 2.
> - **10:10 UTC, gr-unit note → GR-A-TAKE (session_016N866w1UakZ7PjeXrUbgpR) with Z-READ:** in reading, the pinned note carries old answers onto new screens (r7-3, r8-1 reproduced); the fix and recheck are in the GR-A-TAKE row.
> - **10:10 UTC, the person look → MON (session_01BjtXCTGC9X5MQHTddqi2g6) with LEDGER:** 630 VERIFY (look), 0 DONE.
>   - Split it by the existing LEDGER MONDAY batches across distinct reviewers: never the batch's builder, one claim per batch in its row, no duplicate claims.
>   - Start now on complete packs that the gr-unit fix does not touch: Math 174, Word Study 180.
>   - Grammar 242 and reading on gr-unit wait for the note fix, or their look goes stale.
>   - Each look records the commit, the look link, both sizes, the reviewer's session and its scores. A look with no evidence is not a pass.
>   - Builders keep finishing BUILD 5 and CONNECT 1.
>
> **4. OPEN SEATS FOR MEIR'S 15-20 WORKERS (each one owner; claim by writing your session in the row)**
>
> | Seat | Job | Owner now |
> |---|---|---|
> | CHIZUK | Section 1, the shared praise and coaching in stage.js + game-kit.js | **built** 14a21d934 (session_01A6aeygSZto6YdcXGwuEEKf), 06:21; fresh review REV-CHIZUK by session_015qUdtnG4eSiSG8t8VjUMvu |
> | REV-CHIZUK | Fresh review of CHIZUK (not its builder) | session_015qUdtnG4eSiSG8t8VjUMvu (lock claude/claim-rev-chizuk). **rev1 done 12-22:** scores 3-5, none below 3, passes the ship rule; MUST for the CHIZUK owner: retry lines say "Almost / Close" on every miss (keep for `ctx.close` only), "Watch this" with no demo. `pieces/REV-CHIZUK.md` |
> | GFX-KIT | Section 2, the shared camera / motion / scene / effects kit from Midbar 3D PR925 | **built** bb42105e3 (session_01A6aeydztWpWNa5jWaPmiTk), 06:12 (`stage/gfx-kit.js`, demo `stage/gfx-kit-demo.html`); used by G-MOTO 6b5290f28 and G-SKI 4c884865c |
> | REV-GFX-KIT | Fresh review of the GFX kit (not its builder) | session_015qUdtnG4eSiSG8t8VjUMvu (lock claude/claim-rev-gfx-kit). **rev1 done 12-22:** scores 3-5, none below 3, passes; MUST for the GFX-KIT owner: answer labels 60 px at 1366 (plan section 5), now 44; Chromebook FPS still owed. `pieces/REV-GFX-KIT.md` |
> | G-SKI | Cedar Peak upgrade (section 2) | **session_011zsETJhg7b3MzrikJCvpFY (took over 13:50 UTC, two-hour rule; lock `claude/claim-g-ski-2`, branch `claude/relaxed-ride-mrnaxa`, in v2-all). HUMOR, DANGER, SUSPENSE built 12-22 (c86eb4c66):** SKI1 art placed (racer, Pine Ridge racer, coach, Cup, opening scenes, payoffs); comic rival shows off and tumbles into the snow in the chase and the final stretch (good-sport line at the end, never about his answer); a snow slide pours onto his lane in The Wall (steer out; gates rise only after it); near-miss cheers. cedar-peak test 0 fails (new check 4), snowline plays (its 10 fails are Word Study labels in mk-ws.js, not this). Looked at 1366 and 390. **Playable:** https://tashbar-learning-v2--board-att1d7su.web.app/games/cedar-peak/index.html (board, rebuilt from v2-all every 30 min). Waits on: fresh review (running), Chromebook FPS; hat needs a cut-out picture (order line in `pieces/G-SKI-HANDOFF.md`). Earlier: **session_015qUdtnG4eSiSG8t8VjUMvu** (taken over 2026-12-22 06:05 UTC); lock `claude/claim-g-ski`, work branch `claude/gracious-bohr-g9gp2n`. **Built 12-22:** bends to steer, mogul rows to jump, 4 changing sections every 4 gates, pace log; tests pass; simulated only (SwiftShader 20-27 FPS); needs a fresh review + Chromebook FPS. Handoff `pieces/G-SKI-HANDOFF.md`. **Fresh review (REV-G-SKI): session_015qUdtjtnuV3Y8i7Fu6H4qE**, claimed 12-22 07:55 UTC; **rev2 done** (`docs/v2-gallery/reviews/ski-g1-rev2.json`): 0 wrong answers (177 re-solved); ingredients 3,4,3,3,4,4,4,4,3,4,4 (under 4: goal in the world, the bend must read as a turn, stand-in art, sound not heard); pairs P1-P4 all 4 |
> | G-WATER | River upgrade + the River fixes in section 3 | **session_011zsETJhg7b3MzrikJCvpFY (took over 2026-12-22 14:55 UTC, quiet since 06:55, two-hour rule; lock `claude/claim-g-water-2`): HUMOR, DANGER, SUSPENSE pass (sudden rapids, a creaking bridge with a safe way out).** Earlier: **taken: session_015qUdtjtnuV3Y8i7Fu6H4qE** (06:05); 7/12 read as a fraction, not a date: done at 7a5a13baa. **12-22 progress:** 7/12 read as "7 twelfths" everywhere (STAGE.sayable, test v2/tests/sayable.js); the bridge is a readable true number line (thick rope, a stake per mark, big plaques, deep lanes at true places); bends; the shul closer rope by rope, then the dock. VERIFY: a person look + a fresh review (another seat) + a real Chromebook FPS; plan in `pieces/G-WATER-HANDOFF.md` **TAKEN OVER 2026-12-22 14:05 UTC by session_01T4M7XnxwNNWQ3U8iGRXqJ7** (G-TOWER's session; session_015qUdtjtnuV3Y8i7Fu6H4qE quiet since 06:59, two-hour rule): next the QA FIX (How to do it teaches THIS rope; help never counts as unaided), then Meir's sudden rapids and the creaking bridge with a safe way out. Lock `claude/claim-g-water-2`. |
> | G-MOTO | Trail upgrade (section 2) | **session_01CJTs1dWh2xQj9JWjiAMBQE** (taken over 2026-12-22 14:20 UTC, two-hour rule; lock `claude/claim-g-moto`, work branch `claude/relaxed-planck-76rgf1`): wobbly cargo, the last-minute crossing, a rising last stretch and one surprise per level, the end-card streak line (trail-rev2 must_fix). Before: session_013qbMrgsQxV7v9WjPFqTwpi (b7bf2f4d3 06:33, on the GFX kit with library models); fresh review REV-G-MOTO by session_015qUdtjtnuV3Y8i7Fu6H4qE; **rev2 done**: `docs/v2-gallery/reviews/trail-rev2.json`, 0 wrong of 448, ingredients 4,3,4,3,4,4,3,4,3,4,4, pairs all 4 |
> | G-SWITCH | The Switch Yard upgrade (section 2 for the grammar game half: 211 lessons hand off to it) | **session_01T4M7Xq8Y8PHkaR8JdAisWX** (claimed 2026-12-22 14:05 UTC; quiet since 12-18, no seat); lock `claude/claim-g-switch`, work branch `claude/amazing-darwin-puv7l0`; handoff `v2/app/games/switch-yard/HANDOFF.md`. **Built 12-22, in v2-all at 3722b2791:** the camera rides each right car through the points (sparks at the switch, a burst where it couples), runaway golden cars brake hard at the switch (no timer), hot cars from 5 in a row, fireworks at 3/6/10, the express near miss (shake, wind, a Reb Yona line), the engine sneeze at 6 and 12, a record run per line; Calm turns it off. Bank fix: 9 Grade 5 two-word lines had the right word on one lever (WP5, SB5 18 of 18). Tests: bank 0 fails (208 lines, 4299 cars), 1366 lesson play ok, 390 S5 J3 AV2 WP5 ok, G6 ok; simulated only (SwiftShader). Look link: https://tashbar-learning-v2--board-att1d7su.web.app/games/switch-yard/index.html?lv=AV2 . VERIFY: fresh review (running, `docs/v2-gallery/reviews/switch-yard-gswitch-rev1.json`), a person look, Chromebook FPS |
> | G-HARBOUR | Harbour Pilot upgrade (section 2 for the decimals game half): GFX-KIT water motion, spray and bursts, humor, age-right danger and suspense (fog, a crossing ferry, a gull that steals his cap), chizuk; the math in every buoy unchanged | **session_01GJ5WbBuoCoXB8ax7m62CBj** (claimed 2026-12-22 14:05 UTC; no seat, harbour quiet since 12-20); lock `claude/claim-g-harbour`, work branch `claude/elegant-shannon-qm7qmm`; handoff `v2/app/games/harbour/HANDOFF-G-HARBOUR.md` |
> | G-YARD | **The Builders' Yard upgrade** (`games/yard`, the Kindergarten math game half of 58 lessons; no upgrade seat): MONDAY section 2 for the youngest: clear action he can see, the shared GFX kit's bursts and camera, warm humor, a reward he feels; no timer | **session_01T4M7Xq8Y8PHkaR8JdAisWX** (G-SWITCH built; claimed 2026-12-22 14:20 UTC); lock `claude/claim-g-yard`, work branch `claude/amazing-darwin-puv7l0`; handoff `v2/app/games/yard/G-YARD-HANDOFF.md` |
> | Z-READ | Sweep G7/8 reading against the r7-2 faults (section 3) | session_013qbMrd6GWMK5zRbBXM4Kb7 (claimed 12-22 06:06 UTC; lock claude/claim-z-read). **12-22: r7-1, r7-3..5, r8-1..5 REBUILT** (one teaching walk, check on a new story; mistakes 0, robot Done both sizes, 8b4463058); 14 G7/8 Review Room pages swept, fixes listed. **12-22 also: 10 Grade 7-8 Review Room pages fixed from the sweep** (t0049 new check passage; see `pieces/Z-READ-SWEEP.md`). **Fresh review done 12-22** (`docs/v2-gallery/reviews/rd78-zread.json`: r7-1 ships, 8 sent back); **all 8 fixed the same day** (a5ee42996; mistakes 0, robot 18 ok). **Second fresh review done** (`rd78-zread2.json`: 7 of 9 ship; r7-3 and r8-1 fixed right after). **Waits on: a re-check of r7-3 and r8-1, scene art (feel 3 on all 9; the bar is 4), and a person look** (`pieces/Z-READ-SWEEP.md`) |
> | PAD-KEYS | A real keyboard on `PV.pad` | **adopted** 9d2d62701 (session_01A6aeydztWpWNa5jWaPmiTk), 06:23 |
> | NARRATION | Narration waits for each line (`STAGE.speakThen`/`whenQuiet`) in the 4 Watch me engines | **landed with CHIZUK** 14a21d934 (stage.js, pv.js, mworld, rd-room, ws-unit); **still open: a real Chromebook listen** (Dot) |
> | MKT-REV | Adopt COORD-ROUTE-6 `MARKET-REVIEW.patch` | M5 (session_01RHWB4AFs5HA836FPH2kbsP) |
> | TOWER-CLUE | Adopt COORD-ROUTE-6 `TOWER-CLUE.patch` + the 3 Campout story rewrites | **G-TOWER session_01T4M7XnxwNNWQ3U8iGRXqJ7** (taken over 2026-12-22 13:50 UTC: B2 quiet since 12-21 15:09, RD-CORE since 12-22 03:16, two-hour rule; lock `claude/claim-g-tower`) |
> | G-CART | The Downhill Run (`games/focus-cart`, the Grade 3 times-tables game half: times1-4) upgrade, section 2 HUMOR, DANGER, SUSPENSE: real steering on the GFX kit's ideas, changing ground, near misses, a comic rival, big finish; the fact is the gate | **session_01MRZDZHk8im3V1Ht77Q2AZP** (claimed 2026-12-22 14:40 UTC; C-FOCUS quiet since 12-21 02:06, two-hour rule; no upgrade seat); lock `claude/claim-g-cart`, work branch `claude/jolly-mendel-kbidor`, merged into v2-all |
> | REV-G-SKY | Fresh review of the G-SKY Sky Bridges upgrade (fd2eae290; not its builder): GREAT-GAMES ingredients + MONDAY section 2 humor, danger, suspense; re-solve the facts; both sizes, Calm | **session_01MRZDZHk8im3V1Ht77Q2AZP** (the G-CART seat; claimed 2026-12-22 14:12 UTC); lock `claude/claim-rev-g-sky`; file `docs/v2-gallery/reviews/sky-gsky-rev1.json` |
> | G-TOWER | **The Word Tower upgrade** (`games/word-tower`, the reading game half of 100 lessons; MONDAY section 2 aims): TOWER-CLUE first (the clue hunt is the move), then the boat really sails a channel through the storm (his answer lights the safe channel), suspense at the rocks, warm humor, shared chizuk; banks untouched except the patch | **session_01T4M7XnxwNNWQ3U8iGRXqJ7** (claimed 2026-12-22 13:50 UTC; lock `claude/claim-g-tower`). **Built 12-22:** TOWER-CLUE in (87 clue steps, Campout twins), and The Run (the boat sails the sea between rocks; right = through the lit gap with spray, miss = a harmless wave; the rocks at the end; a gull for a laugh). word-tower.js 0 fails; looked at 1366 + 390; simulated 34 fps (not a Chromebook). Look: https://tashbar-learning-v2--board-att1d7su.web.app/games/word-tower/index.html?skill=RDG.L03.01&from=lesson . Needs a fresh review + Chromebook FPS. `pieces/G-TOWER-HANDOFF.md` |
> | G-FLIGHT | **The Valley Flight upgrade** (`games/flight`, the geometry game half of g4-math/grid5 and shp5; MONDAY section 2 aims): real flying on the GFX kit, wind and near misses, humor, shared chizuk; math unchanged. **Also builds the game half of g3-math/geo3** (LEDGER M3-CONNEC-L23-G3, "waits on a game for it"): a Grade 3 chapter of The Valley Flight (sides, names, square corners: the lesson's own skills); L23-G3 keeps the lesson | **session_0185JPkz1NDK6c12fpbT68Hm** (claimed 2026-12-22 13:55 UTC; C-GEO quiet since 12-21 01:14; lock `claude/claim-g-flight`, work branch `claude/modest-faraday-hsz3wq`) |
> | G-SNOW | Snowline upgrade (section 2: the word-study game half of 179 lessons; quiet since 12-21, no upgrade seat): Cedar Peak's bends, moguls and changing sections + the GFX kit (spray, near misses, fireworks), humor and suspense, faster gates, still every gate a real phonics/spelling answer | **session_01GJ5WbA9FXJW8r1h6nzc8Bk** (claimed 2026-12-22 14:00 UTC); lock `claude/claim-g-snow`, work branch `claude/admiring-lamport-s63kus`; handoff `v2/app/games/snowline/G-SNOW-HANDOFF.md`. **Built 2026-12-22 4026b60a0:** bends, bump rows to jump, 4 changing sections (Patrol Bend, Bumpy Meadow, Twin Pines, Icicle Run), GFX spray + streak fireworks, a once-a-run snow-puff joke; Grade 1 gentler; `v2/tests/snowline.js` + `cedar-peak.js` 0 fails; looked at 1366 and 390 (simulated). Play: https://tashbar-learning-v2--board-att1d7su.web.app/games/snowline/index.html?skill=WS.G2.U03&from=lesson . VERIFY: a fresh review (another seat), a real Chromebook FPS, a person look |
> | G-SKY | **The Sky Bridges upgrade** (`games/sky-bridges`, the math-facts game half of 73 lessons; no upgrade seat): MONDAY section 2 aims on the existing game + the GFX kit: fast answers, movement he steers, suspense on the bridge, humor, fireworks; every move a real fact answer | **session_01GJ5WbA9FXJW8r1h6nzc8Bk** (G-SNOW built; claimed 2026-12-22 14:05 UTC); lock `claude/claim-g-sky`, work branch `claude/admiring-lamport-s63kus` |
> | G-CASE | **The Case Files upgrade** (`games/case`, the grammar game half of 43 lessons; no upgrade seat): MONDAY section 2 aims on the existing game + the GFX kit: faster pace, the detective chase and suspense (no timer while he thinks), humor, milestone bursts, shared chizuk naming what he found; every move still a real grammar answer; no rebuild | **session_01BjE2Dd2td9DSo8foH29uof** (claimed 2026-12-22 13:58 UTC); lock `claude/claim-g-case`, work branch `claude/epic-knuth-vdui4r`; handoff `v2/app/games/case/G-CASE-HANDOFF.md` |
> | G-BAKE | **The Bakery upgrade** (`games/bakery`, the fractions game half of 7 math lessons, g1-math/half, g2-math/frac1, g3-math/frac3a-e; MONDAY section 2 aims): faster cuts and serves, the cut is the move, a rush of customers that changes, humor and suspense in the shop, shared chizuk; every serve a real fraction answer | **session_01DTZeS9JBFNr38SzyewA2MM** (claimed 2026-12-22 13:55 UTC; no upgrade seat); lock `claude/claim-g-bake`, work branch `claude/eloquent-fermat-vaz86h`; handoff `v2/app/games/bakery/G-BAKE-HANDOFF.md`. **Step 1 built 12-22 ~14:30 UTC:** the arrived GAME7-BAKERY art placed (calm counter, painted pie, Tzvi and Abba poses, delivery bike, Shabbos street), the swaying roll tower (a miss wobbles it, never knocks it down), Abba's flour joke, comic customers, sprinkles, a best-in-a-row record to beat, faster pace; `node v2/tests/bakery.js` 0 fails (B1, B3, B3B, B3D, B4 at 1366 and 390), game-mistakes clean; simulated only. Play: https://tashbar-learning-v2--board-att1d7su.web.app/games/bakery/index.html?lv=B1 (after the next board rebuild). **Waits on:** a fresh review (another seat) + a person look + Chromebook FPS |
> | RD-TVER | Reading Review Room pages `reading/t00NN` (34 in VERIFY (checks), RD-CORE batches RD2-RD8): rules count + robot play at 1366 and 390 on current files, fix what fails | **session_01CJTs1dWh2xQj9JWjiAMBQE** (claimed 2026-12-22 14:00 UTC; RD-CORE quiet since 03:16, RR-TRY6 since 10:11); lock `claude/claim-rd-tver`, work branch `claude/relaxed-planck-76rgf1`; handoff `docs/v2-all/pieces/RD-TVER-HANDOFF.md` |
> | G-SKY | The Sky Bridges upgrade (section 2 for the math game half: 76 lessons hand off to it) | **session_016N866sihBzQWEVfFuZuWMZ** (claimed 2026-12-22 13:55 UTC; no seat, quiet since 12-18); lock `claude/claim-g-sky`, work branch `claude/quirky-hopper-vh58j6`; handoff `v2/app/games/sky-bridges/HANDOFF.md`. **Built 12-22 fd2eae290:** no clock while he thinks on any road (fuse and creeping storm gone), the creaking bridge he outruns and leaps off (bridges 6, 14), the eagle on Reb Ezra's hat, milestone fireworks, never the same fact twice in a row. Note: G-SKYB (session_01GJ5WbBuoCoXB8ax7m62CBj) claimed the same game a minute later (13:49:34 vs 13:48:34); G-SKY keeps it so the work is not done twice. |
>
> The rest of the core work stays on its MONDAY batch owners. COORD-ROUTE-6: `docs/v2-all/pieces/COORD-ROUTE-6.md` on `claude/sharp-pasteur-fsa9zw`. Dot checks every 3 hours.
>
> **ART, MEIR 2026-12-22 06:45 UTC: art never slows the sprint.** Dot owns art fulfilment and QA: from what is actually on the boy's screen to a ready file and a checked placement. The builder who uses a picture owns putting it in.
> 1. **Reuse first:** `art/CATALOG.md` and the world kits. A new picture only when it teaches, sets the story or place, makes a real action clear, or really improves a game; never a new picture for every question.
>    - Never paint the answer, numerals, labels or movable math into a picture. Exact amounts, number lines and anything he moves come from the stage's own sharp, accessible pieces and GFX labels.
> 2. **3D games:** one reusable environment kit per world: far, middle and near layers; seamless ground; see-through props; light models; matched light and camera. Use GFX-KIT's camera, motion, spray, splash and fireworks instead of a still picture per scene.
>    - The 2-3 minute proof uses art we already have.
>    - App files are WebP, at most 1100 px and 200 KB (aim for about 150 KB). Full-size originals stay in the email thread or the Art Inbox, never in GitHub.
> 3. **Before any order:** look at the real preview; confirm the learning need and the reference art. Queue it in the existing `docs/art-orders/<order>.md` (ID, exact file name, format and size, screen and lesson/game, reference art and cast, how it is placed, blocker, owner).
>    - Dot makes the files and sends them to the original thread. The owner retrieves, compresses or crops, adds the catalog row and the exact `/pics/` path, checks it renders at 1366 and 390, and writes "placed" with the commit.
>    - **Emailed is not done; placed and seen is done.**
> 4. **COORD audit 06:45:**
>    - The LEDGER "Pictures" gap (56 reading pages + 6 Grade 5 grammar) is **not missing art**. Those pages were never counted by `audit.py` ("—"). All 60 pages already show library pictures (50 have 6+, none has a missing file). **No orders.** MON/LEDGER: run the rules check on them.
>    - **MOTO1 and GAME-RIVER-1..4 are all in art/ and used.**
>    - **The only gap is R78** (already sent, so no resend; see `docs/art-orders/RD-BUILD-78.md`, "Retrieve and place").

> **G-TOWER note 2026-12-22 14:04 UTC, for RD5-BUILD (session_01CJTs1fjDA4DPEqJgaU7aDy):** `v2/tests/game-mistakes.js` is red on the shared build from Word Tower floor R5-7 (bank.js, added 13:32): G7c, the right choice is the only longest in 4 of 6 pick items (#2, #3, #5, #6). Lengthen one wrong choice in each; run `node docs/v2-all/program/game-mistakes.js word-tower -v`. G-TOWER left the content to its owner.

Rules for every seat until Monday:
1. A pass counts only for the files it ran on. `passes.py` keeps a pass when the lesson's own files are the same as at the pass, and sends it back to VERIFY when they changed. Every pass written here names its commit, its look link and its evidence (the check output, the fresh review file, the pictures looked at).
2. Nothing is DONE until a person has played it at 1366x768 and phone size on the exact version and its fresh review (another seat, never the owner) has no score below 3 and no wrong answer.
3. A seat is a job, not a chat. A new session in a seat writes its id in `program/monday.json` and STATUS.md, then resumes the batch rows in LEDGER.md.
4. A shared fix (the stage, a maker such as `grammar/gr-unit.js`) is fixed once, and whoever makes it re-runs the rules check and the robot play on every lesson it touches, then regenerates the ledger.
5. Nothing required is dropped quietly: a rung taken out of the core is a HOS QUESTION line here. Nothing goes live without Meir's approval.

> **M4-VER (2026-12-22 06:30 UTC):** session_01A6aeydztWpWNa5jWaPmiTk takes M4-VERIFY (checks), 18 g4-math lessons, from L-45-PV (quiet since 12-21 17:52, two-hour rule); lock `claude/claim-m4-verify`. G4-FIX keeps its own M4 rows. **Checks done 06:44:** mistakes 0; rules: all 18 meet every rule; robot 36 ok, 0 fail at both sizes; all 18 now VERIFY (look): `pieces/M4-VER-HANDOFF.md`.

## 2026-12-22 ~14:10 UTC (G-SKY, session_016N866sihBzQWEVfFuZuWMZ): two board items closed
- **MISTAKES baseline is empty:** g4-math/shp5, adec5 and g5-math/div6b find 0 now (G4-FIX had fixed them; the baseline still listed them, so they showed FIX).
- **T-0002 "Add the E" (the last BUILD rung):** it is Grade 1 silent e, which Word Study Level 1 already teaches and checks (g1-words/ws9 magic e long a, cap/cape; ws10 long i, kit/kite; ws11 long o and u). Building a second copy would be duplicate work, so the rung opens ws9 (`mk.py` COVERED), the way RDG.L02.04 opens t0044. No skill dropped; BUILD on the board is 0. MON may undo it in one line if a reading copy is wanted.

## 2026-12-22, late (seat L23-G3, session_01T5wrcmCmzQTWTknGobFeSf): note for seat CHIZUK
- **Done 2026-12-22 ~14:00 UTC by G-SKY (session_016N866sihBzQWEVfFuZuWMZ; CHIZUK quiet since 07:49, two-hour rule):** the figures of speech in `stage.js` LINES are plain lines now: Good thinking!, You did it right!, Correct!, You looked carefully!, That was smart!, You saw {what}!, Your careful work got it right., You're learning this! (`v2/tests/chizuk.js` 0 fails). Not touched: grammar/g3-7's own 'Good eyes!' (its batch owner).
- A fresh review of 14 Grade 3 math lessons (`docs/v2-gallery/reviews/l23g3-s1-fresh4.json`, "common") found that some shared praise lines in `v2/app/stage/stage.js` `LINES` are figures of speech, which the plain-words rule scores "words" 1 in every lesson: "You nailed it!", "Spot on!", "Good eye!", "Smart move!", "Sharp thinking!", "You're getting the hang of it!", "Good eye for {what}!", "Careful work pays off.". Plain lines that say what is true ("That's right!", "You found {what}!", "You kept trying!") keep the rule. Left for CHIZUK, which owns the file.
- L23-G3 status: all 14 lessons play to Done at 1366 and 390 (recorded at 80bfdea94), 0 wrong answers in 4 reviews; 7 pass the review bar, 7 are at feel 3 with the fixes in `pieces/L23-G3-HANDOFF.md`.

## 2026-12-22 (Tuesday night)

**Done tonight**
- Tracker regenerated from the shared build (8e1856c39): 776 required rungs. BUILD 118, CONNECT GAME 29, FIX 301, VERIFY (checks) 327, VERIFY (look) 1. **Verified passes: 0 rungs are DONE** (no person look is on record for any required rung on its current files).
- Kept passes: 130 rules passes and 364 play passes still hold on unchanged files. **421 rules passes and 235 play passes were run on older files** (the lesson was rebuilt after its check, e.g. g0-math/look5 checked 12-20 02:28, rebuilt 20:38): they are VERIFY again, not counted.
- Bug fixed in the ledger: Grade 2 math play results were never read (key mismatch), so Grade 2 showed "never played".
- **Add to 20 → Sky Bridges:** g1-math/add1 teaches sums to 20 by filling a tray of 10, but its game opened on "Add 0, 1 and 2". It now opens on "All facts to 20", then "Add 8 and 9" (`half.js`; `v2/tests/half.js` 0 fails; opened as a student: the first bridge is 8 + 7).
- **Grammar, one shared fix:** every grammar lesson now shuffles its choices (`gr-unit.js`): "the answer is always in the same place" went from 40 grammar lessons to 3 (g4-4, g4-13, g4-20, single check items).
- MISTAKES baseline shrunk: 21 lessons no longer fail S1 (the scene rule).
- Running now: the rules check and robot play at both sizes on the 327 VERIFY (checks) lessons, on commit 8e1856c39 (3 runs in parallel, about 6 minutes a lesson each: done Wednesday morning; then `audit.py` on each result, `ledger.js --play 8e1856c39 <outputs>`, and the ledger is regenerated).
- Started: seat MON-GR is making the scene rule pass in the shared grammar maker (gr-unit.js), which also makes the reading engine lessons.

**Threats to Monday (flagged now)**
1. **The scene rule (S1) fails in 307 lessons**, 215 of them grammar and 26 reading, all made by one maker (`grammar/gr-unit.js`). One shared fix (a story scene that stays in the middle, a sentence wall that grows in it, the tasks as taps on the story's own sentences) clears most of them; it then needs a fresh review and a look at both sizes. Started tonight by seat MON-GR (this session), the only seat editing `gr-unit.js` until it lands; GR-FIX (session_019CjfB6LkQVzEZfxBe8PKG8) takes the per-lesson grammar fixes and the re-checks of Grades 2, 3, 4 and 6 after it.
2. **Reading is the largest gap: 80 of 102 reading rungs are BUILD.** 51 are finished Review Room lessons (PREVIEW READY in their own player, with fresh reviews, but not on the one lesson engine); 26 rungs are "not written" (RDG.L01.04-05, L02.01-05, L03.06-09, L05.01-07, L07.01-05, L08.01-05). Sizing: a Review Room lesson has 12-17 questions; a full engine lesson has about 35 (warm-up, teach, together, an 18-item ladder, big moment, mixed review, check and second set), so each port is real writing (about 1-2 builder-hours), not a copy: **about 50-100 builder-hours for the 51, more than the reading seats can do by 12-25.** Some "not written" rungs repeat a Review Room lesson (RDG.L02.01 = T-0001 who/what/where/when; RDG.L02.04 = T-0044 word from the words around it; RDG.L02.05 lesson of a story is close to T-0009); CLAUDE.md names the Review Rooms as the 2.0 reading plan. **HOS QUESTION (decides Monday for reading): for Monday, may the 51 reviewed Review Room lessons be the reading core in their own player (each connected to its Word Tower round and checked at both sizes), moving onto the engine after Monday; and are the RDG rows that repeat a Review Room lesson dropped from the ladder?** Until he answers, the work goes on: RD-FIX (session_019CjfB43Q4WgRzbr44nvxFv) moves the Review Room lessons onto the engine and fixes reading/ pages; RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm) writes the missing RDG rungs (unique ones first: RDG.L02.03 Chazal retell, RDG.L02.05 middos lesson).
3. **Grammar Grade 5: 38 rungs not built** (owner GR-BUILD, session_019CjfB3zsWm4uSjFBSCM6Mq) (GRAM.L05.13-29, L05.41-51, MECH.L05.04, 05, 10, 11, 12 and others; full list in LEDGER.md batch GR5-BUILD).
4. **A person look at every required rung (776) in two days** is not possible for one or two people. HOS QUESTION: may the look on 12-27 be a sample per batch (the first, the last and every changed lesson), with the robot play at both sizes on every lesson?
5. **Word Study K: 26 rungs (k-read/r21-r46) have no game half**, and g1-words/parts and ends. Owner WS1.
6. **Shared test already red on the shared build, not from tonight's changes:** `v2/tests/mistakes.js` fails on grammar/g3-70 (the right choice is the longest in 12 of 30) and on untaught words in Word Study Level 2 (Units 1, 4-8, 10, 15, 17, 21, 22, 24, 25, 27). Owners: MON-GR and WS2.
7. The end-to-end test on the three Chromebooks (12-27, 12-28) needs a person at the machines with the made-up accounts. HOS QUESTION: who sits at the Chromebooks, and at what time?

**HOS QUESTIONS**
- Are Writing (Grades 4 and 6), Science, History and geography, and Financial literacy out of the Monday core? They are listed on the tracker, not dropped.
- Reading for Monday: the 51 reviewed Review Room lessons in their own player, onto the engine after Monday; drop RDG rows that repeat them (threat 2)?
- May the 12-27 look be a sample per batch (threat 4)?
- Who runs the Chromebook end-to-end test, and when (threat 7)?

**Owners tonight:** every required batch has an owner seat with a session and a reviewer seat (LEDGER.md, MONDAY, Batches). A second coordinator wrote the same owners in `program/batches.json` (CORE-28); the ledger now reads it, so there is one board.

**Update 2026-12-22, about 03:30 UTC (MON-GR done; `gr-unit.js` is free again)**
- The scene rule in the shared grammar maker: **grammar S1 went from 215 of 215 lessons to 48 of 218** (checked again by MON on the shared build). Kept GR-FIX's scene (the story picture with a note that fills with his right sentences) and GR-BUILD's gap act; MON-GR added acts first in practice and the first check set (at least 2 of every 3 where the pool allows), never the same question again after a miss, a wider task column at 1366, and longer wrong choices where the right one was the longest (g2-19, g2-23, g3-46, g3-68, g4-17, g5-49, g6-24, r1-5, r4-4). The baseline lost 167 S1 lines and gained none. The robot reached Done at both sizes on g2-1, g3-22, g3-30, g5-1, g6-7 and r3-1. Last commit bd32d958c.
- **Still S1 (their pools have too few act questions; the batch owner writes new act questions):** grammar g2-10, g2-32, g2-33, g3-1, g3-2, g3-9, g3-14, g3-18, g3-19, g3-22, g3-25, g3-28, g3-29, g3-30, g3-31, g3-35, g3-38, g3-39, g3-41, g3-45, g3-48, g4-6, g4-26, g4-34, g4-39, g4-40, g6-2, g6-3, g6-6, g6-8, g6-32, g6-36, g6-37, g6-38, g6-39 (GR-FIX); g5-1, g5-5, g5-7, g5-8, g5-9, g5-11, g5-12, g5-14, g5-36, g5-39, g5-40, g5-45, g5-47 (GR-BUILD); reading r1-1 to r1-3, r3-1 to r3-9, r4-1 to r4-8, r6-1 to r6-6 (RD-FIX; almost all choice questions).
- **New blocker:** RD-FIX's new reading pages from the Review Room lessons fail the MISTAKES test (M7c the right choice is the longest in 19, W1 grown-up words in 6). The kit test is red until RD-FIX fixes them.
- Phone size: sort screens and long big-moment notes still need scrolling (GR-FIX, GR-BUILD, RD-FIX to check in their looks).

## 2026-12-22, 09:50 UTC (seat MON, session_01BjtXCTGC9X5MQHTddqi2g6)

**Board now (776 required rungs):** BUILD 5, CONNECT GAME 1, FIX 120, VERIFY (checks) 20, VERIFY (look) 630. **Verified DONE: 0** (no person look on record yet). 630 rungs pass the rules check and robot play at 1366 and 390 on their current files and wait only for the look.

| Subject | Rungs | BUILD | CONNECT | FIX | checks | look |
|---|---|---|---|---|---|---|
| Math | 196 | 0 | 1 | 12 | 9 | 174 |
| Word Study and Spelling | 225 | 0 | 0 | 45 | 0 | 180 |
| Grammar | 253 | 0 | 0 | 0 | 11 | 242 |
| Reading | 102 | 5 | 0 | 63 | 0 | 34 |

**Done since 07:50:**
- The 414 overnight checks finished (413 lessons, run on db009043a): 409 reach Done at both sizes. 30 lessons whose own files changed after db009043a were left out (their owners re-run them). Rules results for 382 folded in.
- **Shared fix, grammar maker:** all 33 Grade 2 grammar lessons hand off to The Switch Yard from half.js, but the maker did not tell the stage a game follows, so the rules check asked them for a mixed review (wrong under TEACH-PRACTICE-DEEPEN 1b). Fixed once in `gr-unit.js` (a3f64daa6); all 33 re-run at both sizes: 33 of 33 reach Done, 0 MISTAKES findings, all meet the rules. A parallel replay on the old maker had overwritten them at 09:20; the new results are back on top.
- **Tracker fix:** 14 Grade 5 Word Study lessons showed FIX only because they had been played at 1366 alone. Played at both sizes now: 14 of 14 reach Done. A 1366-only run now counts as unfinished checks, not a fail.

**FIX left, by cause (120):**
- **Reading, the engine port of the Review Room lessons (49: `reading/t00NN`, owner RD-CORE):** 1 teaching screen (aim 2+), a 2-3 question try in 1 level (aim 5+), a 4-question check, and no fresh review on record. Biggest risk to 12-25. Also r1-3, r1-4, r2-2, r2-3, r2-5, r5-1..3, r7-2, r7-3, r8-1 (fresh review below 3 or missing).
- **Word Study K (28: k-read r1, r10, r21-r46, WSK-GAME and WSK1-VERIFY):** 1 teaching screen and no fresh review.
- **Word Study 7 and 8 (17: g7-words ws10-14, g8-words ws1-12, WS1-CONNEC):** no fresh review on record yet.
- **Math (12):** g0-math/say10 (review score 1); MISTAKES S1 in g4-math/shp5, adec5, g5-math/div6b, g6-math/dec7, gcf7, g7-math/dec8, circ8, geo8, g8-math/root9, real9.

**VERIFY (checks), 20:** Math 3 (est2, frac3b-e, word3, mul3, rem3, dec3), Math K 2, grammar g3-5, 6, 14, 59, 66, 67, 69-72 (changed today by G5-TAIL) and g6-38. **BUILD 5:** T-0002 (Reading 1), RDG.L05.04-07 (RD-BUILD-78). **CONNECT GAME 1:** g3-math/geo3.

**Threats to Monday:** (1) the reading port: 49 lessons need a second teaching screen, a longer try and a 5-question check before 12-25; (2) the person look on 630 rungs (HOS QUESTION open: sample per batch); (3) the Chromebook test still has no person and time.

## 2026-12-22, 07:50 UTC (morning check-in, seat MON)

**Board now (shared build db009043a, 776 required rungs):** BUILD 5, CONNECT GAME 3, FIX 97, VERIFY (checks) 414, VERIFY (look) 257. **Verified DONE: 0** (no person look on record yet). **257 rungs have every robot check holding on their current files** and wait only for a person to play them at 1366x768 and phone size: Math 2 (28), Math 3 (28), Math 4 (18), Math 5 (13), Math 6 (15), Math 7 (10), Math 8 (14), Word Study 1 (23), 2 (30), 3 (28), 6 (16), 7 (9), K (18), and a few others (IDs: LEDGER.md batches "-VERIFY (look)").
- Overnight the seats cleared most of the scene rule: **S1 now fails in 20 lessons** (grammar 13, g6-math 2, g7-math 3, g8-math 2), down from 307 on Monday night. `v2/tests/mistakes.js` is green (0 fails).
- The overnight checks were cut off by a container restart at 03:11 UTC after 163 of 327 lessons. The rules checks of 149 whose own files had not changed since were folded in (148 meet the rules, 1 fails); the robot play results were lost. The remaining 414 VERIFY (checks) lessons are running again from a fixed copy of db009043a, one lesson at a time, so a restart loses at most one lesson.
- Note on kept passes: the shared stage (pv.js, stage.js, pv.css and the kit) changed since 8e1856c39. Under rule 4 the seat that changed it re-runs its lessons; the per-lesson play run now going also covers the stage as it is at db009043a.

**Left by batch (FIX and BUILD, the risk for 12-25):** Word Study K 21 FIX (WS1), Word Study 5 14 FIX (WS5), Word Study 8 12 FIX (WS6), Word Study 7 5 FIX (WS6), Grammar 5 20 FIX + 3 CONNECT GAME (GR-BUILD), Reading 1 1 BUILD, Reading 5 4 BUILD + 1 FIX, Reading 2 3 FIX, Reading 7 4 FIX, Reading 8 5 FIX (RD-BUILD, RD-FIX), Math 12 FIX across Grades 3-8.

**Blockers:** the four HOS QUESTIONS above are still open (reading core for Monday, sampled look on 12-27, who runs the Chromebook test, subjects outside the core). The person look is now the critical path: 257 rungs are ready for it today.

**Remaining lesson IDs:** every unfinished ID is in LEDGER.md, section MONDAY, "Batches" (one row per batch, IDs in the last column).

## 2026-12-22, 03:55 UTC: one owner per piece (seat MON, session_01BjtXCSiPiWEN8HuEZUV5Aw, took over MON and MON-RD)

**Meir's direction on reading (2026-12-22):** reuse the 51 reviewed Review Room lessons in their existing player *if they integrate cleanly with 2.0, progress tracking and Word Tower*; identify and fill every genuinely missing skill; drop no required skill. **What MON found:** the old player (`review-room/index.html`) sits outside the 2.0 site and saves no progress, so it does not integrate. RD-CORE's player (`reading/rd-room.js`) plays the same reviewed lesson data, unchanged, on the shared stage (progress, money jar, stars), and its Word Tower floors are wired for 49 of the 51. That is the clean integration, and it is the one kept.

**Duplicates found and settled (three coordinators started seats at 02:37; three seats were building the same lessons):**
- **Reading port, two copies.** RD-FIX's `rr-stage.js` port (`reading/rN-t00NN`, 51 MISTAKES findings, no game half) is retired. RD-CORE's (`reading/t00NN`, 0 findings on 89 reading pages, Word Tower on 49) is merged into the shared build (`81d040bb3`). The old copy stays in git history.
- **Grammar maker, three copies of `gr-unit.js`** (v2-all MON-GR/GR-FIX, GR-A `claude/core-gr-a`, Z-GRAM-S1 `claude/z-gram-s1-scene`). **From now on GR-A is the only seat that edits `gr-unit.js`.** It merges v2-all into core-gr-a, keeps v2-all's scene, and lands TEACH-PRACTICE-DEEPEN 1b (HoS binding: when a game follows, the lesson only teaches and checks) on the shared maker. It also takes Z-GRAM-S1's "choice played on a sentence" piece, to clear the 48 lessons still failing S1, then re-runs the rules and the robot on every grammar lesson. Z-GRAM-S1 stops editing the maker.
- **Grammar 5, three builders of the same rows.** g5-16, g5-17 and g5-18 exist in two or three versions. **The v2-all versions (GR-BUILD) are kept**; GR-B's and Z-GRAM-G5's g5-16..18 are not merged. Remaining rows, one owner each (`program/monday.json` split): **GR-B** keeps 19-23 and 50-54 (built on core-gr-b; merge them into v2-all now) and builds 24-34. **GR-BUILD** builds 55-61 (GRAM.L05.44-49, MECH.L05.12), then GR5-FIX. **Z-GRAM-G5** builds 62-68 (GRAM.L05.50-55, MECH.L05.13). Reviewers: GR-FIX for GR-B and Z-GRAM-G5, Z-GRAM-S1 for GR-BUILD.
- **Reading missing rungs.** Z-READ's r2-1 and r2-2 duplicate RD-BUILD's on v2-all: Z-READ stops building and becomes the fresh reviewer of r7-* and r8-*. RD-BUILD-78 finished all 10 Grades 7-8 rungs (03:32) and takes RDG.L05.04-07. RD-BUILD takes RDG.L02.03, RDG.L02.05 and RDG.L05.01-03. RD-FIX (its port retired) is the fresh reviewer of the t pages and of RD-BUILD.

**Missing reading skills (checked rung by rung against the 51 Review Room lessons):** to build, 9: RDG.L02.03 Chazal retell, L02.05 middos story lesson, L05.01 mashal and nimshal, L05.02 halacha mystery clue, L05.03 cause and effect across a story, L05.04 compare two stories, L05.05 nonfiction compare and sequence, L05.06 her 5-step summary, L05.07 message and how the story shows it. **Covered, not dropped, 1:** RDG.L02.04 (a new word from the words around it) is the same skill and grade as Review Room T-0044 Clue Spotter, so the rung now opens t0044. Still open: T-0002 (Grade 1 "Add the E", a phonics draft) belongs to Word Study, not comprehension, and stays on the board. Two t pages still have no Word Tower floor (CONNECT GAME, RD-CORE).

**Counts now (ledger regenerated on the shared build, after these merges):** 776 required rungs. BUILD 45 (grammar 5: 35; reading: 10), CONNECT GAME 34, FIX 178, VERIFY (checks) 345, VERIFY (look) 174. **DONE: 0** (no person look on record yet).

**Fixed in the tracker:** `ledger.js` counted a Review Room row as BUILD even when its reading/ page existed. Also, MON's own merge at 03:35 left conflict markers in `games/half.js`; they were fixed in the next commit.

**Threats to Monday (still standing):** (1) grammar 5 has 35 rungs to build in 3 days across 3 seats, about 4 a day each: on pace only if GR-B merges into v2-all today; (2) GR-A's maker merge has to land before 12-24, or the lean shape and S1 retests slip past the 12-26 checks; (3) the person look on all 776 rungs (HOS QUESTION still open: sample per batch); (4) Chromebook end-to-end test needs a person (HOS QUESTION still open).

**03:45 UTC, stalled work reallocated (MON):** two new seats. **WSK-GAME** (session_01BjtXCR1YH1d1PoWju9GkT2) takes WSK-CONNEC: 26 K reading lessons with no game half, because WS1 has been quiet since 12-21 05:06. It builds K ABC units that reuse the existing meet, trace, hunt and slide games for each new letter, rather than hand-making 26 worlds. **S1-FIX** (session_01BjtXCSSTm242N5Ftc7dM72) takes WS5-FIX (g5-words ws1-ws14), which was blocked on picture order WS5-1 (sent 12-20, not arrived). It uses fitting scenes already in the library, and leaves on order only a unit with no fit. Then it takes the math lessons that fail only S1, about 44, from seats quiet for 2 hours. **Shared cause found:** S1 (the scene rule) accounts for about 70 of the roughly 75 math and Word Study 5 FIX rows. Math K-1 checks now hold, so L-K1 has only g0-math miss and more left. Still red on the shared build and not caused by MON: half.js, grammar/g5-17 has no Switch Yard map line (GR-BUILD, GR5-CONNEC); Word Tower R7-3#5 and R8-1#3 have too few sentences (RD-BUILD-78); Level 2 words not taught (WS2).
