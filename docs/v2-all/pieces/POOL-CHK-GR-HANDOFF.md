# POOL-CHK-GR handoff (session_01GJ5WbBubJoDK7kDg9cvjmd, claimed 2026-12-23 06:20 UTC)

| Field | Value |
|---|---|
| Seat | POOL-CHK-GR (MONDAY.md seat table) |
| Lock branch | `claude/claim-pool-chk-gr` |
| Work branch | `claude/quirky-goldberg-xznb5g` (pushed into `claude/v2-all`) |
| Base commit of `claude/v2-all` | see `git log` of the claim commit |
| Ask (COORD 06:20 UTC, Meir 12:56 AM ET) | Rules check and robot play at both sizes, then the look, for 16 grammar lessons; record with `look.js add`; regenerate the ledger |
| Lessons | g3-3 g3-8 g3-11 g3-20 g3-24 g3-57 g3-58; g5-8 g5-10 g5-14; g6-15 g6-19 g6-21 g6-22 g6-28 g6-30 |
| I built or fixed none of them | yes |

## Done
- Static checks on the current files (06:25 UTC): gr-check (no answer-position pattern), tworight 0 to look at, mistakes 0 found, hint-answer 1 pointer (g6-21 we1 hint "How, when, or where?" lists the three choices; not a give-away).

## Next
- Robot play 1366 + 390 with misses (`run-test.js v2/tests/g2-math-pv.js`, STDAUDIT), audit.py, fresh review file `docs/v2-gallery/reviews/pool-chk-gr-1.json`, fix what fails, `look.js add`, passes.py + ledger.js.

## How to run the checks
```
L="g3-3 g3-8 g3-11 g3-20 g3-24 g3-57 g3-58 g5-8 g5-10 g5-14 g6-15 g6-19 g6-21 g6-22 g6-28 g6-30"
node docs/v2-all/program/gr-check.js v2/app/grammar $L
node docs/v2-all/program/tworight.js grammar/g3-3 ...; node docs/v2-all/program/mistakes.js grammar/g3-3 ...
STDAUDIT=/tmp/aud.json G2SHOTS=/tmp/shots G2ONLY=grammar/g3-3,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
python3 docs/v2-all/program/audit.py /tmp/aud.json
```
