# HANDOFF: the 2.0 lesson-to-game handoff (claude/v2-handoff)
- Done (2026-12-15): `v2/app/games/half.js` + `PV.check` gold button + yard `from=lesson`; g2-math pv1-pv4 → The Builders' Yard. Test `node v2/tests/half.js` (all ok); `G2ONLY=pv1` of `v2/tests/g2-math-pv.js` still reaches Done (it sets `__noHalf`).
- NEXT: add Snowline's lines to `HALF.map` when the 2.0 phonics lessons exist (Snowline must then read `?skill=&from=lesson` like the yard: first unpassed level of the rung, "Back to the lesson" on the end card).
- Decided: the game opens in a full-screen frame over the lesson (the lesson keeps its state and shows Done after); a missed SHOW ME (both sets) gets "Finish" (the re-teach), not the game; the gold button after a pass names the game.
- Card: docs/v2-all/pieces/handoff.md (includes the alignment table for every game).
