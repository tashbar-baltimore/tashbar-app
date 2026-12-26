# FIX-KIT-FLAKES (session_01T4M7XnZTz6DF62uWZKaGGp, 2026-12-25)

Seat FIX-KIT-FLAKES, lock `claude/claim-fix-kit-flakes`. The 1.0 test-kit lines that failed candidate run 13 `51844902573`
(`4bf441eb4`), one per kit part. Patches apply to `claude/v2-core-candidate` `4bf441eb4` (`git apply <patch>`); for COORD.

| # | Kit line | Cause (reproduced) | Fix | Before / after |
|---|---|---|---|---|
| 1 | part 2 "bonus offer 390px: exactly one offer card (got 0)" | The 1366 pass ends with "no card after a quiet lesson", so quiet mode lingers 15 s and the 390 pass starts inside it. BonusOffer's tick reads the `tl-quiet` body class, which OneBite updates on its own 250 ms timer; when tick (500 ms) runs first it sees the old class, marks the lesson `shown` and never offers. Same in the app for a boy (a quiet lesson, then another Done screen before the timer). | `src/BonusOffer.html`: call `OB.quietSync()` just before the young/calm test, so the classes match THIS Done screen. One line. `1-bonus-offer.patch` | probe (quietmode-free, CPU x6, 4 parallel): before 2 FAIL of 16 (same text as CI); after 0 of 20, incl. "no card after a quiet lesson" |
| 2 | part 1 "K-1 FIRST check crashed: Execution context was destroyed" | k1home.js ends by putting the page back (tl-k1only off), so the boy is no longer K-1, and on the K-1-first load Speed.js reloads the page within 400 ms (on purpose). k1fast.js then read the lesson count: if the reload came first, crash. | `tests/lib/k1fast.js`: read the lesson count before k1home (same check). `2-k1fast.patch` | 1 navigation after k1home in every run; old order + a 250 or 400 ms slow step: 4 of 4 crash with the CI text; new order, same delays: 0 of 4 |
| 3 | part 3 "new shell D (city games): an answer goes to arAnswer ..." | The test taps a power-up, then the answer 60 ms later. ShCity takes no answer while the power-up's reply is out (`R.busy`), so on a slow runner the tap was dropped and arAnswer never sent. | `tests/lib/shell-city.js`: wait until `SHC.arena.busy` is false before the answer tap. `3-shell-city.patch` | probe with only the arPower reply 300 ms late: before, exactly the CI line fails (arAnswer `[]`, no evidence, no cy-done); after, 0 fails; normal probe 0 fails (12 loaded runs before: no natural repro) |

All three in one: `ALL-3.patch` (applies to `4bf441eb4`; `git apply --check` ok). Fix 1 is the only change outside tests/ (one line, 1.0 page code; it makes the app right, not just the test). If COORD would rather not touch 1.0 code, the test-only alternative is to wait in bonustests.js for `tl-quiet` to clear before the 390 pass; say so and I will make it.

Probes: `probe-city.js` (`node probe-city.js <repo> N`; it loads a copy of shell-city.js with the three parts printed), `probe-bonus.js` (`node probe-bonus.js <repo> N`, env SKIPQ=1 THR=6), `probe-k1fast.js` (`node probe-k1fast.js <repo> N`). No check weakened. Not deployed.

## Part 1, test-only (COORD 03:56 UTC: 1.0 page stays unchanged) — DEC26 05:2x UTC
- `1T-bonus-test-only.patch` (one file, `tests/lib/bonustests.js`, +5 lines; applies to candidate `25c62f989`) replaces `1-bonus-offer.patch` (do not take that one).
- Before each pass (1366, 390) the test waits (up to 20 s, else a named fail) until the `tl-quiet` body class is off. Why: the pass before ends on a quiet
  lesson, OneBite keeps quiet time 15 s on any screen but a lesson (`tlQuiet`, `QZ.until`), and the class follows on OneBite's own 250 ms timer, so the
  offer's 500 ms tick could read a stale quiet class at the next Done screen. With the class already off and a non-quiet lesson finished, tlQuiet stays
  false, so the class can never be stale-on: the race is gone by construction. No check weakened; every card check is unchanged.
- Probe (`probe-bonus.js <repo> 5`, THR=6, quietmode.js then bonustests.page, back to back as core.js runs them): 5 runs, 10 passes, 0 bonus fails
  (`probe-bonus-1T.log`; before: 2 fails in 16). quietmode.js itself failed once in run 5 at 6x CPU (unchanged file; not looked into).
- Cost: up to ~15 s more in kit part 2 when the pass follows a quiet lesson.
- App note for 1.0 (not changed): a boy who finishes a normal lesson within 15 s of a quiet one can miss its bonus offer (same race). Meir's call.
