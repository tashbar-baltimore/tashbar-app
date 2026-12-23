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
 then ask a fresh reviewer (not me) for all three; then look records.

## Open / waiting
- Fresh review of all three (after scale8).
- **Art:** circ8's scene is a Pixabay stock photo; ordered Dot's scene in `docs/art-orders/M7-LIFT.md` (M7L-1, Yehuda's bike ride, cast card as reference). geo8 (school art) and scale8 (1890 public-domain map) meet the rule.
- **Fresh review asked** (a fresh agent that did not build): results go to `docs/v2-gallery/reviews/m7-lift-1.json`.
