# DIAG-FLIGHT-TURN-R15 (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26) — Valley Flight 'no turn came back in 40 s'

Taken under the two-hour rule (G-FLIGHT owner session_0185JPkz9NQxTgRGsGV4c2vT quiet since DEC25; 4th CI run with it). I built and
reviewed nothing in Valley Flight. Candidate `d3aa60cd8`.

## The CI failure (run 15 shard 24, as runs 12-14)
`flight.js` pilot section (2d), line 181 `armed()`: `{"lv":"G1","armed":false,"cur":{"kind":"gate","ok":false},"miss":false,"why":true}`:
his wrong gate was judged, the miss card was closed, and the 'How to do it' card (`#why`) is up, waiting for his tap. The next turn
comes only after that tap, so 40 s pass.

## Cause: the test, not the game
After each pilot answer the test waits **3 s** for the miss card and, after tapping it, **1.5 s** for the 'How to do it' card
(it comes after the same mistake twice: `R.sendBack`, game.js line 378, 'Show me how' -> `howTo`). Playwright polls by animation frame;
on a CI machine that draws few frames (Flight is 3D), 1.5 s can pass before the card is seen, so the card is left up. The game is right
to wait for him.

**Proof by mutation** (`make-pilot-probe.py` cuts flight.js to the pilot section; game.js mutated locally, never committed):
| game | old test | fixed test |
|---|---|---|
| 'How to do it' 2 s late (`howTo` in a 2 s timer) + every miss offers it | **FAIL 3/3**, the CI state exactly (`armed:false, why:true, miss:false, ok:false`) | ok 3/3 |
| 'Got it' does nothing (a real break) + every miss offers it | — | **FAIL** 'no turn came back' (still caught) |
| unchanged | — | full flight.js exit 0 (normal); under load: see below |
Run 1 of the unchanged old test under 4 busy cores passed (not reproduced by chance; the mutation reproduces it every time).

## Fix (test only): `FLIGHT-TURN-WAIT.patch` (v2/tests/flight.js +6 -2, applies to `d3aa60cd8`)
After a wrong answer, wait up to 20 s for its miss card; after tapping it, wait up to 20 s for either the 'How to do it' card or the next
turn, and tap 'Got it' if the card is up. Nothing is skipped: a card that never comes, or a 'Got it' that does nothing, still fails
at the next `armed()` with the same snapshot.

## Next step (if this session stops)
Under-load run of the fixed full flight.js (running), then the verdict; REV-FIX-FLIGHT-TURN-WAIT for a fresh reviewer.
