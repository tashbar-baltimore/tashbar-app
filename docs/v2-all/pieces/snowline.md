# Piece: Snowline 2.0 (phonics game, Grades 2-3 sound rungs; row G-E2)

> **RULES 17 (HoS 2026-12-17): every picture in this game is a real picture: our art library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects. List every code-drawn stand-in in the HANDOFF and replace it.**
>
> **RULES 16 (HoS 2026-12-17): this game must be a great game.** It scores 4+ on every ingredient of `docs/v2-all/GREAT-GAMES.md` (story, suspense and a finale, movement, painted graphics, feel, dramatic mistakes, something new, progress, sound and music, the skill as the action). Score it before each review; lift the weakest first.


- **What the HoS asked, in his words (2026-12-15):** "It should be rebuilt with a whole nother level of excitement, of function, of graphics, of upgrades, of purpose ... It should be immersive. It should be real. It should be comparable to something that you would buy." "Games need to be made to be part two of every core skill and complement and review and reinforce."
- **Code:** `v2/app/games/snowline/` (`index.html`, `game.js` the game, `world.js` the 3D slope, `bank.js` the levels and THE JUDGE, `help.js` the lesson's words, `snow.css`). 2.0's own copies of three.js, `GLTFLoader.js`, `BufferGeometryUtils.js` in `v2/app/lib/`. Test: `node v2/tests/snowline.js`. Work branch: `claude/v2-snowline`; handoff `docs/v2-all/pieces/snowline-HANDOFF.md`. The 1.0 game (`src/GameSnow*.js|html`, branch `claude/work-game-G-E2-1`) stays exactly as it is.
- **Open it:** `/games/snowline/` in the 2.0 app (board: Reading → Phonics → games).
- **Status:** DRAFT, not reviewed. Fresh review 1 (2026-12-15) scored it 2/3/2/2/3/3/2/3/1 (`docs/v2-all/reviews/snowline.md`): not ready. Its freeze, wrong sound lines, missing level rules, letter-name speech, endless re-asks and small buttons are fixed the same day; excitement and feel (points 3-4) are the next work. A second fresh review comes after that. G6 (5-minute random tapping, CPU 4x) not yet run.
- **Shared core it uses:** the lesson stage `v2/app/stage/stage.js`/`stage.css` (money as PREVIEW, streak, sparks, coin, stars, the voice, the gold button). The world is the game's own (each game is its own place).

## Comparable to a game you would buy (G0)
Feel and polish we measure it against (never copied: no characters, art, levels or look): the downhill flow of a good snowboarding or skiing game for kids (speed you feel, carving, spray, a tuck), the slope-by-slope map and kept gear of a good kids' adventure game, the "one more run" of an endless runner. What ours matches today: a real 3D valley with snowy pines, granite, far peaks in haze, falling snow, his own tracks, a painted boy carving left and right with spray; 12 slopes, each its own place and light (morning, forest, ridge, frozen lake, glacier gold, fence line, moguls, night bowl with lanterns, icefall dusk, high traverse with a drop, cornice, sunset descent); a tuck for speed after 5 clean gates; a race run (boss) per slope; gear he keeps and that changes the game (lanterns, racing wax, gold poles, the patrol horn, the season's cup); Pinewood Hollow's windows light up as he marks slopes. Not yet matched: recorded sounds and voice (code-made sounds and the browser voice stand in), a moving 3D skier (the painted cut-out turns with three poses), animated sleds climbing his line in 3D.

## Part two of every core skill (G00): coverage
One level per sound rung, in ladder order (68 levels, 1,475 items; 1.0's reviewed answer keys, unchanged).
- **Complements:** the prompt, the WHY after a miss and "How to do it" are the lesson's own words and steps (`help.js`; 1.0's line-edited text).
- **Reviews:** 4 of every 20 gates come from slopes he already marked, the weakest (most missed) more often.
- **Reinforces:** a miss shows the gate he skied crossed out beside the right one, the sounds under its letters where they are sure, and the level's own rule as "Remember"; the same gate comes back 2 gates later, then a new gate of the same level 7 gates later (at most two).

| Slope | Levels | Core skills (rungs) | Its 2.0 lesson |
|---|---|---|---|
| 1 First Tracks | A1-A4 | READ.PA.L02.01-02, READ.PHON.L02.22 ... | none in 2.0 yet |
| 2-8 | B1-H4 | the Grade 2 sound rungs, READ.PA and READ.PHON L02 | none in 2.0 yet |
| 9-12 | I1-L7 | the Grade 3 sound rungs, READ.PHON L03 | none in 2.0 yet |
(Full list: `SNOWBANK.levels` in `bank.js`: each level names its rung in `skill`.) **No 2.0 phonics lessons exist yet**, so every rung's part one is missing: the lessons are not ready until they are built.

## Checks
- `node v2/tests/snowline.js`: every level in order, every item's key among its gates, no two gates the same, every item has a prompt, a WHY and a How to do it; then the page played at 1366x768 and 390x844.
- Played as a boy (2026-12-15): 1366x768 full run with 2 misses, slopes 1, 3, 4, 8, 9, 12, the map; phone 390x844 opening, map and gates. Looked at every picture; fixed night boards, phone gate distance, map labels, stale timers. `node v2/tests/snowline.js`: 0 FAIL (bank, 24-gate run, phone).

## Open questions
- HOS QUESTION: Snowline's levels are the Grade 2-3 sound rungs. Should a Grade 4-8 boy who is weak in phonics (the placement says so) also get Snowline, or only Grades 2-3?
- Picture order SNOW2-PICS-1 RECEIVED and in (2026-12-15): far-mountain sky day/dusk/night on the slopes, Pinewood Hollow at dusk behind the map and end card. Sound order 1 (45 sounds) from 1.0 still pending.

## Request from seat BLEND (session_011aBuQsUyEB9yyCFTy1sAVr), 2026-12-16: the lesson handoff (DONE 2026-12-16 by the same session after taking over 1G)
- g2-words/ws1-ws15 name Snowline levels WS.G2.U01-U15 as their game half (`v2/app/games/half.js`), but Snowline never posts `'half-done'`, so the lesson cannot get him back to Done. Until it does, `HALF.games.snowline.back = false` and those lessons show "Snowline: Coming soon".
- To switch it on: with `?skill=<code>&from=lesson`, make the end card's gold button "Back to the lesson" and have it run `window.parent.postMessage('half-done', location.origin)` (copy `backToLesson()` from `games/case/game.js` 216 or `games/yard/game.js`). Then remove `back: false` in `half.js`; `node v2/tests/half.js` fails until both match.

## Review 2 (REV4, session_01BjE2DZ2iqoc2VZDc1hhDvv, 2026-12-16)
Verdict: Needs work. Scores: look 3, correctness 5, excitement 3, fun 3, feel 4. All 707 Word Study items are right (0 wrong); `node v2/tests/snowline.js` passes; no page errors at 1366 or 390; the steady glide and the mounds work. Full review: `docs/v2-gallery/reviews/snowline-rev2.json`.
The 3 changes that matter most:
1. A run that builds: each slope adds one thing that uses the skill at speed (a fork, a jump after a right gate, a race with the sled) and a slope challenge he must work for (slope 1's "3 in a row" is done by gate 3).
2. The look on the play screen: painted 3D pines and rocks, a skier that matches the world, bigger gate words far off.
3. A miss card that teaches: his gate crossed out beside the right one, the sound marked, the level's real rule as "Remember" (sort says "Ski the gate with that sound"); skier visible on a phone. Small: "best: 14" vs the chip's 11; WS14 "[we] work" lower case; WS1/WS3 examples.

## Re-review (SNOW-2-FIX, 2L, session_012aQwm39Dp3x5v1Hp8qA3vY, 2026-12-16): the fixes pass; look waits on art
File `docs/v2-gallery/reviews/snowline-2l.json`. Miss card, best count, word slips, Big air, the final stretch and the slope challenge all pass; a clean run beats the sled and pays $4.00 (right). Left:
1. The race clock runs on real time but the skier on frame time (capped at 0.05 s a frame): at 7.5 frames a second the sled always wins. Use the world's time.
2. The fit miss card says the sentence twice (title and line): keep one.
3. Look waits on SNOW2-PICS-2; meanwhile lift the skier on "Big air!" (he never leaves the snow in my pictures). Small: emojis in the hint and end card (MISTAKES 10); on a phone the skier rides half off the edge after an outer gate.

Fixed by 1G (2026-12-16, SNOW-2-FIX2): 1 race on world time (W.clock; test holds it still), 2 fit card sentence once with the word marked, 3 Big air lifts him over his shadow and a blue ramp; emojis gone; phone camera follows him once he has chosen. Look still waits on SNOW2-PICS-2.

## Re-review SNOW-2-FIX3 (2L, session_012aQwm39Dp3x5v1Hp8qA3vY, 2026-12-16): fixes pass; look waits on art
File `docs/v2-gallery/reviews/snowline-2l-fix3.json`. Race bar: two lanes, sled above and boy below, side by side at the start; Big air is one short line on a phone. Test 10 ok, 0 fail. Left: (1) the painted slope when SNOW2-PICS-2 arrives; (2) small: the 'Final stretch' label lies across both lanes, so at the finish the sled or boy rides over it: move it above the track or outside the lanes.

## WS7: the game half of Word Study (session_01BjtXCRejRF6GSzUycpfPpn, 2026-12-21): DONE
One level per Word Study lesson (Levels 2, 4-8; 149 levels, matched in half.js); the same mistake twice opens the teach card, and from a lesson "Learn it again" asks the lesson to teach again (half.js reteach); earlier units come back at 2 and 4 weeks; a challenge race per slope; rocks and snow drifts as obstacles; spelling-choice lessons (ance/ence, ou/ow, less/ness) are mostly spelling gates that differ only in the taught part. Six fresh reviews (`reviews/snowline-ws7-rev1..6.md`); review 6: all 4, no MUST. Open SMALLs: review 6 items 3-4. Next: Level 3 when WS3's lessons are listed.

