# CEDAR-PEAK-2: Cedar Peak pause, banked turbo, speed controls, pointer steering

**Claim (session_0185JPkz9NQxTgRGsGV4c2vT, 2026-12-23 21:59 UTC, two-hour rule).** G-SKI's last work was claim-g-ski-3 854594ea2 (12-22 18:41 UTC); before that relaxed-ride-mrnaxa (12-22 15:31) and gracious-bohr-g9gp2n (12-22 06:57). No commits touched `v2/app/games/cedar-peak` or `snowline` on v2-all in the 2 hours before the claim. The last one was 68c60ac5d at 17:00 UTC, G-SNOW, for Snowline only.

The claim is narrow:
- `v2/app/games/cedar-peak/*` and `v2/tests/cedar-peak.js`;
- opt-in pieces in the shared `snowline/world.js`. Snowline sets none of them, so it plays as before.

The work is on branch `claude/gifted-franklin-3i71t7`. There is no lock branch, because this session may push only its own branch. **For COORD or G-SKI to adopt:** take the commits `2dac272f7` and `d614a9ce5` (code and test), then `5fed450ef` (this handoff and its evidence). They were built on v2-all `50df22b37`.

Scope, from the G-SKI row (COORD 21:55 UTC findings and the HoS acceptance list, items 1, 5 and 6):
- pause with exact resume;
- a banked turbo that he fires himself, never automatic;
- separate Faster and Slower controls;
- readable numbers that stay put;
- smooth motion;
- pointer side steering;
- no passive credit or rank.

## 1. Reproduced first (current v2-all 50df22b37, before any change)

| Finding (QA/COORD) | Reproduced? | Evidence |
|---|---|---|
| Front scenery covers things | **Yes**, on the phone | The painted snowy pines at the trail edge (x 7.5 m out) stand in the foreground. In the final stretch they covered Coach Shimon and the ambulance at the finish, and stood right beside the outer gate board (frames arm16 and arm19, 390x844). At the stop, every board centre was the slope (`elementFromPoint` = `#world`) at both sizes; no HTML box covered a board. |
| Pointer side control weak | **Yes**: a finger that slides | The game read only where the finger first landed. A finger that started on his left and slid to his right kept steering him left: tx −4.0, −4.5, −4.5 in 3 of 3 tries (390, synthetic touch, CDP touchMove). Holding still worked (dx ±5–6). At 1366 a held mouse looked weak (dx < 1.5). That was the emulation, not the game: software GL ran at about 5 fps, so the slope ran at about a quarter of real time. The target itself moved at 7.5 m/s. |
| No Pause | **Yes** | No pause button; Escape and P do nothing (earlier check `reviews/cedar-peak-accept-check-1.json`). |
| Turbo fires by itself | **Yes** | At 5 clean gates in a row, the "Tuck!" speed-up (×1.3) came on by itself. |

## 2. What changed

**`cedar-peak/game.js`:**
- **Pause**:
  - The buttons: Pause (all sizes), or P or Esc.
  - It stops the slope (the world's own clock), the voice, the wind and every gate timer. The next gate waits, and the gates never rise while paused.
  - Keys, a finger or a mouse move nothing while paused.
  - **Keep going** resumes from the same metre. The break is taken off his run time and his gate time, so it never counts as idle or slow.
  - **Skip this one** (only while a gate waits) takes the gate away unanswered: no score, no miss, no money. It comes back 3 gates later as itself.
  - **Stop for now** (not inside a lesson) goes back to the mountain, with no score for the rest of the run.
- **Turbo**:
  - Every 5 clean gates in a row (4 with Racing wax) banks a turbo, 2 at most. The old automatic Tuck is gone.
  - He fires it with T or the Turbo button, only between gates.
  - It gives 3 seconds of the slope's time at ×1.6, and ends early when the next gates are near enough to read.
  - The slope still glides him to a stop before gates he has not chosen, so the turbo never eats the time to answer.
- **Faster and Slower**:
  - Up/W held makes him faster (×1.35); Down/S held makes him slower (×0.5). Touch: hold the **Faster** or **Slower** button.
  - They work between gates and after he pushes on. At waiting gates, Up still means "push on".
  - Space still jumps; Up no longer jumps.
- **Pointer**: a finger or a held mouse steers toward itself and stops under him (a 26 px dead zone). A finger that slides is followed. A tap on a gate board still aims his line there.
- **Plain controls on screen**:
  - keyboard: a small key strip at the bottom left, "← → steer · ↑ faster · ↓ slower · Space jump · T turbo · P pause";
  - touch: Pause, Slower and Faster at the bottom, Go! or Turbo at the bottom right. On a phone, Turbo takes Go!'s place: Go! is up only while he reads, and Turbo works only when he does not.
  - The buttons hide under a card he must read, and the rival's line sits above them.
- The Racing wax upgrade now reads "You earn a turbo after 4 clean gates, not 5."

**`snowline/world.js`** (opt-in only; Snowline sets none of it):
- `clear`: pines stand 12.5 m and more from the trail, rocks 11.5 m. The same random sequence is kept, so the slope looks the same, only wider.
- `throttle(m)`: 1 unless set.
- `dropGates()`, `meScreen()`.
- `stats()` gains `x`, `tx` and `thr`.

No money, rank or race change. Money stays the server's, and only gates move the race; the turbo moves the slope, not the race.

**`v2/tests/cedar-peak.js`** adds section 5:
- the 1366 run banks a turbo and his throttle never goes above 1 by itself;
- at 390, P pauses (the slope clock stops) and P again goes on;
- Down held slows him, and letting go returns him to his speed.

## 3. Checks (emulation: Playwright Chromium, software GL, synthetic touch via CDP; no real Chromebook or phone hardware)

Script `docs/v2-all/handoffs/cedar-peak-2/cp2.js`, 14 checks, real inputs (keyboard at 1366x768, synthetic touch at 390x844):

| Check | 390 touch | 1366 keys |
|---|---|---|
| Controls shown (touch: Pause and pedals; keyboard: Pause and key strip) | ok | ok |
| Pause: slope clock, distance and line frozen 2.5 s, even with keys or a finger | ok | ok |
| Resume from the same spot | ok | ok |
| Faster held: mean speed up (13.5 → up to 17.4 m/s), back to 1 on release | ok | ok |
| Slower held: speed down (13.5 → 6.8 m/s), back to 1 on release | ok | ok |
| A slide from his left to his right steers right | ok (tx 0.8 → 5.55) | ok |
| A finger held still: he comes to rest under it | ok (195 vs 193 px) | ok |
| Idle 30 s at the gates: nothing passes, nothing scores | ok | ok |
| Skip: gate gone, not counted, back later | ok | ok |
| Wrong on purpose: plain miss card, streak 0 | ok | ok |
| 5 right in a row bank a turbo; nothing speeds up by itself | ok | ok |
| He fires the turbo (×1.6) | ok | ok |
| Turbo off when the gates are near (answer time kept) | ok | ok |
| No page errors | ok | ok |
| **FAILS** | **0 of 14** | **0 of 14** |

**5-minute repeat play** (`five.js`: real inputs, 1 in 7 wrong on purpose, the pedals sometimes, fires every turbo, one 4 s pause, replays when a run ends):

| | 390 touch | 1366 keys |
|---|---|---|
| Gates in 5 min | 31 (26 right, 5 wrong on purpose) | 20 (17 right, 3 wrong on purpose) |
| Turbos earned / fired by him | 3 / 3 | 2 / 2 |
| Pauses | 1 | 1 |
| Runs | 2 (1 to the end card, then a replay) | 1 (software GL at about 5 fps runs the slope slower) |
| Decisions a minute; median per gate (includes the robot's 1.2–2.4 s reading) | 6.2; 4.2 s | 4.0; 8.1 s |
| Page errors | 0 | 0 |

**Kit tests on this branch (emulation):**
- `node v2/tests/cedar-peak.js`: 0 FAIL. The bank has 197 items. The 1366 run (24 gates, two misses on purpose) banked a turbo (2) and nothing sped him up by itself. The course bends, moguls, slide, rival, hat, place chart and "learn it again" all pass, and the run reaches the end card. At 390: P pauses and resumes; Down slows him and lets go; 4 gates; no page errors.
- `v2/tests/snowline.js`: every gameplay check is ok at both sizes, so Snowline plays as before. One FAIL is not from this change: "ws-bank.js was not current with the Word Study units". The Word Study data on v2-all `50df22b37` is already stale; it belongs to G-SNOW, and the rebuilt file was not committed here.

**The academic link stays the same:** every gate is a place-value problem from the lesson's own bank (Build the number, What is it worth?, and the rest). A wrong gate says why in plain words, with a place chart. Speed and turbo never answer for him.

## 4. Open, for G-SKI or COORD (not done here)

- HoS list items 2, 3, 4, 7 and 8 are outside this claim: racers, upgrades, the teaching path, the Arena snow-spray ability and the ski sounds.
- The "rush" twist slope still speeds him up by itself for its stretch. It is a course event, not a reward; G-SKI can decide.
- Chromebook frame rate is not measured on real hardware.
- No preview link: nothing here is published. The private build is `V2_OUT=<dir> node v2/build.js` on this branch, then `/games/cedar-peak/index.html`.

## 5. One line for the G-SKI row on MONDAY (COORD to paste; this session cannot push v2-all)

**CEDAR-PEAK-2 (session_0185JPkz9NQxTgRGsGV4c2vT, 2026-12-23, two-hour rule, branch `claude/gifted-franklin-3i71t7`, handoff `docs/v2-all/handoffs/CEDAR-PEAK-2.md`).** Reproduced first: foreground pines covered the coach and the finish (phone), and a sliding finger kept steering the way it started; there was no pause, and Tuck sped him up by itself. Fixed:
- Pause (P/Esc/button) with exact resume, Skip (unattempted, comes back) and Stop for now;
- a turbo banked every 5 clean gates, which he fires (T/button) and which ends before the gates he reads;
- Faster/Slower held (↑/↓, buttons);
- a finger or mouse steers toward itself;
- pines stand clear of the trail.

Checks: 14/14 at 390 touch and 14/14 at 1366 keys. 5-minute plays: 31 and 20 gates, 0 errors. cedar-peak test 0 FAIL; Snowline gameplay unchanged. Emulation only: no hardware, no preview, nothing published.
