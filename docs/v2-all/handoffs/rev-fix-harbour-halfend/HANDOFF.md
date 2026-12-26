# REV-FIX-HARBOUR-HALFEND: NOT PASSED as submitted (1 MUST). Fixed by one added line: HARBOUR-HALFEND-2.patch, which needs a different reviewer

Reviewer: Enterprise session_01JPKZXDSYPw7HZBdZUg2t7c. Fresh: I built and reviewed nothing in Harbour and did not write HARBOUR-HALFEND.patch (builder session_01T5wrco47A5hZZ6LhGnpp1T, `cd7ca83c1`).
Candidate `77a714a33`. Builds: **c** = candidate; **h** = + HARBOUR-HALFEND.patch; **g** = h + 1 line (HARBOUR-HALFEND-2.patch); **m** = candidate + the 1 line only (mutation check).

## MUST-1: an answer after the run is over still counts. The patch hides the page error, not the cause.
- After the 12th lock, `next()` sets `busy = false` and calls `end()`. `cur` is still set, so `check()` takes more answers: real taps on "Open the gate" or the test hook. Each one counts again:
  - `R.done` goes past 12.
  - `S.right` is reported to the server again (stage.js 187).
  - Its timer calls `next()` → `end()` again: another payoff and another end save, and `P.locks` is added again.
  - If the end card has already replaced `#ui`, the timers hit null → F1.
- **A real boy can do it** (probe hh.js: real mouse, or real touch at 390; 22 taps 120 ms apart, starting when the 12th lock counts):

| build | size | lock count after taps | payoff screens | "Locks climbed" saved | Back to the lesson |
|---|---|---|---|---|---|
| c | 1366 | 14 | 3 | 39 (should be 12) | **does not return** |
| c | 390 touch | 14 | 3 | 39 | **does not return** |
| h (patch) | 1366 | 14 | 2 | 25 | **does not return** |
| g (patch + line) | 1366 | 12 | 1 | 12 | returns (half-done) |
| g | 390 touch | 12 | 1 | 12 | returns |

- With fast Next taps (40 taps), the lock count is c 13, h 14, g 12, and all 3 return.
- The taps register from about 1.2 s after the last lock, until the payoff covers the button (about 1.7 s later). Earlier taps are refused (busy).

## The added line (game.js `check`)
`if (busy) return;` → `if (busy || !R || R.done >= RUN) return;   /* the run is over ... */` — the same guard the keyboard path already has (game.js 217).

## Receipts: builder's journey-b2b.js (real server code, made-up boys), JSAVEDBG
| build | run | result | saves | empty duplicate end saves | last save |
|---|---|---|---|---|---|
| c | dec7 1366 money on | **FAILS 1 (F1 classList null)** | 14 | 2 | score 12, 44 cents |
| g | dec7 1366 money on | FAILS 0, 7 ok | 12 | 0 | score 12, 44 cents (same pay) |
| m (line only) | dec7 1366 money on | FAILS 0, 7 ok | 12 | 0 | score 12 |
| g | dec7+fdp7+dec8 390 money off | FAILS 0, 21 ok | 36 | 0 | each score 12, 0 cents |

- Played the normal way (hh.js; Back to the lesson, then 6 s more watched for late errors): c dec7 1366 and dec8 1366; h fdp7 390; g fdp7 1366 and dec8 390. All reached the end card, posted half-done, with **0 page errors**, including after leaving the game.
- Harbour kit `v2/tests/harbour.js` on g: exit 0, 9 ok (kit-g.txt).
- Mutation:
  - c (neither fix) fails F1 in the journey.
  - h (no added line) lets the extra taps count.
  - m (added line only) passes the journey, so the line removes the cause. The 5 timer guards are then only belt and braces. Keeping them is harmless.

## Next
- **REV-FIX-HARBOUR-HALFEND-2 FREE**: a different reviewer checks HARBOUR-HALFEND-2.patch (the builder's 5 guards + my 1 line; game.js only). I wrote the line, so I do not pass it.
- Then COORD adopts it, and the Harbour owner says yes.
- F2 (money-off end card) is still `ea14e94`.
- Not tested: a real Chromebook.
