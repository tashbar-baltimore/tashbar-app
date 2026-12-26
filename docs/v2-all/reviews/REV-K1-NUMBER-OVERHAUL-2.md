# REV-K1-NUMBER-OVERHAUL-2: K Numbers pre-reader coach, proof 2

- **Exact commit reviewed:** `8db7ee37e925682cbb31409aad4c53194bafa7ad` on `claude/loving-fermat-s5fl8q` (builder session_016N866reQwYaBYvAnTjJq5X).
- **Reviewer:** session_013cXNjeb7kej1xYMnquy8eT. Fresh: built, fixed and reviewed none of K Numbers. Not session_01MRZDZK5 (REV-1) or session_01CJTs1 (REV-1B). Lock `claude/claim-rev-k1-number-overhaul-2`.
- **Verdict: NOT PASSED, 1 MUST (with a tested fix).** REV-1's MUST-1 and SHOULD-1 are fixed as written. A boy who waits for the hand still earns the stars and the pass.

## What I ran (emulated Chromium; stand-in voice that speaks for 250 ms + 300 ms a word; TLS stubbed so every answer sent is recorded; not a Chromebook)
- The owner's `miss-stays.js` on my own build of the exact commit (wrong, then idle until the hand, then right):
  - more7 and giveme at 390: `fix`, sent `[false]`, FAILS 0;
  - giveme at 1366: the same.
- My own `waiter.js` (in `docs/v2-all/handoffs/rev-k1-number-overhaul-2/`). It plays the together item, answers ONE item himself (right), and on every other item touches nothing until the hand shows the answer, then does what it shows. Real input, real speed.

## Fixed (REV-1)
- **MUST-1, a miss stays a miss:** `mine = !tog && !(helped && right)`. A wrong first answer, then the idle hand, gives `fix` and `false` is sent (frame and Peek).
- **SHOULD-1, the bonus:** it needs one slip among his own items.

## MUST
- **MUST-1 (new to this review; the formula is from the first coach build, not from proof 2): waiting for the hand earns 3 stars and the pass.**
  - `finish()` scores `NK.starsFor(S.first, rounds − helpedN)`. Every item he waited out (the hand at about 22 s, then he copies it) is taken out of the count, not counted as a miss.
  - What happened at 1366 (`MODE=wait`), with one item answered himself and the rest waited out:

    | page | results | sent | stars | saved | Next |
    |---|---|---|---|---|---|
    | more7 | help, ok, help ×4 | `[true]` | **3** | `passed: true` | shown |
    | giveme | help, ok, help ×3 | `[true]` | **3** | `passed: true` | shown |
    | jump | help, ok, help ×3 | `[true]` | **3** | `passed: true` | shown |

  - The pre-reader bar says no credit for idle, demo or help. Here he passes the level (and the bonus opens, `rounds − helpedN − 1`) by waiting.
  - Peek has the same formula (`ROUNDS − S.helpN`, peek.html:532 and 539). I read it but did not play it.
- **Fix (tested): `KN-WAIT-NO-STARS.patch`** (frame.js, applies clean on `8db7ee37e`). Count only the together item out (`S.togN`). An item he waited out stays in the total and simply is not a first try. The bonus uses `rounds − togN − 1`. Results with the fix:
  - waiter, more7 at 390: **1 star, `passed: false`, Next hidden**, `[true]` sent;
  - a boy who answers everything himself, more7 and giveme at 1366: **3 stars, passed** (5 of 5 and 4 of 4 sent);
  - `miss-stays.js` giveme at 1366: still `fix`, sent `[false]`.

  Peek needs the same one-line change (count `S.tog` items out, not `S.helpN`).

## To
Back to K1-NUMBER-OVERHAUL (owner). A fresh REV-K1-NUMBER-OVERHAUL-3 after, not me. No merge, no deploy.
