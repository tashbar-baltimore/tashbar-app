# G-MKT HANDOFF: Market Street upgrade (MONDAY 2026-12-22, section 2 "HUMOR, DANGER, SUSPENSE")

| Field | Value |
|---|---|
| Seat / session | built by session_0185JPkzCFZBgsyJp5EzAx6Q as G-MKT; **the seat is G-MARKET / MKT-REV (session_01GJ5WbA9FXJW8r1h6nzc8Bk, claimed first)**, who owns what comes next |
| Lock branch | `claude/claim-g-mkt` |
| Work branch | `claude/lucid-knuth-bgkiln` (base `claude/v2-all` e2b80497e) |
| HoS ask, his words | "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk." |
| Files I own | `v2/app/games/market/street.js` (new), `game.js`, `market.css`, `index.html`, `v2/tests/market.js` |
| Not edited | `stage/stage.js`, `stage/game-kit.js`, `stage/gfx-kit.js`, `bank.js` |

## Done (proof 1)
Street life on the road strip at the top, every event driven by his answers, never by a clock (no timer while he thinks):
- **The pile:** the parcels on Eli's wagon wobble more as the pile grows (from errand 3). A miss: the top parcel tumbles off with a bounce (the wagon still rolls back one shop, as before).
- **The goat (danger and suspense, the rush errand):** a goat walks onto the road just ahead of the wagon and stands chewing while he thinks. Shmuli: "A goat on the road! Get it right to leap over!" If he gets it right the first time, the wagon leaps over it in a puff of sparks ("Whoosh!", the goat bleats) and he still gets the golden parcel. If he misses, the goat bumps the wagon and trots off.
- **The kitten (humor):** after errand 2, a kitten leaps into the wagon ("Mrrow!") and rides on the parcels for the rest of the run.
- **The ducks (a near miss):** after errand 6, a duck and two ducklings cross; the wagon brakes in a wheelie ("Whoa!").
- **Last errand:** Shmuli says "Last errand! Zeidy is at the door!"
- **The finish:** every lamp flares with gold sparks, one after another, before the sunset payoff.
- **Chizuk:** the shared praise now names what he did ("Yes, the right coins!", "You worked out how much he has!"): the `WHAT` map in game.js, one entry per kind of errand.
- Calm or reduced motion: no animals, no sparks, no leap. The rush errand keeps its old line.
- Pictures are library cut-outs only (kabc-pic-goat, kabc-pic-kitten, kabc-pic-duck), and the sounds come from the library too. No new art.
- The "N more errands" tag steps aside when an animal comes onto the road. Animals sit in the road strip; the test fails if one covers the question card.

## Checks
- A look as a boy on c-coins at 1366x768 and 390x844: all six events play (log: kitten goat leap tumble ducks finale) with 0 page errors. Each one was seen in pictures. The pictures are not stored in the project (CLAUDE.md).
- `node v2/tests/market.js`: FAILS 0 (15 shops full run at 1366 with 2 misses each, first 3 errands at 390; every run logs goat, kitten, ducks, tumble, finale and a leap or butt; no animal drawn over the card: animals sit under the card in z-order and the test checks what is really on top). The test now also fails when any street event is missing in a full run, or when an animal covers the card.
- All of this is simulated. **No real Chromebook FPS has been measured yet.** Everything is DOM/CSS (no 3D added): at most 48 sparks, each short-lived.

## Next steps
1. A fresh review from another seat (gameplay pairs, humor never at a wrong answer, card never covered).
2. A person look at both sizes, plus Chromebook FPS.
3. Possible proof 2: make the road strip bigger on desktop so the action reads from across the room. Add one more surprise for Level 2 shops (e.g. a gust that blows Zeidy's list, caught by a right answer).

---
# G-MARKET: THE RUN (session_01TScHB3MbxjxzYkESAaSE9t, took over 2026-12-22 17:30 UTC; lock `claude/claim-g-market-2`, work branch `claude/beautiful-dirac-hdpf4b`, base v2-all ad2b452b8)
HoS ask, his words: "a real normal racing game, not a quiz with effects" (GAME LOOP FIRST, 11:58 ET); "fit the skill into the choices (the route, the lane, the boost)".

## Before / after
- **Before:** an errand card on a still painting; the "road" was a small progress strip; a right answer played a short animation and the next card came. Tap, then autopilot.
- **After (`drive.js`, new; `game.js` hooks; `market.css`; `index.html`):** between shops the whole screen is the street and HE DRIVES:
  - steer Shmuli and the wagon across 3 lanes (Up/Down or W/S, a tap on a lane, or a swipe); hop over low things (Space, Enter, Right, swipe up, or the Hop button);
  - the street changes every stretch: a goat standing in a lane (too tall to hop), pumpkins rolling at him (hop or steer), ducklings crossing from lane to lane, apples to pick up (each a short burst of speed); denser and faster as the run goes on, dusk light on the last three;
  - the race: Dovi the bakery boy (library `bake-bike`) rides to Zeidy's door with the challos. He is on the street when close ("You passed Dovi!" / "Dovi zooms past! Catch him!"), wobbles at the ducks, and his bike moves on the strip at the top;
  - the skill drives it: a first-try errand boosts the next stretch (a quick one a little more); the rush errand right first time opens the shortcut through the alley; a miss gives no boost and rolls the wagon back, so that stretch is run again while Dovi rides on;
  - no clock while he thinks: Dovi and everything else stand still while the card is up (tested); speed of answering never decides the race;
  - the end card says the race result on its own line (won, apples, a new best, races won here), apart from the stars, which still count only misses;
  - Calm: slower street, half the things, no shake or sparks; steering stays.
- Kept: the bank, the judge, every errand kind, misses and teaching, review of earlier shops, stars and `mk-stars`, parcels, street life (street.js), payoff, Back to the lesson.
- Shared kit: `GFX.steer` (lane slide, lean, hop) and `GFX.meter` from `stage/gfx-kit.js`, loaded with a dynamic import; a small copy of the same two keeps it going if the import fails. Canvas 2D, library pictures only, world resolution drops when frames run slow.

## Checks
- `node v2/tests/market.js` adds section 3, THE RUN (1366, 390, Calm): the street shows and the card hides; keys and a tap move the lane; Space hops; Dovi does not move while the card is up; the first stretch takes 2.5-12 s; frames logged. The full runs also check every stretch was driven, the race line on the end card, that a boosted stretch is quicker than a plain one and the shortcut shorter.
- All simulated (SwiftShader); **no real Chromebook FPS yet**.

## Fresh review 1 (sonnet subagent, not the builder, 12-22)
No MUST. Scores: controls 4, changing challenges 4, suspense 3, reward 4, fast replay 3, skill drives an advantage 4, clarity 3, Calm 4. Measured: a boosted stretch is about 35% quicker; the shortcut takes 1.9 s; a slow thinker loses nothing; missing every other errand loses the race; 56-60 fps (simulated). All 5 SHOULDs done: the phone hint sits below the strip; touch wording; a wider and slower phone street; Dovi surges after a bump, so he can pass; "a new best" shows only after a first race. The ducklings are drawn bigger too.

## Next steps
1. A person look at 1366 and a phone, and a real Chromebook FPS (Dot).
2. Suspense and replay (the two 3s): a "Race again" button on the end card when it is not opened from a lesson, and Zeidy at the door on the final stretch.
2. Possible: a Level 2 twist (the alley has a fork and the errand answer names which way), Zeidy at the door at the final stretch.

# G-MARKET pass 2 (session_01TScHB2ZrNaVsGXfwZz7GUQ, took over 2026-12-23 02:50 UTC; lock `claude/claim-g-market-3`, work branch `claude/focused-fermi-638txs`)
Next step 2 of the list above (suspense and replay, the review's two 3s):
- **Before:** the last stretch looked like every other one and ended at a plain card; after a lost race the replay button said "Play this shop again".
- **After:** THE HOME STRETCH (`drive.js` `o.home`, game.js passes `home: at >= RUN - 1`): Zeidy's door (library `mkt-zeidy-door`, framed, a warm glow; no glow in Calm) comes into sight at the end of the street and grows as he comes, "Zeidy is at the door!" with a bell; when Dovi is within a quarter shop on that stretch: "Neck and neck with Dovi! Go, Shmuli!" (said once; Dovi still moves only while he drives). After a lost race the replay button says "Race Dovi again".
- **Checks (simulated):** `node v2/tests/market.js` 43 ok, 0 FAIL (full runs with misses, THE RUN at 1366, 390 and Calm); the home stretch looked at, at 1366 and 390 (door in view, words clear of the top strip), 0 page errors.
- **Open:** a fresh review of this pass (another seat), a person look, a real Chromebook FPS. Possible next: a Level 2 alley fork the errand answer names.

---
# G-MARKET GAMES 2.0 (session_016N866rhmc2oJoKqatpmZEA, took over 2026-12-24 05:30 UTC: quiet since 12-23 03:08; lock `claude/claim-g-market-4`, work branch `claude/confident-feynman-qhsahd`, base v2-all d4d7d2f)
HoS ask, his words: "Design genuinely good games from the ground up using what's good from the last edition. Take what's good, leave everything else." (GAMES-2-REBUILD.md) + "these games replace the daily worksheet all year" (Year-long levels).

## The loop (1 page)
- **Goal:** Erev Shabbos. Get every errand on Zeidy's list done and the wagon to Zeidy's door before the tower strikes four, and beat Dovi the bakery boy there.
- **First 30 seconds:** the street at Zeidy's house; one line shows the keys (↑ ↓ steer, Space hop, hold → faster / ← slower, T turbo; on touch: tap a lane, Hop, Fast, Slow). He runs to the first shop: the errand card (the skill: coins, clock hands, ribbons, shapes ...). Right first time: a parcel in the wagon and **a turbo banked** (⚡, at most 2).
- **Each stretch (skill-driven action):** he drives: steer round the goat, hop the pumpkins, pick up apples, hold Fast or Slow, fire his turbo on a clear street. **Two stretches a run fork at THE CORNER**: three signs, Zeidy's list names one in this shop's skill (the longest ribbon, the clock at 3:30, the purse with 40¢, the sign with 5 sides). The wagon slows and **stops before the corner until he picks a way** (no clock while he thinks; Dovi waits too). Right way: the shortcut. Wrong way: the long way round, and the line says what he picked and what Zeidy needs while the right sign glows.
- **5-minute session:** 8 errands, 8 stretches, 2 corners, the rush errand (golden parcel, the alley shortcut), the last 3 "before the clock strikes", the home stretch (Zeidy at his door, neck and neck with Dovi), the sunset payoff, stars (misses only) and the race line apart. Race Dovi again.
- **Milestones (kept over days):** stars per shop; races won per shop and apples best (`mk-race`); **the wagon bell, earned by his first race win**: once a stretch (B or Bell) it clears the goat, ducks or pumpkin ahead in his lane, harmless and capped. Chazara: errands 3 and 7 come from the shop before, only once its lesson is learned.
- **Pause / Take a break:** the Pause button (top right; under the strip on a phone), P, Escape to close, or leaving the tab. Street, Dovi, the corner, CSS movement, voice and music stop; the errand card stays as it was; Keep going goes on from the same frame; a break never counts as thinking time and earns nothing.

## Year-long levels: skill → level → what changes in play
| Shop (level id) | Skill | Grade | The corner (the new move) |
|---|---|---|---|
| k-long | MATH.MEAS.L01.01 | K | 3 ribbons, ends lined up: the LONGEST / SHORTEST (compare by looking) |
| k-where | MATH.GEO.L01.02 | K | 3 signs, a pear and the apples: "the pear BETWEEN the apples" (above, below, beside, between) |
| c-clock, k1-final | MATH.MEAS.L02.02 | 1 | 3 clocks, hour and half hour; distractors: the hour before/after, the other half |
| c-coins | MATH.MEAS.L02.03 | 1 | 3 purses of pennies, nickels, dimes (at most 6 coins); ±1, ±5, ±10¢ |
| c-meas | MATH.MEAS.L02.01 | 1 | 3 ribbons on their cubes: "a ribbon 6 cubes long" |
| c-shapes, m2-shapes | MATH.GEO.L02.01 / MKT.GEO.L03 | 1-2 | 3 shape signs: "the sign with 5 sides" |
| c-graph / m2-graph | MATH.STAT.L02.01 / MKT.STAT.L03 | 1 / 2 | a picture-graph row of fruit ("the row that shows 4") / a bar on a 0-10 scale ("the bar that shows 5") |
| m2-clock, m2-final | MKT.TIME.L03 | 2 | 3 clocks to 5 minutes; distractors: the hour after/before, the other half hour |
| m2-coins, m2-change | MKT.MONEY.L03 / MKT.CHANGE.L03 | 2 | 3 purses with quarters (at most 5 coins); ±5, ±10, ±25¢ |
| m2-inch, m2-cm | MKT.LEN.L03 / MKT.CM.L03 | 2 | 3 ribbons on a ruler (inches / centimeters): "a ribbon 7 inches long" |
| m2-cap | MKT.CAP.L03 | 2 | cups, pint bottles, quart pitchers (the lesson's pictures): "the way that has 4 cups" |
Grade 2 streets are also faster (`lvl2`). The corner is play, not a check: only the errands at the shops are judged for mastery.

## Before / after (same skill, MATH.MEAS.L02.03 coins)
- **Before:** `/lab/market-base/index.html?skill=MATH.MEAS.L02.03` (v2-all d4d7d2f): auto boost after a first-try errand (bigger if he answered fast); no Pause; Right arrow hopped; no corner; no earned tool.
- **After:** `/games/market/index.html?skill=MATH.MEAS.L02.03` on this branch.
- `node v2/perf/game-accept.js` (black box, headless, scale 1), baseline: idle ok, **pause FAIL** both sizes, 0 errors, fps(headless) 60. After: idle ok (no gain in 30 s), **pause ok** (picture frozen, text unchanged) both sizes, 0 errors, fps(headless) 60-61. Question-line WARN in both (its looks fall while he drives: the card is up only at a shop).

## Checks
- `MK_ONLY=g2 node v2/tests/market.js` (section 4): 13 shops x 300 corners (3 different signs, one right, the right way spread over the 3 ways, never twice in a row); 6 plays (k-long, c-clock, m2-coins at 1366 and 390, right and wrong on purpose): P freezes the street (position, Dovi, lane under a key press), Escape/Keep going resume, Pause mid-errand keeps the card, first try banks 1 turbo, T fires it, holding → runs faster, the corner waits for an idle boy 2.5 s with no move (Dovi too), the right sign gives the shortcut, the wrong one the long way round. FAILS 0.
- Looked at as a boy (scale 1, emulated Chromium, NOT a Chromebook, no sound heard): the corner at 1366 and 390 for ribbons, clocks and coins; the break screen; the wrong-way line. Fixed from the look: Pause covered the sound button on a phone (moved under the strip); Shmuli stood in front of the signs (stops 3.4 steps before); the yellow tip was unreadable on the sky (inside the box now); coins too small (5-6 coins, wider coin signs).

## Next
1. DONE 2026-12-24: corners for k-where, the graphs and m2-cap; every one of the 17 shops now has its corner (`MK_ONLY=g2` 17 x 300 corners, 10 plays FAILS 0).
2. A fresh review by another seat (5+ minutes, both sizes, keys and touch, idle, wrong on purpose, pause mid-question); a person look; Chromebook FPS.
3. DONE 2026-12-24: MISSIONS, one small street goal a stretch from the second stretch on (3 apples / no bumps / pass Dovi when he is ahead), a chip at the top left, "Mission done!" with a payoff; 5 missions in all earn SPRING WHEELS (he hops even the goat; said once). The end card adds "Corners the right way: a of b · Missions: n" to the race line (never instead of the stars).
4. Fixed from the phone look 06:40-07:00 UTC: Dovi was drawn over the top sign (covered the coins): the signs now draw last, over everything; the Bell button covered the bottom sign (it steps aside while the signs are up); a gap at the right of the street painting on a tall phone filled with the dusk tint (pre-existing tiling bug in drive.js bgDraw, fixed).
5. Full `node v2/tests/market.js` at 844853c-era code (corners on 13 shops, autopilot steering through corners): **FAILS 0, 50 ok** (every shop to the payoff at 1366 with 2 misses, first 3 errands at 390, THE RUN 1366/390/Calm). A re-run at the newest commit is in the next handoff line.

### Fresh review REV-G-MARKET-G2 rev1 (subagent, not the builder): `docs/v2-gallery/reviews/market-g2-rev1.json`
No wrong answers (3000 corners x 17 kinds, ~20,400 errands checked). Scores 3-4, none below 3.
MUSTs fixed (next commit): (1) a wrong way on a wide screen: the signs scrolled away before the reason was read; now the wagon stands
still 2.8 s (Dovi waits too) with the right sign glowing and the reason in the banner (test checks `MKDRIVE.corner.still`);
(2) `sfx-combo-2..5` do not exist in the library: the streak now plays combo-1, and combo-6 from 5 in a row.
Also: Pause on a phone is 44 px tall. SHOULDs still open: a stray key can pick a lane; missions can be done without skill; 6 of 8 stretches
have no skill; end card words "(preview)" / "8 on the Errands" come from the shared stage; sound button 28 px (game kit); no Play again in lesson
mode; B bell key silent until a race is won; bottom sign under Turbo/Hop by ~16 px on desktop.

### G-MARKET-5 (2026-12-25): the two review SHOULDs on skill
- Corners now come every other stretch (4 of 8, was 2): half the street asks the skill on the move.
- On a corner stretch the mission is "Pick the right way before the wagon stops" (chip "Mission: right way, no stop"): done only when he picks the right sign before the wagon has to wait. Apples/no bumps/pass Dovi stay on the other stretches.
- Go (→ key or Fast) now picks as soon as the signs show (before, it picked only after the wagon stopped, so a boy already in the right lane could not pick early).
- Check: `MK_ONLY=g2 node v2/tests/market.js` 14 ok 0 fails, incl. new whole runs (k-long 1366, m2-coins 390): 4 corners, 0 waits, 4 of 4 corner missions done. `MK_RUNONLY=1` runs only those.
- 2026-12-25 02:34 UTC (G-MARKET-5, same seat): a hop is no longer a pick at a corner (REV-G-MARKET-G2 SHOULD 1): only ↑ ↓, → (Go) or a tap on a sign picks, as the corner tip says. `market.js` section 4 now presses Space at every waiting corner and expects the wagon to keep waiting; it FAILS on the old code (6 plays) and passes on the new: `MK_ONLY=g2` 14 ok 0 fails.

## THREE MISSIONS (ADOPTED 19:43, G-MARKET-5 seat, session_01T4M7XogVSThs6dthWizYv6, 2026-12-25)
Meir 19:43 ET reset; row in `docs/v2-all/GAMES-2-REBUILD.md` ADOPTION GATE. Every run (8 errands, 9 stretches) is now three missions, each its own place, tool and goal, the shop's skill in every one (`game.js` MISSION, mOf, mErr, mStar):
| Mission | Stretches (the one after errand n) | Place (library) | Tool | Goal | Star (skill, never time) |
|---|---|---|---|---|---|
| 1 The Shop Run | from Zeidy's house, after errands 1, 2 | the market square `g1-market-square-bg` | the shop counter (ribbons, clock hands, coins, rulers, cups) | load 3 parcels | at most 1 errand miss while in it |
| 2 The Clock-Tower Lanes | after errands 3, 4, 5 | the old town `g1-clock-tower-town-bg` | the corner signs: a fork on every stretch, the shop's skill picks the way | right way at every corner (goal chip "right way, no stop") | at most 1 wrong way and at most 1 errand miss while in it |
| 3 The Race Home | after errands 6, 7, and home | the street at sunset `mkt-street-evening` | the wagon: lanes, hop, the banked turbo, the bell; the rush errand (now errand 6) opens the shortcut alley | beat Dovi to Zeidy's door | at most 1 errand miss while in it |
- A banner "Mission n: name" and the mission's line on the street when it starts; the end card shows ⭐/☆ for each mission (above the race line).
- The small street goals are now called "Goal" (chip "Goal: 3 apples", "Goal done!", end card "Street goals: n"), so "Mission" means only the three big ones.
- The rush errand moved from errand 4 to errand 6 (RUSH = 5), so mission 2 always has its 3 corners and the shortcut alley opens the race home.
- Checks: `MK_RUNONLY=1 MK_ONLY=g2 node v2/tests/market.js` (5 ok 0 fails): whole runs k-long 1366 and m2-coins 390, plus a struggling run c-clock 1366 with 2 misses in mission 1 (end card ☆ The Shop Run · ⭐ · ⭐, and "Let us learn it again" after the same mistake twice); stretches 1,1,1,2,2,2,3,3,3, 3 corners all right with no wait, 3 corner goals, end card 3 mission stars, the page never scrolled; the g2 plays now play errands 1-3 first and check no corner in mission 1.
- Looked at (scale 1, emulated): each mission's street at 1366 and 390, the corner, the end card. Seen once at 1366 on the race home: the whole page looked shifted (white strip right and bottom); not seen again in the next run, and the page was not scrolled on any stretch. Watch for it.
- Next: a fresh cold play (fluent and struggling) by another seat; then the art-free polish: the floating street words ("Whoa!") can sit on the mission line for a moment.
- Full `node v2/tests/market.js` on 37230f1e8 (before the miss-count fix): 56 ok, 0 fails.

---
# THE COUNTER (G-MARKET-5, session_01T4M7XogVSThs6dthWizYv6, 2026-12-25; lock `claude/claim-g-market-5`)
HoS ask (kickoff 08:20 ET): "rich, immersive, skill-driven games ... not flat quiz reskins"; GAME-DEPTH-AUDIT Market L1: "Shop hands place real coins ... teach first and show what mismatch means".

## Before / after
- **Before:** a pay errand was a card: "Pay 17¢." over three coin chips (10¢, 5¢, 1¢) with an endless supply; tap chips into a dashed tray; Pay.
- **After (pay, qpay and change errands; c-coins, m2-coins, m2-change and both final streets):**
  - the fruit he buys stands on the counter (library cut-out: apple, pear, peach, grapes, plum, banana, two apples) with its price tag; for change, "It costs 25¢" and "Eli gave $1";
  - **Eli's own handful (catalog 038):** the bank deals the fewest coins for the price plus two more (the biggest coin that fits the price, and a nickel or a penny), shuffled. It always holds more than the price, so he must choose which coins make it; no endless supply;
  - a tap slides a coin from his hand onto the wooden counter; a tap on the counter gives it back (084); a coin on the counter fades in his hand;
  - **Pay:** the shopkeeper sorts the coins biggest first and counts on, a number over each coin with a clink (the lesson's way: 25, 50, 75, 85, 90, 91, 92); the total stays on the counter: green when right, red "80¢: too much" or "12¢: not enough" (the mismatch is shown, 047). Right: the fruit flies off to the wagon with a coin-stack sound (002, 029, 044); then the judge, as before. The count happens only after he pays, so it never does his counting for him;
  - Calm or reduced motion: no slides, the numbers show at once.
- Kept: the judge (sum = price), every other errand kind, misses, teaching, stars, the run, the race, corners, street life. "An orange" left the fruit list (no picture in the library).

## Checks (local; GitHub's test check is the gate)
- `v2/tests/market.js` whole: **FAILS 0, OKS 59** (1023 s).
- New in it: THE COUNTER dealt: 7,194 pay errands over every shop with one: his handful always holds the fewest coins for the price, more than the price, at most 11 coins, every fruit has its picture. THE COUNTER played (every pay errand in the full runs, 1366 and 390): his coins on screen are his handful; a coin goes on and back with a tap; the count-on numbers equal the running total, biggest coin first; the total says the price, or "too much" for one coin too many.
- Looked at as a boy at 1366 and 390: plum/peach/banana on the counter, the handful in one or two rows, change errand, the red "too much" after a miss. Simulated browser only; no Chromebook FPS.

## Next (owner)
1. Fresh review REV-G-MARKET-COUNTER (not this session).
2. The count errand ("How much does Eli have?") could use the same counter: he slides coins in the order he counts (biggest first) before typing the total.
3. A receipt on the counter that fills with what he bought (catalog 051), and the next stall opens when a shop is mastered (057).

## REV-G-MARKET-COUNTER fix (DEC25, owner session_01T4M7Xo)
- MUST-1 fixed with the reviewer's tested diff: change errands (g2-math/money2) count UP from the price, smallest coin first (45, 50, 75, $1); the counter says "$1" when right; the tray says "Count up from 45¢ to $1."
- SHOULD-1: the gold button says "Give change" on a change errand. SHOULD-2: the same change price never comes twice in a row (bank.js `lastPr`).
- Not done yet: SHOULD-3 (a handful where two sets work), SHOULD-4 (count errands onto the counter).
- `MK_RUNONLY=1 market.js`: FAILS 0, OKS 49. The patch also applies clean on `7fbe51251` (G-MARKET DEPTH line, session_01884AzB): docs/v2-all/handoffs/market-counter-fix/MARKET-COUNTER-FIX.patch on claude/v2-all.

## K1-MARKET pre-reader layer (DEC25, session_01MRZDZK5uNvLy5RR9sDuhUZ, takeover under the two-hour rule)
- Base: the owner's MARKET-COUNTER-FIX applied as given (commit 30b6ad4) on 7fbe51251.
- K (default for level K, `?pre=1|0` to force): each errand kind (len, put, units = lay cubes) opens with 👀 Watch me (the hand does it, the ribbons line up / the pear is carried, it is said once; muted it still finishes), then 🤝 Together (the hand shows the right one; a wrong tap costs nothing and is not a miss), then his own turns, scored as before. Seen kinds are kept in localStorage `mk-pre-<kind>`.
- The same mistake twice on a pre kind: Watch me + Together again (half-teach), not the teach-again list.
- Idle: the ask is said again every 12 s (up to 6) and every choice pulses. Idle never earns.
- Corners: the first corner is a Watch me (input locked, the car steers itself, not counted); then "Now you pick the way at the next one." A waiting corner says its ask again after 10 s of idle and pulses the signs. The steer how-to is spoken.
- Checked by real play (probe `docs/v2-all/handoffs/k1-market/mk.cjs`): 1366 mouse/keys (Watch me, Together wrong tap = same errand, 0 misses; own wrong twice = Watch me again; idle 26 s = 2 re-asks, 3 pulsing), 390 touch muted with the shelf skill MATH.GEO.L01.02 and an idle corner (2 re-asks, passed after he steered); 0 page errors.
- Owner test `v2/tests/market.js` now opens its runs with `?pre=0` (the street as before): FAILS 0 locally. `v2/tests/market-pre.js`: FAILS 0.
- Next: a fresh review (REV-K1-MARKET).
- REV-K1-MARKET (NOT PASSED, 1 MUST) fixed: on the pre-reader street a new line never cuts the one he is hearing (sayQ in drive.js, preQuiet in game.js, no hush between errands when pre is on); the corner how-to is short ('Up or down, then the right arrow.' / 'Tap a sign.'). SHOULDs: his first own errand is a new example (preNew tries nearby turns, since the shelf deals the same errand per turn), Together too; Watch me once per sitting (sessionStorage); the unheard half-teach message is gone from the pre path. market-pre.js checks the first own errand is new and that no teaching line is cut.
- REV-K1-MARKET-2 (PASSED, 2 SHOULD, 1 NIT) done: market-pre.js voice at 260 ms a word (the reviewer's MARKET-PRE-VOICE.patch); with the how-to the corner ask drops 'Steer to it!' and the key how-to is 'Up, down, then right arrow.' (every ask + how-to 12 words or fewer); a tap during 'Now you, with my help' counts (the hand still comes when the line is said).
