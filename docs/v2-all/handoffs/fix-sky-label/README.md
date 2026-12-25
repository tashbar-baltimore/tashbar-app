# FIX-SKY-LABEL (2026-12-25)

Builder: session_015qUdtmpGrUMuMvnC96qe7r (G-HOVER seat), lock `claude/claim-fix-sky-label`. Sky Bridges (G-SKY) was quiet since 12-24 23:58 UTC (two-hour rule); only this fix is taken.

## What a boy saw
The Grade 1 game half of `g1-math/add1` opens The Sky Bridges on level A5. The card puts the level name right over the sum: **"ADD 8 AND 9"** over **"9 + 2 = ?"** (FIX-PLAY-K1-R2 note on MONDAY, 12-25 09:45 UTC; seen again here at 390x844 over "8 + 5 = ?"). A boy reads it as an order: add 8 and 9. A1 has the same fault: "Add 0, 1 and 2" over "7 + 1".

## The fix
- `v2/app/games/sky-bridges/bank.js`: A1 is **"Sums with 0, 1 or 2"**, A5 is **"Sums with 8 or 9"**. Same ids, same facts; true of every fact in the level.
- `docs/v2-all/program/program.json`: the one line that names A1. **After applying, run `python3 docs/v2-all/program/mk.py`**: it regenerates `v2/app/program/data.js` and `v2/app/stage/plan.js` with only that name changed (checked: byte-identical to my hand edit). They are left out of the patch because each is one 600 KB line.
- `v2/app/games/sky-bridges/HANDOFF.md`: a short note.
- Not changed: `v2/app/lab/sky-base/` (the before-picture).

## The test: `v2/tests/sky-bridges-label.js` (new file, test kit picks it up)
1. No level name reads as "add / take away <numbers>".
2. A5 at 390x844 and at 1366x768, 3 cards each: the line above the sum names a number of that sum.
3. **The Sky Boost pressed off a crossing** (while he thinks, standing still), with the **real B key at 1366** and a **real tap on the rocket at 390 (touch)**. He first earns one boost with a quick right answer and types the first digit of the next answer. Then: the boost does not fire, is not spent, his digit and the card stay the same, and the rocket shows it is ready. A second press spends nothing. A wrong answer does not use it. On the right answer it fires on his next bridge (zoom, 1 spent, counted as fired) and is no longer ready.
   - The next card comes up while he is still walking off the last bridge; there B fires at once (on a crossing). So the test waits until he stands still.

Results (emulated Chromium, SwiftShader; scripted, not a person):
- `sky-bridges-label.js`: 5 ok, 0 fails.
- `sky-bridges.js`: 18 ok, 0 fails.
- `half.js`: 7 ok, 0 fails.

It fails by name on three broken versions:
- old names: 3 fails;
- a boost that fires off a crossing: "fired off a crossing", "spent the boost";
- a ready boost that never fires: "did not fire on his next bridge".

## Round 2: REV-FIX-SKY-LABEL MUST-1 and SHOULD-1 (2026-12-25)
The reviewer (session_01AAtYymA1PAu7mozDtKdmwc) found the same misreading in the times and divide levels. The patch above now replaces the first one (it holds both rounds) and applies cleanly to board `7fc34b37a`.
- **MUST-1:** M1 "Times 0 and 1" is **"Times facts with 0 or 1"**, M3 "Times 5 and 10" is **"Times facts with 5 or 10"**, D1 "Divide by 1, 2, 5 and 10" is **"Divide facts with 1, 2, 5 or 10"** (also the base name in bank.js and the D1 line in program.json). One-number names such as "Times 7" and "Divide by 9" stay: they are true of every fact in the level. The lesson page `g3-math/div3.html` keeps its title (a lesson title, not over a sum).
- **The test, widened:** the name check also catches times and divide lists ("Times 5 and 10", "Divide by 1, 2, 5 and 10"; checked: it fails on the 3 old names). On the page it now also reads D1 at 390x844 and M3 at 1366x768, 3 cards each.
- **SHOULD-1:** the boost check answers its quick first try inside the page (no round trip) and tries up to 3 cards, so a slow machine still earns the boost.
- **Results** (emulated Chromium, scripted, not a person): `sky-bridges-label.js` 7 ok, 0 fails; `sky-bridges.js` 18 ok; `half.js` 7 ok.
- **Note for COORD:** on board `7fc34b37a`, `mk.py` already changes `v2/app/stage/plan.js` before this patch (3 text lines and the hashes), so the generated files are not in the patch; run `mk.py` after applying, as before.

## Integrate
- The patch applies cleanly to board `4059ac9b5`, and still applies after `docs/v2-all/handoffs/fix-sky-boost/SKY-BOOST-R2.patch` (different files).
- `git apply docs/v2-all/handoffs/fix-sky-label/SKY-LABEL.patch && python3 docs/v2-all/program/mk.py` (round 2 patch; applies to board `7fc34b37a`)
- Seat **REV-FIX-SKY-LABEL-2** is free (fresh, or the same reviewer for the MUST); I do not clear my own work. No deploy.
