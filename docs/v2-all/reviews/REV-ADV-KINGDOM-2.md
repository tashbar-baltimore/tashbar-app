# REV-ADV-KINGDOM-2: fresh re-check of Kingdom Defense review fixes

- Reviewer: session_01884AzBShwfLS2xY1WsYWLJ (built none of Kingdom, did not do the first review; lock `claude/claim-rev-adv-kingdom-2`), 2026-12-25.
- Build reviewed: exact `377fe2dfb95c340d6229ba11205d7f76b1bbfb8e` on `claude/relaxed-gates-aphju9`, built with `V2_OUT=dir node v2/build.js`, served locally.
- How: the game's own test, then cold play in real time (no manual stepping) from a fresh profile: title, the three opening scenes, then the whole of Night 1 at **1366x768** (one planned roof miss) and **390x844** (one planned wall miss), through the storms, the comeback job and the payoff. Driving and numbers by key events sent to the game's own key listener (`docs/v2-all/handoffs/rev-adv-kingdom-2/kplay.cjs`); the phone layout was looked at, but Steer/Gas were not pressed by touch. Software GPU here: 1366 ran at about 5 fps and 390 at about 15 fps. The game caps a frame at 0.05 s, so play ran at about 25% (1366) and 75% (390) of real speed. Times below are scaled where said.

## Verdict: PASS (0 MUST), 2 new SHOULDs, 1 NIT

The old MUST and SHOULDs 2, 3 and 4 are fixed. SHOULD 1 is fixed as far as I could see. SHOULD 5 is mostly fixed. Night 1 played start to finish at both sizes: 0 page errors, 0 failed loads. Each Watch me is followed at once by his own job of that kind, at the same place, with new numbers. A planned miss shows in the world (a red hole in the roof; extra bags) with one plain line ("One row short. Count all 4 rows."). "Got it" takes him back to try again. The missed kind comes back after the storms ("Once more: a job you missed, new numbers."), and Night 1 ends on the payoff.

## Checks
- `node v2/tests/kingdom.js` at 377fe2dfb: **6 ok, 0 fails**.
- **Old MUST (390 top line):** fixed. "Night 2 · The Wind" with "3 jobs before the storm" on its own full row under it, and the compass ("The Katz garden") below both, with no overlap (test shot and my own 390 run, all three waves and "Once more").
- **Old SHOULD 2 (first own number late):** fixed. At 390 his first own number came 38 s after the opening ended and 54 s after Start, with play at about 75% speed. At 1366 it came 118 s after Start at about 25% speed, about 42 s scaled. Night 1 is now Watch roof, then his roof, then Watch wall, then his wall, then Watch gate, then his gate, then the storm.
- **Old SHOULD 3 (phone Watch me panel hides the build):** fixed on the phone. While Reb Yona drives round the garden, the panel is one line ("Watch me · Reb Yona the builder") and the garden and bags show.
- **Old SHOULD 4 (opening and payoff not this village):** fixed. Scene 1 ("Our village sits by the stream, under the hills.") and the Night 1 payoff ("The village is dry. You kept everyone safe!") now show the game's own village: the stream, red-roof houses, paths and trees.
- **Old SHOULD 1 (compass through a house):** fixed by code. `compass()` now tests the straight way for houses within 24 m and turns to the nearest clear way. At the comeback (east floodgate to the Levy shed, 1366) the arrow pointed along open ground. I did not recreate the exact spot from the first review (west floodgate to the Levy shed).
- **Old SHOULD 5 (sky hard line):** the top of the sky picture now fades. A flat pale haze band is still there between the painted hills and the 3D ground on the title, in scene 1 and on the payoff (NIT below).

## SHOULD (new)
1. **1366: the Watch me panel still covers the garden while Reb Yona drives round it.** The fix makes the panel one line only on phones (`@media (max-width:600px)`). At 1366 the full panel (four steps, dial, Load 18) sits bottom right over the garden while his cart lays the bags, so the bags dropping are mostly behind it (`k1366-run-10-lay-watch-wall-w0`). Use the same one-line panel at every size while the model cart drives.
2. **390: his own drive-round opens on empty grass.** In two separate runs, the first frame of his own lay shows the cart cut off at the left edge, no garden on screen, and the coach box in the middle ("Drive round the edge. A bag drops on each foot."). The Watch me lay frames the garden well. The camera may settle a moment later, but on a phone check that the garden is in view when his own lay starts.

## NIT
- The pale haze band under the painted hills (title, opening scene 1, payoff) still reads as a flat strip. Lower the fog band or raise the 3D horizon. This is a look only; the village and stream now read clearly.

## Not checked
- Steer, Gas and Brake pressed by touch at 390 (the layout was looked at; the game's test checks the controls).
- Nights 2 and 3 in real time (the game's test plays Night 3 all right); sound heard; a real Chromebook's speed.
