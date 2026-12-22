# M4-VER: Math Grade 4 VERIFY (checks), 18 lessons

Seat M4-VER, session_01A6aeydztWpWNa5jWaPmiTk, taken over 2026-12-22 06:30 UTC from L-45-PV (session_01BjtXCU9FTcXa3q6z37jCsb, no commit since 12-21 17:52, two-hour rule). Lock `claude/claim-m4-verify`. G4-FIX keeps its own M4 rows (add5 sub5 mul5a-c div5a-b shp5 adec5 grid5).

## Scope
g4-math pv5a pv5b pv5c pv5d fact12 expr5 cmp5 word5 fact5 ang5 efr5 mix5 afr5 dec5 unit5 area5 plot5 neg5.

## Done
- `node docs/v2-all/program/mistakes.js g4-math`: 28 lessons, 0 found (2026-12-22 06:32, at 040f9f585).
- Robot play (`v2/tests/g2-math-pv.js`) at 1366 (all right) and 390 (with misses), with the rules count, at 040f9f585: **36 ok, 0 fail**; all 18 reach Done at both sizes and **meet every rule** in audit.json (independent review on record, no score below 3). Nothing needed fixing.
- play.json and audit.json written; ledger regenerated: all 18 are now **VERIFY (look)**, batch M4-VERIFY-M4-VER (monday.json assigns them to M4-VER).

## Next step
- The person look at 1366 and phone size on the exact version (Nothing is DONE without it, MONDAY rule 2). Not something this seat can do.
- If a lesson's own files change before that look, run the robot and rules count again (commands below).

## How to run the checks
- `G2ONLY=g4-math/pv5a,... STDAUDIT=/tmp/aud4.json node runj.js $PWD/v2/tests/g2-math-pv.js` (runj.js: launch chromium, call the module, print `{fails, oks}`), then `python3 docs/v2-all/program/audit.py /tmp/aud4.json`.
