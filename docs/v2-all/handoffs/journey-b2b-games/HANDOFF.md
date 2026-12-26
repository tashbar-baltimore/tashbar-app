# JOURNEY-B2B-GAMES (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26) — DONE

Batch 2b (BATCH2-EVIDENCE-1): one played older-grade round, with server saves, of Harbour (g6-math-dec7, g6-math-fdp7,
g7-math-dec8) and The Case Files (grammar-g5-5). Candidate `77a714a33`. Evidence only.

Tool: `journey-b2b.js` (from JOURNEY-G57-GAMES' journey-games.js; each made-up boy starts at the one lesson's rung; only that
subject's tile is played; the game robot gains Harbour (`__harbour.answer`) and Case Files (`__case.send`), the hooks their kit tests use).
Run: `JW=1366 node docs/v2-all/handoffs/journey-b2b-games/journey-b2b.js` and `JW=390 JMONEY=on ...` (JONLY=dec7,fdp7,dec8,g5-5; JDBG=1 logs the robot).

## Result (candidate `77a714a33` as it is; made-up boys, real server code, stand-in Firestore, emulation)
| lesson -> game | 1366 money off | 390 money on |
|---|---|---|
| grammar-g5-5 -> The Case Files (MECH.L05.01) | lesson 26 s; game to its end 157 s; 14 saves, 0 refused; moved on to grammar-g5-6 | lesson 29 s; game 92 s; 12 saves, 0 refused, 16 cents; moved on |
| g6-math-dec7 -> Harbour (M1,M2) | lesson 57 s; game 273 s; 14 saves, 0 refused; on to g6-math-gcf7; **page error F1** | game 256 s; 14 saves, 0 refused, 44 cents; on; **F1** |
| g6-math-fdp7 -> Harbour (P1,P2) | game 286 s; 14 saves, 0 refused; on to g6-math-frac7; **F1** | game 253 s; 14 saves, 44 cents; on; **F1** |
| g7-math-dec8 -> Harbour | game played to end, 14 saves, 0 refused; on to g7-math-simp8; **F1** | game 257 s; 14 saves, 44 cents; on; **F1** |
Each: Start opens his desk, the tile opens the lesson, answered with real taps, the check passed, the game opened as the lesson opens it
(`?skill=..&lv=..&from=lesson`), played to its end card, 'Back to the lesson', lesson saved (v2LessonStart/Save, v2bFinished), desk and a
fresh sign-in show the next lesson. Totals: 1366 FAILS 3 / OKS 28; 390 FAILS 3 / OKS 28; the only fails are F1. Logs: `run-*.txt`.

## Findings
- **F1 (Harbour owner; blocks 2b's 3 Harbour lessons until taken): a page error when the game half ends.** `TypeError: Cannot read properties of null
  (reading 'classList') at games/harbour/game.js:255`. A right answer sets timers (lines 251-257) on `#gate`, `#boat`, `#lock`; when that answer ends
  the half, `#ui` is cleared (line 53) first. All 3 lessons, both sizes. **Fix, tested:** `HARBOUR-HALFEND.patch` (game.js only, 5 timers return early
  when their element or `#play` is gone). With it: all 3 lessons FAILS 0 at both sizes (`patched-*.txt`, 21 ok each); `v2/tests/harbour.js` exit 0,
  9 ok (`harbour-kit-patched.txt`); the last saves still carry level and score, pay is the same (44 cents); only a duplicate empty end save goes
  (`saves-end-*.txt`). Needs a fresh reviewer and the owner's yes before COORD takes it.
- **F2 (already fixed, not yet in the candidate):** money off, Harbour's end card says "$0.00 earned" (stage.js finish reads only `S.noMoney`).
  REV-NOMONEY-END's branch `claude/rev-nomoney-end` (`ea14e94`) fixes exactly this line.
- NIT-1: Harbour 1366, the gull sprite sits over the "Open the gate" label for a moment. NIT-2: Case Files 390, the "That's real skill!" banner covers
  the case-notes strip for a moment.
- Note: the page asks the server for `v2Comeback`; the candidate's server has no such function (src/V2Loop.js is not on it); the page catches it.
- Limits: answers through each game's own hook (the hooks its kit test uses), always right, 2.5 s think time on Harbour (the server pays only answers
  slower than 400 ms); stand-in voice; not a Chromebook.

## For COORD
grammar-g5-5 (Case Files) is ready to join 2a. The 3 Harbour lessons join when F1's fix is in (and F2 for money-off end cards, as everywhere).
