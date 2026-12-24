# MIDBAR RALLY (adventure #3 of Meir's 20): HANDOFF

| Field | Value |
|---|---|
| Seat / session | **ADV-RALLY** (new: adventure #3 "Midbar Rally", unowned on the board 2026-12-24 06:10 UTC) · session_01T5wrcnEi6xHWFwsXspDD8g |
| Lock branch | `claude/claim-adv-midbar-rally` |
| Work branch | `claude/happy-ramanujan-suvry7` (base `claude/v2-all` c3a1431) |
| HoS ask, his words | "Midbar Rally — Ground racing: dunes, cliffs, shortcuts, math facts, rival racers, vehicle customization" (GAMES-2-REBUILD.md, Dec 24 00:51 ET) + 00:52 visual rule ("an actual moving world with cinematic depth ... not an icon moving on a static picture") |
| Files I own | `v2/app/lab/rally/` (index.html, game.js, look.js, rally.css), `v2/tests/rally.js` |
| Shared files used, NOT edited | `stage/race-loop.js`, `stage/gfx-kit.js` (GFX-KIT), `stage/stage.js`, `game-kit.js`, `games/sky-bridges/bank.js` + `help.js` (G-SKY: the judge and the lesson words) |
| Before | none: a new adventure (closest existing: Midbar Dash 2.0 `games/midbar-dash`, a lane runner; Mountain Cup `games/focus-cart`, a hover race on the same loop) |
| After (private look) | `/lab/rally/?lv=A` (new rider), `?lv=B` (growing), `?lv=C` (fluent); add `&go=1` to skip the title |

## The loop (1 page)
- **Moving world first:** a camel rally across the Midbar against the Zoomers (Mendel, Tzvi, Yehuda). 3D chase camera on the shared race loop; each camel gallops (Dot's 6-frame camel sheet, the gallop rate follows speed, legs tucked in a jump) with its rider astride (holds on; arms up after a right answer); dust from the hooves; dunes, palms, tents, red rocks, far painted mountains in three distance bands, the canyon sky panorama.
- **His controls:** steer anywhere (←/→, A/D, numpad 4/6, or hold a side of the screen); gallop ↑ / rein in ↓ (more time to think); Space jumps the red boulders; **Sprint** he banks (one per first-try right answer, 2 slots, 3 with the Water skin) and fires himself (T, Enter, numpad +, Sprint pad); 1-2-3 or the tiles steer him to a gate; **P / Esc / Pause = Taking a break** (everything stops).
- **The skill is the move:** each gate is three sandstone gateways with an answer over each; the gateway he rides through is his answer. Only `SKYBANK.judge` decides; the page holds no key until the judge has ruled.
- **3 stages in one 5-minute mission (they play differently):**
  1. *The Dune Sea* (6 gates): rolling dunes up and over, boulders to jump, 3-answer gates.
  2. *The Sandstorm* (6 gates): a towering storm wall rolls in from the left; the air thickens as it nears; two wide gates closer together (quick facts); a right answer pushes it back, a miss lets it in, galloping slows it, reining in lets it come (never a fail).
  3. *The Canyon Run* (5 gates): red canyon walls close in, bends with the old stone road on the inside (faster), missing-number gates (`4 + ? = 11`), the photo finish at the Great Gate and Zeidy's camp.
- **Wrong:** a skid, the right gateway and tile light, the full fact ("13 − 10 = 3"), what he rode through, the lesson's own first step ("Think addition: 10 + ? = 13."); the fact comes back 3 gates later. Two misses in a row: the course cruises slower.
- **Idle:** a gate he never steered or tapped for answers nothing, pays nothing, comes back; before his first touch, and after a gate he let pass, the camel walks until he steers or taps ("Your camel is waiting for you"): no credit, no place gained.
- **Year-long levels (`?lv=`):** A new rider = A1 add 0-1-2 / A2 doubles / A3 make 10; B growing = S2 take away within 20 / A6 all adding to 20 / A7 missing piece; C fluent = M8 times 8 / MX all tables / D2 dividing (SKYBANK ids, its own skills).
- **Earned gear (saved on the computer):** stars from first-try gates; 3★ Water skin (third sprint slot), 6★ Blankets (choose the camel's colours: a hue turn on the blanket stripes only), 10★ Racing saddle (quicker off the mark). The money jar is STAGE's (the server sets every amount).

## Checks (2026-12-24)
- `node v2/tests/rally.js`: **20 ok, 0 fail** (twice): no key before the answer; idle gate answers nothing, pays nothing, comes back; a tapped right answer counts and banks a sprint; the sprint fires; the break stops everything and Ride on goes on; the storm rolls in, two-choice storm gates, a right answer pushes it back, storm meter; wrong answer shows fact + step + lit tile + comes back; the canyon asks a missing number; Pause on screen at 390; controls ≥ 44 px; nothing wider than the screen; no page errors.
- Played (Playwright, software graphics, not a Chromebook): level A at 1366, all 17 gates right, 1st place, all 3 stages; level B at 390 wrong on purpose (every miss shown, storm closed in to the edge); level A idle 40 s at 1366 (4th place kept, 0 credit); level C at 390 full race: 1st, 3 stars, 17/17, the end card names the new gear (Water skin). Frame rate here: 10-13 fps at 1366 and about 30 at 390 under software graphics; Cost after culling (renderer.info, quality 0): 162 draw calls / 29k triangles in the dunes, 118 / 22k in the storm, 83 / 15k in the canyon (was 388 before culling). **A real Chromebook is still to be measured.**
- Numbers: about 17 decisions in a 3-minute race (one per 7-10 s at cruise, faster with sprints; steering, jumps and sprint choices between them); no forced waits (the next card waits only for the last answer's feedback, 1.3 s right / 3.2 s wrong).

## Open (next steps, in order)
1. Independent cold play (a seat that did not build it) at 1366 and 390: fun, clear, worth replaying.
2. Art order (Dot): a camel seen in a turn (left/right lean frames), a dust-storm close-up sheet, hoofbeat and camel sounds (none in the library: no gallop sound yet, music only).
3. COORD: take `v2/app/lab/rally/` + `v2/tests/rally.js` into `claude/v2-all` from this branch; add the ADV-RALLY row to MONDAY.
4. More: a fourth stage (the oasis night ride), rival personalities with their own lines, a lesson link (`from=lesson`) and the stage hand-off back.
