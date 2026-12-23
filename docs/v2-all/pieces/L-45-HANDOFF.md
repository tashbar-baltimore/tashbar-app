# L-45 HANDOFF: Grades 4-5 math lessons to "Teach, practice, deepen"

Seat L-45 of `docs/v2-all/MATH-FINISH-PROMPT.md`. Lock `claude/claim-math-finish-L-45`. Work branch `claude/festive-heisenberg-l8m6fv`, merged into `claude/v2-all` after every step.

## Done
- 2026-12-20: seat claimed (lock branch + STATUS.md section F line).
- 2026-12-20: **unit 1 (Grade 4 times, Sky Bridges): g4-math/fact12 DONE on the new shape** (today, warm-up, watch me / together x3, short try 6, check 6 with Eli's missing row, own `L.reteach` = the split tray 70 + 14). Scene: bake-counter-wide + a plain helper tray, rolls = kabc-pic-bun, pile = px-bun. mistakes.js 0; audit meets; play test 1366 + 390 + G2FAILB pass; looked at teach1, we2, practice at 1366 and we2 at 390. Test entry now minPaid 9, product 0.
- 2026-12-20: **g4-math/fact5 DONE on the new shape**: he picks how many rows, the rolls snap into equal rows, leftovers glow orange; acts for every factor pair, "is k a factor", prime or composite, multiples (rows of k with totals); check has Elis missed 1 × 24; own reteach = times facts in order until the numbers meet. mistakes.js 0, audit meets, play test both sizes x2 + G2FAILB pass.
- 2026-12-20: **g4-math/cmp5 DONE on the new shape**: two lanes (Tzvi, Abba) of real kugel pans; times as many = put same-size boxes, the smaller amount = share into k boxes one round at a time, "how many times" = boxes until the total, "more or times" = single pans or whole boxes; check has Eli reading 4 more as 4 times; own reteach = numbers in the boxes. mistakes.js 0, audit meets, play test + G2FAILB pass.
- 2026-12-20: fresh review `docs/v2-gallery/reviews/l45-g4-times-fresh.json`: 0 wrong answers; feel 3 (fact12, cmp5), pair 3 (fact5, cmp5), words 2 (fact5, cmp5). Fixes 1-14 applied (commit 41e194763). **Re-review `l45-g4-times-fresh2.json`: 0 wrong answers, feel 4 on all three, no score below 3**; fact12 pair 4; fact5 and cmp5 pair 3 (game levels, see OPEN). Re-review fix 1 (cmp5 accepts v + k single pans) applied; audit: all three meet every rule.
- 2026-12-20: picture order L45-BAKE (3: top-down baking sheet scene, roll from above, open box) written in `docs/art-orders/L45-BAKE.md` and emailed.

## Lessons in this seat (43)
- `v2/app/g4-math/`: add5 adec5 afr5 ang5 area5 cmp5 dec5 div5a div5b efr5 expr5 fact12 fact5 grid5 mix5 mul5a mul5b mul5c neg5 plot5 pv5a pv5b pv5c pv5d shp5 sub5 unit5 word5
- `v2/app/g5-math/`: cgrid6 conv6 dfr6 div6a div6b eq6 expr6 mdec6 mfr6 mul6 (+ the rest of the folder)

## Exact next step
1. Unit 1 (fact12, fact5, cmp5) is built and reviewed. Left on it: re-review fix 2 (fact5 factor item: make Yes/No a conclusion, e.g. ask how many are left over first); the OPEN items below.
2. Fresh review of the unit (fact12, fact5, cmp5) with feel and pair 4+, saved in docs/v2-gallery/reviews/l45-unit1.json.
3. Then the other Sky Bridges units: measurement (area5, unit5), data (plot5), neg5, ang5. Then units whose action game exists (G-SKI takes the Builders' Yard lessons: pv5a-d, add5, sub5, mul5a-c, div5a-b, word5, expr5, g5 mul6 div6a/b ord6 expr6 eq6 pv6a).
4. When L45-BAKE arrives (Art Inbox, issue #1489): swap the scene to g4-bake-sheet-top and the roll to g4-bake-roll-top, add catalog rows.

## Units (my grouping)
- G4 times (Sky): fact12, fact5, cmp5. G4 measure (Sky): area5, unit5. G4 data/neg/angles (Sky): plot5, neg5, ang5.
- G4 whole numbers (Yard -> G-SKI): pv5a pv5b pv5c pv5d add5 sub5 mul5a mul5b mul5c div5a div5b word5 expr5.
- G4 fractions/decimals (Bakery/Harbour -> G-WATER): efr5 mix5 afr5 dec5 adec5. G4 shapes/grid (-> G-MOTO): shp5 grid5.
- G5: mul6 div6a div6b ord6 expr6 eq6 pv6a (G-SKI); dfr6 mfr6 ufr6 mdec6 (G-WATER); vol6 cgrid6 conv6 (G-MOTO).

## Checks
- `node docs/v2-all/program/mistakes.js <pages>` (S1, W1, flags to 0; lower the baseline only)
- `python3 docs/v2-all/program/audit.py`
- `G2FAILB=1 node v2/tests/g2-math-pv.js` (reteach path)
- Look at 1366x768 and 390x844; fresh reviewer scores the unit (feel and pair 4+), saved in `docs/v2-gallery/reviews/`.

## Decisions / open problems
- Decision: one world for the unit (Tzvi Hirsch's bakery, the Bakery game's cast); the tray is a plain helper panel over bake-counter-wide until L45-BAKE arrives; real pieces from art/ (kabc-pic-bun, px-bun, bake-kugel-pan).
- Decision: a "more than" build in cmp5 is Tzvi's box plus single pans, so Abba's lane always holds all his pans (review fix 1).
- OPEN (pair 3): Sky Bridges FP only drills the missing factor; TA only "a times as many as b". fact5 (every pair, prime, multiples) and cmp5 (share, how many times, more vs times) need new levels. Sky Bridges is closed to new work (MATH-FINISH-PROMPT 1.2), so this needs a game seat (or F-LOOP / the HoS) to add levels; until then pair stays 3 and these two lessons are not "done".
- OPEN (engine): the "10 in a row +$1.00" toast covers the check question (review fix 15) - shared pv.js/stage, not changed here.
- OPEN (art): rolls and pans are small at 390 until L45-BAKE (review fix 16).
- Do not post RULES KEPT for these until the re-review has no score under 3 and feel/pair 4+.

## 2026-12-21 14:40 UTC: P3/P4 (Grade 4 part) by session_018i8rBufPMNMpzCDEAbRbME (L-45 quiet since 2026-12-20 18:05)
- M3e fixed once, in the shared maker helper `G4.near(n, by)` (`v2/app/g4-math/g4.js`): the two wrong numbers sit below, around or above the right one, so the right one is sometimes the smallest, the middle or the largest. Used by add5 `est` (steps of 10,000), mul5a `size` and mul5b estimate (a place too big or small).
- M7c fixed: div5b (the "ones" decoy and the oops decoy are longer), dec5 (the oops decoy longer; the 150° angle decoys Acute / Straight / Obtuse), pv5b ("1,000 times" and "They are the same" decoys; the oops decoy longer).
- M7 fixed: pv5a and pv5c mixed reviews each get one fresh question of today's skill (`I.worth()`, `I.sign()`).
- pv5a we2 ("Who's right?" on 305,060) was wider than a phone (already so before this pass): its long number words get smaller type on that page only. Shared cause for the stage owner: `.card b` in `v2/app/stage/pv.css` is 44px/34px, sized for short answers; a who card with words overflows at 390.
- Baseline: the M3e/M7c/M7 counts are gone from those 8 lessons; cmp5, fact12, fact5 are off the list (0 found). Every one still has S1 (no scene): that is L-45's unit-by-unit work.
- Tests: `node docs/v2-all/program/mistakes.js -v g4-math` (no M3e/M7c/M7); `v2/tests/mistakes.js` (the same 2 failures as before this change, both other lanes: grammar/g3-70 M7c, Level 2 words not taught); the G2 player (`v2/tests/g2-math-pv.js` with G2ONLY=the 8 lessons) reaches Done at 1366 and 390 with misses, 0 fails.
- Still needs: a fresh review of these 8 lessons (answers and words), and their scenes (S1).
- 15:20: fresh review `docs/v2-gallery/reviews/l45-g4-p3p4-fresh.json` (commit fd85d57af): 0 wrong answers in 400 draws of every changed maker, no must-fix, nothing wider than the screen. Its should-fixes done: dec5 "1 tenth" (not "1 tenths"); div5b's oops decoy is "He should not start in the hundreds." (the old one matched what his answer already did); the right choice is sometimes the longest again in div5b and pv5b (short and long decoys drawn at random), so "never the longest" is not a trick; the G4.near comment says pages shuffle choices. Play test of dec5, div5b, pv5b: Done at 1366 and 390 with misses, 0 fails.
- Left (old wording, for L-45): div5b "In the hundreds: 9 fits in 4" reads oddly as a wrong choice; pv5c's right choice is never the longest (not changed in this pass).

- **2026-12-22, G-SKY (game seat) took the Sky Bridges pair-3 items here:** times0 → E1 2-5 groups in words; area5 → AA; cmp5 → new T5; fact5 → new F5; plot5 → PL out of order; ang5 → AN either order (55c05dbd4, `v2/app/games/sky-bridges/HANDOFF.md`). Re-score pair 3.
