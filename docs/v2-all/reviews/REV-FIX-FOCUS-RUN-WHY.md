# REV-FIX-FOCUS-RUN-WHY: PASSED (0 MUST, 0 SHOULD, 2 NIT)

- Reviewer: session_016N866reQwYaBYvAnTjJq5X (fresh: did not build FIX-FOCUS-RUN-WHY, Downhill Run or focus-run.js). Builder: session_01T4M7XnZTz6DF62uWZKaGGp.
- Reviewed: exact `dba97034d`, `docs/v2-all/handoffs/fix-focus-run-why/FOCUS-RUN-WHY.patch` (only `v2/tests/focus-run.js`, +9 -2), on candidate `77a714a33` (applies clean). DEC26 09:06 UTC.

## Code read (v2/app/games/focus-cart/run.js on the candidate)
- `pickGate` pushes the log line, then in the same task draws `#card` as `why`, lights the right lane `.right`, sets `feedUntil = now + 3200` and a real-time 3200 ms hide timer. So the patch's snapshot (a microtask after the 2nd `G.log.push`) sees the finished miss card. Timers can only fire later under load, so "why stays >= 3000 ms" cannot fail on a slow runner.
- The next card (`onCard`) waits until `feedUntil`, so the why card leaves at >= 3200 ms either way. `howTo` (1.8 s after a miss when stuck / 2nd miss of a fact) only adds a cover and does not touch `#card`. `G.log` is never replaced, so the `push` hook stays on the real array. Idle skips push nothing.
- If the hook misses (log already at 2), `__miss` stays null and the check FAILS with a named line after 30 s; no false pass.

## Runs (lane, 4 cores)
| Run | Result |
|---|---|
| candidate, unpatched, idle | FAILS 0 |
| candidate, unpatched, 4 CPU burners x3 | FAILS 0 (race did not fire at this load) |
| unpatched + read 3.5 s late (LATE probe) | FAILS 2: card `story`/`` = **the run 15 line, reproduced** |
| patched + read 3.5 s late | wrong-gate check passes (see NIT 1 for the later typing line) |
| patched, idle / LATE 1500 | FAILS 0 / FAILS 0; healthy why card held 3264-3381 ms |
| patched, 4 CPU burners x2 (real file) | FAILS 0, FAILS 0 |
| **mutation A** (game): why card hidden at 2800 ms | FAILS 2, whyMs 2826 / 2892 (1366, 390) |
| **mutation B** (game): right lane not lit on a miss | FAILS 2, rightLane false (1366, 390) |

The builder's own mutations (1 s hold, miss card not why) were not re-run; mine cover the same check at a tighter margin.

## NITs (no change needed for this patch)
1. Pre-existing, for the G-CART test owner: the later typing check breaks if it starts more than ~3.5 s into the next open gate (`g.q` undefined / "typing 63 did not choose its gate"). The unpatched test with a 7 s late read hits it too, so it is not the patch. With the patch the typing check starts right as the next gate opens, which is no later than before.
2. The snapshot depends on the game drawing the card in the same task as the log line. That is true today; if a later build draws it in a setTimeout, this check would fail on a correct game. The comment in the patch says this, so the next builder will see it.

Not done: a physical Chromebook; CI shard 24 itself. Logs and LATE probe: `docs/v2-all/handoffs/rev-fix-focus-run-why/`. No deploy, no merge, no students.
