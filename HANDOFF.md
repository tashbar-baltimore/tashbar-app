ROW: G-E1W (The Word Tower) · WORK BRANCH: claude/work-game-G-E1W-3 · GATE REACHED: 1 (design page written under 1.x; needs the 2.0 items before its gate-1 review)
DONE: The Word Tower is live (pre-2.0): core answer tiles #1284 (890ccfe6), the game #1287 (526423c3), the core's Done-screen door #1292. 16 levels, 389 locks, server-checked; tests tests/lib/gametower.js.
NEXT: bring docs/games/designs/G-E1W.md up to master prompt 2.0 gate 1, then fix the levels to match:
  1. LADDER ORDER (B11), from src/Placement.js: READ.PHON.L02.04 (Ending Smart, our L1) comes BEFORE READ.FLU.L02.01 (Snap Words 2, our T1/T2): swap them so the Scribe's endings come first, or move T1/T2 after L1.
     V3 (READ.VOC.L08.02, Context Master) sits in the Reading Room before S1-S3 (READ.VOC.L05.01) and R1-R3 (L06.01): move V3 to the end (its own last room or after the Clock Room).
  2. SKIPPED RUNGS between READ.PHON.L02.04 and READ.VOC.L06.01: name each and why on the design page: READ.FLU.L02.02, L03.01, L04.01, L04.02, L05.01 (reading passages: LESSON); READ.VOC.L04.02 Dictionary, L04.03 Literal or Not (lesson); READ.VOC.L02.01 Word Sort and the vowel-team and r-controlled rungs (READ.LV.L03.01, PHON.L03.02, LV.L03.02, PHON.L03.01): game rungs left to G-E2 Snowline (sounds) or add a level each; decide and write it.
  3. Each rung's check-question kinds (Part 1 item 5) and that the level's items cover them; at least 8 scenes; one round second by second; 400 not 40.
  4. A fresh reviewer checks the page (Parts 1-3, docs/games/TASTE.md). Then server levels re-ordered with tests; the look waits for G-KIT (gate 2).
DECIDED: mechanic (the key he picks is his answer; 20 locks open a door); 6 rooms; guide Reb Shimon; tiles via the core input:'choices'; R3 is built from R1+R2.
OPEN: HOS QUESTION (in #1287): one shared guide for every game (Reb Ezra in Sky, Reb Shimon here)? The look (2.0 Part 2b) waits for G-KIT. Under 2.0 a live game's next pull request goes live by itself after its checks and fresh review.
RUN: a runner that loads tests/lib/gametower.js server() and page(pg) on the kid page (copy FAKE and openPage from tests/run.js); screenshots: 3 boys at 1366 and 390, one with CPU x4.
