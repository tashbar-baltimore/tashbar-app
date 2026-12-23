# G-CASE-3 handoff: The Note Chase, fresh playtest + fixes (2026-12-23)

| Field | Value |
|---|---|
| Seat / session | G-CASE / session_01GJ5Wb9rCr5kTm3eaSPBo7d (took over 14:35 UTC: THE NOTE CHASE released 02:27 UTC "fresh review free to take", two-hour rule) |
| Lock branch | `claude/claim-g-case-3` |
| Work branch | `claude/magical-carson-5eqdm0` (base `claude/v2-all` bb302286b; takes in `claude/nifty-einstein-h87w41` dc2323229) |
| HoS ask, his words | "Games go ABOVE Midbar Dash: real action that answers at once ... quick decisions that need the skill ... Never a quiz in a new skin." |
| Files I own | `v2/app/games/case/` (game.js, chase.js, world.js), `v2/tests/case.js` |
| Not mine | `stage/stage.js` (CHIZUK), `stage/gfx-kit.js`, `stage/game-kit.js` |

## Done
- Took the chase in (it had never reached v2-all) and played it as a boy: 1366 M1 x4, 390 S1 x5, 390 G411 x3, with misses. Review: `docs/v2-all/reviews/case-chase-rev1.md` (scores 3-5, graphics 3, sound not heard).
- Fixed D1 stalled run (desk timer hid the next note), D2 page error at the catch, D3 gate wait hint + Enter at a gate, D4 sprint to the chosen gate (verdict in about 1-1.5 s, was 3-4.5 s). Replayed after: 0 stalls, 0 page errors.

## Checks
- `node docs/v2-all/program/run-test.js $PWD/v2/tests/case.js` (about 8 min): see the MONDAY row for the latest count.
- Boy playtest script (scratch, not in the repo): build to a folder, serve it, play `?lv=M1` / `S1` / `G411` at 1366x768 and 390x844 with real keys; it flags any note that is live under a hidden desk.

## Exact next step
1. Another session: a fresh look at D1-D4 at both sizes (my fixes), sound on a real device.
2. Dot: Chromebook fps at `?lv=M1` (`__case.state().chase.fps`, `__case.log()`).
3. When CASE-RUN arrives: swap the runner cut-outs for the run / leap / bump cells (`docs/art-orders/CASE-RUN.md`).
4. CHIZUK owner: the "You fixed it!" line on a sister note (review, "For other owners").
