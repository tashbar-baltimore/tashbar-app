# G5-TAIL HANDOFF: Grammar Level 5, rows g5-19..34 and g5-50..68 (Monday core)

Seat G5-TAIL, session_018i8rBwim55m2qdX1ffV1cc. Works straight on `claude/v2-all` (pushes there; `claude/sharp-dijkstra-mhxke1` mirrors it).

**Took GR-B over 2026-12-22 05:16 UTC** (2-hour rule: no GR-B commit since 03:1x, no open pull request; written in `program/monday.json`, GR-B split rules now point to G5-TAIL). Brought core-gr-b's finished g5-19..23 and g5-50..54 into v2-all (files + their game levels OW5, OM5, PP5, SB5, JW5, AJ5, AO5, Case Files G523, G551, G554, wired again with `pieces/GR-B-wire.py`); robot replay on v2-all: all ten FAILS 0 (Done at 1366 3 stars, 390 with misses 2 stars). core-gr-b's g5-16..18 copies were NOT brought (v2-all has GR-A's), and gr-unit.js stays GR-A's.

## GR5-FIX2 taken over (2026-12-22 08:40 UTC; quiet since 06:00)
Its finished work on `claude/elegant-planck-mg8py6` merged into v2-all (scene rule on 13 lessons, game halves OG5, IP5, AP5 for g5-16..18, review fixes on 46, 48). Fresh reads: `gr5fix2-second-read.json` (8 Fix first: more right orders, g5-45 key, g5-46 builds with two right sentences, plain lines), fixed; `gr5fix2-third-read.json` (7 Ready, g5-1 one more), fixed; `gr5fix2-g5-1-fourth-read.json` Ready. Robot on the 23 rows FAILS 0. Grade 5 grammar lessons taken off the MISTAKES baseline (0 found on all).
Audit: all 68 Grade 5 grammar lessons meet every rule. Ledger: 68 built, 58 VERIFY (look); 10 (6, 10, 13, 35, 37, 38, 41-44) stale only because GR-A's maker change touched their .html at 05:14: robot replay running (rob.out ALLDONE10), then audit + ledger.

## Rows 55-68 (taken over 2026-12-22 05:35 UTC: GR-BUILD and Z-GRAM-G5 quiet since 02:48; split rule in `program/monday.json`)
| Row | Code | Skill | Book | Game level | product | gr-check | tworight | mistakes |
|---|---|---|---|---|---|---|---|---|
| g5-55 | GRAM.L05.44 | -er and -est | B2 | Switch Yard ER5 | 3 | clean | 0 | 0 |
| g5-56 | GRAM.L05.45 | more and most | B1 | Switch Yard MO5 | 3 | clean | 0 | 0 |
| g5-57 | GRAM.L05.46 | good, better, best; bad, worse, worst | B4 | Switch Yard GB5 | 3 | clean | 0 | 0 |
| g5-58 | GRAM.L05.47 | adverbs | B5 | Switch Yard AD5 | 3 | clean | 0 | 0 |
| g5-59 | GRAM.L05.48 | how-much adverbs (very, too, so) | B2 | Switch Yard VS5 | 3 | clean | 0 | 0 |
| g5-60 | MECH.L05.12 | envelope and letter | B1 | Case Files G560 | 0 | clean | 0 | 0 |
| g5-61 | GRAM.L05.49 | adverbs that compare | B4 | Switch Yard AC5 | 2 | clean | 0 | 0 |
| g5-62 | GRAM.L05.50 | no-words and contractions | B5 | Switch Yard NW5 | 3 | clean | 0 | 0 |
| g5-63 | GRAM.L05.51 | double negatives | B2 | Switch Yard DN5 | 3 | clean | 0 | 0 |
| g5-64 | GRAM.L05.52 | combine two sentences | B1 | Switch Yard CB5 | 3 | clean | 0 | 0 |
| g5-65 | MECH.L05.13 | commas after an opening word, colons | B4 | Case Files G565 | 0 | clean | 0 | 0 |
| g5-66 | GRAM.L05.53 | a phrase that tells which one | B5 | Switch Yard WP5 | 3 | clean | 0 | 0 |
| g5-67 | GRAM.L05.54 | a phrase that tells where, when or how | B2 | Switch Yard WH5 | 3 | clean | 0 | 0 |
| g5-68 | GRAM.L05.55 | me, him, us, them after with, to, for | B1 | Switch Yard PN5 | 3 | clean | 0 | 0 |
Who's right follows plan 3L4 (55 A, 56 Y, 57 B, 58 T ... 68 Y; big = next, check = the one after). Robot after the review fixes: 55-68 all FAILS 0 (Done 1366 3 stars, 390 with misses 2 stars); `v2/tests/case.js` FAILS 0. `game-mistakes.js switch-yard` 206 levels clean.
Review 1: `docs/v2-gallery/reviews/grammar-g5-tail-55-68-fresh1.json`: 5 Fix first (55, 58, 63, 64, 67: right sentences a build marked wrong; 62: cannot -> can't taught wrong). All fixed (alt orders, cannot rule, than Nosson, Zeidy, highlights, game rows CB5 17, NW5 3/14, AC5 13, DN5 18, PN5); 65's big moment now builds two lines. Second read of every fixed row: `grammar-g5-tail-fixed-second-read.json` (7 Fix first: more right sentences builds missed); fixed; third read `grammar-g5-tail-third-read.json` (all 7 overall 4, none below 3; its small items fixed too). 26-27: `grammar-g5-tail-26-27-third-read.json` then `-fourth-read.json`: Ready. Audit 2026-12-22 08:30: every G5-TAIL row (19-34, 50-68) meets every rule except 26-27 before the fourth read.
Shared cause found by three reviews: a build marks a right sentence wrong when words can move or drop (tworight.js tries only time words and 'that'). Fixed row by row with alt / notRight; worth a tworight.js check for adverbs, phrases and droppable words (GR-A or the checker's owner).
'Sharp!' praise changed to 'You got it!' in all 35 rows (plain words); robot replay of all 35 started 08:40 (rob.out ALLDONE6). Earlier fixes found by review 2: highlight indices count punctuation as tokens (fixed in 26, 27, 30-33, 55-58).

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
1. Every Grade 5 grammar row (1-68) is built and in v2-all; every G5-TAIL row reviewed and fixed.
2. When the robot replay of 19-34 and 50-68 finishes: audit.py with all d*.json, ledger.js --play, passes.py, mk.py, ledger.js; push.
3. Not mine: g5-39, 46, 48 (GR5-FIX2) have fixes on branch claude/elegant-planck-mg8py6 (last commit 06:00) not yet in v2-all.
4. Then: the next unowned or stalled batch on the ledger. Left for a person: look at every rung at 1366 and phone; Chromebook end-to-end.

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
