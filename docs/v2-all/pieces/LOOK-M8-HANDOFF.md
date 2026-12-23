# LOOK-M8 handoff (session_011zsETL54W8wz3VReiHyLNA), 2026-12-23

| Field | Value |
|---|---|
| Seat | LOOK-M8 (MONDAY.md), claimed 14:08 UTC |
| Work branch | `claude/stoic-carson-8iyqos` |
| Base commit of `claude/v2-all` | b50e29e48 |
| Ask (Meir) | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new." Add a look record only where feel and words are at least 4. |
| Lessons | g8-math solve9 sys9 est9 pyth9 tran9 ang9 data9 table9 slope9 line9 exp9 nonlin9 (fn9 is with FIX-FN9; its look comes after that fix) |
| I built or fixed | none of them |

## Done so far
- Robot play on b50e29e48, emulated Chromium (not hardware): 12 lessons x (1366x768 all right, 390x844 with misses) = 24 plays, FAILS 0, every one to Done.
- Every screen at 1366 viewed on contact sheets (one per lesson).

## Found (shared cause, all 12)
- At 1366x768, a Together screen (often "Who's right?") is taller than the screen BEFORE he answers in every one of the 12 lessons (up to 267 px in tran9 we2, 239 in table9 we2, 212 in ang9 we2): the third boy's card or the Hint is below the fold, so he must scroll to see every choice. A real Chromebook browser shows about 650 px, so it is worse there. Same finding COORD made for reading (POOL-CHK-RD). Cause: `stage/pv.css` `.cards.who.long` cards are about 110 px tall each (64 px picture, big padding), stacked.

## Next step
Measure the fold on every screen (scratch copy of the robot test), build a compact Who's-right layout for short landscape screens in `pv.css` on this work branch only (NOT merged into v2-all while LIVE-TEST1 runs: a pv.css change stales every lesson's pass), prove it at 1366 and 390, hand it to COORD with the replay plan.
