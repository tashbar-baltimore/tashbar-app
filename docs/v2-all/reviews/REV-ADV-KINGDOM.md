# REV-ADV-KINGDOM: fresh review of Kingdom Defense (adventure #19)

- Reviewer: session_01CJTs1dqhHAdFw7VBeF1pj8 (built none of it; lock `claude/claim-rev-adv-kingdom`), 2026-12-25.
- Build reviewed: exact `442dbea35` on `claude/relaxed-gates-aphju9` (the branch head 6e47affd6 only adds a HANDOFF note).
- How: own build of v2 from that commit; the game's test re-run; then cold play with my own driver at **1366x768 (real arrow keys, digits, Enter, P/Escape)** and **390x844 (real touch points held on Steer, Gas, Brake; the −10/−1/+1/+10 buttons and Load)**: the whole of Night 1 twice per size up to the comeback job (three Watch me, my own three jobs with one deliberate miss on the roof, the storm, the missed kind back with new numbers). The end card and Night 3 screens from the game test's own run (SHOTS), looked at by me. Software GPU in this container: frame rate and timings below are not Chromebook numbers.

## Verdict: PASSED with one MUST (small, 390 layout) and five SHOULDs

It is a real game, not a quiz in a costume: he drives a cart through a 3D village, and the number he chooses IS the build (a roof with a red hole when he loads too few boards, sandbags dropping as he drives round the garden edge, a floodgate plank that stretches to his width). Every miss is shown in the world first, named in one plain line ("One row short. Count all 3 rows."), and the missed kind comes back with new numbers after the storm ("Once more: a job you missed, new numbers."). Three distinct moves (area, perimeter, missing side) and three nights that change the task (all sides marked → two sides marked → L-shapes split in two). Catalog 001, 002, 005, 010, 016, 026, 037, 045, 063, 065 seen working.

## Checks
- `node v2/tests/kingdom.js` at 442dbea35: **6 ok, 0 fails** (bank 10,800 jobs; idle 90 s; pause; Night 1 real keys; Night 3 all right; 390 controls).
- Pause by keys: P covers ("Paused. Take your time. Nothing moves."), Escape resumes, the cart drives on (v 3.15 → paused → 5.17 after resume).
- Academics (bank.js read line by line against Grade 3 3.MD.5-8, 3.OA.4): roof = rows × boards in a row; the cut roof splits into the bottom box (R − r rows × C) and the top box (r rows × (C − c)), sum right; the L-shaped garden's six sides [L, W − r, c, r, L − c, W] add to 2L + 2W (true); the gate is the unknown factor (H × ? = A). Night 1 numbers small (2-4 × 3-5). How to do it steps true. No wrong answers found.
- Words: plain and short ("Sandbags all the way round. One bag for each foot.", "54 boards fill the gate. They stack 6 high. How wide?"). One soft spot below.

## MUST
1. **390: the top line breaks and runs into the compass label.** At 390x844 "Night 1 · Grey Clouds" plus "3 jobs before the storm" leaves the jobs text a narrow column ("3 jobs / before the / storm") that overlaps the "➤ The Katz garden" target label while driving (`.kd-top span{flex:1}` beside the pause button). Fix: on phones put the jobs line under the night name, or shorten it ("3 jobs left").

## SHOULD
1. **The compass points through a house.** Both sizes, both runs: when the missed roof comes back, the straight line from the west floodgate to the Levy shed pins the cart on a house wall at (10, −28); a boy who follows the arrow drives into the wall. Point the arrow along the road (next road corner) or open a gap there.
2. **First math action comes late on Night 1.** Wave 1 is three Watch me jobs in a row, then the storm, then his first job: on the phone run his first own number came at about 2.5 minutes after Start (software GPU: 1366 took longer). Let him do each kind right after its Watch me (watch roof → do a roof), or make Watch me one job, not three.
3. **On a phone the Watch me panel hides the build.** At 390 while Reb Yona drives round the garden, the panel with the four steps covers most of the garden, so the bags dropping are mostly behind it. Shrink the panel to one line while the cart moves (as in his own lay, where only "Drive round the edge" shows).
4. **The opening and the payoff picture do not show this village.** The first scene says "Our village sits by the stream, under the hills." over a farm-fields painting with a red airplane in the sky and no stream; the same picture is the Night 3 payoff ("The village is dry!"). Use (or order) a picture of the village by the stream under storm clouds.
5. **Title: the sky picture ends in a hard line** with a flat pale band under it (1366, top quarter of the title screen). Fade the panorama into the haze or raise the horizon.

## Notes (no action needed from the author)
- The end card (game test's run) shows "Night done", two pale stars, "$0.06 earned (preview) · 3 on the Repairs", "3 of 5 jobs right the first time", one gold Play again. "3 on the Repairs" is a little unclear for a young reader ("3 repairs done" is plainer).
- Roof slips can share a number (2 rows of 4: the edge 12 and one row too many 12): the first line wins; both are true reasons.
- For COORD (as the author wrote): `kingdom` into src/V2Money.js (the jar says preview until then) and the HALF.map line for meas3a / per3.
- My own driver stalled twice inside the browser's input dispatch during long scripted runs (state reads kept answering, renderer idle); not seen as a boy-facing problem, recorded so nobody chases it as a game bug.
