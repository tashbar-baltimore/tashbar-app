# K1-NUMBER-OVERHAUL — handoff (session_016N866reQwYaBYvAnTjJq5X)

| Field | Value |
|---|---|
| Seat | K1-NUMBER-OVERHAUL (K1-GAME-OVERHAUL.md lane 3) |
| Lock | `claude/claim-k1-number-overhaul` at `c2599b1` |
| Work branch | `claude/loving-fermat-s5fl8q` (private; launch candidate untouched) |
| HoS ask, his words | "A child learning ABC cannot be assumed to read any instructions ... take what's genuinely good, overhaul everything else." |
| Files I own | `v2/app/k-numbers/frame.js`, `frame.css`, the `coach: true` line in the 12 K-reached pages, `grad.js` (one pass-through), `grad-mixed.html` stars |
| Not mine | `kit.js` (K pay receipt: FIX-K-GAME-PAY), `peek.html` (own engine), lesson pages |

## Cold play (before), 12 FR pages a K boy reaches, real speed, 1366 (`cold.js`)
- Start screen: a picture + big green Play with a pointing hand; nothing to read. Good, kept.
- Demo: every page has a spoken, hand-shown demo (8-35 s; jump 35 s). Good, kept.
- **Gap 1, no idle help anywhere:** 14 s with no touch in his answer: silence on all 12 pages. A boy who did not catch the ask is stuck.
- **Gap 2, no together step:** demo -> "Now you!" -> scored items. K1 bar: show, do one together with no penalty, then alone.
- **Gap 3, helped = own:** an answer after help counted as his first-try right and was sent to the server.
- Two misses: jump, match4, beads reteach well; more7, grad-mixed, chart14 say the same reteach twice and keep the same item (next step).

## Proof 1: the pre-reader coach in the shared frame (all 12 pages at once)
- TOGETHER: first item after the demo (and on a replay after < 2 stars): "Now you! I will help you this time." The hand shows each next move by itself (from `GAME.right()`), not scored, not sent, blue dot.
- IDLE: quiet counted from the end of the last spoken line; 8 s -> the ask again (no cost); 10 s more -> the ask + the hand shows the move, item becomes helped (blue, not sent).
- Stars from his own items only; server gets his own answers only (end score = rights sent).
- Opt-in `coach: true`, so checks, openers and lessons on the same frame are unchanged (a check stays unaided).

## Checks
- `node docs/v2-all/handoffs/k1-number-overhaul/coach.js v2/dist giveme.html,more7.html,...` (real speed, real input; W=390 H=844 for phone)
- `KNUM_ONLY=<pages> bash /tmp/lane.sh --run ~/job v2/tests/k-numbers-games.js`

## Also in proof 1
- **Peek!** (own engine, the first K rung): the same coach. Together = after the first peek the towel lifts again and we look at the shape together; idle 8 s = the ask; idle 18 s = the towel lifts and the shape is shown (helped). `peek-coach.js`: FAILS 0. `k-numbers-peek.js` updated to the rule (together item 'help'; one slip in own items still 2 stars): FAILS 0.
- **Told answers are not re-asked:** more7 deals new numbers after the reteach that showed the answer; chart14 puts the told number in by itself and goes on to the next shining box.
- **Give me!:** Bubby's order as a picture too (a note with the number and a roll; tap = hear it again); 1366 top-left of the table, phone beside the check button (clear of the plate's slots).

## Results (real input, real speed)
- coach.js 1366: giveme, more7, match4, jump, chart14?to=20; 390: giveme, more7, beads: together hand, quiet before 8 s, ask at 8 s (no cost), hand 10 s after the repeat (helped), sent = own items, end score = rights sent, no page errors.
- k-numbers-games.js on the 12 pages: FAILS 0 (twice); the WHOLE k-numbers-games.js (every page on the shared frame, map included, 2509 s): FAILS 0. k-numbers-peek.js: FAILS 0.
- Patches: `KN-COACH.patch` (on v2-all `c2599b1`) and `KN-COACH-on-fix-k-game-pay-2.patch` (applies cleanly on `41d8249dd`, keeps its NK.play() calls).

## Limits / not done
- Not heard by ear (speech is stubbed and logged); Chromebook fps not measured.
- jump's chant + demo is 35 s before the first touch (kept: it is the movement break and the drum model).

## Proof 1b (same seat, after posting)
- **Graduation pages** (grad-mixed, grad-parade1/2, grad-chant via grad.js): after the help that counts the answer out, a NEW item of the same kind (new numbers); the item stays a miss. k-numbers-games on the 4 grad pages: FAILS 0.
- **Keyboard:** on the 12 coached pages, arrows reach every choice the game offers (found from GAME.right/GAME.wrong and their look-alike neighbours, so nothing marks the right one) and the check; Enter/Space = one tap. Peek: arrows over crate fruit, basket fruit and the check. `kb.js`: all 12 pages played to the end by keys only, with a wrong answer on purpose: FAILS 0. `peek-kb.js`: FAILS 0 (wrong basket fixed by keys).
- play-k1.js PK1ONLY=K (real server code, made-up K boy): FAILS 0, 14 ok. k-numbers-levels.js: FAILS 0. k-numbers-games (14 pages incl. a check and an opener) after the keyboard change: FAILS 0. k-numbers-peek.js: FAILS 0.

## Proof 2 (after REV-K1-NUMBER-OVERHAUL NOT PASSED, MUST-1 + SHOULD-1)
- **MUST-1 a miss stays a miss:** the reviewer's `KN-MISS-STAYS.patch` applied as given (frame.js + peek.html): only the together item, and a RIGHT answer made after the hand showed it, are not his own. A wrong first answer followed by idle and the hand is 'fix' and `false` is sent.
- **SHOULD-1:** the bonus needs one slip among HIS items (`rounds - helpedN - 1`).
- `miss-stays.js` (new; real input: wrong answer, hands off until the hand comes, then right): jump, more7, giveme @1366 and more7, giveme, match4 @390: 'fix', sent [false]: FAILS 0.
- peek-coach.js FAILS 0; k-numbers-peek.js FAILS 0; k-numbers-games on the 12 coached pages: see the board row.
- Patches refreshed: `KN-COACH.patch` (k-numbers files, v2-all unchanged there since c2599b1) and `KN-COACH-on-fix-k-game-pay-2.patch` (both apply clean).

## Proof 3 (after REV-K1-NUMBER-OVERHAUL-2 NOT PASSED, MUST-1)
- **Waiting for the hand earns no stars:** the reviewer's `KN-WAIT-NO-STARS.patch` applied as given (frame.js): only the together item leaves the star count and the bonus count (`togN`); an item he waited out stays in the count as not first try. **Peek** the same (peek.html: `togN` in stars and bonus).
- `waiter.js` (the reviewer's probe, copied here; MODE=wait: one own right, every other item waited out) @1366: more7, giveme, jump each **1 star, passed false, no Next**, sent [true]: FAILS 0.
- miss-stays.js more7, giveme @1366 FAILS 0; k-numbers-peek.js FAILS 0.

## Proof 4 (after REV-K1-NUMBER-OVERHAUL-3 NOT PASSED, MUST-1 + SHOULD)
- **Graduation:** `grad-mixed.html` had its own star rule that dropped every 'help'; the reviewer's `KN-GRAD-WAIT.patch` applied (only the together item left out). waiter MODE=wait grad-mixed @1366 and @390: 1 star, passed false (its Next goes to the practice page, not ahead). k-numbers-games grad-mixed FAILS 0. No other scored page has its own star rule (openers are not scored).
- **waiter.js now fails** when waiting out 2+ items earns 2+ stars or the pass (REV-3 SHOULD).

## Next
- Fresh review seat REV-K1-NUMBER-OVERHAUL (not me), on the newest exact commit in the seat row.
