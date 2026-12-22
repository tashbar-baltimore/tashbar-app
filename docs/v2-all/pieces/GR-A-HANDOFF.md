# GR-A HANDOFF (Monday core: grammar maker scene, S1)

Seat GR-A, session_01XZmJ1esC8PRGMFVcPzDzCV, branch `claude/core-gr-a`. Board row: `docs/v2-all/STATUS.md` section Q.

## Done
- `v2/app/grammar/gr-unit.js` (the maker, one change for all 215 grammar lessons):
  - **Scene** (S1): `PV.run({ scene })` from each lesson's own story picture (`C.hook.pic`, already in art/); grows = pinned notes (`/pics/game-e4-note.webp`, catalog row exists) in two rows along the top, one per first-try right answer; Done shows the scene he grew. `C.scene` overrides any part (`pic, alt, at, grows, off`); `C.scene = false` keeps the old screens.
  - **Choice questions become acts on the scene**: every `pick` (warm-up, together, practice, mixed, check, big moment, What went wrong fix) plays as the Word Study "put it in" kind: the choices are cards, he puts the right one onto the note on the scene (`at`, default bottom band x50 y82 w92). A sentence with a gap `___` sits on the note with the gap empty. `who` (Who's right?), `findall`, `wbuild`, `sort` stay as they are.
  - **Big moment**: its own picture (`C.big.pic`) is the scene for those steps; each fixed line goes onto the note.
  - **M3c / M7c**: cards are shuffled each time (except `keep`, an order that means something; a gap word is always shuffled); `shufPicks` on by default.
  - **Voice not cut off**: a scene question says its title, then the whole question; the second line goes on from the first instead of restarting (maker wraps `STAGE.speak`, only when the new line starts with the line being said).
- `node docs/v2-all/program/mistakes.js grammar`: **215 lessons, 0 found** (was 292: S1 215, M3c 70, M7c 7).

## Next step (exact)
1. Robot: `node /tmp/.../gr-robot.js` (runner: launches chromium, sets G2ONLY to grammar pages, calls `v2/tests/g2-math-pv.js`) for a sample per grade at 1366 and 390 with misses; then all grammar pages.
2. Screens at scale 1 for a sample of each grade; fix crowding at 390.
3. Remove passing grammar lessons from `docs/v2-all/program/mistakes-baseline.json`; STDAUDIT + audit.py; `ledger.js`; `core.js`.
4. Ask GR-B (or any non-builder) for a fresh review of a sample per grade; record in `docs/v2-gallery/reviews/`.

## Decisions
- No engine (pv.js) change: a shared-engine change would void other subjects' kept passes. All in the maker (+ a small maker-local style).
- No `look.why` excuse anywhere.

## Open problems
- none yet

## Checks
- `node docs/v2-all/program/mistakes.js grammar`
- robot: `G2ONLY=grammar/g3-5,... node <runner>` (see above)
