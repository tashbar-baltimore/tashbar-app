# RD-BUILD handoff (Reading: build the missing rungs, Grades 1, 2, 3, 5)

Owner: RD-BUILD, session_019CjfB7TnqrweK5ngBHPyJm (claimed 2026-12-22). Grades 7-8 split to RD-BUILD-78 (`RD-BUILD-78-HANDOFF.md`).
Reviewer: RD-FIX (a fresh reviewer agent). Due: builds 2026-12-25, ready for final review Sat 2026-12-26 12:00 ET.
Rungs: RDG.L01.04-05, RDG.L02.01-05, RDG.L03.06-09 (pages r3-6..9 existed; wired now), RDG.L05.01-07. Plan and decisions: `reading-HANDOFF.md`.

## Decided (and why)
- **Short lesson shape** (CLAUDE.md, TEACH-PRACTICE-DEEPEN 1b: a game follows, The Word Tower): `gr-unit.js` `C.short: true` (opt-in;
  every older lesson unchanged): today, warm-up, each Watch me followed by its Together, a short try of 6 (2 per level), the check.
  No big moment, no What went wrong?, no mixed review; the Watch me ends with a plain line, not "The point" box.
- **Scene** (S1): `C.scene = { pic, alt, grows }` (GR-BUILD's passthrough, merged); the story picture from order RD-1 stays on every
  screen and grows with each first-try right answer. Two of every three practice/check items are acts on the story: sort its parts
  (First / Next / Last), tap the part, tap the person or thing in the picture (`kind: 'scene'`), tap the words in the story.
- Sort cards never show in story order (the sort shows them as given): r1-4 `MIX` rotation.
- Rule 11 (Level 1): `node docs/v2-all/program/rd-read.js reading/r1-N` (kept in the program folder now). Screen words only from
  Word Study Level 1, heart words, names, or the lesson's own "RD-READ-OK:" list. 'first' is r1-4's own word (taught in Watch me).
- Each new lesson gets a Word Tower floor (bank.js, 8 items, with Level 1 hints) and its half.js line.

## Done
- r1-4 Gam Zu (RDG.L01.04): G2ONLY Done 1366 (3 stars) and 390 with misses (2 stars), FAILS 0; mistakes.js 0; rd-read 0 on screen
  (builds line not shown in scene mode). Looked at 1366 and 390 (teach, sort, find, check). Floor R1-4. Waits on: RD-FIX review.
- program.json: r3-6..r3-9 lesson paths (they were built and in the play test, but not wired).

## Next (exact)
1. r1-5 Dovid Is Sick (RDG.L01.05, the middah: bikur cholim), plan `reading-L1-plan.md` Lesson 5, picture rd-l1-sick-dovid.
2. Word Tower floors + half.js lines for r3-6..r3-9 (they have none).
3. Level 2 (r2-1..5) from `reading-L2-plan.md` (rule 11 by her Level 2 units; decodable.py), pictures rd-l2-choni-tree, rd-l2-dov-says-stop.
4. Level 5 (r5-1..7).

## How to check
`G2ONLY=reading/r1-4 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`; `node docs/v2-all/program/mistakes.js -v reading/r1-4`;
`node docs/v2-all/program/rd-read.js reading/r1-4`; `python3 docs/v2-all/program/mk.py`; `node docs/v2-all/program/ledger.js`.
