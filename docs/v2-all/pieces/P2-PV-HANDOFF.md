# HANDOFF: POOL P2 + L-23 step 1: Grade 2 place value (g2-math pv1-pv4) finished

Owner: session_01RHWB49BwenB74QoccBGqs7, branch `claude/focused-bohr-kosy5n` (merged into `claude/v2-all` after each step). Taken over 2026-12-21 13:55 UTC from L-23 (session_019CjfB7V7iMvuKUk3MgxuAE, quiet since 05:16) for these four lessons only; L-23 keeps everything else on its card (`L-23-HANDOFF.md`).

## Done (2026-12-21)
- **half.js failure fixed** ("Handoff g2-math/pv1: Learn it again did not start the teaching again"): the four lessons' own reteach screens opened with "Let's do it another way", so a student who missed set B never heard "learn it again". Each now opens "Let's learn it again, another way: ...".
- **Fresh review `docs/v2-gallery/reviews/l23-g2-pv-fresh.json` round 1:** pv3's three must-fix items were already fixed by L-23 (commit 923795345: equal and 95-vs-104 Watch me + Together, "Tap the first bin that is different", the game says "more than", level names "Hundreds first" / "Close numbers", real oops choices). Verified in the code.
- Should-fix items done: pv1 "The 0 shows no tens." and a Watch me line for what a digit is worth (the 5 in 253 is worth 50, Cedar Peak P1 asks it); pv2 says once what stretch and squeeze mean, and practice level 2 now stretches a number with no tens (503 = 500 + 3, as Cedar Peak P2 asks); pv4's 100-more Watch me now also shows 10 less across a hundred (603 − 10: open a block, 593). pv4's oops no longer leaks (L-23 fixed it).
- **P2 (J2-PV pictures): NOT placed, on purpose.** The four J2-PV pictures (`g2pv-*`: Zeidy's bakery, the van) were ordered for the old J2 bakery story. L-23 rebuilt pv1-pv4 on 2026-12-21 in Reb Avraham's stone yard (yard2.js, scene `game-e5-quarry`), so the bakery pictures no longer show these lessons' story. They stay in the library (never delete); any later bakery lesson with Zeidy and Dovid may use them.

## Next step (exact)
1. Ask a fresh review round 2 of pv1-pv4 (a reviewer that did not write them), on this commit, and add it to `l23-g2-pv-fresh.json`; fix any must-fix.
2. Should-fix left open (a design change, bigger than a fix): pv1, pv2 and pv4 all use the same + 100 / + 10 / + 1 build control. Give pv4's "10 more" a one-tap "put in a stack" action, or pv2's squeeze a drag from a pile.
3. Pictures: these four lessons still use the quarry scene for every screen (graphics score). If the review asks for lesson pictures, order them in the stone-yard world (search `art/CATALOG.md` first).

## How to run the checks
- `node docs/v2-all/program/mistakes.js g2-math/pv1 g2-math/pv2 g2-math/pv3 g2-math/pv4`
- Robot (both sizes): a runner that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)` with `G2ONLY=pv1,pv2,pv3,pv4` (page names without `g2-math/`); `G2FAILB=1` plays the reteach path; `G2SHOTS=<dir>` saves every screen.
- Handoff: `require('v2/tests/half.js')(browser)`.
