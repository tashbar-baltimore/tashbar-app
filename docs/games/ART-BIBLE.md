# The Art Bible: how every Tashbar game looks (draft 1, 2026-12-03)

Part of the Game Kit plan (`docs/games/GAME-KIT-PLAN.md`, approved by the HoS 2026-12-03). Binding on every game built on the kit. **The HoS picked Look A (2026-12-03): every game is a real 3D world with painted surfaces (section 2).** Look B (section 3) is kept only as a record of what was compared. Picture rules (`docs/HANDOFF-PICS.md`) always apply too.

## 1. Rules for both looks
1. **One look per game.** Every visible thing belongs to the same style, light and colour family. Nothing is "temporary".
2. **Nothing drawn in code is ever seen** as a plain coloured box, ball or flat sheet. Code may build the *shape*. What the boy sees on it is a texture (painted, or a real material) or an approved model. The look check counts every untextured shape on screen, and that count must be 0.
3. **A picture is only seen from the angle it was made for.** A straight-on painting stays straight on. A ground texture lies on the ground. A billboard (boys, camel, people, animals) always faces the camera.
4. **Three depths in every scene:** far (sky, mountains), middle (dunes, buildings), near (the path and things beside it). No empty bands, no sky gaps, no edge of the world.
5. **One sun.** The light comes from one side for the whole scene, and shadows fall the same way. The sun's colour is set per world: gold for the oasis, red for the canyon, blue dusk for the camp.
6. **The answer is the star.** Door letters are the brightest, highest-contrast thing in view, at least 60 px tall on a Chromebook (1366 x 768). Nothing passes in front of them for 2.5 s before he chooses, including the boy, the camel, a sign, dust or a bird.
7. **Characters keep their cast look.** Boys, Zeidy and the camel are the school's painted sheets (order 2 and order 6), never 3D stand-ins.
8. **Every scene has motion that is not him:** something sways, flies, flows or glints, so nothing looks frozen.
9. **Sizes are real:** a door fits a boy, a wall is 2 to 3 boys tall, a palm is about 4 boys tall. The look check measures them.
10. **Budget:** at most 250 draw calls and 400,000 triangles on screen, and no texture larger than 2048 px.

## 2. Look A: a real 3D world with painted surfaces
- Ground, dunes, walls, gates, rocks, buildings and bridges are **3D shapes**. Their surfaces are **painted textures** that repeat seamlessly (sand, sandstone blocks, red rock, wood planks, rope, tile), so the whole world looks painted but stays right from every angle.
- Allowed sources for models: shapes built in code (always textured), and free-to-use (CC0) model kits that match the style, recoloured to the world's colours.
- Textures come from the HoS's image account as "seamless texture" orders (see §4). Until they arrive, crops of the school's existing painted pictures stand in.

## 3. Look B: a painted world for one fixed camera
- The camera looks straight down the path and **never turns**. Everything the boy sees is a painting made for that angle: backdrop layers, side scenery strips, gates and walls straight on, things on the path as billboards.
- Nothing 3D is visible except the moving pieces that are paintings themselves.
- Needs a painted set for every scene (about 25 to 40 pictures per world).

## 4. Picture and texture orders (template)
Each line: file name · what it is · size · how it is used (straight-on / ground texture / billboard) · the exact prompt · the checklist below.
**Checklist on arrival:** matches the order · matches the cast and colours · no text or symbols · a texture tiles with no seam (checked by tiling 3 x 3) · a billboard has a clean cut-out · catalog row written.
