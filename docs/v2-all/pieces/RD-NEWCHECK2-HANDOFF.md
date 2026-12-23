# RD-NEWCHECK2 handoff

| Field | Value |
|---|---|
| Seat / session | RD-NEWCHECK2 / session_01RanvkkmUoRuVwFQt6jiY37 |
| Work branch | `claude/nifty-fermi-m7qlob` (merged into `claude/v2-all` after each step) |
| Base commit of claude/v2-all | b105ac82 |
| HoS ask, his words | "a check on a new story" (Meir's r7-2 review); the check proves fresh independent mastery |
| Exact files I own | v2/app/reading/r1-1..r1-5, r2-1, r2-3, r2-5, then r3-3, r3-5, r3-7, r3-8, r3-9, r4-7 (.js) |
| Shared files I must NOT edit | reading/rd-unit.js (RD-NEWCHECK / RD3-FIX), grammar/gr-unit.js (GR-A), stage/* |

## Measure (2026-12-23 01:10 UTC, own-story items in the check / all check items)
r1-1..r1-5 12/12; r2-1 10/12, r2-3 10/12, r2-5 10/12; r3-3 9/12, r3-5 10/12, r3-7 8/10, r3-8 8/10, r3-9 7/10; r4-7 11/12.
Tool: `node <scratch>/own.js v2/app/reading` (copied to docs/v2-all/program/rd-own.js when it lands).

## Done
- r1-1 (new story "Eli Is Sad", g1-pita2-p5), r1-2 ("Get Up, Shmuli!", g2-bear-c1p3), r1-3 ("The Farm Stand", g2-farm-stand-wide, own bank):
  checkStory + 10-12 new-story items + 2 review items named by their story ("In The Nest, ..."). rd-read.js: no new screen word
  (rd-read.js now also reads RDU pages). mistakes.js 0. Robot g2-math-pv at 1366 + 390: Done, 0 fails (Claude look by the builder).

- r1-4 ("The Card on the String", g2-clue-c1p3) and r2-1 ("A Card on the Cloth", g2-clue-c1p1): GRU pages, check items on the new story, picture switched by scene.later at the check, one picture task each, 2 named review items. mistakes 0, Done at both sizes.

- r1-5 ("The Pushka", math-ops-class-pushka; the story never names its mitzvah, he names it; one more new deed CK2): mistakes 0, Done at both sizes.

- r2-3: new Chazal story for the check (Gam Zu in Unit 20 words: gems, inn, dust that wins), rd-l1-gam-zu via scene.later; every order item shows the part of the story it orders.
- Fixes after a look as a boy: order items on a new story always show that story (r1-4 sorts, r2-3); picture taps kept only where he must read to answer (r2-1 "Who says, It is a hunt?", r2-3 "Who says Gam zu?"), dropped in r1-4 and r1-5; r1-5 choices rebalanced (M7c).

- r2-5: new middos story "The Torn Bag" (tell the truth; g2-flour-bag-torn) + three new short lesson stories N (practice keeps S) + two new lashon hara sorts.

- Records: robot 1366 + 390 0 fails, audit all 8 meet every rule (0ad37dbe6). Fresh reviews (sonnet, did not build): rd-newcheck2-1, -2, -3
  (docs/v2-gallery/reviews/). After -3: r1-1 tap "What does Shmuli do to his back?" (pats only), r1-2 tap steps + decoy "Get a hat!",
  r2-5 tap "What does Yossi drop?" (tray); its recheck: all 3 Pass, 0 wrong. Grades 1-2 batch DONE; waits only on a person look (VERIFY (look)).
- Grade 3-4 batch built (each: NS + checkStory, 8-10 new-story items + 2 named review items, mistakes 0, robot Done 1366 + 390, looked at):
  r3-3 "Who Bit the Card?" (g2-clue-c2p2, infer), r3-5 "The Hard Page" (g2-story-c1p4, message: keep trying),
  r3-7 "The Badge on the Bridge" (g2-badge-c2p1, order words), r3-8 "The Shamash" (chanukah-menorah-all-lit; Rashi Bamidbar 11:17,
  Moshe and the 70 elders; kodesh: rebbe looks after live), r3-9 "Where Is Eli's Apple?" (g2-clue-c2p4, mystery),
  r4-7 Albert Einstein biography card (albert-einstein, LOC public domain; facts in the file header).
  Pictures chosen unused in reading (g2-draw-c2p3 skipped: its book's Review Room t0009 uses it; rd-l1-nest skipped: in 3 lessons).

- Grade 3-4: fresh review rd-newcheck2-4 (0 wrong; must-fix r3-5 same-message item now shows its message; repeated facts removed;
  recheck: all 6 Pass). Robot record f2d390f28: 12 oks, 0 fails; audit: all 6 meet every rule; ledger regenerated.

## Next step
Seat DONE. All 14 lessons are at VERIFY (look): a person look at 1366 and 390 by a seat that did not build them. Not mine to do.
Free for another seat (own-story checks still): r2-2, r4-6, r5-*, r6-1/3/4/5, r7-4, r8-3/4/5.
Decided: one picture task at most and only where he must read; review items name their story ("Back to X."); every tap has exactly one right word.
