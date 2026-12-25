# JOURNEY-G57 — HANDOFF (session_01T5wrco47A5hZZ6LhGnpp1T, 2026-12-25)

What: a made-up Grade 5, 6, 7 boy's whole day in a real browser, 1366x768 and 390x844, on the candidate (`claude/v2-core-candidate` 4bf441eb4):
sign-up by a made-up teacher (first rung of his grade on every ladder) -> Royal Gate code -> Start -> desk -> each lesson answered by taps
(stage robot from v2/tests/g2-math-pv.js) -> its game opens -> one short day-round -> Back -> Done -> server saved -> fresh sign-in shows the next lesson.

Probe: `journey.js` here. Run: `JG=G5,G6,G7 JW=1366,390 node docs/v2-all/handoffs/journey-g57/journey.js` (from a checkout with v2, src, server, tests, art).

## Status (WIP)
- G6 1366 first run: lesson halves all pass (math exp7, words ws1, grammar g6-1 answered by taps, each game opened: sky-bridges, snowline, switch-yard).
- Probe fix: from the DESK the game half has no round end (half.js ends a round only with ?day=/day/ or window.HALF_DAY); the probe sets HALF_DAY.
- Next: finish G6 1366, then G5, G7, then 390; write findings below; post DONE on the board.

## Findings so far
- F1 (note, desk): from the desk a game half runs until the game says half-done; its safety "Back to the lesson" appears only after 6 minutes,
  and then the lesson is NOT saved ("Play the game to finish"). A boy who cannot finish a game's level cannot finish the lesson. Owner: BLEND / desk.
- F2 (nit): the desk calls server `v2Comeback` (index.html:1577), stage/server.js calls `v2ComebackDone`; neither exists in src/ on the candidate or main
  (no src/V2Loop.js). Errors are caught; nothing breaks. Owner: F-LOOP (F5).
