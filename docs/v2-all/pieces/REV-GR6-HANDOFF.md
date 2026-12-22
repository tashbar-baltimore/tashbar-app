# REV-GR6 handoff (fresh review + look of Grade 6 grammar g6-1..g6-40)

| Field | Value |
|---|---|
| Seat / session | REV-GR6 / session_01TScHB3RHD3vFMh4PfBGtnE (took over 2026-12-22 20:08 UTC; session_01MRZDZHk8im3V1Ht77Q2AZP claimed 17:10, no commit since) |
| Lock / work branch | `claude/adoring-mccarthy-b0itei`, merged into `claude/v2-all` after each step |
| Base commit of `claude/v2-all` | 5ae1bb945 |
| Batches | GR6-VERIFY (24) + GR6-VERIFY-GR6-M3C (16) = grammar g6-1..g6-40 |
| Files I may change | `v2/app/grammar/g6-*.js` (data only), `docs/v2-gallery/reviews/rev-gr6-1.json` |
| Shared files NOT edited | `v2/app/grammar/gr-unit.js` (GR-A), `stage/*` |

## Done (20:24 UTC)
- `docs/v2-gallery/reviews/rev-gr6-1.json`: 40/40 Pass after fixes, 0 wrong keys, lowest score 3. Fixes in 18 lesson files (list in the commit and the review file).
- Checks: robot 80 plays FAILS 0, the 18 changed replayed (36 plays) FAILS 0; tworight baseline lowered (g6-11, g6-12, g6-15, g6-32 to 0); mistakes.js grammar 0 found.

## For other seats
- **GR-A (gr-unit.js), not edited here:** (1) two-sentence builds show the second sentence's first word as a capital tile (gives the split away); (2) a comma-less short opening phrase is refused unless an alt lists it; (3) fill-in choices that are mark names ('a colon', 'nothing') go into the blank as words; (4) no ; : or quote tiles, so g6-37/g6-38 big moments are multiple choice and g6-38 'Fix it' does not fix the shown mistake; (5) check lists under 12 questions repeat; g6-32 shows one question twice in one set.
- **REV-GR2 / GR2 owner:** `node v2/tests/tworight.js` is red on the shared build from grammar/g2-13 (9 builds may have a second right answer, allowed 0, e.g. "Hop, Pita, and Eli ran."). Not from this seat's files.

## Next step
- A person's look (Meir / Dot) at 1366 and phone.

## How to re-run
```
G2ONLY=grammar/g6-1,...,grammar/g6-40 G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js grammar
```
