# G-HARBOUR handoff: The Harbour Pilot upgrade (MONDAY section 2)

| Field | Value |
|---|---|
| Seat / session | G-HARBOUR / session_01GJ5WbBuoCoXB8ax7m62CBj |
| Lock branch | `claude/claim-g-harbour` |
| Work branch | `claude/elegant-shannon-qm7qmm`, merged into `claude/v2-all` after each step |
| Base commit of `claude/v2-all` | cbf172d20 (claim) |
| HoS ask, his words | "real steering and jumping ... danger that suits his age, big bursts in the scene ... humor, danger, suspense ... a reward he feels"; "Improve existing games and share mechanics rather than building from scratch" |
| Files I own | `v2/app/games/harbour/*` (game.js, fx.js, harbour.css, bank.js, index.html), `v2/tests/harbour.js` |
| Shared files NOT edited | `stage/stage.js` (CHIZUK), `stage/game-kit.js`, `stage/gfx-kit.js` (GFX-KIT), `games/half.js` |
| Tests | `node v2/tests/harbour.js` (bank, map, a whole stretch at 1366 and 390) |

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
