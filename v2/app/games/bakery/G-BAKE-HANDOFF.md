# G-BAKE: The Bakery upgrade (MONDAY section 2) — HANDOFF

| Field | Value |
|---|---|
| Seat / session | G-BAKE / session_01DTZeS9JBFNr38SzyewA2MM |
| Lock / work branch | `claude/claim-g-bake` / `claude/eloquent-fermat-vaz86h` (merged into `claude/v2-all`) |
| HoS ask (his words) | "Upgrade ALL games to be genuinely exciting, immersive and replayable: fast movement, academic decisions, humor, suspense, age-appropriate danger, satisfying victories and authentic varied chizuk ... Improve existing games ... reuse art" |
| Files I own | `v2/app/games/bakery/*`, `v2/tests/bakery.js` |
| Not mine (do not edit) | `stage/stage.js`, `stage/game-kit.js` (CHIZUK), `stage/gfx-kit.js` (GFX-KIT), `games/half.js` |

## Done, step 1 (2026-12-22)
- **The arrived art is placed** (order GAME7-BAKERY, in art/ since 12-20, never used until now): the calm counter `bake-counter-wide` is the play scene (the old crowded painting sat behind the pie); every pie is the painted honey cake `bake-cake-top` (each piece is filled with the picture, so a lifted piece carries its own cake) on a wooden board; the wall clock's hands now sit on the new painting's clock (face at 988,75 of 1100x619).
- **Tzvi Hirsch at the counter** (`bake-tzvi-poses-1..4`): ready with the knife on each order, cheering on a right answer, hand on head on a miss (his own "oops", never at the boy), holding out the box as it goes. The ticket face is the same Tzvi (it was the blond cast picture; the arrived poses are the look now).
- **Abba** (`bake-abba-poses-1..4`) slides in at moments: thumbs up at 3 / 6 / 9 in a row, pointing at a rush order, the shul's list and the Shabbos orders, the oven tray for the kiddush, and once a morning (after order 4, half the time) **the flour joke**: a white flour puff and Abba laughing with flour on his face ("Achoo! Too much flour!"). The joke is never on a wrong answer.
- **Suspense you can see: the Shabbos roll tower** (`g4-bake-roll-top`): every order out drops a roll on the tower (gold for the rush order right the first time); the taller it gets the more it sways; a miss makes it wobble hard ("whoa") and settle. It never falls: a miss never takes away work.
- **Sprinkles**: one pooled layer (48 sparks at most, 10 in Calm) on every right answer, a big burst from the tower on 3 in a row and at the end.
- **Comic customers**: the ticket says who is at the counter when there is no other news (12 warm lines: "Reb Feivel is here. He measures with a ruler!", "Reb Nosson ran here in his slippers!" ...), never the same twice in a morning.
- **The finish**: the delivery bike (`bake-bike`) rides through with the boxes (1.4 s; none in Calm), then the payoff and the end card on the Shabbos street (`bake-shabbos-street`).
- **Faster**: a right answer to the next order 1.7 s -> 1.15 s (a quick first try 1.25 -> 0.9 s), a fixed miss 2.4 -> 2.1 s, the first order 1.5 -> 0.9 s.
- **Chizuk**: `STAGE.right(el, { what })` names what he did ("You found the fair cut!", "the bigger share", "the right fraction" ...). "Fair and square!" (a figure of speech) is now "Fair pieces!".
- Phone (under 760 px): Tzvi, Abba and the tower are hidden so nothing sits near the answer; the ticket face, sprinkles, flour and bike stay.
- Test: `BK_LV=B1,B3 node v2/tests/bakery.js` plays only those levels (a quick look). game-mistakes: bakery clean.

## Checks
- `node v2/tests/bakery.js` (all 8 levels, both sizes; about 6 min). `BK_SHOTS=<dir>` saves pictures.
- `node docs/v2-all/program/game-mistakes.js | grep bakery`

## Next (exact)
1. Look at every level at 1366 and 390 with the new scene (B3 babka line, B3B-D bars and pans, B4 mixed).
2. A second move so mornings differ (MONDAY section 2 "varied challenges"): e.g. the double order (two tickets at once, he picks which order a cut pie fits).
3. Fresh review by another seat (REV-G-BAKE), then a real Chromebook FPS (DOM only, no 3D: expected light).

## Open / waiting
- Waits on: a fresh review (another seat) and a person look at both sizes. Not DONE until then.
