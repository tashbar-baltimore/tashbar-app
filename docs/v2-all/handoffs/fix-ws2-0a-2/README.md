# FIX-WS2-0A-2 (3CC, session_01F5TiTzfjSzVZdqsPzEGgCU; lock `claude/claim-fix-ws2-0a-2`)

**Found:** the release candidate quietly skips the MISTAKES 0a check, and the check is red on the board.
- `v2/tests/mistakes.js` runs `docs/v2-all/program/decodable.py`. The candidate `ab90c26ec` carries `docs/v2-all/program/` but not `docs/v2-all/khaver-core/sources/spelling-g2.md`, so decodable.py stops with FileNotFoundError. The test read `e.stdout || null` (empty string → null) and printed `ok Words not taught yet: python3 not found here, skipped`. Every run on the candidate passed this check without running it (reproduced on exact `ab90c26ec`).
- With the word list present (board, or the candidate plus the file) the check FAILS: 6 words a Level 2 boy reads before he is taught them, all added after WS2-0A made it green on 12-22: ws3 "Naftali **wore** a ___ on Purim." (or/ore, later unit), ws6 "An **orange** ___ stands in the road." (soft g, 2 beats), ws8 "The cows ran on the **open** ___." (2 beats), ws11 main "the **most important** one" (ost; 3 beats), ws16 gnat "A ___ is a **tiny** bug that flies." (2 beats; "small" is also not taught yet).

**Fix (exact commit `e5bb0891f` on `claude/happy-brahmagupta-6a5v1e`, patch `FIX-WS2-0A-2.patch` here, applies to the board):**
- mistakes.js: only a missing python3 (ENOENT) skips; decodable.py failing is a FAIL with its last error line. On exact `ab90c26ec` with this file: `FAIL Words not taught yet: decodable.py did not run (FileNotFoundError: … spelling-g2.md)`.
- The 6 lines, same answers: "Naftali had a ___ on Purim." / "A big ___ stands in the road." / "The cows ran on the wide ___." / main "the big one, the top one" / gnat "A ___ is a bug that flies and bites." (sentence and clue).
- Board after: decodable.py 0 words he reads; mistakes.js `ok … none new` and `ok Words not taught yet: none in Word Study Level 2`.

**For COORD (candidate owner):** carry `docs/v2-all/khaver-core/sources/spelling-g2.md` in the candidate (the test needs it). With only this patch and no file, the candidate's mistakes check goes red, as it should. Needs a fresh review by someone else (seat REV-FIX-WS2-0A-2).
