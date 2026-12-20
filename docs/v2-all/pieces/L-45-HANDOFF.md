# L-45 HANDOFF: Grades 4-5 math lessons to "Teach, practice, deepen"

Seat L-45 of `docs/v2-all/MATH-FINISH-PROMPT.md`. Lock `claude/claim-math-finish-L-45`. Work branch `claude/festive-heisenberg-l8m6fv`, merged into `claude/v2-all` after every step.

## Done
- 2026-12-20: seat claimed (lock branch + STATUS.md section F line).

## Lessons in this seat (43)
- `v2/app/g4-math/`: add5 adec5 afr5 ang5 area5 cmp5 dec5 div5a div5b efr5 expr5 fact12 fact5 grid5 mix5 mul5a mul5b mul5c neg5 plot5 pv5a pv5b pv5c pv5d shp5 sub5 unit5 word5
- `v2/app/g5-math/`: cgrid6 conv6 dfr6 div6a div6b eq6 expr6 mdec6 mfr6 mul6 (+ the rest of the folder)

## Exact next step
1. Read TEACH-PRACTICE-DEEPEN 1b, 1-2, 6; LESSON-STAGE section 0; stage README; play `g1-math/frev`.
2. Group the 43 lessons into units; order: units whose lessons open The Sky Bridges first, then units whose action game exists (G-SKI / G-WATER / G-MOTO), then the rest.
3. First unit: pick one world, search `art/CATALOG.md`, order one world kit if needed, put each lesson on its scene with short try ~6, own `L.reteach`, check with "What went wrong?".

## Checks
- `node docs/v2-all/program/mistakes.js <pages>` (S1, W1, flags to 0; lower the baseline only)
- `python3 docs/v2-all/program/audit.py`
- `G2FAILB=1 node v2/tests/g2-math-pv.js` (reteach path)
- Look at 1366x768 and 390x844; fresh reviewer scores the unit (feel and pair 4+), saved in `docs/v2-gallery/reviews/`.

## Decisions / open problems
- none yet
