# REV-G-BAKE rev3 — handoff (2026-12-24, session_015qUdtmpGrUMuMvnC96qe7r)
Fresh review of the Bakery Delivery Run, step 7 (b68bf0e6c), and the re-check of rev2's MUSTs. I built and fixed none of the Bakery; I changed no Bakery file.
Review: `docs/v2-gallery/reviews/bakery-gbake-rev3.json`. Drivers: `v2/tests/bake-rev3/ride.js` (real-time player: keys, touch, idle, slow, stop, wrong) and `bank.js` (3,000 rounds a level).

**Result:** rev2 MUST 1-3 FIXED. Step 7 4/5: each Grade 3 level rides on its own skill, 0 wrong answers in 12,000 rounds, no look-alike ever right. Every level 10/10 by keys (1366) and touch (390), no page errors, 60 fps (emulated). Slow learner (brake held all ride): 10/10 first tries, 3 stars, 103 s. Scores 3-4, none below 3. **ships: false** for two new MUSTs from board-wide rules:
1. **No Pause** in the Delivery Run (Universal game features, HoS Dec 23 2:33 PM).
2. **Passive answers:** with no input the lane he sits in is judged (idle B3C 1366: 3 misses coached + 1 praised delivery, $0.00; idle B4 390: 2 misses). Count a row only after he steers or taps for that box; else wait at the families.

**For the Bakery owner (G-BAKE):** fix the two MUSTs, re-run `BK_LV=RIDE3,RIDE`, then a rev4 by a reviewer who did not build it (or COORD). Still pending: a person look, a Chromebook frame rate, sound in real play.
**How to re-run:** `V2_OUT=/tmp/v2 node v2/build.js`, serve `/tmp/v2` on port 8825, then `node v2/tests/bake-rev3/ride.js B3D 1366 768 idle 120` (modes: right, wrong1, wrong2, touch, idle, slow, stop) and `node v2/tests/bake-rev3/bank.js`.
