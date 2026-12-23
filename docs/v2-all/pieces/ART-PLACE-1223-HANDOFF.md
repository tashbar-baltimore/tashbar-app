# ART-PLACE 2026-12-23 (session_01T4M7XpGgVKnavCcFQcK2yA): art pool placements and one order

| Field | Value |
|---|---|
| Seat / session | art pool (ART POOL rule, no seat) / session_01T4M7XpGgVKnavCcFQcK2yA |
| Lock branch | `claude/claim-art-ord6-meas2` |
| Base commit of `claude/v2-all` | 2ed006fb5 |
| HoS ask | "Place ready art immediately. Request exact missing assets to the art pool." |
| Files I touched | `v2/app/g5-math/ord6.js`, `v2/app/games/cable-car/{game.js,cable.css,HANDOFF.md}`, `stage/pv.js` (opt-in `it.onStep` in the expr kind, CHANGES.md), `art/` (8 files + rows), `docs/art-orders/{G5-ORD6,GAME-MEAS-2,G5FRAC-KIT}.md` |

## Done
- **G5-ORD6 PLACED** (g5-math/ord6): the market bill. MISTAKES 0; robot Done at 1366 (3 stars) and 390 with misses (2 stars), FAILS 0; looked at both sizes.
- **GAME-MEAS-2 PLACED** (The Last Cable Car): gallon jugs + quarts, the balance on weight compares, a keepsake per stop. `v2/tests/cable-car.js` 5 ok 0 fails; game-mistakes 540 clean; looked at both sizes.
- Art library check (`tests/lib/art.js`): 0 fails.
- **G5FRAC-KIT ORDERED** (4 pieces, OPEN) for ufr6 / mfr6 / dfr6 (feel 3 because the pieces are drawn in code).

## Next step (exact)
- When G5FRAC-KIT rows say READY TO PLACE: place as written at the foot of that order, then a fresh review of ufr6/mfr6/dfr6 (feel 4+).
- Now, not waiting on art: mfr6 serve act can use the library `bake-kugel-pan` (owner L-45-G5FRAC; quiet since 12-21 17:34).

## Not done / open
- ord6 and Cable Car need a fresh reviewer's look record (VERIFY look) on the new versions; not by this session (builder).
- Cable Car: no real Chromebook frame rate (DOM + CSS only; simulated runs only).
