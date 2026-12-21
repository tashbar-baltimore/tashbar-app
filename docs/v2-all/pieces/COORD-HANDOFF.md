# COORD HANDOFF: one board, independent QA, art-to-lesson handoff, game proof

Seat COORD · session_01JPKZXHCAZ6Jw2Y2MzeX8iG · branch `claude/sharp-pasteur-fsa9zw` (isolated; based on `claude/v2-all` at edbcc8c8c).
No pull request, no merge, nothing live, no production data, no new workers. Dot checks every 3 hours from outside this session
and posts verified corrections to the owning seat's line in `docs/v2-all/STATUS.md` or to this seat.

## Last checkpoint
2026-12-21 04:20 UTC. Everything below is committed on `claude/sharp-pasteur-fsa9zw`.

## The board (task 1)
- **The one board is `docs/v2-all/STATUS.md`** (updated by every seat each hour). `program/LANES.md` claimed to be "the ONLY
  claim table" but was last touched 2026-12-20 04:10 and every seat in it was quiet over 2 hours: it now carries a HISTORY banner,
  and its open work is POOL line P6. No active claim was removed.
- STATUS.md now opens with the rules: the 7 fields every line needs, how to resume on waking, the two-hour rule, "any eligible
  builder may take a POOL line", and "a green check is evidence, not clearance".
- Two lines were out of date and are corrected from their own handoffs: **J2** (said its pictures were "drafted, not sent"; they
  arrived 2026-12-20) and **G-WATER** (said "CLAIMED: reading"; the River Run has 5 chapters and 9 reviews).
- Entry pointer: first bullet of `docs/v2-all/BUILDER-PROMPT.md` (the prompt CLAUDE.md sends every 2.0 builder to).
- Section P (POOL) holds P1-P6, each with owner, checkpoint, branch, blocker, next action and test for done.

## Independent QA (task 2): Pass / Needs fixes / Can't verify
Version checked: `claude/v2-all` at edbcc8c8c (2026-12-21 03:53 UTC). Tool: `node docs/v2-all/program/mistakes.js -v <folder>`
(loads each lesson's real screens and draws every maker 120 times), plus the files named. Not a sample claim: the counts are for
every math lesson the checker loads; nothing here says the whole core passed.

| # | Finding | Verdict | Version / screen | Evidence | Minimum fix | Owner | Recheck |
|---|---|---|---|---|---|---|---|
| Q1 | **The coverage ledger shows excused failures as "meets".** `ledger.js` reads only audit.py, never `mistakes-baseline.json`. | Needs fixes | `docs/v2-all/LEDGER.md` totals | Before: 536 of 764 rungs "meet the rules" (Math 183 of 193). After the patch: 124 (Math 77). Math lessons failing S1 now: K 2, G2 21 of 27, G3 14 of 29, G4 25 of 28, G5 14 of 14, G6 14 of 17, G7 12 of 13, G8 9 of 17 (111 of 193). G1: 0. | Patch on this branch (ledger.js reads the baseline; LEDGER.md regenerated) | LEDGER | P1 test |
| Q2 | **The check can be passed by position (M3e)**: right number always the middle of three, 120 of 120 draws, in the check and the practice. | Needs fixes | g3-math/col3 (check #3), frac3a (check #3), pv10k (check #4); g4-math/add5 (check #3), mul5a (check #3: "What is 50 × 60?" 300 / 3,000 / 30,000), mul5b (check #2) | mistakes.js -v | Decoys sometimes both above or both below the right one; choices stay in number order | L-23 (g3), L-45 (g4) | P3 test |
| Q3 | Right choice the longest (M7c); no mixed question of today's skill (M7); "smart way" (W1) | Needs fixes | g4-math/dec5, div5b, pv5b (M7c); pv5a, pv5c (M7); g6-math/prop7 (W1) | mistakes.js -v | Fix in the makers / reword to the action ("Hop 2.") | L-45, L-68 | P4 test |
| Q4 | 3 lessons excused in the baseline already pass (baseline may only shrink) | Needs fixes (small) | g4-math/cmp5, fact12, fact5 | mistakes.js g4-math: 0 found for these | Remove the 3 entries from `mistakes-baseline.json` | L-45 | mistakes.js passes with the entries gone |
| Q5 | Grade 1 math: 26 of 26 pass the MISTAKES test; the model lesson g1-math/frev runs the 1b shape | Pass (checker only) | g1-math/* | mistakes.js g1-math: 0 found | none | L-K1 | the fresh review on record |
| Q6 | The 2- and 4-week return (F5) | Needs fixes | Snowline only (`games/snowline/game.js` 211, on-device `localStorage`); no math game has one | grep | Keep it on the server (progress data), so it follows a student across shared Chromebooks; then each math game | F-LOOP (F5) | a student marked 14 days ago gets that skill back in a warm-up, from a different device |
| Q7 | Student-neutral words ("student", never "boy", on screens about the user) | Can't verify fully | shared code has staff lines "The boys in it can open only your lessons" (`v2/app/index.html` 527) and "to some boys" (572); the rest of the hits are picture alt text and story characters (allowed) | grep | Staff lines: "students" | owner of the Royal Road home | grep of screen strings shows no "boy/boys" about the user |
| Q8 | Played at both sizes | Can't verify | ledger column "Played both sizes" is 0 of 764 | LEDGER play test still running (LEDGER seat) | — | LEDGER | play.json filled |

Not verified by me: real Chromebook hardware, student pilots, recorded voices, 3D smoothness on a real Chromebook (PERF says the
same), any screen I did not open. A fresh reviewer's "feel" scores are the owners' records, not mine.

## Art: order to preview (task 3), shown on one blocked lesson set
g2-math pv1-pv4 (Grade 2 place value, "One Van"), order `docs/art-orders/J2-PV.md`:
1. **Ordered**: drafted 2026-12-18 (J2), SENT 2026-12-20 03:30 by the HoS's session (subject "Picture order J2-PV: ...").
2. **Delivered**: 2026-12-20 ~04:00 to the Tashbar Art Inbox; brought in with catalog rows:
   `art/pics/g2pv-van-leaves.webp` (193 KB), `g2pv-zeidy-slip.webp` (180 KB), `g2pv-load-van.webp` (186 KB), `g2pv-zeidy-phone.webp` (191 KB); `art/CATALOG.md` 1045-1048.
3. **Ready to place** (now): no file in `v2/app` uses them (grep: 0). The lessons still fail S1 "no scene".
4. **Placed** (next, owner L-23; J2 is quiet since 2026-12-18): pv1 Done = g2pv-van-leaves; pv2/pv3/pv4 `scene` = slip / load-van / phone,
   as part of bringing each lesson to the 1b shape. Replay check: P2 test.
No new order was sent, nothing was re-ordered, Drive sharing was not touched. GAME-E5-4 (Yard) is moot: MATH-FINISH froze new Yard work.
Other art waits (not blocking a placed lesson yet): WS4-1 scenes 1-14 and WS5-1 Units 1-14 (sent 2026-12-20, not arrived at 19:30);
L23-FACTS/FARM, L45-BAKE, L23-SUKKAH, L23-UNITS, SKI1, MOTO1, GAME-RIVER-3 (owners' handoffs). Recheck the Art Inbox before any re-order.

## Game (task 4): the move must be the math
**Reviewed: The River Run** (`v2/app/games/river/`, G-WATER). Its move is "Tap the right number. The boat goes there."
(`game.js` 371): a choice among 3 lanterned channels, after which the boat sails on its own. The "spot" ropes are better (tap a
place on the rope), but the boat's travel is never the arithmetic. Verdict: Needs fixes for ingredient 11 on the add/take-away
ropes (W13 int7a); the compare ropes may keep picks, since choosing the larger IS that skill.

**Proof built: `v2/app/lab/steer/index.html`** (plain shapes, no art, never linked from the Royal Road).
- The boat starts at the start buoy; ◀ ▶ (or arrow keys, A/D, or a swipe) move it one mark per stroke; "Drop anchor" (Space/Enter)
  is the answer. There are no answer choices. 8 + 5: the student rows 5 hops from 8 and lands on 13; then "8 + 5 = 13" is shown.
- Six items: two plain, then the rope's numbers fade (only 0, 5, 10, 15, 20 and the start) so the marks are counted, not read;
  take-away rows left. `?n=int` is the River chapter 5 skill (−10 to 10, crossing zero).
- A miss shows what was rowed (orange, numbered hops) beside what was asked (blue): "You rowed 4. Row 3." Two misses on one item:
  it rows by itself counting each hop ("Watch me."), and one like it comes back later in the run. The same kind of mistake twice
  says that mistake's rule ("Count the hops, not the marks. The start is 0 hops."). New numbers each run; best kept on the device.
- **Measured** (Playwright, 3 full runs: 1366x768 keys, 390x844 taps, 1366 below zero; script kept in the session scratchpad):
  0 page errors, no sideways scroll; input to first moving frame median 4-7 ms at 1366, 29 ms with phone touch; every fast stroke
  kept (9 presses 30 ms apart = 9 marks). Two bugs the first play found and fixed: strokes dropped by a 3-deep queue, and the boat
  drawn at 0 after anchoring; and on the phone the numbers 10-20 ran together (now only every 5th).
- Not measured: real students (clarity, repeat play), a real Chromebook, sound levels.
- **Reusable kit after the proof** (for G-WATER / any number-line game): stroke-to-position with a chase render (no lost input),
  the hop arcs, the miss diagram, the mistake-kind table (`one` / `way` / `count` / `none`), and the watch-me. Sound, saves and the
  send-back should come from `stage/game-kit.js` (GKIT.sameTwice) when it moves into a real game.

## Next (exact)
1. At each Dot check: run the test of each P line in STATUS.md; mark PASS with the commit, or leave it open with what is still found.
2. If LEDGER has not taken P1 within 2 hours of 04:20, it is a POOL line any builder may take (cherry-pick the ledger.js commit).
3. G-WATER answers P5 in its line; if yes, the steer move goes in as a rope kind, with the River's own art, then a fresh review.

## How to run the checks
- `node docs/v2-all/program/mistakes.js -v g2-math` (any folder or page) · `node docs/v2-all/program/ledger.js`
- Proof: `cd v2/app && python3 -m http.server 8765`, open `http://localhost:8765/lab/steer/index.html?debug=1` (add `&n=int`).
