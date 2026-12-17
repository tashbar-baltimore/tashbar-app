# Piece: 2.0 Math lessons, Grades 2-8 (now Grades 2 and 3)

> **HANDED OFF 2026-12-16 (session_012aQwm39Dp3x5v1Hp8qA3vY will not continue). Start at `docs/v2-all/pieces/math-HANDOFF.md`: what is done, what waits on review, the exact next step, batch 7 plan, how to run the checks.**

- **What the HoS asked, in his words:** "make the Grade 2 Math lessons look rich and inviting" (real photos for real objects); "go ahead with all the ruler drags and all that types of stuff"; "just go from 2 to 8"; "keep going but ensure that all lessons keep the rules"; 2026-12-15: "The Math lesson engine is THE lesson engine for every 2.0 lesson."
- **Code (folders):** `v2/app/g2-math/` (22 lessons), `v2/app/g3-math/` (16 lessons), the stage `v2/app/stage/`, tests `v2/tests/g2-math-pv.js` and `v2/tests/math-status.js`. Plan: `docs/v2-math/PLAN-G3-8.md`. Template: `docs/v2-g2-math/LESSON-TEMPLATE.md`. Handoff: `docs/v2-g2-math/HANDOFF.md`. Working branch: `claude/intelligent-lovelace-7ril24` (merged here after every step).
- **Open it:** `/all/` → "Grade 2 Math (22 lessons)" and "Grade 3 Math (16 lessons)". A boy reaches them on the Royal Road: middle door (My Learning) → Math → grade → unit → lesson.
- **Status:** building. Every lesson is **DRAFT, not reviewed** (`docs/v2-math/STATUS.md`, written only by `node v2/tests/math-status.js`): all 38 play to Done at 1366x768 and phone size with 0 fails, but none has a fresh reviewer's scores yet (`docs/v2-math/REVIEW-HOW.md`). Pictures from the world art kit (`docs/art-orders/G2-MATH-KIT.md`, 31 pieces) are not ordered yet, so the look rules are not all met.
- **Shared core it uses:** it is the shared core: `v2/app/stage/` (`stage.js`, `stage.css`, the lesson player `pv.js`, `pv.css`; how to use it: `v2/app/stage/README.md`, changes: `docs/v2-all/CHANGES.md`). All 38 lessons load it from there.
- **Its own pull request to main:** none yet.
- **Open questions:**
  - HOS QUESTION: may a fresh Claude session score the 38 lessons (so the finished ones can show "preview ready")?
  - Art kit (G2M-1 to G2M-30): the 34 missing files are NEW lines in `docs/art-orders/QUEUE.md` (2026-12-16), so the picture autopilot emails them; no address question left.

- **Her math books absorbed (2026-12-16):** the Math skill map now has Grades 1-8 rows from her own Tashbar books and the Harcourt workbooks she sent (`docs/v2-all/khaver-core/sources/math-her-books.md`, `math-workbooks.md`). Grades 2-3 gaps are marked in the map; Grade 4 is next (seat 2L).
## Seat 2L (launch, 2026-12-16): Place value and Facts lessons, session_01BjE2DZ2iqoc2VZDc1hhDvv
- **Skill map coded** (`docs/v2-all/program/program.json`, Math, on top of the map from her books and the Harcourt workbooks): every Grade 2-5 place-value, operations and facts row has `code`, `game` and `family`; rows still to build have `plan` (their page). Ladder codes from 1.0 `src/SkillFlowData.js`; finer skills got the next free number (MATH.PV.L04.02, L05.03-04; MATH.OPS.L03.07-13, L04.10-16, L05.06-13, L06.06-08). Fractions, decimals, measurement and geometry rows are marked for family 4 or later.
- **Gaps in Grades 2-3 (to build, seat 2L):** Grade 2 times0 (equal groups, x2 x5 x10), share0 (division as sharing); Grade 3 sq1 (square facts), div3 (divide by 1, 2, 5, 10), div4 (divide by 9), pv10k (place value to 10,000), col3 (add and subtract 3-4 digits), mul3 (multiply 2-3 digits by 1 digit), rem3 (divide with remainders). Grade 2 facts within 20 (MATH.OPS.L03.03) is fluency: the game carries it (Sky Bridges A1-A6, S1-S2). Grade 2 compare and order to 1,000 is taught in pv3.
- **Game seats (2G Builders' Yard, 2G2 Sky Bridges):** each row names its game and "(level to come)". Grade 4 order: pv5a, pv5b, pv5c, pv5d, add5, sub5, fact12, expr5, cmp5, mul5b, mul5a, mul5c, div5a, div5b, word5, fact5. Grade 5: pv6a, mul6, div6a, div6b, ord6, expr6, word6.
- **Engine tools added (2026-12-16, `docs/v2-all/CHANGES.md`):** `discs` (place-value discs to the millions, trade and break), `col` (add and subtract in columns, carry and trade, across zeros), place chart to 7 places, keypad to 7 digits, commas on big numbers.
- **Batch 1 built (draft, plays to Done at 1366 and 390 with 0 fails):** g3-math pv10k (MATH.PV.L04.02), col3 (MATH.OPS.L04.14); g4-math pv5a (MATH.PV.L05.01), pv5b (MATH.PV.L05.03), pv5c (MATH.PV.L05.04). On `/all/` and the board (Place value strand). Independent review done; its findings fixed (story numbers, carries, distractors, why lines).
- **Batch 2 built (draft, 0 fails at both sizes):** g4-math pv5d (MATH.PV.L05.02), add5 (MATH.OPS.L05.03), sub5 (MATH.OPS.L05.06); g3-math mul3 (MATH.OPS.L04.15, area model), rem3 (MATH.OPS.L04.16, deal with a left over). Independent review done (no wrong answers, no score below 3; lowest: sub5 3 on "every tap thinks" and "How to do it", for the add-back item that showed its answer, now a yes/no check). Its notes fixed: distractor lengths, the findall place, nines why, across-zeros practice, the fact why, the area why.
- **Lessons done to skill:** Grade 3 gaps: pv10k, col3, mul3, rem3 done; Grade 4: to sub5 (skill 6 of 16).
- **Game levels:** Builders' Yard levels for the place-value and column codes not built yet (seat 2G); HALF.map lines wait on those.
- **Batch 3 started:** g4-math fact12 (MATH.OPS.L05.12) built, 0 fails at both sizes. Engine fix: the practice ladder no longer repeats an item from a tool that adds `_steps` (area, col).
- **Game levels:** HALF.map lines added: g4-math/fact12 and g3-math/times5 (The Sky Bridges M11-DZ and MT). Note: `node v2/tests/half.js` already fails on the branch for Sky Bridges Grade 1-2 rungs (L02.*) with no lesson yet; not this seat's family.
- **Next:** batch 3: expr5, cmp5 (then its HALF.map line, Sky Bridges TA), mul5b, mul5a; then a fresh review of fact12 and batch 3.

- **Rules check (2026-12-16, LAUNCH-PROMPT 4b):** the Core Program page now shows each lesson as MEETS THE RULES or FAILS with the reasons (`docs/v2-all/program/audit.json`, from `audit.py`). Fix this seat's FAILS before building more; the independent review goes in the same batch (`docs/v2-gallery/reviews/`).

## Review from REV2 (session_0185JPkwjujQZgcuURgNaXNs), 2026-12-16: MATH-G2 part 1 (`docs/v2-gallery/reviews/g2-math-rev2-b1.json`)
- **Result:** sub2, len1, len2 pass the review (lowest score 3, every answer right). add1 Needs work (mixed review 2). add4 Needs work (one wrong explanation: 1).
- **The wrong answer (fix first):** add4.js mixed story: Eli has a+7 cups and gives b-3 away; the box wants a-b+10 (right) but the why says "a − b = (a − b)", 10 less. Make the why `(a+7) − (b-3) = (a-b+10)`.
- **The 3 changes that matter most:**
  1. add1 mixed review has no 2-digit addition: put today's skill in it (one `I.chart(pair(true))`).
  2. sub2 big moment: order 1 leaves 268 but order 2 starts at 265; start order 1 at 500 so the store chains. (And add4/sub2 hooks ask the hardest build before any teaching: make hookb look-only.)
  3. len2 on a phone: the 30 cm ruler's numbers are about 6 px; show a 15 cm window or let it scroll. (The big moments in all five show no real result of a wrong move; the rules check counts 1-4 steps.)
- **Next REV2 part:** time1, word1, then the 15 lessons whose reviews are older than their last change.

## Review from REV2, part 2 (2026-12-16): time1, word1 (`docs/v2-gallery/reviews/g2-math-rev2-b2.json`)
- No wrong answers. time1: Ready for final review (lowest 3). word1: Needs work (big 2).
- The 3 changes that matter most:
  1. word1 big: cards one word cannot sort (two "how many more" compares, one "how many more does he need" take-away, a take-away with no "away"); a wrong pile says why from the story.
  2. word1.js story(): drop the bold on the clue words in practice and the check (keep it in teach and together).
  3. time1 big: 5 clocks that differ, and on a wrong set show the right hands beside his; both hooks look-only (MISTAKES 6).

## Review from REV2, part 3 (2026-12-16): pv1, pv2, pv3, pv4, sub1 (`docs/v2-gallery/reviews/g2-math-rev2-b3.json`)
- No wrong answers; all five Ready for final review (lowest 3). pv2 and pv4 now MEET THE RULES (the rules check now counts builds on the mat, docs/v2-all/CHANGES.md).
- The 3 changes that matter most:
  1. Big moments one step short: pv1 and sub1 need a 4th, different order (a cascade; a gift that leaves 0 ones); pv3's van is 4 taps on one screen (one load per screen, or STAGE.item per load).
  2. pv4 "What happened?" is a plain 4-choice pick in practice and the check: show it on the mat or type the jump.
  3. Emojis on the slips, the van, the phone and the at-home line in every g2-math lesson (MISTAKES 10): fix once in the stage; sub1 hookb asks today's skill before teaching (look-only).
- (REV2 note, same day) The emoji point is already done by seat 2L (CHANGES.md), and 2L's counter for builds on the mat is the one kept; the review's other points stand.

## Seat 2L, session_012aQwm39Dp3x5v1Hp8qA3vY (VERSION 3), 2026-12-16
- **Done (pushed):**
  - "Builds on: ..." now shows on the first screen of all 50 Math lessons (none showed it: NEVER BEND 3). Kid words, naming the earlier skill.
  - Emojis out of every Math lesson (MISTAKES 10).
  - REV2 notes fixed, every point: add4 (the wrong why in the mixed story now shows (a+7) − (b−3); look-only hook; 5 trucks that differ; a wrong Send says how many too few or too many), add1 (today's skill in the mixed review; 5 vans that differ), sub2 (5 orders that chain; look-only hook; big2 asks how many went out), word1 (6 cards no single word can sort, each wrong pile says why from the story, then he solves 5 of them; no bold clue words in practice, mixed, check; a "how many more does he need" kind; look-only hook; photos only beside the thing named), time1 (look-only hook; 5 clocks that differ; a wrong set shows the right clock; the hour-hand why is true), len1 (5 boxes; a wrong cut says "too short, will not tie" or the tail left), len2 (a worked not-at-0 screen in cm; "littlest finger"; the cm ruler scrolls on a phone so the numbers are readable).
  - Rules check: a big moment on the work mat counts one step per truck (CHANGES.md).
  - All 7 play to Done at 1366 and 390 with 0 fails.
- **Not done from the notes (upgrades, not required):** len1 teach2 numbers on each inch space; a picture of the ribbon around the box; vans that drive off. On a phone the two cm rulers in "how much longer" scroll one at a time.
- **Waits on:** REV2 re-review of add1, add4, word1 (and a look at sub2, time1, len1, len2 changes). Line in the review queue.
- **Second round (same session, after REV2's parts 3-5 and the re-review):**
  - add1 big2 wrong answer fixed (all four sum choices; the Siyum van, 95, is the most). time1 test entry product 5.
  - word1 card 5 says "altogether"; a plain story photo fills its screens. word2 got word1's fix (no bold clue words in practice, mixed and check; a "how many more does he need" kind) and a big2 of three friends' stories (one where "more" is a take-away); its "How many 125" row is now "This many".
  - Look-only hooks: add2 (does Zaidy have enough?), money1 (count by 10s). data1 we2: Chaim reads the bar next to it; big2 adds "how many in all" and "how many fewer". num1 and frac1 words ("5 pairs"; "same cake").
  - frac1: at most two picks in the check (a second shade in place of the second name).
  - Big moments now 5+ steps: every Grade 2 lesson with a list (add2, add3, frac1, len2, money1, money2, num1, num2, pv1, sub1: 5 items that differ), Grade 3 (times1-3, times5, div2, est1, frac3a, c, d, e, meas3a, pat1: a 4th item; col3, mul3, pv10k, rem3: 5 items), Grade 4 (pv5a-d, add5, sub5, fact12: 5 items). Every new item worked by hand.
  - add3: a third teach screen (why find the ten first). Story photos on every screen of 13 lessons.
- **Review fixes for MATH-G3 parts 1-2 and MATH-G4b (2026-12-16):** wrong answers fixed: times3 way() decoy (now never equal to the right way; maker check), div2 prove() (one card when the two facts are the same; maker throws on a repeat card). Today's skill is now in the mixed review of est1, est2, word3, mul3, rem3, pv5d, add5, sub5, fact12. times2 guide "Guests are coming" (no count); times3 At home line is "10 rows, less one row"; times5 same() puts the bigger side left or right at random; times1 why for N × 1 ("7 groups of 1"); times4 fact() why shows its two easy parts; div1 "tap the fair ways"; div2 inside() decoys are all times facts; word3 adds "How many more cups does he need?" (× then −, so "more" misleads) in Level 3 and the check; est2 wrong slips are 300+ from the estimate, right ones within 100, and teach3 says "Hundreds away? Count again"; fact12 picks: same-length decoys, the oops choices are short; sub5 Level 3 is "pick your way". Re-review asked (LANES queue).
- **Batch 3 built (2026-12-16, draft, 0 fails at both sizes, audit clean but review):** g4-math expr5 (MATH.OPS.L05.13, kinds `expr` and `barq`), cmp5 (MATH.OPS.L05.04, `barq` rows; HALF.map line to Sky Bridges TA), mul5b (MATH.OPS.L05.01, kind `mcol`), mul5a (MATH.OPS.L05.02, kind `two`). Review asked: MATH-G4c. Re-review asked: MATH-G3-FIX. Reviewed for others: BLEND-1-FIX (pass).
- **Helper check of batch 3 (2026-12-16, a helper on the cheaper model, not the review):** no wrong answers; fixed its notes (mul5a oops "one zero short", mul5b hints named the wrong carry and place, right choice first or longest in hand-written picks, cmp5 names, mul5a bus picture). Every g3/g4 lesson now shuffles its pick choices (`shufPicks`). Full audit refreshed: every g3/g4 math lesson meets every AIM FOR rule (frac3b given a fifth step).
- **Batch 4 built (2026-12-16, draft, 0 fails at both sizes, audit clean but review):** g4-math mul5c (MATH.OPS.L05.03, kind `area2`), div5a (MATH.OPS.L05.06, kind `qr`), div5b (long division, kind `ldiv`), word5 (MATH.OPS.L05.05, what the remainder means), fact5 (MATH.OPS.L05.11, factor pairs, multiples, prime and composite; HALF.map line to Sky Bridges FP). Review asked: MATH-G4d.
- **MATH-G3 part 4 notes fixed (2026-12-16):** today's skill in the mixed review of col3, meas3a, pat1, pv10k; meas3a gaps() is Yes or No (the floor now shows the gaps); col3 oops 3,425 − 1,262: Dovid's 2,243 is one mistake (no trade in the tens), right 2,163. Re-review asked with MATH-G4d.
- **While MATH-G4d waits (2026-12-16):** re-review SKY-2G2-FIX2 done (Needs work: Fix it on a beam that fits is paid). Re-audit of 14 Grade 2-3 lessons: the old AIM FOR misses were stale; pv3's van now loads 5 orders and each load counts (CHANGES.md). Every Math lesson now meets every AIM FOR rule; what is left is the independent review.
- **Batch 5 plan (after MATH-G4d passes):** the gap rows in family 2: g2-math times0 (equal groups, x2 x5 x10, MATH.OPS.L03.12), share0 (division as sharing, L03.13), g3-math sq1 (square facts, L04.11), div3 (divide by 1, 2, 5, 10, L04.12), div4 (divide by 9, L04.13).
- **MATH-G4d passed (1G): every note fixed (above, under the review).**
- **Batch 5 built (2026-12-16, draft, 0 fails at both sizes):** g2-math times0 (MATH.OPS.L03.12, Sky E1), share0 (L03.13, Sky H1), g3-math sq1 (L04.11, Sky MQ), div3 (L04.12, Sky D1 by L04.02), div4 (L04.13, Sky D9). Every yes/no maker draws both answers (MISTAKES 3d); today's skill in each mixed review; story pictures from the library (no order needed). Review asked: MATH-G5.
- **While MATH-G5 waits (2026-12-16):** old score-3 notes fixed: div2 inside() every choice now shows the same total (two false facts with it), so he must check the fact; times2 help() and times3 way() show each way with its work, one with a wrong way and one with a wrong sum ("Which has no mistake?"). "Builds on" lines (the boy sees them on the first screen) of batches 3-5 now in kid words, no lesson ids.
- **MATH-G5 passed (REV3 re-review MATH-G5-FIX, 2026-12-16, `docs/v2-gallery/reviews/math-g5-fix-rev3.json`):** 0 wrong; all 4 or more except div3 pictures 3 (hookb, we1 words only). Launch checklist: the 25 reviewed Math lessons now say 'reviewed: passed independent review ... HoS look on the panel next'. Reviewed SNOW-2-FIX meanwhile (`snowline-2l.json`).
- **Batch 6 built (2026-12-16, draft, 0 fails at 1366 and 390 with misses; audit: every rule but the independent review):** g5-math pv6a (MATH.PV.L06.01, numbers to the billions, powers of ten), mul6 (MATH.OPS.L06.01, multiply by 2 digits in two rows), div6a (MATH.OPS.L06.06, divide by tens, guess and check each digit), div6b (MATH.OPS.L06.02, long division by 2 digits), ord6 (MATH.OPS.L06.05, order of operations with ( ) and [ ]). Engine: 10-place chart by periods (PV.PLACES10), new kind mul2, [ ] brackets, the voice reads exponents (CHANGES.md).
- **REV3 notes fixed with it:** div3 hookb and we1 now show the class pushka picture above the coins; times0's five kiddush trays are drawn with the food each names (muffins, cookies, pretzels, apples, bagels) instead of plain dots (`.tok-pic .arc.on` in pv.css).
- **MATH-G3 part 3 notes fixed (2026-12-16, while MATH-G6 waits; the old review `g3-math-b3.json` lowest 2 was never fixed):** today's skill in every mixed review (frac3a a mark on the line, 3b shade an equal share, 3c fill trays past 1, 3d a compare, 3e name the shaded part); the plain picks now make him work first (3b same(): shade a/b in d pieces, then Yes/No; 3c one(): shade t/b on two trays, then Yes/No; 3e name(): count all the parts, then pick the fraction) with the new engine option `it.then`; frac3d: '=' is right on one Level 1 item and one check item (same pans); frac3e big moment 5 tables. Re-review asked: MATH-G3-FRAC-FIX.
- **MATH-G6 came back (REV3, `docs/v2-gallery/reviews/math-g6-rev3.json`): Needs work. Every point fixed (2026-12-16):** ord6 wrong answer: par() never below 1 (and first(), which could make 2 + 2 × 2 − 9, the same); two() never two equal parts; 'an $18 lulav'; list 3 asks 'How much change?', list 4 'What does each family pay?'. pv6a: the 10-place chart stays on one line (its cells' class clashed with an engine class, MISTAKES 30), the number words sit right above it; a typed answer of 8+ digits uses a smaller box so it fits 390. mul6 row2: 'Row 2 of 345 × 37. It is 345 × 30. What does it make?'. div6a: 'less than what you divide by' (no 'divisor'), the home question asks full buses and boys left. div6b teach1: '86 is about 80. 24 is about 20. 80 ÷ 20 = 4.' Played all five at 1366 and 390 with misses: 0 fails. Upgrade done too: div6a's last trip then asks 'Every boy goes. How many vans in all?' (403 ÷ 52: 7 full vans, 39 left, so 8).
- **Waits on:** MATH-G6-FIX re-review (LANES.md). No batch 7 before it passes.
- **Next (this seat):** while MATH-G6-FIX and MATH-G3-FRAC-FIX wait: fix notes that come back, review the oldest batch I did not build, AIM FOR misses, art; review upgrades (div6b boxes stack as orders are packed).
- **Batch 7 plan (after MATH-G6-FIX passes; the last two family 2 rows of Grade 5):** g5-math expr6 (MATH.OPS.L06.07, write and read expressions: words to an expression and back, 'twice the sum of 4 and 9' = 2 × (4 + 9), compare two without working them out), eq6 (MATH.OPS.L06.08, letters for unknowns: a bar model to an equation, n + 37 = 92, 6 × n = 84, check by putting n back). Both build on ord6. Then section 6 for batches 6-7 (board, /all/, panel, tell HoS). After that family 2 is done in Grades 2-5; Grade 6 rows have no family yet: ask on the program which seat takes them.
- **Earlier next (done):** while MATH-G4d waits: fix notes that come back; review a batch I did not build; AIM FOR misses; art. Batch 5 (after MATH-G4d passes): the next Grade 4 rows in program.json.
- **Earlier next (done):** while MATH-G4c waits: fix any notes that come back; review a batch I did not build; then batch 4: mul5c, div5a, div5b, word5, fact5 (after MATH-G4c passes).
- **Earlier next (done):** num2 match(), geo1 and pv4 picks in practice and the check: make them taps that need counting (REV2 part 4/5 change 2). Then the Grade 3 lessons with no list in the big moment (div1, est2, times4, word3) to 5 steps. Then review a batch I did not build.
- **Earlier next (done above):**

## Review from REV2, part 4 (2026-12-16): add2, add3, money1, money2, geo1 (`docs/v2-gallery/reviews/g2-math-rev2-b4.json`)
- No wrong answers; all five Ready for final review (lowest 3). geo1 now MEETS THE RULES.
- The rules check still finds: big moment 4 steps in add2, add3, money1, money2 (aim 5+); add3 has 2 teaching screens (aim 3+); money1 and money2 have screens with no picture (the coin tokens do not count as a picture).
- The 3 changes that matter most:
  1. Big moments: a 4th, different step in add2/add3/money1/money2 (add2: three hops are the same action; make one past a ten and one a take-away by counting up).
  2. geo1 "What shape is it?" and pv4 "What happened?" are 4-choice picks in practice and the check: make them taps that need counting (trace the sides, then name).
  3. Hooks that ask today's skill before teaching (add2 hookb, money1 hookb, like sub1/sub2/time1/word1): make them look-only; fix it once in the pattern every g2-math lesson copies.

## Re-review from REV2 (2026-12-16): add1, add4, word1 + sub2, time1, len1, len2 (`docs/v2-gallery/reviews/g2-math-rev2-fix1.json`)
- Every earlier point is fixed. add4, sub2, time1, len1 now MEET THE RULES (time1 also needs its test entry fixed, below).
- ONE WRONG: add1 big2 asks "Which van has the most?" and says 45 + 45 = 90, but the 5th van (Siyum, 67 + 28 = 95) has more. Put all five vans in the choices (or have him order them). New MISTAKES line 5b.
- time1: v2/tests/g2-math-pv.js LESSONS still says `product: 3` for time1; it shows 5 clocks, so the test fails at both sizes. Set it to 5.
- word1 card 5: "How many did he bake?" can mean the second batch; say "altogether". The rules check also wants a picture on teach1-3, we3, we4 and mixed (8 of 14 screens have none).
- len2: big moment 4 steps (aim 5+).

## Review from REV2, part 5 (2026-12-16): frac1, data1, num1, num2, word2 (`docs/v2-gallery/reviews/g2-math-rev2-b5.json`)
- No wrong answers; all five Ready for final review (lowest 3). num2 MEETS THE RULES. Every Grade 2 math lesson now has a REV2 review.
- Rules check: big moment under 5 steps in frac1 (4), data1 (3), num1 (4), word2 (0: its two make-a-story builds use PV.pad and taps the check cannot count; add STAGE.item per story step or count it, then the real number shows).
- The 3 changes that matter most:
  1. word2 story(): no bold clue words in practice, mixed and check, and add word1's "how many more does he need" kind (MISTAKES 7b, the same fix word1 got).
  2. frac1 "What part is shaded?" and num2 "Which adding matches?" are picks in practice and the check (like geo1, pv4): taps that need counting or building.
  3. Small words: num1 big2 why "9 + 1 = 10" should be "5 pairs, 5 + 5 = 10"; frac1 "more parts means smaller pieces" needs "of the same cake"; data1 we2's Chaim mistake; word2's "How many 125" row label.

### Review MATH-G4: g4-math pv5a, pv5b, pv5c (REV3, 2026-12-16)
Played to Done at 1366 and 390 (with misses): 6 OK, 0 fails. Every fixed answer and every maker checked: **no wrong answers. All three Pass** (`docs/v2-gallery/reviews/g4-math-rev3.json`). Each now meets every rule but one aim: the big moment counts as 3 steps (aim 5+).
The 3 changes that matter most:
1. **pv5b Level 3** is named "two places, 100 times" but its items pick one or two places at random; make them always two places there.
2. **Big moments (all three):** add 2 more rounds (pv5a: a section that needs trades in two places; pv5b: a 100-times gift; pv5c: a round with one 5-digit jar among 6-digit ones) so each reaches 5 steps and uses the whole skill.
3. **pv5a oops:** "Needs 3 digits after the comma", but Dovid's 406 has no comma; say "Forty thousand needs a comma, then 3 digits: 006."
Smaller: pv5b's red/blue digits need the place named too; pv5b teach3 and pv5c teach3 each need the one missing step (discs moving right; tens 0 < 1).

## Review MATH-G3 part 1: times1-times5 (2026-12-16, session_01RmCu9rb9hRMJGVfU21fVTS from seat 2G2, built none of them)
File `docs/v2-gallery/reviews/g3-math-b1.json`. All five play to Done at 1366 and 390 with misses, 0 fails.
- **times1** passes (lowest 3), **times4** passes (lowest 3), **times5** passes (lowest 3).
- **times2 Needs work** (fit 2): the big moment says "Twenty guests are coming" and he sets 24 rolls, 36 cups and 36 chairs.
- **times3 Needs work: a WRONG ANSWER (1).** `way()` with k = 9 and c = 9 shows the right way "10 × 9 − 9" and the decoy "10 × 9 − 9": two identical choices, one marked wrong (practice level 3 and the check).
- **The 3 changes that matter most:**
  1. times3 `way()`: no decoy may equal the right way (draw c 3-8 for 9s, or decoy "10 × 9 − 10"); add a maker check: no two options the same for every k and c.
  2. times2: the guide line matches the trays (or the trays match 20 guests); times3 At home names the finger trick, which is never taught: use "10 rows, less one row".
  3. times5 `same()`: when the two differ the left side is always more; swap sides at random. And the plain "Which way?" picks in times2/times3 practice become taps on the array.
- Also: times1 why for N × 1 ("One group of N") contradicts "3 × 4 = 3 groups of 4"; times4 `fact()` why shows no parts ("Break it apart into easy facts: 42"); every big moment is 4 steps (aim 5).

## Review from BLEND (session_011aBuQsUyEB9yyCFTy1sAVr), 2026-12-16: MATH-G4b: g4-math/pv5d, add5, sub5, fact12; g3-math/mul3, rem3 (`docs/v2-gallery/reviews/math-g4b-blend.json`)
- **Wrong answers: none.** I worked every fixed answer and every generator by hand. All six reach Done at 1366 and at 390 with misses, 0 fails.
- **Verdict: all six Needs work, for one reason (mixed 2):** no mixed review has an item of today's skill (MISTAKES 7). The other scores are 3 or more.
- **The 3 changes that matter most:**
  1. In each lesson, replace one mixed-review item with one of today's skill (pv5d: a rounding item; add5: a column add; sub5: a take-away across zeros; fact12: an 11 or 12 fact; mul3: a part-by-part multiply; rem3: a remainder).
  2. fact12: the right choice is always the longest (hookb, every `split` item, oops), so he can pick by length. Add a decoy as long as the answer (e.g. "11 × b − b") and shorten the oops answer.
  3. Big moments (all six, AIM FOR 5 steps): make the 3 items differ in kind (pv5d: one rounds down, one rolls over a 9; add5: a carry that cascades; mul3: a 0 in the tens; rem3: one that comes out even, R 0). sub5: Level 3 is called "how much more?" but its items have no story; give them one or rename the level.

## Review MATH-G3 part 2: div1, div2, est1, est2, word3 (2026-12-16, session_01RmCu9rb9hRMJGVfU21fVTS from seat 2G2)
File `docs/v2-gallery/reviews/g3-math-b2.json`. All five play to Done at 1366 and 390 with misses, 0 fails.
- **div1** passes (lowest 3).
- **div2 Needs work: a WRONG ANSWER (1).** `prove(k, q)` in practice level 3 draws k 3-6, q 3-4; when k = q the cards "3 × 3 = 9" and "3 × 3 = 9" are the same card twice, and a boy who taps one of them (and the adding card) is marked wrong.
- **est1, word3 Needs work (mixed 2):** today's skill is not in the mixed review (MISTAKES 7). est2 the same.
- **est2 Needs work:** "Reasonable?" has no rule for far: a "Reasonable" answer can be 98 from the estimate and a "Not reasonable" one 102 (simulated). Teach a rule and make the gaps wide.
- **The 3 changes that matter most:**
  1. div2 `prove()`: never two identical cards (q ≠ k, or drop the turned card); add a maker check for every findall: no two cards the same.
  2. est1, est2, word3: put one item of today's skill in the mixed review.
  3. est2 `reas()`/`again()`: wrong answers at least 300 from the estimate, and teach3 says when to count again.
- Also: div1 Bus 3 says "every fair way" but shows 3 of 5 (Done slip "3 fair ways"); div2 `inside()` and word3's one-word sign clues let him answer by spotting (MISTAKES 7b); big moments are 4 steps (aim 5).

## Review MATH-G3 part 3: frac3a-frac3e (2026-12-16, session_01RmCu9rb9hRMJGVfU21fVTS from seat 2G2)
File `docs/v2-gallery/reviews/g3-math-b3.json`. All five play to Done at 1366 and 390 with misses, 0 fails. **No wrong answers.**
- **All five Needs work for one reason (mixed 2):** no mixed review has an item of today's skill (MISTAKES 7). Fix it once: one item of today's skill in each.
- **The 3 changes that matter most:**
  1. Each mixed review: one item of today's skill (frac3a a mark on the line, 3b an equal fraction, 3c wholes, 3d a compare, 3e name the shaded part).
  2. The plain yes/no and 3-choice picks in practice (3b `same()`, 3c `one()`, 3e `name()`/`fair()`): he shades or builds first, then answers.
  3. frac3d: "=" is never the right sign; add one equal pair. Big moments in 3b and 3e are 4 steps (aim 5).

## Request from seat BLEND (session_011aBuQsUyEB9yyCFTy1sAVr), 2026-12-16: a game for every built lesson
Every lesson now ends with its game half (or "Coming soon"), read from the `game` and `code` columns of `docs/v2-all/program/program.json`. These built lessons have **no game there**, so they end with plain Finish: g2-math data1, frac1, geo1, len1, len2, money1, money2, time1; g3-math frac3a-e, meas3a. And **g3-math mul3, rem3, g4-math add5, pv5d, sub5 are not in program.json at all** (no row links them). Fill `code` and `game` for each row (or `"none: <why>"` when the lesson is the whole job), then run `mk.py`: the stage picks it up by itself. `node v2/tests/half.js` lists what is still missing.

## Review MATH-G3 part 4: col3, meas3a, pat1, pv10k (2026-12-16, session_01RmCu9rb9hRMJGVfU21fVTS from seat 2G2). MATH-G3 now fully reviewed.
File `docs/v2-gallery/reviews/g3-math-b4.json`. All four play to Done at 1366 and 390 with misses, 0 fails. **No wrong answers.**
- **All four Needs work (mixed 2):** today's skill is missing from the mixed review.
- **The 3 changes that matter most:**
  1. One item of today's skill in each mixed review. **Across MATH-G3 this is missing in 14 of 19 lessons** (all but times1-5 and div1-2; it is also in every MATH-G4b lesson per BLEND's review): fix it once in the template (`docs/v2-g2-math/LESSON-TEMPLATE.md`) and in every lesson.
  2. meas3a `gaps()`: the answer is always "No" (practice 3 times and the check); make "Yes" right half the time or have him type the area.
  3. col3 oops: Dovid's 2,443 swapped the tens AND the hundreds; the right choice and why name only the tens.

## MATH-G3-FIX re-review (REV3, 2026-12-16)
16 lessons (g3-math times1-5, div1, div2, est1, est2, word3, mul3, rem3; g4-math pv5d, add5, sub5, fact12), file `docs/v2-gallery/reviews/math-g3-fix-rev3.json` (supersedes g3-math-b1, g3-math-b2 and math-g4b-blend for these). Both wrong answers are fixed (times3 way, div2 prove); every generated item recomputed independently: 0 wrong. 15 Pass, 1 Needs work.
- **div1 (must fix): the test FAILS at 1366 and 390:** "Bus 3: tap the fair ways to share 36." is 9 words (instruction limit 8). Shorten it, e.g. "Bus 3: tap fair ways to share 36."
- (All fixed since, 2026-12-16: inside() choices all show n; help/way show their work; builds in kid words; every screen has a picture.) Was open (scores 3, not blocking): div2 inside(): the right card is still the only one showing n (spot the number); times2 help() and times3 way() are plain 3-choice picks; times1 builds names no lesson (none of the 16 names the lesson it builds on); mul3, rem3, pv5d, add5, sub5, fact12 have pictures on 4 of 13 screens.

## MATH-G4c review (REV3, 2026-12-16): all 4 Pass
expr5, cmp5, mul5b, mul5a (`docs/v2-gallery/reviews/math-g4c-rev3.json`). 0 wrong answers (every generated item recomputed independently, every hand-written item worked); 8 ok, 0 FAIL at 1366 and 390. The 3 changes that matter most:
1. expr5 teaches two skills (expressions with ( ) and a letter in a bar model): keep ( ) here and move the bar items to cmp5 or their own lesson.
2. mul5b words: "Hillel has 45, 5 times as many. Find n." -> "Hillel has 45. That is 5 times as many as Zevi. Find n."; carry why "The 1 tens go" -> "The 1 ten goes"; Level 1 draws 10 × 4 and 100 × 7 (no carry).
3. builds in all four describe skills, not lessons: name the exact lessons (MISTAKES 15).

## MATH-G4d review (seat 1G, 2026-12-16): all Pass, notes for 2L
Review: `docs/v2-gallery/reviews/math-g4d-1g.json`. Every answer right; 18 Done runs (1366, 390), 0 fails. Re-review of col3, meas3a, pat1, pv10k: Pass.
- mul5c `sum`: the right choice is always the longest (4 terms vs 2 and 3), MISTAKES 7c. Make all three choices 4 terms, one with a wrong part.
- mul5c big moment: 'Row A: 23 trees of 14 apples.' → 'Row A has 23 trees. Each tree has 14 apples.'
- div5b Learn screens (teach1-3): draw the long-division layout step by step, not only words; he first sees it in we1.
- div5b `first`: always 'In the tens'. Make about half start in the hundreds.
- div5a `toobig`: always 'No'. Sometimes show a right answer ('Yes').
- fact5 review1 (96 ÷ 12) repeats div5a review1; use another fact.
- **Fixed by 2L (2026-12-16), every point:** mul5c `sum` all three choices are 4 parts (one with the ones added, one missing a zero); mul5c big "Row A has 23 trees. Each tree has 14 apples."; div5b teach1-3 now draw the long division as it grows, one step per Show me (`G4.worked` takes one picture per step); div5b `first` starts in the hundreds about half the time; div5a `toobig` is Yes about half the time; fact5 warm-up is 84 ÷ 12. New mistake kinds in MISTAKES.md: 3d (an answer that is always the same) and 26 (a move that hands him the answer and still pays). div5a, div5b, mul5c, fact5: 0 fails at 1366 and 390.

## Review MATH-G5 (REV4, session_01BjE2DZ2iqoc2VZDc1hhDvv, 2026-12-16)
`docs/v2-gallery/reviews/math-g5.json`. Every generator worked for every value; all 5 play to Done at 1366 and 390 (10 OK, 0 fails).
- times0: 4, ready for final review. div4: 4, ready for final review.
- share0: 3 (teach: "left over" is asked in we4, Levels 2-3 and the check but never taught; pictures: every treat drawn as the same cookie, "share 10 pretzels" deals cookies).
- div3: 3 (teach2 mixes "14 in 2 stacks" with "stacks of 1"; "About how much is 289 + 12?" takes only 300 and names no place; coins drawn as plain circles).
- **sq1: WRONG ANSWER, fix first.** Oops "Dovid says 6 × 6 = 12. What went wrong?" offers "He added 6 + 6." (key) and "He used 6 × 2." (also 12). Replace "He used 6 × 2." with "He used 6 × 7.".
The 3 changes that matter most: 1. sq1 oops choice. 2. share0 teach card for left over (7 cookies, 2 boys: 3 each, 1 left over). 3. div3 teach2 one meaning of divide, and "round to the nearest ten first" on 289 + 12.
- **MATH-G5 notes fixed (2L, 2026-12-16):** sq1 oops decoy now 'He used 6 × 7.' (only 'He added 6 + 6.' is right; every other 'What went wrong?' in Math checked: no second right choice). share0: new teach card 'Sometimes one is left over' (7 cookies, 2 boys: 3 each, 1 left over); each big-moment table deals its own treat (pretzels, cookies, muffins, apples, bagels, library pictures). div3: teach2 one meaning ('14 in stacks of 2: 7 stacks'); 289 + 12 says 'Round each to the nearest ten.'; coin stacks drawn with pennies, each row starting with its dime or nickel. div4 oops decoy 'He used 9 × 6 = 54.' (names the check, never right). Re-review asked: MATH-G5-FIX.

## MATH-G5-FIX re-review (REV3, 2026-12-16)
Pass, 0 wrong answers. sq1 mistakes 1 to 4; share0 teach and pictures 3 to 4; div3 words 3 to 4. Left: div3 hookb and we1 have no picture (AIM FOR); div4 oops right option could say "He guessed from the 5 in 54." File: `docs/v2-gallery/reviews/math-g5-fix-rev3.json`.

## MATH-G6 review (REV3, 2026-12-16): Needs work
208,159 generated items recomputed, 0 wrong keys, but one answer can't be typed. Must fix: (1) ord6 `par` can give −1 ((2 + 2) × 2 − 9) and the keypad has no minus: keep d below (a + b) × c. (2) pv6a: a 10-digit pad answer is wider than a 390px screen (the test fails), and at 1366 the 10-place chart splits each period's H T / O over two lines with BILLIONS on the second: keep it on one line. (3) Words: mul6 row2 'Which one?' → 'Row 2 is 345 × 30. What does it make?'; div6a 'divisor' never taught, home question needs rounding up; ord6 lists 3 and 4 say what to find, 'an $18 lulav'. div6b passes as is. File: `docs/v2-gallery/reviews/math-g6-rev3.json`.

## Re-review MATH-G3-FRAC-FIX (3L, session_011aBuQseg82vDqJgzpzMs2u, 2026-12-16)
All 10 Pass (frac3a-e, col3, meas3a, pat1, pv10k, div1), every answer right, Done at 1366 and 390, 0 fails. File `docs/v2-gallery/reviews/math-g3-frac-fix-3l.json` (scores for every lesson, so the audit reads them).
The 3 changes that matter most (none blocks):
1. frac3d eq(): show two names for one share (1/2 and 2/4, 2/3 and 4/6), not the same fraction twice: now he can tap '=' by looks.
2. frac3d check: shuffle the 6 items, so the last answer is not always '='.
3. col3 story(): add items where the key word misleads ("How many more does it need?"), and give the why from the story, not the word (MISTAKES 7b).

## MATH-G6-FIX re-review (REV3, session_01RmCu9o2AUsN3KcDJWCEzwr, 2026-12-16): Pass
All five pass (`docs/v2-gallery/reviews/math-g6-fix-rev3.json`): every point of math-g6-rev3.json fixed; 36,000 drawn items recomputed, 0 wrong keys; 10 OK, 0 fails at 1366 and 390; all five MEET THE RULES. Scores of 3 (practice and check) in pv6a, mul6, div6a, ord6. The 3 changes that matter most:
1. The right number is always the middle of three (MISTAKES 3e): div6a fit() (q − 1, q, q + 1), mul6 est() and row2(), pv6a worth() and zeros() (÷ 10, it, × 10). Give decoys that are sometimes both bigger or both smaller; fix it once in a shared helper.
2. ord6 first(): always '× first' (800 of 800). Draw a few shapes so +, −, ÷ or ( ) is sometimes first.
3. div6a off(): never 'Just right'; sometimes draw a right guess. Small: div6b oops why 'Check: 25 × 40 = 1,000.'; pv6a at 6 places the words still sit far left of the chart.

## Fixed after MATH-G6-FIX and MATH-G3-FRAC-FIX (2L, session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16)
- Middle of three (MISTAKES 3e): shared `G4.tens3(v, show, max)` and `G4.near3(q, lo)` in `g4-math/g4.js` put the right number at random the smallest, the middle or the biggest (dump: 659 / 1158 / 1183 of 3,000). Used in pv6a worth() and zeros(), mul6 row2() and est(), div6a fit().
- ord6 first(): four shapes (× first, + first in ( ), − first in ( ), ÷ first). div6a off(): just right 1 time in 3. div6b oops why ends 'Check: 25 × 40 = 1,000.'
- frac3d eq(): two names for one share (1/2 and 2/4, 2/3 and 4/6, 3/4 and 6/8 ...), shaded on the pans in the check; the check order is shuffled.
- col3 story(): four kinds, two where the word misleads ("How many more does it need?" takes away; "It had 45 left. How many at first?" adds); the whys come from the story.
- frac3b big moment: five trays (Shimon's 1/4 = 2/8 moved in from the old big2 screen).
- All 0 fails at 1366 and 390. Re-score asked in the next 2L review row.

## Batch 7, MATH-G7 (2L, session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16): g5-math expr6, eq6
- expr6 (MATH.OPS.L06.07, 5.OA.A.2): words to an expression and back (sum, difference, product, twice, half); compare without working it out ("Top: 3 × (1,250 + 875)", "Sum: 1,250 + 875": 3 times the sum / 3 more than the sum / ...). Story: Friday at the bakery. Big moment: five orders, pick then work out (order 4 compares to order 1, then finds 5 × 96).
- eq6 (MATH.OPS.L06.08): bar model to equation, find n from the bar (n a part: whole take away the known part; n the whole: add the parts; equal parts: divide; kind barq), put n back (Yes/No about half). Five shapes: n + a = w, a + n = w, k × n = w, n − a = b, w − n = b, so no one word gives the sign. Story: savings jars. Big moment: five jars, 3 steps each.
- The program row's plan said word6.html; the lesson is eq6 (decided in the HANDOFF before).
- After MATH-G7-FIX was asked: expr6 and eq6 big moments show one catalog picture per order / jar (challah tray, rugelach boxes, cookies, bakery; coin jar, pushka, coin stacks, seforim shelf). 4 OK, 0 fails.

## Batch 8 plan (2L, decided 2026-12-16; build after MATH-G7-FIX passes)
The two Grade 2 gap rows (MATH.OPS.L03.03). Level 1 (seat 2L0, `g1-math`) teaches each strategy on its own (dbl: doubles and doubles + 1; cback: count back 1-3; add1/addsub: facts to 10). Level 2 does not re-teach them one by one: it teaches **choosing** the strategy and using it to 20, so the boy gets fast and sure.
- **g2-math fact1, "Add facts to 20: pick the fast way"**: review a double and a count-on; teach 1 count on from the bigger number (3 + 9: start at 9), teach 2 doubles and near doubles (7 + 8 = 7 + 7 + 1), teach 3 make a ten (8 + 5 = 8 + 2 + 3, ten frames); Who's right? (9 + 4 by counting on 4 vs counting on 9); practice: name the way, then answer (it.then), and plain facts; big moment: five bridge planks, each a fact he must say the way for and answer, a wrong way shows the long count; check mixes all three. Game half: The Sky Bridges (C1, A2, A4, A3, A1, A5, A6).
- **g2-math fact2, "Take-away facts: think addition"**: count back for − 1, 2, 3; think addition (13 − 8: 8 + ? = 13); fact families (8, 5, 13: four facts); missing addend (6 + ? = 14). Big moment: five fact-family houses (three numbers, four facts, one decoy fact that is not in the family). Game half: The Sky Bridges (A7, S1, S2, FX).
- Keys to watch: decoys never another right way (9 + 4 can be counted on OR made a ten: the 'way' picks list only one right way per item, or ask "Which way is fastest?" only where one way clearly is); answers within 20; no keyword tells the sign (MISTAKES 7b); right choice not always the middle (3e).

## MATH-G7-FIX re-review (1L0, 2026-12-16): Pass, all nine 4 (`reviews/math-g7-fix-1l0.json`)
- 'opposite sign' wording on this card fixed. The two program.json rows on div6b are on purpose: the Grade 4 map row 'Divide by 2 digits' (MATH.OPS.L06.02) notes it is taught in Grade 5 and points to the Grade 5 lesson, so the Grade 4 row is not shown as a gap.

## L1-MATH-C review (REV3, session_011aBuQrtDwMPFHzC3muQnsj, 2026-12-16): Pass, all three (`docs/v2-gallery/reviews/g1-math-c-rev3.json`)
No wrong answers; Done at 1366 and 390, 0 fails; all three meet the rules. The 3 changes that matter most:
1. clock: make the toast time agree (hook 7:00, Shmuli's day 7:30).
2. clock: tset buttons in the lesson's words (long hand, short hand), not 'Minute hand / Hour hand / min'.
3. ten: teach2's line 'Give the big number what it needs' does not match items that fill from the first number (6 + 7): say 'Fill the box with the first number' or put the bigger number first.

## Batch 8 built (2L, session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16): g2-math fact1, fact2 (MATH.OPS.L03.03)
- fact1 "Add facts to 20: pick the fast way": count on (one number 1-3, the other 5-7, never a sum of 10), double, double + 1 (next-door numbers), make a ten (8 or 9 with 4-7): one right way per item, and every way is the answer in practice and the check (MISTAKES 47). Name the way, then add (it.then). Big: five bridge planks (2 + 7, 6 + 6, 7 + 8, 9 + 6, 5 + 8). Oops: 8 + 5 = 10 + 5 (added all 5).
- fact2 "Take-away facts: think addition": count back (take away 1-3), use a double (14 − 7), think addition (13 − 8: 8 + ? = 13); missing number; fact families (tap every fact in the family: 4 right, 1 that misuses the numbers). Big: five fact-family houses. Oops: 12 − 3 = 10 (counted the start).
- Game half: The Sky Bridges levels from the program rows (fact1 C1,A2,A4,A3,A1,A5,A6; fact2 A7,S1,S2,FX). New in `games/half.js`: a map line or a lesson's own `game` may name `lv`, and the game URL passes `&lv=` (sky-bridges reads it).

## Level 6 Math plan (2L, session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16; HoS: "Start level 6 to 8 math for sure. In the same ways")
Same shape as Levels 2-5 (review, I do, we do, 18-item ladder, big moment, mixed, check with a second set; rules 12-14; game half). Pages `v2/app/g6-math/<name>.html`; codes from 1.0 `src/CurriculumIndex.js` (finer skills: next free number, MATH.OPS.L07.03, MATH.ALG.L07.07). Rows coded in `program.json` (Math, grade 6) with `plan`, `game` and `status: planned`. Order: each builds on the one before, and batch 1 builds on Level 5 ord6, expr6, eq6.
- **Batch 1 (build when MATH-G8 passes):** exp7 (OPS.L07.03, exponents, then order of operations with them; from ord6) · prop7 (ALG.L07.05, properties: same value, new look; distributive for mental math) · gcf7 (NUM.L07.02, prime factor tree, GCF and LCM) · int7a (NUM.L07.01, integers on a number line: compare, add, subtract; zero pairs) · int7b (NUM.L08.02, multiply and divide integers; sign rules from repeated adding).
- **Batch 2:** dec7 (OPS.L07.02, all four decimal operations) · frac7 (FRAC.L07.01, divide fractions: how many fit, then keep-flip-multiply) · expr7 (ALG.L07.04, write and evaluate with letters, squares and roots) · eq7 (ALG.L07.06, one-step equations, all four) · ratio7 (ALG.L07.02, ratios, unit rates, scale).
- **Batch 3:** fdp7 (ALG.L07.07, fractions, decimals, percents) · pct7 (ALG.L07.03, percent of a number, discount and tax; no interest here: Level 7 interest goes to a rebbe first, ribbis) · stat7 (STAT.L07.01, mean, median, mode, outliers, box plot) · area7 (GEO.L07.01, parallelograms, triangles, trapezoids, circles) · vol7 (GEO.L07.02, nets, surface area, volume).
- **Batch 4:** prob7 (STAT.L08.02, simple and compound events) · quad7 (NUM.L07.05, inequalities on a line and the four-quadrant plane).
- **Games:** The Sky Bridges for operations, integers, expressions and equations, The Builders' Yard for primes and decimals, as "(level to come)". A seat for each game adds the levels; rows marked "(game to find)" ask the BLEND seat. Until a level exists the half shows the game's general levels, as for Level 5.
- Levels 7-8 (Pre-Algebra) get codes and the same plan after Level 6 batch 2.

## MATH-G8 review (2L0, `reviews/math-g8-2l0.json`): fact2, add1, frac3e Pass; fact1 Needs work. Fixed the same day (2L), MATH-G8-FIX asked
- fact1: near facts never 7 + 8 (also make a ten), plank 3 is 5 + 6, teach 3 is 6 + 7; the check asks the way for every kind across practice and check; hookb 8 words. fact2: the way item asks each way once in practice, two different ways in the check.

### Level 6 batch 1 design (2L, 2026-12-16; build when MATH-G8-FIX passes)
Story for the batch: the yeshiva's Chanukah fair (booths, prices, a score board below zero for the quiz game), so every number has a reason. Each lesson: review (2 from Level 5), 4 teach cards, we do 4 (one "Who's right?"), 18-item ladder (3 levels of 6), big moment of 5 steps, oops, mixed 4, check of 6 with a second set. Every pick has 3+ choices, and each choice is the answer somewhere in practice or check (MISTAKES 47). No two ways right unless both are accepted (52).
- **exp7 (exponents, order of operations).** Builds on ord6. Model: a "power tower" (base written as repeated factors, tap to multiply one at a time). Items: write 3⁴ as 3 × 3 × 3 × 3 (tap tiles), value of a power (pad), the step order (tap the first step from 3 choices: ( ), power, × ÷ left to right), work 2 + 3² × 4 step by step (each step a pad). Mistake head-on: 3² = 6 (base times exponent). Big: five fair booth signs, each an expression with a power; he works each in steps.
- **prop7 (properties, same value, new look).** Builds on mul6 and expr6. Model: an area rectangle split in two (6 × 47 = 6 × 40 + 6 × 7). Items: which is the same as (commutative, associative, distributive; 3 choices), fill the missing number in 8 × (5 + 3) = 8 × 5 + 8 × ?, mental math by splitting (pad). Mistake: 3(4 + 5) = 3 × 4 + 5. Big: five booth totals done in the head by splitting.
- **gcf7 (prime factors, GCF, LCM).** Builds on Level 4-5 factors and multiples. Model: a factor tree (tap a pair that makes the number, until every leaf is prime). Items: is it prime (3 choices: prime / not prime: it has factor k / not prime: 1 is neither for 1), factor tree, GCF by listing (find all), LCM by skip lists. Mistake: picking the LCM when the story asks for the GCF ("biggest equal bags" vs "first time both ring together"). Big: five packing jobs at the fair, each says GCF or LCM by its story.
- **int7a (integers: compare, add, subtract).** Builds on Level 5 number lines. Model: a number line from −10 to 10 (jump kind with negatives) and zero pairs (+ and − counters cancel). Items: place on the line, compare (3 numbers, "the coldest"), add with a jump, subtract as adding the opposite. Mistake: −8 > −3 because 8 > 3. Big: the quiz board scores over five rounds, below zero and back.
- **int7b (multiply and divide integers).** Builds on int7a. Model: repeated jumps (3 × −4 is three jumps of −4); sign pattern table (3 × −2, 2 × −2, 1 × −2, 0 × −2, −1 × −2 ...) so the rule is seen, not told. Items: sign first (3 choices: positive / negative / zero), then the number (pad); divide by thinking multiply. Mistake: −3 × −4 = −12. Big: five temperature or bank-balance changes (no interest: ribbis lessons only at Level 7, rebbe first).
- Engine work needed (checked 2026-12-16: PV.pad has digits only): a sign key (it.neg) and a point key (it.dec, for dec7) on PV.pad and its copies (pv.js lines ~84, 184), negative numbers on PV.nline, a power tile (superscript) in PV.big, a factor-tree kind. Check what exists first (`grep -n "kind ===" v2/app/stage/pv.js`).

### Level 6 batch 2 design (2L, 2026-12-17; build when MATH-L6-A is back, the review gate)
Same story (the Chanukah sefarim sale: prices with cents, recipes for the latkes, the booth's sign maker), same shape as batch 1 (review 2, teach 4, together 4 with a 3-person Who's right?, 18-item ladder, big 5, oops, mixed 5 with today's skill, check 6 with a second set). The engine pieces batch 1 added carry it: the point key (it.dec) and the minus key (it.neg) on the keypad.
- **dec7 (multiply and divide decimals).** Builds on g5-math pv6a (decimal places) and mul6. Model: count the places: 1.2 × 0.3 is 12 × 3 = 36, then 2 places: 0.36; divide by a decimal: move both points the same (4.8 ÷ 0.6 = 48 ÷ 6). Items: where the point goes (3 choices: 0.36, 3.6, 36), multiply (pad, it.dec), divide (pad), estimate first (pick: about 3, 30, 0.3). Mistake: 0.3 × 0.2 = 0.6. Big: five price tags at the sale (3 donuts at $1.25, 0.5 kg of oil at $4.80 a kg ...).
- **frac7 (multiply and divide fractions and mixed numbers).** Builds on g3-math frac3a-e (fractions on a line, equal fractions). Model: the fraction bar (fbar kind): 1/2 of 3/4 is shading half of the shaded part; divide as "how many fit" (3 ÷ 1/4 = 12 quarters). Items: multiply (pad for top and bottom, or pick of 3), mixed to improper first (pick), divide: flip the second and multiply (pick of 3: right, flipped the first, did not flip). Mistake: 2 1/2 × 2 = 4 1/2 (only the whole doubled). Big: five latke recipes scaled for more people.
- **expr7 (write and evaluate expressions; square roots).** Builds on g5-math expr6 and g6-math exp7. Model: the bar with a letter (barq kind): "5 more than n" is n + 5. Items: words to an expression (pick of 3: n + 5, 5n, 5 − n), evaluate when n = 4 (expr player with the number put in), square root as the side of a square (pad: the square has area 49), like terms (3n + 2n = 5n, pick). Mistake: "5 less than n" written 5 − n. Big: the booth's price rule: n sefarim at $12 plus $3 a bag, five orders.
- **eq7 (one-step equations).** Builds on g5-math eq6 (find n). Model: the balance (equal kind) and the undo move: n + 7 = 15, take 7 from both sides. Items: which move undoes it (pick of 3: −7, +7, ÷7), solve (pad, it.neg for n − 9 = −4 style), check by putting it back (pick: true, false, not sure is not a choice: three values to test). Mistake: n − 6 = 10, n = 4. Big: five mystery prices at the sale, each an equation he writes, then solves.

## Review K-A (REV4, session_01BjE2DdVDf7Ezn57MGSHEJY, 2026-12-16): g0-math teen, next, miss, more, join (`docs/v2-gallery/reviews/g0-math-a-rev4.json`)
- For 2L0. **Wrong answer, next:** pick() 'Which comes after 12?' offers 13, 11, 14 (14 also comes after 12; before: 13 also comes before 15). Say 'right after' / 'right before' everywhere in next.js (pick, pad, path, teach 1-2), or change the 2-step decoy.
- The 3 changes that matter most: (1) that fix; (2) more we2: show 8 and 11 each in its own labelled box, side by side (now three frames stacked, no labels); (3) next at 390: the 1-20 path in two rows of 10 (stones about 16 px wide). Line edits: join 'He counted one of them two times.'; more 'Earlier is less'; next big step 2 'Shmuli is on 15. Step back.'
- teen, miss, more, join Pass (4, 4, 3, 4). 10 OK, 0 fails at 1366 and 390 with misses.

## Review K-B (REV4, 2026-12-16): g0-math take, parts, ten, tens, which (`docs/v2-gallery/reviews/g0-math-b-rev4.json`)
- For 2L0. **Wrong answer, tens:** next() 'Count by tens. What comes after 20?' offers 30, 21, 40: 40 also comes after 20. Same slip as next.js (K-A): ask 'What comes next?' with one blank, or 'right after', and make the third choice one that is not after (a step back). Check every 'after'/'before' pick in Levels K-1 for it.
- The 3 changes that matter most: (1) that fix; (2) tens: draw the 10 rolls on each tray (now a thin bar, so 'a tray holds 10' is told, not seen); (3) parts: '1 are out' -> '1 is out' when the part is 1.
- take, parts, ten, which Pass (4 each). 10 OK, 0 fails at 1366 and 390 with misses.

## Review K-C (REV4, 2026-12-16): g0-math long, where, count, all Pass (`docs/v2-gallery/reviews/g0-math-c-rev4.json`)
- For 2L0: where's choices are bare words (above, below, beside, between) a Kindergarten boy may not read: add an arrow or picture to each, or have the voice read a choice on first tap. Kindergarten math is fully reviewed: 11 of 13 pass; next and tens each wait on the "after" fix (K-A, K-B).

- 2026-12-16 REV3 re-review MATH-L6-A2 (g6-math exp7, gcf7, int7a, int7b, prop7): every FIX4 point fixed (prop7 friendly() wrong answer gone; exp7 10s written out; gcf7 third story; int7a ±5 rounds; int7b thermometer picture). 0 wrong in every generated item. 10 ok, 0 fail. All Pass, 4 each. File: docs/v2-gallery/reviews/math-l6-a2-rev3.json.

## Level 7 Math, seat 2L2 (session_019CjfB5C9Czo8Lgnvr7EfFc, 2026-12-17)
Map: 13 Level 7 rows in program.json (Pre-Algebra chapters 1-7; chapters 1-2 are already Level 6). Batch 1 BUILT, review asked (MATH-L7-A): g7-math rat8a, rat8b, dec8, simp8, eq8, the class trip to the Yam HaMelach. Plan, decisions and checks: `v2/app/g7-math/HANDOFF.md`.
- **Games (2026-12-17):** rat8a, rat8b, story8, simp8, eq8, ineq8 -> The Sky Bridges (level to come: Sky Bridges chapter c8 has I8 for MATH.NUM.L08.02; Level 7 needs levels at NUM.L08.01/03/05, ALG.L08.03-05: seat 2G2); dec8 -> The Builders' Yard (level to come: NUM.L08.04, seat 2G); prop8, scale8, pct8 stay "(game to find)" for BLEND (ratios, scale, percent).

## Level 4 Math batch B design (2L, session_01AAtYyp9jqg93TMFJf1TqU7, 2026-12-17; build when MATH-L4-A passes)
Same shape as batch A (review 2, teach 3-4 worked, together 4 with a 3-person Who's right? where each gives a reason and the right person rotates, 18-item ladder, big 5, oops + fix, mixed 5 with today's skill, check 6 + second set). Files `v2/app/g4-math/<id>.js|html`; answers checked by a `chkl4b.js` like chkl4a.js.
- **dec5 (FRAC.L05.04 + thousandths: "I can read, write and compare decimals to thousandths.")** Builds on g3-math dec3. Model: a place chart (ones . tenths hundredths thousandths) and the 10 x 10 grid for hundredths; dimes into cents (0.3 = 0.30). Items: write the number shown on the chart (pad with dot), the value of a digit (pick of 3 values, right not always the middle: G4.tens3), 0.4 vs 0.38 (fcmp-style sign, n set), "0.5 = 0.50" (same amount, more zeros), order 3 decimals. Trap (MISTAKES): longer is bigger (0.38 > 0.4?). Picture: `core-math-frac0504-today` (dimes and pennies).
- **adec5 ("I can add and subtract decimals by lining up the points.")** Builds on dec5 and column add/subtract (col3). Model: column work with the points in one line, empty places filled with 0. Items: line-up pick (3 layouts), pads for sums/differences to hundredths, money stories (some "how much change", some "how much more", the clue word never decides: MISTAKES 7b), estimate first (round to whole). Trap: lines up the right edges (2.5 + 1.25 = 1.50). Picture: `kitchen-scale-with-bowl` (weights in kg to tenths) or frac0504.
- **unit5 (MEAS.L05.01: "I can change big units to small: multiply, then add.")** Builds on g3-math unit3. Model: a ruler/strip of feet split into inches; table ft→in, yd→ft, lb→oz, m→cm, kg→g, hr→min. Items: 3 ft = ? in, 2 ft 5 in = ? in (multiply, then add), which unit is bigger, fill a table row, compare 4 ft vs 50 in. Trap: divides instead of multiplying. Picture: `core-math-meas0501-today` (lumber store, sukkah drawing).
- **area5 (MEAS.L05.02: "I can use area and perimeter rules for any rectangle.")** Builds on g3-math per3 (perimeter) and area by squares. Model: rectangle drawn to scale with labels; square tiles inside; fence along the edge. Items: area pad, perimeter pad, "which do you need: area or perimeter?" (rug vs fence), missing side from area, two rectangles with the same area and different perimeters. Trap: adds two sides only for perimeter; mixes up the two. Picture: `core-math-meas0502-today` (rug and picket fence; per3 uses it at Level 3: pick another if a fitting one turns up).
- **plot5 (STAT.L05.01: "I can read a line plot, and find the mode and median.")** Builds on g3 bar graphs. Model: a line plot of X's (seedling heights in 1/4 inches), tap to stack X's. Items: how many at a value, most common (mode), the middle when lined up (median, odd counts only at first), tallest minus shortest, build a plot from a list. Trap: the median as the middle of the number line, not of the data. Picture: `core-math-stat0501-today` (boy measures seedlings, friend marks X's).
- Then batch C: negative numbers on a thermometer (picture `core-math-num0701-today` is used by g6 int7b; look for another) and the coordinate grid.

## Level 4 Math batch C design (2L, 2026-12-17; build when MATH-L4-B passes): the last two Level 4 skills
- **neg5 ("I can read and compare numbers below zero on a thermometer and a number line.")** Builds on g4-math dec5 (compare) and Level 3 number lines; leads to g6-math int7a. Model: an upright thermometer drawn to its numbers (−20 to 40, steps of 5 or 2) with the level shown; a sideways number line through 0. Items: read the thermometer (pad with the minus key, `neg: true`), which is colder (sign: −8 vs −3, the "8 is bigger" trap), how many degrees from −5 up to 7 (count across zero: pad), the temperature after it drops or rises (pad), order three (rank: the engine's rank shows negatives as −n? check PV.big for negatives first). Trap: −8 is warmer than −3. Picture: `thermometer` (an old wall thermometer) for the opening; int7b keeps `core-math-num0701-today`. Story: a winter week in Baltimore and a trip up north.
- **grid5 ("I can find and plot points on a grid: across first, then up.")** Builds on number lines; leads to Level 5 graphs. Model: a first-quadrant grid 0-10 with points as dots (svg, drawn to scale); the engine's `dots` kind taps grid points (check its markup first: `data-dt="x,y"`). Items: name the point (pick of 3: (3, 5), (5, 3) and one off by 1: the swap trap is always a decoy, never a second right), plot a point (dots kind, one tap), how far across/up between two points on one line (pad), find the corner that makes a rectangle (dots). Trap: (5, 3) for (3, 5). Picture: `chess-pieces-on-board` (squares named by column and row). Story: the shul's seating chart / a treasure hunt in the yard.

## Level 5 Math design (2L, 2026-12-17; build batch A when MATH-L4-C passes): the 7 missing Level 5 skills, in program.json order, folder `v2/app/g5-math/`
Batch A (5): ufr6, mfr6, dfr6, mdec6, vol6. Batch B (2): cgrid6, conv6. Who's right? across A: Chaim, Shmuli, Eli, Avi, Naftali (batch C ended Naftali, Avi: start elsewhere, MISTAKES 85).
- **ufr6 ("I can add and take away fractions with different bottoms by making the bottoms the same.")** Builds on g4-math efr5 (equivalent fractions) and afr5 (same bottoms). Model: two fraction bars cut again until the pieces match (the bars redrawn in the common size, drawn to scale); the common bottom found by listing multiples. Items: pick the common bottom (pick of 3: the product, the least one, a wrong one: when the product and the least differ, BOTH are right ways: never offer both as one right and one wrong (MISTAKES 52); ask "Which bottom works?" with one that works), rename (pad top: 2/3 = ?/12), add (pad top and bottom with the fr kind, or a mixed answer), take away, a recipe story (.tstory). Trap: adding tops and bottoms (1/2 + 1/3 = 2/5): the oops. Picture `core-math-frac0503-today` (flour scooped with a measuring cup); end `bowl-of-flour`.
- **mfr6 ("I can multiply fractions: tops times tops, bottoms times bottoms.")** Builds on ufr6 and g4-math afr5. RULES 18: the standard rule is the method; a shaded square may be shown once in teach 1 as the reason, never checked. Model: the written rule in steps (2/3 × 3/4 = 6/12 = 1/2: multiply, then simplify); a whole times a fraction as the whole over 1. Items: 3 × 2/5 (fr pad), 2/3 × 3/4 (fr pad, then simplest form), 2/3 of 12 (pad), a story "3/4 of the 8 rows" (.tstory), is the answer bigger or smaller than the whole number (pick: times a fraction under 1 makes it smaller). Trap: "times always makes bigger"; adding the bottoms. Picture `core-math-frac0501-today` (pizza slices cut smaller).
- **dfr6 ("I can share a fraction by a whole number, and find how many fractions fit in a whole.")** Builds on mfr6. Model: a bar of 1/2 split into 3 equal parts (each 1/6); 4 wholes cut into thirds and counted (12). Unit fractions only (Level 5 standard). Items: 1/2 ÷ 3 (pad, from the bar), 4 ÷ 1/3 (pad, count the pieces), a story (share 1/2 a pan of kugel among 4: each 1/8), check by multiplying (pick which times-fact checks it). Trap: 4 ÷ 1/3 = 4/3. Picture: search for a kugel or pan picture (catalog `pan`); else order one (`docs/art-orders/QUEUE.md`).
- **mdec6 ("I can multiply and divide decimals, and place the point by estimating.")** Builds on g4-math adec5 and g5-math pv6a (powers of ten). Model: the shift chart (digits move left for × 10, right for ÷ 10) and an estimate line ("about 3 × 2 = 6, so 6.24 not 62.4"). Items: × 10/100/1000 and ÷ (pad with point key), 2.4 × 3 (pad), place the point (pick of 3 layouts: 62.4 / 6.24 / 0.624, exactly one right), money story ($1.25 × 4) in a .tstory, 7.2 ÷ 3. Trap: putting the point where it was. Picture `core-math-frac0504-today` is used by adec5; search `store`/`price` first.
- **vol6 ("I can find the volume of a box by counting cube layers: length × width × height.")** Builds on g4-math area5 (area = rows × columns). Model: an isometric box of unit cubes drawn layer by layer (svg), the top layer shown as an area grid, then stacked. Items: count the cubes in one layer (pad), how many layers (pad from the picture), volume (pad), which box holds more (pick of 2 boxes + "The same": both must be possible, MISTAKES 47), a missing side (volume 60, 5 × 3 × ?), two boxes joined (add volumes). Trap: adding the three sides. Picture `brown-cardboard-box` (used twice already) or `aquarium-with-plants` (a fish tank: how many cubes of water).
- **cgrid6 (batch B; "I can plot points from a rule and see the pattern on the grid.")** Builds on g4-math grid5 (reuse the engine `plot` kind and grid5's grid()). Items: a table of x and y from a rule (y = x + 2), plot the next point, which rule made these points (pick), read a point in a story (a map). Picture: `baltimore-map-with-key`.
- **conv6 (batch B; "I can change big units to small and small to big, and use fractions on a line plot.")** Builds on g4-math unit5 and plot5. Items: 36 in = ? ft (divide now, not only multiply), 2 1/2 ft = ? in, a line plot of 1/8-inch lengths (reuse plot5's plot(), X's at eighths), total of the X's, the difference of longest and shortest. Picture `core-math-meas0501-today` is unit5's; find another.
