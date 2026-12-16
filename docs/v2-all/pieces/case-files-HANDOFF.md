# HANDOFF: The Case Files 2.0 (seat 3G2)

- **Done (2026-12-15, session_01BjE2DbGAHSm7jag1UWLUC9):** the game in `v2/app/games/case/` (bank from 1.0's GCF_BANK with keys derived from note vs fixed copy; help; 3D Lanternford; run of 20, review, reinforce, chapter tests, case board); test `v2/tests/case.js`.
- **Done (2026-12-16, session_0185JPkwjujQZgcuURgNaXNs, took the seat over):** every CASE-1 review point that does not wait on art (card, "Fixes for review 1"): one comma rule across the bank, the WHY card's caret for a missing mark, the case strip and Reb Tzvi's lines on the play screen, two small sentences; the twice-in-a-run bug.
- **Next step:** a fresh reviewer re-reviews (queue row CASE-1-FIX2, after 2G2's CASE-1-FIX notes were fixed; never session_0185JPkwjujQZgcuURgNaXNs, who reviewed CASE-1 and made these fixes). Then G6 (10 rounds clean, 5-minute random tapping, CPU 4x). Waits on art: GAME-E4-1 people pictures (HOS QUESTION on the card).
- **Decided:** the WHY card strikes only the wrong letters (or the whole word when most of it changed) and marks a missing mark with a caret; a short opening phrase always takes its comma, in every document, so K1's rule holds everywhere; the case strip never speaks (it would talk over the document).
- **Checks:** `node v2/tests/case.js`; build `V2_OUT=<dir> node v2/build.js`, open `/games/case/index.html?lv=K1`.
