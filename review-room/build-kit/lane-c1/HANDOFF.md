# HANDOFF: lane c1, Comparing texts and arguments, T-0040 to T-0043 (Grades 5-8)

Builder branch: claude/funny-thompson-f34ryz (based on claude/focused-cerf-9arl4f). The owner session merges and publishes; this lane never publishes.

## How to work here
- Work folder: a copy of review-room/ with pics/ filled from art/pics (main and the art branches), served by `python3 -m http.server 8768`.
- Each lesson is written by a script in `src/t00NN.py` (run with `RR=<work folder> python3 src/t00NN.py`); edit the script, not the JSON.
- Checks: `node build-kit/check-lesson.js lessons/T-00NN.json --art pics`; `python3 build-kit/merge-index.py`; `NODE_PATH=$(npm root -g) RR=$PWD node build-kit/shoot.js T-00NN <out> hook,because,check,done` and again with `phone`.

## Done
- T-0040 (Grade 5, One Event, Many Accounts): Three Accounts of the Great Fire (1.0 passage c45_u56three), new case from c45_u56memory, new Sefer Torah check and bus next-day texts. Checker passes; laptop and phone play to the end, 0 errors. Claimed in claims.json. Fresh reviewer scored it (5,4,4,4,3,5,5,3,4,4,5,4; no wrong answers); every must-fix and most should-fix done, listed in gates.fixedAfterScoring.

- T-0041 (Grade 6, Claim Spotter): Akiva's editorial Keep The Beacon on Paper (C68.ARG.01), case on Eli's reply, new garden-letter check and fountain next-day. Checker passes; laptop and phone play to the end, 0 errors. Claimed. Fresh reviewer scored it (4,4,4,4,3,4,4,3,3,4,4,4; no wrong answers); every must-fix done, listed in gates.fixedAfterScoring.

- T-0042 (Grade 7, Side by Side): The Blue Crab and A Waterman's Year (C68.BAY.02, BAY.04, as in 1.0), oyster case (BAY.03), lighthouse check, Fort McHenry next-day. Checker passes; laptop and phone play to the end, 0 errors. Claimed. Fresh reviewer (first scores 4,4,3,3,3,4,4,1,3,4,4,3: two bad proof lines) then a re-check after fixes (5,4,4,4,4,5,5,3,4,4,5,4; no wrong answers); all must-fix done.

- T-0043 (Grade 8, Check a Claim): Akiva's editorial Test First (C68.POL.05), case checks three claims against The Summer Fear (C68.POL.01), new reading-program check, ZoomUp next-day. 1.0's 1918 flu texts are claimed by T-0036/T-0049. Checker passes; laptop and phone play to the end, 0 errors. Claimed. Fresh reviewer (first scores 4,4,4,4,3,4,4,2,3,4,4,4: a missing proof line, a reworded source line) then a re-check after fixes (5,5,4,4,4,5,5,4,4,4,5,5; no wrong answers); all must-fix done.

## Next step
- Lane done. Waits on: the owner session merging and publishing; a person playing each lesson in the Review Room; a player and checker change for scene pictures instead of empty after-answer boxes; a player change for the Grade 6-8 typed sentence; blue crab and waterman photos for T-0042.

## Decided, and why
- proofAll means one list per piece: [pieceA, [pieceB option 1, pieceB option 2]]. T-0040's 'Same fact, two sizes' fixed to that shape.
- No Pixabay key in this session: library art only; missing photos go in each lesson's open list.
- The check and next-day pictures use picAfter, because check-lesson.js fails a check picture without it. The HoS (14 Dec) wants no empty picture boxes: a scene picture first and the answer picture as a reveal. That needs a player and checker change; listed in each lesson's open list.

## Open
- After-screenshots (shots/T-00NN-after-*.png) are made in the work folder by shoot.js with MOMENTS and are never committed; the owner session re-makes them when it publishes.
- See each index entry's "open" list.

## RETIRED 2026-12-18 (J3)
The JSON in lessons/T-0040..43.json is now the source (v2: twins, lengths balanced). Do not re-run src/t00NN.py: it would undo those fixes.
