# NARRATION: Watch me lines said to the end, and a Skip (MONDAY START HERE seat NARRATION)

Seat NARRATION, session_01A6aeydztWpWNa5jWaPmiTk, claimed 2026-12-22 06:13 UTC (lock `claude/claim-narration`), after GFX-KIT.

## Done
- **COORD-ROUTE-6 `NARRATION.patch` adopted** (sha256 bb312b381976, from `claude/sharp-pasteur-fsa9zw`; applied cleanly to v2-all 191a7d184 with small line offsets): `STAGE.speakThen` / `STAGE.whenQuiet` in `stage/stage.js`; the four Watch me engines wait for the line (`g1-math/mworld.js` MW.watch, `reading/rd-room.js`, `g2-words/ws-unit.js`, `stage/pv.js` PV.sceneDemo and the spell word); tap a Watch me line to hear it again. It replaces COORD-ROUTE-5's `WS-WATCH-WAIT.patch` (not applied).
- **Skip added once, in the stage** (`STAGE.skipButton` / `skipWatch` / `skipOn`, style `.st-skip` in `stage/stage.css`): every Watch me (a screen with `ol.demo`) gets one plain Skip (48 px, not gold; the gold one stays Next). A tap stops the voice and runs the remaining steps at once and silently to the demo's end; the lines stay to read; the Skip goes when Next comes. Callers changed by one line: PV.sceneDemo and ws-unit's closing line stay silent after Skip.
- **Test `v2/tests/watch-skip.js`** (coins, Campout t0044, g3-words/ws1, g2-math/fact1, at 1366 and 390, stand-in voice): no line cut before it is said; one plain Skip, 48 px+, on screen; Skip ends the demo silently (0.2-1.6 s; fact1 5.1 s because its pieces still slide in) and goes away. **8 ok, 0 fail** on this machine.
- **COORD's walker** on the patched build: coins 17 lines, 0 cut; Campout t0044 24 lines, 0 cut.
- Looked at (scale 1): coins teach1 at 1366 and ws1 at 390: the Skip sits under the 🔊, before the lines, plain.

## Open
- **A real Chromebook listen** (not possible from here): open g1-math/coins and reading/t0044 with sound on; listen to teach1 to the end in each; tap Skip once. Write the result apart from these simulated runs.
- The callers' owners (L-K1 mworld, RD-CORE rd-room, the WS maker for ws-unit) only need to know: the next line now waits for the voice.
