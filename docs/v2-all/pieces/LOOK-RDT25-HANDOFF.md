# LOOK-RDT25 handoff (session_01NmKrTk5kHuBMGibe41kKrj, 2026-12-23)

| Field | Value |
|---|---|
| Seat / session | LOOK-RDT25 / session_01NmKrTk5kHuBMGibe41kKrj |
| Lock = work branch | `claude/amazing-edison-ybm929` |
| Base commit of `claude/v2-all` | 27832a2b0 |
| Ask | Person look (1366 + 390), teaching gate and look records for the 14 Grade 2 + 5 Review Room pages REV-RDT25 passed and fixed |
| Files touched | v2/app/reading/t0001 t0009 t0030 t0037 (.js), review-room/lessons/T-0001 0009 0030 0037.json, v2/app/reading/rd-room.js (2 display lines) |

- **Done:** 14/14 pass, 0 wrong. 10 look records at 834fa5273 -> DONE. 4 pages fixed (see `docs/v2-gallery/reviews/look-rdt25-1.json`); their rules (audit.py) and play (play.json) are re-recorded at the fixed files.
- **Tests:** g2-math-pv.js 28 plays FAILS 0 (before), 10 + 8 replays FAILS 0 (after); mistakes.js reading 0 found; audit.py 772 meet; rr2stage.js rebuild of the 4 equals the pages.
- **Next step (someone else):** a DIFFERENT fresh reviewer looks at t0001 t0009 t0030 t0037 at 1366 and 390 and runs `look.js add` (this seat fixed them, so it cannot).
- **Decided:** fixes kept to wording and pictures; no redesign. Picture choices from the catalog: bullfrog (frog by the pond), ws-w-penguin (penguin on ice).
- **Rule still failing:** none known. A Claude look, not a person's; the look link names the board channel, the play was on a local build.
- **How to re-run:** `G2ONLY=reading/t0001,... STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`

## Then LOOK-RD3 (same session)
- **Done:** Grade 3 reading r3-1 r3-2 r3-4 + t0003 t0010 t0017 t0024 t0031 t0038 t0045: 10/10 pass, 0 wrong; 9 look records at 256eb8af4 (`docs/v2-gallery/reviews/look-rd3-1.json`). r3-4 check item fixed (named its own answer); rules and play re-recorded.
- **Next step (someone else):** a different fresh reviewer looks at r3-4, and at t0001 t0009 t0030 t0037 from LOOK-RDT25.
- **Branch:** all on `claude/amazing-edison-ybm929`, not yet in `claude/v2-all` (this seat may push only its own branch; the coordinator brings it in).

## Then LOOK-RD4 (same session)
- **Done:** Grade 4 reading r4-2 r4-3 r4-8: 3/3 pass, 0 wrong, no change; 3 look records at 28ffe0dc6 (`docs/v2-gallery/reviews/look-rd4-1.json`, with the exact replay command).
- **For the reading owner (should-fix, not done here):** off-skill recall items in the checks of r4-2 and r4-3.
- **Still waiting on a different reviewer:** r3-4, t0001, t0009, t0030, t0037 (fixed by this session).
- **Next open reading gap (not claimed):** r4-1, r4-4, r4-5, r6-2, r7-1, r8-1, r8-3 need their rules and play re-run (VERIFY checks).
