# ART-78-ORD6 handoff (session_01DTZeS77ksbqkwxuJ2mZxtu)

| Field | Value |
|---|---|
| Seat | ART-78-ORD6 (`program/monday.json`), claimed 2026-12-23 01:10 UTC under the ART POOL rule (RD-BUILD-78 and L68-REST quiet) |
| Branch | `claude/optimistic-ramanujan-tlkq1r` (claim commit 076415e) |
| Base | `claude/v2-all` 7eb9677 |
| HoS ask, his words | "Place the art already delivered (`docs/art-orders`, READY TO PLACE)"; "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check" (Meir 2026-12-22) |
| Files I own | `v2/app/reading/r7-1.js`, `r8-1.js` (pictures only), `v2/app/g5-math/ord6.js` |
| Shared files NOT edited | `stage/pv.js`, `stage/pv.css`, `grammar/gr-unit.js` (the bill uses page-only CSS and a page-level watcher) |
| Tests | `G2ONLY=... lane.sh --run v2/tests/g2-math-pv.js`, `image-shift.js`, `watch-skip.js`; `program/mistakes.js`, `tworight.js`, `hint-answer.js` |

## Done
- **r7-1** The Shul Moves: Dot's `rd7-shul-moves` is the scene (was the stand-in seforim stack). PLACED f846f59.
- **r8-1** The Four Captives: Dot's map `rd8-four-captives-map` (was the Nile sailboats). On this page the note sits top right, so Bari, the routes and all three cities stay in view. PLACED f846f59.
- **g5-math/ord6** (order of operations), the fix for fresh review 2's feel 3: **the market bill**. An esrog for $20 and 3 lulavim at $12 each (`20 + 3 × 12`): the lulavim stand apart with a tag each; when he works `3 × 12` they join into one group with one price, then `+` adds the esrog. On the hook, its question, the first worked example (step by step), Together 1, 3 ladder items (one group, two groups) and shopping lists 1-2. At 1366 the bill lies on the market table in the picture; on a phone it is in the card. Shopping-list sentences cut to 8 words or fewer (review 2 words should-fix). Art + catalog rows from `claude/sharp-pasteur-fsa9zw` (20fdc75, 9c7f1ae).
- Checks: robot play to Done at 1366 and 390 (with misses) FAILS 0 on all three; MISTAKES 0; two-right 0; hint-answer none in these; `image-shift`, `watch-skip` 0 fails.
- Screens at 1366, before vs after: the hook question and Together 1 fit 768; the big moment is 990 px tall (912 before; it already scrolled).

## Fresh review (art-pool-ord6-r78.json, 2026-12-23): all 3 Pass, 0 wrong answers
- ord6 overall 3 (right 5, teaches 4, scene 3, feel 3, words 4, phone 4); r7-1 overall 4; r8-1 overall 4.
- ord6 MUST (fixed): a two-group bill joined groups from the left even when he worked the right-hand × first. Now each group is tied to
  its own `n × each` on the sign; proved in a browser (3 × 6 + 2 × 4, right × first: aravos join at $8, hadassim stay apart, then $18).
- Should-fixes done: Level 2 "from the left" uses the two-group bill; the why line reads "First the groups: ... Then add"; hook says
  "$45 each"; r7-1 note narrower so the van and its boxes stay in view; r7-1 alt names the rolled carpet.
- Should-fix left: ord6 still feels mostly tap-a-sign (bills in about 8 of 40 items; the abstract ( ), [ ] and ÷ items stay abstract);
  the lulav cut-out is thin at small size; r8-1 city names small on a phone (a real map's own labels).

## Next step
1. Bring this branch into `claude/v2-all` (waits on the user's OK to push to the shared branch), then write the look records.

## Open
- ord6's scene is still the stock photo `arba-minim-market.jpg` (Meir: Dot's art only). Ordered: `docs/art-orders/G5-ORD6.md` #5 `mkt-arba-minim-stall.webp` (OPEN, 1b84af6); place it as `PIC.scene` when READY.
- The ord6 big moment and some older screens (review2, we2, mixed, done) scroll at 1366 x 768, before and after this change.
