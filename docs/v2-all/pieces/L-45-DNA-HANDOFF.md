# L-45-DNA HANDOFF: Grade 4 data, negatives, angles (g4-math/plot5, neg5, ang5)

Seat L-45-DNA (the Sky Bridges unit "data, negatives, angles" of seat L-45; L-45 was quiet since 2026-12-20 18:05, its takeover holds unit 1 only, measurement is L-45-MEAS). Lock `claude/claim-math-finish-L-45-dna`. Work branch `claude/brave-babbage-aqwemg`, merged into `claude/v2-all` after each step. Session session_01BjtXCT1VrNmN6pWtJECif3.

## Done (2026-12-21)
All three rebuilt in the 1b shape (docs/TEACH-PRACTICE-DEEPEN.md): Today, one warm-up, then for each move a "Watch me" that plays by itself on the picture and one guided Together try right after it, a short try of 6 on the picture, the check of 6 with no hints, Done. No big moment, mixed review or What went wrong screen (the game does those). Each has its own `reteach` (another way). Every practice and check question is a move on the scene (`kind: 'scene'`, `act: true`, own `draw` + `auto` for the robot), except the angle parts (typed, drawn on the protractor in the scene).

| Lesson | Scene (delivered art) | The moves | Reteach | Game level |
|---|---|---|---|---|
| plot5 | core-math-stat0501-today (garden, Glen Avenue Crew) | put an X per seedling in list order; tap the tallest stack (mode); cross off from both ends, tap the median; tap shortest and tallest, type the range; tap the stacks taller than a height | the heights as cards in a row, the two ends go away together | Sky Bridges PL |
| neg5 | core-math-num0701-today (frosty morning, the big blank thermometer on the wall) | move the red line (tap, then up/down by 1) to show a temperature after a drop or rise; tap the colder of two marks; tap 0 then the second temperature (the two jumps show), type how far | the thermometer on its side as a number line | Sky Bridges NG |
| ang5 | core-math-geo0501-today (building the sukkah) | tap the 0 on the bottom ray (its row lights), type the degrees; swing the red ray to make an angle from the left or right 0; parts side by side and the missing part (square corner, straight line) typed | the square corner first (less or more than 90?), then the row that fits | Sky Bridges AN |

The mistake met head-on in each check: plot5 Dovid takes the middle of the number line; neg5 Naftali says the minus number with the bigger digit is warmer; ang5 Eli reads the other row (40 as 140).
In Together, a wrong move is refused with a one-line help (plot5 wrong height, ang5 the wrong 0, neg5 the wrong stop); in practice and the check it lands and is judged.

## Checks (how to run)
- `node docs/v2-all/program/mistakes.js -v g4-math/plot5 g4-math/neg5 g4-math/ang5` -> 0 found (all three taken off `mistakes-baseline.json`).
- The student robot: a runner that launches chromium and calls `v2/tests/g2-math-pv.js` with the browser (see the top of `docs/v2-all/program/audit.py`), `G2ONLY=g4-math/plot5,g4-math/neg5,g4-math/ang5`; add `G2FAILB=1` for the reteach path; `G2SHOTS=<dir>` for pictures (never in the project). Test entries are now minPaid 9, product 0 (the short shape).
- Results 2026-12-21: all three reach Done at 1366x768 (all right, 3 stars) and 390x844 (with misses), 0 fails; plot5 also with G2FAILB=1 (reteach) 0 fails.
- Looked at as a student at both sizes (teach, together, practice, check, done). Fixed from that look: the median Watch me crossed off unevenly; the check now still says the move (not the method); ang5's 0 buttons bigger for a phone.

## Fresh review (2026-12-21 17:45)
`docs/v2-gallery/reviews/l45-dna-fresh.json`: 0 wrong answers; feel 4 on all three; lowest 3 (plot5 How to do it, neg5 pictures, ang5 every tap thinks). Both MUSTs fixed (plot5 make answer was 'undefined' on the missed-check screen; ang5 showed the live degrees while making, so the row was never chosen). Also fixed: median buttons only after crossing off to one; taller judged by the X's; neg5 −4° on the missed screen, no live number for Show, colder labels 3+ apart. Robot 0 fails (normal and G2FAILB). Re-review: `l45-dna-fresh2.json`.
**BLOCKER (pair 3, plot5 and ang5):** Sky Bridges PL gives 5 sorted heights as text; AN states both row numbers in words. Neither practices the move the lesson teaches (make a plot, cross off; choose the row on a protractor). The Sky Bridges is closed to new work, so a game seat or the HoS decides who adds those levels. Not open: the reteach is one move per lesson, whatever he missed (should-fix); phone sizes of the board/thermometer/protractor.

## Re-review (2026-12-21 18:20)
`l45-dna-fresh2.json`: 0 wrong, no MUST, no score under 3; pair still 3 for plot5 and ang5 (blocker above). Its should-fixes done: crossing off for the median must alternate ends; ang5 shows 110° on the missed screen; every act item carries a random tag so two look-alike questions in a row never stall the robot. audit.py: all three meet every rule.

## Next step
1. Fresh review on record: `docs/v2-gallery/reviews/l45-dna-fresh.json` (running at the time of writing); fix every MUST, then a short re-review.
2. `STDAUDIT` + `audit.py` for the three once the review is in (audit.py reads the review).
3. Then the next unowned L-45 unit (G4 fractions/decimals or shapes/grid go with G-WATER / G-MOTO games; check the board first).

## Open (for others)
- Engine (shared pv.js): the "10 in a row +$1.00" toast covers the question for a moment (already listed by L-45).
- On a 390 phone the thermometer and protractor are small (they sit on the scene picture); the big readout in the task (neg5: the red number; ang5: the degrees) carries the number. A person should try both on a real Chromebook and a phone.
- half.js lists plot5 and ang5 by skill without `lv`; the lessons pass `game.lv` ('PL', 'AN') in PV.run, as fact5 does.

- **2026-12-22, G-SKY (game seat) took the Sky Bridges pair-3 items here:** times0 → E1 2-5 groups in words; area5 → AA; cmp5 → new T5; fact5 → new F5; plot5 → PL out of order; ang5 → AN either order (55c05dbd4, `v2/app/games/sky-bridges/HANDOFF.md`). Re-score pair 3.
