# L-23 HANDOFF (MATH-FINISH seat L-23: Grades 2 and 3 math lessons to "Teach, practice, deepen")

Session: session_019CjfB7V7iMvuKUk3MgxuAE, lock `claude/claim-math-finish-L-23`, work branch `claude/charming-tesla-0uh6a0`, merged into `claude/v2-all` after each step.

## Done
- 2026-12-20: seat claimed (STATUS.md section F).
- **g2-math/fact1 rebuilt to the new bar** (I can add facts to 20). World of the unit (fact1, fact2) = The Sky Bridges' own: two broken bridges, top and bottom, 10 planks each; he lays planks from the cart (scene kind with op). Watch me / Together x3 (8 + 5 fill the top bridge; 6 + 7 bottom bridge under the top, they match, 1 more; 3 + 9 start with the 9), short try of 6, check of 6 (5 on the scene + "Eli says 8 + 5 = 15. What went wrong?"), own `reteach` (hops on the number line: to 10 first, then the rest). No "fast way" anywhere. `mistakes.js`: 0 found. g2-math-pv: 0 fails at 1366 and 390 (entry now minPaid 10, product 0).
- Engine (shared, small): `PV.scenePieces` a slot `[x, y, piece]` may name its piece (two matching rows = a double); `it.pname` names the pieces for screen readers; `pile.half: 'left'|'right'` shows one cell of a two-cell sheet (the plank cart `game-sky-cart`).
- Picture order **L23-FACTS** (3 pictures: empty two-bridge scene, blue plank, gold plank) written in `docs/art-orders/L23-FACTS.md` and emailed 2026-12-20. Stand-ins now: `game-sky-open-2`, `game-plank-2-flat`, `game-plank-flat`. **fact1 and fact2 are "waiting for art" until it arrives.** When it arrives: put the files in art/ with catalog rows, set SCENE.pic and PLANKS in fact1.js / fact2.js, re-place the slot rows (A/B arrays) on the two ropes, look at 1366 and 390.

- **g2-math/fact2 rebuilt** (I can take away facts to 20) on the same bridges: Watch me 14 − 6 (take the 4 on the bottom bridge, 10 left, 2 more), Together; Watch me 13 − 9 (start with 9, put up to 13, he put 4), Together; short try (take, put up to it, add fact to take-away fact, wind story); check (5 scene + "Dovid says 14 − 6 = 12. What went wrong?"); own reteach (hops back to 10, hops up). Test entry minPaid 9, product 0.
- Both: `mistakes.js` 0 found; audit.py meets every rule; off `mistakes-baseline.json`; G2FAILB=1 run plays the reteach to Done at 1366 and 390 (0 fails).

- Fresh review `docs/v2-gallery/reviews/l23-g2-facts-fresh.json`: round 1 (fact1, fact2) failed (a wrong answer, words, feel); round 2 (fact1, fact2, num1): fact1 close, fact2/num1 still had must-fix items. **All round-2 must-fix items are now fixed** (2026-12-20, third pass): no fact twice in a check set (`uniq`), planks off the stump, the keypad comes with its own question (engine: on padUp the line becomes `it.qsay`), num1 choices even length and plainly true/false, eggs shown on its What went wrong (`it.keepScene`), counts capped at 15, Watch me + Together for "look at the ones" and counting by 2s (the OE game level uses both).
- **g2-math/num1** (odd and even: eggs in a two-row tray) and **g2-math/num2** (arrays: apples in rows, then columns) rebuilt on Zeidy's farm stand; stand-in scene `g1-harvest-market-bg` (painted) until order **L23-FARM** (sent 2026-12-20) arrives; eggs and apples are `kabc-pic-egg`, `kabc-pic-apple`.
- Engine additions (pv.js): slot piece index, `pname`, `pile.half`, `upTo` (count up shows the total), `fromEnd` (take the last one), `keepScene` (a follow-up keeps the pieces; NOT `keep`, which means "do not shuffle"), qsay on the keypad, the number line keeps its start for a hop of 9. Test robot: takes `.pv-pc.tap:not(.gone)`.

- **Round 3 of the fresh review: fact1 and fact2 PASS** (no score below 3, no wrong answer). num1's two must-fix items and num2's wrong answer, answer leak and repeats are all fixed.
- **g2-math/times0** (equal groups of 2, 5 and 10: apples into baskets, one tap puts a basket) and **g2-math/share0** (fair shares: deal apples into bags, or fill bags of q) are rebuilt on the farm stand. Engine: `it.step`/`it.gname` put a whole group per tap; `it.quietLine`; `.pv-slot.pv-ring` outlines. Merged with another seat's `hideCount` in the same lines.
- num1, num2, times0, share0: `mistakes.js` finds 0; all are off the baseline; G2FAILB=1 reaches Done at 1366 and 390 (0 fails); audit is ok except the review score for num2, which waits for round 4.

- **Round 4 review:** num1 and num2 PASS (lowest score 3, no wrong answer). Their small must-fix items are now fixed: lines of 8 words or fewer, num2's column line hidden, a distinct decoy. times0 failed: its reteach only hopped by 1, a wrong answer. That is fixed with the engine option `nline it.step` (hops of 2), and there is no more g = c. share0 failed: its answer showed before he worked. It is rebuilt with its own act (it.draw): he deals into the bags himself, bags appear only as he fills them, the uneven bags show in What went wrong, and the reteach is hops of q.

- **Grade 2 groups unit DONE (fresh review, rounds 5-7):** num1, num2, times0 and share0 each have no wrong answer and lowest score 3 (pictures, stand-ins), with feel and pair 4+ (times0's pair was 3 only because of the game). Scores are in `docs/v2-gallery/reviews/l23-g2-groups-fresh.json`, where audit.py reads them; the rounds are in `l23-g2-facts-fresh.json`. audit.py: all four meet every rule. share0's check gives each item its own fact (FACTS shuffled).
- Sky Bridges E1: I changed it, then reverted it the same day. MATH-FINISH-PROMPT says The Sky Bridges "stays as it is (done). No new work on it beyond keeping its tests green."

- **Grade 3 times-and-divide unit rebuilt (2026-12-21)** on Tzvi Hirsch's bakery tray (`v2/app/g3-math/tray3.js`, shared by all 10): times1 (×10, ×5, ×2, ×1, ×0), times2 (×3, ×4, ×6 split rows), times3 (×7, ×8 split; ×9 = 10 rows take 1), times4 (break apart, turn around), times5 (×10 bags), div1 (share on plates, rows of the same), div2 (count up, the times question), div3 (÷10, ÷5 rows; ÷2, ÷1 plates; the four facts), div4 (÷9: count up by 9s, start at 90 and take rows away), sq1 (squares, one more row). Each: 1b shape, its own reteach, `mistakes.js` 0 found, off the baseline, G2FAILB=1 reaches Done at 1366 and 390 (0 fails). Engine: `T3.act` modes times/div/fix with split, part, partFirst, timesLine, start; `T3.share`; `T3.showRows`; pv.js `it.keepDraw` (a follow-up item redraws the rows). Pictures: stand-ins until L45-BAKE arrives ("waiting for art").

- **Grade 3 times-and-divide unit and pat1 DONE (2026-12-21):** fresh review `docs/v2-gallery/reviews/l23-g3-times-fresh.json` rounds 1-3: times1-5, div1-4, sq1, pat1 have feel 4, pair 4, no wrong answer, lowest 3 (stand-in art only); audit meets every rule. Waiting for art L45-BAKE.
- Grade 2 art swapped in (2026-12-21): g2-farm-stand-wide, g2-farm-basket, g2-farm-bag, g2-sky-plank-blue/gold (catalog rows updated); pieces moved onto the counter. L23-FACTS-1 (the two-bridge scene) was not brought in (no kippah on three males): redo order L23-FACTS-1b emailed 2026-12-21.

- **Area and perimeter DONE (2026-12-21):** meas3a and per3 on the sukkah floor (`floor3.js`). Fresh review `docs/v2-gallery/reviews/l23-g3-area-fresh.json` round 2: feel 4, pair 4, no wrong answer, lowest 3 (stand-in art). Decided: meas3a opens NO game (Sky Bridges AR mixes area and perimeter, so it opens after per3); so meas3a is a full lesson (2 warm-ups, 4 Togethers, oops, 12 practice, big moment "the sukkahs on the street" with 5 slips, mixed review). Test entry meas3a 27/5. Audit ok. Waiting for art L23-SUKKAH.
- **time3 rebuilt (2026-12-21)** on the tower clock (to the minute, minutes later, how long; oops 4:10 - 3:50). Robot ok, mistakes 0, audit ok, off the baseline. Fresh review not yet done.
- **unit3 rebuilt (2026-12-21)** in the kiddush kitchen (`u3.js`: every big unit a bar that opens into its small units). Big to small (open each bar, count on), small to big (lay bars until the amount, Done), compare, oops 3 feet = 30 inches. Game Cable Car U1, U2. Robot ok at 1366/390, mistakes 0, audit ok, off the baseline (test entry 9/0). Art order L23-UNITS emailed 2026-12-21. Fresh review not yet done.

## Next step (exact)
1. Fresh review of time3 and unit3 together -> `docs/v2-gallery/reviews/l23-g3-time-units-fresh.json`; fix its mustFix, audit, merge.
2. Then the yard, bakery and market units of Grades 2-3 (one world each, art kit ordered per unit).
3. Swap in art when it arrives: L45-BAKE (tray3), L23-SUKKAH (floor3), L23-UNITS (u3), L23-FACTS-1b.

## Open problems
- times0 pair 3 comes from the game, not the lesson: Sky Bridges E1 shows "a × b" with 1-6 groups, while times0 teaches 2-5 baskets in words. The Sky Bridges is closed to new work (MATH-FINISH-PROMPT), so this waits for whoever may change it. HOS QUESTION: may E1 change to "3 groups of 5" with 2-5 groups, to match the lesson?
- Engine (not mine to change alone): the "10 in a row! +$1.00" toast covers the What went wrong? question; in reteach `pairs` the counter left alone is the same colour as a pair; the "How many hops?" keypad hides the number line just hopped.
- Pictures: fact1/fact2 and num1/num2/times0/share0 are "waiting for art" (L23-FACTS, L23-FARM).
- `g1-math/frev` (L-K1's) fails its own g2-math-pv entry (minPaid 21, product 5; it now pays 9, shows 0): the entry was not updated when frev was reshaped. Told in STATUS, for L-K1.

## How to run the checks
- One lesson in the robot: a runner that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)` with `G2ONLY=fact1` (`G2SHOTS=<dir>` saves every screen; `G2FAILB=1` fails sets A and B to play the reteach path).
- `node docs/v2-all/program/mistakes.js g2-math/fact1 g2-math/fact2`
