# HANDOFF: math seat M3 (The Builders' Yard: every level to GREAT-GAMES 4+)

Seat M3: session_01RHWB46NiU4vYH19YunJa2r, from 2026-12-20. Lock `claude/claim-math-M3`. Work on `claude/v2-all`, code `v2/app/games/yard/`.
Older history: `builders-yard-HANDOFF.md` (2G), `J2-HANDOFF.md` (pv levels), card `builders-yard.md`.

## Found at start (2026-12-20)
- 69 levels in 4 chapters (c00 Tiny Yard K1-K5, c0 Little Yard A1-A9, c1 B/E/C/J/D/W, c2 Quarry Q/R/X/V/M/N/Z/G/U). Owner 2G quiet since 2026-12-18 17:28.
- Last whole-game GREAT-GAMES score (J2 re-review on the 13 pv levels, `yard-pv-j2-fix.json`): all 4+ except graphics 3. The other 56 levels were reviewed one batch at a time for correctness (YARD-CS1..CS9, YARD-K, YARD-R, YARD-3A: PASS) but never scored on the 10 GREAT-GAMES ingredients.
- Graphics 3 waits on order GAME-E5-4 (DRAFT, not sent; this session's Gmail has no thread with the image account either). HOS QUESTION: please send `docs/art-orders/GAME-E5-4.md` from the image account (or tell a builder its address).

## Done
- 2026-12-20: game-mistakes G3f 19 -> 0: `bank.js items()` keeps one of two orders with the same words, answer and length (X1 14, Q2 2, Q7 2, R2 1 dropped; spoken-only orders kept). Baseline line for yard removed. yard-screen-check 7,671 keys 0 bad.

- 2026-12-20: M5/M6 (add and take away in columns past 9,999) now play on a COLUMN BOARD (GREAT-GAMES 10, the skill is the action): the two numbers stand in columns, he fills the answer from the ones column left (keypad), the column he works on is lit, a carried 1 flies up above the next column ("Ten tens make one hundred!"), a take-away trade crosses out the top digit and writes its new worth (across zeros each 0 becomes 9) when he reaches that column; the wagon's sign grows with his number. The trades come from the numbers, never from his digits. `yard.js taps` types column levels from the right and fails with no board. Looked at M5 1366, M6 1366 and 390. taps:M5,M6,M1 and play:M5,M6 ok.

- 2026-12-20: fresh review `docs/v2-gallery/reviews/yard-m3-all.json` (fresh M3 reviewer, all 69 levels at 1366, 25 at 390): NOT DONE. 0 wrong answers; wrong-on-purpose test passes. Chapter scores (story..skill): c00 2 2 4 2 4 4 3 1 4 4; c0 3 3 4 2 4 4 3 4 4 4; c1 2 4 4 2 4 4 4 1 4 4; c2 2 3 4 2 4 3 3 1 4 3; big keypad 2 3 3 2 3 3 2 4 4 3; V 2 3 3 2 4 3 3 4 4 3; Gate Raising 4 4 4 2 4 4 4 4 4 4.
- Fixed from it (2026-12-20): BLOCKER 40 levels had no site (a full run crashed at the end, the plan with ?all=1 crashed, 'orders are for undefined'): every level has a site now, siteOf() never undefined; K1 played 20 of 20 to its end card ('The sand box is built', 3 stars); plan at 1366 and 390 opens. Runs deal from a shuffled deck per level (each order once before any comes back, never twice in a row). E2 never asks a 0 part. Quarry jump cards write 4-digit numbers with commas. M5/M6: 'Start with the ones' under the board (hidden after the first digit), the voice says 'ones first'; on a phone no trade bubble over the board.

- 2026-12-20 (suspense, story, skill): a FINALE FOR EVERY YARD (`BOSS` in game.js; server pays each as that chapter's boss round): The Little Cart (Tiny Yard, 8 orders, 7 to win), The Mule Cart (Little Yard, 8/7), The Great Cornerstone (Quarry, 10/9), The Gate Raising (c1, as before). The plan offers a yard's finale when all its sites are built (`bossDue()`); the sun sets with every order, 'The sun is going down! Two more loads.' near the end. Played: Little Cart 8 of 8 at 1366 (win saved), Great Cornerstone at 390 with 2 misses ('Dark came too soon!', retry). `YARD_ONLY=race` ok.
- A STORY OPENING for each yard (Tiny, Little, Quarry; `CH_STORY`, GKIT.opening, 2 painted scenes, once, not when a lesson opens it). Looked at the Quarry opening at 390.
- LONG-DIVISION BOARD for V3, V5, V6: he writes each answer digit over its place; the board does that digit's work from HIS digit ('2 × 18 = 36 · 41 − 36 = 5. Bring down 4. How many 18s in 54?'); an impossible left over shows red; the left over at the end comes from his work; the wagon sign shows his answer. Looked at V3 1366 (a wrong digit and right) and V6 390. taps:V1,V3,V5,V6 and play:K1,A2,Q5,V3 ok (play now waits past a story opening).
- Art: GAME-E5-4 now also asks for the gate arch, a new house, the quarry scene and the little cart (lines 5-8, DRAFT).

- 2026-12-20: PLACE CHART for M1, M2, M4, M7: each digit he types slides in from the right, the others move up a place; groups of three with H T O under each digit and the period under each group (ones, thousands, millions, billions); the wagon sign shows his number. Looked at M7 1366 (4,006,000,000) and M1 390. taps:M1,M2,M4,M7 and play:M2,M7 ok.
- Flat beige screen at 390 (review issue): the frame-rate scaler resized the canvas after drawing, which clears it; world.js now draws again at once after that resize. Looked at M1 390 after the scaler stepped down twice: the yard shows.

- 2026-12-20: STEP BOARD for X3 (the right order): the expression's signs are buttons; he taps the one that comes first (innermost brackets, then × ÷, then + −, left to right), writes what that part makes, 'Next step', and the expression shrinks until one number is left; a sign out of order is the miss (the wagon sign shows what that order makes, crossed out; the miss line gives the right steps). Looked at X3 1366 (a step) and 390 (a miss). taps:X3,X2 and play:X3 ok.

- 2026-12-20: N1 TWO ROWS on the column board: Row 1 (× the ones), Row 2 (× the tens, its 0 already there), then the sum, each typed from the right; 'Next row', then 'Send the slip'; a row can be tapped to fix it. Looked at 1366 (3,608 × 87) and 390 (46 × 12). taps:N1, play:N1 ok.

- 2026-12-20: G1 the lesson's way: two rows (factors of each number, or skip-counts a little past the LCM); he taps the number both share that the order asks for. Z1 on a part-whole bar (n is the whole or a part; equal parts for × and ÷), then he writes n. Looked at G1 1366, Z1 390. taps and play G1, Z1 ok. (Built after re-review 2 started: it scores the build of c28df56e5.)

## EXACT NEXT STEP
1. Work the review's below-4 list (yard-m3-all.json 'below4'), in this order (DONE: (a) finales, (b) story openings, the V3/V5/V6 board): (b2) the Little Yard building goes up after a pass; (c) keypad levels (DONE: M1/M2/M4/M7 place chart, N1 rows, X3 steps): X1 (Brackets first, a 'sum' level) on the same step board, Z1 scales, G1 piles, V1 shares blocks onto carts, the wrong column lit on a miss; (d) c0 one new move mid-chapter; (e) 390 notes (wagon sign behind panel on A4/V2/V3; flat beige flash after a right answer).
2. Re-review all 69 levels; repeat until every score is 4+ (graphics waits on GAME-E5-4).
3. Graphics: when GAME-E5-4 arrives, put it in (`world.js` stand-ins listed in the order).

## How to run the checks
- `node docs/v2-all/program/game-mistakes.js yard -v` (0)
- `node docs/v2-all/program/yard-screen-check.js | tail -1` (bad 0)
- `YARD_ONLY=play:<ids> node v2/tests/yard.js` (each level with a miss at 390), `YARD_ONLY=taps:<ids>`, `YARD_ONLY=race`.

## Step: review 2 fixes, part 1 (2026-12-20)
- Q2 "Which place decides?" now has four places (cubes, slabs, beams, blocks); the cubes are offered when the thousands decide. The miss lights the cubes (mask 3). Test `taps` uses 4 places.
- Long division: the sign never shows a negative left over ("R ?").
- A miss on a work board (M5/M6, V3/V5/V6, N1, X3, G1, Z1) keeps the board on screen. The keypad goes, and his wrong digits are lit red (G1: the right number green). The card is one short line.
- Checks: game-mistakes yard clean; taps Q2, C1, V3, M5, N1, G1 ok; play Q2, V3, M5, N1, G1 ok at 390.
- Review 2 saved: docs/v2-gallery/reviews/yard-m3-all-2.json.
- Next: merge v2-all, read docs/v2-all/UPGRADE-PROMPT-2026-12-20.md and follow its order (games first).

## Step: upgrade prompt 2026-12-20 (games first, F1)
- Merged v2-all; read UPGRADE-PROMPT-2026-12-20.md, TEACH-PRACTICE-DEEPEN.md, GREAT-GAMES ingredient 11.
- Same miss twice on one level in a run: the level's teaching card opens ("Let us learn it again." + its steps and example) before he goes on. Checked on Q5 at 390, no errors. The send-back to the lesson itself is the shared F4 (open), not built here.
- Next: a fresh reviewer scores Yard on ingredient 11 and the lesson-to-level pairs (F2); fix each under 4.

## Step: ingredient 11 "It teaches", review 1 (docs/v2-gallery/reviews/yard-m3-teach.json: a3 b4 c4 d3 e4 f3, overall 3)
Done in this step:
- Each lesson opens its own level: the yard reads `?lv=A4,A2` (first not passed). half.js: count20→K2, tens1→K5, tens2→A2, tens3→A3, tens4→A4, pv1→A4,A2. K5 now counts by tens to 100.
- Re-teach: the same KIND of mistake (miss line with numbers out) twice or more opens "Let us learn it again." with the picture of his order and his order's worked line, every time it repeats.
- Mixed review: the last three earlier levels of this yard come back even if he never played them (a boy straight from a lesson), plus every level he passed.
- Commas on every sign, card and miss line (5,443). Z1: "So n = ?" on its own line. M1/M7 space before the slot.
- Checks: game-mistakes clean (25,276); taps Q2, C1, V3, M5, N1, G1 ok; play Q2, Q4, M5, K1, Z1, M1 ok; A4 from a lesson: review A2/A3, re-teach card seen at 1366.
- half.js: 2 fails, neither this seat's: switch-yard grammar/g3-66 map line; g2-math/pv1 test expects Finish on a missed SHOW ME, the new F3 "Learn it again" gate (M1) changed that.
Next (from the review's list, in order):
1. g0 join / take: K4 mixes take-aways into "Put together"; split it (a put-together level and a take-away level, to 10, and to 20 for the lesson that goes to 20); g0 count: K1 stops at 10, lesson to 20 (open K1,K2).
2. g2 add4: more orders that need a trade. est2: an "is it about right?" order. pv5c: compare orders, more than 12. conv6: a line-plot level.
3. Grow the small banks (K1-K5, M3, G1, Z1); one line on every miss (N1, V5 give 2-3).
4. Plain words: "Which place decides?" → "Which place shows it?"... see the review's words list (7 lines).
5. Then a fresh re-review of ingredient 11 and the 10 GREAT-GAMES points.
- DONE: plain words (place question "Which place shows it is bigger?", A4 "Write 38 as tens plus ones.", "Put it together", C1/C2 names, Q4 "Trade 10 ones for 1 ten." / "Break 1 ten into 10 ones.", story step 1). X2 "the sum of / the product of" stay: that level teaches those words.
- DONE: K6 "Put together" (to 10, then 10 and some more) and K7 "Take away" (within 10), before the mixed K4; half.js join→K6, take→K7. 71 levels; tests updated; taps K6, K7, K4 and play K6, K7 at 390 ok.
- Next: item 2 of the list (add4 trades, est2, pv5c, conv6), then 3, then a fresh re-review.
- DONE: g0 count opens K1 then K2 (to 20). D3 (add4): only 3-digit + 3-digit that need a trade (146 orders). M3 (pv5c): 32 line-ups (12 + 20 made the same way). game-mistakes clean, taps M3, D3 ok.
- STILL OPEN (labelled, not done): est2 "is the answer about right?" order kind (R3); conv6 line plot of eighths (no level); pv1 "what a digit is worth" Level 1 level (opens A4, A2 for now); pv5c compare orders for 5-6 digit numbers; one-line misses on N1 and V5; grow K1-K5, G1, Z1 banks.
- DONE: one line on a board miss (the line for his first wrong row; else the last line). N1/Q9 miss line in the board's words: 'Row 1: 3,608. Row 2: 108,240. Add: 111,848.'
- DONE: R4 'Is it about right?' (est2, half.js lv 'R3,R4'): Dov gives an answer; he builds his own estimate, then taps Close or Far off. Half of Dov's answers are right (within one ten/hundred), half 3-4 tens/hundreds away, so the estimate decides. A wrong call: 'Dov says 143. Your estimate is 110. 143 is far off, so he is wrong.' 72 levels; taps R4, R3 ok; looked at 1366 and 390.
- DONE: bigger banks: K1, K2 20 each (shown, then spoken only), Z1 52, G1 40. K3 (9) and K5 (9) are every fact there is.

## Step: ingredient 11 re-review 2 (yard-m3-teach-2.json: a4 b4 c4 d4 e4 f2, overall 3)
- f fixed: bank.js YORDER = the levels in LESSON order (LADDER.json + half.js); mixed review comes only from levels before his in it (last six passed + last three before), even with no LESSONS.json ladder. v2/tests/yard.js remakes the order and fails when YORDER is stale (if you add a yard lesson or level, run `YARD_ONLY=taps:K1 node v2/tests/yard.js` and paste the order it prints).
  Seen: K6→K2, D7→A4/A5, Q8→X1, V1→Q4/Q5, U1→X2/X3, G1→U2.
- Pairs: g1 add3n → new D7 (three numbers to 20), g1 story → new W3 (stories to 20), both in the Little Yard after A9. 74 levels.
- Next: the 7 plain-words lines in yard-m3-teach-2.json; then the open pairs (pv1 digit worth, pv5c compare, conv6 line plot); then re-review.
- DONE: the 7 plain-words lines of re-review 2 ("is bigger", "is more than", level names without 'Jump 100'/'holds the place'/'stretch it' in Level 1, '( ) first' as the lesson says it, R4 'Estimate. Is he close?', stretch card 'write what each pile is worth').
- DONE: AW 'What is the digit worth?' (g1 pv1, half.js lv 'AW'): 'Which load has a 9 worth 90?' three loads with the same digits, only one has it in that place; miss 'In 95, the 9 is worth 90.'; its own How to do it. 75 levels. Taps test now covers 'has' (AW, B4). Looked at 390.
- Still open: pv5c compare of 5-6 digit numbers (M3 lines them up; a 'cmp' for big numbers needs signs only, no load); conv6 line plot of eighths (no level).
- DONE: U4 'A line plot of eighths' (g5 conv6, half.js lv 'U3,U4'): screws, one ✕ each at 2/8-6/8 (a plain chart in the work panel); how many at a mark, all end to end in eighths, longest take away shortest, how many longer than 4/8. 76 levels. Looked at 1366 and 390.
- pv5c: kept on M3 (line up four big loads). The lesson's big moment is ordering the jars, and every line-up needs its compare rules (more digits is bigger; same digits, from the left). Reason for the reviewer.
- Next: fresh re-review 3 of ingredient 11.

## Step: ingredient 11 re-review 3 (yard-m3-teach-3.json: a4 b4 c4 d4 e4 f4, overall 4)
- Its two half.js fixes done: g2 add3 → D6, g2 word1 → W1 (YORDER remade). Its 8 plain-words lines done (G1 counts both rows, D7 '1 + 9 = 10. 10 + 3 = 13.', estimate 'is about', 'Stories', J3/U2/A3/Q6 names, M1 'Write 0 when a place has none').
- Its open notes, next: >, <, = orders for 5-6 digit numbers (pv5c); a climb inside a level (easier orders first); miss lines that say why HIS answer is wrong, not only the worked answer.
- DONE: a climb inside each level: the run's orders go from smaller numbers to bigger, shuffled within groups of four (seen: A6 31+10 … 73+4; D3 175+183 … 619+347).
- DONE: M5/M6 trades are HIS: add, a column of 10 or more lights the box up top and waits for his 1 (another digit is refused: 'Ten or more! Write the 1 up top.'); take away, a top digit too small waits for his tap on the digit to break ('Too few on top. Tap the 5 to break it.'), then the break shows across the zeros. Test makes the trades; looked at 390 (M6) and 1366 (M5).

## NEXT (exact order, 2026-12-20)
1. pv5c: a few >, <, = orders for 5-6 digit numbers (fresh review 3). Signs only (no loads past 9,999); the place question over 6 places.
2. Miss lines that say why HIS answer is wrong, not only the worked answer (fresh review 3), starting with sum/div/big levels.
3. From fresh review 2 (finales in the world: DONE): X2 step board; boards for Q5-Q9 and V1/V2; at 390 the trick word must not cover board digits and the V1 sign must show whole; the plan as a floating ring (rule 19).
4. Then a fresh re-review of all 10 GREAT-GAMES points + ingredient 11 at both sizes (review 4).
Checks: `node docs/v2-all/program/game-mistakes.js yard`; `node docs/v2-all/program/yard-screen-check.js`; `YARD_ONLY=taps:<ids> node v2/tests/yard.js` and `YARD_ONLY=play:<ids> YARD_SHOT=<prefix> ...` (one prefix per list, e.g. taps:M5,M6).

## Step: graphics, order GAME-E5-4 (all 8 had arrived in art/ by another session)
- In the yard now (world.js, paint()): the painted crane tower (code wheel hidden, boom in code), scaffold at both sides of the gate, the new quarter's 5 houses, the finished gate arch (shown when the keystone goes in; his code stones hide; archMode hides it again), the far city's own right half (-2b). game.js: the Quarry opening paints the quarry; the Tiny Yard opening shows the little cart; the finale win cards show the little cart / mule / quarry.
- wagon-side not used (it would cover the bottom of his load). Picture names that paint() builds in code are listed in world.js's header so the build copies them.
- Looked at 1366 and 390 (wide shot with 5 houses; the gate arch shot).

## Step: fresh review 3 (yard-m3-all-3.json, build 1519bc2ba): c00 3 3 4 2 4 4 3 4 4 4, c0 3 3 4 2 4 4 4 4 4 4, c1 4 4 4 2 4 4 4 4 4 4, c2 3 3 3 2 4 4 4 4 4 3; teaches 4
Fixed after it:
- Graphics (2 everywhere): the wagon's sides are now the painted wagon (game-e5-wagon-side cut in three: left end with shaft, planks that stretch, right end; both sides; the planks on the floor and ends); the painted wheels stay. The load still shows on top. The gate footing is six dressed stones (was one sandstone slab, the "brick platform").
- Skill c2: U1 (crate) and U4 (line plot) are answered on the keypad (KEYPAD() in game.js), not with base-ten pegs; U4's plot columns light when he taps them as he counts; a U4 miss crosses out his number on the wagon sign.
- Suspense/skill c2: a finale deals from every level he has passed in that yard (3 or more), not only his lesson's.
- Story c00/c0/c2: a won finale shows its payoff in the yard before the card (W.payoff: the little cart crosses before the gate; the mule; the cornerstone comes down onto the gate's corner), with Skip.
- New c00: K8 'Find the wagon with 7': three wagons with no signs, close numbers (6, 7, 8), he counts and taps (op has, d[0] 3). In the count lesson's list (half.js 'K1,K8,K2'); YORDER remade.
- Small: finale end card never says more right than orders ('9 of 8'); the compare card asks 'Or the same?'.

## Step: fresh review 4 (yard-m3-all-4.json, build d8b4cb59d): c00 4 3 4 4 4 4 4 4 4 4, c0 4 3 4 4 4 4 4 4 4 4, c1 all 4, c2 3 3 3 3 4 4 4 4 4 4; teaches 4; no wrong answers
Fixed after it:
- Suspense (c00, c0, c2): the finale's prize is in the yard from the first order and comes closer with each right one (W.finaleStep: the little cart rolls in from the right, the mule from the left, the great stone hangs on its rope over the gate's corner and comes lower); a win finishes it (W.payoff: the cart and mule cross, the stone lands, its ropes let go). The last two finale orders are the hardest levels dealt.
- Story/graphics c2: the cornerstone is the gate's own dressed stone on crane ropes (no plain box from the sky); the card and the voice both say 'The cornerstone is set!'; the win card shows the gate arch.
- K8: a miss puts a sign on every wagon (his crossed out, the right one lit); no '1' tags over K8 blocks (W.noTags).
- U1: a miss shows only the crate (no beams and blocks on the wagon); U1/U4 typed digits show in the card's slot (no '??').
- Q2 '=' miss line: 'They are the same: 2,700.'; a finale card never counts more right than orders (stars too).
Open: U1 crate is a code frame (a measuring model); c2 movement (yard still while boards are up); K6 shows the beam row because K6 has 10 + b orders.

## Step: fresh review 5 (yard-m3-all-5.json, build cb5bb9630): c00 all 4, c0 4 3 4 4 4 4 4 4 4 4, c1 all 4, c2 4 3 3 3 4 4 4 4 4 4; teaches 4; no wrong answers
Fixed after it: the mule is turned to face left and comes in from the right, in open ground (the treadwheel hid it); the great stone hangs between the piers just under the order card and lands on the footing in the gateway; in a finale each order sets Level K's big pieces and close camera (K8 at 1366); K8 never puts 10 on a wagon (a 10 shows as a beam marked 10); a U4 miss keeps the line plot up.
Waits on art: order GAME-E5-5 (docs/art-orders/GAME-E5-5.md, SENT): the painted cornerstone (finMake('stone')) and the crate front (U1's crate, sliced like the wagon side). Then a fresh review 6.
