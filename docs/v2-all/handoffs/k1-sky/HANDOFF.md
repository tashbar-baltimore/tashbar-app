# K1-SKY: the pre-reader road on Sky Bridges (session_01GJ5WbBinfdatYX1gBAU2uy, lock `claude/claim-k1-sky`, branch `claude/sleepy-faraday-ohtytz`)

| Field | Value |
|---|---|
| HoS ask, his words | "a child learning ABC cannot be assumed to read any instructions. First grade may be functioning at kindergarten level." (K1-GAME-OVERHAUL.md, lane 4) |
| Files | `v2/app/games/sky-bridges/game.js` (section "K1-SKY" + small hooks), `sky.css` (end), new `v2/tests/sky-bridges-pre.js`, `v2/tests/play-k1.js` (playSky taps the G1 Start: 1 line), `docs/v2-all/k1-audition/SKY-BRIDGES.md` + `probes/sky1.js` (the cold look, before) |
| Not touched | `world.js`, `bank.js`, `help.js`. Layers on SKY-LABEL.patch (`d903d0e65`, bank.js/HANDOFF/program.json/its test): apply SKY-LABEL first, then `K1-SKY.patch` (no shared file). |

**When:** the K and Grade 1 rungs (`?skill=MATH.*.L01|L02.*`: add1, addsub, dbl, cback, miss, ten, frev) or `?pre=1`; `?pre=0` off. Grade 2+ roads unchanged (tested: L03.03 A1).

**What he gets** (cold look before: `docs/v2-all/k1-audition/SKY-BRIDGES.md`):
1. Nothing said before his tap (a lesson frame he has not touched): a big gold Start with a hand. After it ONE 14-word line, said to its end (was 18 words, cut at 3.1 s).
2. **Watch me** (first road on the device, and after two misses in a row): "Watch me. 9 plus 3." The hand presses 1, 2, then Build; the beam lands; "9 plus 3 is 12. The beam fits!". His keys and taps do nothing while it shows. Not scored, paid or sent.
3. **Together:** a new fact; "Now you, with my help. 7 plus 8. Type the number. Then press Enter, or tap Build." (phone: "Tap the number."); the hand on the empty answer, never on a digit. The number is his. Wrong: the beam falls, "Too short! 7 plus 8 is 15. Type 15.", the hand on its first digit, he builds it. Right: "Yes! 15. Now you do it." Not scored, paid or sent.
4. **His own bridges**, scored and sent as for every boy. How to answer is said with the first fact of each kind of turn (type and Build; "Tap the beam that fits."; "Tap the friend who is right."; "Tap It fits, or Fix it.") and with the fact every 12 s while he waits. The jump lines (crystals, stones) are said too, queued, never over a fact. The math is never said for him.
5. Two misses in a row (each built right after, as before): "Let me show you." Watch me on a new fact, then Together, then on.

**Checks** (emulated Chromium, SwiftShader; stand-in voice logs each line, start, end, cut):
- `node v2/tests/sky-bridges-pre.js`: 1366 keys 11 ok, 390 taps 10 ok, muted ok, `?pre=0` and Grade 2 unchanged ok; 0 fails.
- Regression: see the board line (sky-bridges-label.js, sky-bridges.js, play-k1.js).
- Looked at 1366 and 390: Start + hand; Watch me hand on the key it presses; Together hand on the "?".

**Limits:** no ear, no Chromebook; Watch me "seen" is per device (like all Sky progress); the mission chip and Break/Boost keep their words (button kit); the "Stage 2" banner itself is not said (the turn's how-line is).
**Next:** a fresh reviewer (REV-K1-SKY), not this session.

## Fix for REV-K1-SKY (NOT PASSED on e9c0246f6: MUST-1, SHOULD-1, SHOULD-2), same session, 2026-12-25
- **MUST-1 (jump lines cut):** on the pre road every line he must act on is said action first and is never cut: "Press Space to jump! A stone is coming!" (phone: "Tap the sky to jump! ..."), "... Jump for the crystals!", "... Jump for the island!", "... Two stones! Jump high!", a stone that hits him (first two a road): "A stone got you! Next time, press space to jump!". The stone and crystal lines come on the first stone/crystals of every pre road (not once a device). Every fact and how-to line on the pre road (type, pick, who, check) now waits for the line he is hearing (`preSay` = `S.whenQuiet`, max 9 s), and the 12 s nudge never speaks over a line. Older roads (`pre=0`, Grade 2+) unchanged (`preSay` is `S.speak` there).
- **SHOULD-1:** the mission said once after Together (or after the opening line on later roads), with the hand on its chip: "Your mission: jump over 5 stones. Press Space to jump!".
- **SHOULD-2:** the miss line on the pre road says the fact in words ("2 planks short! 10 plus 9 is 19. ...").
- **Test:** `sky-bridges-pre.js` adds: the mission said to its end; a stone line fired during the walk is said whole, starts with the action words, and the next fact starts after it ends; no jump line cut; no miss line with symbols. A test hook `__sky.banner(text)` (test only, like `__sky.answer`).
- **Also (before re-review, from REV-K1-SNOW MUST-1, same class):** a fact shown in Watch me or built Together is swapped out of his road and R.again, and the miss path's "new fact" never picks one; `R.preSeen` (lv:i) records them; the test checks none waits in his road. Sky's levels are large, so this rarely mattered here (no mutation failure expected); it is a guard.
