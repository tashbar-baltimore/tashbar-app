# G-CASE: The Case Files upgrade (MONDAY section 2) — HANDOFF

**MEIR 2026-12-22 19:40-19:52 ET: QUALITY OVER THE DATE** (posted by COORD).
- **Games** go ABOVE Midbar Dash: real action that answers at once; routes and goals that change; age-fit humor, danger and suspense; boosts, rewards and unlocks; varied chizuk; good sound; quick decisions that need the skill; replay across levels. Never a quiz in a new skin.
- **Art:** Dot's original ChatGPT art only; one cinematic world per game; a real scene for every lesson. No stock stand-in without a specific art order. Place the art already delivered (`docs/art-orders`, READY TO PLACE). Labels and answer inputs stay clear over the art.
- **Speed:** adaptive quality; a steady 30+ frames a second on the weakest real Chromebook (aim for 45+). A simulated run is reported separately and is not that test.
- Never clear mediocre work to raise a count. Show an exact playable before and after. Build shared systems with the game's owner; no broad rewrite, no duplicate claim.

| Field | Value |
|---|---|
| Seat / session | G-CASE / session_01BjE2Dd2td9DSo8foH29uof (claimed 2026-12-22 13:58 UTC) |
| Lock branch | `claude/claim-g-case` |
| Work branch | `claude/epic-knuth-vdui4r` (based on `claude/v2-all` 31cbe02a1) |
| HoS ask, his words | "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk." |
| Files I own | `v2/app/games/case/` (game.js, world.js, case.css), `v2/tests/case.js` |
| Not mine | `stage/stage.js` (CHIZUK), `stage/gfx-kit.js` (GFX-KIT), `stage/game-kit.js` |

## Done (2026-12-22)
1. **Graphics (REV3 scored 2: the 8 GAME-E4-4 pictures were in `art/` but unused).** Now used:
   - Post Office, Herald, Town Hall, Print Shop wear their painted fronts (`world.js` `hall(..., front)`; the hall is as tall as the 3:2 painting; the code door/windows and the plain paper-stack boxes are gone). The post and Herald signs ride on the roof edge.
   - Opening scenes 2 and 3 are the dusk street and square (`game-e4-story-street/-square`; Reb Tzvi and the boys are painted in, so no cut-outs on top). Payoffs on those backdrops add only people who are NOT painted in (never one person twice).
   - Chapter 7 payoff: the painted Lantern Bridge (`game-e4-bridge`, Reb Ephraim on it) + the boys.
   - The case board is the painted cork board (`game-e4-caseboard`, `case.css .cf-board`).
2. **Suspense + movement: THE RUNAWAY NOTE.** In the big clue (last 3 notes) the wind snatches Reb Tzvi's note; it tumbles down the street ahead. Each right answer closes the gap; a miss is a funny gust (it lifts higher and further; nothing lost); the last right answer catches it: it swoops in front of him, spins, sparks and fireworks. No timer: it moves only when he answers. Calm: smaller wobble, the kit cuts particles. (`world.js` `chase/chaseTo/gust/chaseTick`; `game.js` next/right/miss.)
3. **Humor:** Reb Tzvi's chase lines rotate (start / gust / closer / caught), warm, never about a wrong answer (`CHASE` in game.js). Not in chapter tests (their strip shows the pins).
4. **Victories:** GFX-kit fireworks (shared pooled particles, `gfx-kit.js fx`) at every streak name (3, 5, 8, 12, 16 in a row), at each case note, at the catch, and on a won run.
5. **Chizuk:** `STAGE.right(el, { what })` names what he found: the mistake / a clean note / the missing mark / the right word / the right spelling / the right order / every one.
6. **Test** `v2/tests/case.js`: the M1 and S1 full runs now also check the chase closes and catches, and that praise names what he found.

## Checks
- 2026-12-22 ~14:15 UTC: `node v2/tests/case.js` 28 ok, 0 FAIL (new: chase 7.0 > 5.0 > 3.1 then caught, at 1366 M1 and 390 S1; praise named "You found a clean note!"). Bug the new check caught and fixed: a zoomed last answer ended the run before the 0.9 s catch finished.
- `node v2/tests/case.js` (about 8 minutes: full runs at 1366 and 390).
- Look: `V2_OUT=<dir> node v2/build.js`, serve `<dir>`, open `/games/case/index.html?lv=M1`; answer 17 to reach the big clue.
- Simulated only (headless SwiftShader); **no real Chromebook FPS yet** (Dot).

## REV4 (fresh subagent review, `docs/v2-all/reviews/case-files-rev4.md`, 9a6ed7b1a)
- Scores: story 4, suspense 4, movement 4, **graphics 2**, feel 4, mistakes 4, new 4, progress 4, sound 4 (not heard), skill 4; 11a-f all 4; words 3; G8 look 3, correct 4, excite 4, fun 4, feel 4. 36 keys read, 0 wrong.
- **MUST 1 fixed:** chapter 7's street end now shows the painted Lantern Bridge (`game-e4-bridge`) as a feathered backdrop beyond the river (`world.js` PLACES.c7, `feather()`), seen at 1366 and 390.
- **MUST 2 fixed:** the desk sits above the cast pictures (`.cf-run` z-index 2); the boys' hand no longer covers How to do it / Next.
- SHOULD done: note back no longer a red slab (front side only, the flutter never turns it past edge-on); end card says "Level passed: <name>." (no "?: done"); case-board cards are slightly see-through with a margin so the cork shows; this handoff moved out of the served game folder; the c1 "notes read" payoff is the dusk street (was the sunny noon market); `?calm=1` now calms the chase wobble too.
- SHOULD left: a Reb Tzvi cut-out that matches the painted one (art order); confetti over words at 390 at the catch (shared stage burst); "19 on the Lantern row" (shared stage).

## After REV4 (2026-12-22 ~15:10 UTC)
- Witnesses at every place up to Town Hall: c3 the men by the Herald (`game-harbour-men-group`), c4 a porter (`game-harbour-docker`), library cut-outs of unnamed townsmen (no other game's named cast); each line only teases its chapter's clue. On a wide screen a witness now steps out farther up the street and bigger, so he stands above the desk (before, the c1/c2 witnesses walked in behind it at 1366). c5 still has none (nothing unnamed left in the library that fits).

## MEASURE (2026-12-22 ~15:20 UTC)
- Each run logs on the device (never shown to him): answer pace (median), idle seconds (gaps over 8 s), replays of that level, fps and the GFX meter report: `__case.log()` (last 12 runs), `P.log` in localStorage `case2`. case.js checks it: 30 ok, 0 FAIL.
- Simulated (headless software GL, not a Chromebook): M1 at 1366 median 2.6 s an answer, **12 fps**; S1 at 390 median 1.2 s, 38 fps. The 1366 rate under software GL is low: the real Chromebook check must confirm 30+ (world.js lowers pixel ratio and drops shadows after 2.5 s slow; if still low, cut FX shells in `W.fireworks` first). A/B on this container at 1366, same street idle: before G-CASE 3 fps, after 4 fps (software GL), so the upgrade adds no measurable cost.

## Choices that cannot be gamed (MONDAY 7, 2026-12-22 ~16:30 UTC)
- Before: `item(lv,i)` shuffled tiles with a seed from the note alone, so every play showed one fixed order (P1 last 9/12, G335 middle 7/8).
- Now: `item(lv, i, deal)`; game.js draws `R.deal` per run (retry of a missed note `deal+2`, sister note `deal+1`); no deal = old order (tools).
- Proof: 4,000 dealt runs a level: right tile 32-35% in each spot, best tap habit passes at most 0.03% (scratch sim); `case.js` 'Case dealing' runs 300 a level.
- Left as is (content, not dealing): in G411 the right tile is the longest in 7 of 10 notes; with dealt runs that habit still never passes.

## Chazara over days (MONDAY 8, 2026-12-22 ~16:45 UTC)
- `finish()` stamps today's day number on every level the run held (`P.when`); the 4 review notes in a run are drawn from passed levels with weight
  1 + misses x3 + days away (1 day +1, 3 days +3, 14 days +6; never stamped counts as 3 days). An old skill comes back inside a fast run, not as a lesson screen.
- `case.js` checks the stamp and the weights (6/3/1/0 for 20/4/1/0 days away).

## c5 witness (16:45 UTC)
- `WITNESS.c5` = `game-e5-workers` (Builders' Yard stone workers, unnamed, shared library), line "We saw a man with a big key!" (matches the c5 clue: someone has a key). Looked at 1366 and 390.

## Keyboard (16:55 UTC)
- game.js keydown: letters/Backspace in type notes, 1-9 for stamps (pick/fix) and order parts, Enter sends. Proof: scratch key.js, 8 of 8 right by keys. case.js now checks it (34 ok 0 FAIL).

## Exact next step
1. A fresh review (not this session) of the chase, fronts and fireworks at 1366 and 390 (REV4 in the old card); then fix what it sends back.
2. Done after the G-CASE reviews (case-gcase-rev1/rev2: no MUST, 0 wrong): the strip no longer reads "Clues 0 of 7" through his first street ("<place> · first clue here"). Then: a c5 witness (needs a cut-out order); the shared stage's confetti over the words at 390 on the catch (stage owner).
