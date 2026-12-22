# RD-CORE HANDOFF (Reading comprehension 1-8, Monday core)

Seat RD-CORE, session_01XZmJ1bhUQE5MBBdj2xMxA1, branch `claude/core-rd` (from claude/busy-wright-gwj7bl + claude/v2-all). Took over A8/J3 2026-12-22 03:30 UTC.

## Done
- Claimed (STATUS A8 + row Q).

## Exact next step
- Shared fix in the reading maker (S1 on all 26 reading/ pages): a scene that grows and proof acts.

## Decisions
- The reading pages run on `../grammar/gr-unit.js` (GRU), owned by seat GR-A. RD-CORE does not edit gr-unit.js; the reading layer lives in `v2/app/reading/rd-unit.js`, loaded after it.

## Open problems
- Scale: ~90 build rungs + 19 fix rungs for one seat by 2026-12-25 (see row Q).

## Checks
- `node docs/v2-all/program/mistakes.js reading` (S1/M7c), robot `G2ONLY=reading/rX-Y node v2/tests/g2-math-pv.js`, STDAUDIT + audit.py.
