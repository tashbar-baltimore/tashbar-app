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

- Robot play 1366 + 390 with misses: 32 plays FAILS 0 (at 6ed30bfea), recorded in play.json at bdfc5e142.
- Fresh review `docs/v2-gallery/reviews/pool-chk-gr-1.json`: 1 wrong answer + 6 MUSTs + 2 more, fixed in 9 lessons at bdfc5e142 (list in the review file); 18 replays FAILS 0; audit.json, passes.py, ledger.js updated.
- No look records: I played a local build only; the look link (tashbar-learning-v2--board-att1d7su.web.app) is not reachable from this session's network.

## Next (another session)
- Person look at 1366 and 390 on the look link + `look.js add` for all 16 (g3-58 g5-10 g5-14 g6-15 g6-19 g6-21 g6-22 g6-28 g6-30 were fixed by me, so another session records them).
- SHOULDs for the grammar owners are in the review file (g3-3 exclamation mark before it is taught, g3-24 L3[2] shown line, g6-15 and g6-22 mostly one pick pattern, g6-30 "a condition" untaught).

## How to run the checks
```
L="g3-3 g3-8 g3-11 g3-20 g3-24 g3-57 g3-58 g5-8 g5-10 g5-14 g6-15 g6-19 g6-21 g6-22 g6-28 g6-30"
node docs/v2-all/program/gr-check.js v2/app/grammar $L
node docs/v2-all/program/tworight.js grammar/g3-3 ...; node docs/v2-all/program/mistakes.js grammar/g3-3 ...
STDAUDIT=/tmp/aud.json G2SHOTS=/tmp/shots G2ONLY=grammar/g3-3,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
python3 docs/v2-all/program/audit.py /tmp/aud.json
```
