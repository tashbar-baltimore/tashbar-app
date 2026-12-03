ROW: G-E4 · WORK BRANCH: claude/work-game-G-E4-1 · GATE REACHED: 1 passed; bank (492 documents, 21 levels) and page done and tested; gate 2 waits for G-KIT's world on main.

DONE
- Claimed G-E4 (lock claude/claim-game-G-E4) by https://claude.ai/code/session_01Ngf5sWsqHV7Ec58MQZg3ww
- Design page: docs/games/designs/G-E4.md (16 rungs, 21 levels, 7 chapters; revised after gate-1 review 1 REJECT)
- src/GameCase.js: GC_GAMES['case'], (chapter 1 grown to M1 40, M2 40, M3 40) chapter 1 Market Street (M1, M2, M3) chapter 2 The Post Office (S1, A1, A2) and chapter 3 The Herald (C1, Q1) chapter 4 Town Hall (U1, U2, K1, K2) chapter 5 The Print Shop (T1 titles as 'multi', T2, X1), chapter 6 The Records Room (E1, F1), chapter 7 The Lantern Bridge (W1, W2, P1, Z1): all 21 levels, 492 documents; all 7 chapters checked blind by fresh reviewers (ch 6-7: 3 key matches confirmed, 4 arguable items replaced); answers worked out from shown vs fixed document.
- tests/lib/gamecase.js server() (registered in tests/run.js): bank rules, ladder order, Clean ratio, no real-word misspellings, K-1 refused, $4.00 for 20 right. Passes.
- My Kingdom region 'hall' renamed The Case Files (games list stays empty until the page exists).
- src/GameCaseUI.html: the boy's page on the game core (spot for spot, letter blocks for type, tiles for fix and pick, the new 'multi' input for T1 titles); How to do it for every rung; why = the fixed line with the fix marked + the reason; a calm case board drawn in code (pins light per clue, large screens) until the kit's 3D world. Loaded in Photos.js and Speed.js; My Kingdom region 'hall' lists 'case'.
- tests/lib/gamecase.js page() (registered in tests/run.js): story with Reb Tzvi, a Market Street round (How to do it, a miss with why, 20 clues), the end card, and EVERY level plays in the staff preview at 1366 px. Passes with games, word tower and kingdom page tests.
- Core: 'multi' input on branch claude/work-game-core-multi-1 (on top of #1311; its own pull request once #1311 is live); #1311 also got the Check key spanning two blocks.
- Looked at it as a boy (1366 and 390 px, M1 M3 S1 A1 T1 W2 P1 Z1, each with a miss): words big and clear, tiles fit, one gold key; fixed: Check spilling out of its block, pins under the top bar, unclear "X asks" why lines.

NEXT
1. When #1311 is live: open the core 'multi' pull request from claude/work-game-core-multi-1 (merge origin/main into it first), then merge origin/main into this branch.
2. Gate 2, the 30-second sample: needs G-KIT's world (stage.js, voice, director) on main; until then the page plays on the placeholder case board. G-KIT was taken over 07:22 UTC by https://claude.ai/code/session_012aQwkz9B1hYghUaQ3RKNTm (lock claude/claim-game-G-KIT); watch its work branch claude/work-game-G-KIT-1 for stage.js.
3. Q1 has no letter-block item (needs a 'say' kind); F1 needs the seal ('line') kind.
4. First pull request "Games G-E4: The Case Files" with label hold, the HoS look page (gate 6), after gates 2-5.

DECIDED
- Game: The Case Files, a calm investigation in the valley town of Lanternford; guide Reb Tzvi, editor of the Lanternford Herald; the case: the missing tzedakah box two weeks before Pesach; no thief (Reb Ephraim the gabbai moved it; a missing comma misled the town).
- GC_GAMES id: 'case'; My Kingdom region 'hall' renamed The Case Files.
- Rungs: LANG.MECH, LANG.USE and LANG.SENT (evidence only) in ladder order; GRAM is G-E3's strand; WRIT stays lessons; no math mistakes (other ladder).
- One answer per document; 1 in 4 documents is Clean (covers the spotall check kind).
- Look A (HoS, kit HANDOFF).
- Mastery target 5 s a document at every grade (B1: 12 a minute). A run = 36 documents, 6 scenes of 6.
- src/GameCase.js ships ONLY with its page in the game's first (held) pull request: GC_GAMES.masters alone would make a boy's Writing line a game with no screen (src/DailyPlan.js tdlGameFor_).

OPEN
- #1311 (core inputs) must pass and go live; owner: this row. Check-ins every 90 min while it is open.
- Needs G-KIT (director, world, gamecheck) before gate 3.
- HOS QUESTION (for the pull request): none yet.

RUN
- Games page test alone (no full kit): node <scratch>/games-only.js, a copy of tests/run.js up to kidTests that opens the kid page and runs tests/lib/games.js page(pg) (about 4 min).
- node -e "const r=require('./tests/lib/gamecase.js').server(); console.log(r.fails, r.oks)"  /  the game's look harness tools/screens/case-files.js (to make)
