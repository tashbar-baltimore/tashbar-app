# M4-VER: Math Grade 4 VERIFY (checks), 18 lessons

Seat M4-VER, session_01A6aeydztWpWNa5jWaPmiTk, taken over 2026-12-22 06:30 UTC from L-45-PV (session_01BjtXCU9FTcXa3q6z37jCsb, no commit since 12-21 17:52, two-hour rule). Lock `claude/claim-m4-verify`. G4-FIX keeps its own M4 rows (add5 sub5 mul5a-c div5a-b shp5 adec5 grid5).

## Scope
g4-math pv5a pv5b pv5c pv5d fact12 expr5 cmp5 word5 fact5 ang5 efr5 mix5 afr5 dec5 unit5 area5 plot5 neg5.

## Done
- `node docs/v2-all/program/mistakes.js g4-math`: 28 lessons, 0 found (2026-12-22 06:32, at 040f9f585).
- Robot play + rules count at 1366 and 390: running (next commit has the result).

## Next step
1. Read the robot result; fix what fails; `python3 docs/v2-all/program/audit.py <aud.json>` for the rules count.
2. Regenerate the ledger (`python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js`) so the rows move to VERIFY (look).

## How to run the checks
- `G2ONLY=g4-math/pv5a,... STDAUDIT=/tmp/aud4.json node runj.js $PWD/v2/tests/g2-math-pv.js` (runj.js: launch chromium, call the module, print `{fails, oks}`), then `python3 docs/v2-all/program/audit.py /tmp/aud4.json`.
