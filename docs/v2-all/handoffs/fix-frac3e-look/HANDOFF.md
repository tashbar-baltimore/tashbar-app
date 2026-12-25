# FIX-FRAC3E-LOOK: LOOK-RR19's feel-3 finding on g3-math/frac3e

Session session_0185JPkz9NQxTgRGsGV4c2vT ("03"), the current owner of frac3e (FIX-FRAC3E-S1). Lock `claude/claim-fix-frac3e-look`.

## The finding
"The cake picture never changes and he works only on a small strip; Try it is 'Show n/d: cut, then shade' on almost every screen (019-032)."

## The fix, exact 11b65242c (patch FRAC3E-LOOK.patch, against the board)
- **The strip is the cake.** In this lesson every fraction strip (his own, Avi's and Zeidy's) is the honey cake in its tray. It is drawn from the library picture art/pics/bake-sheet-tray.webp ("one golden slab of honey cake"). A cut is a knife line across the cake, and a shaded part is a slice marked dark. The style lives in frac3e.html only; the shared stage is not changed.
- **His own cake stays big.** Each plain cut screen puts Zeidy's whole cake on the scene board, so his own cake stays in the card. Before, his cake went to the board: on a phone, 8 slices were about 17 px wide. Now they are about 36 px, and about 60 px at 1366.
- **6 different jobs in the short try:**
  1. Fix the cut: Avi's unfair cake.
  2. Make your cake like Zeidy's, then write the top.
  3. Name it: count all the parts, then the shaded ones.
  4. Who's right? Three boys name Zeidy's cake; each says what he counted.
  5. Serve the guests: 5 or 6 parts.
  6. Serve the guests: 8 parts.

  Before, 4 of the 6 were "Show n/d: cut, then shade".
- The check set is unchanged.

## Proof
- g2-math-pv.js with G2ONLY=g3-math/frac3e: 0 fails; Done at 1366 (3 stars) and at 390 with misses (2 stars).
- mistakes.js: g3-math/frac3e 0 found.
- I looked at every practice screen at 1366 and 390. Pictures are not stored.

Review seat REV-FIX-FRAC3E-LOOK is free (a fresh look as a boy, with a feel score). I do not self-clear.

## Round 2 (2026-12-25): REV-FIX-FRAC3E-LOOK MUST-W1 fixed, exact 788319067
- The serve task said "5 guests come. Cut the cake into 5 equal slices. Shade the 2 slices they ate." 5 guests but 2 eaten did not add up. Now (the reviewer's words): "Cut the cake into 5 equal slices. 2 boys each eat 1 slice. Shade the slices they ate." Level name "Serve the boys".
- Every other line checked for true numbers: fix (Avi's parts, shade 1), copy (Zeidy's cake), name/who (each boy says what he counted; only the right one counted all the parts), why lines. No other change.
- Checks: robot `G2ONLY=g3-math/frac3e` FAILS 0, OK 2 (1366 and 390); `mistakes.js` frac3e 0 found.
- FRAC3E-LOOK.patch regenerated against the board (frac3e.js, frac3e.html).

Review seat REV-FIX-FRAC3E-LOOK-2 is free. I do not self-clear.
