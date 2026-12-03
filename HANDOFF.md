ROW: G-E4 · WORK BRANCH: claude/work-game-G-E4-1 · GATE REACHED: 1 passed (review 3: no design problems; its item fixes are in). Gate 2 waits for G-KIT's world on main.

DONE
- Claimed G-E4 (lock claude/claim-game-G-E4) by https://claude.ai/code/session_01Ngf5sWsqHV7Ec58MQZg3ww
- Design page: docs/games/designs/G-E4.md (16 rungs, 21 levels, 7 chapters; revised after gate-1 review 1 REJECT)
- src/GameCase.js: GC_GAMES['case'], chapter 1 Market Street (M1, M2, M3) chapter 2 The Post Office (S1, A1, A2) and chapter 3 The Herald (C1, Q1) chapter 4 Town Hall (U1, U2, K1, K2) and chapter 5 The Print Shop (T1 titles as 'multi', T2, X1), 367 documents; chapters 1-4 checked blind by fresh reviewers (chapter 5 not yet); answers worked out from shown vs fixed document.
- tests/lib/gamecase.js server() (registered in tests/run.js): bank rules, ladder order, Clean ratio, no real-word misspellings, K-1 refused, $4.00 for 20 right. Passes.
- My Kingdom region 'hall' renamed The Case Files (games list stays empty until the page exists).

NEXT
1. Gate 1: a fresh reviewer agent checks docs/games/designs/G-E4.md against PROMPTS.md Parts 1-3 and TASTE.md; fix what it finds.
2. Blind check of chapter 5 (T1, T2, X1); then chapter 6 (E1 extra info, F1 formal voice) and chapter 7 (W1, W2 clutter, P1 dashes and ellipses, Z1 editor's eye). The core needs a 'multi' input (tap several words, then Done) for T1: its own small pull request after #1311. Q1 has no letter-block item yet (needs a 'say' kind, later).
3. Core inputs 'spot' and 'blocks': pull request https://github.com/tashbar-baltimore/tashbar-app/pull/1311 (branch claude/work-game-core-inputs-1, in tests). When it is live, merge origin/main into this branch. Then src/GameCaseUI.html (inputFor: spot for spot, blocks for type, choices for fix and pick) once G-KIT's world is on main.
4. Grow M1-M3 to ~40 documents each.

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
