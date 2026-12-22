# REV-RDT68 handoff (fresh review + look of the Grade 6 and Grade 8 Review Room reading pages)

| Field | Value |
|---|---|
| Seat / session | REV-RDT68 / session_01BjE2DdCNdE5tUAN1p9Ny6u (claimed 2026-12-22 19:45 UTC) |
| Lock branch | `claude/claim-rev-rdt68`; work branch `claude/gracious-turing-60oplx`, merged into `claude/v2-all` |
| Base commit of `claude/v2-all` | cf60bfc06 |
| HoS ask | MONDAY: core by Dec 28, reading included; "a person looks at 1366 and phone size" |
| Files I changed | `review-room/lessons/T-0015 T-0022 T-0029 T-0034 T-0041 T-0048 T-0050.json` (data only) and the pages `rr2stage.js` makes from them; `docs/v2-gallery/reviews/rev-rdt68-1.json`; `program/looks.json` |
| Shared files NOT edited | `v2/app/reading/rd-room.js`, `rd-unit.js` (RD-CORE), `rr2stage.js` |
| Builder | RD-CORE (rr2stage.js); owner row WS1-CONNEC |

## Done
- Two fresh reviewer agents (one per grade) read every page, twin and check; I re-checked each must-fix against the passage before fixing. 14/14 pass, 0 wrong keys.
- Robot: 28/28 Done at 1366 (all right) and 390 (with misses) at cf60bfc06; after the fixes all 7 changed pages replayed at both sizes, 14/14 Done. Looked at t0008 (390 sheet), t0027 (1366 sheet), t0029 watch (390, after the fix).
- Fixed in 530f44bfc: t0029 premise, t0041 sums, t0034 title, t0015 check text, t0022 twin alibi, t0048 and t0050 labels.
- Look records for 9 (t0007 t0020 t0027 t0034 t0041 t0048 t0008 t0029 t0043).

## Since
- 22:30 UTC: t0050 fixed (irony item, tip row, 'a real Hillel'), re-checked fresh, replayed; rules check and play re-recorded for all 9 changed pages. 14 of 14 look records. Seat DONE, claim released.
- t0013 t0015 t0022 t0036 fixed (7d50aaa90, 8d2bf8daa), fresh re-check passed, replayed, look records added (13 of 14).
- t0050: check allusion replaced (Noach); practice drift left for its owner.

## Next step (was)
Fix the five with a 3 (see `threes`/`should_fix` in rev-rdt68-1.json), in the Review Room JSON, then `node docs/v2-all/program/rr2stage.js T-00NN`, replay, a fresh re-read, then their look records:
- t0013: one demo step on problem and turning point; one fair-summary item on the main story.
- t0015: split tip row 3; fix scene 8 pickHint; one demo step on the turning point.
- t0022: demo steps for "reveals a character" and "leads to a decision".
- t0036: define span and deck; 'more than a thousand' (St. Louis); 'not long before' (sailors).
- t0050: practice on irony and allusion in the speech; a new allusion in the case.

## Rebbe after live
t0008 Rambam's levels and the 'cheerful face' source; t0013 carrying on Shabbos (eruv), raffle; t0041 'a website cannot be read on Shabbos'.

## How to re-run
```
G2ONLY=reading/t0034,... STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/mistakes.js reading
```
