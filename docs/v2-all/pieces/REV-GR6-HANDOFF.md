# REV-GR6 handoff (fresh review + look of Grade 6 grammar g6-1..g6-40)

| Field | Value |
|---|---|
| Seat / session | REV-GR6 / session_01TScHB3RHD3vFMh4PfBGtnE (took over 2026-12-22 20:08 UTC; session_01MRZDZHk8im3V1Ht77Q2AZP claimed 17:10, no commit since) |
| Lock / work branch | `claude/adoring-mccarthy-b0itei`, merged into `claude/v2-all` after each step |
| Base commit of `claude/v2-all` | 5ae1bb945 |
| Batches | GR6-VERIFY (24) + GR6-VERIFY-GR6-M3C (16) = grammar g6-1..g6-40 |
| Files I may change | `v2/app/grammar/g6-*.js` (data only), `docs/v2-gallery/reviews/rev-gr6-1.json` |
| Shared files NOT edited | `v2/app/grammar/gr-unit.js` (GR-A), `stage/*` |

## Status (20:10 UTC)
- Running: robot play of all 40 at 1366 (all right) and 390 (with misses); two fresh reviewer agents (g6-1..20, g6-21..40) re-solve every item.
- Next: read their results, check each edit in the file, look at contact sheets at both sizes, write rev-gr6-1.json, board row.

## How to re-run
```
G2ONLY=grammar/g6-1,...,grammar/g6-40 G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js grammar
```
