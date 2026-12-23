# M678-S1 handoff (session_01CJTs1epcLF4T32djrnbZUq)

**What:** S-1 scene fix for the 7 Grade 6-8 math lessons that had no scene (taken from S1-FIX, quiet since about 05:00 on 2026-12-22).

## Done (2026-12-22)
Each lesson draws a board on its own picture (`PV.run({ scene: { pic, alt, work: true } })`), using the engine's
"lesson's own act" hook: `it.draw(sc, head, finish)` + `it.auto(wrong)` for the robot, `act: true, drawn: 1`; a
follow-up keypad is `it.then`, and `it.then.sceneHtml` keeps the board on the picture while he writes.
On a phone (width < 700) the board covers the whole picture so every tap is big enough.

| Lesson | Acts on the board |
|---|---|
| g6-math/dec7 | grid of 0.01 squares: mark a × b (one or two wholes), then the product; dividing by a decimal = hops on a number line |
| g6-math/gcf7 | factor tree grown with primes that go in; how many bags (GCF, shows each bag or what is left); plates and cups hop until they meet (LCM) |
| g7-math/dec8 | long division digit by digit, each remainder shown (ends, or comes back, then pick the bar); hundredths line: tap the gap a repeating fraction lands in |
| g7-math/circ8 | measure d on a ruler that does not start at 0, then around or area; roll the wheel 1 or 2 turns and tap where it lands, then exactly |
| g7-math/geo8 | tap the base (triangle of a prism lying on a rectangle, circle of a cylinder), then the volume; fill a tank layer by layer to a volume (h) |
| g8-math/root9 | make a square of N tiles; build a cube of N small cubes; tap every x with x² = p on a number line |
| g8-math/real9 | sort number cards into piles on the table (3 piles; Level 2: 2); tap every irrational / rational (findall) |

Checks: `node docs/v2-all/program/mistakes.js <7 pages>` 0 found (baseline lines off); `audit.py` meets on all 7;
robot Done at 1366 and 390 with misses on all 7 (play.json). Watch out: two lessons already had a function with the
name I first used (`tree` in gcf7, `steps` in dec8): mine are `ftree` and `dsteps`.

## Review 1 done
`m678-s1-fresh.json`: no wrong answers; 5 Fix first, all must-fixes fixed (see the commit 'fresh review fixes').

## Review 2 done
`m678-s1-fresh2.json`: no wrong answers; circ8 and geo8 must-fixes fixed (commit 978831bdb). Should-fix left: dec7 'Mark it on the board' 9 of 24; dec8 phone working lines about 10 px; root9 number-line taps about 20 px on a phone; gcf7 tree text small on a phone.

## Next step
A person looks at both sizes. Earlier plan: fresh review (a reviewer that did not build them): `docs/v2-gallery/reviews/m678-s1-fresh.json`. Fix its MUSTs and any
wrong answer, re-run mistakes.js and the robot on what changes, `ledger.js --play`, then a person looks at both sizes.

## How to run the checks
```
node docs/v2-all/program/mistakes.js -v g6-math/dec7
cd v2/tests && G2ONLY=g6-math/dec7 node <runner that prints {fails, oks}> $PWD/g2-math-pv.js
STDAUDIT=a.json STDAUDIT_FAST=1 G2ONLY=... (same) ; python3 docs/v2-all/program/audit.py a.json
node docs/v2-all/program/ledger.js --play <commit> out.txt
```

- 2026-12-23 12:21 UTC, COORD (the batch's look reviewer; built none of these): look as a boy at 1366 and 390 of `g8-math/root9` and `g8-math/real9` on v2-all 9486e31cb (robot Done both sizes, FAILS 0 OKS 4; every screen looked at). **NOT PASSED, no look records added.**
  - root9: feel 3, words 4, teach 3, game 3. **Must fix:** the cube-root Together ("How many along one edge? 27 small cubes make one big cube.") shows an EMPTY model box: no cube is drawn, so he guesses from numbers 1-7 (same blank box on the cube-root Watch me at 1366 and 390). Most other screens are the same chessboard photo beside a worksheet line; the square-of-tiles and number-line screens are good (the picture is the math there).
  - real9: feel 3, words 4, teach 4, game 3. The three piles (whole / rational, not whole / irrational) are a real model; but 14 of 19 screens are the same tape-measure photo beside a worksheet line ("Show me"), the photo never changes or grows, and the hook's table (5/2) and slant (√2) are never measured on the picture. **Must fix:** put the numbers on the measuring scene (mark 5/2 and √2 on the table and the tile), and let the piles fill on the scene as he sorts.
  - Owner: M678-S1 seat or a free builder under the 2-hour rule; then a fresh look (not the fixer).

- 2026-12-23 12:58 UTC, COORD as a free builder (two-hour rule; COORD now cannot look at root9): the cube-root model is no longer empty before he taps. The box shows the N small cubes loose in rows ("27 small cubes"); his tap builds the cube from them, as before. Robot root9 1366 + 390 FAILS 0, MISTAKES gate run. Still open from the look: real9's still worksheet screens. Needs a fresh look by a seat that built none of it (LOOK-M8).

- 2026-12-23 ~15:00 UTC, FIX-REAL9 (session_01CJTs1h99Monah3QwuiSVvB, free builder under the two-hour rule; built none of real9 before): COORD's real9 must-fix done in `v2/app/g8-math/real9.js` only.
  - The numbers are ON the measuring scene: the tape along the table is marked 0, 1 m, 2 m and `2.5 m = 5/2`; a 1 m tile lies on the table with its slant drawn red, `√2 m = 1.41421356237...` (digits run on; still with reduced motion).
  - The hook is now a 4-step walk on the picture (the tape runs out to 2.5 m = 5/2, then the tile's slant is drawn and its digits never stop), then the √2 question with the tile on the picture.
  - Three piles at the front of the table (Whole / Rational, not whole / Irrational) fill through the lesson: the teaching numbers, then every pile he sorts right. Shown on the teach, warm-up, Together and practice screens; never in the check; a number on the screen is never shown in a pile (no giveaway). The sort screens' bins moved onto the table under the marked tape.
  - At most one `n.0` card per sort (a sort of 6.0, 4.0, 9.0 taught nothing new).
  - Checks: robot (`g2-math-pv.js`, G2ONLY=g8-math/real9) 1366 all right + 390 with misses: FAILS 0, OKS 2; every 1366 and 390 screen looked at, hook steps 1-4 played by hand at both sizes. MISTAKES gate 0. Keys: 24,000 generated items (practice + check) re-worked by an independent classifier from the card text: 0 wrong, 0 sorts with two `n.0` cards. `l8-checks/chkl8b.js` cannot run real9 (its stub has no `playDemo`, and no rule for sort/findall), on the old file too: not changed here.
  - The independent review on record is for the old file (audit: "independent review, no score below 3: none yet" for this version). **Needs:** a fresh look + scores by a seat that did not fix it (LOOK-M8 seat or any free reviewer), then `look.js add`.
