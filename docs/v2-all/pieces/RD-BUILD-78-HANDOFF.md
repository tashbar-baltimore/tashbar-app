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

- 2026-12-22 04:10 UTC: **r7-1 built** (c7078d14c): "The Shul Moves", port means carry; Word Tower floor R7-1; mistakes.js only the
  shared S1 "no scene" (MON-GR's maker fix); robot play 0 fails at 1366 and 390; audit: all but the independent review;
  word-tower.js 0 fails. **Review asked: RD-FIX** (fresh reviewer agent, the 9 points + feel/pair/words; file
  `docs/v2-gallery/reviews/rd-build-78-r7-1.json`). Lesson learned: in a tapped story paragraph, no dialogue quotes (an opening
  quote is left alone at a line end); tap instructions 8 words or fewer.

- 2026-12-22 05:00 UTC: **r7-2 built**: "The Last Box" (Binyamin changes after his great-zeidy's old Chumash); Word Tower R7-2;
  mistakes.js 0, robot 0 fails at 1366 and 390, audit all but the review. r7-1 replayed on the build with the shared scene: 0 fails;
  its Word Tower R7-1 choices fixed (game-mistakes clean). **Review asked: RD-FIX** for r7-1 and r7-2 (the session did not take
  a message; the ask is on the board row).
- Lessons learned: a tap word must be once in its paragraph (a second "down" or "to" fails the all-right run); a choice offered must
  be right somewhere (MISTAKES 47).
- For the shared maker (MON-GR / GR-FIX, not mine to change): at 390 the scene note overflows its card and cuts a sentence mid-line,
  and it lists the warm-up's sentence among the story's (r7-2 390 we3).
- Pictures: the scene is the library's "world badge" sefer, not the story. Order R78-1 (the shul move, Binyamin and the old Chumash)
  is the next art step (docs/art-orders/QUEUE.md).

- 2026-12-22: picture order R78-1 SENT (thread 1a29baf679f5a04a, docs/art-orders/RD-BUILD-78.md, 2 story scenes, cast cards attached).
- 2026-12-22: r7-3 built (a play, The New Shelf): mistakes 0, robot 0 fails at 1366 and 390, game floor R7-3 clean. Lesson: the tap kind drops NAME: and (brackets), so taps show the play head with `show`; teach cards need `marks: true` to keep the brackets.
- 2026-12-22: r7-4 built (summarize a chapter, Rain on Opening Day): mistakes 0, robot 0 fails at 1366 and 390, game floor R7-4 clean.
- 2026-12-22: r7-5 built (ask your own questions, The Lost Key): mistakes 0, robot 0 fails at 1366 and 390, game floor R7-5 clean. Level 7 complete.
- Lesson learned: the shared scene note lists earlier right sentences; never make a later build or pick ask for a sentence the note already shows (r7-5 opening, r7-4 last build changed for this).
- 2026-12-22: r8-1 built (theme across a long story, The Four Captives, retold from Sefer HaKabbalah): mistakes 0, robot 0 fails at 1366 and 390, game floor R8-1 clean. The library sea map shows the Atlantic (wrong places), so the sefer stands in; picture order R78-2 SENT (thread 1a29bbe131c41b56, a Mediterranean map). Kodesh/history: a rebbe reviews it once live.
- 2026-12-22: r8-2 built (explain a quote, The Short List, Don Yitzchak Abarbanel): mistakes 0, robot 0 fails at 1366 and 390, game floor R8-2 clean. Tool: scratchpad longest.js lists picks whose right answer is the longest (M7c); run it before mistakes.js.
- 2026-12-22: r8-3 built (history through a novel, The Road From Toledo, our own historical fiction beside a history-book box): mistakes 0, robot 0 fails at 1366 and 390, game floor R8-3 clean. Shared layout note for the stage owners: a 4-card sort with a text box runs past 768 px at 1366 (Check below the fold), in every lesson with a sort.
- 2026-12-22: r8-4 built (nonfiction and story side by side: How a Sefer Torah Is Written + One Letter, Avrumi and his Abba the sofer): mistakes 0, robot 0 fails at 1366 and 390, game floor R8-4 clean.
- 2026-12-22: r8-5 built (check-round skills, The Mezuzah Check): mistakes 0, robot 0 fails at 1366 and 390, game floor R8-5 clean. ALL 10 Grades 7-8 rungs built.
- FLAG for the art library owner: art/pics/mezuzah-klaf-shema.webp is a photo of real parshiyos of Shema, so it shows the Divine Name (picture rules, HANDOFF-PICS). 1.0 uses it (LK.MSH.L08.02). r8-5 does not use it.

## Next step
- All 10 built. Next: the fresh review by RD-FIX of r7-1..r7-5 and r8-1..r8-5 (scores into docs/v2-gallery/reviews/rd-build-78-*.json); fix every note, replay at both sizes, record the play. When orders R78-1 and R78-2 arrive (Art Inbox, issue #1489): check, add to art/ with catalog rows, set them as the scene pic in r7-1, r7-2, r8-1, replay.
