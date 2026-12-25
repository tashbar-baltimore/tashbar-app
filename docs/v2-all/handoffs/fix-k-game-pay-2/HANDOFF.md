# FIX-K-GAME-PAY-2 (session_01T5wrco47A5hZZ6LhGnpp1T) — DONE, for a fresh review

| Field | Value |
|---|---|
| Seat | FIX-K-GAME-PAY-2 (REV-FIX-K-GAME-PAY MUST-1 + SHOULD-1 + SHOULD-2) |
| Lock | `claude/claim-fix-k-game-pay-2` |
| Work branch | `claude/fix-k-game-pay-2` = candidate `4bf441eb4` + 2 commits, exact `41d8249dd5608c9388d516a0845d894b4943ab35` |
| HoS ask | every game pays a little and his round is saved by the server (HoS 2026-12-20) |
| Files | `v2/app/k-numbers/kit.js`, `frame.js` (1 line), `peek.html` (2 lines), `v2/app/k-shapes/kit.js`, `v2/tests/server-pay.js`, `v2/tests/play-k1.js` |

**Cause (MUST-1):** K Numbers `kit.js` started its clock at page load and opened the server round only at the first answer; K Shapes the same (`payT` at load). The first answer claimed the start screen and the demo as play time in a round 0 s old, so src/V2Money.js:211 refused every v2GameSave `'time'`, and the resent batch stayed over forever.

**Fix:** `NK.play()` (K Numbers: frame.js `run()`, Peek's Play and Play again) and `payPlay()` (K Shapes: Start and Play again) open the round and start the clock when he presses Play; when the round goes live and he has not answered yet, the clock starts again there. An answer that opens the round itself (no Play seen, or server.js came late) claims at most 1 s. No change to what he sees.

**SHOULD-1:** play-k1 now fails unless the server ACCEPTED his game round (`ok: true`, no `time` refusal), for K and G1; the stale K NOTE is gone. **SHOULD-2:** K Shapes comment says every pick is sent and the first-try score counts picks.

**Tests (local, quick signal only; GitHub's kit is the gate):**
- `server-pay.js` (stand-in plays the real time rule, 8 s on the start screen first): FAILS 0, OKS 4 — giveme 5 rounds, 1 save accepted; Peek 10 rounds, 2 accepted; find-triangles 7 picks, 1 accepted.
  Mutation (old app files, new test): FAILS 3 — "the server refused 3 / 4 / 3 saves for time, accepted 0".
- `PK1ONLY=K,G1 play-k1.js` on the REAL server code (money on), 1366 and 390: FAILS 0, OKS 28 — K Peek 11 of 11 saves accepted, G1 Sky Bridges 16 of 16.
  Mutation (old app files, K 1366): FAILS 1 — "Peek sent his round but the server accepted 0 of 21 saves (refused: time, time, ...)".
- Not run: money OFF play-k1 (the time rule is the same with money off); a real Chromebook.

**Patches:** `K-GAME-PAY-2.patch` (candidate, both commits); `K-GAME-PAY-2-board.patch` (board v2-all: the app + server-pay commit; the board's play-k1 differs from the candidate's, so the play-k1 part goes with the candidate).
**Next:** REV-FIX-K-GAME-PAY-2 FREE (fresh: not me, not the first author session_01T4M7XogVSThs6dthWizYv6). Then COORD may take it into the candidate. K1-NUMBER-OVERHAUL: keep `NK.play()` in your run start. No deploy.
