# Seat BLEND: HANDOFF (PROMPT-V4 section 4)

Session session_011aBuQsUyEB9yyCFTy1sAVr, 2026-12-16.

## Done
- `games/half.js`: `HALF.games` (every core game: name, picture from art/), `HALF.pick(lesson, own)` picks the game half: the lesson's own `game` > `HALF.map` (ready levels) > `stage/plan.js` (from program.json) > the family's game (words: Snowline, grammar: The Switch Yard). `ready` only when `HALF.map` names that game and skill.
- `stage/pv.js`: `PV.run` keeps `PV.L` and loads `games/half.js` and `stage/plan.js` itself (no lesson page needs to). After a passed check: ready → "On to <game>" opens the game; not ready → "On to <game>" shows `PV.soon` (picture, "Coming soon", Finish → stars); no game (`game: 'none'` or "none" in the map) → Finish.
- `mk.py` also writes `v2/app/stage/plan.js` (lesson → game, skill code, level text) from program.json.

## Next (exact)
1. Test on one lesson of each family (scratchpad script), look at the placeholder at 1366 and 390.
2. `v2/tests/half.js`: add a step for the placeholder.
3. CHANGES.md line; review queue line BLEND-1.

## Lesson data: how a builder names the game
In `PV.run({ ..., game: { game: 'snowline', skill: 'WS.G4.U03' } })` (makers pass `C.game`). `game: 'none'` when the lesson is the whole job. Ids: snowline, yard, sky-bridges, switch-yard, case, word-tower, harbour.
