# REC-RD: coordinator handoff (session_01NmKrTk5kHuBMGibe41kKrj, 2026-12-23)

**Merge:** branch `claude/amazing-edison-ybm929` = `claude/v2-all` 8d763c288 + record and board files only. **No file under `v2/` (except the generated `v2/app/program/data.js`) or `review-room/` differs.** It merges into `claude/v2-all` without conflicts as of 2aab93069 (re-merged; no reading file changed between 8d763c288 and 2aab93069).

**Records it adds (8 reading lessons, files identical to v2-all 8d763c288):**
| Lesson | Grade | Rules (audit.json) | Robot play (play.json) | Ledger before → after |
|---|---|---|---|---|
| reading/r5-1 | 5 | meets, stamp 60b4f0323 | 1366 + 390, 0 fails, c7de311a8 | VERIFY (checks) → VERIFY (look) |
| reading/t0026 | 5 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |
| reading/t0047 | 5 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |
| reading/r7-1 | 7 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |
| reading/t0030 | 2 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |
| reading/r6-2 | 6 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |
| reading/r8-1 | 8 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |
| reading/r8-3 | 8 | meets, 60b4f0323 | 0 fails, c7de311a8 | checks → look |

**Counts, reading rows of LEDGER.md:** before (v2-all 8d763c288) 91 DONE, 8 VERIFY (checks), 2 VERIFY (look). After: 91 DONE, 0 VERIFY (checks), 10 VERIFY (look).
Whole program (passes.py), measured on 8d763c288: rules stale 19 → 11, play stale 15 → 11 (only these 8 change). On 2aab93069 after this branch: rules stale 11, play stale 10.

**Runs:** 16 plays FAILS 0 on c7de311a8 (rerun of the 16 plays FAILS 0 at 2bd4bfb34); audit.py 772 of 772 meet. Headless Chromium emulation at 1366x768 (all right) and 390x844 (with misses). Not a real Chromebook or phone, no frame-rate, audio or microphone test, not a person's look.

**Excluded:** this session's 22 superseded look records (LOOK-RDT25/RD3/RD4) are not in looks.json (0 records by this session); LOOK-RD25's stand. Lesson fix proposals stay in `LOOK-RDT25-PROPOSED.patch`, not applied.

**Still open, not checks (another session):** looks for all 10. r6-2 r7-1 r8-1 r8-3 (with r4-1 r4-4 r4-5) were looked at by COORD 08:02 and NOT passed (feel 2: one still picture, text boxes): builder work on the gr-unit/rd-unit scene first. r5-1 t0026 t0030 t0047 need a second reviewer after POOL-LOOK-RD's fixes. r7-2 r7-3 per POOL-LOOK-RD.

**Replay:** `G2ONLY=reading/r5-1,reading/t0026,reading/t0047,reading/r7-1,reading/t0030,reading/r6-2,reading/r8-1,reading/r8-3 STDAUDIT=aud.json node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js && python3 docs/v2-all/program/audit.py aud.json`
