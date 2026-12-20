# M4 HANDOFF: The Sky Bridges to GREAT-GAMES (every level, every score 4+)
Seat M4, session_01Ub8m74rdbD4AdrvAk2kRrp, lock `claude/claim-math-M4`, taken 2026-12-20 02:27 UTC.

## Done
- seat taken (STATUS.md section F).

## Next step
- Read GREAT-GAMES, the Sky Bridges card and reviews; list every level with its last scores; find the storm and fuse rules.

## 2026-12-20 02:50 UTC: the storm and fuse rule (GREAT-GAMES 2, ALL-GAMES-great "Timers on a learning boy")
- Found: the fuse already ran only on roads he passed, but the storm still crept in by the clock on every road and could blow a crystal away ("Build faster!"), and crystals needed an answer within 6 s.
- Done (`game.js`): `R.practice = passed(level)` at the start of a road. On a first road the storm moves only with his answers (stormTick does nothing), the banners say "Keep building!" and "Build it right to catch it", and a right first try catches the crystal at any speed. Roads he has passed keep the creeping storm, the fuse and fast crystals. Zoom and tricks unchanged (a reward, never a cost).
- Test: `v2/tests/sky-bridges.js` now fails if the storm creeps on a first road. Run: `node docs/v2-all/program/run-test.js $PWD/v2/tests/sky-bridges.js` → FAILS 0, OKS 14 (68 levels, 2440 facts). `node docs/v2-all/program/game-mistakes.js`: sky-bridges clean.

## 2026-12-20 03:40 UTC: every chapter, not only the first six (GREAT-GAMES 1, 7, 8)
- Pictures checked: every person, house, shul, lamp, pine, rock, crystal, eagle, peak and sky in play is a painting from `art/` (GAMES-SKY-4/5/6). Only planks, ropes, the net and the islands' textured rock are 3D shapes with painted textures (GDIR scored graphics 4 with them). Nothing to order.
- Found: 11 chapters but one story (the opening), gear only for chapters 1-5, chapters 7 (11 roads) and 9 (12 roads) the same place all the way, and the boss only at a chapter's end.
- Done (`game.js`, `world.js`, `sky.css`):
  - CHSTORY: each chapter says who waits across its gaps at the start of every road (the Meadow boys and cheder, the baker's flour before Shabbos, the woodcutters, the water carriers, a chasan's family, the siyum, the shepherds, the sefarim for the new shul, the esrog seller before Sukkos, Kiddush Levanah under the stars, the orchard island); when the chapter's last road opens, the payoff says it ("Every island is joined. The sky is one again!").
  - Gear for chapters 6-9, light and effects only (RULES 17): a star trail behind the cart, beacons of light on every bridge, fireworks over the market, a shooting star on 5 in a row. The map shows the gear in two columns at 1366.
  - MOOD: chapters 7-11 each have their own light (gold, evening); the Star Bridge (c10) turns to a calm starry night at bridge 15 (no lightning); the Storm Gate stays the stormy night.
  - A chapter of 9+ roads also gets a Storm Gate half way (c7, c9).
  - Phone: the crystal chip is placed under the road's intro card (it covered its last line).
- Looked (scale 1): FN at 1366 (beacons, "The stars come out"), RL at 390 (Storm Gate, "Build it right to catch it", chapter payoff "Every island is joined"), AR intro at 390, the map at 1366 and 390 with 9 gear. 0 page errors.
- Checks: sky test FAILS 0 OKS 14; game-mistakes sky clean; half.js run.
- Self-score (GREAT-GAMES): story 4, suspense 4, movement 4, graphics 4, feel 4, mistakes 4, new 4, progress 4, sound 4, skill 4. Weakest three: story (lines, not scenes, for chapters 7-11), something new inside a long chapter, sound (no new sound per chapter).

## 2026-12-20 04:30 UTC: review SKY-M4 (fresh agent) came back NEEDS WORK; every point fixed
- File: `docs/v2-gallery/reviews/sky-m4-rev.json`. Scores: story 3, suspense 4, movement 4, graphics 4, feel 4, mistakes 4, new 3, progress 4, sound 4, skill 4. 0 wrong answers (50 cards by hand; 4,130 choice sets one right each); wrong-on-purpose test passes (10 wrong 69.5 s, 0 crystals; 10 right 19.9 s); storm and fuse rule holds; 0 page errors.
- It also caught a bug in my uncommitted M6 levels: `var X, D, M, SQ, RT` overwrote X7/V7's names (NaN cards). Fixed before any commit: the M6 block has its own scope; game-mistakes clean.
- Story 3 -> fixed: the chapter payoff shows its own people (`CHPIC`: bakery c2, siyum c6, esrog c9, new moon twilight c10, the title painting as the finale c11); order GAMES-SKY-7 (`docs/art-orders/GAMES-SKY-7.md`, 11 painted payoff scenes, NEW lines in QUEUE.md) for all 11 in the game's own style.
- New 3 -> fixed: a twist every 3 roads of a chapter (`TWIST`, `TURNS`): the usual road, a road of rock spires (a spire every third gap), a crystal road (a crystal over every gap); each deals who / pick / check turns at its own bridges. Chapter light much clearer (`MOOD` c7 gold 0.5, c8 0.3, c9 dusk 0.9, c10 0.7, c11 0.6). Looked: spire road A2 at 1366, crystal road FX at 390, the c2 bakery payoff at 390.
- Small notes fixed: the half-way gate says "of this road"; the Storm Gate darkens the islands too (sun and sky light lower at night); the c10 starry night starts at bridge 8; a right "It fits" never repeats a streak banner.

## 2026-12-20 11:40 UTC: re-score SKY-M4 rev2 (fresh agent): story 3, new 3, the other 8 at 4
- File: `docs/v2-gallery/reviews/sky-m4-rev2.json`. 0 wrong answers (118 cards by hand from 17 levels, 2704 by script), 0 page errors, every picture from /pics, no clock on a first road.
- Something new (3 -> fixed): every chapter is now its own place from bridge 1 (`PLACES` in game.js, `W.place` in world.js): its own painted skies (game-sky-day-2, gold-2, dusk-2, night-2 from the library), island tops (snow on the Summit Road and the High Peaks, gold stone in the Cloud Citadel), its own light reaching islands, people and every cloud (`placeTint`), and its own island dressing. The Star Bridge (c10) is a calm starry night from bridge 1 with the lamps and shul windows lit; its night is now dark enough to read as night (islands, people, clouds); the old bridge-8 banner is gone (the intro says "A night road under the stars."). Looked at 1366: c4 M4, c6 D0, c8 X7, c9 F7, c10 FN; 390: c10 FN, c6 D0. 0 page errors.
- Story (3 -> waits on pictures): the stand-in payoff paintings in another style (c2, c6, c9, c10) are out; c11 keeps the game's own title painting. Order GAMES-SKY-7 (11 payoff scenes) EMAILED to the image account 2026-12-20 11:20 UTC (11 and 10 first). WAITS: the pictures in the Art Inbox.
- Small: ES card reads "Square number just below".

## 2026-12-20 12:30 UTC: the HoS upgrade (UPGRADE-PROMPT-2026-12-20, F1 "It teaches")
- Ingredient 11 self-score 4: 15 of 20 turns are typed beams (no passing by taps; Who's right / Pick are 3 of 5 tap turns, check is 1); a miss shows the beam short or long by N planks with the fact and the lesson's step; the levels climb by chapter with 4 of 20 beams from passed levels (most missed first).
- Added: the same kind of mistake twice in one road (same level and card kind, `SKYHELP.kind`) brings the teaching back after he builds it right: "The same mistake again. Let's look at how." + the steps + an example, "Keep building", and from a lesson "Back to the lesson" (`teachAgain` in game.js). Looked at PU 1366 and A3 390, 0 page errors.
- F2 (lesson-game pairs) for my M6 levels: each level was written from its lesson's own method and oops; still to play each lesson then its level side by side.

## 2026-12-20 13:00 UTC: M2's ingredient-11 review of the shared game (sky-m2-levels-rev.json rev2): 3 gaps, all fixed
- A miss now shows the level's own why line under the card (`.sk-whyline`, it.w for worked cards, the first step for facts), by the fallen beam, and says it aloud.
- Send-back: done above (teachAgain).
- A short level never repeats a card in one road: it deals its own cards once, then earlier skills (the 4 levels before) are mixed in.
- game-mistakes G7c on D1 (random): `choices` never leaves the right beam as the only long one; game-mistakes sky clean 3 of 3 runs. Sky test run 10: FAILS 0, OKS 15.

## 2026-12-20 13:50 UTC: review SKY-M4 rev3 (fresh agent, new rules): 9 of 11 at 4; story 3, It teaches 3; pairs EQ 3, OE 3, PT EL AZ PU PY 4
- File `docs/v2-gallery/reviews/sky-m4-rev3.json` (it played a build from before the why-line fix).
- It teaches: the why line under the card (done before); the teach card now fires on the SAME mistake twice (the lesson's slip again, or off the same way and amount: `SKYBANK.slip`, `how` in miss()), not on the same kind of card. A new fact after a miss reads "One more like it", not "Again".
- Pairs: EQ is now the lesson's own range (sums to 10, + both sides, "Check: ... Each side =", "not true. Fix it"); the bigger cards moved to a new level EQ2 (teens, take away, the blank first). OE now asks him to decide: "Which is odd?" / "Which is even?" (with its own three numbers as the choices), socks into pairs with one left over, count by 2s; the slip is calling the wrong one.
- Story: a road that opens but does not end its chapter says its own chapter line (`CHMID`); chapter ends keep their payoff lines. The pictures still wait on GAMES-SKY-7 (emailed).
- M2 rev3: "minus" before a number, "take away" between numbers (`sayMath`); a short road mixes only levels he passed or rung 1 of the same skill.
- Sky test run 13: FAILS 0, OKS 15. game-mistakes sky clean.
- Left small: c9 snow reads as grey gravel; c7 and c11 look alike; Reb Ezra cut at 390; Storm Gate banner before the night is dark.

## 2026-12-20 14:40 UTC: review rev4 (fresh agent): It teaches 4, EQ 4, OE 4, feel 4; 66 cards by hand all right
- Taken from its small notes: the send-back counts only the card's slip or off by exactly the same amount; the teach card opens with the card's own why line; a missed "Which is odd/even?" card says the reason ("17 makes 8 pairs and 1 left over: odd."), not a plank count. Sky test run 14: FAILS 0, OKS 15.
- Scores now: every GREAT-GAMES ingredient 4 except story 3 (waits on GAMES-SKY-7 pictures). Ideas for 5 (not needed): half the EQ "Check" cards false; OE cards on the pick turns.

## Next step
- WAITS on GAMES-SKY-7 (11 payoff pictures, emailed 2026-12-20 11:20 UTC; check the Art Inbox / issue #1489). Then pictures when they arrive (story). Then the small looks above.
- Sky test run 9 (send-back): FAILS 0, OKS 15 (2 roads show the teaching coming back). Next: fresh review of ingredient 11 + story/new + feel/pair. F2: play lesson then level for EQ OE PT EL AZ PU RO SD BX ES PY.
- Sky test run 7 on this code: FAILS 0, OKS 15. Then a fresh re-score of "something new" (and the rest). When GAMES-SKY-7 arrives: check each, add to art/ with catalog rows, point CHPIC c1-c11 at game-sky-pay-<ch>, look at 1366 and 390, ask a re-score of story.
