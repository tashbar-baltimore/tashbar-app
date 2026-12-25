# Canyon Wings — HANDOFF (seat ADV-CANYON)

- **Seat:** session_011zsETHmABJJzRRh41fRmMB (claimed 2026-12-24 06:55 UTC; lock `claude/claim-adv-canyon`; work branch `claude/youthful-bohr-1j4d84`). Board row: `docs/v2-all/MONDAY.md` ADV-CANYON.
- **What Meir asked (GAMES-2-REBUILD.md, adventure #16):** "Canyon Wings: stunt-plane canyon obstacles and increasing maneuvers powered by mental math." Plus the binding flight rules there (HoS 2:46-2:49 PM ET): Space = hold to go faster, a separate slow/brake, steer left/right and up/down, a turbo banked by unaided accuracy and fired when he chooses, never eating the time to answer; a craft sound that follows the speed.
- **Why this seat built it:** this seat first built Jungle Rescue (#2) but G-JUNGLE had claimed it a minute earlier; the coordinator gave it to G-JUNGLE. That build stays offered at `bd1e2b0b6` (not merged anywhere). Canyon Wings reuses its flight engine.

## The game (one page)
- He flies Zeidy's red plane (library model `game-plane-2`) down a winding red-rock canyon that never runs out (4 land chunks of 300 m move ahead of him).
- A mental-math question shows; three rings of light come up the canyon with three numbers; he steers through the ring with the answer. The two wrong rings are the two real mistakes for that question, so a miss names his mistake ("Made 10, then kept all 5. Use what is left.") and How to do it shows the head-math way. The question comes back once at the end of the leg, unpaid. A ring he never steered for is not an answer.
- A first-try right answer banks one **Power** (up to 3). He spends it when he chooses: **Turbo** (T) on a straight, refused within 150 m of a ring and cut out 120 m before one, or the leg's **stunt** (X / Enter) at its spot: Leg 1 the barrel roll under the Red Arch, Leg 2 the knife edge through the Needle (two pillars too close for level wings), Leg 3 the loop at the Great Arch. With no power he flies round.
- Three legs, 6 questions each (18; the very first is "Watch me", flown by the plane itself, unpaid): The Red Narrows (morning, rings level), Arch Alley (noon, rings high and low under great arches), The Hoodoo Run (sunset, pillars to weave, gusts of wind). Then the finish gate, the payoff, stars by first tries (0.9 / 0.7), stunts counted and kept.
- Missions: **Cadet** (Grades 2-3: make 10, take away across 10, doubles and one more), **Ace** (3-4: to the next ten, add and take tens, add 29 as 30 − 1, times 2-5 and 10), **Stunt Master** (4-6: times 6-9, times tens, sharing, split and times).
- Money: STAGE.right / STAGE.wrong only (game id `canyon` in `src/V2Money.js`).

## Files
- `v2/app/games/canyon/` index.html, game.js (the play), world.js (the canyon), bank.js (the math), canyon.css, HANDOFF.md.
- `v2/tests/canyon.js` (see below). New library models `game-canyon-arch-2`, `game-canyon-pillar-2` (`tools/game-art/models.js`, catalog rows in `art/CATALOG.md`).
- Art used, all from `art/`: game-race-pano-canyon, game-tex-canyon, game-tex-sand, game-tex-water, game-plane-2, game-gate-2, game-rock-2, game-fern-2, game-eagle, the two new models; opening pictures dash-open-w2-1, dash-great-gate-2-1, dash-open-w4-1, dash-open-w2-2. Sounds: library recordings only.

## Checks (how to run)
- `node v2/tests/canyon.js` — bank (400 deals × 3 missions: sum right, one right ring, miss lines ≤ 10 words, every How to do it equation true, the named slips); idle 90 s pays and passes nothing; pause; turbo refused near a ring and cut out before one; Cadet flown by a robot with the real keys (2 misses on purpose, named, retried unpaid; 3 legs; 3 stunts; payoff; end card); 390 touch layout. Last run: see the commit message / board row.
- Looks: scratch harness (not in the project) builds v2 and screenshots at 1366 and 390.
- Measured (emulator): about 84k triangles and 38 draw calls (the jungle was 240k); decisions about 5 a minute for a careful robot at cruise (more with Space held).

## Review rev1 (fresh subagent, cold play, 2026-12-24) and what was fixed
Scores: fun 3, movement 3, art 3, skill-driven 2, progression 3, teaching 2, plain words 2, phone 3. Fixed since:
- No autopilot: 1/2/3 keys and tap-a-ring removed; the only way to answer is to fly through a ring (idle passes nothing).
- A miss: wrong rings vanish, the right ring turns green, the card shows the whole sum and "Not N.", the plane slows to 8, and the next question waits for Got it (one gold button; How to do it hides the bar; P does nothing behind it).
- Miss lines name the real slip with the exact amount (bank.js WHY); times facts count by the easy number; sharing slips are real ones.
- Stunts are timed: wait for NOW, then X / Stunt; too soon costs nothing; power comes only from right first tries (not the Together question).
- Card, coach and banner moved so the rings are not covered at 1366 and 390. Loop camera follows the loop.

## Review rev2 (second fresh subagent, 2026-12-24) and what was fixed
Scores: fun 3, movement 3, art 3, skill-driven 2, progression 3, teaching 3, plain words 3, phone 2. No wrong math in 216,000 questions. Fixed since:
- The answer could be found by its size (always the middle number in most kinds). Now each kind has real slips on both sides and the answer is smallest, middle or largest about a third of the time each; the test fails any kind over 45%.
- Watch me shows each step on screen in turn (1 of 3, 2 of 3, 3 of 3).
- A skipped question comes back as practice, not a first try. The same mistake twice opens How to do it by itself.
- Words: "Stay away from the walls.", "Steer round the rock pillars.", "Fly higher!", end "All 3 stars!", no "0 stunts", the 'take' slip line "Take 5 from 13, not 3 from 5.", no "Add only the ones".
- Phone: the radio line sits above the buttons, not on the rings; smaller ring numbers. Laptop with no touch screen: no stick, small buttons with their keys. The plane keeps off the walls. Doubles and one more stop at 8 + 9.

## Review rev3 (independent seat session_01T4M7XogVSThs6dthWizYv6, 2026-12-24) and what was fixed
Record: `docs/v2-gallery/reviews/rev-adv-canyon-3.json`. Real-time play at 1366 (701 s), 1920 and 390 touch: 0 page errors; 0 wrong answers. On 3e0564f65 progression scored 2: Cadet asked the same sum again as a new question in 98% of flights (worst 6 times). Fixed by the reviewer (this seat quiet, two-hour rule): no sum twice a flight (8 + 9 = 9 + 8), doubles 3+4 .. 8+9 both orders, 'ten' leaves near doubles to the doubles kind, '56 divided by 8'; the test now fails a repeat (proved on the old bank). After: all scores 3, PASS.

## Next (exact)
1. rev3 PASSED (above). REV-ADV-CANYON is done.
2. Order the art that is missing (not blocking): a recorded small-plane engine loop (the wind recording stands in, pitched by speed); a plane-from-behind painting is not needed (the plane is a 3D model).
3. Then its own pull request to main (v2/ + art/ only) and the `RULES KEPT FOR 2.0` line only when every rule is kept (BUILDER-PROMPT.md "Going live").

## Open problems
- Still from rev1: the arch/pillar models are blocky; nothing new after 3 stars (a harder mission opens, but no new place); a picture of the step on a miss.
- Chromebook FPS not measured on a real Chromebook yet (the emulator gives no frame numbers).
