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
robot play `v2/tests/g2-math-pv.js` (G2ONLY) on 12 lessons the fix touches most (times0, frac3b, frac3a, g6-2,
cap1, fact1, prob7, dbl, g2-31, r2-3, g4-12, add5): all reach Done at 1366 (all right) and 390 (with misses), FAILS 0.
Claude look at frac3b: we1 is 1/2 in 4 pieces with a hint; check 1 of 6 is now 1/4 in 8 pieces, on his own; clear at both sizes.

**Fresh review (helper, not the writer; code read only): ship.** Its one note, kept on purpose: a check maker that keeps a
counter (grammar gr-unit.js, reading rd-unit.js: `set % 2`) advances it on each extra draw, so set A can come from the B half of
the next deal. Extra draws happen only when the first set holds a shown question; set B still never repeats a question of
set A (the existing `last` rule). Not a crash; the A/B split may be from different deals.

**Next step:** a fresh reviewer (not this session) reads the pv.js diff; then any seat may run `fresh-check.js` after a check change.

## FRESH CHECK 2 (taken over 2026-12-23 06:20 UTC by session_01T5wrcmU9xvs9u7Siybkt3o; the two REV-FRESH SHOULDs)

| Field | Value |
|---|---|
| Seat / session | LOOK-FRESH (takeover) / session_01T5wrcmU9xvs9u7Siybkt3o |
| Lock / work branch | `claude/claim-look-fresh-2` / `claude/nifty-ptolemy-1i203j` |
| Base commit of `claude/v2-all` | 7cc818e3c |
| HoS ask, his words | "a fresh check he does alone on something new. No filler, no repeated answers." |
| Files I own | `stage/pv.js` (PV.exprs, PV.itemText, PV.note, the PV.check score), `g4-math/add5.js` (mixlen), `program/fresh-check2.js` |

**Done (5e18e84fa):**
- A Watch me is not a question, so PV.qkey never saw it: a check could ask the exact demo (g3-math/times1: Watch me 6 × 10 = 60, then a
  check 6 × 10, 28% of its check questions). Now the sums (6 × 10, 63 ÷ 9, 8 − 3; not fractions, not "4 −2" or "(−3, −4)") shown or
  spoken on warm-up / I do / we do screens are noted (PV.show, STAGE.speak wrapped once in PV.run, the questions' own words), and his
  practice / build / mixed questions too. PV.check scores each draw: a shown question 100, a question on a shown sum 10, a practice
  question 1; it keeps the lowest of the same 12 draws. Nothing else in the player changes; a fixed set is unchanged.
- **Freeze found and fixed:** g4-math/add5 `mixlen` drew a first and then looped for a b with 2 carries; an a ending in 00000 (80 of
  800,000) has none, so the page hung (about 1 draw in 10,000; drawn several times a lesson). Both are drawn again now, bounded.
- `program/fresh-check2.js`: the report; every maker runs under a 2 s limit and a hang prints FREEZE. `-v` gives examples per lesson.

**Checks run:** `fresh-check2.js` all 772: shown 0.5% -> 0.0%, Watch me sum 1.1% -> 0.3%, practice 1.2% -> 0.2%, FREEZE 0.
`fresh-check.js` all: 166 -> 1 lessons (unchanged). Robot play `v2/tests/g2-math-pv.js` (G2ONLY) at 1366 (all right) and 390 (misses,
failed check, set B): g4-math/add5, g3-math/times1, div4, sq1, g1-math/dbl, reading/r8-4 (Review Room, stateful maker), g7-words/ws5,
grammar/g4-32: 16 plays, FAILS 0. In the browser at times1's check: PV._shownEx held 6×10, 2×5, 2×7 ...; the check opened on 9 × 10.

**Left for lesson owners (the engine already picks the best of 12; these pools are small or the set is fixed):** g3-math/sq1 27%,
g5-math/vol6 27%, g3-math/div4 20% (oops 63 ÷ 9 is the warm-up's), g0-math/take 17% (8 − 3), g1-math/dbl 14% (doubles), g6-math/prop7
13%: a `notShown` guard like g3-math/div1's would close them. g1-math/coins (67%) is coin values, not a repeat: no action.

**Fresh code read (helper that did not write it): SHIP, no MUST.** Its SHOULDs taken: the draws stop when only a practice question is
left (`bestN > 1`, so the gr-unit / rd-unit A/B counter stays in step); "3-4", dates, times and fractions are not read as sums. After
them: shown 0.5% -> 0.0%, Watch me sum 0.9% -> 0.3%, practice 1.2% -> 1.1%, FREEZE 0; replay grammar/g4-32, reading/r8-4, times1, add5
at both sizes FAILS 0. Not taken (minor): "3 x 4" with a letter x, and 10 × 6 vs 6 × 10.

**NOT YET IN `claude/v2-all`, on purpose.** Any stage/pv.js change stales the robot play of every engine lesson (core.js), and the
last one took ENGINE-REPLAY about 1.5 hours (638 lessons). **Exact next step:** merge `claude/nifty-ptolemy-1i203j` into
`claude/v2-all` together with a full replay at 1366 and 390 recorded in play.json (ENGINE-REPLAY's way, in batches), or fold it into the
next seat that changes pv.js and must replay anyway. The add5 freeze fix alone can go in first (one lesson, replayed above).
