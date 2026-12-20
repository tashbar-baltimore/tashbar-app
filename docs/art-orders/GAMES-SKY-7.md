# Order GAMES-SKY-7 (2026-12-20) · status: NEW lines in docs/art-orders/QUEUE.md (the picture autopilot emails them; the image account address is not in this repository) (seat M4, session_01Ub8m74rdbD4AdrvAk2kRrp)

For: **The Sky Bridges 2.0** (`v2/app/games/sky-bridges/`), seat M4. The fresh review SKY-M4 (`docs/v2-gallery/reviews/sky-m4-rev.json`)
scored story 3: every chapter's payoff shows the same picture of the same four villagers, and the people each chapter talks about never
appear. Until these arrive, `CHPIC` in `game.js` uses library paintings for chapters 2, 6, 9, 10 and 11, and the old picture for the rest.

**Every item:** "a warm stylized 3D animated-film painting, soft golden light, the same look as `art/pics/game-sky-open-1.webp`,
`game-sky-open-2.webp` and `game-sky-title.webp`: floating meadow islands above a sea of cloud, joined by wooden rope-plank bridges".
The cast looks the same in every picture: **the boy** (about 10, navy kippah, green shirt, tzitzis, dark pants; `game-sky-boy-sheet-1`)
and **Reb Ezra** (white beard, black hat and long black coat; `game-sky-guide-sheet-1`). Boys and men only, modestly dressed.
Landscape 1600 x 900, the people in the middle third (a tall phone shows the middle). No text, letters, numbers or symbols.

| # | File | Chapter, used as | Prompt (after the line above) |
|---|---|---|---|
| 1 | `game-sky-pay-c1` | The Meadow Valley payoff | young boys with small backpacks run across the new bridge to a little wooden cheder on the next island; their rebbe waves from the door; the boy and Reb Ezra watch, smiling |
| 2 | `game-sky-pay-c2` | The River Gorge payoff | a baker in a white apron and a boy roll a cart of flour sacks over the bridge to a village bakery; braided challahs cool in the bakery window |
| 3 | `game-sky-pay-c3` | The Pine Cliffs payoff | woodcutters (men in work clothes and caps) carry bundles of wood over the bridge toward cottages with warm lit windows; late Friday afternoon light |
| 4 | `game-sky-pay-c4` | The High Falls payoff | men carry wooden water buckets on shoulder yokes across the bridge from a waterfall island to the village well |
| 5 | `game-sky-pay-c5` | The Eagle Peaks payoff | a young chasan in a dark suit and hat, with his father and brothers, crosses the bridge to a chuppah (a plain cloth canopy on four poles) on a high peak, men waiting to greet them |
| 6 | `game-sky-pay-c6` | The Summit Road payoff | men and boys from every island stream over many bridges to a big hall on the summit for a siyum; a long table with open sefarim |
| 7 | `game-sky-pay-c7` | The Far Ridge payoff | two shepherds lead a flock of sheep over the bridge to a green island with a fold; a sheepdog runs ahead |
| 8 | `game-sky-pay-c8` | The Cloud Citadel payoff | men carry sefarim in their arms across the bridge from a stone citadel to a new village shul (the shul of `game-sky-shul`) |
| 9 | `game-sky-pay-c9` | The High Peaks payoff | an esrog seller with a wooden crate of esrogim and lulavim crosses to a village where fathers and boys wait with open hands; sukkahs on the islands |
| 10 | `game-sky-pay-c10` | The Star Bridge payoff | night: men and boys stand together on a bridge looking up at a thin new moon in a starry sky, siddurim in hand (Kiddush Levanah); lanterns on the posts |
| 11 | `game-sky-pay-c11` | The Root Bridge payoff, THE FINALE of the whole game | sunrise: every island joined by bridges, villagers from every chapter (bakers, woodcutters, shepherds, the esrog seller) cross and cheer; the boy and Reb Ezra in front; an orchard island full of fruit trees |

**Rules for every item:** no words, letters, numbers or symbols; no logos or watermarks; no crosses, X shapes or other religions'
symbols; boys and men only; no Divine Name.

**When it arrives** (Drive "Tashbar Art Inbox", issue #1489): check each against its line and the picture rules; add to `art/` with a
catalog row (`node tools/art-catalog.js`); in `game.js` point each `CHPIC` line (and c1, c3, c4, c5, c7, c8) at `game-sky-pay-<chapter>`;
look at each payoff at 1366 and 390; ask GDIR to re-score story.
