# Picture tasks that make him think (HoS 2026-12-03)

The HoS, looking at the "label the picture" tasks: *"What are we accomplishing here? And is this needed? Are we falling into repetitive patterns again?"* He approved this fix the same day: *"Do your recommendations ... Put it in for everyone else to see. All the other builders that made these mistakes also."*

## The rule (master prompt 5.3, section 4; CLAUDE.md, Teaching standard)
- **At most ONE picture task per lesson**, and it asks about what he READ. Good examples (Grade 2 chapter books, `src/U_G2_READ_BOOKS.html`):
  - "Look at Shmuli's face. Which sentence matches it?"
  - "Look at the card. Which sentence tells why it looks like this?"
  - "A picture shows one moment. Which sentence can it not show?"
  - Build it as an `evidence` Try it with the real page picture as its `m` (the picture now fills the reading panel).
- **A label task only when every label is a word he must read and understand to place it**: a new key word, a part he just learned, a reason or an effect.
- **Never:** labels he can place by looks alone (a character's name, a thing anyone can spot); a decoy that is simply not in the picture; the same picture task in every lesson of a unit.
- **Finding the sentence that proves it beats tapping things in a picture.**
- Before a pull request, ask of every task: **"What does he have to THINK to do this?"** If the answer is "nothing", cut it.
- The gate checks the part a computer can count: `picmax` (tests/lib/obquality.js), at most one label activity in a new or changed Round 2 lesson.

## Fixed
- Grade 2 chapter books READ.LIT.L03.02, .03, .05-.08 (live): two label tasks each (character names, absent decoys) became one "find the sentence" question (why, what next, how he feels) and one picture question on the real page picture. Books .04 and .09-.11 are built the same way before they ship.

## Still to fix (audit of main, 2026-12-03: 49 live label tasks outside the Grade 2 books, 32 good, 17 weak)
Whoever next works on one of these units fixes its row in the same pull request and marks it FIXED here. Most of these files are also in the open line-edit pull requests of 2026-12-02 (#1208, #1215, #1216, #1219, #1220, #1223, #1226); a fix waits for that pull request or merges it first.

| Where | Lesson (grade) | Why it is weak | Fix |
|---|---|---|---|
| src/CoreDataG1.html (learn) | LANG.SENT.L03.03 (2) | "Dovid" is a free tap; placing phrases on a photo does not test when vs where | sort the phrases into Who / Did / When / Where |
| src/CoreDataG3.html (learn) | LANG.GRAM.L03.03 (2) | two spots; the decoy "a bus" is plainly absent | FIXED 2026-12-03: the decoy is now "the flock" (he must know a zebra group is a herd) |
| src/CoreDataG4.html (learn) | LANG.GRAM.L03.06 (2) | trivial: "steaming" and "shiny" are placed by looks | FIXED 2026-12-03: now fixes a weak word ("the hot kettle" to "the steaming kettle") under the picture |
| src/U_G3_WRIT_PARA.html:80 (Try it) | WRIT.PARA.L04.03 (3) | phrases placed by looks; the same photo-detail template as L04.05 and G5 L06.07 | write one exact-detail sentence, or fix a weak sentence |
| src/U_G3_WRIT_PARA.html:163 (Try it) | WRIT.PARA.L04.05 (3) | repeat of the template above; absent decoy | fix a weak sentence |
| src/U_G4_LANG_USE.html:54 (learn) | LANG.USE.L05.02 (4) | esrog, lulav: known by sight | fix a general word (fruit to esrog) |
| src/U_G4_LANG_USE.html:115 (learn) | LANG.USE.L05.04 (4) | the letter-parts label again (6th in the app) | cloze: the formal closing (Sincerely vs Love) |
| src/U_G4_READ_COMP.html:595 (learn) | READ.COMP.L05.24 (4) | flower parts known by looks; a second label in the lesson | drop it; keep the insect label (:601) |
| src/U_G4_READ_COMP.html:622 (learn) | READ.COMP.L05.25 (4) | a second label in the lesson | cloze on what a map key does |
| src/U_G4_READ_FLU.html:545 (learn) | READ.FLU.L05.24 (4) | matched to fire vs lake by looks | mark the reading (how he reads each line) |
| src/U_G4_READ_LIT.html:641 (learn) | READ.LIT.L05.37 (4) | 3rd chapter-picture label in 4 lessons | evidence: tap the sentence that shows what he heard |
| src/U_G4_WRIT_PARA.html:415 (Try it) | WRIT.PARA.L05.20 (4) | chain and pedal known by looks; decoys "thing, stuff" trivial | fix a weak sentence |
| src/U_G5_LANG_MECH.html:42 (Try it) | LANG.MECH.L06.01 (5) | repeated letter template; the mechanics are never tested | fix "dear mendy" to "Dear Mendy," |
| src/U_G5_WRIT_PARA.html:23 (learn) | WRIT.PARA.L06.03 (5) | formal / friendly / simple placed by how people look | sort sentences into the 3 voices |
| src/U_G5_WRIT_PARA.html:194 (Try it) | WRIT.PARA.L06.07 (5) | the same snowy-street template as Grade 3 | fix a weak sentence |
| src/U_G6_SCI_LAND.html:210 (Try it, review) | SCI.LAND.L07.03 (6) | the same volcano label as L07.02, and a second label in the lesson | order: the path the magma takes |
| src/U_G7_SS_HIST.html:69 (Try it) | SS.HIST.L08.01 (7) | wall, tower, window: names by looks; "how it helped" is never asked | cloze or tap the reason each part helped |

Good label tasks to copy: READ.LV.L03.01/.03/.05 (he must decode each word), WRIT.HAND.L03.01 and WRIT.PARA.L03.15 (parts he just learned), READ.LIT.L04.04 (feelings he infers), SS.HIST.L05.03 (cause and effect), SCI.LAND.L07.02 (new science words from the text).
