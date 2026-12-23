# Case Files REV4, fresh review, 2026-12-22

**Version:** 6d358442a (branch claude/epic-knuth-vdui4r), built with `V2_OUT=<scratch> node v2/build.js`, served by a small node server, played in headless Chromium.
**Reviewer:** fresh subagent of G-CASE session, did not build it. No game file was changed; this file is the only edit.
**How:** Chromium, software GL, deviceScaleFactor 1, speech not heard, fps not judged. Answers sent through `__case.send` for most notes; real button clicks for the miss in the S1 runs.

**Played:**
- 1366x768: whole M1 run (20 notes): 17 right, then the big clue: the wind takes the note, one miss (a gust), Again, "One more like it", the catch, the payoff picture, end card with 3 stars.
- 390x844: the same M1 run with one miss in the big clue, then the catch.
- 1366: whole S1 run (c2, Post Office) with a real wrong stamp click in the big clue; the same with reduced motion (Calm).
- 1366: the opening for a new boy (3 paintings, scenes 2 and 3 are the new dusk street and square).
- 1366 and 390: street ends for c2, c3, c4, c5, c7 (`W.setChapter`, `W.light(20)`, `W.shot('end')`); the case board (`__case.board()`).
- No page errors in any run.

**Not played:** chapter tests, C1/E1/Z1, the finale, lesson handoff (`?skill=`), a wrong-on-purpose run of 10 misses.

**Bank check (node):** 36 notes read by hand across M2, C1, G303, G436, G545, G639, Z1, P1, X1, E1, W1, S1 (3 each). Every key is right. REV3 MUST 1 (W2 two right answers) is fixed: W2 multi notes are now all "very + word" (W2:20-25). REV3 MUST 2 is fixed: `teachFor` (game.js:435) gives M3, X1 and `type` notes their own spelling steps.

## What changed, judged
| Change | What a boy sees |
|---|---|
| 1. Painted hall fronts c2-c5, cork board, dusk openings, c7 payoff bridge | Post Office, Herald, Town Hall, Print Shop fronts are painted and read at a glance (big step up). Their roofs are still plain code boxes on top, and the houses around them are code boxes with plain white windows on flat green ground. **The c7 street end is still a code bridge** (a flat ramp with ball lamps on green). The cork board is painted, but the 7 translucent beige cards cover almost all of it, so it reads as "cards", not "a case board with pinned clues". Dusk openings are lovely. |
| 2. The runaway note | Works and is the best new thing: the note is lifted off, tumbles ahead, each right answer pulls it closer, a miss puffs it away with smoke, the last right answer swoops it in big in front of the hall with sparks. It moves only when he answers (no timer). At 390 it reads well. Weak spots: in the gust frame the note's back shows as an orange-red slab (does not read as paper); at the catch the confetti falls over the note words at 390. The note cannot be lost, so it is motion more than stakes. |
| 3. Chase humor | Warm and short: "Whoa! The wind wants to read it first!", "Up it goes! That note flies better than a pigeon." The wind is the joke, never the boy. Good. |
| 4. Fireworks | At streak names, case notes, the catch and a won run. Not too bright; behind the HUD; Calm (reduced motion) cuts them to a few. |
| 5. Praise names what he found | Seen "Now you've got it!" and "That's it, you figured it out!" in my runs; the "You found ..." line comes about 60% of the time by design (stage.js:256). Fine. |

## Table A: GREAT-GAMES ingredients 1-10
| # | Ingredient | Score | What a boy sees / the one change for a score under 4 |
|---|---|---|---|
| 1 | Story | 4 | Dusk opening, a clue per place, a story beat inside each run (the note blows away and he gets it back). Reb Tzvi in the paintings (black hat, glasses, long coat) is not the Reb Tzvi beside the desk (apron, no hat): see SHOULD 1. |
| 2 | Suspense | 4 | The big clue now builds: darker street, the note running away, "Almost in reach!". The note can never get away, so it is suspense of motion more than risk; the chapter test keeps the real stakes. |
| 3 | Movement | 4 | The chase, gusts, sparks, fireworks, walkers that speed up, hosts that hop on right and shake on wrong. The cast in the street itself is still small and far. |
| 4 | Graphics | 2 | Big step up (painted halls, cork board, dusk openings, painted bridge payoff), but code still draws buildings and props a boy looks at every run: the c7 street-end bridge (flat ramp, ball lamps, flat green), plain code roofs on the painted fronts, code side houses with white windows. GREAT-GAMES 4 caps a code-drawn building or prop at 2. **Change:** world.js c7 street end: stand the painted `game-e4-bridge` on a plane as the halls do (and drop the code ramp); give the hall roofs and side houses a painted texture or hide them behind the fronts. |
| 5 | Feel | 4 | Instant thud, word turns green, zoom and trick names, fireworks on streaks. |
| 6 | Mistakes | 4 | His wrong stamp struck, the fix glows, one line, the streak goes to 0, Again 2 later and one more like it; the gust is short and quieter than the catch. Wrong-on-purpose test not run. |
| 7 | Something new | 4 | Each chapter end now looks different (the 4 painted fronts); the chase is a new twist in every run's last stretch. |
| 8 | Progress | 4 | Lantern row, case notes, clue pins, stars, the cork board. |
| 9 | Sound | 4 | Not heard; whoosh, page, fizzle and tension music named in the code. |
| 10 | Skill | 4 | Every move (and every step of the chase) is finding and fixing the mistake. |

## Table B: ingredient 11 "It teaches"
| Point | Score | Why / the one change for a score under 4 |
|---|---|---|
| (a) a lesson's level practices that lesson's skill | 4 | Not re-played this time; unchanged since REV3 (G303 for MECH.L03.01). |
| (b) no passing by fast taps or guesses | 4 | Each chase step needs a right answer; a miss pushes the note away and adds Again + one more like it. |
| (c) a wrong answer shows why in one plain line | 4 | Seen at 1366 and 390: "Because ... what happened? It does not finish. Not yet a whole thought." |
| (d) the same mistake twice sends him back to the teaching | 4 | REV3 gap fixed: spelling levels and `type` notes use their own steps (game.js:435). |
| (e) the levels climb | 4 | Unchanged. Play on from a lesson still opens the next lesson's level even if he has not had it (REV3 SHOULD 3). |
| (f) earlier skills come back | 4 | Unchanged: review notes in each run, tests and Z1 mix. |
| Words (weak Grade 2-3 reader) | 3 | Chase lines are short and clear. Still: the end card says "Whole thought or not yet?: done." (a "?:" in a punctuation game, game.js:477) and "19 on the Lantern row". **Change:** SHOULD 4. |

## Table C (G8)
| Point | Score | Why |
|---|---|---|
| Look | 3 | Painted fronts and dusk openings are a real lift; code roofs, code side houses, the code c7 bridge end, a cork board hidden by cards, and a sunny noon payoff after c1. **Change:** MUST 1, SHOULD 5. |
| Correctness | 4 | 36 keys read, all right; REV3 two-answer notes fixed. |
| Excitement | 4 | The runaway note gives every run a final sprint with a payoff; the catch is satisfying. |
| Fun | 4 | Quick, warm jokes, fireworks on streaks. |
| Feel | 4 | Instant and clear at both sizes. |

## MUST FIX
1. **Graphics 2 (code-drawn building/prop):** world.js c7 street end is still a code bridge (flat ramp, ball lamps, green ground): stand the painted `game-e4-bridge` there as a plane, like the hall fronts; and hide or texture the plain code roofs over the painted fronts (c2-c5).
2. **The boys cut-out paints over the desk at 1366:** Avi's pointing hand covers the corner of "How to do it" and his body overlaps the right end of the desk and the "Next" button (screenshot after the gust, 1366x768). case.css:122-123: put `.cf-host` under the desk (the desk panel above it in z-order) or move the right host out past the desk edge (the desk is about 980 wide at 1366, the host starts at `calc(50% - 700px)` from the right).

## SHOULD FIX (top first)
1. **Cast rule (f):** the street cut-out `game-e4-reb-tzvi` (apron, rolled sleeves, no hat, no glasses) is not the Reb Tzvi of every story painting (black hat, round glasses, long dark coat): order a cut-out of the painted Reb Tzvi (docs/art-orders, from the HoS image account) and use it as `PIC.tzvi`.
2. **The note's back reads as an orange-red slab** while it spins in a gust (1366, M1 and S1): world.js chase note: double-sided paper material so it always reads as a note.
3. **Confetti over the note words** at the catch (390, last big-clue note): keep the catch fireworks above the desk line, or behind the paper.
4. **Words:** game.js:477 "Whole thought or not yet?: done." -> "Done: Whole thought or not yet?" (or a level name without "?"); end card "19 on the Lantern row" -> "19 lanterns lit".
5. **c1 payoff is still a sunny noon market** (game.js:109 `PAY.c1 = 'market'`) on a dusk game: use the dusk street like c2.
6. **Cork board:** make the 7 cards smaller paper notes pinned on the cork (pin, slight tilt, cork showing between), case.css `.cf-board` cards, so it reads as a case board.
7. **Calm:** `?calm=1` does nothing in Case Files; only the OS reduced-motion setting (or `GKIT.still(true)`) calms it. If the app's Calm switch is `GKIT.still`, fine; otherwise read the app's Calm setting.
8. **Build ships the handoff:** `v2/app/games/case/G-CASE-HANDOFF.md` is copied to the live site (`/games/case/G-CASE-HANDOFF.md`): move it out of `v2/app/` or have the build skip `.md`.
9. REV3 leftovers not re-checked: sister note = same note in 20-note lesson levels; Play on opens an unlearned lesson's level; cold end card "2 of 10 right"; G338 "The Box We Hid It In"; "the Shoshana" (G514).
