# L68-REST handoff (seat L68-REST, session_01MRZDZMb6rhpdKjXMsqWthH, branch `claude/compassionate-cannon-x23m69`, merged into `claude/v2-all`)

Taken 2026-12-22 04:50 UTC: L-68 (Math 6-8) quiet since 12-21 15:37. The 11 S1-only lessons went to S1-FIX; this seat has the rest
(regex in `monday.json` split, seat L68-REST): FIX g6 exp7 fdp7 quad7, g8 fn9 solve9 sys9 tran9; VERIFY g6 prop7 frac7 int7a int7b
expr7 eq7 ratio7 pct7 stat7 area7 vol7 prob7, g7 rat8a rat8b simp8 eq8 story8 ineq8 prop8 scale8 pct8 int8, g8 est9 rep9 pyth9 ang9 vol9 table9 data9.

## Done
- **S1 (scene rule) fixed, MISTAKES 0 found:** fn9 (jar chart: put jar x's coin stack at (x, y)); sys9 (put the bike where the lines
  cross, or on the point after set equal / swap in / add); solve9 (eq8's two-sides counter, now with x on both sides: take a box from
  both, a roll from both, rows); fdp7 (hundred grid on the picture, one tap fills up to a square, fraction parts coloured).
- exp7, quad7, tran9: their FIX lines were stale (0 found; robot reaches Done at both sizes).
- **Engine (`v2/app/stage/pv.js`, additive):** scene-grid plot takes `paths` (several solid lines); every crossing owns its whole cell
  (near taps snap; fresh review found 14 px targets at 390); `readout: true` shows "Your point: (x, y)".
- **Tool (`audit.py`):** each result stores `src`, a fingerprint of the lesson's own files, so a re-run on changed files restamps its
  pass in `passes.py` (before, a re-run with the same counts stayed stale forever). Run audit.py right after the run it reads.
- Fresh review `docs/v2-gallery/reviews/l68-rest-s1.json`: no wrong answers, none below 3, 5 must-fixes, all fixed in fde4596ae;
  re-review asked (`l68-rest-s1-rev2.json`).
- VERIFY batch: MISTAKES 0 found on all 29.

## Grade 5 (M5-FIX, taken 12-22 05:20 from L-45-G5MULDIV, quiet since 12-21 17:34)
All 10 FIX lessons now pass MISTAKES (0 found, S1 fixed), each with a real act on its scene:
pv6a place chart in the night sky (build from words; move every digit left/right for powers of ten) · mul6 two rows on the hall floor
(PV.workOn) · div6a load the vans (guess the full vans, check, fix once) + long division on the road · ord6 expression on the market
sign (expr takes it.on) · expr6 build each order from tiles on the slip; read it by making the top from bakery boxes · eq6 build the
equation from tiles; the bar on the table (barq takes it.on) · mdec6 price tag: move the point; work the digits, tap where the point
goes · vol6 crate on the building yard fills layer by layer; stack layers for a missing height (scene: g1-building-yard-bg) · cgrid6 the
rebbe's chart on the class picture (sceneGrid o.panel) · conv6 slip on the sukkah table (tap × or ÷, then write), tap the screws on the
line plot. Engine (pv.js): PV.workOn at module level and takes an element; expr and barq take it.on; sceneGrid o.panel.
M5-VERIFY ufr6 mfr6 dfr6: MISTAKES 0 found.

## Next step
Done 12-22 06:05 UTC: robot on all 13 Grade 5 lessons, 0 fails; all 13 at VERIFY (look). ufr6: the robot's wrong path asked for 25 parts
(cap 24) -> stops one short.
Fresh review 1 (docs/v2-gallery/reviews/l68-rest-g5.json): pv6a div6a vol6 pass; 7 failed. Fixed 12-22 (commits after 06:20 UTC):
- pv.js had TWO PV.workOn (a merge put a copy inside PV.ask; after any pad question every element call threw): one copy now, at module
  level, selector or element, with the 20 px rule (this hit ord6, eq6 blocker, expr6; any lesson calling workOn with an element).
- expr6 slip: canon() compares expression trees (+, × may swap); unbalanced brackets fail. Was accepting wrong orders.
- Phone: mdec6 tag fills the lower picture (gaps 24x50); conv6 slip fills the picture (X 34x23); cgrid6 grid in the card under 700 px.
- conv6 count: tap the screws of one length, then write how many eighths long end to end. mul6: practice as hall story jobs.
1. Robot on all 13 at 6abc8c0b3 (scratch playA/playB) -> merge audit + play.
2. Fresh review 2 of the 7 (writes docs/v2-gallery/reviews/l68-rest-g5-2.json) -> fix must-fixes, commit both review files.
3. Open should-fix: expr6 boxes act up to 8 taps / 6 buttons; div6a 1-digit quotients only, check gives a free retry; mdec6 L3 2 acts
   in 6; vol6/mdec6 mixed review "Flip, then multiply."; ord6 story lines 9-12 words; big-moment keypad below 768 px.

## GR6-M3C (grammar g6-4 5 9 10 13 20, claimed 06:15 UTC)
mistakes.js 0 found on all 6 on current files (fixed by a shared change elsewhere); their baseline lines removed. Next: robot on the 6.

## Open (should-fix from the review, not blocking)
fn9: dots already on the chart let him continue a row without the rule (A.table, A.term). solve9: rolls one tap at a time; panels
cover most of the bakery picture. All four: the big moment is pick-then-type, not a hands-on build. sys9: grid sits over the back wheel.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g8-math/fn9 -v` (seconds); kit: `node v2/tests/mistakes.js`
- Robot + rules count: `G2ONLY=<pages> STDAUDIT=/tmp/aud.json node <runner> $PWD/v2/tests/g2-math-pv.js` (runner: launches chromium,
  calls the module with the browser, writes its {fails, oks} JSON).
