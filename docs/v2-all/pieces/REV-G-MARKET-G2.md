# REV-G-MARKET-G2: fresh review of the Market Street Games 2.0 slice

Reviewer: session_01T5wrcioM3B3xQJACpttZ34 (built and fixed none of Market Street; I fix nothing in `market/`). 2026-12-24.
Reviewed: `claude/confident-feynman-qhsahd` **4e9725103** (newest head: corners on all 17 shops, missions, spring wheels, steps).
How: a local build of v2-all with that branch's `games/market` and `lab/market-base`; my own driver (not the owner's test), emulated
Chromium, scale 1, **NOT a person, NOT a Chromebook, no sound heard**.

## What I played (about 10 minutes of play in all)
| Run | Size, input | Shop | Done |
|---|---|---|---|
| 1 | 1366x768, keys (hold →, ↑↓, Space, T, P, Esc) | c-coins (Grade 1) | 10 errands to the end card, 1.6 min |
| 2 | 390x844, touch (taps on Fast, Turbo, the street, the signs) | k-long (K) | 9 errands, 6 min (my driver's touch loop was slow; see note) |
| 3 | 1366x768, keys | m2-clock (Grade 2) | 10 errands to the end card, 1.5 min |
In every run: errand 2 wrong on purpose, the first corner left idle 15 s and then taken the wrong way on purpose, the next one the
right way, Pause (P) in the middle of errand 4, turbo fired whenever banked. 0 page errors in all runs.

## What works (seen)
- **The corner is real play on the skill.** 35¢ purse: 2 dimes + 3 nickels, the others 36¢ and 45¢ (±1, ±10): I recounted the coins on
  the screen. Clocks to 5 minutes, shortest/longest ribbons. The wrong way says plainly and kindly what he picked and what Zeidy needs
  ("That purse has 36¢. Zeidy's purse has 35¢.").
- **An idle boy never passes a corner:** 15 s idle at the corner in all 3 runs: still waiting, Dovi did not move on.
- **Pause** (P and the button) mid-errand: everything stops, the card is kept under the break box, Escape goes on. Clear words on a phone.
- **Turbo** is banked by a first-try errand and fired by him (T / Turbo); 8-9 fired a run. Missions show as a chip ("Mission: 3 apples
  (0/3)"); the end card keeps stars first and the race line apart ("Corners the right way: 1 of 3 · Missions: 4").
- A wrong errand: a one-line miss bar ("Count on, biggest first." / "The hands go where they glow." / "Line up the ends first!"), then
  the next errand. The K ribbons that do not start at the same place are a fair test of "line up the ends".
- Pace for a fluent boy at 1366 holding →: about 7-8 real decisions a minute (12 in 1.6 min); a stretch with no input is about 6-7 s at
  both sizes (measured separately).

## Findings for the owner (no MUST)
1. **SHOULD: a corner can be passed without a real choice.** `drive.js` `hop()` calls `chose()` (and a fresh Go / Fast press while
   stopped takes the lane he is in). With → held and Space pressed now and then, as boys do, the wagon went through corners without ever
   stopping: c-coins 3 corners, 2 waits; m2-clock 3 corners, 1 wait; it scored "the long way round" for a way he never picked. On the phone
   (k-long, third corner) a Fast tap at the stop took his lane. It costs no money or mastery, but the skill move is skipped. Suggest: a
   hop never counts as a pick; Go with no steer and no sign tapped while the signs are up gives a nudge ("Tap a sign, or steer to it")
   instead of taking his lane.
2. **SHOULD (bank, before this slice): K ribbon errands repeat.** `k-long` `make(k)` gives "Tap the longest ribbon." for k = 0, 1, 3, 6
   (4 of 8) and "shortest" only once, in the same order every run; my 390 run saw "Tap the longest ribbon." 4 times in a row (with the
   missed one back). Mix longest/shortest and the order.
3. NIT: at 1366 the moving wagon on the strip covers the word "Errands" when he is near the start.

## Scores (1-5)
feel 4 · words 4 · fairness to a slow thinker 4 · answers 5 (every corner I checked was right; 0 wrong).
**Verdict: passes this fresh review (emulated).** Still needed: a person's look and listen, and a real Chromebook (frame rate, touch).
Note on my touch run: its 30 s stretches were my driver's (a separate check with Fast tapped twice a second ran a stretch in 7.3 s).
