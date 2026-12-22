# Z-READ: Grades 7-8 reading swept against the r7-2 faults (MONDAY START HERE, section 3)

Seat Z-READ, session_013qbMrd6GWMK5zRbBXM4Kb7, claimed 2026-12-22 06:06 UTC, lock `claude/claim-z-read`.
Meir's r7-2 faults: **F1** thin, disconnected teaching against 40+ questions; **F2** low-value taps or choices (copy the words, absurd decoys);
**F3** the check reuses the taught story; **F4** a "he" a weak reader cannot pin to one person; **F5** a question the text does not answer, or a key it does not support.
r7-2 itself is RD-BUILD-78's (not touched here). A robot pass alone clears nothing: each rebuilt lesson still needs a fresh review and a person look.

## Engine lessons r7-*, r8-* (RD-BUILD-78's build, 12-22 03:00-03:32): all MAJOR, same template as r7-2
All 9 had F1 (3 teaching cards against about 48 items: 7+7+6 practice pool at 5 a level, big moment, oops, mixed, 12-item check),
F3 (the check drew on the same CH[] story), and copy taps ("Where was the shul moving? Tap 2 words").
**Fix (Z-READ):** each is rebuilt in the short shape (TEACH-PRACTICE-DEEPEN 1b, a game follows: `short: true`, like r5-3):
warm-up, ONE teaching walk through the story in its order (Watch me then Together for each step), a short try of 6, and the
check on a NEW story or passage (CK/CP), never the taught one; copy taps replaced with taps and sorts that are the skill;
every REV-RD78 MUST/SHOULD (`docs/v2-gallery/reviews/rd78-fresh.json`) folded in. The test list (`v2/tests/g2-math-pv.js`) is
moved to the short shape for each one (minPaid 9, product 0, as r5-3).

| Lesson | Faults found | Status |
|---|---|---|
| r7-1 port means carry | F1, F3, F2 (copy taps), REV MUST "which way" | REBUILT; new check story The Esrog Shop |
| r7-3 read a play | F1, F3, F2 (copy taps, "Who is NOT in the play?"), F5 (Avi "tossed a Siddur" is from another lesson's story) | REBUILT; new check play Before Shabbos |
| r7-4 summarize a chapter | F1, F3, copy taps | REBUILT; new check chapter The Bus Home |
| r7-5 ask your own questions | F1, F3, F4 ("He asked Reb Shimon where he had walked"), F5 (REV MUST: rolls) | REBUILT; new check story The Missing Siddur |
| r8-1 theme across a long story | F1, F3, F5 (warm-up asked about a story not yet shown), REV MUST | REBUILT; new check story The Broken Arm |
| r8-2 explain a quote | F1, F3, F5 (the quote was never placed in the story), 7 copy taps | REBUILT; quote now in the story; new check story and quote The Early Friday |
| r8-3 history through a novel | F1, F3, F5 (false sort card; "the king" not in the box; the box hid the sentence asked about) | REBUILT; new check page and box, New Amsterdam 1654 |
| r8-4 nonfiction and story | F1, F3, copy taps | REBUILT; new check pair How Tefillin Are Made + The Gray Spot |
| r8-5 check-round skills | F1, F3, F5 (REV MUST "written in order"; questions shown without their text) | REBUILT; new check story The Sukkah Wall |

**Evidence (2026-12-22, commit 8b4463058 on claude/v2-all):** `mistakes.js` 0 on all 9; robot play all 9 in one run, Done at 1366 and at 390
with misses, 0 fails (play.json merged, ledger regenerated); a static pass over every tap/find/sort/pick (each tapped word once in its text,
every find key among its cards, every instruction sentence 8 words or fewer). Looked at as a boy (robot screenshots): r7-1 teach and check
at 1366 and 390, r8-3 check at 390 (that look found the check screens without their story; fixed in r7-4, r7-5, r8-1, r8-2, r8-3).
The test list (`v2/tests/g2-math-pv.js`) now expects the short shape for the 9 (minPaid 9, product 0, as r5-3).

**REVIEW NEEDED (blocker for DONE):** `rd78-fresh.json` scored the OLD files, so audit.py still counts it (r7-4, r8-3, r8-4 even show
"meets every rule"): that does not count. A seat that did not write them (REV-RD78 session_016N866w1UakZ7PjeXrUbgpR, or RD-FIX) re-reviews
the 9 at the newest v2-all commit into `docs/v2-gallery/reviews/rd78-zread.json` (9 points + words; work every answer from its text).
Then a person look at 1366 and phone size. Pictures: still the stand-in sefer scenes (orders R78-1, R78-2 waiting).
**For the Word Tower owner (bank.js, not changed here):** R7-5 item 6 "Yehuda asked where he walked. Then he ran" has two people for
he; item 7 "Where did the key hang?" asks "right there?" with no text shown.

## Review Room pages, Grades 7-8 (t pages; made from `review-room/lessons/T-00NN.json` by rr2stage.js: fix the JSON, never the t page)
Swept 2026-12-22 (every answer worked from its passage). **No wrong keys. F3 is clean in all 14** (every case and check is a new passage).
Teaching is one running story or article per lesson (not disconnected), with a tip and a watch scene against 18-31 asks (twins included).
Shared pattern: some wrong choices are absurd or use absolutes (always, never, really), so they fall without reading.

| Page | Verdict | Exact items to fix |
|---|---|---|
| t0005 | FIXED 12-22 (v8) (was MINOR) | s8 decoy "Tatty's argument finally won her over" is partly supported: use one the text rules out; check Q3 stem reword ("He kept a seat free for weeks because he was once new.") |
| t0008 | PART FIXED 12-22 (s2 "always" removed; case Q2 left) (was MINOR) | s2 answer guessable from "always" in the wrong choice; case Q2 key lifted from the tip, decoy "Cards never charge interest to anyone" absurd |
| t0014 | FIXED 12-22 (v7; s11 theme decoys left) (was MINOR) | F4 s5 "the two men", "Kenny" never introduced; F4 s6 "Inside" with no drawer; F4 check: say "his brother Chaim"; absurd theme decoys (s11, case Q2) |
| t0015 | PART FIXED 12-22 (s8 decoy, twin "brings"; luck pairs left) (was MINOR) | s8 "fair, objective summary": option 1 is also objective, twin option 2 says "drives" (text: "brought"); s9 and case: two "luck" choices, odd one out is the key; check story repeats t0005's wallet plot |
| t0021 | FIXED 12-22 (snow; check Q4 new) (was MINOR) | check Q4 (why a bell, not the lights) not stated, and "Zeidy had taught him" also supported; Q2 = Q4; s6 says rain at noon, s3 says snow at lunch; absurd "sledding" decoys |
| t0022 | FIXED 12-22 (v5) (was MINOR) | F5 s6 key "jealous about the front page": Eli's story is already on it; use "he treats a wish as proof" |
| t0028 | FIXED 12-22 (v7) (was MINOR) | F5 s7 "where Nachum had put it down" should be Shuey; F4 s6 untagged "He's angry at something." and three he/him; check: Q1 = Q2, copy-the-sentence |
| t0029 | MINOR (near clean) | check Q1 and Q2 the same question; absurd decoys |
| t0035 | FIXED 12-22 (v5) (was MINOR) | s5 option 3 also partly in section 2; check Q1 option 2 is literally in paragraph 1 |
| t0036 | FIXED 12-22 (v+1) (was MINOR) | case Q1/Q2 eliminate each other (each one's decoys are the other's key) |
| t0042 | FIXED 12-22 (s7; s5 proof lines left) (was MINOR) | s7 decoy 3 is a true description of both texts; s5 accepts 6 proof lines |
| t0043 | MINOR | case Q1 and check solvable by "all/every/always" alone; check Q2, Q3 trivial |
| t0049 | FIXED 12-22 (v7: new check passage, case decoys) (was **MAJOR (check and case only)**) | check is 3 sentences, 4 elimination questions (Q3 = Q4); case the same: replace with a real passage whose questions need a quote |
| t0050 | MINOR | s9-s11 switch to another skill, s11 has no question; case Q1 reuses the taught allusion; check Q1 copies the demo |

Owner of the Review Room JSON fixes: RD-CORE / RD-FIX (the t pages' reviewers). Z-READ takes them after the 9 engine lessons if no one has.

## Fresh review 12-22 (`docs/v2-gallery/reviews/rd78-zread.json`) and what was fixed

The fresh reviewer scored the 9 at 2e04c1feb: r7-1 ships; 8 "fix first" (wrong answers in r8-3 and r8-5). Fixed the same day:
- r8-3: "Is this real history?" choices now tell apart a made-up person, the history book, and real people the book says nothing about (two-right gone); hook question rewritten.
- r8-5: key "tied the last knot"; "Where did the family eat?" shows the line that puts the sukkah in the yard.
- r8-4: the straps sort shows the story line with the strap.
- r7-5, r8-1, r8-2, r7-4: every item shows the lines its key needs; check opens with the story.
- r7-3, r8-1, r8-2: sorts and finds that could be done by looks (-ing phrases, quote marks, phrase vs sentence) now need the text: the play is on screen; themes vs story events; quote meaning instead of quote marks.
- r7-4: "What is the last step?" (never taught) replaced by "This summary leaves out a big point. Which one?"
- Pictures: stand-in sefer photos replaced from the library (challah tray, mezuzah on a doorpost, keys, sailboats, gold coins, mezuzah case). r8-1 still waits for map order R78-2.
- r7-1 should-fix: "sport" no longer offered as a part of transport.
- **Still open: feel 3 on every lesson** (text and taps on one photo; the bar is 4). That needs drawn scenes the boy acts on, i.e. art orders, not text fixes. **Waits on: a second fresh review of the fixed 9, and scene art.**

## Second fresh review 12-22 (`docs/v2-gallery/reviews/rd78-zread2.json`, at 042bd1277)
7 of 9 ship (r7-1, r7-4, r7-5, r8-2, r8-3, r8-4, r8-5); every earlier must and wrong answer resolved except the look-alike cards in r7-3 and r8-1. Fixed right after:
- r7-3: "Tap every stage direction" (a term never taught) is now "Tap what he does, in brackets."; the -ing giveaway is gone (brackets "with a big grin", "with a sigh", "eyes on the floor", "out of breath"; spoken lines "Working on it!", "Running late!", "Waiting for you all day!"); scene picture now the boys at the shelf of chumashim.
- r8-1: both topic picks write all three choices the same way.
mistakes 0, robot 4 ok. Shoulds left (listed in the review): r7-4 shortest-right picks, r7-5 sort 2 line not shown, r8-2 I/He cards, r8-3 "real people" for a ship, r8-5 repeated picks.
**Still open: feel 3 on all 9** (the bar is 4): needs drawn scenes the boy acts on (art orders), not text. **Waits on: a re-check of r7-3 and r8-1, scene art, and a person look.**
