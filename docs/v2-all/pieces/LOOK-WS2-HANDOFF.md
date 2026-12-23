# LOOK-WS2 handoff (seat LOOK-WS2, session_01GJ5WbAGWbY9CmCK3mLEmE8; work branch = lock `claude/stoic-goldberg-x8u2gc`)

HoS ask, his words: "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone ... No filler, no repeated answers" + the teaching gate (one idea per line).

## Job
Person look (1366x768 + 390x844), teaching gate and `look.js add` records for the 30 Grade 2 Word Study lessons REV-WS2 passed (`docs/v2-gallery/reviews/rev-ws2-1.json`). I built none of them.

## Done
- Teaching-gate fixes (commit 7aeff9c1b) in 12 lessons, from REV-WS2's SHOULDs: ws3 ws9 ws11 ws14 ws23 ws29 (one idea per Watch me end line; listed spellings now taught in the Together hint or named in the sort hint), ws26 (why p doubles), ws28 (mid as a whole word), ws30 (er tap line), ws11 (main clue), ws8 (range), ws6 (clue case), ws19 (reteach note). **These 12 need a fresh person look by another session** (I changed them).
- Looked (contact sheets of every screen, last frame each, both sizes): ws1, ws2 pass the gate (warm-up on Grade 1 words, 3 Watch me + coached turn each, practice, spelling test alone, Done).

## Result (2026-12-23)
- 66 robot plays at 1366 and 390 on the final files: FAILS 0. Rules audit: all 30 meet. mistakes 0, tworight 0, hint-answer 0.
- Look records (look.js) for the 9 unchanged that pass: ws1 2 4 5 7 15 17 18 25.
- Fixed (teaching gate) and so needing a fresh person look by ANOTHER session: ws3 6 8 9 10 11 12 13 14 16 19 20 21 22 23 24 26 27 28 29 30.
- Review: docs/v2-gallery/reviews/look-ws2-1.json. Claim released.

## Exact next step (for whoever takes it)
Person look at 1366 and 390 of the 21 above on the board (https://tashbar-learning-v2--board-att1d7su.web.app/g2-words/wsN.html), then `look.js add` for each.

## Checks
- Play: `G2ONLY=g2-words/ws3,... G2SHOTS=<dir> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
- Audit: `STDAUDIT=<f> STDAUDIT_FAST=1 G2ONLY=... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py <f>`
- `node docs/v2-all/program/mistakes.js g2-words`, `node docs/v2-all/program/hint-answer.js | grep ^g2-words`

## Notes for owners (not fixed here: shared code)
- ws-unit.js (shared engine): at 1366x768 a Together turn with a picture card makes the page 845 px tall, so Next sits partly below the fold (ws2 we3 'bun').
- stage pay coin: flies over the Check button label and the check result words for a moment (ws1 check, 390 and 1366).
