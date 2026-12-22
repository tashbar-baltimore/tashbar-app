# G5-TAIL HANDOFF: Grammar Level 5, rows g5-19..34 and g5-50..54 (Monday core)

Seat G5-TAIL, session_018i8rBwim55m2qdX1ffV1cc. Works straight on `claude/v2-all` (pushes there; `claude/sharp-dijkstra-mhxke1` mirrors it).

**Took GR-B over 2026-12-22 05:16 UTC** (2-hour rule: no GR-B commit since 03:1x, no open pull request; written in `program/monday.json`, GR-B split rules now point to G5-TAIL). Brought core-gr-b's finished g5-19..23 and g5-50..54 into v2-all (files + their game levels OW5, OM5, PP5, SB5, JW5, AJ5, AO5, Case Files G523, G551, G554, wired again with `pieces/GR-B-wire.py`); robot replay on v2-all: all ten FAILS 0 (Done at 1366 3 stars, 390 with misses 2 stars). core-gr-b's g5-16..18 copies were NOT brought (v2-all has GR-A's), and gr-unit.js stays GR-A's.

## Rows 24-28 (built by G5-TAIL from GR-B's plan rows)
| Row | Code | Skill | Book | Switch Yard | gr-check | tworight | mistakes | robot |
|---|---|---|---|---|---|---|---|---|
| g5-24 | GRAM.L05.20 | strong action verbs | B5 | SV5 Pounded, Whispered, Raced | clean | 0 | 0 | FAILS 0 |
| g5-25 | GRAM.L05.21 | verb matches its subject (phrase; and) | B2 | AG5 The Box of Maps Is | clean | 0 | 0 | FAILS 0 |
| g5-26 | GRAM.L05.22 | past, present, future; -ed spelling; six changing verbs | B1 | TN5 Yesterday, Every Day, Tomorrow | clean | 0 | 0 | see rr26 |
| g5-27 | GRAM.L05.23 | keep one time in a story | B4 | KT5 Stay in the Past | clean | 0 | 0 | see rr27 |
| g5-28 | GRAM.L05.24 | main verb and helping verb | B5 | MH5 Will Ring, Has Not Seen | clean | 0 | 0 | see rr28 |
Who's right: 24 T/A/Y, 25 A/Y/B, 26 Y/B/T, 27 B/T/A, 28 T/A/Y (Together/big/check).
Review: `docs/v2-gallery/reviews/grammar-g5-tail-24-28-fresh1.json` (fresh agent), then a second fresh read of the fixes.
Claimed 2026-12-22 03:55 UTC from GR-B's 24-34 to keep Grade 5 on pace (GR-B keeps 24-28). Written in `program/monday.json` (seat + split) on v2-all f14c8d4be.

## Done
| Row | Code | Skill | Book | Game level | gr-check | tworight | mistakes | robot 1366 / 390 with misses |
|---|---|---|---|---|---|---|---|---|
| g5-29 | GRAM.L05.25 | has, have, had + the past form | B2 | Switch Yard HV5 Has Climbed, Had Rested | clean | 0 fail | 0 | Done 3 stars / Done 2 stars |
| g5-30 | GRAM.L05.26 | linking verbs | B1 | Switch Yard LK5 Seemed, Felt, Became | clean | 0 fail | 0 | Done / Done |
| g5-31 | MECH.L05.05 | titles (marks, slanted) and product names | B4 | Case Files G531 Titles and Brands (20 documents) | clean | 0 fail | 0 | Done / Done |
| g5-32 | GRAM.L05.27 | irregular verbs (past vs third form) | B5 | Switch Yard IR5 Went, Gone, Rung | clean | 0 fail | 0 | Done / Done |
| g5-33 | GRAM.L05.28 | a pronoun matches its noun; say the name again | B2 | Switch Yard AN5 His, Their, Its | clean | 0 fail, 2 W7 warnings (the show names the whole sentence) | 0 | Done / Done |
| g5-34 | GRAM.L05.29 | this, that, these, those, who, what, which | B1 | Switch Yard DQ5 This, Those, Who, Which | clean | 0 fail | 0 | see play34 |

Every row: program.json row (lesson + game), test list in `v2/tests/g2-math-pv.js`, `games/half.js` line, game level (wired with `pieces/GR-B-wire.py`). `game-mistakes.js switch-yard` and `case` clean. `v2/tests/half.js` 0 fails; `v2/tests/case.js` 0 fails (24 ok).
Who's right? follows the plan's cycle (29 A, 30 Y, 31 B, 32 T, 33 A, 34 Y; big = next, check = the one after).

**Shared fix (GR-B's level, found because it crashed case.js for every lesson):** Case Files G523 #6 "June, 9 1904" had no one-word key (the test crashed on null); now "June 9 1904". G523 #10 and #13 had the tapped word twice on the note (the ... the): now "the Night of a Storm", "the boat in a harbor". GR-B: please keep these when you merge.

## Exact next step
1. Rows 29-34: done, reviewed twice (fresh1 + fresh2), in v2-all. Rows 19-23, 50-54: GR-B's reviews stand; in v2-all.
2. Rows 24-28: fix what `grammar-g5-tail-24-28-fresh1.json` finds; second fresh read; robot again; `python3 docs/v2-all/program/audit.py`; ledger regen; push to v2-all.
3. Then the next unowned or stalled Grade 5 batch on the ledger (BUILD rows of Grammar 5).

## Decided and why
- Built on core-gr-b's maker and wire script (not v2-all's), the same base as GR-B's 16-23 and 50-54, so the six land the same way.
- "will have" (plan row g5-29) is taught (4th teach card and items), after review 1 said not to drop a required skill.
- g5-31 overlaps Grade 6's g6-38 on title marks; Grade 5 stays on choosing the mark and adds product names; where the period goes after a closing mark is left to g6-38.
- Every title and brand in g5-31 is made up (no real books or products).

## Open problems
- Person look at 1366 and phone on the exact version: not done by a person (robot screenshots looked at by the builder: hook, together build, teach, phone practice on the note scene; slanted titles render).
- S1 (the scene rule) passes today through GR-A's scene in the maker; when GR-A's next maker change lands, re-run the robot on all six.

## How to run the checks
```
node docs/v2-all/program/gr-check.js v2/app/grammar g5-29      # and 30..34
node docs/v2-all/program/tworight.js -w -v grammar/g5-29
node docs/v2-all/program/mistakes.js grammar/g5-29
node docs/v2-all/program/game-mistakes.js switch-yard ; node docs/v2-all/program/game-mistakes.js case
STDAUDIT=<f.json> G2SHOTS=<dir> G2ONLY=grammar/g5-29 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js
node docs/v2-all/program/run-test.js $PWD/v2/tests/half.js ; node docs/v2-all/program/run-test.js $PWD/v2/tests/case.js
```
Game specs (wire inputs) are in the scratchpad only, as GR-B does; the items themselves are in the bank files.
