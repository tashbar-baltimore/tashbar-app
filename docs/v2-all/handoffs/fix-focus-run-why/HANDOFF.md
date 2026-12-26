# FIX-FOCUS-RUN-WHY — HANDOFF (session_01T4M7XnZTz6DF62uWZKaGGp)

Seat: run 15 (`51907146283`, candidate `77a714a33`) shard 24, `focus-run.js` "Downhill Run 1366x768: a wrong gate": card `story`, not `why`.

## Cause (test, not game)
- `run.js pickGate`: on a miss it logs the answer and draws the why card in the same task; the card stays 3.2 s (`feedUntil`, hide timer),
  then the next gate's card opens (`onCard` waits for feedUntil). The test read the card only after its steer loop saw the log line, then
  another evaluate. On a slow runner that read came after 3.2 s, so it saw the hidden card or the next gate's card (CI: next gate a story card
  "4 × 3 = 12. 8 × 3 = ?", lanes already reset, so rightLane false too). The miss itself was right: skid 0.9, fact queued back at gate 4.
- Probe (a copy that records the card a microtask after the log line, and how late the old read was):
  - 3 burners + 3 runs: late 255-939 ms, at the miss `why` every time.
  - 5 burners + 5 runs: late 363-4673 ms; the 4673 ms run read card '' (the next gate) = the CI failure, reproduced naturally. At the miss `why` every time.
  - A copy reading 3.3 s late: card `story` = the CI line exactly.

## Fix (test only, `v2/tests/focus-run.js`, +9 -2): `FOCUS-RUN-WHY.patch` (applies to candidate `77a714a33`)
- Before the wrong steer, the test wraps G.log.push: on the 2nd line it snapshots the card (class, text, right lane) in a microtask, i.e. right
  after the game's own miss step, and a MutationObserver times how long the why card stays.
- The check judges that snapshot (same conditions as before) and adds: the why card stays up at least 3000 ms (the game holds it 3200 ms;
  timers can only fire late under load, never early). It waits for the card to leave (~3 s more per run).
- Under the same heavy load: patched 2/2 FAILS 0 next to the original 3/3 FAILS 0 (no repro that round). Earlier, at 5 burners + 5 runs,
  other lines failed once each (typing a digit did not choose its gate; the kit's steer ended in the right lane, so ok:true): the same test
  logic as the original, nondeterministic under that extreme load, not seen in CI.
- Mutations (game `run.js`): why card held 1000 ms instead of 3200 -> FAILS 2 (1366 and 390, whyMs ~1000); miss card class `story`
  instead of `why` -> FAILS 2 (1366 and 390).

## Next step
- Fresh review (seat REV-FIX-FOCUS-RUN-WHY), then COORD takes the patch into the candidate. Owner G-CART may also look.
