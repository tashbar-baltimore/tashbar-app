# Royal Journey, lane A: child play check (emulation only)

Three made-up readers, played by `kriah-site/public/royal/tests/play-children.js` in Chromium emulation. No Chromebook, no microphone hardware, no real audio: the microphone is a stub (`window.__setMic`), and nothing is recorded.

| Reader | Size, input | What is checked | Result |
|---|---|---|---|
| Noam (new) | 1366x768, keys | parent consent (recordings no); mic unplugged mid-chapter (pause card, a key press scores nothing, replug and Try again keeps the same step); mic turned off (the grown-up listens); misses on read, pick and flight; chapter 1, home, chapter 2 | all ok |
| Eli (returning) | 390x844, touch | teacher consent; chapter 1; page closed; reopened the next day: one gold button, CONTINUE goes to chapter 2 | all ok |
| Moshe (older, remedial) | 390 touch and 1366 mouse | mic blocked at the check, the grown-up listens; knows letters, no nekudos: placed at Kometz and Pasach after 9 cards; one miss and its repair | all ok |

Voice: no spoken line has a letter name or Hebrew. No page errors. The source page and the offline bundle both pass.

## What changed in A (this pass)
- **Each chapter has its own place and goal.** Reading happens in the land's painted reading room (`kk-room-<land>-wait-1/-2`), with one lamp (`-light-off` / `-light-on`) for each chapter of the land, on the spots 1.0 measured (`rooms.json`, read only). Today's lamp has a pulsing ring; the goal line says "Learn 2 new signs · Read the gate sign · Light lamp N". When he reads the gate alone, he comes back to the room and the lamp lights for good. Chapter 2 opens with lamp 1 lit and lamp 2 ringed. The fortress room and the tower room are different pictures. On a phone, the lamps hang in a row under the top bar, never behind the card. An unlit lamp shows a faint ring, so he can count what is left (a tower star is only a dot until it is lit).
- Top bar: "LAMPS 1 of 7" in place of the repeated "NEXT ... gate".
- Placement: a look-alike card ("Which one is Nun?") showed two letters on a scroll while the strip asked for one. It is now two big signs he taps (or he points and the grown-up scores it). Recognition only, never counted for mastery.
- The "starts at" card no longer keeps the stale guide line "Good. Read the next sign."
- Plain words: "Read the sign on the gate", not "Read the gate".

## Art
No new art is needed: every room, lamp and land scene used is already in `art/pics`.

## For other seats (not changed here)
- **C (flight):** the flight always uses `kk-land-fortress-1/-2`, so a reader placed in the tower land flies over the fortress. The land scenes for every land exist (`kk-land-<land id>-1/-2`, e.g. `kk-land-tower-1`).
- **B (placement):** a brand-new reader's first card can be a look-alike pair (Gimmel and Nun), because the search starts in the middle of the letters. A novice might do better starting with Alef.

## Checks (run on this commit)
play-royal (source 126 ok; bundle 126 ok), play-children (noam, eli, moshe on source; moshe on the bundle), learning.test (all pass), journey-check (all ok), play-privacy (52 ok), check-flight-combined (148 ok), flight-offline-regress (26 ok), play-royal-flight (32 ok).

Private preview build: `node kriah-site/public/royal/tests/bundle.js <out>` (deterministic; fingerprint `find . -type f | sort | xargs sha256sum | sha256sum`, first 16: see the board).
