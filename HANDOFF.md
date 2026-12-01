# HANDOFF: G7-READ.VOC batch 1 (READ.VOC.L08.01, .03, .02, .04)

Lock branch: claude/claim-G7-READ.VOC (session_01WBvMWzx3Td2o7pL3bLtjDf). Work branch: claude/work-G7-READ.VOC-1.

## Done
- `src/U_G7_READ_VOC.html` (already named in `src/Units.js`): the first four lessons in the boy's order, master prompt 5 shape (flow 'explicit', today "I can ...", bridge, review Try it first, worked I-do card, we do, you do with a big moment, a chavrusa teach-back card, real library pictures). HOW boxes for every check and re-teach question, LOCKED (a later pack cannot overwrite them; fix them in the unit file).
- Show me fixes inside the unit file: .01 boxes survive `packs/HowToDo3.html`; the .01 Pesach box is keyed to the question the player shows; the .02 DRAFT dictionary entry prints on one line (it was too small on a phone); the .04 obsolete re-teach question carries its clue ("...; the new highway was not on it.").
- Review round 1 fixes (all must-fix and should-fix items): .03 edit rebuilt (wrong war/peace root, proved by each sentence, one right root word stays); .04 edit rebuilt (Shimon's four guesses, three fail the sentence test, one stays); .04 storymap now ends in a keep-or-fix decision (the dictionary disagrees); every review Try it only sets the task (rule in its help); .02 loquacious traps removed; STOCK help no longer gives the DRAFT answer, its meanings are the choices; .02 hook explains with HULL/RIGGING; .01 storymap, organizer row and edit (five lines, three wrong) changed; .04 hook no longer hyperbole; bowsprit pin moved.
- Plan: `docs/lesson-redesign/plans/G7-READ.VOC.md`. Visual Support Plan: `docs/visual-plans/READ.VOC.L08.md`.
- Quality gate (QUALITY_V5=1, kid page): 0 fails; OBK.err clean. Audit at 1366x768 and 390x844: all mastered, 0 page errors. Sheets: `proof/G7-READ.VOC-1/` (delete before the pull request).

## Next
- Send the fixed screens back to the same reviewer once, then the pull request "New Lessons G7-READ.VOC batch 1".
- Batch 2: .05 .06 .07 .08. Who's right? is in .01 and .03 (not in two lessons in a row, at most half the unit: whorepeat), so .05 or .06 may have one, not both. Batch 1 is all `explicit`, so up to 4 lessons of the unit may open puzzle-first.

## Problems / unsure
- The .01 Pesach check is a typed answer in the bank, but the player shows choices (idiom, metaphor, simile). Idiom is not taught here; the answer (simile) is fair.
- The ship picture is small on a phone (the label kit has no crop setting); pins are distinct.
- Other unit files' KEEP() helpers can still be overwritten by a pack that writes TL_DO[id].q[question] in place.
