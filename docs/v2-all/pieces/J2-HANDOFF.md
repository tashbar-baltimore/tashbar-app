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

- Fresh review (J2 reviewer, wrote none of it; `docs/v2-gallery/reviews/g2-math-j2-fresh.json`, scores also in `docs/v2-math/REVIEWS.json`): no wrong answers; pv1, pv2 all 4+; pv3, pv4 had 3s. Every point fixed (2026-12-18 15:30 UTC):
  - engine: no emoji on the Hint button or hint line (MISTAKES 10).
  - pv1: teach5 'four hundred six' (number words are taught before practice asks them); words() why lists each place; the Done "In all" shows only when 999 or less; teach4 '10 trays make 1 box.'; shorter oops and at-home lines.
  - pv2: worthPad asks any place; each level rotates its kinds; a 5th slip that needs a trade (Bikur Cholim 400 + 13); the squeeze why says where each part goes.
  - pv3: teach1 'Here we do not need the ones.'; we3 389 or 412 with three different answers (Dovid right); we6 teaches 'make the smallest, never 0 first' (205); decide() draws pairs where any place decides; level titles no longer name the answer; '=' items show one side stretched and are equal only half the time; the van miss no longer names the next order; 'Warm-up!' not 'Level 1 warm-up'.
  - pv4: "What happened?" is now typed: n became m, how much more (or less)? He types 1, 10 or 100 (nothing on screen gives it); Level 1 only more, Level 2 only less; the mixed sign item has the bigger number on either side; the oops is a tap on the broken place (3 / 10 / 5); the hook text matches its oven picture (they bake, then the phone rings); Done 'I can find 10 more or 100 less!'; no 'Grade 1:' prefix.
  - MISTAKES 111-113 added (the reviewer's three new kinds).
- Checks after the fixes: play test pv1-pv4 0 FAIL at 1366 and 390 (pv2's Done now has 6 slips: test entry product 6); `node docs/v2-all/program/mistakes.js g2-math/pvN`: 0 found on all four.

## EXACT NEXT STEP
1. Re-review of pv1-pv4 by the fresh reviewer (the lessons changed, so REVIEWS.json versions must be new): every score 4+, then `MATH_ONLY=pv1,pv2,pv3,pv4 node v2/tests/math-status.js` must show PREVIEW READY.
2. Yard B1-B4, E1-E3, C1-C2, J1-J4 (pv1-pv4's game half): the Yard's owner (seat 2G, pushing today) keeps the code; J2 asks a fresh G0-G8 review of those 13 levels. The look (G0, G5) waits on paintings GAME-E5-4 (not in the Art Inbox at 13:50 UTC).

## Decided
- The Yard code stays with its active owner (2G); J2 does not edit it while 2G pushes, only reviews and lists what is left for these 13 levels.
