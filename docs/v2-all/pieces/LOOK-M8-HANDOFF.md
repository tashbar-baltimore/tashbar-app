# LOOK-M8 handoff (Grade 8 math: person-look records)

| Field | Value |
|---|---|
| Seat / session | LOOK-M8 / session_01T5wrco4k7XZCmtBqVt4hoY |
| Lock + work branch | `claude/bold-cannon-frdk2u` (not merged into v2-all: COORD takes it in) |
| Base commit of `claude/v2-all` | 7c7b20fde |
| HoS ask, his words | "Lessons clear review only with a real beginner model (I do), coached practice (we do), and a fresh check he does alone on something new. No filler, no repeated answers." |
| Files I own | `docs/v2-all/program/looks.json` (my records only), this file |
| Shared files I must NOT edit | `v2/app/stage/*`, `v2/app/g8-math/fn9.js` (FIX-FN9's) |
| Built or fixed any of these 13? | No |

fn9 is FIX-FN9's (session_01GJ5WbC7PiR5LP4hi6bmBb2, claimed 14:01 UTC): looked at after its fix lands, by a seat that did not fix it.

## How I look
Robot play at 1366x768 (all right) and 390x844 (with misses) on v2-all 7c7b20fde, emulated Chromium (not a Chromebook), with
`G2SHOTS` on; every screen viewed on contact sheets (1366: 16 a sheet; 390: 32 a sheet), small or doubtful parts cropped full size;
every answer worked by hand. Scores: feel, words, teach, thinks (1-5). A record only where feel and words are at least 4 and the
teaching gate passes.

## Results (round 1)
| Lesson | Robot 1366 / 390 | feel | words | teach | thinks | Gate | Result |
|---|---|---|---|---|---|---|---|
| solve9 | Done 3 stars / Done 2 stars | 4 | 4 | 4 | 4 | pass | PASS (record) |
| est9 | Done / Done | 4 | 4 | 4 | 4 | pass | PASS (record) |
| ang9 | Done / Done | 4 | 4 | 4 | 4 | pass | PASS (record; the 2 Together turns LOOK-M48B added are there) |
| sys9 | Done / Done | 3 | 4 | 4 | 4 | pass | NOT PASSED: feel 3 (below) |
| pyth9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: check not fresh (below) |
| tran9 | Done / Done | 4 | 4 | 4 | 4 | FAIL | FIX: a check kind never coached (below) |

### Findings
- **sys9 (feel 3):** the scene is a stock photo of one parked bicycle (the hook is two bike shops); at 1366 the grid sits small and
  pale over the photo. Every answer right; phone grid is full width (PV.smallGrid) and good. Waits on Dot's art order M8-SYS9.
- **pyth9 (fresh check):** at 1366 check item 1 "The foot is 4 ft out. The top is 3 ft up." is exactly practice item 5 of 6. The
  ladder items draw from 9 triples (5 triangles) in practice and check alike (`ltrip`), so an exact repeat can come up.
  Fix: the check skips any (triangle, unknown side) he already did in practice.
- **tran9 (never coached):** check item 5 "After the turn, what is angle C'? In triangle ABC, angle A is 40 and angle B is 80."
  (180 - A - B) is never done with help: teach5 says angles stay, but no Together or practice item has the angle pad.
  Fix: a Together turn for the angle after a move (as LOOK-M48B did for ang9).
- **solve9 SHOULD:** check items still print the step tip ("x and 3x are 4 boxes together.", "Take the smaller x part first.")
  under "No hints".

## Next step
Look at data9 table9 slope9 line9 exp9 nonlin9 (robot run in progress), then add the PASS records with `look.js add`,
regenerate passes/ledger, and fix pyth9 + tran9 (then a fresh reviewer records those two).
