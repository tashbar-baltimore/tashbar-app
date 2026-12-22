# PAD-KEYS: a real keyboard on the shared number pad (MONDAY START HERE seat PAD-KEYS)

Seat PAD-KEYS, session_01A6aeydztWpWNa5jWaPmiTk, claimed 2026-12-22 06:22 UTC (lock `claude/claim-pad-keys`), after GFX-KIT and NARRATION.

## Done
- **COORD-ROUTE-6 `PAD-KEYS.patch` adopted** (sha256 5cd99a4ab370, from `claude/sharp-pasteur-fsa9zw`; applied cleanly to v2-all b5183a39b, offset 13 lines): `stage/pv.js` (one keydown listener that presses the pad's own buttons: 0-9 and the number pad by key position, Backspace/Delete erase, Enter = Check, `-` and `.` only where the lesson shows them; not in text boxes or with Ctrl/Alt/Cmd; the newest pad takes the keys) and `stage/pv.css` (a pressed key shows the tap look).
- **Keyboard walker** (`COORD-ROUTE-6/pad-keys-walker.js`) on the patched build: g3-math/times1 at 1366 and 390, g2-math/add1 at 390, g6-math/dec7 (point key), g6-math/int7b (minus key): typed 120 → "12" (2-digit limit kept), Backspace → "1", Numpad7 → "17", Delete ×3 → "", `-` and `.` ignored where not shown, ".5" → "0.5" on dec7, "−5" on int7b, Ctrl+1 ignored, Enter on empty does not check, Enter with an answer checks once; no page errors. Same as COORD's proof.
- **Robot touch play** (`v2/tests/g2-math-pv.js`, G2ONLY): g3-math/times1, g6-math/dec7, g6-math/int7b reach Done at 1366 (all right) and 390 (with misses): **6 ok, 0 fail**. (g2-math/add1 is not in that robot's list.)

## Open
- A real Chromebook keyboard try on one pad lesson (simulated here).
