# REV-RDT25 handoff (fresh review + look of the Grade 2 and Grade 5 Review Room reading pages)

| Field | Value |
|---|---|
| Seat / session | REV-RDT25 / session_01TScHB3RHD3vFMh4PfBGtnE (claimed 2026-12-22 19:50 UTC) |
| Lock branch | `claude/adoring-mccarthy-b0itei` (also the work branch; merged into `claude/v2-all` after each step) |
| Base commit of `claude/v2-all` | 1f9e61a2a |
| HoS ask, his words | "Complete reading; teach clearly; test actual learning and gameplay" (MONDAY: core by Dec 28) |
| Pages | Grade 2: t0001 t0009 t0016 t0023 t0030 t0037 t0044 · Grade 5: t0004 t0012 t0019 t0026 t0033 t0040 t0047 |
| Files I may change | those 14 `v2/app/reading/tNNNN.js` (data only), `docs/v2-gallery/reviews/rev-rdt25-1.json` |
| Shared files NOT edited | `v2/app/reading/rd-room.js`, `rd-unit.js` (RD-CORE), `stage/*` |
| Builder | WS1-CONNEC / RD-CORE (I built none of them) |

## Status
- In progress: robot play of all 14 at 1366 (all right) and 390 (with misses); a separate fresh reviewer agent reads every page in full.

## Seen on the way (other seats)
- `mistakes.js reading` 100 lessons, 3 found, none in these 14: r4-1 and r4-5 M7c (right choice longest in 6 of 13/15 choice questions, check #1-#6), and r3-7 M7c (9 of 15): for RD3-FIX, REV-RD34 / RD-CORE. These are new since RD34 recorded 0 found (likely the new check stories).

## How to re-run
```
G2ONLY=reading/t0001,... STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js reading
```
