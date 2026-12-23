# REV-FRESH: fresh review of the LOOK-FRESH pv.js change (df67a3fca)

Reviewer: session_01GJ5WbAGWbY9CmCK3mLEmE8 (seat ENGINE-REPLAY; did not write the change; builder session_01T5wrcjHXhLrh72DmLhS69a). 2026-12-23.

**Verdict: PASS** (correctness 5, does what Meir asked 4, risk to other lessons 4, plain code 4). Nothing must be fixed.

Read line by line:
- `PV._shown` is reset in `PV.run`; `PV.ask` records only when the screen's `sec` is warm / learn / together. Screens run as `sc.run(sc)`, so `sc` is the screen and `sc.sec` is set; the send-back screen is `sec: 'learn'`, so a reteach question counts as shown too (right).
- `PV.qkey` drops functions, `_` keys, hint/pay/head/right/res/keepDraw/cheerWhat and sorts `opts`: two items that differ only in choice order are the same question (right). A circular item gives '' and is simply not recorded (safe).
- `PV.check`: of up to 12 draws (the old budget) it keeps the set with the fewest shown questions; a set that breaks the old rules (same question twice in a row, a question from the set just done) scores 1e6 and is used only if all 12 break them (as before, it used the last draw then; now the first: same rule, no new risk). A fixed set draws once (n = 0 stops the loop).

SHOULD (for the stage owner, not blocking):
1. Watch me examples (T3.demo, PV.playDemo, ws-unit "Watch me") are not `PV.ask` items, so they are not in `_shown`: a check can still ask the exact Watch me problem (e.g. g3-math/div1 Watch me 12 ÷ 4, then a check 12 ÷ 4). A `PV.shown(item)` call from the demo engines would close it.
2. Practice questions are not counted: a check may repeat a practice question from several screens back (only the one just before is blocked). Meir's words were "something new"; worth the same fewest-shown rule with a lower weight.
