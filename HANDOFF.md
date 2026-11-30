# HANDOFF: G4-LANG.MECH (LANG.MECH.L05.02, .03)
Owner: https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor
Lock branch: claude/claim-G4-LANG.MECH. Work branch: claude/work-G4-LANG.MECH-1.

## Done
- Plan updated to master prompt 4.3 (organizer only in .02; .03 learn 3 is a label on a real picture; real pictures in both lessons; 2 pictures ordered in docs/art-orders/QUEUE.md; check-question text fixes in the same pull request).
- Unit plan: docs/lesson-redesign/plans/G4-LANG.MECH.md (both lessons, every text in full, every check question read with a verdict, HOW boxes written, read-aloud check, capped list, pattern check).
- Visual Support Plan: docs/visual-plans/LANG.MECH.L05.md.

## Next
1. Plan review by one fresh reviewer (D1 step 3); fix every required point in the plan.
2. Build both lessons in src/U_G4_LANG_MECH.html (copy docs/lesson-redesign/UNIT-FILE-TEMPLATE.html): L(...) for .02 and .03, HOW(...) for their check questions.
3. In the SAME pull request (A10, version 4.3): fix the 4 unfair check questions (.02 check 2; .03 check 1, check 2, re 2) in src/CoreDataG5.html; HOW boxes (keyed on the fixed texts) in the unit file. Draw art/pics/lang-mech-comma-inside.svg with a catalog row. Link the ordered pictures (QUEUE.md lines 3-4) when the art desk delivers; until then use the interim art in the plan.
4. Lesson review (at most 3 rounds), look as a boy at 1366x768 and 390x844, bored-boy test, then the pull request. Delete this file in the last commit before it.

## Problems
- The .03 label's spot positions wait for the ordered street picture (or are set on the interim picture at build time).
