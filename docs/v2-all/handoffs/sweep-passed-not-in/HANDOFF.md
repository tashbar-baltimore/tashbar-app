# SWEEP-PASSED-NOT-IN (session_01T5wrco47A5hZZ6LhGnpp1T, DEC26)

**Job:** find fixes that PASSED review after candidate `4bf441eb4` but are not in candidate `d3aa60cd8`. Stack the ones that apply cleanly on `d3aa60cd8` and run each one's own tests, so COORD can take them in with one patch. Evidence and packaging only: I review nothing, and nothing here is new code.

Branch `claude/sweep-passed-not-in` = `d3aa60cd8` + `SWEEP.patch` (v2/ only, 12 files).

## In SWEEP.patch (each PASSED, each applies clean to d3aa60cd8)
| Fix | Commits | What a boy gets |
|---|---|---|
| FIX-WBUILD-FIRST-CAP | `15d2a5d25` (REV PASSED DEC25 22:20) | A sentence built in another right order ('Soon Shmuli will come back.') is judged right. Before this fix, 53 right orders in 21 grammar lessons were judged wrong. |
| FIX-G3-67-ALTS | `83a8975f9` (REV PASSED DEC25 ~23:00) | g3-67 accepts only standard Grade 3 orders. |
| FIX-G3-67-SETB | `cc895ec72` (REV PASSED DEC25 23:05) | Test only: the planned miss in g2-math-pv picks a truly wrong order. |
| FIX-G1-ADDSUB-CHECK | `6b7043252` (REV PASSED DEC25 22:54) | Test robot only: the miss on 10 − b. |
| FIX-K-GAME-PAY-2 | **`984075450` + `41d8249dd`** (REV PASSED DEC25 22:24 on `41d8249dd`, which holds both) | **K Numbers / K Shapes: the round's clock starts at Play.** Without it, on d3aa60cd8, play-k1 with the new check says: "K Numbers: Peek sent his round but the server accepted 0 of 20 saves (refused: time ×20)". A K boy's game round is not kept and pays nothing. |
| G-FLIGHT FLIGHT-CLOCK | `67b1fb9e0` (REV-G-FLIGHT-CLOCK PASSED DEC25) | Valley Flight keeps real time on slow frames (route turn 26-40 s → 7-10 s at 4 fps). |

## Left out (for their owners / COORD)
- **G-HARBOUR canal chain** (`8330d58d8`..`ea111cf`, REV-G-HARBOUR-CANAL-2 PASSED): built on a different base, so the last commit alone is not the reviewed whole. The Harbour owner should rebase it on the candidate if it is meant for Monday.
- **Game depth chains** (Market depth/counter, Bake depth 2, Yard 5B, Trail stops, Downhill polish, Orbital 8, River 9, Flight depth 1): these conflict with the candidate. They are game-owner lanes and probably not meant for the frozen candidate.
- **K1 pilots** (Number/Shape overhaul, Bakery, Snow, Sky, Market): private pilots with their own patches, so not swept.
- **SHARED-AUDIO `fdd9384e1`, KIT-SOUND-TIME `2a556741a`**: they apply clean, but they change sound in every game, so COORD decides (not stacked).
- **KABC R6-CLOCK `12b974f60`**: already flagged by Enterprise (run 15 shards 7/10).
- **FLIGHT-TURN-WAIT** (mine, DIAG-FLIGHT-TURN-R15): waiting for its review (REV-FIX-FLIGHT-TURN-WAIT).

## Checks on the stack (local, real server code)
- `wbuild-cap.js` FAILS 0 OKS 25
- `server-pay.js` FAILS 0 OKS 4
- `play-k1.js` PK1ONLY=K,G1: 1366 FAILS 0 (Peek 11/11 accepted, Sky Bridges 16/16); 390 FAILS 0 (11/11, 14/14)
- `flight.js` (d3aa60cd8 + FLIGHT-CLOCK + FLIGHT-TURN-WAIT, 2 cores kept busy): 11 ok, 0 FAIL
- `g2-math-pv.js` (via runner) G2ONLY grammar/g3-67, g1-math/addsub, grammar/g3-71, g6-35, g5-49: each FAILS 0 OKS 2 (1366 and 390 with misses)
- Harbour is unchanged by this stack.

**Note for anyone running tests:** the v2/tests files are modules (`module.exports = async function (browser)`). Some, like g2-math-pv.js, print nothing and exit 0 when run with `node file.js`. Run them through a runner that passes a browser (tests/v2shard.js, or `node runmod.js <file>`).

## Next step
COORD: apply `SWEEP.patch` to the candidate (or pick rows), then run the next exact run.
