# LOOK-34 handoff (session_01T5wrcnaidNoUAFBazPzoZQ, took over 2026-12-23 06:25 UTC)

Work branch `claude/busy-wozniak-uwkcwf` (pushed into `claude/v2-all`). Base: v2-all 6c16eba58 + the earlier owner's 85ba5cb15 fixes (g4-8 g4-10 g4-14 g4-20 g4-37), merged.

## How the look is done
- Robot play with a picture of every screen: `G2ONLY=<pages> G2SHOTS=<dir> node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js` (1366 all right + 390 with misses).
- Contact sheet of every screen per lesson and size (PIL), read for the teaching gate (new rule shown in Watch me before the check asks it), words, layout.
- Record: `node docs/v2-all/program/look.js add ...` only for lessons this session did NOT change.

## Found and fixed (so these 4 need a look by ANOTHER session)
- Who-is-right cards overflow when an answer is one long word (measured all 874 card sets in every lesson at 1366 and 390 in a real page; only 3 sets overflowed, plus g4-28): g4-1 (A statement / A command), g4-8 (monkeyes), g4-28 (dangerousest / more dangerous). Fix in the lesson: full answers over 14 letters, so the engine stacks the cards in rows. No engine change.
- g4-37: the check asks "Is the trail wet?" asked Dovid. (? inside, asked small) but no Watch me said it; 2 steps added to the "Said after" card.
- Replayed g4-28 g4-37 (FAILS 0, both sizes); g4-1 g4-8 replay running.

## Looked and passed (recorded in looks.json, reviewer session_01T5wrcnaidNoUAFBazPzoZQ): 25
- grammar g4-7 10 12 14 18 20 22 32 36 38 39; g3-words ws8 ws12 ws20 ws21 ws24 ws28; g7-words ws10 ws13 ws14; g8-words ws4 ws5 ws6 ws8 ws9.
- Teach 3 (listed why): g3 ws24 (check spells 'blue', only 'blew' shown), g3 ws12 (oi checked, not modelled this lesson; Level 2 review).

## Notes for owners (SHOULD, not blocking)
- g7 ws14: multicolored split multi + col + ored (better multi + color + ed). g8 ws6: kitchenette tiles kitch + en + ette.
- g4-38: "Build the title" offers only On/on as a real choice (no lower-case "mountain" decoy).

## Next step (for another session, not this one)
Person look + look.js add for g4-1, g4-8, g4-28, g4-37 (this session changed them, so cannot record them). All 4 replayed at both sizes FAILS 0 on 2088d2c02; rules recorded.
