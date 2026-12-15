# Card: Reading, Comparing texts and arguments, Grades 5-8 (T-0040 to T-0043)

- **Piece:** four 2.0 reading lessons in the Reading Review Rooms (part of the piece "Reading Review Rooms, Grades 2-8"): T-0040 Grade 5 One Event, Many Accounts (the 1904 Great Fire); T-0041 Grade 6 Claim Spotter (Keep The Beacon on Paper); T-0042 Grade 7 Side by Side (the blue crab and the waterman); T-0043 Grade 8 Check a Claim (Test First, the polio vaccine).
- **What the HoS asked, in his words:** "Does it teach them properly? ... a real educational experience that can teach them skills, reinforce skills, or is it like this experience of clicks and just a bunch of emptiness?"
- **Code (folders):** `review-room/lessons/T-0040.json` to `T-0043.json`; build scripts and index entries in `review-room/build-kit/lane-c1/` (`src/t0040.py` to `t0043.py`, `index-T-00xx.json`, `HANDOFF.md`); text claims in `review-room/build-kit/claims.json`.
- **Open it:** /all/ → "Reading Review Rooms, Grades 2-8" (https://claude.ai/artifact/55XTAbw41hvGEY8Mds7ToP). The four lessons are not on the published room yet: the Review Rooms session adds them when it republishes.
- **Status:** ready for review. Each passes `check-lesson.js` with 0 FAIL, plays to the end at 1366x768 and phone size with 0 errors, and has a fresh reviewer's 12 gate scores in the lesson file, with every must-fix fixed (Grades 7 and 8 re-checked after fixes, no wrong answers, no score below 3). Label "DRAFT, not reviewed" until a person plays each one as a boy.
- **Shared core it uses (or its own engine, named):** its own engine, the Review Room player (`review-room/index.html`). Moving onto the Math lesson engine (decision 4) is the Review Rooms session's job for every reading lesson.
- **Its own pull request to main (if any):** none. The rules it follows are on main: `docs/review-room/` (pull request #1476, merged).
- **Waits on:**
  - The Review Rooms session: publish the four lessons; change the player and checker so the last case and tomorrow's case show a scene picture first (HoS: no empty picture boxes); let Grades 6-8 type one "because" sentence.
  - Pictures: T-0042 needs a blue crab photo and a waterman hauling crab pots (not in the library; no picture-search key in the building session).
  - The HoS's reading notes (`reviews/reading-hos-notes.md`), which came after these lessons were built: one story per lesson, a guide on every screen, the question in its own card, a clear "my turn / your turn" Watch me. The Review Rooms session applies them to every reading lesson, these four included.
- **Open questions:** none.
- **Review:** `docs/v2-all/reviews/reading-review-rooms.md` (outside audit of every room, 15 Dec 2026).
