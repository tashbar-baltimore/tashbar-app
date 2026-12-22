# L-45-MEAS HANDOFF: Grade 4 measurement unit (g4-math/area5, unit5)

Seat L-45-MEAS (split from L-45, quiet since 2026-12-20 18:05; L-45 unit 1 stays with its own takeover). Lock `claude/claim-math-finish-L-45-meas`.
Session https://claude.ai/code/session_01XZmJ1c9Lu186qS5528SDZd. Work lands in `claude/v2-all` (mirror on `claude/gracious-cori-xv1psb`).

## Done (2026-12-21)
- **area5** rebuilt in the 1b shape on the Grade 3 sukkah floor (`g3-math/floor3.js`, art L23-SUKKAH, already delivered and placed): Today, warm-up (meas3a),
  Watch me + Together x3 (big floor: lay one row and one side, then multiply, and the floor fills in; the ? side from the mats: rows of c until the total;
  mats or boards), short try 6, check 6 (Eli added the sides), own reteach (row by row with the count). Game: Sky Bridges level AR (`half.js` now has `lv: 'AR'`).
  Fresh review `docs/v2-gallery/reviews/l45-meas-area5.json`: 0 wrong, right 5, teaches 4, words 4, feel 4, pair 3; its should-fixes done.
- **unit5** rebuilt in the 1b shape in the Grade 3 shul kitchen (`g3-math/u3.js` for the scene; art L23-UNITS ruler, pretzels, quart jar; the Cable Car
  pocket watch for hours): Watch me + Together x3 (2 ft 5 in: open 1 foot, open all = multiply, add the 5; hours; compare 3 kg and 2,800 g in grams),
  short try 6, check 6 (Dovid wrote 25), own reteach (foot by foot with the count). Game: The Last Cable Car U3, U4, U5.
- Both off `mistakes-baseline.json`; test entries minPaid 9, product 0.

## Checks (all pass on the last commit)
- `node docs/v2-all/program/mistakes.js -v g4-math/area5 g4-math/unit5` → 0 found
- Robot as a student (both sizes, misses at 390): `G2ONLY=g4-math/area5,g4-math/unit5 node <runner> v2/tests/g2-math-pv.js` (runner: launch chromium, call the module, print fails) → 0 fails; also with `G2FAILB=1` (failed check → reteach → set B).
- Looked at 1366x768 and 390x844 (hook, Watch me, Together, check).

## Open
- area5 pair 3: Sky Bridges AR also has "perimeter given, find a side" (Grade 3 per3's skill, not taught in area5). Sky Bridges is closed to new work: a game seat or the HoS decides (drop that group for area5, or keep it as review).
- Shared stage: the "10 in a row" toast can cover the third line of a long question at 1366 (stage owner).
- No pull request to main from this seat (look links come from the one spot mirror); RULES KEPT not posted.

## Exact next step
- Look page (private to the builder's account): https://claude.ai/artifact/EwHp8XFHnX59dY5VkStctU
- unit5 reviews 1 and 2 done and fixed (`docs/v2-gallery/reviews/l45-meas-unit5.json`). Next: one short fresh words re-read of unit5 (words were 3), then the same checks.
- This session moved on to L-45-ADDSUB (add5, sub5).

- **2026-12-22, G-SKY (game seat) took the Sky Bridges pair-3 items here:** times0 → E1 2-5 groups in words; area5 → AA; cmp5 → new T5; fact5 → new F5; plot5 → PL out of order; ang5 → AN either order (55c05dbd4, `v2/app/games/sky-bridges/HANDOFF.md`). Re-score pair 3.
