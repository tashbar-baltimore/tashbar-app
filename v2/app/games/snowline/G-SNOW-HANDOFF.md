# G-SNOW handoff (Snowline upgrade, MONDAY section 2)

| Field | Value |
|---|---|
| Seat / session | G-SNOW / session_01GJ5WbA9FXJW8r1h6nzc8Bk |
| Lock / work branch | `claude/claim-g-snow` / `claude/admiring-lamport-s63kus` (merged into `claude/v2-all`) |
| HoS ask (his words) | "fast answers and fast feedback; real steering and jumping, all the time; varied challenges and changing ground; ... danger that suits his age, big bursts in the scene" + "humor, danger, suspense" |
| Files I own | `v2/app/games/snowline/game.js`, `snow.css`, and only the `poof()`/`qkey` lines in `world.js` (shared with Cedar Peak, seat G-SKI) |
| Not mine | `stage/*.js` (CHIZUK, GFX-KIT), `games/cedar-peak/*` (G-SKI) |

## Done (2026-12-22)
- Snowline now runs the shared slope (`createWorld(..., { ski: true })`, same as Cedar Peak): the GFX kit (adaptive quality, spray, sparks, fireworks), bends to steer, bump rows to jump (Space / Up / tap the middle), and **4 sections that change every 4 gates**: Patrol Bend, Bumpy Meadow, Twin Pines (S-turns), Icicle Run (faster). The section name flashes gold under the HUD; a first-time tip says how to steer/jump.
- Gates rise only after the stretch (`W.segActive()`), on a straight calm piece: no clock while he reads; the word is on its card during the stretch.
- Fireworks at 3, 6, 10, 15 ... clean gates in a row (never on a miss).
- Humor: once a run in Twin Pines a gust drops a puff of snow on his hat (harmless wobble, "Plop!", one of 4 Reb Nosson lines). Never over the gates, never in the race, never in Calm.
- Grade 1 mountain: turns 70%, 2 bump rows not 3, Icicle Run only 5% faster.
- Pace log (`R.pace`, `R.idle`, `P.plays`) on the device, as in Cedar Peak.
- Every gate is still a real phonics/spelling answer; money, retries, How to do it, twists, the final sled race unchanged.

## Checks
- `node v2/tests/snowline.js`: 0 fails (bank, 23 gates at 1366 with 2 misses, 5 gates at 390, final stretch, twist, sounds).
- `node v2/tests/cedar-peak.js`: 0 fails (world.js shared).
- Looked at 1366x768 and 390x844 (SwiftShader, simulated): bend + spray + "Patrol Bend" tag visible, the card never covered; plop puff lands on him.
- **Not yet:** a real Chromebook FPS (target 45+, never under 30), a person look, a fresh review (another seat).

## Next step
1. Fresh review by another seat (REV-G-SNOW): play a WS.G2 and a WS.G1 level at both sizes.
2. Real Chromebook FPS (Dot).
