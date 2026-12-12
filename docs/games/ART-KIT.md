# The game art kit (ART AND SOUND seat, Games Sprint 2026-12-02)

The shared look and sound of every game world (`docs/games/PROMPTS.md` section 8). **Use these before you make your own**, so every game feels like one Mountain Kingdom. Everything lives in `art/` with a catalog row (`art/CATALOG.md`, search `game-`). Everything here is made in code for Tashbar (no samples, no packs), so the school owns it.

## Look A (HoS 2026-12-03): painted surfaces on everything
The HoS picked **Look A, a real 3D world with painted surfaces** (`docs/games/ART-BIBLE.md`, G-KIT). Nothing drawn in code is ever seen as a plain coloured shape: every 3D shape wears a painted, seamless texture. So:
- **The 20 painted textures are here (GAME-TEX-1, live 2026-12-08, #1353):** `art/pics/game-tex-<name>.webp`, 1024 px, seamless: meadow, trail, sand, snow, water, gravel, goldstone, cobble, brick, planks, rooftile, slate, plaster, sandstone, granite, canyon, bark, ice, rope (a 1024 x 128 strip, tiles along its length), brass. Load them by id (`/pics/game-tex-meadow.webp`), `RepeatWrapping`, about one tile per 4 x 4 m, `colorSpace = SRGBColorSpace`. **The 4 painted skies are here too (2026-12-08, #1381):** `game-sky-day-1/-2`, `game-sky-gold-1/-2`, `game-sky-dusk-1/-2`, `game-sky-night-1/-2`, two 1024 px halves each that join edge to edge (put `-1` and `-2` side by side on the dome, 180 degrees each). They match the kit's moods one for one (TLStage `mood: day | gold | dusk | night`), so the kit swaps its painted stand-in dome for them the same way as the textures. Checked: both joins of every sky have no visible line (seam scores 0.39-1.22; night 1.63 only from its scattered stars, the Milky Way runs straight across). **Still on order:** the 2 far layers (`game-far-peaks-1/-2`, `game-far-mesas-1/-2`); until they come the kit keeps its painted stand-ins for those.
- **The kit's stand-in names and the real files** (G-KIT's `TLStage.TEX` in `src/GameKitStage.html`): sand = `game-tex-sand`, stone = `game-tex-goldstone`, brick = `game-tex-brick`, wood = `game-tex-planks`, rock = `game-tex-canyon`, granite = `game-tex-granite`, meadow = `game-tex-meadow`, trail = `game-tex-trail`, water = `game-tex-water`, plaster = `game-tex-plaster`, slate = `game-tex-slate`, brass = `game-tex-brass`, snow = `game-tex-snow`, roof = `game-tex-rooftile`. New in the library with no stand-in yet: gravel, cobble, sandstone, bark, ice, rope. The kit swaps each stand-in for its file (falling back to the painted stand-in only if the file fails to load), so no game changes a line.
- **The painted models (Look A, 2026-12-08):** use the `-2` ids below (`game-stone-2`, `game-plank-2`, `game-pine-2`, `game-rock-2`, `game-peak-2`, `game-island-2`, `game-gate-2`, `game-lantern-2`; for winter `game-pine-snow-2`, `game-peak-snow-2`). They are the same shapes wearing the painted textures, and the model loads its own paintings: three.js `GLTFLoader` fetches `../pics/game-tex-*.webp` next to `/models/`, so a game writes no texture code. The flat-coloured originals (`game-stone`, `game-rock` ...) stay in the library unchanged but do not meet Look A; never use them in a new game. The eagle, cloud and crystal keep their colours for now (no matching painting), and the boy and guide wait for the real 3D characters (GAME-3D-1).
- **The harbour town (Look A, 2026-12-09, The Harbour Pilot):** `game-house-2` (a town house, 4 x 4 m), `game-shul-2` (the shul, a plain stone hall with arched windows: no dome, no spire, 8 x 6 m), `game-boat-2` (a canal boat, 6 m, bow to +z), `game-boat-4` (the boat with a real hull: a rounded stern, a curved bow, the deck line rising at both ends, painted green with a cream rail, fenders and lifebuoys; used by The Harbour Pilot), `game-boat-3` (the same boat with a planked wheelhouse and a flat slate roof), `game-lockgate-2` (one lock-gate leaf, hinged at x = 0; turn it for the other leaf), `game-bollard-2` (an iron mooring post). Any game with a town, a quay or a canal can use them. game-lockgate-3 (2026-12-11, review 10): the lock gate in dark oiled oak with black straps and a black, white-tipped balance beam (the planks painting tinted with tex(..., tint)); game-lockgate-2 stays as it is.
- **Market and dock props (Look A, 2026-12-12, The Harbour Pilot):** `game-crate-2` (a planked crate), `game-fruit-crate` (apples, oranges and pears in an open crate), `game-fish-ice` (fish on crushed ice), `game-flour-sacks` (four tied sacks), `game-wine-crate` (ten wine bottles, plain bands, no words), `game-crane-2` (a wooden quay crane; its rope and crate are separate so they can sway). All base at y = 0, made in `tools/game-art/models.js`.
- **Lighthouse (Look A, 2026-12-12, The Harbour Pilot):** `game-buoy-2`, a pillar buoy (part `body` coloured by the game); `game-lighthouse-2`, a banded harbour lighthouse on its rock; its lantern is a separate part named `lamp` that a game lights (emissive), with room for a beam and glow drawn in the game.
- **Every texture is checked on arrival** (all 20 of GAME-TEX-1 passed on 2026-12-08: seam scores 0.14-1.12): `node tools/game-art/tile-check.js <file> [--x-only] [--out tiled.png]` (seam score under 1.5, and look at it tiled 3 x 3).

## Music loops (`art/sounds/`, `.ogg` and `.mp3`)
All loops are seamless: loop them with Web Audio (`source.loop = true`) on the **`.ogg`** file where the browser plays it (the `.mp3` has the usual encoder gap at the start). Play music quietly (gain about 0.35) under the answer sounds, fade it in over 1 second, and stop it when "music off" is set or the boy leaves. Music never plays on staff screens.

| File | Where | Feel | Length |
|---|---|---|---|
| `game-music-kingdom` | the map, the story moments, between rounds | the Mountain Kingdom: calm strings, harp, a flute line, wind (D major, 76 bpm) | 50 s |
| `game-music-play` | a round | focused: a light marimba pulse that leaves room for the answer sounds (100 bpm) | 38 s |
| `game-music-boss` | the chapter test (boss round) | driving and bright, never dark: strings, drums, horns (118 bpm) | 32 s |
| `game-music-city` | the Golden City, the Game Pavilion | bright and bouncy: bells, marimba, plucked bass (112 bpm) | 17 s |

## Jingles (one shot)
| File | When |
|---|---|
| `game-jingle-start` | a round starts (1.8 s) |
| `game-jingle-chapter` | a chapter is done (3.6 s) |
| `game-jingle-summit` | mastery, the Summit (5.5 s) |

## World sounds (one shot)
| File | When |
|---|---|
| `game-sfx-stone-1`, `-2`, `-3` | a stone or block is laid (pick one at random, or step up the pitch with a streak) |
| `game-sfx-step` | a footstep on stone |
| `game-sfx-wind` | a gust (wind to steady) |
| `game-sfx-water` | a splash, water rising |
| `game-sfx-rise` | something lifts or grows (a streak lifts a stone) |
| `game-sfx-sparkle` | a star, a mastered item |
| `game-sfx-glide` | a flight, the eagle, moving to a new place |
| `game-sfx-crystal` | a gem, a key, a found piece |
| `game-sfx-fog` | fog rolls in, a memory moment |
| `game-sfx-gate` | a gate opens: a new place opened by mastery |
| `game-sfx-soft-miss` | a miss: soft and kind, never "wrong" (use with the core's own miss sound, or instead of it) |
| `game-sfx-lever` | a lever is thrown, a switch is set (The Switch Yard) |
| `game-sfx-rails` | wheels click over the rail joints as a car rolls in |
| `game-sfx-couple` | a car couples onto the train: a clank and a little spark fizz |
| `game-sfx-horn` | a warm, low harbour horn from the shore (a streak; never loud or scary) |
| `game-sfx-carve` | skis carve through a gate: a quick snowy swoosh, left to right |
| `game-sfx-page` | a page or a note turns over (a clue is found) |
| `game-sfx-click` | a brass click: a telescope or a dial settles on its target |

The core's own sounds (`TLK.sfx`: right, wrong, combo, coin, done, mastered, best, star) stay for the answer itself; these add the world.

## Changing or adding a sound
The sounds are made by `node tools/game-art/sounds.js` (it writes the `.ogg` and `.mp3` into `art/sounds/` with ffmpeg). Never replace or rename a library file without the HoS (`CLAUDE.md`): to change one, add a new id (for example `game-music-kingdom-2`) and a catalog row. Need a sound that is not here? Ask the ART AND SOUND seat in your pull request, or add it to the tool yourself with a catalog row.

## 3D models (`art/models/*.glb`) and their flat pictures (`art/pics/<id>-flat.webp`)
Low-poly and flat-shaded, colours in the vertices (no textures), 3-110 KB each, so they load fast on a slow Chromebook. One unit is one metre; every model stands on y = 0 and faces +z. Load them with three.js `GLTFLoader` (the shared engine, row G-3D). Light them like the Kingdom: a `HemisphereLight('#ffffff', '#cbb89a', 1.2)` and a warm sun `DirectionalLight('#fff4dd', 2.2)` from the upper right; set `renderer.outputColorSpace = SRGBColorSpace`. Each has a flat picture (transparent WebP, drawn from the model) for the flat version and "reduce motion".

| Model | What | Parts a game can move |
|---|---|---|
| `game-stone`, `game-stone-gold` | a bridge stone (1.2 x 1 m, top at 0.35 m); the gold one just laid by a right answer | |
| `game-plank` | a wooden bridge plank | |
| `game-pine`, `game-rock`, `game-cloud`, `game-peak`, `game-island` | the world: a pine, a rock, a cloud, a snowy peak (8 m), a floating island (a place on the trail) | |
| `game-eagle` | the eagle | `wingL`, `wingR` (rotate on z to flap) |
| `game-gate` | a stone gateway with a square doorway (a new place opened by mastery) | |
| `game-lantern`, `game-crystal` | a lantern on a post, a blue crystal (a found piece, a key) | |
| `game-boy` | **the player** (a stand-in until the real 3D characters arrive): a boy with a kippah, a white long-sleeved shirt, tzitzis, dark trousers (1.4 m) | `body`, `head`, `armL`, `armR`, `legL`, `legR` (rotate on x to walk) |
| `game-guide` | **the guide** (a stand-in until the real 3D characters arrive): a rebbe with a black hat, a beard, a dark suit (1.8 m) | the same as the boy |

The player and the guide are the same in every game (`PROMPTS.md` section 3i). Recolour the boy's shirt only for a team or a duel, never his kippah or tzitzis.

**`game-boy` and `game-guide` are stand-ins.** Real, finished 3D characters will come later. Build your game so they drop in without a code change:
- Load the character only by its id (`game-boy`, `game-guide`) through one loader function in your game; never copy its parts into your own code.
- Move it only by these part names: `body`, `head`, `armL`, `armR`, `legL`, `legR` (and the eagle's `wingL`, `wingR`). The real characters will keep the same names, scale (1 unit = 1 m), feet on y = 0, facing +z. If they come with their own animations (walk, cheer, point), use those when present and fall back to turning the parts.
- Never depend on the stand-in's look (its colours, its blocky shape, where its hands are).
- The real characters will be new library files with their own ids; one line in each game's loader switches to them.

Models are made by `node tools/game-art/models.js` (then the flat pictures are drawn from them). The same rule: never replace or rename a library file; a changed model gets a new id and a catalog row.

| Painted model | Paintings it wears |
|---|---|
| `game-stone-2` | goldstone (one tile per 3 m: one big stone) |
| `game-plank-2` | planks |
| `game-pine-2` | bark (trunk), meadow tinted pine green (needles) |
| `game-rock-2` | granite |
| `game-peak-2` | granite, snow on the top, meadow at the foot |
| `game-island-2` | meadow on top, trail on the rim, canyon rock below |
| `game-gate-2` | goldstone, brass band on the lintel |
| `game-lantern-2` | planks (post), brass (frame and roof); the glowing core keeps its warm colour |
| `game-pine-snow-2` | bark, meadow tinted pine green, snow on the part of each tier he sees (winter: Snowline) |
| `game-peak-snow-2` | snow over most of it, granite below (winter: Snowline) |

## Playing them in a game (the game core does it, 2026-12-03)
The core (`src/GameCoreUI.html`) plays the kit for every game with no code in the game:
- **Music:** `game-music-kingdom` on the story and the map, `game-music-play` in a round, `game-music-boss` in a chapter test; back to the map music at the round's end; stopped when he leaves. A game picks other loops with `register({ music: { map: 'game-music-city' } })`.
- **Jingles:** `game-jingle-start` when a round starts, `game-jingle-chapter` when he passes a chapter test, `game-jingle-summit` when a level is mastered.
- **World sounds, one line in the game's world:** `api.sound('game-sfx-gate')`, or `api.sound('game-sfx-stone-1', { rate: 1 + 0.03 * streak })` to step the pitch up with a streak. The core loads every world sound when the game opens, so the first one plays at once (B3).
- **Rules it keeps:** sound off = silence; music only when the school's music is on and his own music is not playing (his choice wins); music quietly (0.3) under the answer sounds, dipping while a line is read aloud (B5); the `.ogg` loops with no gap; never on staff screens.
- A new sound id must be added to `GS_IDS` in the core (that list is also how the site build knows to ship the file).

## Coming next from this seat
When GAME-TEX-1 arrives: check each texture, add it to `art/`, then textured versions of the world models (`game-*-2`). Then more of the world: a waterfall, a rope bridge, the Golden City pieces, and more of the cast.
