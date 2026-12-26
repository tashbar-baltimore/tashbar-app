# REV-K1-BAKERY: Bakery B1 pre-reader layer (K1-BAKERY)

- **Exact commit reviewed:** `88c773ef790382ca1323974cd548f54a0b7654bf` on `claude/loving-fermat-s5fl8q` (builder session_016N866reQwYaBYvAnTjJq5X).
- **Reviewer:** session_013cXNjeb7kej1xYMnquy8eT. Fresh: built, fixed and reviewed none of Bakery or K1-BAKERY. Lock `claude/claim-rev-k1-bakery`.
- **Verdict: NOT PASSED, 1 MUST, 3 SHOULD, 2 NIT.** Close. The Watch me, the guided copy, the moving reteach and the idle repeat all work, and the guided order is never paid. The one blocker: the Watch me's own teaching line is cut off by the hand's next step, every time.

## What I ran (emulated Chromium with SwiftShader; nobody listened; not a Chromebook)
- `node v2/tests/bakery.js` on the exact commit: **FAILS 0, OKS 30.**
- I ran my own cold driver (`docs/v2-all/handoffs/rev-k1-bakery/play.js`). It plays B1 the way the lesson opens it (`?skill=MATH.GEO.L02.02&from=lesson`):
  - at **real speed** (no GKIT_SPEED);
  - with a stand-in voice (`voice.js`, from REV-K1-TOWER) that speaks for 300 ms + 70 ms a letter, a little faster than a real voice at rate 0.92, and logs every line cut short;
  - like a boy who waits 3 s per order, goes quiet once for 25 s, and misses one box order twice.
- Three runs: 1366 mouse, 390 touch, and 390 touch muted. All reached the end card with 0 page errors.

| run | Watch me box / cut | guided paid? | idle | reteach Got it | firsts / own | end |
|---|---|---|---|---|---|---|
| 1366 | 11.5 s / 8.7 s, hand seen | no (firstTry 0→0, 1→1) | said once at ~10 s, idles 1 | waited 8.5 s | 6 / 7 | 2 stars |
| 390 | 11.8 s / 8.7 s, hand seen | no | said once, idles 1 | waited 5.6 s | 6 / 7 | 2 stars |
| 390 muted | 5.6 s / 5.0 s, hand seen | no | idles 1, 🔊 pulses, nothing said | waited 3.3 s | 6 / 7 | 2 stars |

## Good (keep)
- **Watch me is on his own pie, and it shows the move.** For a box, the hand taps each piece, the piece lifts with a big 1, 2, 3, and the box counter counts. For a cut, the hand draws the cut line(s) on the pie. "Watch me!" is in the bubble. Muted, the hand still shows everything.
- **Guided copy:** `S.paid` is set, so no first try, no coin and no server report (`report` is skipped while paid). It is left out of the stars (own = 9 − 2 = 7; 6 of 7 gave 2 stars). It is never the rush order. Stage `S.item()` clears `paid` on the next order, so later orders are paid normally (checked: firstTry went up on order 2).
- **Reteach moves:** the "Watch again" card has the pie, the hand shows it, and Got it is disabled until the showing ends.
- **Idle:** the order is said once more after about 10 s of quiet, the 🔊 pulses, and it is never repeated. Nothing is given.
- The end card is short and said aloud.

## MUST
- **MUST-1: the Watch me's teaching line is cut off by the next step, every time (1366 and 390, Watch me and reteach).** `steps()` moves on after a fixed time, but the line is longer than that time. What happened:
  - `[8.4] "Watch me. 3 quarters are 3 pieces."` was cut by `"1"` (1.6 s step; the line needs about 2.7 s);
  - `[30.7] "Watch me. One cut down the middle. One cut across."` was cut by `"4 pieces, the same size."` (about 3.2 s of steps; the line needs about 3.8 s);
  - reteach `[86.4] "Watch me. One half is 1 piece."` was cut by `"1"`.

  The pre-reader bar says no cut-off lines, and this is the one line that tells him the rule. **Fix:** after a spoken step, wait for quiet before the next step. For example, give `steps()` an item that calls `quiet(go, 5000)` instead of `setTimeout(go, ms)`, used after the opening line in `showBox`/`showCut` and before "N pieces, the same size.". The short counts ("1", "2", "3") can stay timed. Muted, `quiet()` returns at once, so the muted timings stay as they are. A test that counts cut lines (the stand-in voice here) would keep it fixed.

## SHOULD
- **SHOULD-1: the new end-card line cuts the street line.** `"The orders are out. Good Shabbos!"` was cut by `"All the orders went out! 6 of 9 right the first time."` in both voiced runs. Say the end-card line after quiet (`quiet(...)`).
- **SHOULD-2: "6 of 9 right the first time" counts the 2 guided orders he could not get first-try credit for.** The stars already use own = 7. Say "6 of 7" (own orders), or leave the guided ones out of the count.
- **SHOULD-3: Watch me is once per device (`localStorage bk-watch`).** On a shared Chromebook cart, the second boy who plays B1 never sees Watch me. Key it by the signed-in boy if the stage knows him, or by a session. Not a blocker if 2.0 Chromebooks are signed in one boy per profile; HOS QUESTION only if nobody knows.

## NIT (from before this change; not counted)
- The opening "It is Friday morning on Glen Avenue." is cut by the first order (next() speaks the order at once).
- The shared praise ("That's real skill!", "3 in a row!") is cut by the next order. This is in the shared stage, as the builder noted.

## To
Back to K1-BAKERY (builder). No merge, no deploy.
