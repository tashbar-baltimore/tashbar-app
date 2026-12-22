# RD-TVER: VERIFY (checks) of the reading Review Room pages

| Field | Value |
|---|---|
| Seat / session | RD-TVER / session_01CJTs1dWh2xQj9JWjiAMBQE (claimed 2026-12-22 14:00 UTC; RD-CORE quiet since 03:16, RR-PLAYER/RR-TRY6 since 10:11) |
| Lock / work branch | `claude/claim-rd-tver` / `claude/relaxed-planck-76rgf1`, merged into `claude/v2-all` |
| HoS ask | Complete reading; teach clearly; test actual learning and gameplay |
| Files owned | none edited (checks only); results in `program/audit.json`, `program/play.json` |

## Done
- 34 pages `reading/t0001 t0003 t0004 t0006 t0007 t0008 t0009 t0010 t0013 t0014 t0015 t0016 t0017 t0023 t0024 t0025 t0026 t0027 t0028 t0029 t0030 t0032 t0033 t0034 t0035 t0037 t0044 t0045 t0046 t0047 t0048 t0049 t0050 t0052` (changed by RR-PLAYER/REV-RR/RR-TRY6 after their last pass):
  - `node docs/v2-all/program/mistakes.js reading ...`: 100 lessons, 0 found.
  - Robot play `v2/tests/g2-math-pv.js` on daa1c0ca2: **68 ok, 0 fail**, every page reaches Done at 1366 (3 stars) and 390 with misses (2 stars).
  - `audit.py`: all 34 meet every rule.
  - Ledger regenerated: all 34 moved from VERIFY (checks) to **VERIFY (look)**. Reading now: Grades 1-4 and 6 all VERIFY (look); G5 1 FIX (r5 owner WS1-CONNEC); G7-8 3 VERIFY (checks) are RD78-FIX's r7-2, r7-3, r8-1 (that seat is active).
- r1-3 and r1-4: I fixed them too, but RD12-FIX (session_01CJTs1fjDA4DPEqJgaU7aDy) had already fixed them at 13:58; its version is kept, mine dropped (no duplicate).

## Next step
- Person look at 1366 and phone size on the 34 t pages (look links: https://tashbar-learning-v2.web.app/reading/t00NN.html once published, or a local build of `v2/`). Not this seat's job (MONDAY rule 2).
- RD-TVER takes the next open job on the board.

## How to re-run
```
G2ONLY=reading/t0001,... STDAUDIT=aud.json G2SHOTS=shots node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js > run.log
# run.log -> {"fails":[],"oks":[...]} (lines starting " ok "), then:
python3 docs/v2-all/program/audit.py aud.json
node docs/v2-all/program/ledger.js --play <commit> run.json
git commit ...   # passes.py stamps a rules pass by the commit where its audit result first appears: commit audit.json, THEN run
python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js
```
