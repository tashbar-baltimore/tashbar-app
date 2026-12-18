# HANDOFF: J2, the finish line (Grade 2 place value pv1-pv4 + The Builders' Yard as their second half)

Claim: `claude/claim-next-J2` (session_011PPoh7dQTVdUjpbgqAYbC3, 2026-12-18 13:35 UTC). Work lands in `claude/v2-all`.
Finish line: every check passes, the Yard's open items are done, a fresh reviewer gives all 4s and 5s; then STATUS: "J2 ready for the HoS to look at: <link>".

## Done (2026-12-18)
- Baseline: `MATH_ONLY=pv1,pv2,pv3,pv4 node v2/tests/math-status.js`: 0 FAIL each; "no outside review" (docs/v2-math/REVIEWS.json is empty: nobody has written a review in its format yet).
- Last review (REV2 b3, `docs/v2-gallery/reviews/g2-math-rev2-b3.json`) lows were 3s; open notes fixed now:
  - pv4 "What happened?" (practice L1, L2, mixed, check) was a 4-choice pick: now a move on the mat (start at n, turn it into m; "That was 10 more!").
  - pv2 mixed review: one stretch swapped for a Lesson 1 trade (14 tens and 3 ones).
  - pv1 teach line: "Without the 0 it says 35, not 305."
- Item dump (every item asked in 4 plays of each lesson, scratch script hooking PV.ask): found and fixed
  - Who's right? right person always in the same place, Avi right in 3 of 4 lessons (MISTAKES 3c, 85): pv2 Eli right, pv4 Naftali right; the engine now shuffles Who's right? people and number cards when a lesson sets `shufPicks` (v2/app/stage/pv.js; same rule as picks; CHANGES.md).
  - pv4 "What went wrong?" right choice was always first and the longest (MISTAKES 7c): new choices, right one not the longest, shuffled.
  - pv1-pv4 now set `shufPicks: true`.
  - No duplicate choices, no negative or untypeable answers, no item twice in a row, today's skill is in each mixed review.

- Fresh review (J2 reviewer, wrote none of it; `docs/v2-gallery/reviews/g2-math-j2-fresh.json`, scores also in `docs/v2-math/REVIEWS.json`): no wrong answers; pv1, pv2 all 4+; pv3, pv4 had 3s. Every point fixed (2026-12-18 14:00 UTC):
  - engine: no emoji on the Hint button or hint line (MISTAKES 10).
  - pv1: teach5 'four hundred six' (number words are taught before practice asks them); words() why lists each place; the Done "In all" shows only when 999 or less; teach4 '10 trays make 1 box.'; shorter oops and at-home lines.
  - pv2: worthPad asks any place; each level rotates its kinds; a 5th slip that needs a trade (Bikur Cholim 400 + 13); the squeeze why says where each part goes.
  - pv3: teach1 'Here we do not need the ones.'; we3 389 or 412 with three different answers (Dovid right); we6 teaches 'make the smallest, never 0 first' (205); decide() draws pairs where any place decides; level titles no longer name the answer; '=' items show one side stretched and are equal only half the time; the van miss no longer names the next order; 'Warm-up!' not 'Level 1 warm-up'.
  - pv4: "What happened?" is now typed: n became m, how much more (or less)? He types 1, 10 or 100 (nothing on screen gives it); Level 1 only more, Level 2 only less; the mixed sign item has the bigger number on either side; the oops is a tap on the broken place (3 / 10 / 5); the hook text matches its oven picture (they bake, then the phone rings); Done 'I can find 10 more or 100 less!'; no 'Grade 1:' prefix.
  - MISTAKES 115-117 added (the reviewer's three new kinds).
- Checks after the fixes: play test pv1-pv4 0 FAIL at 1366 and 390 (pv2's Done now has 6 slips: test entry product 6); `node docs/v2-all/program/mistakes.js g2-math/pvN`: 0 found on all four.

- Re-review (same independent reviewer, `docs/v2-gallery/reviews/g2-math-j2-fresh-2.json`): **all four lessons 4 or 5 on every point, no wrong answers.** Its small text notes applied (pv1 teach5 capitals; pv2 squeeze why names each digit's worth and 'No ones: write 0'; pv3 eq() leaves out 0 parts; pv4 Done 'I can find 10 more or less. And 100!'); REVIEWS.json versions confirmed after.
- Left at 4 (needs art, not code): pictures (a van leaving for pv1, Zeidy writing a slip pv2, loading the van pv3, Zeidy on the phone pv4) and appeal (the van drives off / fills / a ring per call). These wait on a picture order to the HoS's image account (draft it in docs/art-orders/, catalog first).

- Yard re-review (`docs/v2-gallery/reviews/yard-pv-j2-fix.json`, 17:40 UTC): 0 wrong of 16,606, nothing traps him; story, suspense, movement, feel, mistakes, new, progress, sound, skill 4; correctness, words 5; phone 4 (was 3); **graphics 3** (RULES 17: painted yard backdrop and cast instead of the empty cobbles; waits on order GAME-E5-4, drafted, not sent). Its one must-fix (a second tap on the C1 wagon skipped "Which place decides?" and was paid) is fixed (cmpTap returns once decided; a wrong place rocks the wagon he picked); yard.js taps C1 now taps the wagon twice and fails if anything is paid first (fails on the old code, passes now). MISTAKES 121.
- Open for 5s (not blocking 4s): E1 show what he typed beside the right answer; E1 camera above the keypad at 390; B4/C2 back-row wagons as big as the front row.

## EXACT NEXT STEP
- DONE (2026-12-18 14:10 UTC): `MATH_ONLY=pv1,pv2,pv3,pv4 node v2/tests/math-status.js` shows **PREVIEW READY** for all four (0 FAIL, review ok: every score 4 or 5, no wrong answers, every How to do it line shows the answer).
1. (16:50 UTC) 2G quiet 3 h, so J2 fixed in `v2/app/games/yard/`: J3 miss line one short line ('Trade 10 blocks for a beam: 130.'); C1 two-step (`cmpTap`: the bigger wagon, then 'Which place decides?' slabs/beams/blocks in a new order; paid only when both right; a wrong place is a miss 'Look left to right. The beams decide.'); J1-J3 sign shows his number crossed out; B3 tiles shuffled; B1 spoken order shows 'Build 624' with no voice. Tests: YARD_ONLY=play:J3,C1 and taps:C1,A7 all ok; looked at C1 at 390 and 1366. Re-review asked. Phone: 2-4 wagons now framed closer at 390 (each about 180-230 px wide; looked at C1, C2; play:C2,B4 ok). Left from the toFive list (bigger work): E1 keypad hides the wagon, graphics, story/suspense twists, recorded voice. Was: The Yard half: DONE as a review (14:40 UTC, `docs/v2-gallery/reviews/yard-pv-j2.json`: 0 wrong of 16,606, nothing traps him; must fix J3 miss line, C1 coin-flip; phone 3, graphics 3). Points sent to the Yard's owner 2G as LANES row YARD-PV-J2. NEXT: when 2G has fixed them (or is quiet 2+ hours, then J2 fixes them in v2/app/games/yard/), ask a re-review; finish when every score is 4+. Old plan: a fresh G0-G8 review (GREAT-GAMES ingredients) of the 13 levels B1-B4, E1-E3, C1-C2, J1-J4 by a reviewer who never built in the Yard; its points go to the Yard's owner (seat 2G) as a row in LANES, or J2 fixes them if 2G is quiet 2+ hours.
2. Pictures for pv1-pv4 (the only 4s left with appeal): order `docs/art-orders/J2-PV.md` (DRAFT, not sent: needs the image account's address). When they come: into the lessons, then the van drive-off / ring moments (appeal).
3. Then STATUS: "J2 ready for the HoS to look at: <review link>" (look link: PR #1479 after the v2-all-look refresh).

## Decided
- The Yard code stays with its active owner (2G); J2 does not edit it while 2G pushes, only reviews and lists what is left for these 13 levels.
