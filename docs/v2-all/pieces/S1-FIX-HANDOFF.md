# S1-FIX HANDOFF

Seat S1-FIX (session_01BjtXCSm242N5Ftc7dM72), Monday core sprint, coordinator MON. Branch `claude/v2-all` only (merge, never force). Nothing goes live: no pull request, no RULES KEPT / APPROVED line.

## Batch 1: WS5-FIX, Grade 5 Word Study Units 1-14 (g5-words/ws1..ws14)

Taken over from WS5 (session_01T5wrcjgr9cy41TZCzVnzJU) 2026-12-22 ~03:50 UTC: no commit in g5-words since 2026-12-21 15:37; order WS5-1 (pictures for Units 1-14) is not in the Art Inbox (searched again 03:50, nothing named ws5-u0*). STATUS.md row WS5 says "taken over by S1-FIX".

**Done (commits aef8e43, 6408038, 62d890c):** every unit has a library scene (art rule a: reuse what fits), the piles sit on the scene's own places, he spells each word on the scene, and pieces grow on it. No unit shares a scene with its neighbour; no picture was ordered.

| Unit | Skill | Scene (library) | Piles on | He spells on | Grows |
|---|---|---|---|---|---|
| 1 | short vowels | ws3-u01-hardware | three bins | the counter | stump, wood |
| 2 | long vowels | ws4-sc-mail-cubbies | four cubbies | two empty cubbies | oak, yolk |
| 3 | you, moon, book | ws1-scene-sukkah | three hanging cards | the big board | bamboo, hoof, tuna |
| 4 | ar, air, or | ws4-sc-campout | three trail signs | the fourth sign | thorn, barge |
| 5 | every /er/ | ws4-sc-sprinkler | four splash pads | the wet ground | shirt, surf |
| 6 | aw, oi, ou | ws6-sc-boiler | three gauges | the boiler tank | coil, fountain |
| 7 | plurals | ws4-sc-zoo | three signs | the sign by the tiger | potatoes, tiger, bison |
| 8 | ed, ing | ws4-sc-basement-lab | four panels | the cutting mat | pipe, nozzle, screw |
| 9 | contractions | ws4-sc-purim-seudah | three baskets | the baskets | basket |
| 10 | closed syllables | ws4-sc-snow-fort | two block rows | the fort wall | goggles, kennel, valley |
| 11 | open syllables | ws4-sc-shop-row | two shop signs | the shop signs | comet, cavern |
| 12 | vowel next to vowel | ws3-u06-music | the hook rail | the wall by the stands | radio, piano |
| 13 | vowel teams | ws3-u16-ballfield | the infield | the scoreboard | footprint, faucet |
| 14 | le, al, el | ws1-scene-barn | three stalls | the board above the stalls | saddle, cattle, hay |

- Also fixed in the same pass (a lesson you change, you bring to the bar): Units 1, 2, 3, 4, 6 sorted by looks (whole words showed the vowel letters; the fresh reviewer of Grade 4 found the same, MISTAKES 7c). Each pile now has a `blank`, so the card reads "r?gh" and he taps to hear it.
- `mistakes.js` on all 14: 0 found (before: S1 on each). All 14 taken off `mistakes-baseline.json`.
- Robot `G2ONLY=g5-words/wsN`: all 14 reach Done at 1366 and 390 (first run); 6, 7 re-run after moving the spelling spot: pass; 1, 2, 3, 4, 6 re-run after the blanks: see Evidence.
- Looked at the screens myself (scale 1, scratchpad): fixed Unit 6 (letters crushed on the small window) and Unit 7 (word ran off the right edge).
- Order WS5-1 stays open: when it arrives, the ordered scenes can replace these (they were drawn for these units). Nothing in Units 1-14 waits on it now.

## Evidence
(filled in below as it comes)

## EXACT NEXT STEP
1. Fresh reviewer subagent scores ws1-ws14 (file `docs/v2-all/reviews/g5-words-ws1-14-s1fix.md`); fix anything under 3 or any wrong answer.
2. Regenerate: `python3 docs/v2-all/program/passes.py && python3 docs/v2-all/program/mk.py && node docs/v2-all/program/ledger.js`.
3. Batch 2: math FIX lessons failing only S1, oldest-quiet seat first (L-23 Grade 3: 14; L-45 Grade 4: 10, Grade 5: 9+; L-68 Grade 8: 6+, 7: 3, 6: 2), only when the owner has no commit in that grade folder for 2 hours; write the takeover in STATUS.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g5-words/ws1`
- `G2ONLY=g5-words/ws1 G2SHOTS=<scratch> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (about a minute a unit at both sizes)
- Scene coordinates: x, y are the centre in percent of the picture; `places` one per group (must equal the number of groups), `at` where the word is spelled.
