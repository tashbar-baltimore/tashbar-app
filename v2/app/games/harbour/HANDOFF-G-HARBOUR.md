# G-HARBOUR handoff: The Harbour Pilot upgrade (MONDAY section 2)

| Field | Value |
|---|---|
| Seat / session | G-HARBOUR / session_01GJ5WbBuoCoXB8ax7m62CBj |
| Lock branch | `claude/claim-g-harbour` |
| Work branch | `claude/elegant-shannon-qm7qmm`, merged into `claude/v2-all` after each step |
| Base commit of `claude/v2-all` | cbf172d20 (claim) |
| HoS ask, his words | "real steering and jumping ... danger that suits his age, big bursts in the scene ... humor, danger, suspense ... a reward he feels"; "Improve existing games and share mechanics rather than building from scratch" |
| Files I own | `v2/app/games/harbour/*` (game.js, fx.js, harbour.css, bank.js, index.html), `v2/tests/harbour.js` |
| Shared files NOT edited | `stage/stage.js` (CHIZUK), `stage/game-kit.js`, `stage/gfx-kit.js` (GFX-KIT), `games/half.js` |
| Tests | `node v2/tests/harbour.js` (bank, map, a whole stretch at 1366 and 390) |

## The move is still the math
The lock is the decimal: he fills the water to the mark (drag, the place-value buttons, or the keyboard), reads the gauge, or works the
price on the pad. Right or wrong is only `HARBANK.judge`. Nothing below changes an answer, adds a timer, or covers the question.

## Done (12-22)
- **The scene moves and answers back** (`fx.js`: one pooled, capped 2D particle canvas, the GFX.fx idea without three.js; the loop runs only while something is alive):
  - right: spray where the water pours, the gate lifts with a splash, the boat surges out of the lock, the lock drops away and the next one rises into place (about 1.3 s, was 1.7 s of a still screen);
  - miss, filled too high: the water sloshes over the wall onto the quay (the keeper shakes it off: "Whoa! The water sloshes over!"); too low: sand from the sill ("Scrape! The boat sits too low."); a wrong reading or price: the gate rattles. The plain why line and the gold mark stay as they were;
  - humor: on 3 in a row a gull hops aboard and rides on the boat (it stays after a miss: a miss is never punished);
  - surprise: after locks 4 and 8 the ferry's horn and a big wave rock the boat (between questions, never while he thinks);
  - suspense with no clock: **the sun sets lock by lock** (sky and sun move with the locks he climbs); the last three locks are "the last light" (boss music, the shul glows on the ladder): "The sun is low. Three locks to Shabbos!";
  - weather: snow in The Snow Locks (c6), rain and a dark sky in The Storm Channel (c7);
  - progress he can see: a ladder of 12 locks up to the shul beside the lock (1366; the top bar on a phone);
  - the win: fireworks over the shul when he reaches the top, then the payoff; 10 in a row also sets off fireworks;
  - replay: the end card shows "Best run: N in a row · Locks climbed in all: N" and "New best on this stretch!";
  - chizuk: the shared praise names what he did (`S.right(btn, { what: 'the mark' | 'the reading' | 'the answer' })`); the game's own canned "The gate opens!" lines are gone.
- **Keyboard** (PAD-KEYS for this game's own pad): digits, point, Backspace/Delete, Enter; on the water Up/Down one small mark, Shift or Page Up/Down one tenth.
- **Pace log**: each answer's time and first-try flag in `R.pace`, kept at the end in `window.__harbourPace` (answer pace against paper).
- **Calm** (GKIT.still): no rocking, no flying lock, no peck, at most a few drops, no fireworks show, no weather.
- **QA fixes**: 166 lines said "1 tenths", "1 hundredths", "1 small ones" (fixed once in `bank.js` `one()`); step buttons were 46 px (now 48);
  the Math map (`program.json`) still said 7 lessons open Harbour or "The Bakery (to come)", but since 12-20 (8613b2f2d) they open The River Run (efr5 W1, mix5 W2, dec5 W3, afr5 W4, ufr6 W5, mfr6 W6, dfr6 W7): rows corrected to match `half.js`; the Harbour test now expects the 6 decimal lessons that really open it.

## Checks
- `node v2/tests/harbour.js`: 4 ok, 0 fail (bank 4500 items, map 6/6, whole stretch at 1366 T2 and 390 K1).
- Looked at 1366 and 390 (simulated, SwiftShader): T2 read and fill, N1 storm with a miss and the last light, the top. Chromebook FPS: not measured yet (Dot).

## Next step
1. A fresh review (not this session) of the run at 1366 and 390 (T2, Q1, N1), scores and wrong answers in `docs/v2-gallery/reviews/harbour-g-rev1.json`.
2. Then: FOCUS-TRAINING second job (a look-alike to skip) is still missing in this game; River's crates are the model to share.

## Open
- Real Chromebook FPS (target 45+, never under 30).
- `v2/tests/game-mistakes.js` is red on word-tower G7c R5-7 (RD5-BUILD's, not this seat's).
