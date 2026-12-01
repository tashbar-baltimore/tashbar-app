# HANDOFF: G7-READ.VOC batch 1 (READ.VOC.L08.01, .03, .02, .04)

Lock branch: claude/claim-G7-READ.VOC (session_01WBvMWzx3Td2o7pL3bLtjDf). Work branch: claude/work-G7-READ.VOC-1.

## Done
- `src/U_G7_READ_VOC.html` (already named in `src/Units.js`): the first four lessons in the boy's order, master prompt 5 shape (flow 'explicit', today "I can ...", bridge, review Try it first, worked I-do card, we do, you do with a big moment, a chavrusa teach-back card, real library pictures). HOW boxes for every check and re-teach question.
- Show me fixes inside the unit file: HOW boxes now survive the older `packs/HowToDo3.html` writing over them (.01); the .02 DRAFT / PROVISIONS dictionary text now prints on one line (it printed too small to read on a phone).
- Plan: `docs/lesson-redesign/plans/G7-READ.VOC.md` (SKILL / BUILDS ON / READY WHEN). Visual Support Plan: `docs/visual-plans/READ.VOC.L08.md`.
- Quality gate (QUALITY_V5=1, kid page): 0 fails for the four lessons; OBK.err clean. Audit at 1366x768 and 390x844: all mastered, 0 page errors. Sheets: `proof/G7-READ.VOC-1/` (delete before the pull request).
- "Check answers never taught" for these four lessons: 4, the same as on main.

## Next
- Independent review (master prompt 5 brief), fix, then the pull request "New Lessons G7-READ.VOC batch 1".
- Batch 2: .05 .06 .07 .08. Who's right? is in .01 and .03 (not in two lessons in a row, at most half the unit: whorepeat), so .05 or .06 may have one, not both. Batch 1 used no puzzle-first flow, so up to 4 of the unit may.

## Problems / unsure
- The .01 Pesach check is a typed answer in the bank, but the player shows it with choices (idiom, metaphor, simile). Idiom is not taught in this lesson; the answer (simile, from "as busy as a bee") is fair.
- Other unit files' KEEP() helpers have the same weakness the HOW fix here closes: a pack that writes TL_DO[id].q[question] in place still overwrites them.
