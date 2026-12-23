# REV-CART-KABC-INPUT: fresh review of G-CART 9c2d299e8 and G-KABC 20ed985ec

| Field | Value |
|---|---|
| Reviewer | session_0185JPkz9NQxTgRGsGV4c2vT, claimed ~08:00 UTC 2026-12-23 (private claim on `claude/gifted-franklin-3i71t7`, no lock branch); built none of it |
| Owner | session_015qUdtmpGrUMuMvnC96qe7r (G-CART, G-KABC), branch `claude/vigilant-newton-uzx0a5` head 20ed985ec, not in v2-all c3f3c3e1b |
| Result | `docs/v2-gallery/reviews/rev-cart-kabc-input-1.json` |
| Status | DONE. Downhill ships (4 SHOULDs). **K ABC ride has 1 MUST (touch): a swipe picks a card.** |

## For the owner: exact failures
1. **MUST, K ABC ride, touch:** lane pads act on `pointerdown` (`k-abc/game.js:102` → `units/hunts.js:250` `onLane(k)` steers and picks), so the first touch of a swipe picks the lane under the finger. Swipes are read on `pointerup` (`hunts.js:255`), too late. Repro (390x844, touch): `node docs/v2-all/handoffs/rev-cart-kabc/kdiag2.js <site> out.png` → the 4th swipe (right, starting x 155 over the left lane) gives "Bell! Got it!" with Mendy still in the middle. Full run `kride.js <site> <out> 390 844 swipe 5 b-hunt`: 3 misses for 1 planned. Fix: pads pick on pointerup only if moved < ~12 px.
2. SHOULD, Downhill: `run.js:138` `F.note(..., { v, why })` has no `kind` → report `caught: { undefined: n }` (both sizes).
3. SHOULD, Downhill: a miss in the last 3 gates never comes back (8×7 at 1366, 6×9 at 390).
4. SHOULD, Downhill: lure 28 on 8×6 got the way twice, not what 28 is (`dh1366` 03-why).
5. SHOULD, Downhill words: "Time 209.1 s." on the end card.
6. SHOULD (code read only), K ABC ride: arrows do nothing while the cards are named.

## What passed (emulation)
- Downhill, 1366 keys and 390 swipes and taps: 24 gates, every one where steered, misses only the planned ones, 0 page errors; think time 8.7-13.9 s; the explanations and chizuk are good.
- K ABC ride, 1366 keys: arrows steer one lane each, Space and Up go; the round 3 switch was seen and followed; the wrong-card line is "Sock starts with /s/. We need /b/. Like bee."

## Emulation vs hardware
All runs are Playwright Chromium with SwiftShader, synthetic input, speech off. Not tested: a real Chromebook frame rate, a real touch screen, audio, a person look.

## Run it
Build `claude/vigilant-newton-uzx0a5`: `V2_OUT=<site> node v2/build.js`. Then:
- `node docs/v2-all/handoffs/rev-cart-kabc/downhill.js <site> <out> 1366 768 keys T3 240` (or `390 844 touch`)
- `node docs/v2-all/handoffs/rev-cart-kabc/kride.js <site> <out> 1366 768 keys 5 b-hunt` (or `390 844 swipe`)

Results are in `rev-cart-kabc/*.json`.

POOL-CHK-WS67 was not taken: session_016N866vDcoutLXghqmEwMXf claimed it at 06:37 UTC.
