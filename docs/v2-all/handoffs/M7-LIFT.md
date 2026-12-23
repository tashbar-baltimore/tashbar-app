# HANDOFF: seat M7-LIFT (g7-math circ8, geo8, scale8 to award level)

| Field | Value |
|---|---|
| Seat / session | M7-LIFT / session_01RanvkotXJHDcmB6oM3bLm2 |
| Lock branch | `claude/claim-m7-lift` (work is on this branch too) |
| Base commit of claude/v2-all | 9e3078c |
| HoS ask, his words | "Make every lesson award-caliber: teach a struggling child clearly, model, practice interactively, then prove fresh independent mastery." |
| Files I own | v2/app/g7-math/circ8.js, geo8.js, scale8.js; docs/v2-all/program/l7-checks/chkl7c.js |
| Shared files I must NOT edit | v2/app/stage/*, v2/app/g4-math/g4.js, v2/app/games/* |
| Tests | chkl7c.js (N=300), G2ONLY=g7-math/<x> v2/tests/g2-math-pv.js |

Why: REV-M7 (docs/v2-gallery/reviews/rev-m7-1.json) scored all three "5 clear words: 3", so the ledger holds them at VERIFY.

## Done
- **circ8:** one real word every time (circumference, C; diameter; radius) in place of "the way around / around / how far across";
  teach 1 now shows the WHY of 3.14: a wheel rolls one turn and lays its edge flat; three d fit and a bit more (UNROLL picture, animated once);
  warm-up 2 is the step today needs (d = 14, r = ?) instead of a map-scale sum; hook says "one turn lays its whole edge on the road";
  oops, Who's right?, big moment and done screen use C = 3.14 × d. Robot Done at 1366 and 390, FAILS 0.
- **chkl7c.js:** reads the new words; it also failed 60 geo8 trough items before (geo8 says "base 4 feet, height = 2 feet"): fixed. 28,800 items, 0 bad.

- **geo8:** teach 1 now SHOWS volume = base × height: the 5 by 4 base layer, 3 layers stacked (20 each), then a cylinder in layers (STACK picture);
  the triangle prism said one way everywhere ("The triangle: base 4 cm, height 3 cm. The prism is 10 cm long.": it mixed "height =", "Length", "length");
  trough in the big moment the same way; slice and layer lines shortened; builds-on line and mixed review use the circ8 words. Robot Done 1366 + 390, FAILS 0 (one 390 overflow at we4 fixed).
- chkl7c reads the new prism words (before, every prism pad fell to "worked by hand": it was not checked at all). 28,800 items, 0 bad.

- **scale8:** "scale factor" is now taught (teach 3 names it) before he is asked for it; a new Watch me for the missing side
  (the copy is 6 wide, the small one 2: 6 ÷ 2 = 3, use it on the height; the unknown copy drawn dashed "6 by ?") before Together we6;
  the done line no longer says "k × k" (never taught): "Sides × 3? The area × 9." Robot Done 1366 + 390, FAILS 0.
- All three: mistakes.js 0 found; audit.py all rules met (audit.json src hashes refreshed).

## Next step
A second fresh review (not me, not reviewer 1's notes alone) on the fixed files; then look records (a person) and merge into claude/v2-all (needs the user's OK: this session may push only its own branches).

## Older next step
 then ask a fresh reviewer (not me) for all three; then look records.

## Open / waiting
- Fresh review of all three (after scale8).
- **Art:** circ8's scene is a Pixabay stock photo; ordered Dot's scene in `docs/art-orders/M7-LIFT.md` (M7L-1, Yehuda's bike ride, cast card as reference). geo8 (school art) and scale8 (1890 public-domain map) meet the rule.
- **Fresh review 1** (`docs/v2-gallery/reviews/m7-lift-1.json`, a fresh agent that did not build): circ8 1 WRONG KEY (roll board: wheel drawn at d/2, key counted from 0), geo8 and scale8 0 wrong; clear words 3 in all three; musts listed.
- **All musts fixed (this commit):** circ8 roll board rebuilt (wheel touches at 0; ground in cm, mark size 2/5/10/20 so the right cell moves 6-12 with d: no habit tap; rolls cut from 5 to 2 in practice, Level 2 is all area); "Three diameters fit"; spoken lines under 12 words; dividing by 3.14 TAUGHT (move both points 2 places, then check by multiplying) in teach4 and every back() why; "+ a bit" no longer clipped.
  geo8: the triangle is "4 wide, 3 high" everywhere, so "base" means only the face; teach3 says "Lying down, the length is its height"; dividing by the base taught in teach4 the same way; big moment "Find the height", trough "its end a triangle 4 feet wide, 2 feet high. It is 10 feet long".
  scale8: short teach3 and we6 lines; "Every side × 3. The area grows × what?"; no hint line in the check's missing-side copy.
  Checks: chkl7c 28,800 items 0 bad; mistakes.js 0 found (after keeping 16 of 24 practice/check items as scene acts); robot Done 1366 + 390 for all three, FAILS 0; looked at roll, teach4 and the prism tap at 390.
- **Fresh review 2** (`docs/v2-gallery/reviews/m7-lift-2.json`): all review-1 musts confirmed fixed; found an older WRONG KEY review 1 missed (circ8 radius board: middle + LEFT edge marked wrong) and formula hints in circ8's check; geo8 teach4 long line, back() why, moreT labels off the board.
- **Fixed:** circ8 radius board accepts either edge; the check's follow-ups show only the given number (no 3.14 × d, no × (2 × r)); 2-turn roll says "2 turns = 2 × C"; geo8 teach4 split into short steps; back() why shows "h = volume ÷ base" and the check by multiplying; moreT labels centred under each tank. chkl7c 0 bad, mistakes 0, robot FAILS 0.
- **Fresh review 3** (`docs/v2-gallery/reviews/m7-lift-3.json`): **0 wrong answers in all three** (every board checked across its whole range); no score below 3; circ8 and scale8 no must. geo8 2 musts: the prism tank board's length label sat on "Left/Right"; the check's layers item showed the worked base.
- **Fixed:** Left/Right moved to the top of the tank board (looked at 1366: readable); the check's layers item shows only r and the volume ("Each layer is 1 cm high"); circ8 we1 hint "Work out 3.14 × d first. Then tap." (review 3 should). chkl7c 0 bad (one regex narrowed to pad items), mistakes 0, robot FAILS 0.

## State now
All three: 0 wrong answers on the last fresh review, no score below 3, every must fixed, rules checks pass. Waiting on: a person's look at 1366 and 390 (look.js add), and the user's OK to merge into claude/v2-all. Open shoulds are in m7-lift-3.json (scale8 check wording "Read the ruler. Then use the scale.", hook question never answered, map pin may start on the answer; circ8 "points" vs "dot").
