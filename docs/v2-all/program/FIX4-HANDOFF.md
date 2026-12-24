# FIX4 HANDOFF (seat FIX4: fix what reviews found where the builder's seat is quiet)

Session session_01RmCu9o2pvR9DmxC6yCVeWj, from 2026-12-16 22:05 UTC (PROMPT-V5).

## Where it stands
- FIX4's listed targets (Level 5, Level 2, Level 1 ws1-5 spelling) all pass now. ws25 (`g5-words-e-fix-3g.json`) and fact1 (MATH-G8-FIX2, 3G) have passing re-reviews; audit.json was only stale for them.
- So FIX4 takes the other review findings whose builders are quiet (2L0 and 1L0 quiet since about 19:00):
  - g0-math/next, g0-math/tens (`reviews/g0-math-a-rev4.json`, `g0-math-b-rev4.json`), g1-math/shp (`g1-math-f-2l.json`): batch FIX4-A.
  - g1-words/ws9b (`g1-words-f-rev5.json`, a false rule in teach 1): batch FIX4-B.
- grammar/g3-14 waits on 3L2 (active). g4-21..25 wait on their review (3L3, active).

## Batch FIX4-A (next, tens, shp)
- next: every ask says "right after" / "right before" (14 also comes after 12); pick()'s third choice is two steps on one side or the other (the right one is not always the middle, MISTAKES 3e); big step 2 says "Shmuli is on 15. Step back."; same wording in the K and Level 1 warm-ups (count, miss, more, take, tens, add1, count20, tens1).
- tens: "Count by tens. What comes next?" on the row (s-10, s, ?); third choice s+20 or s-10 (always s-10 at 90). Every Level K tray now shows its 10 rolls (G1M.trays opt.rolls, new `.g1-rtray`; Level 1 keeps the work-mat rod).
- shp: the dots kind takes `it.shape` 'sq' / 'rect' (stage pv.js; corners like a page, a square also 4 sides the same; a turned square counts; a square counts as a rectangle). Decorations 2 and 4 use it. "square corners" -> "Each corner is like the corner of a page."; colour -> color; new teach4: shapes on dots (one dot a corner, three in a line make one side).
- Test: G2ONLY=g0-math/next,g0-math/tens,g1-math/shp: 6 OK, 0 fails.

## Exact next step
Test the wording-only pages and geo1 (dots kind), look at every screen at 390 and 1366 (scale 1), the hundred chart at 390 (tens point 3), section 4 steps, audit these pages, queue re-review FIX4-A in LANES. Then batch FIX4-B (ws9b).

## Decided, and why
- K trays: opt-in look, so Level 1's reviewed lessons do not change.
- A square is accepted for "a rectangle sign": it is one (MISTAKES 52: never mark a right answer wrong).

## Batch FIX4-B folded into FIX4-A (2026-12-16 23:00 UTC)
- FIX4-A was unclaimed, so ws9b joined it (4 lessons; one batch waiting at a time).
- ws9b: true rule (ai never at the end; in the middle ai or magic e), clay card dropped, find turned to the ai pile, the streak banner on a phone (stage.css, told in the queue row for BLEND). 0 fails, check-read 0. Audit 258.
- Queue rows MATH-G5, CASE-1-FIX2, SNOW-2, MATH-G8-FIX2, GRAM-G4-E, YARD-R15 have an empty "Reviewed by" but were all reviewed (git log); not mine to edit.

## Exact next step (now)
FIX4-A waits on its re-review. While it waits: review the oldest open batch not mine (none open at 23:00), or bring in pictures that came back; else look for new review findings in audit.json whose builder seat is quiet. When FIX4-A comes back: fix every point, MISTAKES lines, CHANGES lines (section 7).

## While FIX4-A waits: pictures that came back (23:30 UTC)
- READING-GUIDES (RD-1..RD-12) were in the Drive Art Inbox since 14:07 and in no seat's hands. The Drive connector's download_file_content saves the file to disk (tool-results/*.png) and shows it, so a session can fetch inbox pictures one by one (3G2 thought it could not).
- All 12 checked against their rows and the picture rules: boys only, kippot, no text. The 2026-12-14 copies in the inbox are older sends, not used. Avrumi talk: a stray smudge under the figure erased in the webp (original kept as it came).
- art/pics 512 px webp (31-46 KB), originals PNG; catalog rows filled; art.js check 0 fails.
- The gallery reading stage (docs/v2-gallery/reading-stage/stage) now takes `guide.moods` (ok: cheer, no: oops, think: on the "Watch my magnifying glass" screen); stage.json points every grade guide and T-0003/T-0006 at the new set. Its T-lessons live on the review-room branch, so it was not played here; the script passes node --check.
- Still in the inbox and in no one's hands: UP-1 (3), EXTRAS-WOOD (10), MIDBAR-DASH-9 (13, game paused), GAME-E5-2 (8, the Yard: seat 2G is active, left to it).

## FIX4-A PASSED (3G, fix4-a-3g.json), 23:35 UTC
- Audit 262 of 267; next, tens, shp, ws9b meet every rule. CHANGES lines written. The small note (21 as a decoy) was already fixed (never past the 20 stones).
- Open review findings left: grammar/g3-14 (3L2, active). Nothing else in audit.json fails on a review.

## Exact next step
FIX4 has no quiet builder's findings left. Take the next open item of PROMPT-V5 section 2 (check each seat's last push), or bring in UP-1 / EXTRAS-WOOD pictures for their seats when one is named.

## MATH-L6-A review (done 2026-12-16)
- Reviewed exp7, prop7, gcf7, int7a, int7b (built by 2L). `docs/v2-gallery/reviews/math-l6-a-fix4.json`. prop7 Needs work (friendly() wrong answer, MISTAKES 68); the other four Pass. Audit 266/268.
- Told the builder in the LANES row. A re-review of prop7 goes to a reviewer who is not 2L (may be me: I did not build it).
- Exact next step: take the next open item from PROMPT-V5 section 2 (oldest review waiting not built by me), else bring in inbox pictures (UP-1, EXTRAS-WOOD, MIDBAR-DASH-9).

## UP-1 pictures (done 2026-12-16)
- g2-flour-bag-torn, g2-bench-no-drink, g2-clue-tidy-room: newest inbox copies checked against UPGRADE-B1 (boys only, no text, kosher, modest); originals jpg 1600px, pics webp 1100px; catalog rows filled; art check 0 fails.
- T-0016 'order' placeholders replaced by pic + alt (bench picture after he answers); T-0044 check now shows the tidy room instead of g1-reads-cover. Not played on the stage (those lessons are the Review Room's copies; the upgrade page needs a republish by its owner).
- Next: EXTRAS-WOOD (10) and MIDBAR-DASH-9 (13, game paused) still in the inbox; check their seats first.

## FIX4-B: grammar/g3-14 (3L2 quiet) — re-review asked 2026-12-16 23:05 UTC
- NC third choice now 'it has the comma already' (right in L1 and check); 0 fails; audit 267/273 (rest: reviews not yet done).
- Next: wait for the FIX4-B re-review; meanwhile review the oldest batch not mine, or bring in pictures. EXTRAS-WOOD cut-* (10) have no written order in the repo and no lesson on this branch: left. MIDBAR-DASH-9: game paused.

## GRAM-G4-F review (done 2026-12-16 ~23:40 UTC)
- `docs/v2-gallery/reviews/grammar-g4-f-fix4.json`: g4-27 Needs work (four spelling picks with two right spellings; MISTAKES 69); g4-26 Pass 3, g4-28/29/30 Pass. Builder 3L3 told in the LANES row.
- Waiting: FIX4-B re-review (g3-14). Next: any open review not mine; else pictures with a written order and a lesson to use them.


## Session session_01BjtXCQkc7QuAiGgQWgEtM8 (2026-12-17, from 05:55 UTC, PROMPT-V6 seat H FIX4)
- Took FIX4 (quiet since 23:02). BLEND was claimed by another session one minute before me (left to it). Rules read at hash edccd4b27 (RULES, PROMPT-V6, GREAT-GAMES, MISTAKES).
- Reviewed GRAM-G4-H re-review (`reviews/grammar-g4-h-fix-fix4.json`): g4-38, g4-40 Pass; g4-39 Needs work: St. is also Saint (a title like Dr.), so St. in the two "What does it name?" sorts has a second right bin (MISTAKES 82). Small for 3L3: bare-label Who's right? in g4-38..40 (MISTAKES 83). Audit 323 -> 324.
- Reviewed GRAM-G6-A (g6-3) re-review: Pass (`reviews/grammar-g6-a-fix-fix4.json`); another session passed it at the same minute (`grammar-g6-a-fix.json`); both agree.
- Decided: fetch LANES right before every claim (two clashes this morning: BLEND, GRAM-G6-A-FIX).

## Exact next step (06:05 UTC)
At 06:40 UTC, if 3L2 (session_01BjE2DcciZxfKEVDuXGmmGw, last push 04:40) is still quiet: fix REV5's GRAM-G3-E points (`reviews/grammar-g3-e-rev5.json`): g3-21 L3 tap 'The geese and three sheep ate by the bridge.'; g3-23 L3 count list glasses -> pajamas (answer stays 3; why line), check find 'glasses' card -> another always-plural (pants is there? check the card list; use 'shorts' only if taught, else drop and keep 5-6 cards with 2-3 right); g3-25 big tap 'They found a stick.'; g3-24 check Who's right? speaker Avi -> another name. Then the same mistake over g3-1..25 (bare glasses, the/one-or-many animals), G2ONLY g3-21..25 both sizes, audit, re-review line GRAM-G3-E-FIX in LANES, note in 3L2's HANDOFF. If 3L2 pushed meanwhile: leave it, take the oldest unclaimed review.
- Information for whoever owns MISTAKES 83 (REV4): a script count finds 195 grammar Who's right? items (Levels 2-4) where each boy shows his written answer (a sentence, a title, a spelling) with no separate reason line; reviews have passed them. My GRAM-G4-H re-review asks for reasons in g4-38..40 as a small note (scores 3, not blocking). Whether 83 covers shown work is for REV4 or the HoS, not changed here.
- Also waiting: 2L's MATH-L3-G small note (dec3 'Shade 0.1' stalls the 390 miss run about 1 in N); 2L last pushed 04:33. If still quiet after 06:33 and 3L2's fixes are done, take it.

## GRAM-G3-E fixes (06:45 UTC)
- Done: g3-21, g3-23, g3-24, g3-25 per REV5; 8 OK 0 fails; audit 326; MISTAKES 89; re-review GRAM-G3-E-FIX asked; note left in 3L2's HANDOFF.
- Exact next step: while GRAM-G3-E-FIX waits (my one batch), build nothing; review the oldest unclaimed queue row not mine (fetch LANES right before claiming), or 2L's dec3 'Shade 0.1' 390 stall note if 2L stays quiet (last push 04:33). When GRAM-G3-E-FIX comes back: fix every point, then CHANGES lines (section 7).
- 06:55: BLEND-5 reviewed (Pass, `reviews/blend-5-fix4.json`). 2L quiet: MATH-L3-G dec3 notes fixed (row note, no new review ask since the batch already passed). Next: same as above (GRAM-G3-E-FIX waits; take the oldest unclaimed review).
- 07:30: GRAM-G3-E-FIX PASSED (bjtx); CHANGES lines written. 3L3 quiet: g4-39 St. point + g4-38 tap ask fixed; GRAM-G4-H-FIX2 asked (another reviewer, not FIX4). Next: when it passes, CHANGES lines for g4-36..40 (or leave to 3L3 if back). Meanwhile the oldest unclaimed review not mine (not GDIR rows).
- 07:45: SNOW-GDIR-1 reviewed: Needs work (stale How to do it after a miss; `reviews/snowline-gdir-1-fix4.json`). My hand-play script for Snowline: scratch only (builds v2 to a temp dir, misses gate 1, Ski on, How to do it at gate 2).
- 08:40: GRAM-G4-H-FIX2 passed (another reviewer). GRAM-G2-E reviewed: Pass, 0 wrong (`reviews/grammar-g2-e-fix4.json`; spell items are dictation, so tiles that make other words are sound-off notes). 3L3 still quiet: g4-38..40 Who's right? reasons added (answer line, then reason line, `<br>`); GRAM-G4-H-FIX3 asked. Audit 333.
- Next: when GRAM-G4-H-FIX3 passes, CHANGES lines for g4-36..40 (3L3's batch) unless 3L3 is back. Check-ins: this was check-in 3; stop scheduling unless work is waiting.
