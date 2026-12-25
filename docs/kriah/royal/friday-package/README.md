# Friday offline preview of exact candidate 7 (lane A)

Meir's reset (Royal board, Dec 24 18:20 ET) asked for something he can open himself and a simple map of the learning. This folder holds
the pages beside the game in the zip, and the proof. The zip itself is not kept here: it is made from the exact candidate 7 build plus these files.

- `START-HERE.html`: three made-up journeys (new reader, Eli coming back, older boy catching up) and the grown-up's buttons.
- `MAP.html`: the one-page learning map (10 lands, 103 lessons; one lesson's steps with pictures; what counts).
  Its pictures (`preview/pics/*.jpg`) are screens of the real game from the test runs; screenshots are not stored in the project.
- `seed-eli.js`: one made-up returning reader, made by the test kit playing the exact package (placement, then one full chapter), dated a day earlier.
- `test-pkg.js`: opens the package from the file system with the network blocked and walks all three journeys. `test-output.txt`: its run on the unzipped zip.
- `RECEIPT.txt`: the exact tree, the manifest check (86 of 86 files byte for byte), the hash of every added file, what was tested, limits.

Zip: `Kriyah-Kingdom-preview.zip`, 9,056,657 bytes, sha256 `51c9ed1497843bc50fe6238df7fd6a3dbaea7d4c519084506d5325024f9d6992`.
Handed to the owner in the session, not uploaded or shared anywhere. Candidate 7, its artifact and stable 6 are unchanged.

Rebuild: `git checkout 0b6cfd93e && BUILD=0b6cfd93e node kriah-site/public/royal/tests/bundle.js <dir>/game`, then put these pages beside
`game/` (`seed-eli.js` in `preview/`), add the 12 screen pictures to `preview/pics/`, and run `node test-pkg.js <dir>`.
