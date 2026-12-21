# L-K1 HANDOFF (math finish prompt, seat L-K1: K and Grade 1 math lessons to the new bar)

Session: session_01XZmJ1f9wT8uuWy1pRr3bZT · lock `claude/claim-math-finish-L-K1` · work branch `claude/trusting-dirac-kn4cfh`, merged into `claude/v2-all` after every step.

## Done
- Seat claimed (2026-12-20).
- **Unit 1, Grade 1 facts (opens The Sky Bridges), all on the new bar:** `g1-math/cback` (stepping stones 1-20 = the number line), `add1` (apples into two trays of 10), `addsub` (pumpkins: he may put OR take, the sign decides), `dbl` (Eli's and Shmuli's pear trays), `miss` (fill the grape places; check leaves the empty places), `ten` (fill the pumpkin crate, add the rest); `frev` was the model. Each: today, warm-up, watch me + together x2, short try of 6, check with Eli's usual mistake, its own `reteach` (another way: the stones or apples). mistakes.js 0 for all; baseline lines removed; audit ok; plays to Done at 1366 and 390 incl. the reteach path (G2FAILB=1).
- Shared world file `v2/app/g1-math/yard.js` (stones, hop, slip, watch, trays, pieces, `Y.again` for reteach screen names).
- Engine (small, backward-compatible, `v2/app/stage/pv.js`): `it.underHtml` (html under the scene pieces: the trays) and `it.qleave` (the check keeps the empty places showing, for the missing number).
- Test rows for frev, cback, add1, addsub, dbl, miss, ten: minPaid 9, product 0 (the short shape). When merging, the long LESSONS line in `v2/tests/g2-math-pv.js` conflicts often: take theirs and re-apply these rows.
- Picture order G1-YARD (8 pictures) written in `docs/art-orders/G1-YARD.md` and emailed 2026-12-20.
- Fresh review 1 of unit 1 (`docs/v2-gallery/reviews/l-k1-unit1-rev1.json`): add1 and dbl pass; cback, addsub, miss, ten failed on pair / one answer line / feel. Fixed all 6 must-fixes: cback now also teaches count on (its game level C1 is "Count on and back") and the apple reteach line; addsub opens Sky Bridges `lv: 'S1,C1'` (C1 mixes + and −); ten opens `lv: 'A3,A5'`; miss hides the running count (`it.hideCount` in pv.js) and its reteach keeps the stones while he types. Review 2 of those four (`l-k1-unit1-rev2.json`): all pass, no must-fix. **Unit 1 is DONE** (all 7 lessons pass a fresh review; feel and pair 4+). miss now names `lv: 'A7'`.

## Next step
- K on the picnic world (`v2/app/g0-math/kworld.js`) DONE: look5, say10, count10, num05, num610, order10, more10, parts5, parts, which, next, sort, kreview (review docs/v2-gallery/reviews/l-k1-kcount-rev1.json: 9 passed; every must-fix fixed and re-tested, 14/14 OK) and count, join, take, teen, ten, tens (built after the review; not yet reviewed). Each: G2FAILB 1366+390 OK, mistakes 0, row minPaid 9 product 0, baseline line removed. Acts in kworld: look, count (o.two), give (o.start, o.ten, o.empty, o.added, o.wide, o.by), more, hop (path 1-10/11-20), gap (o.alone hides other numbers), order, part, split, sort, odd, teen, tens. Picture order K-PICNIC emailed. NEXT: long, where (Market Street game), miss, more (no game: full practice), then a fresh review of count/join/take/teen/ten/tens/long/where/miss/more, then the other Grade 1 strands.
- Market Street unit (`v2/app/g1-math/mworld.js`) DONE: K long, where; G1 meas, coins, shp, graph, clock. Fresh review `docs/v2-gallery/reviews/l-k1-market-rev1.json` (count, join, take, teen, ten, tens, long, where, meas, coins, shp, graph): 4 passed; EVERY must-fix fixed and re-tested 2026-12-21 (11 lessons, OKS 22, mistakes 0). clock was built after the review: not yet reviewed.
- Builders' Yard unit (`v2/app/g1-math/bworld.js`: beams of 10 blocks and blocks, the number on the yard's chalkboard; acts build, read, fill, more, pick, sign, change, join, three, story) DONE: count20, tens1, tens2, tens3, tens4, pv1, addt, cmp, tenml, takt, add3n, story. Each: G2FAILB 1366+390 OK, mistakes 0, row minPaid 9 product 0, baseline line removed. Not yet reviewed.
- eqs (Builders' Yard: two planks and an = sign, B.eq; Sky Bridges) and half (the bakery counter, bake-counter-wide + bake-cake-top: cut, box, find, bigger, count; fold reteach; Bakery B1) DONE 2026-12-21: G2FAILB 1366+390 OK, mistakes 0. mistakes.js now reads only the lesson's own file (it was also reading ../games/half.js because of the same name).
- NEXT: when the running fresh review of clock + the 12 yard lessons lands (docs/v2-gallery/reviews/l-k1-yard-rev1.json), fix its must-fixes; then one fresh review of eqs + half. K miss and more have no game: they keep the full shape.
- Merge rule learned the hard way: never sed the baseline with rows.txt (its slashes are escaped); use the scratch helper bl.py (json load, drop the rebuilt lessons, write one entry per line) or `sed -i '/"g1-math\/x"/d'` for one line.

## Decisions
- HoS 2026-12-20 (in chat): examples need not be Jewish or themed; regular, everyday things (apples, ducks, stars) are fine when easier or better. The K counting world (kworld.js) is a picnic on blankets in the treehouse village.
- One world for unit 1: the sukkah yard (`g1-sukkah-yard-bg`), each lesson a different act in it (frev keeps its chain on the sukkah wall).
- A lesson's own act is `it.draw` + `it.auto` (drawn: 1) on `#pvspots`; its "watch me" is a small local demo; `L.reteach` names its screens `teach9` / `we9` (the test robot reads the screen name).
- The check shows the one "what to tap" line too (an instruction, not a hint).

## Open problems
- Unit 1 small suggestions left (review 2): stones 28px at 390 and 10/11 on different rows (a snake layout would help); addsub's sign demo shows only +; the grape basket stops at the right count; C1 stops at 15, A5 has only 8 and 9. Stand-in art until G1-YARD arrives. Phone 390: stones about 30px to tap (Chromebook is fine).

## Checks
- `node docs/v2-all/program/mistakes.js <pages>` · `python3 docs/v2-all/program/audit.py` · `G2FAILB=1 node v2/tests/g2-math-pv.js` · look at 1366x768 and 390x844
