# REV-STEPNOW-ENTER — fresh review of Enterprise's STEPNOW-ENTER.patch (session_01T5wrco47A5hZZ6LhGnpp1T)

Candidate `25c62f989` + `docs/v2-all/handoffs/rev-desk-stepnow/STEPNOW-ENTER.patch`. I wrote none of the guard, DIAG-RUN13-DESK or the patch.

## Finding MUST-1 (fixed here, 2 small edits in v2/app/index.html): Start jumps once when the road arrives
With the patch alone, on a normal machine Start is pinned at the bottom (5-7 s), then when the road reaches `ready`
the mode hook removes `stepnow` and the CSS pin rule (`:not(.atdoors)`) stops, so Start jumps to the door spot:
K/G1 at 1366: [683,721] -> [773,676] at ~19.3 s; at 390: [195,797] -> [195,729] at ~11.8 s. A boy reaching for it misses.
The DOT row asked for no moving target between pin and arrival.

Fix (on top of the patch):
- mode hook: `/^(enter|arrive|wait|ready)$/` (keep `stepnow` through `ready`; it ends when he walks, goes in a wing or leaves).
- pin rule: `body.stepnow:not(.flat) #home .mstep{...}` (drop `:not(.atdoors)`).
A fast machine whose road arrives before the 4 s timer never gets `stepnow`, so its Start is unchanged (by the door).

## Checks (made-up K and G1 boys, real sign-in, `pk1-trace.js` = play-k1-mon + 100 ms sampler; not committed)
| run | patch alone | patch + fix |
|---|---|---|
| normal, 1366 + 390, K + G1 | FAILS 0, Start jumps once in all 4 | FAILS 0, first visible 5.0-7.0 s pinned, 0 moves |
| FPS=2, 1366 + 390, K + G1 | FAILS 0, 0 moves | FAILS 0, first visible 4.1-4.3 s pinned, 0 moves |
Analyzer: `trace.py` here (moves > 30 px after first visible).

## Next step (if this session stops)
Full `v2/tests/play-k1.js` with patch + fix (normal), then `pk1-tap.js` with TAPMODE=key and TAPMODE=touch at FPS=2
(taps Start while still pinned in enter/arrive), then post the verdict.
