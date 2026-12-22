# Z-READ HANDOFF: the 24 missing reading ladder lessons (Z-READ-NEW), then the 22 built (Z-READ-OLD)

Seat Z-READ · session_01Ngf5sXStciXEuoSfVMqNMP · branch `claude/z-read-ladder` (from `claude/tender-heisenberg-0re9hf`) · board: STATUS.md section Z, rows Z-READ-NEW / Z-READ-OLD · due 2026-12-26.

## Done
- Maker `v2/app/grammar/gr-unit.js`, three small guarded options (no change for any lesson that does not set them; Z-GRAM-S1 please keep them):
  `scene` and `look` pass to PV.run (S1 scene data in the lesson file); `C.big`, `C.oops`, `C.mixed` may be left out (TEACH-PRACTICE-DEEPEN 1b:
  no big moment, no What went wrong?, no mixed review when a game follows); `C.pair: true` puts each watch-me right before its together.
- r1-4 Gam Zu (RDG.L01.04, first/next/last) and r1-5 Dovid Is Sick (RDG.L01.05, the middah): 1b shape, scene = the library's rd-l1-* picture with a
  story card growing, every try and check item an act (sort into 1 first/2 next/3 last or into the middah, tap the words), check on fresh stories.

## Lesson shape used (decided, and why)
- 1b (a game follows): hook (today, the picture), hookb, warm-up, watch me + together per way (`pair`), a short try of 6 (`per: 2`, 3 levels), check 12 (two sets of 6), done.
- Every try/check item is an act (GR.tap, GR.sort, GR.find, GR.build): S1 needs 2 of 3; we keep at most 1 pick per lesson.
- 3-card sorts: answer order never 0,1,2 and varied per lesson (`scratchpad permsort.py`, the cards show in data order).
- Level 1 words: check-read.js ok(w, 16.5) + heart words + names + Hebrew words (scratch `rd1lib.js`); flags left are spoken lines and alt texts only.

## Word Tower floors each lesson needs (for Z-READ-WT, B2/GAME6)
- RDG.L01.04 first, next, last: rounds show 3 short lines of a Level 1 story; he puts the boat's 3 cards in order (1 first, 2 next, 3 last), and taps the when word (at night, then, now).
- RDG.L01.05 the middah: a line where a boy does a good thing; he sorts it to chesed / bikur cholim / thank you, or taps the words that show the good thing.

## Exact next step
- Level 2: r2-1..r2-5 from `reading-L2-plan.md` (pictures: challah-on-shabbos-tray, core-math-ops0401-today, rd-l2-choni-tree, deer-drinking-at-lake, rd-l2-dov-says-stop).

## How to run the checks
- `G2ONLY=reading/r1-4,reading/r1-5 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (G2SHOTS=<dir> for screens)
- `node docs/v2-all/program/mistakes.js -v reading` · `node docs/v2-all/program/run-test.js $PWD/v2/tests/half.js` (fails only "word-tower has no level" until the floors land)
- `python3 docs/v2-all/program/mk.py` after program.json.

## Open
- half.js: "word-tower has no level for RDG.L01.04/05" until Z-READ-WT builds the floors.
- Kodesh (rebbe look after live): r1-4 (Nachum Ish Gamzu).
