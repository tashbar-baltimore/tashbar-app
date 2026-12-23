# FRESH CHECK handoff (seat LOOK-FRESH, session_01T5wrcjHXhLrh72DmLhS69a, 2026-12-23)

**HoS ask, his words:** "a fresh check he does alone on something new. No filler, no repeated answers." (Meir 2026-12-22, MONDAY.md)

**Found:** 168 of 772 engine lessons sometimes drew a check question that is exactly a warm-up, I do or we do question he had
just been shown or helped through (g2-math/times0: 1 check question in 4; g3-math/frac3b's check always opened with we1).

**Done (branch `claude/sleepy-maxwell-oezqpi`):**
- `v2/app/stage/pv.js` (shared): `PV.qkey` (the same question whatever order its choices come in); `PV.ask` notes every
  warm / learn / together question in `PV._shown` (reset in `PV.run`); `PV.check` now keeps, of up to 12 draws (the budget it
  already had), the set with the fewest shown questions, after its existing rules (no question twice in a row, nothing from
  the set just done). A fixed set is unchanged; nothing else in the player changes.
- `v2/app/g3-math/frac3b.js`: the check's first item was we1 itself (1/2 in 4 pieces); now 1/4 in 8 pieces (never asked before).
- `docs/v2-all/program/fresh-check.js`: the report. Result: lessons with a repeat 168 -> 1 (g2-math/times0 at 1.9%, a small
  pool, best of 12); repeated check questions in 60 draws 1331 -> about 60.

**Checks run:** `fresh-check.js` (all), `mistakes.js` on the changed lessons (0 found); `v2/tests/mistakes.js` fails only on
k-read/r31 (M3d) and reading/r3-7 (M7c), the same without this change (not mine; their owners' work in progress);
robot play `v2/tests/g2-math-pv.js`: see the seat row for the result.

**Next step:** a fresh reviewer (not this session) reads the pv.js diff; then any seat may run `fresh-check.js` after a check change.
