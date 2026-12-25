# REV-FIX-RALLY-TEST (fresh review of 65140d0a1) + FIX-RALLY-INPUT

Session session_01CJTs1dqhHAdFw7VBeF1pj8, 2026-12-24. Built none of the Rally before this. Nothing merged, nothing published.

## 1. Review of 65140d0a1 (one line: `teach()` shows `#panel`): PASS
- Read the line and its callers: the story opening (`#go` onclick) hides `#panel`, `onDone` calls `teach()`, which filled the panel but left it hidden; `go()` hides it again. The line is the whole fix; no other path changed.
- `node v2/tests/rally.js`: on the board game.js FAILs 1366 (waitForSelector #go2) and 390 (click timeout); with 65140d0a1 11 ok, 0 fails. Test not changed by the fix.
- Cold play, made-up boy, emulated, no sound, real keys (no `__rally.aim`): 1366 T3 story played through by itself (16 s), teaching visible with Got it on screen. Teaching fits at 1920 and 390.

## 2. Found in the same cold play (pre-existing, not from 65140d0a1) -> fixed on `claude/fix-rally-input`
1. **A tap on a gate number did nothing.** The numbers are `<button>`s with `onclick = aim(li)` and a pointer cursor, but `W.labels.pin()` was called without `tap: true`, so gfx-kit set `pointer-events:none` and the canvas took the tap. On a phone he could only use the steer arrows. Fix: `tap: true` (as Case chase does).
2. **Typing a gate's number could pick the wrong gate or none.** `r.typed` was never cleared between forks. Seen: after typing 17 at one fork, typing 72 at the next steered into **27** and marked him wrong (1366, T3); after 15, typing 40 never matched and the craft waited at the gates forever (1920, T2). Fix: clear `r.typed` at each fork; keep only the digits that can still spell a gate.
3. **At 390 the sunk wrong-gate number covered the WHY card** ("One row too many" hidden under a big crossed-out 6). The gate numbers are z-index 3 in `#ui`; the card, panel, tell and why had none. Fix: those four at z-index 4 (also keeps Pause and "Let us look again" above the gates).

Tests added to `v2/tests/rally.js` (nothing weakened): `1366 keys` types the right number at 3 forks in a row; `390` taps a gate number with a real pointer (elementFromPoint must be the button) and checks it steers there; `1366` checks the why, panel and card sit above the gate numbers. Both input checks FAIL on 65140d0a1 and pass with the fix. Full: **14 ok, 0 fails**.

## 3. Evidence, fixed build, full course (not short), real input
| size | level | input | result |
|---|---|---|---|
| 1920x1080 desktop | T2 | keys, typed gate numbers | end card, place 1, 3 stars, 18 decisions (planned wrong gate 1), 0 page errors, nothing wider than the screen |
| 1366x768 Chromebook | T3, story played through | keys, typed gate numbers | end card, place 1, 3 stars, 18 decisions, WHY "7 x 7 = 49 That is 7 + 7. This is times.", 0 page errors |
| 390x844 phone | T1, story skipped | tapped gate numbers, tapped pad | end card, place 1, 3 stars, 18 decisions, WHY card on top and readable, 0 page errors |
Not tested: real device, sound, real sign-in/server money (the page shows "preview").

## For COORD
Integrate 65140d0a1 (review PASS) and, after a fresh reviewer who is not this session, `claude/fix-rally-input` (built on 65140d0a1; 3 files: rally game.js, rally.css, tests/rally.js). Seat **REV-FIX-RALLY-INPUT** free.

## Observation, not a finding
My bot overshot one crystal charge in 2 of 3 runs (flew through one row too many). The rows change lanes often; a boy may find "steer around the rest" hard at speed. Worth a look by the G-RALLY owner with a real child; not changed here.
