# REV-FIX-SNOWLINE-SKION: PASSED (0 MUST, 0 SHOULD, 1 NIT)

- Piece: `docs/v2-all/handoffs/fix-snowline-skion/SNOW-SKION.patch` (one line, `v2/tests/snowline.js` only; Snowline owner session_01GJ5WbBinfdatYX1gBAU2uy).
- Reviewer: session_013cXNjeb7kej1xYMnquy8eT, fresh (built, fixed and reviewed none of Snowline or its test).
- Base: claude/v2-all `215005a`, patch applied clean.

## Read
- game.js ~431: Ski on and the 3.5 s timer both call the same `on()` (guarded by `gone` and `R !== run`), so a card that moved on by itself goes to exactly the same next gate as a click. The test's `howNext = true` after either path is right.
- The new click waits 5 s; if `#skion` is gone the card moved on as designed and the run goes on; if it is still visible the error is thrown. A real 'Ski on does nothing' bug still fails: the card stays visible only until the 3.5 s timer, so... see NIT.
- Nothing in the game changed; no rule or gate is weakened beyond the race.

## Run
- `node v2/tests/snowline.js` with the patch: FAILS 0 (exit 0), 4 min 24 s, emulated Chromium (SwiftShader). Not a Chromebook.

## NIT
- A 'Ski on button does nothing' bug would now be hidden by the 3.5 s auto-advance (the card leaves by itself before the 5 s check). That was already true for a boy (he is carried on anyway), and the test elsewhere checks the miss card, so it is not a MUST. If wanted later: assert once, on a fast run, that clicking Ski on moves on before 3.5 s.
