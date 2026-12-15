# HANDOFF: The Case Files 2.0 (job B6, branch claude/v2-case-files)

- **Done (2026-12-15):** the game in `v2/app/games/case/` (bank from 1.0's GCF_BANK with keys derived from note vs fixed copy; help; 3D Lanternford; game with run of 20, review, reinforce, chapter tests, case board); test `v2/tests/case.js` (0 FAIL); board entry, card `pieces/case-files.md`, STATUS line B6.
- **Next step:** a fresh reviewer (G8 scores) on the card; G6 (10 rounds clean, 5-minute random tapping, CPU 4x); then the handoff line in `v2/app/games/half.js` once 2.0 writing lessons exist.
- **Decided:** the 1.0 bank is kept word for word (it was blind-reviewed in 1.0); the page item never carries its key, `CASEBANK.reveal` is called only after the judge; lanterns are the grower (20 per run).
- **Open:** GAME-E4-1 people pictures never came back (HOS QUESTION on the card).
- **Checks:** `node v2/tests/case.js`; build `V2_OUT=<dir> node v2/build.js`, open `/games/case/index.html`.
