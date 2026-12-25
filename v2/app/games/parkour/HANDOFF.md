# Skyline Parkour — HANDOFF (seat ADV-PARKOUR)

- **Seat:** session_016N866vSEKwa5PjJEundMbN (claimed 2026-12-25 UTC; lock `claude/claim-adv-parkour`; work branch `claude/jolly-hawking-o0rx9w`). Board row: `docs/v2-all/MONDAY.md` ADV-PARKOUR, `program/monday.json`.
- **What Meir asked (GAMES-2-REBUILD.md, adventure #20):** "Skyline Parkour: climb/leap/route across rooftops; spelling, grammar and math select routes and earned special moves." Plus the DEC25 kickoff: 6-10 catalog features across 4+ families, at least 2 that change skill-driven play; missions, movement, earned progression, replay; prove academics and replay.
- **Skill:** Grade 6, add and take away negative numbers (`g6-math/int7a`, MATH.NUM.L07.01). Today int7a's game half is The Sky Bridges (`games/half.js`), a generic arithmetic game. The lesson teaches on a thermometer (a standing number line) and "Subtract: add the opposite"; the game uses the same model and words.

## The game (one page)
The city is a number line standing up: the street is 0, roofs are above it, the cellars, canal docks and dock piles are below it. He is the courier; his math is his route. One shift = three jobs, each a different action (not three skins of one quiz):
1. **The Lift** (morning): a tall tower from -10 to 12 (Runner -20..20, Free Runner -40..40). The call is "4 + (-7)". The lift starts at 4; he rides it with ▲▼ (held: faster) and presses Deliver on the floor he worked out. Rookie names every floor and counts his moves ("down 7"); Runner names every 5th floor, Free Runner every 10th, so working it out beats counting. Deliver before riding is refused.
2. **The Rooftop Run** (noon): side-scrolling run on three levels (a roof, a lower roof or the street, a dock on piles over the canal), each with its level number. He runs (◀▶ slow/fast, he may stop to think), vaults vents, chimneys and crates (Space), climbs or drops a level (▲▼), and at the alley edge leaps (Space) into the door on the answer level. The other two doors are real slips. If he does nothing he stops at the edge and waits. Earned **Wall-run** (F): spend a Flow when he chooses; for 5 s he runs faster and nothing stops him.
3. **The Zip Line** (dusk, rain, wind): from a roof at 7 to a dock at -5. He types the change (digits, minus, Enter; or the keypad) and fires the line. **His number sets where the line ends**: -12 lands him on the dock; 12 or -2 really lands him on a ledge at that level (a mooring post if it is below the canal) and the miss names why. Earned **Spin** (F) on the ride.
- Teaching: the first call of each job is **Watch me** (the courier does it, steps shown and spoken: "Start at 4. Plus -7: go down 7. Down 4 to 0. Then 3 more: -3."), the second is **Together** (a coach line, unpaid), then alone. A miss: the right path shows (green), the line names the slip, **How to do it** shows the steps and a standing number line (start, the move, the answer), and the call comes back at the end of the job, unpaid. The same slip twice opens the lesson's teaching (GKIT.sameTwice/sendBack, or the game's own steps).
- Named slips (bank.js LINE): wrong side of 0, added the sizes when up and down cancel, two minuses read as one ("Take away a negative: go up. Add the opposite."), both moves go down, counted the start floor (off by one), end and start swapped, crossing 0 found the difference instead of the sum.
- Missions: **Rookie** (numbers to 10), **Runner** (to 20), **Free Runner** (to 40, more taking away a negative). 22 calls a shift (16 paid: 3 Watch me + 3 Together are not).
- Progress that stays (this device, never money): every parcel lights a window of the night city on the title; **Grip gloves** at 12 (climb twice as fast), **Spring shoes** at 30 (higher, longer vaults), **Silver zip line** at 50; jacket colours open every 8 parcels; best stars per mission.
- Money: STAGE.right / STAGE.wrong only. A Watch me, a Together call and a call that came back never pay. **For COORD:** the server needs the game id `parkour` in `src/V2Money.js` (the list at line 46 and the name map at line 176: `parkour: 'Skyline Parkour'`), like `canyon`. Not done here (v2/ only).
- Not wired into HALF.map (COORD's call): `'g6-math/int7a': { game: 'parkour', name: 'Skyline Parkour', skill: 'MATH.NUM.L07.01', does: 'add and take away negatives' }`.

## Catalog features chosen (GAME-FEATURE-CATALOG.md), 10 across 6 families
- 002 World-linked correctness (the floor's window lights, the door opens, his typed number is where the line ends) · 009 Procedural variation (checked deals, 59,400 calls in the test) · 017 Terrain traversal (run, vault, climb, drop, leap) · 020 World manipulation (the lift, the zip line) · 023 Layered parallax (three city bands, clouds) · 028 Weather and time (morning, noon, dusk rain and wind, lightning) · 032 Three mission states · 053 Choice of reward timing (Wall-run, Spin) · 057 Visible hub restoration (the lit night city) · 083 Typed input (the change, keyboard and keypad). Also 054 (gear that changes climbing and vaulting), 063 (missed call returns), 065 (same slip twice teaches), 086 (Calm), 095 (adaptive quality).
- Rejected as noise: a rival runner (pressure while thinking), a timer, random loot.

## Files
- `v2/app/games/parkour/` index.html, game.js (the play, drawn in a 2D canvas: no 3D, light for Chromebooks), bank.js (the math), parkour.css, HANDOFF.md.
- `v2/tests/parkour.js`. Art: `docs/art-orders/ADV-PARKOUR.md` (5 rows, WRITTEN, not sent). Uses library art only: game-harbour-title, game-harbour-title-winter, library sounds (listed in game.js).
- Dev links: `?m=R|U|F` mission, `?job=lift|run|zip` one job, `?seed=N` the same deal, `?skipopen=1`.

## Checks (how to run)
- `bash /tmp/lane.sh --run ~/job v2/tests/parkour.js` (about 2 minutes). Last run: see the board row / commit message.
- Looks: scratch harness (not in the project) builds v2 and plays a whole shift at 1366 and 390, screenshots every job.

## Next (exact)
1. Fresh independent review (REV-ADV-PARKOUR seat, not this session): cold play at 1366 keys + 390 touch + 150%, the three jobs, a struggling run and a fluent run, "would you play again?".
2. Fix what it finds; then COORD: V2Money id + HALF.map line above.
3. Art order PK-1..PK-5 when the art desk is open.

## Open problems
- No real Chromebook frame rate yet (adaptive quality is in; emulated only).
- The courier is drawn in code (stick-style with kippah, jacket, bag, tzitzis); PK-4 would let the title and payoff show a painted courier.
