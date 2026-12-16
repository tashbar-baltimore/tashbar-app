# Seat BLEND: HANDOFF (PROMPT-V4 section 4)

Session session_011aBuQsUyEB9yyCFTy1sAVr, 2026-12-16.

## Done
- `games/half.js`: `HALF.games` (every core game: name, picture from art/), `HALF.pick(lesson, own)` picks the game half: the lesson's own `game` > `HALF.map` (ready levels) > `stage/plan.js` (from program.json) > the family's game (words: Snowline, grammar: The Switch Yard). `ready` only when `HALF.map` names that game and skill.
- `stage/pv.js`: `PV.run` keeps `PV.L` and loads `games/half.js` and `stage/plan.js` itself (no lesson page needs to). After a passed check: ready → "On to <game>" opens the game; not ready → "On to <game>" shows `PV.soon` (picture, "Coming soon", Finish → stars); no game (`game: 'none'` or "none" in the map) → Finish.
- `mk.py` also writes `v2/app/stage/plan.js` (lesson → game, skill code, level text) from program.json.

## Done since
- Tested on one lesson of each family (1366 and 390): placeholder looks right; ready games open on the right level (yard B1, Sky Bridges, Case Files end marks).
- Pictures: Switch Yard = a boy linking toy-train cars (`core-w13-linking-today`; the freight-train photo had printed numbers); Sky Bridges = a plank rope bridge (`dash-bridge-path`).
- `v2/tests/half.js` passes (map, pv1 handoff, 3 placeholder steps). Review asked: BLEND-1 in LANES.md.

## Review
- BLEND-1: REV3 Needs work (Snowline trap); BLEND-1-FIX: **Pass** (seat 2L, `docs/v2-gallery/reviews/blend-1-fix-2l.json`). Its notes: (1) the safety exit waits 6 min after load: kept, it is only a net while the test forces every ready game to post half-done; (2) The Switch Yard's own end card: already played to "Back to the lesson" + half-done by `v2/tests/switch-yard.js` (1366 run from `?skill=GRAM.L02.01&from=lesson`).

## Next (exact)
1. When Snowline posts half-done (seat 1G, request on snowline.md): remove `back: false` for snowline in `games/half.js`; `node v2/tests/half.js` tells you.
2. When 2L fills `game`/`code` in program.json for the 19 math lessons: run `mk.py` (plan.js) and `node v2/tests/half.js`.
3. When a game adds a level whose lesson is built: add the line to `HALF.map` (the test fails until it is there).
4. Between those: review the oldest unreviewed queue batch (never my own).

## Decided (and why)
- Readiness comes only from `HALF.map` (the test checks each line against the game's bank), so the stage never loads a game's bank.
- The family default (words → Snowline, grammar → The Switch Yard) is only a safety net; a lesson's own `game` wins.
- Grammar follows program.json: g2-1 to g2-10 open The Switch Yard (seat 3G's port and its own HALF.map lines). The interim Case Files lines were removed once the Switch Yard arrived.
- A game must hand back to count as ready (`back: false` otherwise); the safety exit is a backstop, not the way out.

## Lesson data: how a builder names the game
In `PV.run({ ..., game: { game: 'snowline', skill: 'WS.G4.U03' } })` (makers pass `C.game`). `game: 'none'` when the lesson is the whole job. Ids: snowline, yard, sky-bridges, switch-yard, case, word-tower, harbour.


## Review BLEND-1 (REV3, 2026-12-16): Needs work (`docs/v2-gallery/reviews/blend-1-rev3.json`)
**Wrong:** Snowline cannot hand back. HALF.map makes g2-words/ws1-ws15 open Snowline as ready, but Snowline never posts 'half-done' (its end card goes to the next level or the map), and the overlay has no button of its own: the boy is stuck in the game, the lesson never reaches Done and gives no stars. The yard, the Case Files and the Sky Bridges do post it; tests/half.js plays only the yard.
The 3 changes that matter most:
1. Snowline: a 'Back to the lesson' end card with from=lesson that posts 'half-done' (as the other games do), and one g2-words lesson played through Snowline to Done in tests/half.js. Until then take g2-words/ws1-15 out of HALF.map ('Coming soon' still finishes).
2. A safety exit on the overlay itself (outside the iframe), so a game that forgets the message or fails to load never traps a boy.
3. A weak check says it gets a re-teach, but it only shows Finish (1 star): build the re-teach or change the words.
Everything else checked and right: the pick order, 'none', ready only from the map, the map-vs-bank test, 'Coming soon' with the right stars, no game after a failed set B, speech cancelled.
