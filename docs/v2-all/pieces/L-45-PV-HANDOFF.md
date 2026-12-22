# HANDOFF: seat L-45-PV (Grade 4 place value: g4-math/pv5a, pv5b, pv5c, pv5d)

Owner: session_01BjtXCU9FTcXa3q6z37jCsb, lock `claude/claim-math-finish-L-45-pv`, work branch `claude/relaxed-hawking-abwv0n`, merged into `claude/v2-all` after each step.
Spec: `docs/v2-all/MATH-FINISH-PROMPT.md` section 4 (lesson shape 1b of `docs/TEACH-PRACTICE-DEEPEN.md`).

## The unit's world (decided)
- `v2/app/g4-math/fund5.js` (F5): the new shul's building fund board, drawn on the delivered picture `core-math-pv0501-today` (the shul going up, the fund board beside it). Money is counted with discs, one column per place ($100,000 to $1). What the student lays, moves or compares on the board IS the number, so the scene is `work: true` (nothing grows by itself).
- Why discs drawn in code: they are the math tool (like a place chart), the same discs as the stage's `discs` kind; the scene itself is the delivered picture. No new picture order needed.
- Acts: `F5.make` (lay discs from words or digits), `F5.tap` (tap a place), `F5.move` (pv5b: tap each place, its discs go one place left/right into the row below), `F5.write` (keypad, board stays), `F5.demo` (Watch me on the board).

## Done
- pv5a rebuilt in the 1b shape: today, warm-up (5,081 on the board), Watch me read (352,416: two groups, say "thousand"), Together (put 271,438), Watch me write (two hundred six thousand, forty: empty places get 0), Together (forty thousand, six), short try of 6 (4 acts), check of 6 (4 acts, incl. the zeros-dropped mistake), own reteach (two group cards). Game half stays The Builders' Yard via half.js.
- `mistakes.js -v g4-math/pv5a`: 0 found. `G2ONLY=g4-math/pv5a` play (v2/tests/g2-math-pv.js, entry now minPaid 9, product 0 like fact12): Done at 1366 and 390, G2FAILB reteach path plays. Looked at 1366 and 390.

- pv5b rebuilt the same way: Watch me 10 times (243 → 2,430, discs one place left), Together 352; Watch me ÷ 10 (4,500 → 450), Together 7,300; short try 6 (5 acts), check 6 (4 acts, incl. 10 × 305 written 3,500); the same digit in two places (10 or 100 times); own reteach (a two-row place chart). mistakes 0; Done at 1366 and 390, reteach path plays.

- pv5c rebuilt: F5.cmp (two classes' rows; he taps the first place that is different, then the sign). Watch me more digits (98,450 vs 102,300), Together 210,400 vs 89,750; Watch me same digits (352,418 vs 357,094), Together 641,280 vs 614,920; short try 6 (all acts), check 6 (all acts, incl. "9 beats 1"); own reteach (line them up on the right). mistakes 0; Done at 1366 and 390.

- pv5d rebuilt: Watch me round 347,812 to the nearest ten thousand on the board (look one place right; up; zeros), Together put 263,450 rounded; Watch me a 9 (196,700 → 200,000, 10 ten thousands trade), Together 49,620 on the number line; short try 6 (5 acts), check 6 (5 acts, incl. rounding down by looking at the place itself); own reteach (halfway). mistakes 0; Done at 1366 and 390.
- All four: a fresh review is running (docs/v2-gallery/reviews/l45-pv-fresh.json).

## Exact next step
1. (done) pv5b.
2. (done) pv5c, pv5d.
3. Change their test entries to minPaid 9, product 0; mistakes.js; play 1366/390; a fresh review of the unit (feel and pair 4+) saved in docs/v2-gallery/reviews/l45-pv.json.

## Checks
- `node docs/v2-all/program/mistakes.js -v g4-math/pv5a g4-math/pv5b g4-math/pv5c g4-math/pv5d`
- Play: a script calling `require('v2/tests/g2-math-pv.js')(browser)` with `G2ONLY=g4-math/pv5a` (add `G2FAILB=1` for the reteach, `G2SHOTS=<dir>` for pictures).

## Next job: L-45-WE (word5, expr5), same session
- word5 BUILT 2026-12-21: on the trip picture (core-math-ops0505-today) he taps the waiting line to fill one van (bag, team, row) at a time, sees the full ones and the left over, then answers what the story asks (one more / only full / the left over). Boys = Midbar Dash cast cells (dash-act-*-3, waving), rolls = kabc-pic-bun. Watch me 27 boys / 6 a van = 5 vans; Watch me 45 rolls / 7 a bag = 6 full, 3 left; short try 6 and check 6 all acts (check has "4 vans" for the boys left at home); own reteach (count by the van size). mistakes 0, Done at 1366 and 390.
- DONE: expr5 rebuilt on the toy store picture (receipt act: tap the sign to do first, write what it makes); own reteach (two small questions). mistakes 0; Done at 1366 and 390; reteach path plays.
- DONE: pv5 fresh review (l45-pv-fresh.json) must-fixes: pv5c check gives no help; pv5a count row (pick a place, then how many); donor -> Zeidy; worth never a 1.
- DONE: word5 + expr5 fresh review (l45-we-fresh.json), its 4 must-fixes (incl. yard/help.js X1 kinds 4-5 with ( )).
- NEXT (should-fixes, none blocking): see both review files. Then the pv5 should-fixes: Yard M2 ÷10 items, commas in Look again, a number line in the pv5d reteach.
