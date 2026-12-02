# The game art kit (ART AND SOUND seat, Games Sprint 2026-12-02)

The shared look and sound of every game world (`docs/games/PROMPTS.md` section 8). **Use these before you make your own**, so every game feels like one Mountain Kingdom. Everything lives in `art/` with a catalog row (`art/CATALOG.md`, search `game-`). Everything here is made in code for Tashbar (no samples, no packs), so the school owns it.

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

The core's own sounds (`TLK.sfx`: right, wrong, combo, coin, done, mastered, best, star) stay for the answer itself; these add the world.

## Changing or adding a sound
The sounds are made by `node tools/game-art/sounds.js` (it writes the `.ogg` and `.mp3` into `art/sounds/` with ffmpeg). Never replace or rename a library file without the HoS (`CLAUDE.md`): to change one, add a new id (for example `game-music-kingdom-2`) and a catalog row. Need a sound that is not here? Ask the ART AND SOUND seat in your pull request, or add it to the tool yourself with a catalog row.

## Coming next from this seat
3D models drawn in code (`art/models/*.glb`): the bridge stones and planks, pines, rocks, clouds, a peak, the eagle, a stone gate, and the cast characters as modest frum boys and men, the same in every game. Each with a flat picture for the flat version.
