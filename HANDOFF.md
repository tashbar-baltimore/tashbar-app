# HANDOFF: G4-LANG.MECH (LANG.MECH.L05.02, .03)
Owner: https://claude.ai/code/session_01TScHB4vrjjV8VuRNN2QCor
Lock branch: claude/claim-G4-LANG.MECH. Work branch: claude/work-G4-LANG.MECH-1.

## Done
- Unit plan: docs/lesson-redesign/plans/G4-LANG.MECH.md (both lessons, every text in full, every check question read with a verdict, HOW boxes written, read-aloud check, capped list, pattern check).
- Visual Support Plan: docs/visual-plans/LANG.MECH.L05.md.

## Next
1. Plan review by one fresh reviewer (D1 step 3); fix every required point in the plan.
2. Build both lessons in src/U_G4_LANG_MECH.html (copy docs/lesson-redesign/UNIT-FILE-TEMPLATE.html): L(...) for .02 and .03, HOW(...) for their check questions.
3. A separate small pull request on src/CoreDataG5.html for the 4 unfair check questions (.02 check 2; .03 check 1, check 2, re 2), and update the HOW keys to match.
4. Lesson review (at most 3 rounds), look as a boy at 1366x768 and 390x844, bored-boy test, then the pull request. Delete this file in the last commit before it.

## Problems
- The 4 unfair check questions live in a shared file (src/CoreDataG5.html); the unit file cannot fix their text, only their "How to do it" boxes.
