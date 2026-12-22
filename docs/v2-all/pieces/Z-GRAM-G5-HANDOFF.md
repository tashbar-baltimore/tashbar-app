# Z-GRAM-G5 HANDOFF (seat Z-GRAM-G5, branch `claude/z-gram-g5-build`)

Job: build the 38 missing Level 5 grammar lessons (rows 16-34 and 50-68 of program.json Level 5 grammar, file g5-N = row N), each with
its Switch Yard level and half.js line; then retest the 30 built Level 5 lessons (Z-GRAM-5) after Z-GRAM-S1's maker upgrade lands.
Due: ready for final review 2026-12-26. Nothing goes live without Meir's approval: no pull request, no RULES KEPT / APPROVED line.

## Done
| lesson | code | game level | checks |
|---|---|---|---|
| g5-16 | GRAM.L05.13 -o plurals, group nouns | Switch Yard OG5 "Tomatoes and the Team" (q5a) | gr-check, tworight 0, choices, whocheck, robot 1366 + 390 to Done, game-mistakes clean |

## Next step (exact)
Build g5-17 (GRAM.L05.14 irregular plurals), g5-18 (L05.15 appositives), g5-19 (L05.16 possessive nouns), g5-20 (L05.17 plural
possessives), g5-21 (L05.18 prepositional phrases) the same way; then look at the screens, ask WS7 for review of batch 1 (g5-16..21).

## Decisions (and why)
- Practice and check are written mostly as acts (GR.tap, GR.build, GR.sort): at least 2 of every 3, so the S1 scene rule counts them
  once Z-GRAM-S1's gr-unit.js scene lands (content stays data; the maker draws the scene). S1 still shows for these lessons until then,
  like every other grammar lesson (one maker fix, not 38).
- Who's right? in Together cycles Tzvi Hirsch, Avrumi, Yehuda, Binyamin from g5-16 (and again from g5-50); big step = next in the
  cycle, check = the one after; the two wrong sides = the next two names. whocheck.js 0 windows.
- Game half: no Switch Yard / Case Files level existed for these 38 skills, so each lesson gets its own Switch Yard "pick" level
  (two levers, 20 cars) in q5a (rows 16-34) or q5b (rows 50-68), added with `z-gram-g5-tools/addlv.py`.

## How to run the checks
- `node docs/v2-all/pieces/z-gram-g5-tools/teach.js g5-16` (teach highlights, act counts) · `node docs/v2-all/program/gr-check.js v2/app/grammar g5-16`
- `node docs/v2-all/program/tworight.js grammar/g5-16 -v -w` · `node docs/v2-all/program/choices.js -v | grep -A5 g5-16` · `node docs/v2-all/program/whocheck.js`
- `G2ONLY=grammar/g5-16 node docs/v2-all/pieces/z-gram-g5-tools/run.js v2/tests/g2-math-pv.js` · `node docs/v2-all/pieces/z-gram-g5-tools/run.js v2/tests/half.js`
- `node docs/v2-all/program/game-mistakes.js switch-yard -v` · wire a lesson: `python3 docs/v2-all/pieces/z-gram-g5-tools/wire.py 16 GRAM.L05.13 OG5 "name" "does"` then `python3 docs/v2-all/program/mk.py`

## Open problems
- S1 (scene) waits on Z-GRAM-S1 (gr-unit.js upgrade); pull its branch in when it lands, then retest all 38 + the 30 built (Z-GRAM-5).
