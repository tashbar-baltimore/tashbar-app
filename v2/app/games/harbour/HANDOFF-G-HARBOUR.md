# G-HARBOUR handoff: The Harbour Pilot upgrade (MONDAY section 2)

| Field | Value |
|---|---|
| Seat / session | G-HARBOUR / session_01MRZDZHQx3q5grcXoHrQ65T (took over 2026-12-25 13:40 UTC, two-hour rule; before: session_01CJTs1cgrh4yCiJyQ7oyHRJ, session_01Cri5bPVzV1UxFg6RJJLbQF, session_01GJ5WbBuoCoXB8ax7m62CBj) |
| Lock branch | `claude/claim-g-harbour-5` (was `-4`, `-2`, `claude/claim-g-harbour`) |
| Work branch | `claude/affectionate-sagan-9610sg` (12-25, on `claude/v2-all` 4a47bd6 + stoic-brown 5a555bd, which was never merged); before `claude/stoic-brown-fph2jh` (12-24; COORD merges it into `claude/v2-all`); before `claude/cool-dirac-4666n9` (was `claude/elegant-shannon-qm7qmm`), merged into `claude/v2-all` after each step |
| Base commit of `claude/v2-all` | cbf172d20 (claim) |
| HoS ask, his words | "real steering and jumping ... danger that suits his age, big bursts in the scene ... humor, danger, suspense ... a reward he feels"; "Improve existing games and share mechanics rather than building from scratch" |
| Files I own | `v2/app/games/harbour/*` (run.js, game.js, fx.js, harbour.css, bank.js, index.html), `v2/tests/harbour.js` |
| Shared files NOT edited | `stage/stage.js` (CHIZUK), `stage/game-kit.js`, `stage/gfx-kit.js` (GFX-KIT), `games/half.js` |
| Tests | `node v2/tests/harbour.js` (bank, map, a whole stretch at 1366 and 390) |


## 12-25 (session_01MRZDZHQx3q5grcXoHrQ65T): ONE FLOWING CANAL (Meir DEC24 22:16 playtest; GAME-DEPTH-AUDIT Harbour row L2)
**His words:** "driving is cool; preserve it ... Replace that cutaway with one flowing canal experience: steer into recognizable real 3D lock between stone walls; same boat/pilot, shore, camera and water persist; close rear gate, physically raise water AND boat as child fills ... readable gauge bolted to chamber, then visibly open front gate and drive out onto elevated canal. No teleport."
**Built (run.js, game.js, harbour.css; nothing shared touched):**
- `run.js` `makeLock` / `buildLocks`: a real lock chamber (made once, two copies reused, no per-reach allocation): stone terrace walls with coping and bollards, two miter-gate pairs on hinges, chamber water, a gauge post in the chamber, the keeper's house and pines on the high ground, the shul on the hill ahead. The reach is straight where a lock stands (`env`), so the chamber lines up with the river.
- Phases in one stretch: `exit` (he starts in the lock he just filled, the front gate swings open) → `out` → `river` (unchanged: steering, rocks, shortcut, ghost, buoy gates, docks) → `enter` (the boat lines up and glides in) → `shut` (wide look: the rear gate swings shut behind him) → `lock` (the game asks its question in the chamber; `onArrive(lockApi)`).
- `lockApi.level(f)`: his water raises the chamber water AND the boat (sluice spray at the front gate when filling, at the rear when letting out). `miss('high'|'low'|'other')`: water surges at the front gate / the keel scrapes the sill / the gates rattle. `win()`: gold spray. `release()`: the next reach starts at the level he made (`w.exitH = tgt × HH`), so the canal really climbs (the lower canal stays visible behind the rear gate).
- The gauge: the game's own svg (marks, labels, gold mark after a miss, his water level) is laid on the post's face with a perspective `matrix3d` every frame (crisp, fixed to the post, readable at 1366 and 390); under water the marks are tinted blue. Drag on the gauge sets the water (touch path); ▲▼, PgUp/PgDn, typed digits and the place buttons unchanged.
- `game.js`: `intro()` (a short approach into the first lock), `lockRun()` (every reach: leave the lock → river/quay → next lock), `account()` (river stats shared by both endings), `setup3d()`. Right/miss act in the chamber; the painted 2D lock remains only when there is no 3D (or `?flat=1`). Calm or "River runs: off": a short quiet canal (`transit`, no rocks, no clock) still goes lock to lock.
- After a quay delivery the boat goes on up a short canal to the next lock (a new reach; the quay is a dead end, so that one cut remains: see Open).
**Catalog picks (GAME-FEATURE-CATALOG):** 001 physical number building (the decimal is the chamber's water height), 002 world-linked correctness (right = the front gate opens onto the canal at that height; wrong = surge / scrape / rattle in the same chamber), 005 interactive measurement (the gauge post in the chamber, drag on it), 020 world manipulation (operate the lock: rear gate shuts, paddles fill, front gate opens), 030 coherent explorable geometry (one canal: river → lock → higher canal → next lock), 018 camera and perspective (chase → wide gate look → working look → chase, eased), 026 responsive scenery (sluice spray, swinging gates), 045 safe suspense (surge at the gate), 042 action-synchronised sound (gate on shut/open, water on fill). Rejected as noise: altitude counter (the units differ per chapter: m, %, $), extra camera shake.
**Proof (SwiftShader in this container, not a Chromebook):** contiguous sequence lock → right → exit → river → enter → next lock with 0 page errors (`seq.js`, 1366); C1 (pad, price), P1 (percent, snow), N1 (fraction, rain, 390), K1 (thousandths with the lens, 390) each with a miss and a right; full 150 s driver runs at 1366 (T1 wrong) and 390 (K1) with 0 page errors. FPS here 15-22 (1366, two browsers at once) and 31-60 (390): a real Chromebook number is still pending.
**Next step:** fresh REV seat (REV-G-HARBOUR-CANAL) on the exact commit: cold play 1366 + 390, fluent and struggling, keys + touch.

## 12-24 (session_01CJTs1cgrh4yCiJyQ7oyHRJ): Meir's 00:39 first-use list, pass 1 (done)
- Keys: digits, point, Backspace now TYPE the water level on a fill lock (a "Water" readout shows what he typed; the water and gauge move to it); arrows still step; Enter opens the gate. On a pick, 1..9 choose (the old keydown returned early with no `#open`, so pick keys never worked).
- One plain mission line under every question (`MISSION` in game.js): fill "Raise the water to it, then open the gate.", read, pad, pick.
- One worked move (`demo()`): before his first lock on a level he has not passed, the keeper raises the water to a different number mark by mark, counting "1 tenth ... 4 tenths", gold mark, "4 tenths is 0.4. Now your turn!"; Skip / Enter ends it; once per level (localStorage `P.demo`); `?nodemo=1` skips it.
- No idle credit on the river (`run.js`): if he has not steered since the last gate, the boat holds 12 units before the buoys, the clock stops, and the line "Steer into the gap you choose (← →), or press ↑ to go." stays until he steers.
- Pause: button (top right; phone: left edge, icon), P, or leaving the tab. Cover "Paused / Take a break. Your boat waits right here." + Keep going; the river freezes (`HBRUN.setPaused`).
- Tests: `v2/tests/harbour.js` adds first use at 1366 and 390 (worked move counts tenths, mission line, typed digits move the water, Enter opens, boat holds with nobody steering, P freezes the river) and pick keys (N2). `HB_FIRST=1` runs only those.
- STAGE 3, THE HARBOUR (done, same day): after locks 4, 8 and 11 the river ends at a town quay (stone quay, bollard models at the tenths, houses and the shul behind, all from `art/models`). The quay edge is a number line 0 to 1 (`ruler()` in run.js: long marks at tenths, small at hundredths when the order is in hundredths). Order: "Delivery n of 3. Bring the flour to the quay. Tie up at 0.65." (`dockFor()` in game.js takes the number from his own level, else a hundredths number). The boat waits before the quay; ← → move one mark (Shift / PageUp a tenth), ↑ / Enter / Tie up ties up; buttons and screen sides do the same. Idle earns nothing. A wrong berth: "You tied up at 0.66. 0.65 is 6 big marks and 5 small marks from 0. It is lit green." (green bar + board at the berth, grey at his), the boat backs off and he goes again. Right: crates (`game-e5-crate-front.webp`) on the quay, "Delivered!". Tenths orders: an overview camera, only 0 and 1 written (count the bollards). Hundredths orders: the boat waits closer, the camera follows it, the tenths are written over the bollards. `R.docks` keeps {first, tries, at}.
- Tests: `harbour.js` adds docking at 1366 T2 (keys) and 390 T1 (buttons): order shown, idle 2.5 s earns nothing, wrong berth shown and lit, back and right, 2 tries recorded; the whole-run robot now docks too (3 deliveries a run). `HB_DOCK=1` runs only docking (and 390 T2). 14 ok.
- COLD PLAY 1 (independent reviewer, 12-24 ~10:30 UTC, emulated 1366 + 390, T1/T2, real keys and clicks): first 30 s 4, controls 4, lock 4, river 4, dock desktop 4-5 / phone 2, wrong feedback 5, idle 5, pause 5, words 4, fun 4. Fixed the same day: dock lines now go in the order card (nothing covers the boat or the line), Tie up takes the place of the up/down buttons at the quay, phone Pause moved below the quay, tenths quay shows 0 / 0.5 / 1 and the help counts bollards ("0.8 is 3 bollards after 0.5"), hundredths help "7 small marks after 0.9", "1 tenths" fixed (channel.js), the last gate's line clears when the next gate's question shows, the keeper's "Scrape!" bubble no longer hides under the card. Phone lock: the fill controls now sit on one row, the boat and the gauge 0 show (fixed after); pick keys not seen in the cold play (covered by the test). 14 ok after the fixes.
- Long-term progress: every delivery adds to `P.deliv` (saved); the quay town shows one more house per 3 deliveries (up to 4 houses), "The town grows!" when one is added; the end card shows "Cargo delivered in all". Not yet seen in a picture with a grown town (logic only).
- NEXT (exact): a second cold play after the fixes (another seat); then: deliveries shown on the map/end card (town grows), and the open-river stage made harder by chapter (current, narrower gaps).

## 12-23 (session_016N866t27T3rBjDj1o4vZQj, took over 14:35 UTC, two-hour rule; work branch `claude/eloquent-galileo-uz12ym`)
- Playtest as a boy (robot that thinks 1.8 s per lock and steers with keys), T1, 120 s, 1366: 8 lock answers, one gate per stretch, 11-22 s of river per lock; about 4-6 decisions a minute. Too slow.
- Fix: once he is steady a stretch has up to 3 buoy gates (`run.js` GAP 60, gate 1 at s 80; `game.js` stretchFor builds 2 more channels from `B.item(R.lastLv, ...)`, distinct numbers, no pick kinds). Badge "Gate n of 3" (`.hb-run-gn`); next ask 0.6 s after a gate; the boost is 1.2 s when another gate follows, and the bend's push uses at most full-steam speed, so the next lane is always reachable (a robot aimed straight missed gate 2 under a full boost before this). `result.gates[]` holds every gate; the first still fills the old caught/buoy/lane; pressure and chan stats count every gate.
- After: 1366 7 locks + 6 gates, 390 8 locks + 8 gates in 120 s (6.5-8 decisions a minute), 0 page errors. `harbour.js` 9 ok twice (24 gates, up to 3 a stretch). The test now steers every gate, does its key probe at real speed, and reads right/wrong from `HBRUN.api.state().last`.
- Next: a fresh look by another session; if a real Chromebook still feels slow, shorten the plain (ungated) stretches.

## 12-23 (session_016N866vjsE4QFfM7kNNEmfc, took over 06:49 UTC, two-hour rule; work branch `claude/dazzling-sagan-1y9xft`)
Played T1 as a boy on a local build (the board link host is not reachable from this session) at 1366, 4 min, sped-up river:
no page errors; 11 locks; each answer took ~3 s, then ~18-20 s of river. Buoy gates came only after 5 first-try rights and then
on every SECOND stretch (3 gates in 12 locks), so most river time had no math. Fixed:
- `game.js` channelFor: once he is steady, EVERY stretch carries a buoy gate (the decimal he steers through), not every second one.
- `run.js` LEN_P 150 -> 100: a stretch with no gate (the first 5 locks) is about 2/3 as long; the shortcut and its rock line scale to fit.
Checked: `node v2/tests/harbour.js` all ok; replay T1 at 1366: locks 6-12 all had buoy gates (7 of 7), no errors.
- `bank.js` T1: a quarter of the locks now ask "What does the gauge read?" (he reads the tenths on the gauge and types it), not only fill.
  Seen at 390 (0.9) and 1366 (0.3): the water sits on the right mark, the pad shows, no errors; harbour.js all ok.
Next step: a fresh scored review of the whole game (1366 and 390); measure answers per minute on a real Chromebook (the robot's browser draws at ~18 fps).

## The move is still the math
The lock is the decimal: he fills the water to the mark (drag, the place-value buttons, or the keyboard), reads the gauge, or works the
price on the pad. Right or wrong is only `HARBANK.judge`. Nothing below changes an answer, adds a timer, or covers the question.

## Done (12-22)
- **The scene moves and answers back** (`fx.js`: one pooled, capped 2D particle canvas, the GFX.fx idea without three.js; the loop runs only while something is alive):
  - right: spray where the water pours, the gate lifts with a splash, the boat surges out of the lock, the lock drops away and the next one rises into place (about 1.3 s, was 1.7 s of a still screen);
  - miss, filled too high: the water sloshes over the wall onto the quay (the keeper shakes it off: "Whoa! The water sloshes over!"); too low: sand from the sill ("Scrape! The boat sits too low."); a wrong reading or price: the gate rattles. The plain why line and the gold mark stay as they were;
  - humor: on 3 in a row a gull hops aboard and rides on the boat (it stays after a miss: a miss is never punished);
  - surprise: after locks 4 and 8 the ferry's horn and a big wave rock the boat (between questions, never while he thinks);
  - suspense with no clock: **the sun sets lock by lock** (sky and sun move with the locks he climbs); the last three locks are "the last light" (boss music, the shul glows on the ladder): "The sun is low. Three locks to Shabbos!";
  - weather: snow in The Snow Locks (c6), rain and a dark sky in The Storm Channel (c7);
  - progress he can see: a ladder of 12 locks up to the shul beside the lock (1366; the top bar on a phone);
  - the win: fireworks over the shul when he reaches the top, then the payoff; 10 in a row also sets off fireworks;
  - replay: the end card shows "Best run: N in a row · Locks climbed in all: N" and "New best on this stretch!";
  - chizuk: the shared praise names what he did (`S.right(btn, { what: 'the mark' | 'the reading' | 'the answer' })`); the game's own canned "The gate opens!" lines are gone.
- **Keyboard** (PAD-KEYS for this game's own pad): digits, point, Backspace/Delete, Enter; on the water Up/Down one small mark, Shift or Page Up/Down one tenth.
- **Pace log**: each answer's time and first-try flag in `R.pace`, kept at the end in `window.__harbourPace` (answer pace against paper).
- **Calm** (GKIT.still): no rocking, no flying lock, no peck, at most a few drops, no fireworks show, no weather.
- **QA fixes**: 166 lines said "1 tenths", "1 hundredths", "1 small ones" (fixed once in `bank.js` `one()`); step buttons were 46 px (now 48);
  the Math map (`program.json`) still said 7 lessons open Harbour or "The Bakery (to come)", but since 12-20 (8613b2f2d) they open The River Run (efr5 W1, mix5 W2, dec5 W3, afr5 W4, ufr6 W5, mfr6 W6, dfr6 W7): rows corrected to match `half.js`; the Harbour test now expects the 6 decimal lessons that really open it.

## Fresh review 1 (`docs/v2-gallery/reviews/harbour-g-rev1.json`, on 06d3f0238): 0 wrong answers in 4,500 re-solved items; ingredients 4,3,4,3,4,3,4,3,4,3,3 (none below 3); pairs dec3 5, adec5 4, mdec6 3, dec7 3, fdp7 4, dec8 3
All six must-fixes done the same day:
1. Untrue why lines (C2, M1, M2: whole numbers given where a decimal was meant; "2 places: 0.2"): `nz()` never gives a whole factor or divisor; `two()` writes "2 places: 0.60, which is 0.6".
2. "The same mistake again" now needs the same mistake on the same kind of question (`form(it)`), and the "one more like it" lock that comes back 3 locks later is that same kind of question.
3. After a miss the "up close" lens shows the band around the gold mark.
4. Phone: the shout bubble sits mid-chamber, clear of the gauge and the card; the card tag shows only "lock N of 12".
5. Words: "The water is at X m. Let in Y m more."; "Line up the points"; the read button says "Check"; T2 help "the first digit after the point"; C2 help split in two steps; N2 "2 ÷ 15 goes on forever. Which digit repeats?".
6. Calm turned on mid-run stops the snow and rain at once.
Should-fix taken: **the look-alike to skip** (FOCUS-TRAINING) is now the channel (`channel.js`): after he is steady (4 of his first 5 locks first try), every second lock the boat runs a channel; three buoys float down: one is his number in another true form (0.81 = 81/100, 0.810, 81%), two are its real slips (digits swapped, point moved right or left, the item's own slip); he steers (arrows, A/D, 1-3, or a tap). The pressure (buoy speed 3.6/3.0/2.4 s) moves every 3 channels toward about 8 of 10; a wrong buoy is a soft bump and one line why; no money in the channel; "Channel buoys: on/off" on the map (FOCUS rule 3); Calm turns it off. The test checks every channel's buoys are true (1,609 channels).

## Checks
- `node v2/tests/harbour.js`: 5 ok, 0 fail (rerun after these two) (bank 4500 items, channel 1609, map 6/6, whole stretch at 1366 T2 and 390 K1).
- Looked at 1366 and 390 (simulated, SwiftShader): T2 read and fill, N1 storm with a miss and the last light, the top. Chromebook FPS: not measured yet (Dot).

## Done after review 1 (ingredients 2 and 8)
- **Harder inside a run:** each lock picks from 5 fresh items by `hard()` (places, a named trap, typing, fine marks, size): locks 1-4 the plainest, 5-8 the middle, 9-12 the hardest; review locks and "one more like it" are left as they are.
- **A typed answer moves the world:** on pad levels the water rises to the number he typed on a gauge sized to the answer (0-1, 2, 5, 10, 20 or 50, real tenth marks), so 3.6 for 36 stands ten times too low beside the gold mark and 3.3 for 0.33 runs over the top ("Way over the top!").

## Next step
1. a fresh review 2 (another seat), a person look at 1366 and phone, and a Chromebook FPS.

## Open
- Real Chromebook FPS (target 45+, never under 30).
- (12-25) The quay (stage 3) is a dead end across the river, so after a delivery a new reach starts below the next lock (one cut left). Next layer: a side berth along the bank so the canal goes on.
- (12-25) Art order for the lock (Dot): a stone lock-keeper's hut and painted lock-gate textures would replace the plank/limestone stand-ins; the models now are the library's pine, house, shul and boat.
- `v2/tests/game-mistakes.js` is red on word-tower G7c R5-7 (RD5-BUILD's, not this seat's).

## Playable link
https://tashbar-learning-v2--board-att1d7su.web.app/games/harbour/index.html?lv=T2 (the review board, rebuilt from `claude/v2-all` every 30 minutes; other levels: `?lv=Q1`, `C2`, `M1`, `P1`, `N1`; from a lesson: `?skill=MATH.FRAC.L06.02&from=lesson`)

## Review 2 (docs/v2-gallery/reviews/harbour-g-rev2.json): 0 wrong of 3000; all six must-fixes done
1. Run order: no card twice in a run; the least-used kind of question first, then easy (locks 1-4), middle, hard inside that kind (game.js next()).
2. Channel: one slip is now written the same way as the true buoy (81/100 beside 81/1000 or 18/100, 60% beside 6%, 0.810 beside 0.0810); no channel after a pick or a whole-number answer.
3. N2 is "Ends or repeats": pick "Does 17/30 end or repeat?" (two big buttons, keys 1/2), "5 ÷ 12 repeats. Which digit repeats?", and fraction to an ending decimal; every why line is the long division's remainder.
4. Money and meter plurals fixed. 5. Calm clears snow and rain at once. 6. C2 never whole ÷ whole.
Also: figures stand on the ground on the opening and end screens (GKIT ground).
Checks: node v2/tests/harbour.js (5 ok). Next: fresh review 3 (pairs dec8, adec5, mdec6, dec7, fdp7 at 3); why line still names the final number on the first miss (consider showing the step only).

## GAME LOOP FIRST: the river stretch (12-22, session_01Cri5bPVzV1UxFg6RJJLbQF; MONDAY section 3, Meir: "a real normal racing game, not a quiz with effects")
**Before:** between locks the boat ran a short 2D "channel": three buoys slid down a picture and he tapped a lane (the boat jumped to it); only after he was steady and only every second lock. Tap, then autopilot.
**Now (`run.js`, three.js, the River Run's models and textures, one WebGL context reused by every stretch):** after every lock but the last he **pilots the boat himself** up a 3D river to the next lock (about 13 s):
- hold Left/Right (arrows, A/D, a side of the screen, or the big arrow buttons): the boat slides anywhere across the river, full side speed in about 0.1 s (measured: x 0 to 7.3 in 0.45 s of game time); a cross-current and the bends push it (capped at half his steering), so he keeps steering;
- Up/W more steam, Down/S slower (more time to read the buoys); rocks to dodge (a hit: bump, splash, the boat slows); the stone walls scrape;
- **the shortcut:** a calm lane behind a line of rocks by one bank, lit by two lanterns: no current and 30% faster if he threads its mouth;
- **his ghost:** the boat of his best time on this level and kind of stretch (saved in `hb-prog`.ghost); "You beat your best time!"; the end card adds River time, rocks bumped, shortcuts, times he beat his best;
- **the skill gives the advantage:** a lock right the FIRST time = "Full steam" (20% faster) on the next stretch; when the channel rule gives buoys (steady, every second lock), the stretch carries **the buoy gate**: three spans, each with a buoy board (81/100 stacked, 60%, 0.810), also named Left/Middle/Right in the card. **The span he crosses is his answer** (channel.js still makes the buoys; only `ok` decides): true = a real boost (1.6x for 2 s, gold spray); a slip = a bump, the true board turns green, the slip's own line why. No clock on his thinking: the buoys show from the first second, and he can slow down.
- Pressure (FOCUS rule 2) still moves every 3 gates; now it sets the cruise speed and the current (9.5 / 11 / 12.5).
- Calm: never runs (as before). "River runs: on/off" on the map (was "Channel buoys") turns the stretches off (FOCUS rule 3). No WebGL: the old 2D channel runs instead.
- The pilot on deck is Yossi (`game-harbour-pilot-back`); the boat is the library's 3D canal boat (`game-boat-3`), not the 2D work boat of the locks (no 3D model of it exists): an honest gap.
**Checks:** `node v2/tests/harbour.js` now also plays every stretch: a held real key must move the boat; a clean run at 1366 reaches the buoy gates, steers to the true span (must be taken as right and boost the boat) and once to a slip (must not, and the true buoy must be lit with a why line).
**Look fixes:** the buoy boards ride above the river (y 4.3) and fade before the camera reaches them (on a phone they filled half the screen); Yossi stands on the deck.
**Independent test (a fresh agent that did not write it, 12-22):** true span 10/10 right, slips 10/10 wrong, 8 stretches in a row with no errors and a flat heap, Calm and "River runs: off" show no stretch, buttons 76/64 px work by pointer. **MUST fixed:** the buoys were shuffled with sort(random), so the true one was Left 44% / Middle 19% / Right 38% and always-left passed 44%; now a Fisher-Yates shuffle (34/33/34%, and `harbour.js` fails if any side is under 29% or over 38%). SHOULD fixed: a lost keyup (window blur) no longer leaves the boat steering; the stretch's materials are disposed. Open: at 390 the far-left board can be partly off screen when the boat is far right (the chips name all three).
**Next:** a person look at 1366 and phone on the board link; real Chromebook FPS of the stretch (SwiftShader here: about 13 game-seconds in 16 s); a fresh review (another seat) of the stretch; maybe a lock-keeper's horn and a rival barge.

## 12-25 REV-G-HARBOUR-CANAL fixes (owner session_01MRZDZHQx3q5grcXoHrQ65T)
Review `docs/v2-gallery/reviews/rev-g-harbour-canal.json` on claude/v2-all: NOT PASSED, MUST-D1 (7 of 15 levels were keypad cards in the lock).
- **MUST-D1 fixed:** in T3, Q2, C1, C2, M1, M2 and P2, every typed sum is now a fill (bank.js `WATER`, `fitG`). The lock fills to the answer on a post that fits it:
  - 0-1 in tenths, hundredths or thousandths;
  - else 0-2/3/5/10/20/30/50/... with labels;
  - $0-$N in cents, with "$10" labels;
  - 0-100% in whole percents.
  - The card's blank shows the water as it rises ("4 crates at $1.70 each = $ 6.80").
  - Steps: ▲▼ now include ones, tens and hundreds where the post goes past 1. At most 4 step groups at 1366 and 3 at phone width, keeping the finest; drag or typing reach the rest.
  - The judge is unchanged (sum = answer). Checked: 21,000 items all fit their post on a whole step, and each item's own answer is judged right.
- **SHOULD fixed:** "You beat your best time!" is no longer shouted over the lock question. It comes after a first-try right lock ("Right, and you beat your best time!").
- **SHOULD fixed:** at phone width the up-close sits tight beside the post (92 px), clear of the boat.
- **SHOULD (pace) partly fixed:** buoy gates now start once he is steady, meaning 3 first-try locks in a row (or 4 of 5). Before, they started only after the first 5 locks, so a fluent boy meets river questions from lock 4.
- **Checked, no change:** the P1 percent up-close follows the water in real Chromium at 390. Typing 40 shows 40-50%, and a 48% reading shows 40-50%.
- **Lock art ordered** 2026-12-25 by email (order HARBOUR-LOCK, rows H2-H4 in `docs/art-orders/HARBOUR.md` on claude/v2-all): stone walls, oak gate, granite coping, all tileable textures. When they arrive in the Art Inbox, put them into `art/pics/` and map them in `run.js` makeLock.
- **Still open:**
  - the quay dead end;
  - Chromebook FPS;
  - lock in/out time.
- **Next:** NEW fresh reviewer (not REV-G-HARBOUR-CANAL's) on the newest commit.
