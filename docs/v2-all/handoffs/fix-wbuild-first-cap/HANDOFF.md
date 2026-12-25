# FIX-WBUILD-FIRST-CAP (session_01T5wrco47A5hZZ6LhGnpp1T) — DONE, for a fresh review

| Field | Value |
|---|---|
| Seat | FIX-WBUILD-FIRST-CAP (found in REV-FIX-G3-67-ALTS) |
| Lock | `claude/claim-fix-wbuild-first-cap` |
| Work branch | `claude/fix-wbuild-first-cap` = candidate `4bf441eb4` + 1 commit, exact `15d2a5d25ce1ed368af331e4880cc2a51fdc11cf` |
| Files | `v2/app/stage/pv.js` (wbuild only, SHARED: every lesson with a build), new `v2/tests/wbuild-cap.js` |
| Patch | `WBUILD-FIRST-CAP.patch` applies to the candidate and to the board (v2-all) as is |

**Cause:** GR.build gives `low:true` only when the sentence does not start with a name; only then does the build line give its first word a capital. So 'Shmuli will come back soon.' with its own right order 'Soon Shmuli will come back.' showed 'soon Shmuli will come back .' and was judged wrong. Over all grammar lessons, 53 right orders (alt lists) in 21 lessons could never be judged right (g3-71 10, g6-35 7, g5-49 5, g5-58 4, g3-67 4, g6-36 3, g5-21 3, ...).

**Fix (pv.js wbuild):** the tiles remember which are decoys (`it.tilesX`). When the item is not low and one of its right orders opens with another word, a SENTENCE tile put first takes its capital (display and grading). A decoy never does, so a capitals lesson (`low:false`, small decoys 'on', 'in', 'rabbi') stays exactly as hard. Nothing changes for low items or items with no such order.

**Effect (static, newrule.js over every grammar lesson):** unbuildable right orders 76 -> 29 (the 29 left use other words, commas or a second sentence: not a capital problem). A decoy makes a right line: 189 -> 191; the 2 new are g5-54 'We visit Zeidy in the spring.' / 'We went to Boston in April.' using the small 'in' in the middle, which is right English (they were unbuildable before).

**Tests (local quick signal; GitHub's kit is the gate):**
- `wbuild-cap.js` (real taps on the built pages, 1366 and 390 touch): FAILS 0, OKS 25. g3-67: the 4 time-word-first orders and 'Hop hid in a boot yesterday.' right, base right, 'Soon will Shmuli come back.' wrong; g6-35 'rabbi Gold came too.' (decoy first) wrong; g5-54 'We visit Zeidy in the spring.' right, 'in the spring ...' and 'on Monday ...' (decoys first) wrong, base right.
- Mutation A (old pv.js): FAILS 10 (5 a size: the right orders judged wrong). Mutation B (capital also on decoys): FAILS 4 (the capitals decoys judged right).
- `G2ONLY=grammar/g3-67,g5-54,g6-35,g3-71,g2-30,g6-2 g2-math-pv.js`: FAILS 0, OKS 12 (Done at 1366 3 stars and 390 with misses 2 stars each).
- Not run: reading lessons that use builds (rd-unit), a real Chromebook.

**Next:** REV-FIX-WBUILD-FIRST-CAP FREE (fresh: not me). Then COORD may take the patch into the candidate and the board. A shared stage change: COORD decides with the stage owner. No deploy.
