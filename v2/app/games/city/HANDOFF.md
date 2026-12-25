# City Rescue (adventure #11) — HANDOFF

| Field | Value |
|---|---|
| Seat | ADV-CITY (MONDAY.md, program/monday.json) · session_01GJ5WbCc9qXsQuKPZe1z4ev |
| Lock / work branch | `claude/claim-adv-city` / `claude/blissful-cerf-5glgf2` (based on `claude/v2-all` 05549aa) |
| HoS ask (GAMES-2-REBUILD #11) | "City Rescue: Ground logistics: emergency vehicles and rescue, distance/time/resources." |
| Files I own | `v2/app/games/city/*`, `v2/tests/city.js`, `docs/v2-all/pieces/city.md`, `docs/art-orders/CITY.md` |
| Shared lines touched | `src/V2Money.js` (add game id `city` to GAMES + its name), `v2/app/all/index.html` (one card) |
| Shared files NOT edited | `stage/*`, `game-kit.*`, `games/half.js` (ratio7 still opens Sky Bridges; wiring City Rescue is COORD's call) |
| Test | `bash lane-checkout.sh --run DIR v2/tests/city.js` (about 60 s) |

## The game
Top-down city (canvas 2D, a different genre from the 3D racers), the truck faces where it drives, real traffic that pulls over for it.
Each mission: **Watch me** (a worked call, plays itself, then Got it) → **Together** (help shown, not paid, not counted) → **three calls of two questions**, each call driven → **Last call** (a fresh question of each kind he missed, practice, unpaid) → payoff.

| Mission | Place / weather | What the skill does in the world |
|---|---|---|
| A Downtown: The Scale Map | day | He types real blocks from map cm (1 cm = k blocks; call 3: 2 cm = 5 blocks) and the GPS pin lands exactly that many blocks of road away (test-checked); a wrong number drops a grey "not here" pin. At the fire he sets the ruler on the dispatch map (blocks → cm) and the hose sprays from the truck. |
| B The Harbor: Fastest Truck | dusk, waves (rough on the last call) | Three trucks "d blocks in t min"; he picks the fastest; the rate race bars then run at each truck's blocks-a-minute. The truck he picked is the truck he drives, its top speed from its rate; the trip clock shows blocks ÷ rate = minutes as he drives; he works out the trip time first. |
| C River Road: The Flood | rain, the river rising while he drives | Ratio table "a bags for every b m": the truck carries exactly the bags he worked out and the wall gets exactly that many (test-checked); then meters of wall from the bags left (table backwards). |
| N Night Shift | night, the whole city | Opens when A, B, C each have a star: one call of each kind, new order every run. |

## Catalog features chosen (GAME-FEATURE-CATALOG) and why
002 world-linked correctness (GPS pin, truck, wall) · 005 interactive measurement (the ruler on the map) · 009 procedural variants, checked · 012 truck faces travel and banks into turns · 016 free steering on an open grid (not lanes) · 024 three districts that play differently · 028 dusk / rain / night change the look and the river · 036 rescue missions (locate, drive, recover) · 045 safe hazards (rising river, harbor storm) · 053 sirens earned by first-try answers, spent when he chooses (only while driving) · 057 hub restoration (district lights on the station map) · 063 missed kind comes back as a fresh example · 065 same mistake twice opens How to do it · 081/082/083 keys, touch, typed numbers · 014/086 pause, Calm.
Rejected as noise: rival AI racers (would make driving skill decide the call, not math), a countdown on questions (no pressure while thinking), random loot.

## Proof (owner, local; NOT independent, NOT a Chromebook)
```
GAME / skill IDs / grade: City Rescue / MATH.ALG.L07.02 (g6-math/ratio7; 6.RP.A.1-3) / Grade 6
Owner + SHA: see the newest commit on claude/blissful-cerf-5glgf2; no previous baseline (new game)
Lesson button -> game -> receipt: not wired (HALF.map unchanged); end card has "Back to the lesson" (half-done) when opened with ?from=lesson
First 30 s: title (station map, districts dark) -> Start -> Watch me plays a worked scale call on the dispatch map -> Got it -> Together
5 min / full mission: 3 calls driven (GPS 12, 18, 20 blocks = his answers in one robot run), fire out, hose, Last call, payoff, stars
Three interactions: type a number on the keypad | set a ruler on the map | pick a truck from three; plus driving (gas, brake, steer, GPS steer, siren)
Skill in world: map cm x scale = GPS blocks; unit rate = truck speed and trip clock; ratio table = sandbags carried = wall built
Wrong / helped / idle: idle 90 s = 0 paid, 0 passed; miss -> named line (add/sub/times/most/least/skip), world shows it, right answer shown, call goes on, fresh one comes back unpaid; Together never paid
Answer spread: fastest truck in bays 31/35/34 %, guessable by most-blocks or fewest-minutes in 24 % (test caps at 33 %)
Keyboard / touch: digits, Backspace, Enter, 1-3, arrows (ruler), arrows/WASD drive, G, T, P/Esc; 390x844 touch: card, keypad, ruler, Gas, Brake, steer, Siren, GPS steer all on screen (GPS steer on by itself on touch)
Frames (headless Chromium, software rendering, NOT a Chromebook): no throttle 60 fps; CPU x4 31-49 fps; CPU x6 ~29 fps; draw() is ~6 % of frame time (the still city is baked once); auto low-quality below 28 fps. Real Chromebook: pending.
Art: library pictures for the opening/payoff; city drawn in code; order docs/art-orders/CITY.md (11 items) written, not sent.
Sound: library files only (city music, boss music on the big call, horn, water, splash, rain, thunder, bell, fanfare).
Test: node v2/tests/city.js -> 9 ok, 0 fails.
Independent review: OPEN (seat REV-ADV-CITY free).
```

## Next steps (exact)
1. Fresh cold play by another seat (REV-ADV-CITY): five minutes + one full mission, a deliberate miss, pause, keys and touch.
2. COORD decides whether g6-math/ratio7 opens City Rescue (half.js) instead of / beside Sky Bridges.
3. When CITY art arrives: swap the code-drawn truck and roofs for the pictures (sizes in the order).
