# FIX-MONKEY-R4 (session_01CJTs1dqhHAdFw7VBeF1pj8, lock `claude/claim-fix-monkey-r4`)

Run 4 (51662898584, a1db34cb7): `River monkey 1366x768` (shard 8) and `Case Files monkey 1366x768` (shard 4) FAILed "the screen did not change for 75 s of tapping (a freeze?)". Both at 1366 only; both stuck on the **title** (River: 70 characters = "The River Run ... Start"; R false) with only 22-23 taps in 90 s.

## Cause: the test, not the games
- Start is wired the moment the title is drawn (`river/game.js` title()), so a tap that lands starts the story.
- The monkey's button tap was `click({ timeout: 1500, force: true })`. With force, Playwright dispatches the click and waits for the page to take it; on a slow runner the 1366 3D page takes longer than 1.5 s, the click is **cancelled mid-action** ("performing click action ... Timeout 1500ms exceeded"), `.catch(() => {})` hid it, and it still counted as a tap. So Start never got a tap that landed, and the test called it a freeze.
- Measured with `MONKEY_CPU=12` (about GitHub's speed): 17 of 23 River button taps at 1366 were cancelled; the slowest tap that landed took 3.3 s (Case 3.3 s). Even at the default 4x here, Snowline 1366 had a 2.3 s tap. The 390 pages are lighter, so they passed.

## Fix (4 test files: river-, case-, snowline-, trail-monkey.js; no game file; nothing weakened)
- A button tap gets 8 s to land (a boy's tap always lands, however slow the page). Only taps that landed are counted; cancelled ones are counted as "lost" and shown.
- **New FAIL:** no tap at all could land for STUCK_MS (75 s) = the page does not answer.
- The freeze rule is unchanged (75 s, same screen signature); its message now says how many taps landed/were lost. A size that FAILs no longer also prints an ok line.
- `MONKEY_CPU=n` sets the slow-down for local runs (default 4, as before).

## Evidence (local Chromium, swiftshader)
- River MONKEY_CPU=12: 1366 30 taps (1 lost, slowest 3.3 s), 390 63 taps (0 lost); ok both.
- Case MONKEY_CPU=12: 1366 47 taps (0 lost, slowest 3.3 s), 390 84 taps; ok both.
- Default 4x: Trail 1366 95 taps / 390 141; Snowline 1366 49 (slowest 2.3 s) / 390 101; ok both; River and Case passed before the change too.
- The freeze rule still bites: STUCK_MS=3000 -> FAIL at both sizes with "(n taps landed, 0 lost)".
No boy-facing change, so no pictures. Note for a real Chromebook (Dot): a 2-3 s tap response on the 1366 3D pages under heavy slow-down is worth timing on the real machine.
