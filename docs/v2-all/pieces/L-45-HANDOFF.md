# L-45 HANDOFF: Grades 4-5 math lessons to "Teach, practice, deepen"

Seat L-45 of `docs/v2-all/MATH-FINISH-PROMPT.md`. Lock `claude/claim-math-finish-L-45`. Work branch `claude/festive-heisenberg-l8m6fv`, merged into `claude/v2-all` after every step.

## Done
- 2026-12-20: seat claimed (lock branch + STATUS.md section F line).
- 2026-12-20: **unit 1 (Grade 4 times, Sky Bridges): g4-math/fact12 DONE on the new shape** (today, warm-up, watch me / together x3, short try 6, check 6 with Eli's missing row, own `L.reteach` = the split tray 70 + 14). Scene: bake-counter-wide + a plain helper tray, rolls = kabc-pic-bun, pile = px-bun. mistakes.js 0; audit meets; play test 1366 + 390 + G2FAILB pass; looked at teach1, we2, practice at 1366 and we2 at 390. Test entry now minPaid 9, product 0.
- 2026-12-20: **g4-math/fact5 DONE on the new shape**: he picks how many rows, the rolls snap into equal rows, leftovers glow orange; acts for every factor pair, "is k a factor", prime or composite, multiples (rows of k with totals); check has Elis missed 1 × 24; own reteach = times facts in order until the numbers meet. mistakes.js 0, audit meets, play test both sizes x2 + G2FAILB pass.
- 2026-12-20: **g4-math/cmp5 DONE on the new shape**: two lanes (Tzvi, Abba) of real kugel pans; times as many = put same-size boxes, the smaller amount = share into k boxes one round at a time, "how many times" = boxes until the total, "more or times" = single pans or whole boxes; check has Eli reading 4 more as 4 times; own reteach = numbers in the boxes. mistakes.js 0, audit meets, play test + G2FAILB pass.
- 2026-12-20: picture order L45-BAKE (3: top-down baking sheet scene, roll from above, open box) written in `docs/art-orders/L45-BAKE.md` and emailed.

## Lessons in this seat (43)
- `v2/app/g4-math/`: add5 adec5 afr5 ang5 area5 cmp5 dec5 div5a div5b efr5 expr5 fact12 fact5 grid5 mix5 mul5a mul5b mul5c neg5 plot5 pv5a pv5b pv5c pv5d shp5 sub5 unit5 word5
- `v2/app/g5-math/`: cgrid6 conv6 dfr6 div6a div6b eq6 expr6 mdec6 mfr6 mul6 (+ the rest of the folder)

## Exact next step
1. (unit 1 built: fact12, fact5, cmp5)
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
- none yet
