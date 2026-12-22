# RD-BUILD-78 handoff (Reading Grades 7-8: build the missing rungs)

Owner: session_018i8rBwhE34cMn3CJDcfZoX, lock `claude/claim-rd-build-78`, work branch `claude/magical-goodall-5wdrma` → claude/v2-all.
Split from RD-BUILD (session_019CjfB7TnqrweK5ngBHPyJm) on 2026-12-22 03:20 UTC: RD-BUILD keeps RDG.L01-L05; this seat builds
RDG.L07.01-05 and RDG.L08.01-05. Reviewer: RD-FIX (a fresh reviewer agent that did not write them). Due: builds 2026-12-25, verify 2026-12-26.

## How (same as r6-*, seat RD2)
- Source: `docs/v2-all/khaver-core` canva.md section 4 (her Expressions: Characters chapter shape; Summarizing in 5 steps; Context Words;
  test-taking card); our own frum stories, our own words. Shape and rules: `pieces/reading-rd2-HANDOFF.md`, r6-1..r6-5 as the model.
- Each lesson: `v2/app/reading/r7-N.js` + `.html` (copy r6-1.html), program.json lesson path, the LESSONS line in v2/tests/g2-math-pv.js,
  half.js line (The Word Tower floor), art from art/ only.
- Checks: `node docs/v2-all/program/mistakes.js reading/r7-N -v`, `node docs/v2-all/program/tworight.js`, `node docs/v2-all/program/gr-check.js`,
  `G2ONLY=reading/r7-N STDAUDIT=<f> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`, `python3 docs/v2-all/program/audit.py <f>`,
  then `python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js`.

## Done
- 2026-12-22 03:20 UTC: claim (STATUS K, monday.json split, batches.json READING-7/8).

## Next step
- r7-1 (RDG.L07.01, a word part that unlocks new words).
