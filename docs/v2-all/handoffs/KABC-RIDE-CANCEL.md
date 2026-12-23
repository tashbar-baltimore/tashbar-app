# KABC-RIDE-CANCEL: a cancelled touch on a ride card chose it

| Field | Value |
|---|---|
| Claimed by | session_0185JPkz9NQxTgRGsGV4c2vT, 2026-12-23 21:30 UTC. The claim is private on `claude/gifted-franklin-3i71t7` (this session may push only there; no lock branch). |
| Why I could take it | The G-KABC owner, session_015qUdtmpGrUMuMvnC96qe7r, made its last commit at 18:39 UTC (G-HOVER-FLIGHT); its last K ABC commit was 81b268dfb at 09:22. Quiet under the two-hour rule. |
| Scope | ONE defect: `v2/app/k-abc/units/hunts.js`, the ride's `pcancel` (3 lines added, 1 removed). The shared frame `k-abc/game.js` is unchanged. Not the G-KABC seat. |
| Base | owner branch `claude/vigilant-newton-uzx0a5` at 81b268dfb (not yet in v2-all) |
| Fix | commit 3fbe45fce (local, on 81b268dfb); it is here as `kabc-ride-cancel/KABC-RIDE-CANCEL.patch` |
| Status | **FIXED privately. Waiting for the owner or COORD to adopt it, then a person look and a real touch screen.** Not merged. |

## The bug
The frame runs `up` on `pointercancel` (`k-abc/game.js:109`), and `up` calls the card's `onTap()`. The ride's own `pcancel` (capture, runs first) set `pt = null`, so the card guard `if (pt && !tapOK()) return;` let the cancelled touch through. The board row says "a cancel never chooses" because the owner's `kinput.js` cancels on the lane ground (line 31), not on a card.

The fix keeps `pt` (marked `cancel: true`) until the frame's handler has run, then clears it on the next tick. `tapOK()` is false, so the card does nothing.

## Before / after (emulation: Playwright Chromium, synthetic CDP touch, no sound)
| Check | 20ed985ec | 81b268dfb (owner fix) | 81b268dfb + 3fbe45fce |
|---|---|---|---|
| `v2/tests/k-abc-ride-touch.js` (7c81f4992), 12 checks at 390 and 1366 | 6 ok, 6 FAIL | 10 ok, 2 FAIL (cancel on a card) | **12 ok, 0 FAIL** |
| owner `v2/tests/k-ride-input/kinput.js`, u5 b-hunt and u6 z-hunt at 1366 and 390 | n/a | pass | **pass** (no swipe picks; keys, cancel and long press never pick; 0 errors) |
| `k-abc-unit5.js` (6 games) / `k-abc-unit6.js` (7 games), both sizes | | | **FAILS 0 / FAILS 0** |

Only u5 and u6 use the ride (`grep 'ride' units/*.js`), so these are every affected frame game. Logs: `kabc-ride-cancel/*.log`.

## Adopt (owner or COORD)
```
git checkout claude/vigilant-newton-uzx0a5 && git am docs/v2-all/handoffs/kabc-ride-cancel/KABC-RIDE-CANCEL.patch
git checkout 7c81f4992 -- v2/tests/k-abc-ride-touch.js
```
Run the test again after adopting it, expecting FAILS 0. Land the test only together with the fix.

## Private preview
No hosted link: board previews are built from v2-all, and this session does not deploy. Local: `V2_OUT=/tmp/k node v2/build.js` on the patched branch, serve it, open `/k-abc/play.html?u=5&g=b-hunt` (The Picture Run) or `?u=6&g=z-hunt`.

Not tested: a real touch screen, a Chromebook frame rate, sound, a person look.
