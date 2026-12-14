# The Sky Bridges (G-E1G, rebuild 3.1): art and sound orders

Art never blocks: every item below has a stand-in in the game today (column "Until then"). Search `art/CATALOG.md` first; these are the pieces the library does not have.
Order by email to the HoS's image account in the GAME-ART format (`docs/art-orders/GAME-ART.md`): style line, seamless rule, sizes, exact prompt.

**Style for every picture item:** "hand-painted texture for a 3D game, warm painted animated-film style, soft even daylight, rich but calm colours, gentle brush detail, no harsh shadows baked in, no text, letters, numbers, symbols, faces or logos anywhere". Same as GAME-TEX-1, so it matches Look A.

| # | File | What | Size | Used as | Prompt (after the style line) | Until then | Status |
|---|---|---|---|---|---|---|---|
| 1 | `game-tex-lacquer` | light lacquered plank | 1024 x 256, tiles left-right | the beam planks; tinted blue or gold in code, so it must be LIGHT (near white-cream) | "seamless tileable strip of one smooth pale cream lacquered wooden plank seen from above, very light, fine straight grain, soft sheen, slightly rounded worn edges" | a light plank painted in code (`plankMat`) | ARRIVED 2026-12-14, checked against the order, in art/ and in the game |
| 2 | `game-tex-cliffrock` | island underside | 1024 x 1024 | the rock cone under each floating island | "seamless tileable layered sky-island rock, warm grey and ochre strata with small roots and moss tufts hanging, seen from the side" | kit `rock` (canyon) | ARRIVED 2026-12-14, checked against the order, in art/ and in the game |
| 3 | `game-cloudsea-1`, `-2` | the cloud sea | two 1024 x 512 halves, join left-right, transparent top edge | a far strip low behind the islands | "a soft endless sea of sunlit white clouds seen from slightly above, gentle billows, pale blue shadows, the top edge fading to transparent" | soft puffs painted in code | ARRIVED 2026-12-14, checked against the order, in art/ and in the game |
| 4 | `game-villager-1..4-flat` | villagers who cross his bridge (finale) | 512 x 768 each, transparent | cut-outs on the market island | "full-body cut-out, frum villagers in the same style as game-boy-flat: an older man with a beard and a hat carrying a basket of bread; a boy about 8 with a kippah and tzitzis pulling a small wooden wagon; a father with a beard and a kippah carrying a toddler son; a man with a cap leading a small donkey" | cut from the finale (no stand-in) | ARRIVED 2026-12-14, checked against the order, in art/ and in the game |
| 8 | `game-boy-flat-2`, `game-guide-flat-2` | the boy and Reb Ezra, painted, three-quarter view (reviews: today's cut-outs read as blocky toy figures) | 768 x 1152 each, transparent | the cast on the islands | "full-body cut-out, warm painted animated-film style with soft rim light from the upper right, three-quarter view, standing relaxed: (1) a friendly frum boy about 11, navy knitted kippah, white long-sleeved shirt with tzitzis strings at the sides, dark navy trousers, black shoes; (2) a kind rebbe in his fifties, neat grey-brown beard, black hat, dark suit, white shirt, gentle smile" | today's game-boy-flat / game-guide-flat with a contact shadow | ARRIVED 2026-12-14, checked against the order, in art/ and in the game |
| 9 | `game-falls-1`, `-2` | a waterfall for the Great Gap (the design's rainbow in the falls) | two 512 x 1024 strips, transparent, tile top-bottom | a falling-water strip pouring off the market island into the cloud sea | "seamless top-bottom strip of a tall painted waterfall seen from the side, white water and pale blue streaks, soft mist at the edges, transparent background" | the rainbow stands behind the gap without falls | ARRIVED 2026-12-14, checked against the order, in art/ and in the game |

Sounds (CC0 only; add to `art/sounds/` with a catalog row):

| # | File | What | Until then | Status |
|---|---|---|---|---|
| 5 | `game-sfx-beam-swing` | a short wooden whoosh as the beam swings out | `sfx-whoosh-2` | NOT FOUND YET |
| 6 | `game-sfx-beam-land` | a solid wooden clunk with a small rope creak | `sfx-thunk` | NOT FOUND YET |
| 7 | `game-sfx-short` | a soft hollow knock, the beam dips short (not a "wrong" buzz) | `game-sfx-soft-miss` | NOT FOUND YET |

Library items already used: `game-pine-2`, `game-rock-2`, `game-house-2`, `game-lantern-2`, `game-tex-rope`, `game-sky-day-2`, `game-boy-flat`, `game-guide-flat`, `game-sfx-carve`, `game-sfx-stone-2`, `game-sfx-step`, `game-jingle-summit`. To try next: `game-island-2` for the islands and `game-plank-2` for the crane.
