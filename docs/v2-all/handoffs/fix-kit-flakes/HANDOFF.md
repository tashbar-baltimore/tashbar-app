# FIX-KIT-FLAKES (session_01T4M7XnZTz6DF62uWZKaGGp, 2026-12-25)

Seat FIX-KIT-FLAKES, lock `claude/claim-fix-kit-flakes`. The 1.0 test-kit lines that failed candidate run 13 `51844902573`
(`4bf441eb4`), one per kit part. Patches apply to `claude/v2-core-candidate` `4bf441eb4` (`git apply <patch>`); for COORD.

| # | Kit line | Cause (reproduced) | Fix | Before / after |
|---|---|---|---|---|
| 1 | part 2 "bonus offer 390px: exactly one offer card (got 0)" | The 1366 pass ends with "no card after a quiet lesson", so quiet mode lingers 15 s and the 390 pass starts inside it. BonusOffer's tick reads the `tl-quiet` body class, which OneBite updates on its own 250 ms timer; when tick (500 ms) runs first it sees the old class, marks the lesson `shown` and never offers. Same in the app for a boy (a quiet lesson, then another Done screen before the timer). | `src/BonusOffer.html`: call `OB.quietSync()` just before the young/calm test, so the classes match THIS Done screen. One line. `1-bonus-offer.patch` | probe (quietmode-free, CPU x6, 4 parallel): before 2 FAIL of 16 (same text as CI); after 0 of 20, incl. "no card after a quiet lesson" |
| 2 | part 1 "K-1 FIRST check crashed: Execution context was destroyed" | k1home.js ends by putting the page back (tl-k1only off), so the boy is no longer K-1, and on the K-1-first load Speed.js reloads the page within 400 ms (on purpose). k1fast.js then read the lesson count: if the reload came first, crash. | `tests/lib/k1fast.js`: read the lesson count before k1home (same check). `2-k1fast.patch` | 1 navigation after k1home in every run; old order + a 250 or 400 ms slow step: 4 of 4 crash with the CI text; new order, same delays: 0 of 4 |
| 3 | part 3 "new shell D (city games): arAnswer" | in progress | | |

Probes: `probe-bonus.js` (`node probe-bonus.js <repo> N`, env SKIPQ=1 THR=6), `probe-k1fast.js` (`node probe-k1fast.js <repo> N`). No check weakened. Not deployed.
