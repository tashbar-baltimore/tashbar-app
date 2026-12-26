# JOURNEY-B2B-GAMES (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26) — IN PROGRESS

Batch 2b (BATCH2-EVIDENCE-1): one played older-grade round, with server saves, of Harbour (g6-math-dec7, g6-math-fdp7,
g7-math-dec8) and The Case Files (grammar-g5-5). Candidate `77a714a33`. Evidence only.

Tool: `journey-b2b.js` (from JOURNEY-G57-GAMES' journey-games.js; each made-up boy starts at the one lesson's rung; only that
subject's tile is played; the game robot gains Harbour (`__harbour.answer`) and Case Files (`__case.send`), the hooks their kit tests use).
Run: `JW=1366 node docs/v2-all/handoffs/journey-b2b-games/journey-b2b.js` and `JW=390 JMONEY=on ...` (JONLY=dec7,fdp7,dec8,g5-5; JDBG=1 logs the robot).

## So far
- Trial, g6-math-dec7 at 1366: lesson answered with taps (56 s); Harbour opened at `?skill=MATH.OPS.L07.02&lv=M1,M2&from=lesson`,
  played to its end (222 s, 14 answers), server: 1 start, 14 saves accepted, 0 refused; lesson saved; desk and fresh sign-in show the next Math lesson (Primes, GCF and LCM).
- **F1 (Harbour owner): a page error at the end of the game half.** `TypeError: Cannot read properties of null (reading 'classList') at games/harbour/game.js:255`.
  A right answer sets timers (lines 251-257) that touch `#gate`, `#boat`, `#lock`; when that answer ends the half, `#ui` is cleared (line 53) first,
  so the 1.0-1.35 s timer finds no `#lock`. Fix: null-guard those timers (e.g. `var lk = $('#lock'); if (!lk) return;`).
- Note: the page asks the server for `v2Comeback`; the candidate's server has no such function (no src/V2Loop.js), so it answers 'not defined'; the page catches it.

- **F1 seen on all 3 Harbour lessons, both sizes** (dec7, fdp7 at 1366 and 390). Proposed fix for the Harbour owner: `HARBOUR-HALFEND.patch` here
  (5 timers return early when the play screen is gone; game.js only). Test with the patch: pending.
- **F2 (already fixed elsewhere):** with money off, Harbour's end card says "$0.00 earned" (stage.js finish reads only `S.noMoney`; the server's
  `nopay` sets only the body class). `NOMONEY-END.patch` + REV-NOMONEY-END's added line (branch `claude/rev-nomoney-end`, `ea14e94`) fixes exactly this line;
  it is not in candidate `77a714a33` yet.
- Robot notes (not game faults): Harbour's `fill` hook throws if called after the end card (robot now stops at 'Back to the lesson');
  the server pays only answers slower than FAST_MS (400 ms), so the robot waits 2.5 s on each Harbour question (then 2 cents a right answer, money on).

## Next step
Full runs restarted 07:44 UTC (1366 money off, 390 money on, all 4 lessons, candidate as is), then one run with HARBOUR-HALFEND.patch, then the verdict.
