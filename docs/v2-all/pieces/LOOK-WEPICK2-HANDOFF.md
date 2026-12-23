# LOOK-WEPICK2 handoff (session_01DTZeS6fHAK3NWaT6FKnWgp, 2026-12-23)

| Field | Value |
|---|---|
| Seat | FIX-WEPICK2, the fresh look (I fixed none of the 6 pins) |
| Lock | `claude/claim-look-wepick2` |
| Ask | Fresh look at 1366 and 390, teaching gate, `look.js add` for the 6 Word Study cards FIX-WEPICK2 pinned; remove their needs-fix rows |

**Play:** `G2ONLY=g2-words/ws9,g2-words/ws19,g5-words/ws1,g5-words/ws2,g5-words/ws3,g5-words/ws4 G2SHOTS=<dir> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`: FAILS 0, OKS 12 (1366 all right, 3 stars; 390 with misses, 2 stars). Local build in emulated Chromium, not a Chromebook and not the board channel (this session cannot reach web.app). `mistakes.js` 0 found on all 6.

**Teaching gate:** each pinned Together word uses the spelling the Watch me card just showed: phone → graph, here → sphere (ph from Unit 9), guess → guest, type → style, view → review, heart → hearth. PASS for all 6.

**Found (g5-words/ws4, at 390, every word, not only the pin):** the answer spot `scene.at` was `{ x: 85, y: 21, w: 22 }`, only the upper right sign. On a phone, 8 boxes shrank to about 8px each, and he could not read his own spelling. Fixed: `{ x: 74, y: 21, w: 48 }` (ws1 and ws3 use 50). Robot FAILS 0 both sizes. hearth and course now read clearly at 390 and 1366.

**Recorded:** `look.js add` for g2 ws9, g2 ws19, g5 ws1, ws2, ws3 at da3327ac4; their needs-fix rows are removed.

**Next step:** a session that is not me looks at g5-words/ws4 at 1366 and 390 (the answer boxes over the upper right sign), records `look.js add`, and removes its needs-fix row.

**Not regenerated:** `passes.py` / `ledger.js` in this shallow lane checkout marked 763 play passes stale. That came from the checkout, not the lessons, so I left LEDGER, passes and monday-batches as they were for COORD's full run.

**Seen, not mine:** the 50¢ coin sits over the Check button (known stage note).
