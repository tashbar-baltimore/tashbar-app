# The Sky Bridges 2.0: HANDOFF (job claude/claim-v2-sky-bridges, branch claude/v2-sky-bridges)

HoS 2026-12-15: "our best games must be rebuilt in 2.0 now. Stop patching the 1.0 Sky Bridges ... rebuild The Sky Bridges in 2.0
(v2/app/games/), starting from your newest work." Rules: docs/v2-all/PROMPT.md (G0-G8).


## G-SKY 4: GAMES 2.0 SLICE (session_01CJTs1e6W2GzodvonyEiUTT, took over 2026-12-24 05:35 UTC: seat quiet since 12-23 14:43, two-hour rule; lock `claude/claim-g-sky-3`, work branch `claude/modest-newton-ccogiy`)
HoS ask, his words: "Design genuinely good games from the ground up using what's good from the last edition ... Every game has one obvious Pause / Take a break ... turbo ... banked and fired by him, never automatic" (GAMES-2-REBUILD.md, Dec 23).

**Step 1, baseline:** the game as it was at v2-all 763326f is copied to `v2/app/lab/sky-base/` (same files, title "(before Games 2.0)"): before = `/lab/sky-base/index.html?lv=M2`, after = `/games/sky-bridges/index.html?lv=M2` on the board site.

**Step 2, the loop (1 page):**
- *First 30 seconds:* the 3 opening paintings (Skip), Reb Ezra says the road's goal, the first fact. He types the number; the planks grow out of the cart; right lands the beam, short tips and falls, long sticks out. He runs the crossing himself: Space / tap jumps for crystals and over stones, hold → / finger sprints, ← slows; doing nothing still walks him over.
- *The 5-minute road (20 bridges):* the turns change (type it, Who's right?, Pick the beam, Check the beam), the eagle on Reb Ezra's hat, the creaking bridge, stones and the hot wind, the storm stretch (bridges 11-13: right beams push it back, no clock), the Great Gap, the market finale. NEW: a quick first try (4.5 s, no help, not a re-ask) charges a **Sky Boost** (🚀, up to 3 saved); he fires it with B or the 🚀 button on a bridge (fired while he thinks, it waits for the next crossing, so it never eats his answer time); a second charge on the same crossing is a **Double boost**. NEW: **one mission a road** (Jump 5 stones, Catch 25 crystals, Charge 3 boosts, Build 6 right in a row, Fire 2 boosts), a different one each time he plays; done = one more Sky Boost and fireworks; optional, nothing lost. NEW: **❚❚ Break (P)** any time (also when the tab is hidden): the world, music and voice stop, keys do nothing, Keep going (or P / Enter / Space) brings back the same card; the break is not counted as his thinking time and a paused card earns no boost.
- *Milestones:* 11 chapters (c1 Meadow Valley ... c11 orchard island), each with its story payoff and new gear (rails, lamps, faster cart, eagle, golden beams, star trail, beacons, fireworks, shooting star), a Storm Gate boss road at each chapter's end, stars, crystal records per road, a mission tally (`P.mis`, `P.misBy`).

**Step 3b, three stages in every road (Meir 2026-12-24 00:46 ET: "3 differentiated stages (not 3 identical question lists), actual challenge increase"):** `STAGES`, `stageOf`, `STAGE2` in game.js.
- Stage 1 *Build it* (bridges 1-6): he types every beam (from chapter 2, one Check the beam at bridge 2, as the 3G re-review asked); crystals only, no stones (he learns the run and the boost first).
- Stage 2 *Check it* (7-13): his friends build too: Who's right?, Check the beam (chapter 2 on; Pick the beam in chapter 1), Pick the beam, order set by the road's twist; single stones roll; the storm stretch (11-13).
- Stage 3 *The storm road* (14-20): typed beams again, one Pick at 16, two stones can roll at once (`W.dashPairs`), the creaking bridge at 14, then the Great Gap.
- Each new stage: its banner, fireworks; 4+ first-try rights in the stage just cleared = one more Sky Boost. The card says "Stage n of 3" on a computer.
- Test: a whole road must show stage 1 typed only, stage 2 with friends' beams, and reach stage 3.

**Step 5, numbers (2026-12-24, M4 at 1366, SwiftShader in headless Chromium: SIMULATED, 6-9 fps, NOT a Chromebook):** idle 30 s with no input: 0 right, the card does not change (no credit, nothing moves on by itself). A fluent boy (thinks 1.5 s, always right, fires each boost): 20 answers in 104 s = **11.5 decisions a minute**; from his answer to the next card median 2.8 s (beam build + his crossing; max 10 s at the market finale); every answer right, 1 quiet gap counted. The slow frame rate here stretches every animation, so a real Chromebook should be quicker: measure there.

**Year-long levels (map, GAMES-2-REBUILD last section).** Skill ids live in `bank.js` (`skill`, `also`; half.js opens levels by skill or `?lv=`). 101 levels in 11 chapters:
| Chapter | Skills (levels) | Change that uses the skill now | Adventure now | Next (to build) |
|---|---|---|---|---|
| c1 Meadow Valley | add to 20, missing piece, make it true (C1..EQ2) | the beam is the two parts joined (two colours); A7/EQ a missing piece | cheder boys, crystals | new learner tier: no hot-wind pairs or creak, smaller missions |
| c2 River Gorge | take away, fact flash, odd/even (S1..OE) | take-away beam: the extra planks fall off | flour for Shabbos, stones | — |
| c3-c5 Pine Cliffs / High Falls / Eagle Peaks | times (R1..PT) | equal-group beams (rows of planks) | woodcutters, water, wedding; creaking bridge, eagle | growing tier: plank bundles of the factor he must pick |
| c6 Summit Road | divide, times tens (D0..MT) | share the beam into equal spans | siyum at the summit | spans landed on spires (n = divisor) |
| c7-c11 | Grades 4-8 (M11..TW2) | numbers on beams from the same judge | shepherds, sefarim, esrog, Kiddush Levanah, orchard; night, gold, dusk | fluent tier: a new obstacle per chapter |
The "Next" column is not built yet: today every level shares the same crossing; the skill shapes the beam, not yet the route. That is the next step (3 tiers first: c1, c3, c7).

**Checks (Claude, emulated Chromium + SwiftShader, NOT a person, NOT a Chromebook):** `v2/tests/sky-bridges.js` gets a new block "Sky 2.0 pause/boost" (quick right charges 1 and does not zoom by itself; B fires it on the crossing; P pauses: world still, digit keys off, same card back after Keep going; a paused card earns no charge; the mission chip shows). The random-tap test (G6) found a real gap on the first run (a new road started behind the pause screen): fixed (`unpause()` in start, map, title, finish). Looked at M2 at 1366 and 390 (touch): card, charged boost, fired boost, pause screen, resumed: nothing covers the card, keypad or the boy; on a phone Break / crystals / Boost / mission sit in a row under the card and the banner moves under them.
**Open:** a fresh review by another seat (5+ minutes, 1366 and 390, keys and touch, idle, wrong on purpose, pause mid-question); a person on a real Chromebook (frame rate, sound); the year-long tiers above; runner choice needs art (the boy is one painted sheet; the four friends have only think/happy poses): order in `docs/art-orders/` when the tiers are in.

## G-SKY, 2026-12-22 (session_01GJ5WbA9FXJW8r1h6nzc8Bk; MONDAY section 2 + "every game half matches its lesson")
The lesson seats left four "pair 3" blockers here because the game was closed to new work; a game seat now owns them:
- **E1 (g2-math/times0):** 2-5 groups (was 1-6), said in words on the card: "3 groups of 5: ? in all" (times0 teaches baskets of 2, 5, 10).
- **area5:** opens level **AA** (area and a missing side), not AR: area5 never teaches perimeter. AR stays for g3-math/per3.
- **New level T5 (g4-math/cmp5), 28 facts:** Tzvi's and Abba's kugel pans: "3 times as many" and "3 more" side by side (he must read which; each one's likely slip is the other), share back (Abba 24, 3 times as many as Tzvi), how many times as many.
- **New level F5 (g4-math/fact5), 34 facts:** rolls in equal rows (how many left over), how many factor pairs, which is prime (of 3), multiples (row r of rows of k ends at). Steps and examples in help.js (EXS, EXK).
- **PL (plot5):** the heights come as measured, out of order; the median's why puts them in order and crosses off both ends; the likely slip is the middle of the list as given.
- **AN (ang5):** the two numbers come in either order (the first is right 3 of 6 times), so he finds the row of his 0, never the first number.
- `v2/tests/sky-bridges.js` level list now has T5 F5 after FP. Bank: 101 levels, 3130 facts, 0 problems. half.js: cmp5 lv T5, fact5 lv F5, area5 lv AA.
- NOT yet: a fresh review of T5/F5 (another seat), a person look. Movement/juice upgrade (MONDAY section 2) not started: next step for G-SKY.

## ZOOM AND TRICKS (2G2, 2026-12-18, HoS: "if you know the answer, you can zoom through ... do flips and tricks"; `docs/v2-all/ZOOM-AND-TRICKS.md`)
- A right first try within 4.5 s (`ZOOM` in game.js; not again, not after How to do it, not a coin-flip check) sets `W.zoom(true)`: the planks count 1.7x faster, he walks over 1.8x faster with a gold trail, and the next fact comes 90 ms after landing (220 before). No money for speed.
- Each zoomed crossing plays a trick (world.js `TRICKS`: Spin, Flip, Cartwheel, Twist, High jump; never the same twice in a row; every 4th zoom in a row a Double flip), turning him about his middle; Reb Ezra hops along. The name pops over him (`trickPop`, `.sk-trick`) with a whoosh (`sfx-whoosh-2`).
- Streak names change each time (`STREAK`: On fire!, Super builder!, Unstoppable!, Bridge master!) at 3, 7 and 13 in a row.
- Looked at F7, 1366 and 390, 6-9 quick answers each: tricks varied, no errors. Next: GDIR may re-score feel (5) and something new (7).

## Done
- bank.js: 1.0 src/GameSky.js (branch claude/work-game-G-E1G-4) unchanged inside; SKYBANK: 22 levels in ladder order, 938 facts, items without
  their key, THE JUDGE.
- help.js: the card line, the spoken line, the lesson's steps (g3-math times1-4, div2 words; Grade 2 strategies), the WHY picture and line.
- world.js: three.js world. The typed number is the beam: planks grow out of the cart one by one (the count), right lands, short tips and
  falls (missing planks stay as glowing hollows), long sticks out with red extras. + and missing-piece and take-away and times and divide
  beams in the card's colours. Rock spires (bridges 7 and 14), the Great Gap (2 spires, then the market island), the storm that creeps in
  while he thinks (surge at bridge 10), crystals over every third gap (a right answer within 6 s catches one), evening from bridge 12,
  the finale (a lamp per crystal, rainbow, villagers cross his road). Gear by chapter: rope rails, bridge lamps, faster cart, eagle, golden beams.
- game.js: title, map (6 chapters, 22 islands), run of 20 (4 review from passed levels, misses weighted), reinforce (again at +2, a new fact
  of the level at +7), keypad + keyboard, WHY card with "Remember:" + the lesson's step, end card, handoff ?skill=&from=lesson, window.__sky.
- v2/tests/sky-bridges.js (bank + a whole road at 1366x768 with 2 misses + 4 facts of M4 at 390x844).
- Art: 5 pictures from the 1.0 branch brought into art/ with their catalog rows (game-tex-cliffrock, game-tex-lacquer, game-cloudsea-1/2, game-falls-2).

## NEXT (in order)
1. Review 1 failed (card docs/v2-all/pieces/sky-bridges.md, "Review 1"); its correctness and feedback points are fixed. Next, the big ones:
   a second move so turns differ (e.g. every 5th bridge a two-fact span, a timed rush across the storm, a choose-the-beam bridge),
   juice (hit-stop and a camera kick on a landing, the boy reacting to a fall, music), and the look (rope-and-plank beams with sag,
   varied islands, better people when the art arrives).
2. G6: 5-minute random tapping, CPU 4x.
3. Review 2 by a fresh reviewer; then the HoS look.
4. Waiting on others: the Grade 2 fact lessons in 2.0 (v2/tests/half.js fails until they exist, on purpose).

## How to check
- node v2/tests/sky-bridges.js (NOBROWSER=1 for the bank only).
- Look: V2_OUT=<dir> node v2/build.js, serve <dir>, open /games/sky-bridges/index.html?lv=A2 (or ?skill=MATH.OPS.L04.04&from=lesson in a frame).

## Round 2 (2026-12-16), pushed
- People: the blocky models are gone. Built in code as rounded figures with faces (eyes, brows, smile, an "oh!" mouth), the boy in a kippah and tzitzis, the guide in a hat and beard. A rig moves them: walk cycle, thinking (hand to chin) while he answers, cheer, hands on head when a beam falls, shrug when it is long, the guide points at the gap when he talks. The finale's villagers walk and cheer.
- Beams hang like rope bridges: on landing the span drops, sags, bounces and settles; binding ropes and end posts; everyone walks on the curve. Planks are laid a little unevenly by hand.
- Juice: a hit-stop beat on landing, camera kick on land and fall, the boy hops.
- Music: game-music-play for the road, game-music-boss for the storm run and the Great Gap, off with the mute button.
- New turns: "Who's right?" (bridges 4 and 16: two painted friends call a length, he taps the right one), "Pick the beam" (bridges 7 and 18: three beams), STORM RUN (bridges 11-13: a 7-second fuse; beat it and the storm falls far back; it burns out and the storm surges). SKYBANK.choices gives the right length and near misses (the 1.0 Game Duel's), THE JUDGE decides.
- Test: checks every fact's choices; a whole road must have who, pick and rush turns; choices at least 64 px; G6 random tapping at CPU 4x (40 s; G6=1 for 5 minutes), then a right answer must still play.

## Next
1. Run `G6=1 node v2/tests/sky-bridges.js` once for the full 5 minutes and record it in the card.
2. Painted side-view cast for the 3D world (order: boy walk/think/cheer/oops, guide point/nod) to replace the code-built figures; the K-ABC friends are used in "Who's right?".
3. Fresh review 2 (G8 needs 5s).
4. Seat 2G2 in docs/v2-all/program/LANES.md is open: the Sky Bridges levels must follow the Math facts skill map in program.json (LAUNCH-PROMPT.md section 5).

## Seat 2G2 (session_0185JPkwjujQZgcuURgNaXNs, 2026-12-16): levels follow the Math facts map
- Done: 30 levels in the map's order with its codes (card, "Seat 2G2"). bank.js: a 2.0 block after the 1.0 code adds C1, MQ, D9, MT, M11,
  M12, MZ, DZ, swaps M4/M5 to her order, adds divide by 1 to D1; new levels ask 1.0's answer rule as the 1.0 level of the same sign.
  Items carry `unit` (10 for MT); world.js draws a plank per ten. help.js: each new level's steps and example. Map spaced for 7 chapters.
  Test: plays MT at 1366x768 and DZ at 390x844 too.
## Next
1. Look at MT and DZ as a boy (screens), and at the 7-chapter map.
2. Done (second batch): R1, E1, H1, D0, TA, FP; every Sky Bridges row on the map now has its level (36). Odd/even and pattern rule
   are marked "none" in the map. When the lesson seat builds a lesson for one of these codes, it adds the HALF.map line.
3. Painted cast; fresh review 2; then the HoS look (gate 6).

## Seat 2G2, rebuild (2026-12-16, HoS: "rebuild The Sky Bridges in 2.0 ... starting from your newest work")
- Art: order GAMES-SKY-2 (docs/art-orders/GAMES-SKY-2.md) emailed to the image account: paint for the people (cloth, wool, skin, hair,
  beard, leather), two face sheets (boy, guide) and a title picture. Nothing from GAMES-SKY-1 ever came back.
- Stand-in until it comes: every figure part has the plaster texture tinted (`PAINT` in world.js), and the bridge bindings use the rope texture,
  so no figure part is a plain colour (art bible rule 2).
## Next
1. When GAMES-SKY-2 arrives: add it to art/ with catalog rows, set PAINT per part (cloth/wool/skin/hair/beard/leather), put the face
   sheets on the heads (one third per mood, swapped by the rig's mood), and the title picture behind the title card.
2. Fresh review 2 (G8: look, correctness, excitement, fun and feel all 5), fix its findings; then the HoS look (gate 6).

## Seat 2G2, session_01RmCu9rb9hRMJGVfU21fVTS (2026-12-16, PROMPT-V4)
- Done: the blend lands in the right place (PROMPT-V4 section 4). `?lv=` now takes one level or a list (`?lv=C1,A2,A4`): the game opens the
  first of them he has not passed. Why: two Math map rows share the code MATH.OPS.L03.03 (Grade 2 adding facts C1-A6, taking-away facts
  A7-FX), so `?skill=` alone cannot tell them apart; a lesson (or BLEND) names its levels. `?skill=` still opens the first unpassed level of the rung.
- Test: `v2/tests/sky-bridges.js` now checks every Math map row that names The Sky Bridges (20 rows): its code opens a level and every
  level it names is real; and a game sent to `ZZ,H1,D0` opens at H1. All green at 1366 and 390.
- For BLEND (v2/app/stage): open the game with `?skill=<the lesson's code>&from=lesson`, or `?lv=<levels from the map row>&from=lesson`
  when the map names levels; the game posts 'half-done' when he goes back (games/half.js).
## Next
1. Waits on GAMES-SKY-2 (paint for the people, faces, title). When it comes: art/ + catalog rows, PAINT per part, faces on the heads, title picture.
2. Review 2 asked in LANES (review queue, batch SKY-2G2, 2026-12-16). While it waits (review gate): reviewing MATH-G3 (g3-math, 19 lessons)
   5 at a time. Part 1 done (times1-5, `docs/v2-gallery/reviews/g3-math-b1.json`, notes in docs/v2-all/pieces/math.md).
   Part 2 done (div1, div2, est1, est2, word3: `reviews/g3-math-b2.json`). Part 3 done (frac3a-e, b3). Part 4 done (b4): MATH-G3 fully reviewed.
   Review 2 came back Needs work (REV4); every point that does not wait on art is fixed (card, 'Review 2 fixes'); RE-REVIEW asked (SKY-2G2-FIX).
   EXACT NEXT STEP: while SKY-2G2-FIX waits: review the oldest queue batch no seat has taken; check the inbox for GAMES-SKY-2;
   then the next game step: a second new move for chapters 4+ (two gaps at once: pick the gap his beam fits), the island seam at 1366.
   How: read each .js, work every maker for every value it can draw; play with
   `G2ONLY=g3-math/<p>,... G2SHOTS=<dir> node <runner> v2/tests/g2-math-pv.js` (runner: launch chromium, call the module, print oks/fails);
   `STDAUDIT=<f> STDAUDIT_FAST=1 G2ONLY=... node <runner> v2/tests/g2-math-pv.js`, then `python3 docs/v2-all/program/audit.py <f>` and `mk.py`.
   Merges: data.js conflicts are regenerated with mk.py; LANES and cards keep both sides.

### 2026-12-16 later (2G2)
- Done: re-reviewed SW-1-FIX (Switch Yard; Needs work, file switch-yard-rev-2g2.json). Fixed 3G's re-review notes on Sky Bridges: Fix it lays the friend's beam first (world.js build(v, r, cb, look) / W.look), It fits clears the buttons, friend cheers on a right check. Test green.
- Tried and NOT the cause of the light sky band at 1366: sky dome, rainbow ring, the clouds' faint haze (alphaTest), cloud mipmaps. It lives in the sea/cloud group (scene child 4) and drifts with time.
- Exact next step: SKY-2G2-FIX2 waits for a re-review; meanwhile check the inbox for GAMES-SKY-2, review the oldest unclaimed queue batch, then hunt the sky band (hide the 12 far cloud sprites one at a time with a frozen clock).
- Later: the sky band is fixed (the cloud sea texture's repeat seam; wrapS mirrored). 9/9 test OK. Next: SKY-2G2-FIX2 waits; GAMES-SKY-2 art; a second new move for chapters 4+.
- Later still: re-reviewed CASE-1-FIX (Case Files; Needs work, case-files-rev-2g2.json). Exact next step: if SKY-2G2-FIX2 has a result, fix its notes; else check the inbox for GAMES-SKY-2 (paint people, faces, title -> art/ + catalog rows), review any new unclaimed queue row, then a second new move for chapters 4+.
- GAMES-SKY-2 brought in (2026-12-16): game-tex-skin, -hair, -beard, -cloth-white, -cloth-dark, -wool-black, -leather, game-face-boy, game-face-guide, game-sky-title (art/ + catalog rows); applied in world.js (PAINT, face sheets) and game.js (title painting). Next: look closely at the faces at 1366 and 390 in play (a close camera shot would help), then ask a re-review that includes the look.
- Level 6 added (chapter 8, X7 P7 I7 I8 V7 Q7) for 2L's Level 6 map rows; test plays V7 on a phone. Next: a re-review that covers the painted people and Level 6 (SKY-2G2-FIX2 row updated).
- 2L review (SKY-2G2-FIX2) fixed: Fix-it-on-a-fitting-beam scoring bug, WHY names the friend, no hollow on the friend's short beam. Re-review asked: SKY-2G2-FIX3 (also covers the painted people and Level 6). Next: while it waits, review the oldest unclaimed queue row.

## Seat 2G2, session_01RmCu9pEPE7wsbfQ31woUCD (2026-12-17, PROMPT-V6 seat 1): rule 15 built
- Done: the HoS's rule-15 note and REV5's musts (card, 'Rule 15 built'). world.js: `buildSafety` (a rope net under every gap and a rope ladder
  up the near cliff, rope texture and plank wood), `startDrop`/`stepDrop` (short: walk out, creak, give way, drop, bounce, walk to the ladder,
  climb, home), `startTip`/`stepTip` (long: teeter on the far rim, slide off), `showRight` (gold outline of the right length), shots 'react'
  and 'rim', mood 'climb'; `build(v, r, onDone, look, onFall)`: onFall fires when it gives way or starts to teeter. game.js: `missNow` (the miss
  counts at the fall; the keypad steps aside), `miss` (one line, then fixMode); no WHY card and no lightning on a miss; It fits pays nothing;
  Who's right? 3 friends. Test: a miss must fall or tip, no WHY card, one short line; a right It fits must not pay.
- Decided: the boy falls alone (Reb Ezra waits at the ladder: an older man in a hat dropping into a net is not the gentle picture asked for).
  The fix line still names the answer ('Too short! 6 × 7 = 42.'): he types it to build it right, unpaid, as before.
- GREAT-GAMES self-score (before review): story 3, suspense 4, movement 4, painted graphics 3, feel 4, mistakes 4, something new 4,
  progress 4, sound and music 3, skill is the action 5. Weakest: story (the opening is read, not shown), graphics (code-built figures,
  box planks), sound (speech is the browser voice; no creak or net sound files).
## Next (exact)
1. SKY-R15 waits for review (LANES). While it waits (review gate): no new Sky step that needs review; GAMES-SKY-3 is only a re-send of GAMES-SKY-2
   (already in art/, docs/art-orders/GAMES-SKY-2.md line 1): nothing to bring in. Review the oldest unclaimed queue row.
2. Then the weakest GREAT-GAMES score first: story 3 -> a shown opening (camera flies over the cut-off villages, the broken old bridge,
   Reb Ezra's voice line, 3 short lines), and a chapter line on the map that moves the story on.
## Stand-ins (RULES 17): updated 2026-12-17 ~06:30 UTC, GAMES-SKY-4 placed
| Item | Now | Source |
|---|---|---|
| the boy (stand, walk x2, think, cheer, oops, climb), Reb Ezra (stand, walk x2, point, clap, kneel), 4 finale villagers (walk, wave) | painted cut-outs, pose picked by mood (`world.js` figure(), poseCut()) | GAMES-SKY-4 items 1-3 |
| the plank cart | painted cut-out | GAMES-SKY-4 item 4 |
| pines, rocks (islands, landmarks, far islands) | painted cut-outs | GAMES-SKY-4 items 5-6 |
| the story opening | 3 painted pictures with Reb Ezra's line each (`game.js` story()) | GAMES-SKY-4 items 7-9 |
| kept, allowed by RULES 17 (3D shapes under painted textures): islands, spires, planks, ropes, the safety net and ladder, market stalls, mill, well | | none needed |
| **still stand-ins:** houses, lanterns, crystal, eagle, snowy peaks (shared library 3D models, painted textures but not painted pictures for this game) | | Ordered as kit GAMES-SKY-5 (`docs/art-orders/GAMES-SKY-5.md`, sent 2026-12-17). Old note: HOS QUESTION: may the shared painted library models stay? If not, they go in the next kit (GAMES-SKY-5). |
The code-built people (person(), face()) are gone from `world.js`. The game sky pictures (game-sky-day/gold/dusk/night) are in `art/` but not used yet: the sky is a painted gradient dome now; next step below.

## Later 2026-12-17 (same session)
- Done: GDIR changes 2 (no fuse on a first road: `R.gale` / `R.rush` in next()), 3 (afterLand 300 + 120 ms; hitStop 0.12, shake 0.38; streak tone in right()),
  6 in part (sails 1.7 rad/s; `pine()` + `sway` in world.js). Added to the SKY-R15 review row.
- EXACT NEXT STEP: SKY-R15 waits for review. Meanwhile: watch the Art Inbox (Drive folder 1LnxEEeQjSyH_akldye9PqOqn3DpsOq6W) and issue #1489
  for GAMES-SKY-4; when it comes, bring it in (order file says how) and build the painted cut-outs and the opening. Review any unclaimed queue
  row that is not mine. When SKY-R15 comes back: fix every point, then ask GDIR to re-score.

## 2026-12-17 later (seat 2G2): SKY-R15 passed; its 3 small changes done
- 1L passed rule 15 (`docs/v2-gallery/reviews/sky-bridges-r15-1l.json`). Fixed: (1) no empty-sky frame when the slow-computer helper resizes the canvas (draw again at once); (2) the fix screen cannot be re-dealt (`next()` and passing banners wait while `R.fix`), and the test watches it 1.5 s after every miss; (3) the long-miss right length is plank by plank and strong (the pulse no longer fades it). Details in `docs/v2-all/pieces/sky-bridges.md`.
- Also reviewed GRAM-G2-D (g2-24 needs work) and GRAM-G4-G (pass) while SKY-R15 waited.
- Also reviewed SW-GDIR-1 (Switch Yard, pass with 3 changes). No review row was open at 2026-12-17 ~05:00 UTC.
- EXACT NEXT STEP: GDIR re-scores (asked in the SKY-R15 row); watch the Art Inbox for GAMES-SKY-4 (none of it in yet, checked 2026-12-17); when it comes, bring it into art/ and swap the stand-ins (table above). Meanwhile review the oldest queue row nobody took.

## 2026-12-17 ~05:45 UTC (seat 2G2, PROMPT-V6 2A, rules hash read: edccd4b2)
- DONE: GAMES-SKY-4 placed (painted boy, Reb Ezra, villagers, cart, pines, rocks; story opening of 3 pictures with a voice line each; painted sky backdrop from game-sky-day/gold/dusk-1 that turns with the road). Seen at 1366 and 390. Sky test 10 OK on the cut-outs.
- Decided: panels always face the camera and flip when walking left; Reb Ezra kneels at the ladder while the boy climbs; the story plays once before the first road, "Watch the story" on the title replays it; on a phone each story picture is framed on its people (STORY[k][3]).
- EXACT NEXT STEP: ask GDIR to re-score (LANES row). Then PROMPT-V6 2A step 4 (suspense): a big final level, and the finale with the painted villagers cheering (check it at 390). Then the last stand-ins (houses, gate, lanterns, crystal, eagle, peaks: HOS QUESTION above, or kit GAMES-SKY-5).

## 2026-12-17 ~06:10 UTC (seat 2G2, PROMPT-V6 2A step 4, rules hash edccd4b2)
- DONE: THE STORM GATE. The last level of every chapter (A7, FX, MQ, M6, MX, MT, FP, Q7, found from B.levels, not a fixed list) turns its last 4 bridges into a night storm: banner, boss music, wind, night sky (game-sky-night-1) with the lightning photo (lightning.webp) flashing in it every 3.5-6.5 s, fog, cloud sea and painted cut-outs tinted dark. No timer comes with it (GREAT-GAMES 2); the fuse rules are unchanged. `bossRoad()` in game.js, `night(on)` in world.js; reset() clears it.
- DONE (HoS look 2026-12-17: "the gate looks dumb ... that little net looks dumb"): the code-drawn stone gate is gone; that island setting is now a grove of painted pines and rocks. The safety net and ladder stay hidden and snap open only as a short beam creaks, then fold away when he is home.
- Decided: night is a tint toward dark blue, not black, so the question card and the numbers stay easy to read.
- Sky test 10 ok, 0 FAIL; GDIR asked to re-score (SKY-GDIR-2 row updated).
- EXACT NEXT STEP: the finale with the painted villagers at 390; then the last stand-ins (houses, lanterns, crystal, eagle, peaks: HOS QUESTION in the table, or kit GAMES-SKY-5).

## 2026-12-17 ~06:45 UTC (seat 2G2)
- DONE: the finale camera never ran (it needed `far`, which is cleared when he lands on the market): now it frames the market island; on a phone it closes in on the villagers crossing his last bridge under the rainbow. The crystal chip hides in the finale (on a phone it sat on the last word of the market line). Seen at 1366 and 390.
- The BLEND seat marked 10 Grade 7-8 math rows "The Sky Bridges (level to come)" (fractions x and ÷, integers, expressions, equations, ratios, percent). The map check now counts them as promised levels instead of failing; it fails again once a level exists and the row still says "to come". Sky test 10 ok.
- Kit GAMES-SKY-5 sent (houses, lamps, crystal, eagle, peaks), Gmail thread 1a282b8bb0c7a566. Rules hash read: efa52cc3 (only MISTAKES 85-88 new). Reviewed BLEND-4 (pass).
- EXACT NEXT STEP: GDIR re-score waits (SKY-GDIR-2). Watch the Art Inbox for GAMES-SKY-5 and place it (order file, "When they arrive"). Then build the promised Grade 7-8 levels (a chapter c9 "Below the clouds": integers first, MATH.NUM.L08.01 and L08.03), then take "(level to come)" off those rows. Last stand-ins: houses, lanterns, crystal, eagle, peaks (HOS QUESTION in the table, or order kit GAMES-SKY-5). While GDIR waits, review the oldest open queue row nobody took (not my own work).

## 2026-12-17 ~14:00 UTC (seat 2G2 taken over by session_011aBuQqRSLkTiZtmf5vcdfs, PROMPT-V6 seat 4; rules hash read: d77c8c69e)
- DONE, SKY-GDIR-2's 3 changes: (1) RULES 17: the code-built mill (cylinder, cone, box sails) and well are gone; those island settings are now 'shul' (library model game-shul-2 + a painted pine) and 'rocks' (painted rocks and pines); the gem emoji on the HUD and end card is the library picture game-crystal-flat. The 🔊 on the hear button stays: the stage's own mute button uses the same sign and the kit has no icon (decided: match the stage). (2) The fix label is 'Build it right' (fits at 390). (3) The miss line names the count: '2 planks short! 3 × 4 = 12.', '3 planks too long! ...', a friend's: 'Tzvi’s beam was too short by 2 planks! ...'. Seen at 390 (M4) and 1366 (A6).
- Stand-ins now: houses, lanterns, crystal, eagle, peaks (library models, kit GAMES-SKY-5 ordered). No code-built buildings left.
- DONE, GSHARED: the story plays through GKIT.opening (3 paintings, voice line each, Skip; music game-music-play); every run ends on GKIT.payoff (pass: game-sky-open-2 framed on the cheering villagers, 92% across; not passed: the dusk sky), then the end card. The miss keeps the game's own one line + keypad (no Got it tap before he builds; decided: one less tap, the line is already one line and no card); it now plays the kit's recorded soft-miss sound and drops the music level. Friend's line: 'Tzvi’s beam: 2 planks short! 6 × 7 = 42.' (at most 10 words).
- DONE, GDIR 14:55 (graphics 3, feel 3): the walk across is quicker (speed 7.5, at least 0.85 s, ends at k 1.02) and the next fact comes 80 ms after he arrives (was 120 + 300): about 1.5 s from landing. The payoff painting after the finale keeps the market people in view before the end card.
- Self-score (honest, after these steps): story 4, suspense 4, movement 4, graphics 3 (library houses/lamps/peaks wait on GAMES-SKY-5), feel 4 (not measured on a Chromebook), mistakes 4, new 4, progress 4, sound 4, skill 4.
- Sky test 10 ok, 0 FAIL (14:40); SKY-GDIR-3 re-score asked. GAMES-SKY-5: not in the Art Inbox at 14:40 (waits on it).
- EXACT NEXT STEP: while SKY-GDIR-3 waits, review the oldest open queue row I did not build. Then graphics: place GAMES-SKY-5 when it is in the Art Inbox (houses, lamps, crystal, eagle, peaks); the planks are flat boxes (a painted plank texture from the library if one fits).

## 2026-12-17 (2G2): chapter c9 "The High Peaks", 5 Grade 7-8 levels
- Levels F7 (fractions × and ÷, MATH.FRAC.L07.01), RA (rationals + −, NUM.L08.01), RB (rationals × ÷, NUM.L08.03), S8 (simplify, ALG.L08.03), E8 (two-step equations, ALG.L08.04); 24 items each, op `ex`, every answer a whole number above 0 (node check over all 120), worked lines checked; mixed numbers shown as ½ ¼ ⅓ etc. so "1 1/2" never reads as "11/2". How-to steps in help.js (worked examples differ from every card).
- program.json: those 5 rows now say "The Sky Bridges, level F7/RA/RB/S8/E8"; mk.py run. Still "(level to come)": story8, ineq8, prop8, scale8, pct8 (their lessons wait on MATH-L7-B review).
- Looked: RA at 390 with a miss ("2 planks short! −¼ + 5¼ = 5."), E8 at 1366, F7 at 390: no errors.
- Self-score unchanged (all 4, graphics 3).
- EXACT NEXT STEP: GDIR re-score waits (SKY-GDIR-3; never wait on it). Place GAMES-SKY-5 when it is in the Art Inbox. Build levels for the last 5 "(level to come)" rows once MATH-L7-B passes. Meanwhile review the oldest open queue row I did not build.
- GDIR feel (re-score 14:55, change 2): the next fact now comes up half way over the beam (world.js `cross(onDone, early)`: at 55% of the walk the island is handed over and the fact deals; an answer given while he still walks waits in `walk.then` until he is at the edge; `arrive()` runs once, or it swallows the new gap: that bug was caught in the look and fixed). Measured at 1366 in software graphics: 2.1-3.6 s from a right answer to the next fact (was 4.5). A miss given mid-walk at 390: beam gives way, "2 planks short! 2 × 4 = 8.", Build it right. The landing freeze (0.12 s) and camera kick were already in. GDIR change 1 (painted finale, end card after it) was done before (GKIT.payoff with the market painting).
- Test: the bank list in v2/tests/sky-bridges.js now has F7 RA RB S8 E8 (the first run's only FAIL).
- Sky test after both changes: 10 ok, 0 FAIL (bank with c9, 4-beam runs with a miss at 390 and 1366, G6 random taps).

## 2026-12-17 ~18:55 UTC (seat 2G2 taken over by session_01AAtYykVoTtPGdMA7W8bENQ, PROMPT-V6 seat 5; also REV4 with an empty queue; rules hash read: b0487e420)
- Nothing was half done (SKY-GDIR-3 re-scored 17:00: all 4 but graphics 3; its one change: place GAMES-SKY-5).
- DONE, GAMES-SKY-5 placed (`world.js`): `housePanel()` (3 painted cottages, cells of game-sky-houses) on house islands, far islands and the market; `lampPanel(h, lit)` (dark / lit cells of game-sky-lamps; the finale's lamps swap to lit as each glow comes on; the gear lamps on bridges are lit); the crystal is two painted cells (calm, and a twinkle of the shining cell), it no longer spins (a flat picture edge-on looked like nothing) and fades when lost; the eagle is 4 painted frames (flap 1-2-3-2, glide), flipped to face its way; the far peaks are a painted band (game-sky-peaks, 5 panels, fog off, tinted to the haze, night-tinted with the cut-outs) that keeps pace with the camera (0.92). The loader now loads only game-shul-2.
- Decided: peaks at y -100 + 40k at z -470/-500 (at -40 they hid behind the top bar; at -150 the cloud sea covered them).
- Looked at 1366 and 390: a whole A2 road each with eagle, lamps and rails on, crystals, to the payoff. Sky test 10 ok, 0 FAIL (run again after the last peak height change: 10 ok).
- Stand-ins left (RULES 17): none but the library shul model (a 3D model with its own picture textures; GDIR did not list it).
- Self-score: story 4, suspense 4, movement 4, graphics 4 (every person and thing a painting now), feel 4, mistakes 4, new 4, progress 4, sound 4, skill 4.
- EXACT NEXT STEP: SKY-GDIR-4 re-score asked in LANES (never wait on it). Then the last 5 "(level to come)" Grade 7-8 rows (story8, ineq8, prop8, scale8, pct8): their lessons now meet the rules (audit), so build their levels in chapter c9 like F7/RA/RB/S8/E8 (whole-number answers above 0, worked lines checked) and take "(level to come)" off those rows in program.json; mk.py; Sky test.

### 2026-12-17 ~20:00 UTC (seat 2G2, session_01AAtYykVoTtPGdMA7W8bENQ): the last 5 Level 7 levels are built
- Done: chapter c9 has NS (below-zero stories), IQ (variables on each side; inequalities, smallest/biggest whole), PR (unit rate, ratio, recipe, y = kx), SC (map and plan scales, similar shapes, model shul), PC (percent of, find the whole, a out of b, percent change). 24 facts each, every answer a whole number above 0 (a below-zero answer is shown after a printed minus, "Now −{in} m"); every card worked by value from its text (scratch check, 120 of 120). help.js has steps and examples for each (examples differ from every card). program.json: "(level to come)" taken off the five Sky rows (MATH.NUM.L08.05, ALG.L08.05, ALG.L08.01, GEO.L08.01, ALG.L08.02); mk.py run. Test `want` list now ends "... S8 E8 NS IQ PR SC PC".
- Checks: `node v2/tests/sky-bridges.js` all ok (52 levels, 2051 facts; all 40 map rows open real levels; plays; G6). Looked at PC at 1366 and 390 (card, keys, "It fits / Fix it", crystal): clean.
- EXACT NEXT STEP: no "(level to come)" Sky rows remain. Next Sky work waits on the 2G2 RE-SCORE (queue row SKY-GDIR-4). Until then the seat takes the next open seat's work.

### 2026-12-17 ~23:45 UTC (seat 2G2 taken over by session_018i8rBt6sEmEQj1FzmkbuM4, PROMPT-V6 seat 5; also 3L3, whose GRAM-G5-A-FIX waits for review; rules hash read: e6051767e)
- Nothing half done. SKY-GDIR-4 left graphics 3 for two things: the plain white haze under the road and the 3D brick shul.
- DONE, the haze: the cloud sea (game-cloudsea) is in, but it is pale soft white and reads as haze even out of the fog (tested: no fog, and painted banks standing up, both still white). Now a middle layer of 20 shaded painted cumulus (ycb-cloud-1..4, from the library) billows up under the gap at z -55..-125, y -40..-54 (tops below the road, never in the band where he aims), out of the fog, tinted with dusk and night like the sea (`midMats`). Looked at 1366 and 390, day and night.
- ORDERED, the shul: nothing in `art/` fits (`mx-shul-*` is snowy; the islands are summer meadows). GAMES-SKY-6 (`docs/art-orders/GAMES-SKY-6.md`): one painted shul, day and lit cells, sent by email 23:40 UTC (thread 1a2863e48f71b79e).
- Stand-ins left (RULES 17): `game-shul-2` (library 3D model) until GAMES-SKY-6 arrives.
- Self-score: story 4, suspense 4, movement 4, graphics 3 (shul waits on GAMES-SKY-6), feel 4, mistakes 4, new 4, progress 4, sound 4, skill 4.
- EXACT NEXT STEP: when GAMES-SKY-6 is in the Art Inbox: check it, put it in `art/` with its catalog row, make the `shul` landmark a painted panel (`cellPanel` like `housePanel`, cell 1; cell 2 in the finale with the lit lamps), take it off Stand-ins, Sky test, look at 1366 and 390, then ask GDIR for SKY-GDIR-5. Never wait on it: between, the seat's other work (3L3).
- Sky test after the clouds: 10 ok, 0 FAIL.

### 2026-12-18 ~04:30 UTC (seat 2G2 taken over by session_01WBvMyoopY5KBiNseCTfyr, PROMPT-V6 seat 3; also REV5; rules hash read: 63e948402)
- Nothing half done. GAMES-SKY-6 (`game-sky-shul`) was already in `art/` (ART).
- DONE, Coming soon: the 10 Sky lessons (g6-math/frac7, g7-math rat8a, rat8b, simp8, eq8, ineq8, prop8, scale8, pct8, story8) had their chapter c9 levels (F7 RA RB S8 E8 IQ PR SC PC NS) but no HALF.map line; added. `coming-soon.js`: Sky 0 (total 179 -> 169).
- DONE, same method as the lesson (PROMPT-V6 4.2, RULES 18): F7 worked lines now "3/4 x 8 = 24/4 = 6", "Flip 1/5, then multiply: 2 x 5/1 = 10", "2 1/2 = 5/2. 5/2 x 4 = 20/2 = 10" (frac7 teaches make-one-fraction and flip-and-multiply; the old lines split the mixed number and used "how many halves"). RA lines now rat8a's "Different signs: 7.5 - 2.5 = 5. The 7.5 is bigger and plus" (was a number line). help.js F7/RA steps and examples to match; howTo picks the example of the card's own kind (divide, mixed number). SC: "A 18 m wall" -> "The wall is 18 m. On the plan: ? cm". F7 checked by value 24/24.
- DONE, graphics (SKY-GDIR-4's last stand-in): the library 3D shul is gone; `shulPanel` paints GAMES-SKY-6 cell 1 on every shul island; the market's second house is now the shul, and `finale()` lights every shul (cell 2, gold windows). No 3D models load now. Looked at F7 at 1366 (shul on island 2) and 390.
- SKY-GDIR-5 PASSED (REV3): all 10 at 4, the game is DONE. EXACT NEXT STEP for 2G2: only BLEND asks (fixed round), or new Level 8 math lessons (add their levels when 2L2 builds them). Then GREAT-GAMES ingredients still at 3, lowest first, and BLEND's fixed round when BLEND asks.

### 2026-12-18 14:09 UTC (seat 2G2 taken over by session_01T4M7XmBPAWixA958vhZtTx; quiet since 05:40)
- Nothing half done (SKY-GDIR-5 passed, the game is DONE). Taking the seat's next step: levels for the new Level 8 lessons. 2L2's fn9, slope9, line9 (MATH-L8-A) and solve9, sys9, exp9 (MATH-L8-B) have passed review and say "(game to find)" in program.json.
- Plan: chapter c10 with 6 levels, built like c9 (whole-number answers above 0, every card worked by value from its own text, worked lines in the lesson's own method); HALF.map lines; program.json games; mk.py; Sky test; look at 1366 and 390; then a review ask.
- DONE (pushed): chapter c10 "The Star Bridge", 6 levels, 24 cards each (4 kinds x 6), op 'ex' like c9:
  FN fn9 MATH.FUNC.L09.01 (y = ax + b forward and back, next term, jar n = a + (n - 1) x d); SL slope9 MATH.ALG.L09.01 (two points rise/run, table step, tank rate, path up/across);
  LN line9 MATH.FUNC.L09.02 (m, b, b = y - m x, ride cost); MS solve9 MATH.ALG.L09.03 (like terms, share first +/-, brackets plus x);
  SY sys9 MATH.ALG.L09.04 (set equal for x, then y; swap in; add them); XP exp9 MATH.ALG.L09.02 (times adds, divide takes away, power of a power, 10^n jumps; "= 2ⁿ. n = ?").
  Slips (the friend's wrong beam) are each lesson's own oops: added first, forgot to divide, multiplied the powers, the y instead of the x, n steps not n - 1.
- Checks: independent solver from each card's text (scratchpad chk10.js): 144 of 144 right, 3 different choices each, one right. `node v2/tests/sky-bridges.js` bank: 58 levels, 2195 facts ok; all 46 map rows open real levels. half.js 0 fails. New test play: XP at 390.
- Also: game.js names chapters 7-10 from bank.js (the map's "next road" chapter label was blank there).
- Looked: SY at 1366, XP at 390 (raised numbers read well, nothing cut off), the map at 1366. 0 errors.
- DONE: the map's chapter names now sit on two rows when there are more than 6 chapters (at 9-10 they ran into each other). Looked at 1366 and 390: readable. OPEN: on a phone the 58 islands are small and close (already so before c10); a later step could open the map at his own chapter.
- 2026-12-18 15:00 UTC: SKY-L8 came back NEEDS WORK (REV3, reviews/sky-l8-rev3.json: 0 wrong; feel 3, skill 3). Fixed: (1) on a phone the crystal chip now sits just under the card (crysPlace() after each card and each hud; it covered a 3-line card's last line); (2) How to do it for c10 picks its example by the card's own kind (EXK in help.js, 4 per level, numbers not on those cards; the old filter dropped cards starting "y ="); equations keep together (no break around = + − × ÷ and between a number and m, L, min); shorter path and tank cards; XP named "Powers and 10ⁿ". Checks: chk10 144 of 144; Sky bank 0 fails; at 390 SY, SL, MS, XP: chip below the card on every card, 0 errors. Re-review SKY-L8-FIX asked.

- 2026-12-18 15:10 UTC (3G): MATH-L8-C (nonlin9, root9, real9) PASSED review. Exact next step once SKY-L8-FIX passes (review gate): add levels for nonlin9 (MATH.FUNC.L09.03?), root9, real9 as chapter c10 extra levels or c11, using the skill codes in program.json; map them in half.js and program.json like FN..XP. Waits on: SKY-L8-FIX re-review.

- 2026-12-18 16:33 UTC (3G): SKY-L8-FIX PASSED (REV3). Its note done: IQ and MS cards no longer write 1x (text, spoken and why lines); 1,820 items scanned, 0 left; Sky bank 0 fails; chk10 144/144. Next: levels for nonlin9, root9, real9.

- 2026-12-18 16:48 UTC (3G): chapter c11 "The Root Bridge" built: NL (nonlin9: doubling, squares, y = x² + b, tiles vs fence), RT (root9: √, ∛, area to side, cubes to edge), RL (real9: decimal to fraction, 1/?, irrational count, the rational one). 72 cards, all solved from card text (scratchpad chk11.js); Sky test 0 FAILS incl. RL at 390; miss lines have = and ≤16 words. half.js + program.json map the three lessons. Waits on: SKY-L8-C review. Next after it passes: more levels as new Level 8 lessons pass.

### 2026-12-18 18:50 UTC (seat 2G2 taken over by session_01RHWB483mkBjRKNyHvbWJFX; quiet since 16:48; claim `claude/claim-v2-sky-bridges`)
- Nothing half done (SKY-L8-C PASSED 17:03). Took the HANDOFF's OPEN point: the map.
- DONE, the map (`game.js` `map()` + new `drawMap()`, `sky.css` `.sk-mapnav`): with 11 chapters and 61 roads every island was 39 px wide on a phone and overlapping at 1366, names cut. Now the map shows a window around his own chapter: 3 chapters on a computer, 1 on a phone; islands two to a row snaking up each chapter, one dashed road per chapter, names on up to two lines (a long name gets a smaller letter before it is cut), stars on the island's earth, a ✓ by a finished chapter; "◀ Earlier" / "Later ▶" move the window ("8–10 of 11"). Tapping a done or open island still starts it.
- Looked at 1366 and 390 (45 roads done, and 3 done): every name readable, his island ringed; Earlier/Later walk 1-11 and back; 0 errors. `node v2/tests/sky-bridges.js`: 12 ok, 0 FAIL.
- Then: session_01RHWB46RnGNXYvwJrpxpehW took the seat at 18:58 for other work (below); this session stepped off after the map. Left for the seat, after its own step: SKY-L8-C's small note (1L3): in NL he computes and only the reason says linear or not; add a card kind where he decides it himself (e.g. "Steps 3, 3, 3: the next step is ?" for a linear row, "Steps 2, 4, 8: the next step is ?" for doubling), worked by value, slip = the lesson's own oops; then a small re-review ask in LANES.
- 2026-12-18 18:58 UTC (seat 2G2 taken over by session_01RHWB46RnGNXYvwJrpxpehW; quiet since 16:48). Nothing half done (SKY-L8-C PASSED 17:03). Taking the next step: passed math lessons that still say "(game to find)" in program.json and have number answers: g4-math area5, unit5, plot5, neg5, ang5 (and dec5/adec5 if the keypad takes a decimal point); g7-math circ8, geo8. Plan: a new chapter built like c10/c11 (every card worked by value from its own text, the lesson's own method in the worked line), HALF.map + program.json, mk.py, Sky test, look at 1366 and 390, then a review ask.
- 2026-12-18 19:50 UTC (2G2, session_01RHWB46RnGNXYvwJrpxpehW): 7 levels built for passed lessons with no game. c7 (after FP): AR area5, UN unit5, PL plot5, NG neg5, AN ang5. c9 (after PC): CI circ8, GV geo8. 167 cards, each solved from its text by a separate solver (scratch check: parse the numbers in the card, work it the lesson's way; 0 differ). Keypad takes 3 digits and no dot, so dec5 and adec5 (decimals) do not fit Sky: they stay "(game to find)". circ8/geo8 use numbers where 3.14 gives whole answers (d 100 or 200, r 50 or 100, wheel d 50, cylinder r = 5). (My small island-height change was replaced by session_01RHWB483mkBjRKNyHvbWJFX's new map window, merged 19:12; c7 now has 11 roads, c9 12.) REVIEW asked: SKY-L4L7 in LANES.
- 20:05 UTC: looked at AN (1366, 390), NG (390), GV (1366), PL (390), UN (1366), card and a miss each: cards read on two lines at most, the beam builds and overshoots on a miss, 0 page errors. Sky test after the merge: 14 ok, 0 FAIL.
- EXACT NEXT STEP: SKY-L4L7 waits for a fresh reviewer (review gate; never wait on it). Then the small NL note left by the map session (a card where he decides linear or not himself). Meanwhile: dec5/adec5 need a game with a dot key (HOS-free: ask GDIR or the Builders' Yard seat whether one fits), and later Level 7 lessons as they pass.
- 20:15 UTC: the NL note done (6 'Next step = ?' cards: 3 linear, 3 with doubling steps, shifted so the step is never the last y; solved from text 6 of 6; bank 0 fails; game-mistakes clean). RE-REVIEW asked: SKY-L8-C-FIX.
- EXACT NEXT STEP: both SKY-L4L7 and SKY-L8-C-FIX wait for a fresh reviewer; fix what comes back. Nothing else open on the seat except dec5/adec5 (decimals: Sky's keypad has no dot; they need a game that takes one) and Level 7-8 lessons as they pass.

## G-SKY (MONDAY section 2, session_016N866sihBzQWEVfFuZuWMZ, claimed 2026-12-22 13:55 UTC; lock `claude/claim-g-sky`, work branch `claude/quirky-hopper-vh58j6`)
HoS ask (Meir 2026-12-22): "fast answers and fast feedback ... danger that suits his age ... humor ... no timer while he is thinking ... Calm mode turns the drama down."
- **No clock while he thinks, on any road:** the storm-run fuse is gone (`R.rush` is always false) and the storm no longer creeps in by the clock on passed roads (`stormTick` only checks the music). The storm moves only with his answers: a miss brings it closer, a right beam pushes it back. The STORM RUN (bridges 11-13) is now "three right beams and the storm falls back": each right beam there cracks lightning behind him (`GALE` lines) and pushes the storm further back.
- **Danger with a safe way out, the creaking bridge (bridges 6 and 14, first-try right only):** `W.creak()` makes the next crossing an old bridge: it creaks, he runs, its planks drop into the cloud behind him (never under him), and he leaps the last stretch onto the island (dust, a landing thump). The next fact waits until he has landed, so he sees it. No trick on that crossing. Calm: no shake, a smaller leap.
- **Humour, the eagle on Reb Ezra's hat (once a road, from bridge 3):** the library eagle (`game-sky-eagle-1/2`) lands on his hat with a line from Reb Ezra (`PERCH`); his next right beam sends it off (`UNPERCH`). Lines are never the same twice in a row; banners only (no voice over the next fact); never about a wrong answer.
- **Milestone fireworks:** 3/7/13 in a row a small burst, 5/10 a big one (`W.burst`), over the far island (Calm: one).
- **No fact twice in a row:** a deck refill could deal 0 + 0, 0 + 0 (seen on A2); `pickRun` now swaps it apart.
- Test (`v2/tests/sky-bridges.js`): the storm must not creep by the clock on a passed road either; a whole road must have a creaking bridge and the eagle; a fuse anywhere fails.
- Looked at as a boy (SwiftShader, simulated, not a Chromebook): A2 at 1366x768 and 390x844, bridges 3-9: eagle on the hat at both sizes, the creaking bridge, no page errors.
- **MEASURE (as Cedar Peak):** each run keeps, on the device only, his time per answer (card to answer), quiet gaps over 20 s and whether it was a replay (`P.log`, last 12 runs: paceMed, idle, replay, secs, crystals; `P.lv[id].runs`). Nothing is shown to him; no clock acts on it. Test: a whole road must leave a pace log.
- Also done by this seat (shared, small): CHIZUK's plain-words note (stage.js LINES, no figures of speech); MISTAKES baseline emptied (shp5, adec5, div6b find 0); T-0002 opens g1-words/ws9 (silent e is taught there; BUILD 0); k-read/r1 and r10 rules re-run (meet).
- **State at handoff:** fresh review REV-G-SKY by session_01MRZDZHk8im3V1Ht77Q2AZP (lock `claude/claim-rev-g-sky`, file `docs/v2-gallery/reviews/sky-gsky-rev1.json`). EXACT NEXT STEP: fix every must_fix and every score under 4 it returns, re-run `node v2/tests/sky-bridges.js`, look at 1366 and 390, ask for re-review. Still owed: a real Chromebook FPS and a person look.
- Look link (rebuilt every half hour from claude/v2-all): https://tashbar-learning-v2--board-att1d7su.web.app/games/sky-bridges/index.html?lv=A2 (any level: ?lv=MT, ?lv=XP).

## G-SKY 2: THE SKY DASH (session_01TScHB68aTkGTmRmHeATcWQ, took over 2026-12-22 17:30 UTC: G-SKY quiet since 14:22, two-hour rule; lock `claude/claim-g-sky-2`)
MONDAY "GAME LOOP FIRST" (Meir 11:58 ET: "a real normal racing game, not a quiz with effects"; no tap and then autopilot). Before: he typed the number and the game walked him over. Now every crossing is his to run:
- **Controls:** Space, the up arrow or W, or a tap on the sky: he jumps. Hold the right arrow / D (or keep a finger on the sky): he sprints (x1.5); left arrow / A slows him. Doing nothing still walks him over (never blocks). The run is even-paced (4.6 m/s, linear) so he can time a jump; the next fact still comes half way over.
- **His answer lays out the run (the skill is the advantage):** quick and right the first time (zoom, 4.5 s): 3 crystals in a gold arc; right the first time: 2; a fact come back after a miss, right now: 1; help, a coin-flip It fits or a fixed beam: none. He jumps for them; each one counts in the crystal chip and lights a lamp at the market.
- **Danger he handles:** from bridge 3, every few crossings the wind rolls a stone at him along the beam. Jump it (Hup! / Over it!) or it bumps him: a comic stumble, a Reb Ezra line, nothing lost. Calm: the stone rolls slower, a lower jump, no shake.
- **Tricks are his:** on a zoom crossing his jump IS the trick (Spin, Flip...); if he never jumps, the trick still comes half way over.
- **Replay:** a crystal record per road ("New crystal record!" / "Record: n" on the end card); the pace log keeps the dash (crystals caught, stones jumped, bumps).
- First crossing with crystals: one line tells him how (touch: "Tap the sky"; keyboard: "Press Space"); first stone the same.
- Code: world.js `dash`, `dashLay`, `dashJump`, `stepDash`; API `dashNext`, `jump`, `sprint`, `onDash`, `crossing`, `dashStats`. game.js: the plan in `right()`, `dashEvent`, pointer and key input, `P.lv[id].crys`.
- Test: a boy who jumps plays a whole A2 road: 18 crossings run, 38 of 45 crystals caught, 4 stones jumped, 3 bumps; every other play is a boy who never jumps (still reaches every fact). sky-bridges.js 0 fails; game-mistakes clean. Looked at 1366 and 390 (SwiftShader, simulated, not a Chromebook).
- Fresh review `docs/v2-gallery/reviews/sky-dash-rev1.json`: none below 3 (suspense 3, feel 3), no must-fix; its nice-to-haves fixed.
- **Next:** raise suspense and feel to 4 (a shortcut a zoom run opens); a person plays it with real keys and a finger; Chromebook FPS. Ideas after: a shortcut route (a higher island path) a zoom run opens.

## G-SKY 3: FEEL AND SUSPENSE (session_01GJ5WbC7PiR5LP4hi6bmBb2, took over 2026-12-23 15:45 UTC: seat quiet since 12-22 18:12, two-hour rule; work branch `claude/affectionate-cannon-lo80nc`)
For the two 3s in `docs/v2-gallery/reviews/sky-dash-rev1.json`:
- **Suspense, the hot wind (world.js `dash.heat` 0-3):** each stone he clears heats the wind: the next stone rolls faster (2.6 m/s + 0.35 per heat), stones come more often (every second crossing from heat 2), and at full heat (every other stone at heat 2) two stones roll at him together (one big jump clears both: "Double trouble! Jump!" / "Over both!", varied lines). A bump cools it by one. Calm: one slow stone, no pairs. Only between facts; no clock while he thinks; nothing lost. `dashStats()` now has `heat` and `pairs`; the test prints them.
- **Feel, phone (390):** the gap is framed tighter (`gap.w * 0.85 + 2.2`, cross shot 8 m) and the deck sits lower in the open band (`BAND` 0.56), so the boy and crystals are bigger and no longer under the banner.
- **Trick words never over the stone or crystals:** a computer shows them above his crystal arc and below the banner; a phone in the open sky under the bridge.
- Checks (Claude, SwiftShader in emulated Chromium, not a Chromebook): `v2/tests/sky-bridges.js` FAILS 0 (A2 road: 12 stones jumped, 4 bumps, 46 of 48 crystals); game-mistakes clean; my jump bot at 1366 (A2, 14 facts: a double stone, 0 errors) and 390 (heat 3, a double stone, 0 errors); every screen looked at.
- **Next:** a fresh review (not me) to re-score suspense and feel; a person with real keys and a finger; Chromebook FPS.

## FIX-SKY-LEVELS (2026-12-24, session_01T4M7XogVSThs6dthWizYv6)
- g1-math/add1 hands off to A5 first, then A6 (`games/half.js`): the lesson teaches one-digit numbers past 10; A6 opened with 6 + 10 or 0 + 0.
- `world.js`: the painted sky plane turns with the camera yaw, so the end card (camera looking sideways) no longer shows its edge and an orange slab. In play the camera looks along -z: unchanged. `sky-bridges.js` 18 ok 0 fails.
