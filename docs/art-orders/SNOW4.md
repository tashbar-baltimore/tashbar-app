# Order SNOW4 (2026-12-18) · status: SENT 2026-12-18 by email from the school account to the HoS's image account (seat J4, Snowline), Gmail thread 1a28a9e143f8e82c

**PLACED 2026-12-21** (seat SNOW-CARGO): all 8 loads are used in the Snowline payoff, `v2/app/games/snowline/game.js` CARGO.

For: **Snowline 2.0** (`v2/app/games/snowline/`), fresh review 3 MUST 6 (`docs/v2-all/reviews/snowline-j4-rev3.md`): every slope's
payoff shows the same village painting; each slope's own cargo should be seen arriving (game.js STORY: oil, potatoes, flour, seforim,
coats, shovels, menorahs, lanterns). The library has only photos of these; Snowline is painted, so a painted set is ordered.

**Line for every item:** "a warm stylized 3D animated-film painting, soft daylight from the left, clean painted edges, no harsh baked
shadows", then the line in the table. No text, letters, numbers or symbols anywhere (no letters on seforim, no marks on the coins). No
logos or watermarks. No crosses, X shapes or other religions' symbols. No people. PNG.

| # | File | Used as | Size | Prompt (after the line above) |
|---|---|---|---|---|
| 1 | `snow-cargo-1` (IN art/: snow-cargo-1-1, -1-2, 2026-12-20) | the payoff of slopes 1-4: the load that slope's sled brings into the village | 2048 x 512, 4 cells of 512 x 512, on a truly transparent background | four winter sled loads, each centred in its own cell, the same size, each a neat pile tied with rope and dusted with snow: 1) clay jugs of olive oil and a bundle of white candle wicks; 2) burlap sacks of potatoes with a bundle of split firewood; 3) cloth sacks of flour and a wooden crate of jam jars; 4) a tall stack of books with plain dark leather covers and gold edges, tied with a strap, beside a small wooden box of chalk |
| 2 | `snow-cargo-2` (IN art/: snow-cargo-2-1, -2-2, 2026-12-20) | the payoff of slopes 5-8 | 2048 x 512, 4 cells of 512 x 512, on a truly transparent background | four winter sled loads, each centred in its own cell, the same size, tied with rope and dusted with snow: 1) a wooden crate of folded dark winter coats with pairs of brown boots on top; 2) a bundle of wooden snow shovels; 3) a wooden crate with two shiny silver eight-branched Chanukah menorahs (plus a shamash) standing in straw and a small cloth bag of plain gold coins; 4) a row of brass lanterns with warm glowing light |

**When they arrive** (Drive "Tashbar Art Inbox", issue #1489): check each cell against its line and the picture rules; add to `art/`
(app-ready webp, catalog row: `art/README.md`); cut the cells; in `game.js` `payoff()` add the slope's cargo cell to `who` (beside Reb
Nosson and the sled), cell = slope number. Until then the payoff shows the village with the slope's own line.
