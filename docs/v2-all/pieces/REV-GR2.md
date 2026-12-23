# REV-GR2 handoff (session_01BjE2DbMW1MCMfrzjpiKSiT)

| Field | Value |
|---|---|
| Seat | REV-GR2 (MONDAY.md section 4) |
| Lock branch | `claude/claim-rev-gr2` |
| HoS ask | Fresh review + look as a boy of the 33 Grade 2 grammar lessons; fix what fails; teaching gate + line edit |
| Files I changed | `v2/app/grammar/g2-{1,3,6,7,11,12,15,16,18,19,21,22,24,25,32,33}.js`, `v2/app/stage/pv.js` (one line, findall check) |

## Done (2026-12-22)
- Fresh review (3 reviewers that built none of these, every key re-solved): 0 wrong keys in 31 lessons; 2 items with two defensible answers (g2-6 hookb, g2-11 "a bunch of birds") fixed.
- Shared cause fixed once: `PV` findall compared word sets, not counts, so a tap set with a repeated word (g2-19 big step: has, have, has, has) passed with a wrong word. Now each word must be tapped as many times as the answer has it.
- Teaching gate / line edit: apostrophe named and then used (never "mark") in g2-12, 21, 24, 25; quotation marks named in g2-32; "Is is" stutter gone in g2-33; untaught /id/ and "action" removed (g2-16, g2-1, g2-3); g2-7 false "the happy makes no sense" test replaced; g2-11 crowd and bunch taught before they are asked; g2-6 "Who joined them right?" on a pair that cannot be joined; g2-15 skill line; g2-18 garbled lines; g2-19 helper line; g2-22 ask.

## Next (done 18:15 UTC)
- Robot play of all 33 at 1366 (all right) and 390 (with misses) on the fixed files; look at screens; write `docs/v2-gallery/reviews/rev-gr2-1.json`; update the board row.

## Waiting on
- A person's look (Meir / Dot). This is a Claude look.
- DONE: robot 66 plays FAILS 0 (after the g2-22 ask fix), rev-gr2-1.json written, board row updated.
- Also fixed (shared): `stage/stage.css` .st-banner sits on the top bar at every size (at 1366 it covered the sentence at 10 in a row).
- Open: the changed lines need a fresh look by another seat; a person's look.
