# G-CASE-5 HANDOFF (Case Files, session_012D4Av5Bh9jDPnjBu8vZejf)

| Field | Value |
|---|---|
| Seat / session | G-CASE (taken over 2026-12-25 13:35 UTC, two-hour rule: quiet since 12-24 06:50 UTC) / session_012D4Av5Bh9jDPnjBu8vZejf |
| Lock branch | `claude/claim-g-case-5` |
| Work branch | `claude/laughing-ptolemy-u49b6q` (on `claude/v2-all` e568113 + the prior owner's Pause commit 9cce210df, cherry-picked) |
| HoS ask, his words | DEC24 22:16 ET: "kids appear to walk backwards ... characters face travel ... camera follows naturally ... pursue visible evidence, trace clues to actual destinations ... no static quiz interrupting movement" |
| Files I own | `v2/app/games/case/*`, `v2/tests/case.js`, `docs/art-orders/CASE-RUN-2.md`, this folder |
| Shared files NOT edited | `stage/*`, `game-kit.*`, `gfx-kit.js` |

## Baseline (before), played at 1366 and 390
Chase mode (default): Avi and Dov are the FRONT cut-out `game-e4-boys` turned to the camera while they run away down the street = they
look like they run backwards (Meir's complaint). Reb Tzvi ran beside them on the walk, also front-facing. The chapter's place never shows
in the chase (endless street). "Case notes 0 of 5" lives only in the HUD chip.

## Done (proof 1)
Catalog picks: 012 banking/turning (face travel), 025 natural character motion (stride frame by distance), 021 authentic silhouettes
(Dot's back-view art, already in the library, never placed), 027 moving landmarks (the place approaches with every right note),
002 world-linked correctness (the catch is made at the place's door), 051 skill-earned visible progress (case-note scrap dropped only by a
right answer, snatched up in the street), 044 distinct success cue (page + sparkle on pickup).
- Boys: `game-e4-boys-run` 4-frame back strip, frame = floor(distance / 0.8 m) % 4; leap-from-behind in the air; laughing bump on a hit or
  wrong gate; turn round (quick squash turn, none in Calm) to the front picture only when the note is in hand.
- Reb Tzvi: never moves along the street (no back art yet). Waits ahead facing the boys (small wave); once passed, runs in from an
  alley ahead with the side strip `game-e4-tzvi-run`, facing his direction. Art order `docs/art-orders/CASE-RUN-2.md` for the back view.
- Place: c1 stalls + baker, c2 post office, c3 Herald, c4 Town Hall, c5 print shop, c6 shul + Reb Ephraim, c7 the bridge; 95 m away at the
  start, 55 m + 40 m x notes-left during the run, 12 m (its door) at the catch.
- Test: `v2/tests/case.js` samples facing every 100 ms in the 1366 chase run (no front pose while running, >= 8 stride frames, a leap,
  Reb Tzvi never moves along the street facing us, side run faces its way, place nearer).

- Witness (W.visit, second case note): was a no-op in the chase; now steps out at the door of the place they run to (c1 baker, c2 clerk,
  c3 the men by the Herald, c4 the porter, c5 the workers), facing them. The place and witness keep their colour through the dusk haze.
- Art placed (catalog "used by" updated): game-e4-boys-run, -leap, -bump, game-e4-tzvi-run.

## Proof (played as a made-up boy, swiftshader emulation, not a Chromebook)
- 1366x768, M1, a whole 20-note run: 0 page errors; boys pose 'run' with 700 stride frames over 570 m; 4 case-note scraps picked up by
  16 right; witness out at 8 right; place 95 m -> 58 m at 19 right; three-star end card.
- 390x844, M1, whole run: 0 page errors; Reb Tzvi seen running in from the side (vx +5.5, facing right), never moving along the street
  facing us (backwards counter 0); at the catch the boys turn round to us (pose 'front') before the market stalls and the baker.
- `v2/tests/case.js` before the Tzvi-entry fix: OKS 36, FAILS 1 (my own new facing check: two one-frame samples at his reappearance,
  fixed in 7a4d608). Re-run on 1134108: **OKS 37, FAILS 0** (532 s), the facing check included.
- Screens kept out of the project (rule); before/after pairs were looked at: boys front-facing while running away (before) vs back-view stride (after).

## Next step
1. Fresh reviewer: seat REV-G-CASE-5 (cold play at 1366 + 390, keys/touch, a miss, Calm, a whole run per size).
2. Next layer (proof 2): the witness (W.visit is a no-op in the chase) waits at the place and hands over the clue; a fork at each case note
   where the gate answer picks the alley; Reb Tzvi back strip when CASE-RUN-2 arrives.

## Open / labelled
- Reb Tzvi's run with the boys is staged (wait + side entry), not finished, until CASE-RUN-2 art arrives.
- No real Chromebook frame rate (swiftshader emulation only, about 11 frames/s, not a device number).
- Not self-cleared: fresh seat REV-G-CASE-5 needed. No deploy.
