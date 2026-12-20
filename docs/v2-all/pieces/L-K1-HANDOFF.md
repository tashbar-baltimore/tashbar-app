# L-K1 HANDOFF (math finish prompt, seat L-K1: K and Grade 1 math lessons to the new bar)

Session: session_01XZmJ1f9wT8uuWy1pRr3bZT · lock `claude/claim-math-finish-L-K1` · work branch `claude/trusting-dirac-kn4cfh`, merged into `claude/v2-all` after every step.

## Done
- Seat claimed (2026-12-20).
- Unit 1 (Grade 1 facts, opens The Sky Bridges; world: the sukkah yard): `g1-math/cback` on the new bar (stepping stones 1-20 are the number line; Eli's slip in the check; its own reteach with apples). mistakes.js 0, audit ok, plays to Done at 1366 and 390, G2FAILB reteach path passes. Baseline line removed. Test rows for frev and cback now minPaid 9, product 0 (the short shape pays 9 first-try answers and has no big moment).

## Next step
- Unit 1, the rest: `g1-math/add1`, `addsub`, `dbl`, `miss`, `ten` (each its own act in the sukkah yard, never frev's chain); then the world-kit picture order G1-YARD; then a fresh review of unit 1 into `docs/v2-gallery/reviews/`.
- Then units without a finished game: K (g0-math, 23) and the other Grade 1 strands.

## Decisions
- One world for unit 1: the sukkah yard (`g1-sukkah-yard-bg`), each lesson a different act in it (frev keeps its chain on the sukkah wall).
- A lesson's own act is `it.draw` + `it.auto` (drawn: 1) on `#pvspots`; its "watch me" is a small local demo; `L.reteach` names its screens `teach9` / `we9` (the test robot reads the screen name).
- The check shows the one "what to tap" line too (an instruction, not a hint).

## Open problems
- none yet

## Checks
- `node docs/v2-all/program/mistakes.js <pages>` · `python3 docs/v2-all/program/audit.py` · `G2FAILB=1 node v2/tests/g2-math-pv.js` · look at 1366x768 and 390x844
