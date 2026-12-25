# Friday offline preview of exact candidate 7 (lane A)

Meir's reset (Royal board, Dec 24 18:20 ET) asked for something he can open himself and a simple map of the learning. This folder holds
the pages beside the game in the zip, and the proof. The zip itself is not kept here: it is made from the exact candidate 7 build plus these files.

- `START-HERE.html`: three made-up journeys (new reader, Eli coming back, older boy catching up) and the grown-up's buttons.
- `MAP.html`: the one-page learning map (10 lands, 103 lessons; one lesson's steps with pictures; what counts).
  Its pictures (`preview/pics/*.jpg`) are screens of the real game from the test runs; screenshots are not stored in the project.
- `seed-eli.js`: one made-up returning reader, made by the test kit playing the exact package (placement, then one full chapter), dated a day earlier.
- `test-pkg.js`: opens the package from the file system with the network blocked and walks all three journeys. `test-output.txt`: its run on the unzipped zip.
- `RECEIPT.txt`: the exact tree, the manifest check (86 of 86 files byte for byte), the hash of every added file, what was tested, limits.

Zip (current): `Kriyah-Kingdom-preview.zip`, 9,057,025 bytes, sha256 `bb2f512ed5301db78ec6d85ad788090823ba74987aab3c70156cb04c92a70f30`
(first version 51c9ed14...6992 replaced after the fresh review, below).
Handed to the owner in the session, not uploaded or shared anywhere. Candidate 7, its artifact and stable 6 are unchanged.

Rebuild: `git checkout 0b6cfd93e && BUILD=0b6cfd93e node kriah-site/public/royal/tests/bundle.js <dir>/game`, then put these pages beside
`game/` (`seed-eli.js` in `preview/`), add the 12 screen pictures to `preview/pics/`, and run `node test-pkg.js <dir>`.

## Fresh review (an agent that did not build it), and what changed
Played all three journeys cold at 1366 and 390 from file://; checked the 16 added files' hashes, the 86 game files against the manifest,
and the ladder against the game's own lesson list: all match. Verdict: a non-technical head of school could open it alone.
- MUST, fixed: MAP step 2 said the guide says the letter's name and sound; the game's voice never says Hebrew. Now: the grown-up says it with him.
- Fixed in the pages: Eli "yesterday" (the dates age) -> "on an earlier day", "letters he has read before come back first"; the Next / Begin / Go
  buttons and "Right if he said it" in the steps; "scroll to the top of the panel"; the buttons are bottom right when it is his turn;
  Back button to return; the Golden Gate row (Ayin to Tuf, Veis and Chaf); the Siddur Palace / Chumash Hall note; review wording
  (next day vs 1, 3, 7, 14 days after he reads it alone); the background reaches the bottom; "practice".
- Left in candidate 7 (not changed): the grown-up panel opens scrolled to its bottom and repeats totals; placement says "Good" after a
  Not yet; B's "no evidence yet" lists letters not taught yet. These go to candidate 8 (A) and to lane B.
