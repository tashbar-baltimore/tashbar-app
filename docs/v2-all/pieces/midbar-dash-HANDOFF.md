# HANDOFF: Midbar Dash, seat GAME5 (PROMPT-V6)

Seat GAME5, session_011aBuQqkM8mkJz2PV7gqw6a, from 2026-12-17 04:45 UTC. Older history: `v2/games-src/midbar-dash/HANDOFF.md` and the card `midbar-dash.md`.
Work list: GDIR's review `docs/v2-all/reviews/midbar-dash-great.md` (scores 4 3 4 4 3 2 4 4 3 4, fails rule 13), in its order.

## Done
1. **Rule 13 (2026-12-17):** Andika everywhere: the page (`src/index.html` body and `.m3-pop`), every canvas word (play.js `LAT`), loaded before the run starts (main.js fonts), the host page's preview label. Files copied into the game's `vendor/` by build.js (the frame is sealed, so it cannot read /lib/fonts). Looked at 1366 and 390: round a and g on the title, cards, buttons.
2. **Mistakes (GDIR change 2, 2026-12-17):** a wrong door is a sandy dead end: sand pours out of the doorway after him (play.js wrongPending), he is thrown back and sprawls in a puff of sand (already there), rings of light pulse out of the right door until he runs through it (play.js doorsTick, d.hint). No card: one short line at the bottom, "That is ג." (or "Run to the glowing door!" for word doors), and a quiet "How to do it" that opens the old card only if he asks (main.js missShow, missHide, data-m3="howopen"). The guide says the tip aloud. The run goes on by itself. Played at 1366 and 390 (auto plan WRW...): miss seen, run resumes, through the right door, line gone; no page errors.

3. **Suspense (GDIR change 3, 2026-12-17):** the storm builds on screen as its meter fills: the sky darkens to dust, a warm haze thickens, short sand streaks blow across (scene.js final pass, uniform uHaze = R.storm; play.js sets it; off in calm mode). Each right door already lowers R.storm, so the sky clears. Looked at storm 0.1, 0.5, 0.9 at 1366 and 0.9 at 390: doors and their letters stay readable.
4. **Sound (GDIR change 4, 2026-12-17):** recorded music from the library: W1 and W5 game-music-city, W2 mus-rock-board, W3 game-music-play, W4 mus-gameshow-board, W6 and calm runs game-music-kingdom, the Great Gate game-music-boss (audio.js REC, recStart, boss; main.js phase change). A whoosh (sfx-whoosh-2) through a right door, a thunk (sfx-thunk) on a wrong one, game-jingle-start at the run start, game-jingle-chapter at the end. The frame asks for them at boot (`clips`); the host page fetches them from /sounds/ (index.html SOUNDS, which also makes the 2.0 build copy them). The code tune plays only until a recording arrives. Checked: all 11 arrive, W1 run plays game-music-city, no errors (not heard: the test browser has no speakers).
5. **Stand-ins, textures (RULES 17, 2026-12-17):** library textures replace the code ones as soon as they arrive (scene.js realTextures, groundTex; main.js TEXPICS asked with the basic pictures; data.js ART; build.js ships game-tex-*): walls game-tex-sandstone (also its bump), wood and dark wood game-tex-planks, water game-tex-water, gorge rock game-tex-canyon, rope game-tex-rope, the ground game-tex-sand tinted to each world's sand colour. The code ones stay only as a fallback while loading. Looked at W1.1, W2.1, W3.1, W5.1 at 1366: no errors.
6. **Rule 12 (NEVER BEND, 2026-12-17):** no counting gate has only 2 doors. (a) A sort with 2 groups (136 of 166 rule items, Worlds 4-5) is a double gate: a second word from the same sort on the next wall, with its own sign; the find card and the guide switch to it once he is through the first wall; it counts as right only when both are right (learn.js gate: g.partner, g.parts with a prompt each; main.js makeWall prompt per part, right(), sayDoors). (b) Calm runs and the easier gate after misses now use 3 doors too (learn.js n = 3). (c) A gate that would have under 3 doors (Patach in W2.2, only 2 nekudos known) is skipped and practiced inside its syllables, as Kometz already was (learn.js next, bad). Builds keep 2-3 pieces a step (he builds the answer). Checked with a simulation of every level, 6 runs each, plain and calm: kinds hear:3, name:3, mean:3, rule:3, rule double 2-2, builds; no 2-door gate left. Played W4.1 at 1366: sign and card match on both walls, no errors.
   Known: a miss on the second word shows the first word's "How to do it" card (only if he taps it); the answer is recorded for the first word.
7. **Stand-ins, props (RULES 17, 2026-12-17):** library pictures stand in the world (scene.js picMesh, rockPick, PIC): the rock he jumps is his world's own rock picture (rolling in the dunes); the chests are the dash-treasure chest; Zeidy's lantern (W4 finale) and the lamp he carries are the dash-treasure brass lantern, on a rock picture; the W5 water jars are the clay jar from dash-props-camp; the spring's big rock is the world's rock picture. The shapes stay only while a picture has not arrived. Test hooks MD3.rockHere(lane), MD3.chestsHere(). Looked at W1.1 (rock, chests), W4 lantern finale, W5 water finale at 1366: no errors.

## Taken over 2026-12-17 08:55 UTC by session_01BjtXCQeS2g9USVTr34LuPN (GAME5 quiet since 05:12; this session also holds 2G, whose two reviews wait)
10. **DASH-GDIR-1 review fixes (2L0's `docs/v2-gallery/reviews/midbar-dash-gdir-1-2l0.json`), 2026-12-17:**
   (1) RULES 17, the runner: Order 9 is in. The boy runs on the 16-frame stride (`dash-run16-<boy>`), leans into a lane change with the real turning views (`dash-turn-<boy>`: 6 frames left, 6 right), and every moment uses the action poses (`dash-act-<boy>`: slides through sand (pose 1), knocked back by a wall (2), sits up dazed rubbing his head (3), gets up (4), lands knees bent (16), cheers on the title and the end (10), jumps for joy at the finish (11)). His freed friends run on the 16-frame stride; a cheering friend in the moments is pose 10. play.js N9/G9: 256 px cells, the tallest boy 210 px (Tzvi stays smaller, as drawn), feet 18 px above the cell bottom. The old order-2 sheets stay only as a fallback while the new ones load. **The capsule boy (codeBoy) is gone:** while his pictures are still coming he is not shown, and he steps in when they arrive (setRunner waits for them).
   (2) MISTAKES 10: every emoji is out of the game (56): door groups show their words only (RULE_ICON empty, the emoji-font branch removed from doorCanvas), world badges are the world's picture or nothing (WICON empty), pops, banners, pills and title buttons are words only, stars are words ("2 stars", "No stars yet"), the sign of a listen gate says "Listen!", the sound button is a drawn speaker (SVG, like the kit's icons).
   Looked at 1366x768 and 390x844: title (Ari cheering), the run from behind, a lane change left and right (side views), a wrong door (he sits up rubbing his head, "That is ג."), no errors. There is no Midbar Dash test file in v2/tests; the play script is in this session's scratchpad (it follows "How to check" below).
   Re-review asked: DASH-GDIR-1-FIX in LANES.md.
   Open: on the phone, during the close-in on the doors (change 8) the boy is below the bottom edge (he is seen again after the wall); GDIR may want him kept in view. Zeidy's 4 new poses (`dash-act-zeidy`) are in art/ but the camp still uses the order-2 Zeidy.

## Next (exact)
0. When DASH-GDIR-1-FIX comes back: fix every point; then GDIR re-scores Graphics. While it waits: 5c below (library first), then Zeidy's new poses in the camp.
5c. Stand-ins left (search the library; else one kit order, model `docs/art-orders/GAME-E5-3.md`): the bridge's lantern posts (scene.js ~372, instanced cylinders + glowing boxes; the library has a lantern post in dash-props-bridge), the cave mouth and the rolling boulder of the boulder moment (moments.js ~37, lumpy), the Great Gate pieces drawn as boxes when no gate picture (moments.js ~68-76, 145-147), code rockMat rocks elsewhere in moments.
8. **Feel (GDIR change 5, 2026-12-17):** measured at 390 (MD3.doorPx): before, doors were 15-33 px until 1.8 s before the wall; now the phone close-in starts earlier (play.js zk: from 4.0 s to 3.0 s of travel), doors 92-115 px from about 2.3 s before. 1366 unchanged (52-100 px in the last 1.5 s).
9. **Review asked 2026-12-17:** DASH-GDIR-1 in the LANES.md review queue. Self-score: 4 4 4 4 4 4 4 4 4 4 (feel not measured on a Chromebook).

While DASH-GDIR-1 waits (review gate: no new game step): the stand-ins in 5c that the library can cover (bridge lantern posts from dash-props-bridge), then review the oldest batch I did not build, then bring in pictures that came back.

## Stand-ins (RULES 17: code-drawn, to be replaced)
| What | Where in code | Picture to use |
|---|---|---|
| DONE 2026-12-17: Stone of the door walls (and its bump) | scene.js stoneCanvas -> T.wallMat, T.gildMat | library `game-tex-sandstone` (or `goldstone`) |
| DONE: Wood of planks, posts, doors' frames | scene.js woodCanvas -> T.woodMat; T.darkWood (plain colour) | library `game-tex-planks`; dark wood: `game-tex-bark` or planks tinted |
| DONE: Water (pools, springs) | scene.js rippleCanvas -> T.waterMat | library `game-tex-water` |
| DONE: Gorge rock | scene.js rockCanvas -> T.rockTex | library `game-tex-canyon` |
| DONE: Sand ground | scene.js sandCanvas (per world colour) | library `game-tex-sand` |
| DONE: Rope of the bridge | T.rope (plain colour) | library `game-tex-rope` |
| Sky when no picture | scene.js skyCanvas (fallback only; worlds have sky pictures) | keep as fallback |
| DONE 2026-12-17 except bridge lantern posts, cave mouth, boulder: Lanterns (box + cone + ring), the chest (boxes), the water jar (lathe), the cave mouth, rocks and boulder (lumpy shapes) | moments.js 24, 37, 157-164; play.js 154-166 | library first (search: lantern, chest, jar, rock); else the game's kit order |
| DONE 2026-12-17: A boy built from capsules | removed | Order 9 runners |
| Waterfall streaks, glows, sparks, rings, puffs | scene.js fallCanvas, T.spark/glow/ring/puff/mist | light and effects: allowed |

## Decided, and why
- Font files are copied into the game (not linked) because play.html runs in a sealed frame.
- The miss line is one line plus a quiet button (rule 15: at most one short line); the full "How to do it" card stays reachable, because the meet card's teaching is still worth having when he asks.

## How to check
- `cd v2/games-src/midbar-dash && npm install --ignore-scripts` once; `node v2/games-src/midbar-dash/build.js`; `V2_OUT=<dir> node v2/build.js`; serve `<dir>` with `Access-Control-Allow-Origin: *`.
- Playwright: open `/games/midbar-dash/`, take the `play.html` frame, `MD3.auto(true,'WRWRRR')`, click Play, click every `.tlk-main` until `MD3.R.on && !MD3.R.paused`; watch `#miss` and `MD3.P.fall`.

## 2026-12-17 15:45 UTC: session_01AAtYykRynEqGXKBtwsjiqS holds GAME5 (PROMPT-V6; also REV4; GAME5 quiet since 09:00)
- REV5's DASH-GDIR-1-FIX notes fixed (`reviews/midbar-dash-gdir-1-fix-rev5.json`):
  - title cards and the Run-end friend picture: main.js cheerImg crops move 10 of `dash-act-<id>` (Order 9), never `dash-moves`;
  - every boy's act sheet loads before the title (basicPics), so the friend cheering at the Great Gate is Order 9; play.js cheerSprite has no dash-moves fallback any more (returns null);
  - 390: the picked pill says 'Picked' (was 'YOUR RUNN' clipped); the title card leaves 68 px for the sound button (it sat over Calm run); the miss bar's line wraps and How to do it stays on one line (it was 4 lines).
- Not reproduced: 'boy cut at the left edge in the door close-in' (a 390 run, 40 frames, 2 misses: the boy stays in frame). The right door's word ('Gimmel') is cut at the screen edge in one door view at 390: small, left.
- Looked at 1366 and 390 (scale 1): the title, a run with 2 misses. No page errors. (No v2/tests file for this game: my look script builds v2, serves it, MD3.auto(true,'WRWRRR'), shoots every 0.7 s.)
- Self-score (GDIR 16:25 was 4 3 4 4 3 4 4 4 3 4): unchanged by this fix; weakest: sound 3, suspense 3, feel 3.
- RE-REVIEW asked: DASH-GDIR-1-FIX2 (not by REV5's writer if it can be helped; never by me).
- NEXT (exact): GDIR's next change: recorded music from `art/sounds/` (search the catalog: mus-*), through GKIT.music if it fits the sealed play.html frame; then suspense.

## 2026-12-18 19:40 UTC: session_01RHWB483mkBjRKNyHvbWJFX holds GAME5 (GAME5 quiet since 2026-12-17 14:20; claim `claude/claim-v2-midbar-dash`)
- DASH-GDIR-1-FIX2 PASSED (REV3 17:20). The "NEXT: recorded music" above was already done (92f8049e8, 04:55): checked in a real run at 1366 and 390, the world's recorded loop plays (`MD3.AU.recName` game-music-city, code tune off), all 6 loops load (200), 0 errors. GDIR's 16:25 "sound 3: music made in code" is out of date: re-score asked.
- DONE, suspense (GDIR change 2: "the storm closes in during the last gates of each run"): with good play right doors kept the storm near 0, so a strong boy never saw it build. Now over the last 30% of gates of every run of 8+ (not daily, not the Gold Rush or the Great Gate, not during the big moment) the storm's look and wind rise to a floor right doors cannot clear (0.35 to 0.8), with one line "The storm is closing in! Run for the camp!" and a rumble; it clears at the camp. On a level he has passed before it also presses for real (the meter cannot fall below 0.2-0.5); on a level he is still learning it is only the look, never a timer (GREAT-GAMES 2). Code: `src/main.js` runTick (R.stormLook, RC.passed, RC.closeSaid), `src/play.js` (uStorm/uHaze read R.stormLook); built `v2/app/games/midbar-dash/game.js`.
- Looked at 390 in a whole run, every door right: storm look 0.43, 0.55, 0.68 at gates 9-11 of 12, dust and blowing sand at the edges, path and doors clear; the line plays; 0 errors.
- EXACT NEXT STEP: GDIR re-score (LANES row DASH-GDIR-2). Then GDIR's change 3, the Great Gate as a boss run that looks different; and 5c's stand-ins (bridge lantern posts from `dash-props-bridge`, cave mouth, boulder).
