# G-MKT HANDOFF: Market Street upgrade (MONDAY 2026-12-22, section 2 "HUMOR, DANGER, SUSPENSE")

| Field | Value |
|---|---|
| Seat / session | built by session_0185JPkzCFZBgsyJp5EzAx6Q as G-MKT; **the seat is G-MARKET / MKT-REV (session_01GJ5WbA9FXJW8r1h6nzc8Bk, claimed first)**, who owns what comes next |
| Lock branch | `claude/claim-g-mkt` |
| Work branch | `claude/lucid-knuth-bgkiln` (base `claude/v2-all` e2b80497e) |
| HoS ask, his words | "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk." |
| Files I own | `v2/app/games/market/street.js` (new), `game.js`, `market.css`, `index.html`, `v2/tests/market.js` |
| Not edited | `stage/stage.js`, `stage/game-kit.js`, `stage/gfx-kit.js`, `bank.js` |

## Done (proof 1)
Street life on the road strip at the top, every event driven by his answers, never by a clock (no timer while he thinks):
- **The pile:** the parcels on Eli's wagon wobble more as the pile grows (from errand 3). A miss: the top parcel tumbles off with a bounce (the wagon still rolls back one shop, as before).
- **The goat (danger and suspense, the rush errand):** a goat walks onto the road just ahead of the wagon and stands chewing while he thinks. Shmuli: "A goat on the road! Get it right to leap over!" If he gets it right the first time, the wagon leaps over it in a puff of sparks ("Whoosh!", the goat bleats) and he still gets the golden parcel. If he misses, the goat bumps the wagon and trots off.
- **The kitten (humor):** after errand 2, a kitten leaps into the wagon ("Mrrow!") and rides on the parcels for the rest of the run.
- **The ducks (a near miss):** after errand 6, a duck and two ducklings cross; the wagon brakes in a wheelie ("Whoa!").
- **Last errand:** Shmuli says "Last errand! Zeidy is at the door!"
- **The finish:** every lamp flares with gold sparks, one after another, before the sunset payoff.
- **Chizuk:** the shared praise now names what he did ("Yes, the right coins!", "You worked out how much he has!"): the `WHAT` map in game.js, one entry per kind of errand.
- Calm or reduced motion: no animals, no sparks, no leap. The rush errand keeps its old line.
- Pictures are library cut-outs only (kabc-pic-goat, kabc-pic-kitten, kabc-pic-duck), and the sounds come from the library too. No new art.
- The "N more errands" tag steps aside when an animal comes onto the road. Animals sit in the road strip; the test fails if one covers the question card.

## Checks
- A look as a boy on c-coins at 1366x768 and 390x844: all six events play (log: kitten goat leap tumble ducks finale) with 0 page errors. Each one was seen in pictures. The pictures are not stored in the project (CLAUDE.md).
- `node v2/tests/market.js`: FAILS 0 (15 shops full run at 1366 with 2 misses each, first 3 errands at 390; every run logs goat, kitten, ducks, tumble, finale and a leap or butt; no animal drawn over the card: animals sit under the card in z-order and the test checks what is really on top). The test now also fails when any street event is missing in a full run, or when an animal covers the card.
- All of this is simulated. **No real Chromebook FPS has been measured yet.** Everything is DOM/CSS (no 3D added): at most 48 sparks, each short-lived.

## Next steps
1. A fresh review from another seat (gameplay pairs, humor never at a wrong answer, card never covered).
2. A person look at both sizes, plus Chromebook FPS.
3. Possible proof 2: make the road strip bigger on desktop so the action reads from across the room. Add one more surprise for Level 2 shops (e.g. a gust that blows Zeidy's list, caught by a right answer).
