# Changes to the shared 2.0 core (one line each, newest last)

Every change to `v2/app/stage/` (the lesson core) or the one look and button kit goes here, with what it changes for every piece.

- 2026-12-15 · Math builder · The lesson player moved from `v2/app/g2-math/pv.js`, `pv.css` to `v2/app/stage/pv.js`, `pv.css` (HoS decision 4). How to use it: `v2/app/stage/README.md`. Lessons load `../stage/pv.js` and `../stage/pv.css`. No change to how any lesson looks or plays.
- 2026-12-15 · Math builder · `stage.js` state adds `bonuses` (how many $1 streak bonuses were paid) and `misses` (each wrong tap: screen, item number, question), for the tests. Nothing a boy sees changes.
- 2026-12-15 · Math builder · New answer kind `atile` in `v2/app/stage/pv.js` (tap each floor square to cover a shape; the grid measures the card and keeps square cells on a phone). First used by `g3-math/meas3a`. No change to other lessons.
- 2026-12-15 · Core curriculum builder · Word study answer kinds in `v2/app/stage/pv.js` + `pv.css`: `spell` (hear a word or read a clue, tap letter tiles into sound boxes, 🔊 Hear it; `PV.tilesFor` makes the tiles), `sort` (tap a word card, then its pile; Check when all are placed), and `findall` option `inline` (tap the words right inside a text, for proofreading). Test steps for both in `v2/tests/g2-math-pv.js`. First used by `g2-words/ws1`. No change to other lessons.

- 2026-12-16 (core curriculum): `.spbox` sound boxes grow to fit letter teams (dge, tch); was a fixed 70px width.
- 2026-12-16 · Core Program grammar (Lane B) · New answer kind `wbuild` in `v2/app/stage/pv.js` + `pv.css`: build a sentence from word tiles (tap a tile to add it, tap a word in the line to take it back, Check; `n` the sentence, `extra` decoy tiles, `alt` other right word orders, `low` shows the first tile small so the boy capitalizes it). Also `PV.WTOK`, `PV.wjoin`, `PV.shuf`, and the `.gw` word chips that light up in a "Watch me" sentence (hA naming part, hB telling part, hC capital or mark, hD). The test answers it (`v2/tests/g2-math-pv.js`). Nothing else changes.
- 2026-12-16 (core curriculum): on phones, sound boxes shrink (40px) and wrap, so 7-letter words fit at 390px.
- 2026-12-16 (seat 1L2): sound boxes on phones 38px (not 40), so 8-letter Grade 4 words (concrete, squeaky) fit at 390px.
- 2026-12-16 ws-unit.js: a unit with its own letter teams says only its group words with them; warm-up, review and heart words use a broad team list (BROAD), so kneel is kn · ee · l, not k · n · e · e · l.
- 2026-12-16 ws-unit.js: a group may give tapSay, its whole "Tap every word ..." line (homophones sort by meaning).

## 2026-12-16 · seat 2L (Math): big-number tools in the lesson player
- `pv.js`: new kinds `discs` (place-value discs to the millions: lay, take back, trade 10 for 1, break 1 into 10) and `col` (add or subtract in columns from the ones; + types each column's total and carries, − taps "Trade 1 from the left" first, across zeros each 0 becomes 9). New helpers `PV.PLACES7`, `PV.fmt` (commas), `PV.big`, `PV.wordsL` (words to 999,999).
- Additive changes only: the place chart takes 4-7 places (labels and a comma; 2-3 places unchanged); `PV.pad(host, cb, max)` takes more digits when an item sets `max` (default 4 unchanged); `digits` labels numbers over 3 digits; `sign` and `rank` show commas only from 10,000; `whyCmp` explains numbers over 999 place by place. CSS added at the end of `pv.css`.
- Test steps for `discs` and `col` in `v2/tests/g2-math-pv.js`. Every lesson in that test re-run after the change.
- 2026-12-16 ws-unit.js: no silent-e note when the last letter team already holds the e (fare = f · are); in units with their own teams (Grades 4-5), a fill-in-the-blank spelling says the word first.
- 2026-12-16 (seat 1L): `pv.js` story photos (`L.photos`) now also show on warm-up screens (the hook question and the review items), so no warm-up screen is words only (STANDARD.md, pictures). `ws-unit.js` passes the unit's hook and note pictures as `photos` (Grades 2, 4, 5 Word Study).
- 2026-12-16 (seat 2L): `pv.js` new kind `area` (area model: multiply each place part, then add the parts); `deal` takes `rem: true` (stop when the plates cannot each get one more; a left over smaller than the plates); `col` also takes the minus sign `−` as subtract; the `round` line (`bigr`) and `sign` (`bigs`) fit 5-6 digit numbers on a phone. Additive only; test steps for `area` and deal `rem` added.
- 2026-12-16 (seat 2L): `PV.ladder` ignores tool-added keys (`_steps`) when it checks for the same item twice in a row, so area and col items no longer repeat. HALF.map: g4-math/fact12 and g3-math/times5 (The Sky Bridges); both pages load games/half.js.
