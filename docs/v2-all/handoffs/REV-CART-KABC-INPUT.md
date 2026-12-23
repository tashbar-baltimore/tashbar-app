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

## Touch regression test for the MUST (2026-12-23 ~09:00 UTC)
- **Test commit: 7c81f4992** on `claude/gifted-franklin-3i71t7`, file `v2/tests/k-abc-ride-touch.js` (a test only; no game code changed). Take it with: `git checkout 7c81f4992 -- v2/tests/k-abc-ride-touch.js`.
- What it does: real touch events (CDP Input.dispatchTouchEvent, emulated in Chromium) on u5 b-hunt at 390x844 and 1366x768, each check on a fresh page in round 1:
  1. a swipe starting on a wrong card must not choose;
  2. a swipe starting over a wrong lane (6 points down the lane) must not choose;
  3. a cancelled touch on a wrong card must not choose;
  4. control: a swipe from the sky chooses nothing;
  5. a tap on the right card chooses it, first try;
  6. a tap on the right lane chooses it, first try.
  It uses only the existing read-only `window.__abc` hooks.
- **Before the fix (owner branch 20ed985ec), run twice:** 6 ok, **6 FAIL**: checks 1, 2 and 3 fail at both sizes (e.g. "it chose a card (step 1>2, misses 0>1 ... said: tree / Tree starts with / We need)"); checks 4-6 pass at both sizes. Logs: `rev-cart-kabc/ridetouch-before-1.log`, `-2.log`.
- **After the fix:** not yet run. No fix existed on `claude/vigilant-newton-uzx0a5` at 09:00 UTC (head bffea893b; the K ABC files unchanged since 20ed985ec). Run it on the fix: `V2_OUT=<site> node v2/build.js && K_RIDE_SITE=<site> node v2/tests/k-abc-ride-touch.js` (about 4 minutes). Expected: FAILS 0.
- **Do not land this test in v2-all without the fix:** every `v2/tests/*.js` runs in the shared kit, and it fails until the ride stops choosing on pointerdown.
- All results are emulation. A real touch screen and a person look have not been tested.

## Retest on the owner's fix 81b268dfb (2026-12-23 10:10 UTC, emulation)
- Build: `claude/vigilant-newton-uzx0a5` head 81b268dfb, plus my test copied in unchanged from 7c81f4992 (not committed there). Log: `rev-cart-kabc/ridetouch-after-81b268dfb.log`.
- **10 ok, 2 FAIL** (before the fix: 6 ok, 6 FAIL).
  - **Fixed, at both sizes:** a swipe that starts on a wrong card or over a wrong lane no longer chooses it (misses 0>0). The sky control, the tap on the right card and the tap on the right lane all still choose first try.
  - **Still failing, at both sizes:** a cancelled touch on a wrong card chooses it (e.g. "misses 0>1, said: Hat starts with / We need").
- **Cause (code read, owner to confirm):** the shared frame `k-abc/game.js:109` runs `up` on `pointercancel`, which calls the card's `onTap()`. The ride's `pcancel` (capture) first sets `pt = null`, so the card guard `if (pt && !tapOK()) return;` (hunts.js, cards) lets it through.
- **Possible fixes, owner's choice (I did not edit the game):**
  - in `pcancel`, keep `pt` with `cancel: true` until the frame's `up` has run, so `tapOK()` is false;
  - or make the frame skip `onTap` on `pointercancel`. That is shared by all K ABC games, so it would need their tests too.
- The owner's own check (`v2/tests/k-ride-input/kinput.js`) is a separate script. `v2/tests/k-abc-ride-touch.js` from 7c81f4992 can land with the next fix; expected then: FAILS 0.
