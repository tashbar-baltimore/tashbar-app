# FIX-FLIGHT-R10-RADIO (Run 10 shard 24, job 160142039780: storm boss radio + unnamed 40 s page wait)

Base: candidate `b0c637975` (its flight files equal accepted R4b `634b0f745`). Patch: `FLIGHT-R10-RADIO.patch`, test file only (`v2/tests/flight.js`). Separate from the DEPTH-1 rope/rising-water branch. No game change, no wait made longer or shorter.

## Finding: a test race, not a game failure
- The check called `radio()` in one step and read the note in the next. A right answer on the storm level can bring a cloud bump, which shows its own radio line in between; the read then saw a line from another list. The game is right to show the newest line.
- The 40 s page wait named no line. On the candidate, both scenarios pass locally, twice, under load (a K ABC door test running at the same time): FAILS 0 OK 11.

## The patch
1. Storm radio: called and read in the same page step; "no radio note" checked straight after (`radio()` builds the note at once).
2. Every `waitForFunction`/`waitForSelector` that runs out now says its line in flight.js and what the game was doing (R5's `named()` wrapper, review REV-G-FLIGHT-3-R5). A repeat of the page wait will say where it stalled.

## Proof
- Candidate + patch, full `flight.js`: FAILS 0 OK 11 (local; swiftshader; under load).
- The wrapper's mutations (R5): a broken wait fails with its line and game state.
- Not done: a new mutation of the radio list on this exact patch (the line check itself is unchanged).

Seat REV-FIX-FLIGHT-R10-RADIO is free; route to COORD. Do not self-clear.
