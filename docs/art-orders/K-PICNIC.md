# Picture order K-PICNIC: 2.0 Level K counting world kit (the picnic in the treehouse village)

One kit, ordered once, for the K counting unit (seat L-K1, `docs/v2-all/MATH-FINISH-PROMPT.md` section 4.1): `g0-math/look5`, `say10`, `count10`, `num05`, `num610`, `order10`, `more10`, `parts5`, `parts`, `which`, `next`, `sort`, `kreview` (all in `v2/app/g0-math/kworld.js`). Searched `art/CATALOG.md` first.
Already in the library and reused: `g1-treehouse-village-bg` (the scene), the K cut-outs `kabc-pic-apple`, `-pear`, `-duck`, `-fish`, `-nut`, `-star`, `-cupcake` (the pieces he counts), `g1y-stone` (the rocks 1 to 20), `g1y-apple-box` and `g1y-pear-basket` (the piles for apples and pears), and the Done pictures each lesson already had. HoS 2026-12-20: everyday things are fine. Until the kit comes, the blankets and the cloth are drawn boxes and the other piles are a big copy of the piece.

**Style for every piece:** the same warm painted storybook look as `g1-treehouse-village-bg` (bright summer light, warm greens). Cut-outs: transparent background, seen from slightly above, soft shadow under it, nothing else in the picture. No text, letters, numbers or logos anywhere (the app draws the numbers). No people.

| # | File name (art/pics/...) | Screen and size | Exact prompt | Status |
|---|---|---|---|---|
| KP-1 | kp-blanket.png | Every K lesson: the picnic blanket the pieces sit on, 1024x640 | A red and white checked picnic blanket laid flat on the ground, seen from above at a slight angle, a little wrinkled at the corners, empty. Transparent background. | ORDERED 2026-12-20 |
| KP-2 | kp-cloth.png | parts5, parts, kreview: the cloth that hides one part, 1024x640 | A soft blue and white checked cloth lying in a low rounded heap, as if something small is hidden under it, seen from slightly above. Transparent background. | ORDERED 2026-12-20 |
| KP-3 | kp-duck-pond.png | The pile he taps to put ducks, 512x512 | A small round pond with a grassy edge and three yellow ducklings swimming in it, seen from slightly above. Transparent background. | ORDERED 2026-12-20 |
| KP-4 | kp-fish-bucket.png | The pile he taps to put fish, 512x512 | A small wooden bucket of water with three orange goldfish in it, seen from slightly above. Transparent background. | ORDERED 2026-12-20 |
| KP-5 | kp-nut-bowl.png | The pile he taps to put nuts, 512x512 | A wooden bowl heaped with brown walnuts in their shells, seen from the front and slightly above. Transparent background. | ORDERED 2026-12-20 |
| KP-6 | kp-cupcake-plate.png | The pile he taps to put cupcakes, 512x512 | A round white plate heaped with small cupcakes with pink icing, seen from the front and slightly above. Transparent background. | ORDERED 2026-12-20 |
| KP-7 | kp-star-box.png | The pile he taps to put stars, 512x512 | An open wooden toy box full of shiny gold toy stars, seen from the front and slightly above. Transparent background. | ORDERED 2026-12-20 |

When they arrive (Drive folder "Tashbar Art Inbox", issue #1489): check each against its prompt and `docs/HANDOFF-PICS.md`, make the app-ready webp, add a catalog row (`node tools/art-catalog.js`), then in `v2/app/g0-math/kworld.js`: draw `kp-blanket` in place of the striped `.kw-box` background, `kp-cloth` in place of `.kw-cloth`, and add the piles to `PILES` (duck, fish, nut, cupcake, star).
