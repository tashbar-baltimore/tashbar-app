# REV-RD34 handoff (fresh review + look of Reading Level 4; Grade 3 is REV-RD3's, my Grade 3 fixes are handed to RD3-FIX)

| Field | Value |
|---|---|
| Seat / session | REV-RD34 / session_01RanvkpnEoptNnp6r3MFxkw (claimed 2026-12-22 19:15 UTC) |
| Lock branch | `claude/claim-rev-rd34`; work branch `claude/ecstatic-meitner-c9jgm5`, merged into `claude/v2-all` after each step |
| Base commit of `claude/v2-all` | 6959ce048 (lane copy) |
| HoS ask, his words | "Complete reading; teach clearly; test actual learning and gameplay" (MONDAY: core by Dec 28; "a person looks at 1366 and phone size") |
| Files I own | none as builder; I changed `v2/app/reading/r3-1..r3-9.js`, `r4-1..r4-8.js` (data only), `docs/art-orders/RD34.md`, `docs/v2-gallery/reviews/rev-rd34-1.json` |
| Shared files NOT edited | `v2/app/reading/rd-unit.js` (RD-CORE), `v2/app/grammar/gr-unit.js` (GR-A) |
| Builder of the lessons | RD-CORE, session_01XZmJ1bhUQE5MBBdj2xMxA1 |

## Done
- Fresh review of r4-1..r4-8 (`docs/v2-gallery/reviews/rev-rd34-1.json`): 0 wrong answers; 5 Pass with look records; r4-2, r4-3, r4-8 **wait for art** (their stock photos do not show the story).
- Grade 3 turned out to be REV-RD3's (claimed 25 s earlier). My Grade 3 fixes below stay pushed and are listed for RD3-FIX in `handed_to_RD3_FIX`; my Grade 3 verdicts and look records were withdrawn (no duplicate).
- Fixed: story pictures one page off in r3-1, r3-3, r3-4, r3-5, r3-8 (every page now its own g1-* picture); every page its own alt text (`alts:`); r3-9 friend Eli → Dov (as in its pictures); spelling and word items the lean lesson never teaches taken out of 9 checks (r3-4, r3-6, r3-7, r3-8, r3-9, r4-1, r4-4, r4-5, r4-6).
- Watch me highlights checked word by word in all 17: right.
- `mistakes.js reading`: 100 lessons, 0 found.
- Art order RD34 (17 scenes) for Dot: `docs/art-orders/RD34.md`.

## Next step
- When an RD34 row says READY TO PLACE: put it on the pages its row names (`pics:` and `alts:` in the lesson file), replay that lesson at 1366 and 390, write PLACED. Then r4-2, r4-3, r4-8 get their look records.

## For other seats (not done here)
- **RD-CORE (rd-unit.js):** (1) the check's taps come from the same story he practised on: a short second story for the check, as r7-2/r8-1 now have; (2) strands taught only in the big step (homophones, spelling, said-words) still sit in the Try pools: give each one Watch me line, or drop them; (3) the Story shelf has 40 slots but a full run fills 12-20.
- **Rebbe review after live:** r3-4 (eating inside in hard rain), r3-8 (Rabbi Akiva's mashal), r4-1 (Rabbi Pinchas ben Yair; confirm the source of the wells page or drop it).

## How to re-run
```
G2ONLY=reading/r3-1,... STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js > run.log
node /tmp/.../teach.js v2/app/reading/r3-1.js   # (scratch) prints each Watch me step and the words it lights
node docs/v2-all/program/mistakes.js reading
```
