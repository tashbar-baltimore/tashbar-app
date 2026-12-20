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

## Next step (exact)
3. Round 3 of the fresh review (fact1, fact2, num1, num2; same reviewer may continue, it did not write them). Earlier text: Fresh review (a helper that did not write them) of fact1 + fact2, with "feel" and "pair" (lesson then Sky Bridges levels); save in `docs/v2-gallery/reviews/`. This is also the "fresh review of g2-math fact1 and fact2" the prompt asks for first: decided to rebuild them first (they still failed S1 and W1, so a review of the old version would be thrown away; save credits).
4. Then the other Sky Bridges units of Grades 2-3: g2 times0, share0, num1, num2; g3 times1-5, div1-4, sq1, pat1, unit3, per3, meas3a, time3.

## Open problems
- Engine (not mine to change alone): the "10 in a row! +$1.00" toast covers the What went wrong? question; in reteach `pairs` the counter left alone is the same colour as a pair; the "How many hops?" keypad hides the number line just hopped.
- Pictures: fact1/fact2 and num1/num2 are "waiting for art" (L23-FACTS, L23-FARM).
- `g1-math/frev` (L-K1's) fails its own g2-math-pv entry (minPaid 21, product 5; it now pays 9, shows 0): the entry was not updated when frev was reshaped. Told in STATUS, for L-K1.

## How to run the checks
- One lesson in the robot: a runner that launches chromium and calls `require('v2/tests/g2-math-pv.js')(browser)` with `G2ONLY=fact1` (`G2SHOTS=<dir>` saves every screen; `G2FAILB=1` fails sets A and B to play the reteach path).
- `node docs/v2-all/program/mistakes.js g2-math/fact1 g2-math/fact2`
