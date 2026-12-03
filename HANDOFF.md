ROW: G-E4 · WORK BRANCH: claude/work-game-G-E4-1 · GATE REACHED: 1 (design page revised after review 1 REJECT; review 2 running)

DONE
- Claimed G-E4 (lock claude/claim-game-G-E4) by https://claude.ai/code/session_01Ngf5sWsqHV7Ec58MQZg3ww
- Design page: docs/games/designs/G-E4.md (16 rungs, 21 levels, 7 chapters, 5 moves, answer-check plan)

NEXT
1. Gate 1: a fresh reviewer agent checks docs/games/designs/G-E4.md against PROMPTS.md Parts 1-3 and TASTE.md; fix what it finds.
2. Server side (does not need the kit): src/GameCase.js with GC_GAMES.case, the item bank (start with chapter 1: M1, M2, M3, about 40 items each, 1 in 4 Clean), answer(), masters; register in src/Photos.js / src/Speed.js only once a UI file exists.
3. Tests: tests/lib/gamecase.js (bank rules in design section 8: clean vs mistaken differ only at the spot; rule checkers; no real-word misspellings) registered in tests/run.js.
4. Core: input 'spot' and input 'type' (own small pull request, with tests).

DECIDED
- Game: The Case Files, a calm investigation in the valley town of Lanternford; guide Reb Tzvi, editor of the Lanternford Herald; the case: the missing tzedakah box two weeks before Pesach; no thief (Reb Ephraim the gabbai moved it; a missing comma misled the town).
- GC_GAMES id: 'case'; My Kingdom region 'hall' renamed The Case Files.
- Rungs: LANG.MECH, LANG.USE and LANG.SENT (evidence only) in ladder order; GRAM is G-E3's strand; WRIT stays lessons; no math mistakes (other ladder).
- One answer per document; 1 in 4 documents is Clean (covers the spotall check kind).
- Look A (HoS, kit HANDOFF).

OPEN
- Needs G-KIT (director, world, gamecheck) before gate 3.
- HOS QUESTION (for the pull request): none yet.

RUN
- (once built) node -e "require('./tests/lib/gamecase.js')"  /  the game's look harness tools/screens/case-files.js (to make)
