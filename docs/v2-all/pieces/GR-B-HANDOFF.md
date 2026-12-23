# GR-B HANDOFF: Grammar Level 5, the 38 missing rungs (Monday core, seat GR-B)

Branch `claude/core-gr-b` (from claude/v2-all + the CORE tracker). Board row: STATUS.md section Q, GR-B. Tracker: CORE.md (core.js writes it).

## Done
- Plans written: g5-21..34 (end of `grammar-3L3-G5D-PLAN.md`), g5-55..68 (end of `grammar-3L4-G5D-PLAN.md`); Who's right? cycle and books there.
- g5-46, g5-48: REV3 must-fixes (other right builds in alt, a show line on the There is build, decoys from the sentence, PUT ask says where). Need a fresh re-review.
- g5-37, g5-39: their passing reviews were already on file (rd2, rd3); audit.py re-run: both meet every rule except S1 (baseline).
- Built and wired (program.json row, test list, half.js, game level), gr-check, tworight, choices clean, mistakes only S1, robot Done at 1366 and 390 with misses, screens looked at:
  g5-16 (OC5), 17 (IP5), 18 (AQ5), 19 (OW5), 20 (OM5), 21 (PP5), 50 (JW5), 51 (Case Files G551), 52 (AJ5), 53 (AO5), 54 (Case Files G554). g5-22 (SB5) built and wired, robot running.
  12 of 38 on day 1; 26 left for Dec 23-25 (about 9 a day): on pace.
- Case Files levels: the wire script also writes bank.js and help.js (LHOW, LEX, LASK, LRULE) from the spec (keys ex, ask, rule).

## Exact next step
Build g5-23 (MECH.L05.04, Case Files), then 24-34, then 55-68 in row order, each: write `v2/app/grammar/g5-N.js` (+ html from g5-15.html), a spec json, `python3 docs/v2-all/pieces/GR-B-wire.py <spec.json>` (wires program.json, test list, half.js, Switch Yard level; Case Files levels for MECH rows by hand), then the checks below.

## Decisions
- Every new lesson: 2 of every 3 practice and check items are acts (tap, build, sort, find); mistakes.js shows only S1 (no scene) until GR-A's scene lands in gr-unit.js; then pick it up (git fetch origin claude/core-gr-a), never copy it.
- Who's right? right person: cycle Tzvi Hirsch, Avrumi, Yehuda, Binyamin from g5-16 (Together); big = next name, check = third after.
- Never name a lesson variable PV (it is the player).
- GR.pick and GR.who wrap show in a sentence box themselves: pass plain text (older lessons pass S(); harmless).
- Builds lowercase the first word's tile; a capitals lesson tests first-word capitals with taps, not builds.
- Every say line and the skill line: 8 words or fewer a sentence (the robot fails longer).
- Spec jsons for every lesson: scratchpad only; the game items are in the bank files.

## Open problems
- S1 for every new lesson waits on GR-A.
- Fresh reviews: GR-A (reviewer of Grammar 5 in core-batches.json) or anyone who did not build them.

## How to run the checks
```
node docs/v2-all/program/gr-check.js v2/app/grammar g5-16
node docs/v2-all/program/tworight.js grammar/g5-16
node docs/v2-all/program/mistakes.js grammar/g5-16
node docs/v2-all/program/game-mistakes.js switch-yard
STDAUDIT=<f.json> G2SHOTS=<dir> G2ONLY=grammar/g5-16 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js   # 1366 and 390 with misses
python3 docs/v2-all/program/audit.py <f.json>; node docs/v2-all/program/ledger.js; node docs/v2-all/program/core.js
```


## 2026-12-23: closed into the shared build
CORE asked to merge claude/v2-all and keep the better version of each lesson. claude/v2-all already has all 68 g5 rungs. Kept v2-all for all 14 overlapping lessons (see STATUS row GR-B for why); the branch now equals claude/v2-all plus this note and the row. Comparison script: counts of practice/check acts per lesson, mistakes.js on both versions. Nothing left for this seat.
