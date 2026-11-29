# HANDOFF: kit-4, coins (KIT-WISHLIST line 11)
- Lock: claude/kit-coins. Start from the old working kind on branch claude/ob-kit-coins (commit 67f2558a, 2026-11-22, unrelated history):
  src/OneBiteKit.html there has COIN (drawn SVG p/n/d/q coins + D dollar bill), T.coins (check kind, fewest:true, err refuses amounts the coins cannot make),
  and a tap fixture. Port it into src/CoreKitActs.html as T.coins (ES5, like the other Core kinds) so OBK.list (the first ten) stays the same.
- Done: ported into src/CoreKitActs.html (dynamic How line, soft "use fewer coins" nudge, Look: misses); obkStep case; tests/lib/coins.js passes at 390, 1366 and 650; registered; wishlist line 11 DONE.
- Next: pictures docs/screens/kit-coins/; strict fresh review; full tests; PR (no hold needed if the review is 4+; no lesson uses it yet).
  44 px, above the Check bar); register in core.js and obquality R2_MAKE/R2_VISUAL; pictures docs/screens/kit-coins/; strict fresh review; wishlist line 11 DONE; PR.
- Real lessons waiting: money, MATH.MEAS.L03.* (check CgIntent for the exact ids).
