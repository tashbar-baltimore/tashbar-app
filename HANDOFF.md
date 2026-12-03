ROW: G-E4 · WORK BRANCH: claude/work-game-G-E4-1 · GATE REACHED: 1 passed; gate 2 in progress (the kit's 3D world is merged in from #1322; the street, lanterns and bridge are built; real people pictures ordered, not yet sent).

DONE
- Kit game checks (tests/lib/gamecheck.js, from #1322) pass for The Case Files at 1366 and 390 px: 27-31 answers a minute, reacts in 5 ms, every word, tile and block 48 px, a spoken line for every item. To get there: the check now plays the core's spot, multi and blocks inputs; the core draws letter blocks at 48/40 px (#1311) and big key tiles when a game sets keys: 'big' (claude/work-game-core-multi-1); Q1's tiles say Yes and No.
- 3D world (09:00): merged the kit (#1322, claude/work-game-G-KIT-2); Market Street etc. on TLStage: two rows of textured shops with roofs, doors and awnings, a paved road, 20 brass lanterns that light one per clue (halo + glow) while he walks on behind them, a sway and a flicker on a miss, the whole street on a won round; c7 the Lantern Bridge at night over water on stone piers. Looked at 1366 and 390 px (scratchpad shots, not stored).
- Gate 2 art director review 1 (12:00, fresh sonnet reviewer, 24 pictures of Market Street): 2 of 5. Fixed (12:30): real lanterns (iron post, brass base and cap, glowing glass, light pool), windows and shutters, cloth awnings and trees in cool tints (teal, sage, slate blue), the hall closing the street, finer road, Market Street in day light, phone camera looks up the street, level names cut to 29 letters so the phone chip fits. Left from that review: the people (ordered), shop goods and a tzedakah box in the world (no words), a bigger win moment; and for the CORE (not this game's to restyle): the card is see-through over the scene, the miss line "You typed x" is small, the card grows on a miss, the card and keys sit apart at 1366.
- Claimed G-E4 (lock claude/claim-game-G-E4) by https://claude.ai/code/session_01Ngf5sWsqHV7Ec58MQZg3ww
- Design page: docs/games/designs/G-E4.md (16 rungs, 21 levels, 7 chapters; revised after gate-1 review 1 REJECT)
- src/GameCase.js: GC_GAMES['case'], (chapter 1 grown to M1 40, M2 40, M3 40) chapter 1 Market Street (M1, M2, M3) chapter 2 The Post Office (S1, A1, A2) and chapter 3 The Herald (C1, Q1) chapter 4 Town Hall (U1, U2, K1, K2) chapter 5 The Print Shop (T1 titles as 'multi', T2, X1), chapter 6 The Records Room (E1, F1), chapter 7 The Lantern Bridge (W1, W2, P1, Z1): all 21 levels, 530 documents; all 7 chapters checked blind by fresh reviewers (ch 6-7: 3 key matches confirmed, 4 arguable items replaced); answers worked out from shown vs fixed document.
- tests/lib/gamecase.js server() (registered in tests/run.js): bank rules, ladder order, Clean ratio, no real-word misspellings, K-1 refused, $4.00 for 20 right. Passes.
- My Kingdom region 'hall' renamed The Case Files (games list stays empty until the page exists).
- src/GameCaseUI.html: the boy's page on the game core (spot for spot, letter blocks for type, tiles for fix and pick, the new 'multi' input for T1 titles); How to do it for every rung; why = the fixed line with the fix marked + the reason; a calm case board drawn in code (pins light per clue, large screens) until the kit's 3D world. Loaded in Photos.js and Speed.js; My Kingdom region 'hall' lists 'case'.
- tests/lib/gamecase.js page() (registered in tests/run.js): story with Reb Tzvi, a Market Street round (How to do it, a miss with why, 20 clues), the end card, and EVERY level plays in the staff preview at 1366 px. Passes with games, word tower and kingdom page tests.
- Core: 'multi' input on branch claude/work-game-core-multi-1 (on top of #1311; its own pull request once #1311 is live); #1311 also got the Check key spanning two blocks.
- Looked at it as a boy (1366 and 390 px, M1 M3 S1 A1 T1 W2 P1 Z1, each with a miss): words big and clear, tiles fit, one gold key; fixed: Check spilling out of its block, pins under the top bar, unclear "X asks" why lines.

NEXT
1. (12:43 check: #1305 restarted its tests at 12:30 (3 parts, running); #1322 still hold; Art Inbox empty; PROMPTS.md unchanged.) (11:45: claude/work-game-core-inputs-1 has one LOCAL commit, letter blocks 6.4vh so they reach 48 px at 768 px high (B4); push it together with the main merge, not before, so #1311 runs once. Already merged into core-multi-1 (pushed) and this branch.) (11:10 check: #1305 still in its tests, part 1 of 2 running; nothing to merge yet.) #1311 failed only on main's own breaks (Keser picture, fixed on main; Independent Study review test, fixed by #1305). When #1305 is merged: merge origin/main into claude/work-game-core-inputs-1 and push (tests rerun); then the core 'multi' pull request from claude/work-game-core-multi-1.
2. Gate 2, the 30-second sample on Market Street (src/GameCaseUI.html world: TLStage street, lanterns, walk, sway, bridge at c7): still to add for "fully finished": the people as cut-outs when GAME-E4-1 arrives (docs/art-orders/GAME-ART.md; the order is on main since 09:53 (https://github.com/tashbar-baltimore/tashbar-app/pull/1326) with a HOS QUESTION to send it from the image account; Art Inbox checked 11:10: nothing yet), the voice (TLVoice says each document's line; the core's read-aloud already works), a shop sign plate per scene (no words: a picture plate), then a fresh reviewer plays it as a boy with the gate 5 briefs.
3. (13:30 done toward gate 3: the story moment, a won chapter test pins Reb Tzvi's clue on the end card and the map lists the case notes, tested in tests/lib/gamecase.js; the flat version (reduce motion / no 3D) paints the street front, shops, shutters, trees and a row of lantern posts that light one per clue, looked at 1366.) Gate 3: chapter 1 complete (boss round, story moment with Reb Tzvi, map, flat version), kit checks pass (tests/lib/gamecheck.js plays every game).
4. Speed: shops and lantern posts are now instanced (few draw calls), but with the CPU slowed 4x on this machine's software graphics the street still draws ~4 frames a second (Sky Bridges 22; B7 is reported, not a gate yet). Next to try: shadow map 1024 and PCF (not soft) for this game, fewer shop rows beyond the fog, halos as one Points cloud. Measure on a real Chromebook if one is reachable.
5. F1 needs the seal (parts of a formal letter in order): the core has no order input yet. (Q1 done 11:45: 8 'multi' documents, he taps his first and last word and the talking marks go around them; the who-is-talking picks ask Who is talking?; looked at 1366 and 390 px.)
6. First pull request "Games G-E4: The Case Files" with label hold, after the kit (#1322) is on main.

DECIDED
- Game: The Case Files, a calm investigation in the valley town of Lanternford; guide Reb Tzvi, editor of the Lanternford Herald; the case: the missing tzedakah box two weeks before Pesach; no thief (Reb Ephraim the gabbai moved it; a missing comma misled the town).
- GC_GAMES id: 'case'; My Kingdom region 'hall' renamed The Case Files.
- Rungs: LANG.MECH, LANG.USE and LANG.SENT (evidence only) in ladder order; GRAM is G-E3's strand; WRIT stays lessons; no math mistakes (other ladder).
- One answer per document; 1 in 4 documents is Clean (covers the spotall check kind).
- Look A (HoS, kit HANDOFF).
- Mastery target 5 s a document at every grade (B1: 12 a minute). A run = 36 documents, 6 scenes of 6.
- src/GameCase.js ships ONLY with its page in the game's first (held) pull request: GC_GAMES.masters alone would make a boy's Writing line a game with no screen (src/DailyPlan.js tdlGameFor_).

OPEN
- tests/lib/gamecheck.js (kit, #1322) changed on this branch so it plays the core's spot, multi and blocks inputs; the kit session (https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm) could not be messaged; the change merges in with this game's pull request.
- #1311 (core inputs) must pass and go live; owner: this row. Check-ins every 90 min while it is open.
- Needs G-KIT (director, world, gamecheck) before gate 3.
- HOS QUESTION (for the pull request): none yet.

RUN
- Games page test alone (no full kit): node <scratch>/games-only.js, a copy of tests/run.js up to kidTests that opens the kid page and runs tests/lib/games.js page(pg) (about 4 min).
- node -e "const r=require('./tests/lib/gamecase.js').server(); console.log(r.fails, r.oks)"  /  the game's look harness tools/screens/case-files.js (to make)
