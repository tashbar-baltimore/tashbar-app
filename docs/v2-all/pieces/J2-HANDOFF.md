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

## EXACT NEXT STEP
1. Fresh review of pv1-pv4 (a reviewer that wrote none of it), scores in the REVIEWS.json format math-status.js reads (version, by, wroteIt:false, 9 scores, proofCheck). Fix every point until all 4s and 5s.
2. Yard B1-B4, E1-E3, C1-C2, J1-J4 (pv1-pv4's game half): the Yard's owner (seat 2G, pushing today) keeps the code; J2 asks a fresh G0-G8 review of those 13 levels. The look (G0, G5) waits on paintings GAME-E5-4 (not in the Art Inbox at 13:50 UTC).

## Decided
- The Yard code stays with its active owner (2G); J2 does not edit it while 2G pushes, only reviews and lists what is left for these 13 levels.
