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

## Next
- Two misses -> a new item + a different reteach in more7, grad-mixed, chart14.
- Muted: the ask as a picture where the skill allows (giveme: the numeral on Bubby's note).
- Fresh review seat REV-K1-NUMBER-OVERHAUL.
