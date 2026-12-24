# SWITCH-YARD-REV: independent Switch Yard gameplay review, then scoped fixes

**Claim (session_0185JPkz9NQxTgRGsGV4c2vT, 2026-12-23 23:00 UTC, two-hour rule).** The G-SWITCH owner, session_01T4M7XoQFsLuFqVXaYwoq4j (branch `claude/laughing-gates-hau9k0`), last committed at 16:07 UTC. The last Switch Yard code on v2-all is 203ed5d09 (15:59 UTC), and no newer claim is on the board (v2-all 68540ef79).

Scope:
- an independent review of the current shared build, against the HoS requirements and the 21:55 UTC findings;
- fixes only for findings reproduced here, in `v2/app/games/switch-yard/*`, plus one line of its test.

Work branch: `claude/gifted-franklin-3i71t7`. There is no lock branch: this session may push only its own branch.

**For COORD or G-SWITCH to adopt:** the code is in commit `83b9426e8` and the later SWITCH-YARD-REV commits (game.js, sw.css, and one line of `v2/tests/switch-yard.js`). They were built on v2-all `68540ef79`.

(Also waiting for COORD: Cedar Peak, `docs/v2-all/handoffs/CEDAR-PEAK-2.md` at `737be7b2b`. It is not repeated here.)

## 1. Review of the current shared build (v2-all 68540ef79, line AV2 "How, When, Where")

Played as a boy, 15 cars per size: Chromebook 1366x768 with keys (1-3, Up held) and phone 390x844 with synthetic touch (tap a lever, hold Go). Misses were on purpose at car 2 and car 5 (car 5 is car 2 coming back). Script: `switch-yard-rev/swrev.js`; results: `before-390.json`, `before-1366.json`. Emulation only (software GL; 1366 ran at about 5 fps).

| HoS requirement / 21:55 finding | Result | Evidence |
|---|---|---|
| Pause / take a break | **MUST: missing** | No pause button. P and Esc do nothing: the car rolled on 13.45 m (390) and 8.72 m (1366) in the 2.5 s after the keys. |
| Guided practice shown apart from on-his-own mastery | **MUST: not apart** | The end card said only "12 of 13 cars right the first time". He missed car 2, it came back after its why card (with How to do it), and he missed it again. The card said nothing about this. The pass itself is already on-his-own: first try on fresh cars only, 80%, and help cars never count. |
| The way back after a miss clear | **SHOULD: unclear** | For 2.6 s (390) to 6.6 s (1366, slow GL) after a miss, the three levers still showed and there was nothing to press. "Next car" came only after the car's run to the wrong train. |
| The selected piece clear | **SHOULD** | His lever gets a coloured ring (`.set`, aria-pressed). At a waiting stop board the tap is the answer at once (the car crosses within 120 ms), so the ring is seen only on a rolling car. On a miss, his own pick (`.off`, opacity 0.65) looked like the third lever (`.dim`, 0.4), and the card did not say what he picked. On a right answer, the coin pops over the word of the lever he chose. |
| Brake / accelerate | ok | Hold Go or Brake (Up/Down, two pedals); the stop board holds the car until it is read and the points are set. |
| No answer steering | ok | The points start unset (`pts -1`) on all 30 cars; nothing sets them for him. |
| No passive credit or rank | ok | Idle 20 s: the car glides to the stop board and waits: 0 score, 0 cents. No rank anywhere. |
| Meaningful choices | ok | Every car needs the skill (the word's job is the track). Wrong gives a plain why ("Quickly tells how Hop ran. It goes to How."), and the car comes back. |
| Phone layout | SHOULD (small) | On the intro the sticky "Start the line" sits over the last line ("Twist: morning fog! Golden cars ..."); it is readable by scrolling. The end card's third button, "The station", is below the fold. |
| Page errors | ok | 0 at both sizes. |

## 2. Fixed (owner quiet; game files only)

- **Pause:** the Pause button sits above Brake; P and Esc work too.
  - It stops the yard (the world's frame time is 0: car, tweens and lever wake time), the voice and the music. The next car waits.
  - Levers, keys and pedals do nothing while paused.
  - **Keep going** goes on from the same spot. The break is not run time (inside a why card it is not counted twice).
  - **Stop for now** goes back to the station; it is not shown inside a lesson. The line is not finished and nothing is scored.
- **On his own and with help, apart:** the end card now says "**On your own:** 12 of 13 right the first time" and "**With help:** 1 of 2 cars that came back". The pass rule is unchanged: on his own only.
- **The way back after a miss:**
  - The card names his own pick: "You sent it to ~~Where~~." Then come the why and "It goes to When".
  - The lever row is replaced at once by **Next car**, disabled until the car is back, then focused.
  - His pick on a lever is crossed out and dashed, never just dim.
- **Phone end card:** its stars and lines are a little smaller on a phone, so every button fits.

Not changed (left for G-SWITCH):
- the instant answer at a waiting stop board. It is the owner's design ("the track the points are set to when the car crosses is his answer"); a confirm step would change the game.
- the coin over the chosen lever (it comes from the shared stage);
- the sticky intro button;
- cut lines (two-word lines) use their own miss card, which does not have "You sent it to" yet;
- Skip = unattempted is not built for Switch Yard: dropping a car already in the world needs a world change.

## 3. After the fixes (`switch-yard-rev/swfix.js`, the same play plus checks)

| Check | 390 touch | 1366 keys |
|---|---|---|
| Pause (button / P): car frozen 2.5 s | ok (0 m) | ok (0 m) |
| A lever or pedal while paused does nothing | ok (points stay unset) | ok |
| Keep going: rolls on, the lever wakes | ok (7.55 m) | ok (4.06 m) |
| Miss: "You sent it to …" at once | ok | ok |
| Miss: Next car shown at once, disabled, then wakes | ok (2.6 s) | ok (6.6 s at about 5 fps) |
| End card: On your own 12 of 13, With help 1 of 2 | ok | ok |
| Page errors | 0 | 0 |

The kit test `v2/tests/switch-yard.js` and the phone end-card fit are in section 4 below.
