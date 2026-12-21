# L-45 HANDOFF: Grades 4-5 math lessons to "Teach, practice, deepen"

Seat L-45 of `docs/v2-all/MATH-FINISH-PROMPT.md`. Lock `claude/claim-math-finish-L-45`. Work branch `claude/festive-heisenberg-l8m6fv`, merged into `claude/v2-all` after every step.

## Done
- 2026-12-20: seat claimed (lock branch + STATUS.md section F line).
- 2026-12-20: **unit 1 (Grade 4 times, Sky Bridges): g4-math/fact12 DONE on the new shape** (today, warm-up, watch me / together x3, short try 6, check 6 with Eli's missing row, own `L.reteach` = the split tray 70 + 14). Scene: bake-counter-wide + a plain helper tray, rolls = kabc-pic-bun, pile = px-bun. mistakes.js 0; audit meets; play test 1366 + 390 + G2FAILB pass; looked at teach1, we2, practice at 1366 and we2 at 390. Test entry now minPaid 9, product 0.
- 2026-12-20: **g4-math/fact5 DONE on the new shape**: he picks how many rows, the rolls snap into equal rows, leftovers glow orange; acts for every factor pair, "is k a factor", prime or composite, multiples (rows of k with totals); check has Elis missed 1 × 24; own reteach = times facts in order until the numbers meet. mistakes.js 0, audit meets, play test both sizes x2 + G2FAILB pass.
- 2026-12-20: **g4-math/cmp5 DONE on the new shape**: two lanes (Tzvi, Abba) of real kugel pans; times as many = put same-size boxes, the smaller amount = share into k boxes one round at a time, "how many times" = boxes until the total, "more or times" = single pans or whole boxes; check has Eli reading 4 more as 4 times; own reteach = numbers in the boxes. mistakes.js 0, audit meets, play test + G2FAILB pass.
- 2026-12-20: fresh review `docs/v2-gallery/reviews/l45-g4-times-fresh.json`: 0 wrong answers; feel 3 (fact12, cmp5), pair 3 (fact5, cmp5), words 2 (fact5, cmp5). Fixes 1-14 applied (commit 41e194763). **Re-review `l45-g4-times-fresh2.json`: 0 wrong answers, feel 4 on all three, no score below 3**; fact12 pair 4; fact5 and cmp5 pair 3 (game levels, see OPEN). Re-review fix 1 (cmp5 accepts v + k single pans) applied; audit: all three meet every rule.
- 2026-12-20: picture order L45-BAKE (3: top-down baking sheet scene, roll from above, open box) written in `docs/art-orders/L45-BAKE.md` and emailed.

- 2026-12-21: **taken over by session_019CjfB3ShzTC9mC3EAbLWVX** (quiet since 12-20 18:05), branch `claude/relaxed-maxwell-l9rba4`, unit 1 only (the P3/P4 Grade 4 fixes went to session_018i8rBufPMNMpzCDEAbRbME, board row P3-g4).
- 2026-12-21: **L45-BAKE placed** (step 4 below, DONE). The painted baking sheet (g4-bake-sheet-top) is the scene and the tray in all three; the plain cream helper panel is gone (`display:none`). fact12: the rolls are g4-bake-roll-top, one column of up to 12 rows over the parchment (x 16.5%, rows from 7% every 6.85%), rolls about 30% bigger than the two-column helper; fact5: same roll, tray box X0 15.5 W 70 Y0 6.5 H 82 (the parchment); cmp5: real open boxes (g4-bake-box-top, pans inside an inner `.kg-in` below the lid), boxes 11.5% wide so 5 boxes and the total fit the parchment, lane names on the table edge. Sums sit under the sheet (bottom), the pile top right. Catalog rows and the order file say where each is used.
- 2026-12-21: **re-review fix 2 DONE (fact5 factor item).** The line under the tray says only "4 rows of 8." (never "4 left over"); he answers "How many are left over?" (buttons 0 to k-1) from the orange rolls; a wrong count is the miss (why line), a right one opens Yes/No, so Yes/No is his conclusion.
- 2026-12-21 checks (commit on `claude/relaxed-maxwell-l9rba4`): play test 1366 + 390 with misses + G2FAILB on fact12, fact5, cmp5: 0 fails; `mistakes.js -v` 0 found on all three; audit: all three meet every rule (audit.json unchanged). Looked at teach1 (fact12, cmp5), we1 (fact5), teach3 (cmp5) at 1366, practice of all three at 390, the factor left-over step at both sizes.

- 2026-12-21: **fresh unit review `docs/v2-gallery/reviews/l45-unit1.json`** (a reviewer that did not build it, on db33c9f6f): 0 wrong answers, nothing under 3; feel 4 (all three, fact12 and cmp5 only with their MUST fixed), pair 4 / 3 / 3, words 4. MUST 1 (fact12) and MUST 2 (cmp5) both: practice printed the answer. FIXED: fact12 divide and missing-number items say "So far: 36 rolls. You need 96." (never the rows) and he decides when to stop (no stop at the total; the pad opens after the first row); cmp5 totals show only on Together screens (`tg`), practice shows "5 boxes." / "Pans left: 0." and the given side's count. SMALL fixed: cmp5 at most 5 boxes (a 6th went off the sheet), "Share one round" -> "Put 1 in each box"; fact5 prime line "Only 1 × 7 works." Re-checked: play test both sizes with misses + G2FAILB 0 fails, mistakes.js 0, looked at the practice screens at 1366.
- SMALL left from l45-unit1: fact5 "Put them in rows" is one button (only k) with nothing to decide (lay the rolls in k rows when the item opens); fact5 pairs item can be solved by tapping every row number 1-12; shared stage (pv.js, not this seat): the "10 in a row" banner covers the question at 1366, and on a phone the pad and Yes/No sit below the screen's bottom.

## Lessons in this seat (43)
- `v2/app/g4-math/`: add5 adec5 afr5 ang5 area5 cmp5 dec5 div5a div5b efr5 expr5 fact12 fact5 grid5 mix5 mul5a mul5b mul5c neg5 plot5 pv5a pv5b pv5c pv5d shp5 sub5 unit5 word5
- `v2/app/g5-math/`: cgrid6 conv6 dfr6 div6a div6b eq6 expr6 mdec6 mfr6 mul6 (+ the rest of the folder)

## Exact next step
1. Unit 1 (fact12, fact5, cmp5) is built, reviewed, re-review fix 2 done, L45-BAKE placed (2026-12-21). Left: the OPEN items below.
2. Fresh review DONE (l45-unit1.json) and its MUSTs fixed. NEXT: a short fresh re-review of the two MUST fixes on the newest commit (fact12 divide/missing practice, cmp5 big/small/build practice), saved as l45-unit1-re.json; then merge the branch into claude/v2-all.
3. Then the other Sky Bridges units: measurement (area5, unit5), data (plot5), neg5, ang5. Then units whose action game exists (G-SKI takes the Builders' Yard lessons: pv5a-d, add5, sub5, mul5a-c, div5a-b, word5, expr5, g5 mul6 div6a/b ord6 expr6 eq6 pv6a).
4. DONE 2026-12-21: L45-BAKE placed.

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
- OPEN (art): with L45-BAKE in, fact12's rolls are about 30% bigger but still small at 390 (about 7 px a roll for 12 in a row); a reviewer should say whether that is enough (review fix 16).
- Do not post RULES KEPT for these until the re-review has no score under 3 and feel/pair 4+.
