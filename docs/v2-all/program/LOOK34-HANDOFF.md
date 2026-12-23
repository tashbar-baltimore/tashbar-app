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

## Looked and passed (recorded)
- see looks.json entries with reviewer session_01T5wrcnaidNoUAFBazPzoZQ

## Notes for owners (SHOULD, not blocking)
- g4-38: "Build the title" offers only On/on as a real choice (no lower-case "mountain" decoy).

## Next step
Finish looks of the run-A lessons (g7 ws10 ws13 ws14, g8 ws4 ws5 ws6 ws8 ws9, g3 ws8 ws12) and run-B (g3 ws20 ws21 ws24 ws28, g4-10 g4-12 g4-14), record, regenerate passes/ledger.
