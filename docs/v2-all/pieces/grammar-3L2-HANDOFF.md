# HANDOFF: seat 3L2 (Grammar, Level 3)

Session: session_01BjE2DdT899YcWXEPcMi1ob (PROMPT-V4). Level split: `docs/v2-all/pieces/core-grammar.md` ("Level split").

## Done
- g3-1 (GRAM.L03.01, sentences and fragments: find the missing part and add it). Test: 1366 all right and 390 with misses reach Done, 0 fails. Looked at hook, big moment and Done at 1366.

## Next (exact)
- Batch 1 = g3-1 .. g3-5 on the cake story (g1-cake pages): g3-2 statements and questions (GRAM.L03.02), g3-3 capitals and end marks (MECH.L03.01, game The Case Files),
  g3-4 commands (GRAM.L03.03, the hidden subject "you"), g3-5 exclamations (GRAM.L03.04). Then program.json `lesson` lines, mk.py, audit, MISTAKES pass, review queue line.

## Decided, and why
- Files `v2/app/grammar/g3-N.js` + `.html`, engine `gr-unit.js` unchanged (3L owns it). `game: { game, skill }` in each lesson's data; the Switch Yard / Case Files have no Level 3 lines yet, so the stage shows "Coming soon".
- Pick choices are not shuffled by the grammar engine: the right one's place is varied by hand, and the right one is not always the longest (MISTAKES 3c, 7c).
- Decoy build tiles are -ing words ("licking"), which make a fragment, never another right sentence (MISTAKES 3).

## Checks
`G2ONLY=grammar/g3-1 node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (about 40 s a lesson).
