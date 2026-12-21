# HANDOFF: math seat M2 (Grades 5-8 lessons)

Seat M2: session_01Ub8m78pXi2xXNNvttUtgyX, from 2026-12-20. Lock `claude/claim-math-M2`. Work on `claude/v2-all`.

## The job
Build the missing Grade 5-8 math lessons in ladder order (program.json Math grades 5-8) and fix the 3 failing Grade 8 lessons.

## Found at start (2026-12-20)
- The 3 failing Grade 8 lessons are nonlin9, root9, real9: they fail only "independent review: none yet". Their review (`docs/v2-gallery/reviews/math-l8-c-rev.json`, PASS, scores 3-4) exists; the audit was not re-run. Fix: its small notes, re-run play + audit.
- MATH-L6-C (ratio7, fdp7, pct7, stat7, area7) PASSED (REV5) but its rows still say "review asked": set reviewed, fix its 3 small notes.
- Grade 5's 2 empty rows ("Coordinate plane", "Convert measures") are the same skills as cgrid6 and conv6.
- Missing: Grade 6 vol7, prob7, quad7; Grade 7 int8 (interest: ribbis, a rebbe checks); Grade 8 est9, rep9, pyth9 (designed in `v2/app/g7-math/HANDOFF.md` "Batch 4 design"), tran9, ang9, vol9, data9, table9.

## Next step
HoS 2026-12-20 upgrade (docs/v2-all/UPGRADE-PROMPT-2026-12-20.md), games first. M2's game work is its 9 Sky Bridges skills: CH QU SI RD MV PA CS BP TW (M6 has BX ES PY).
Done: each skill now climbs over 2 rungs. Rung 1 is plain practice. Rung 2 (CH2 ... TW2) adds stories from a boy's life, harder numbers, earlier skills mixed in, and the skill used somewhere new.
Next:
1. A fresh reviewer scores ingredient 11 ("It teaches") for the 9 skills and writes a row on the GREAT-GAMES scoreboard.
2. F2: play each lesson, then its level, and check that skill and numbers match.
3. Lessons: plain words (W1) and the Khan Academy bar (S1) in mistakes.js. Use M1's shared scene, gate and short try in pv.js once they land; never build a new 18-question practice where a game follows.
Waits on Sky Bridges game code (M4, not M2): "a wrong answer shows why with the picture" and "the same mistake twice sends him back" (F4) are shared parts.
int8: HoS answered 2026-12-20 (interest may be taught); teach2 now gives a moment to the issur of ribbis and a heter iska.
How to check: node docs/v2-all/program/game-mistakes.js sky-bridges; node docs/v2-all/program/run-test.js $PWD/v2/tests/sky-bridges.js; node docs/v2-all/program/mistakes.js <pages>; the checkers in l6-checks/l8-checks.

## Log
- 2026-12-20 02:40 UTC: MATH-L6-C (ratio7, fdp7, pct7, stat7, area7) and MATH-L8-C (nonlin9, root9, real9) rows set reviewed; their small review notes fixed (ratio7 "1 hamantasch", area7 "square inches", stat7 picture core-math-stat0401-today (a sticker chart), nonlin9 picture core-math-meas0401-today (mats on a sukkah floor), real9 three word lines). Grade 5's 2 empty rows removed (the same skills as cgrid6, conv6). Board + /all/ list Levels 5-8 (14, 14, 12, 9). Audit: 0 fails in Grades 5-8 (517 of 540 overall).
- mistakes.js on all 49 Grade 5-8 lessons found 15; all fixed (0 found): nonlin9, real9, solve9, sys9 practice slots drew one kind each (now a bag of the three kinds); root9 and fdp7 mixed ended on the check's first maker; mdec6 place and exp7 rep had the right number always in the middle; dfr6, div6b, fn9 right choice too often the longest (decoys now as long: no flip / first flipped; 'Over the ones: b fits in n'; the step and start swapped). Answer checkers 0 bad (chkl5a, chkl6c, chkl8a, chkl8b). Play test of all changed pages: RUNNING.
- 2026-12-20 05:30 UTC: Level 6 batch 4 (vol7, prob7, quad7) and Level 8 est9, rep9, pyth9 BUILT. Checkers: chkl6d 0 bad, chkl8d 0 bad (planted mistakes caught); mistakes.js 0 found on all six; play test 0 FAILS at 1366 and 390 for all six; every 390 screen looked at (contact sheets). Fresh review (math-l6-d-rev.json): every key right; one 'How to do it' wrong in rep9 (1/12 needs x100 and x1000) and notes: all fixed; re-review of rep9 + first review of pyth9 asked. Rows set 'built: review asked'.
- 2026-12-20 06:10 UTC: MATH-L6-D + L8-D PASSED fresh review (every answer right, lowest score 3: quad7 skill = two skills, est9 picture is a long rug). pyth9 grid distance now uses 6 triples. Rows lesson + reviewed; board Level 6 = 17, Level 8 = 12; /all/ list; mk.py; audit: all six 0 fails (525 of 556 overall).
- 2026-12-20: MATH-L8-E review: tran9, ang9, vol9, data9 Pass. table9 had a wrong item: link tables could show half boys (25 x 10%). Fixed: whole cells only, and chkl8e now fails any count that is not whole. Column percent added to teach3. Re-review: table9 Pass, int8 Pass (5 4 5 5 5 5 5 5 5 5 5 4 5). No line breaks the savings-only frame.
- 2026-12-20: rows set reviewed; board Level 7 = 13, Level 8 = 17; /all/ rebuilt; audit 0 fails on all six.
- 2026-12-20: game halves: 12 Sky Bridges levels, 20-26 written facts each, whole answers, the likely mistake as the friend's beam. game-mistakes sky-bridges: 80 levels, 2702 items, clean. Told M4/M6 (same session) so they do not build them twice.
- 2026-12-20: merge: M6 had built BX, ES, PY for vol7, est9, pyth9 at the same time. Kept theirs and dropped mine; M2 keeps 9 levels. game-mistakes sky-bridges: 84 levels, 2804 items, clean.
- 2026-12-20: fresh GREAT-GAMES review of M2's 9 Sky levels (docs/v2-gallery/reviews/sky-m2-levels-rev.json): every answer right; SI and CS pass. Every fix below 4 is done: CH plain words + new example; QU clockwise-count beam, shuffled points, examples not the card's; RD duplicates gone, real beams (over 10, first digit), 7/{in} cards; MV cards for the coordinate that stays + y-axis example + 'the point zero, zero'; PA no repeated 120, real beams; CS 7, 2; BP lists out of order + 'more spread out' cards; TW no repeated 75%. sky test FAILS 0. Next: a re-review of those 7 levels, then (HoS 2026-12-20) docs/v2-all/UPGRADE-PROMPT-2026-12-20.md.
- 2026-12-20: lessons: W1 (plain words) 0 on all 12; S1 (scene) found on all 12, all already on mistakes-baseline. The shared scene part is not in pv.js yet (M1). Wrote the scene plan per lesson (docs/v2-all/pieces/M2-SCENES.md) and two world kits (docs/art-orders/M2-MATH-KITS.md: Chanukah fair, new shul hall). The order was SENT 2026-12-20 (28 pictures, email to the image account).
- 2026-12-20: ingredient-11 re-review (sky-m2-levels-rev.json rev2): every answer right on both rungs. The level fixes are done (CH words and examples, RD method whys, CS area card and examples, TW wording + 6 more items, SI2 interest stories). As a boy plays it, ingredient 11 still scores 2 because of 3 shared-game gaps (miss shows no why or picture; no send-back; 20-bridge run repeats short levels). Sent to M4.
- 2026-12-20: HoS: "Interest is perfectly acceptable to teach about ... Jews cannot charge interest without doing a heter iska." int8 teach2 'The Torah's rule: ribbis' added (teach ids renumbered so the play test reads them); play FAILS 0 at both sizes; W1 0.
- 2026-12-20: rev3 (sky-m2-levels-rev.json): CH, SI, PA, CS reach 4 on ingredient 11 as a boy meets it. M2 fixes done: help kinds split for RD2 (over 99 / one digit then repeat / ends), BP2 (median / Q1 / IQR), QU2 (floor), MV2 (quarter turn); TW2 minyan card reworded. Waiting on M4 (game.js): spoken minus signs, and mixing only from passed levels. Then QU, MV, RD, BP, TW should reach 4: ask for rev4.

- 2026-12-20: Sky review rev4: all 9 M2 skills (CH QU SI RD MV PA CS BP TW) score 4 on ingredient 11 and plain words; last fix (MV left/down slips, BP2 mean slip) done; game-mistakes clean (98 levels). NEXT: lessons onto scenes when M1's PV.run({scene}) and the ordered kit pictures land (M2-SCENES.md), short try in place of the 18-question practice, then fresh feel/pair review, then MATH SEAT M2 DONE.

## 2026-12-20: SCENE MODE built (M1's step 2; M1's session is gone, so M2 took it)
- pv.js: `PV.run({ scene: { pic, alt, grows: { pieces, path|at, size, side, n }, off } })`. The story picture stays on every screen (beside the task when wide, above it on a phone, pv.css `.pv-scwrap`); each first-try right answer adds a piece inside it (STAGE.right is wrapped once, PV.sceneDraw). New item kind `scene`: he taps a place in the picture (`spots [{x,y,w,h,src,label}]`, `ans`). Story photos beside the words are off when a scene is on.
- Sample: g1-math/frev on g1-chain-sukkah-wide (links red/green hang from Shmuli to Eli; 24 links = a full chain). Short try of 6 (F6); stories done with counters; check 4 of 6 acts. mistakes.js 0 (taken off mistakes-baseline), play test 0 fails both sizes, audit meets every rule.
- audit.py: a lesson with a game half aims for a short try of 5+ (F6); g2-math-pv.js records `game` in the audit file.
- NEXT: fresh review (feel 4+) of frev; then the 12 M2 lessons onto their scenes (M2-SCENES.md), each with a short try; kit pictures ordered (M2-MATH-KITS.md): until they come, a lesson uses an existing art/ picture that fits, or waits.

## 2026-12-20 (later): lessons on their scenes
- DONE on scenes, short try, play test 0 fails at 1366 and 390, mistakes 0, answer checkers 0 bad:
  g6-math/quad7 (fair yard), g8-math/tran9 (hall floor, an L of four tiles), g8-math/est9 (hall floor: lay the biggest square,
  tap the nearer square, the tenth line), g8-math/rep9 (yard board: put the bar on the repeat; times 10 until the repeats line up).
- Reviews: m2-scene-rev2.json: est9 PASS (4,3,4,5,4). tran9 (words) and quad7 (QU game pair: negative answers) failed; both fixed
  (tran9 lines rewritten; QU move cards now land above zero, slips positive). Re-review pending: tran9, quad7, rep9 -> m2-scene-rev3.json.
- Engine: pv.js plot it.pinCells (the other cells of the piece he puts); pv.css .pv-digs/.pv-dig (bar over digits), .pv-rows
  (x and 10x lined up), and the keypad under the sum in a wide scene (.pv-sc:not(.tallsc) .ask2).
- NEXT: pyth9 (ladder at the wall: tap the height / the foot / the ladder that reaches), then ang9, vol9, data9, table9, vol7,
  prob7, int8 (plan: M2-SCENES.md). Each: scene + acts in 2 of every 3 practice/check keys, short try (n:2 x 3), minPaid 21 in
  v2/tests/g2-math-pv.js, drop its mistakes-baseline line, extend its l*-checks checker, play both sizes, fresh review.

## 2026-12-21: ang9, vol9 on the yard; every scene lesson in the 1b shape
- ang9: the roof frame (two parallel beams and a rafter, from m2-cut-board, at the real angle); acts angall (tap every angle of one size) and angname (tap the angle with that name). vol9: the hall's water tank (m2-cut-water-tank cropped; the hopper cropped from the same picture); act tanklevel: he taps the height the water comes to (pour in Vπ, one full hopper = a third, a ball of water = ⁴⁄₃πr³ ÷ πr²).
- Review rev4 (docs/v2-gallery/reviews/m2-scene-rev4.json): no wrong answers; all three FAIL on the lesson shape of TEACH-PRACTICE-DEEPEN 1b (a game follows: Today, warm-up, Watch me then Together for each way, short try, check; no hookb, big, oops, mixed).
- Done for est9, tran9, quad7, rep9, pyth9, ang9, vol9 with scratchpad tool reshape.py (kept here in words): screens reordered so each Watch me is followed by its Together; new Togethers where a way had none (tran9 quarter turn, rep9 a digit first, ang9 vertical angle); ang9 teach5 and vol9 teach4 (3.14) dropped; pyth9 check: I.dist (never taught) replaced; boy "Yehuda" renamed Binyamin where the guide is Reb Yehuda; tests minPaid = reviews + Togethers + 6 - 1, product 0.
- Sky Bridges PA: corresponding, vertical and side-by-side cards added (ang9 names four kinds).
- NEXT: play test of all 7 (both sizes), fresh review of all 7 against 1b + feel + words; then data9, table9, vol7, prob7, int8 onto scenes in the 1b shape from the start.

## 2026-12-21 (later): all 12 M2 lessons on scenes in the 1b shape
- data9 (brick stacks on the yard), table9 (the sign-up board), vol7 (prize booth: layers of candy cubes; the box opened flat),
  prob7 (games booth: winning marbles cut from the bag picture; the spinner's chance on the 0-to-1 line; the 16 dreidel pairs),
  int8 (bank counter: one year built from $-stacks on the savings book, how long tapped on the counter's timeline; the ribbis and
  heter iska screen kept, after the first Together).
- Review rev5 (docs/v2-gallery/reviews/m2-scene-rev5.json): est9, ang9, data9 pass; must-fixes done for tran9 (two Binyamins),
  quad7 (number line and dots on the yard via PV ineq `yard` and `sceneGrid`; one Watch me then a Together; plainer Today), rep9
  (we4 after teach3; we5 asks 1/6-type fractions), pyth9 (no "ft" on squares; one rule screen), vol9 (hint).
- Checks: chkl6d (vol7 prob7 quad7), chkl8d (est9 rep9 pyth9), chkl8e (tran9 ang9 vol9 data9 table9 int8): 0 bad; mistakes.js 0.
- NEXT: fresh review (rev6) of tran9 quad7 rep9 pyth9 vol9 (re-check) and table9 vol7 prob7 int8 (new); fix; then MATH SEAT M2 DONE
  with the proof; then take over the oldest unfinished math seat (M3, M5 or M6; see STATUS.md).

## 2026-12-21: MATH SEAT M2 DONE
- **MATH SEAT M2 DONE (2026-12-21, session_01Ub8m78pXi2xXNNvttUtgyX).** Proof: 12 lessons on their scenes in the 1b shape, each opening its Sky Bridges level: G6 vol7 prob7 quad7, G7 int8 (ribbis + heter iska per HoS; a rebbe should look at that screen), G8 est9 rep9 pyth9 tran9 ang9 vol9 data9 table9. Checks: mistakes.js 0 found on all 12; answer checkers chkl6d / chkl8d / chkl8e 0 bad (3,000-10,000 items each); play tests at 1366 and 390 (with misses) FAILS 0, every screen looked at. Fresh reviews (docs/v2-gallery/reviews/): rev5 PASS est9 ang9 data9; rev6 PASS tran9 quad7 rep9 pyth9 vol9 vol7; rev7 PASS table9, and prob7 int8 failed only on one untaught word each (Today line, at-home line), fixed with the reviewer's own wording; no wrong answer key in any review. HANDOFF `docs/v2-all/pieces/M2-HANDOFF.md`
- Should-fix notes left (not blocking, in rev6/rev7 JSON): table9 one I.rel in the short try, board on the yard for the link question;
  prob7 the bag picture holds more marbles than he counts; int8 a months Together and the total on the scene; vol7 teach4 on the scene.
- NEXT: this session takes over the next unfinished math seat (see STATUS.md: M3, M5, M6).
