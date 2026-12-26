# JOURNEY-G24-GAMES — DONE (session_012D4Av6HF3r7TXAumKnNgpV, 2026-12-26)

**What:** the G2-4 twin of JOURNEY-G57-GAMES. Made-up G2, G3, G4 boys signed up one at a time by a made-up teacher; candidate `4bf441eb4`,
real server code, real approved list. Each first-rung lesson answered by taps, then its linked game PLAYED to its own end (drivers.js: right
answers at a boy's pace, 1.3-2.3 s, through each game's own hook), v2GameStart/v2GameSave must be accepted, lesson saved, desk and a fresh
sign-in move on; money off (default) and on (V2B_TEST_MONEY=on).

**Run** (candidate checkout with v2, src, server, tests, art; this folder at docs/v2-all/handoffs/journey-g24-games/):
`JG=G2,G3,G4 JW=1366|390 [JMONEY=on] [JONLY=Math,...] node docs/v2-all/handoffs/journey-g24-games/journey.js` (about 60 min a size).
Drivers: cedar-peak, focus-cart, case are mine; yard, snowline, switch-yard, word-tower (and sky-bridges) are JOURNEY-G57-GAMES' loop, credited.

## Results (12 lesson+game pairs a run)
| Run | Result | Log |
|---|---|---|
| 1366, money OFF, candidate as is | 81 ok, **24 FAIL, all M1** (4x "$0.22 earned", 20x "$0.00 earned"); everything else passes | run-1366-money-off.txt |
| 390, money ON, candidate as is | **FAILS 0**, 81 ok | run-390-money-on.txt |
| 390, money OFF, **with NOMONEY-END.patch** | **FAILS 0**, 81 ok; no amount anywhere | run-390-money-off-WITH-PATCH.txt |
| 1366, money ON, with the patch (G2 math, grammar) | FAILS 0; amounts still shown and right | run-1366-money-on-WITH-PATCH-g2.txt |

Games played: G2 cedar-peak, G3 focus-cart, G4 yard; snowline, switch-yard, word-tower for every grade. **Every game save accepted in every
run (0 refused, no 'time')**: e.g. cedar-peak 20/20, snowline 14-20, focus-cart 16/16, switch-yard 4-13, word-tower 7-9, yard 1/1. Game times
49-244 s. Every lesson saved; the server moved each boy on in all 4 subjects; fresh sign-in shows the next lessons.

**Money ON (server amounts; each end card matched the server's sum):** a lesson $4.50-$7.50; a whole game: cedar-peak $0.80, snowline $0.80,
focus-cart $0.50, yard $0.28, switch-yard $0.10-$0.44, word-tower $0.06-$0.12. Games pay a small share of a lesson (HoS rule 7 holds).

## Findings
- **M1 (MUST, stage/COORD): money OFF (the Monday default) but the end cards say money was earned.** Cedar Peak and Snowline end cards say
  "$0.22 earned" while the server paid nothing (his jar: balance 0); every other game end card and every lesson Done prints "$0.00 earned".
  Cause: `v2/app/stage/stage.js` finish line hides the amount only for `?nomoney=1`; the server's `nopay` answer (stage/server.js) only adds
  body.st-nomoney, which hides the jar (stage.css) but not this line. **Fix: NOMONEY-END.patch** (one line: also hide when body has
  st-nomoney); tested above, money off shows nothing, money on unchanged. Shared stage code: COORD applies it; I changed nothing.
- **N1 (NIT, G-CART):** opened from a lesson, the Downhill Run end panel's gold button is "Race <next course>" and "Back to the lesson" is
  the small one; Cedar Peak, Case Files and the others make "Back to the lesson" gold.
- **N2 (= G57-GAMES G1):** Yard sends 2 v2GameStart per play, saves once.
- **N3 (= G57-GAMES G2 question):** per-game pay differs widely (snowline $0.80 vs word-tower $0.06-0.12 for a whole game).
- Note: my driver never holds Gas in the Downhill Run, so 15/15 right still finished 4th (1 star); the G-CART review showed a gas-holding
  racer wins. Not a fault.

## Limits
Hook answers, always right (no misses); not real keys or taps (each game's kit test does input); first rung only; Chromium at
Chromebook/phone size, not a real Chromebook; Case Files not reached on the real first day (only G3 g3-3 on a candidate-only day; driver
written, not run end to end).
