# The sound library (boys' app 1.0)

HoS 2026-12-01: "we should be putting sound effects literally everywhere in this app. Just amazing sound effects ... we can even build our own library of sound effects." And: "everything means everything."

The app has **one** sound engine and **one** sound library. Every boy screen uses them. Do not add your own beeps, `new Audio(...)` effects or sound files anywhere else.

- **The engine:** `window.TLK.sfx(name)` in `src/UiKit.html`. It loads first on the boy page, next to the button system. The rules for buttons are in `docs/BUTTON-SYSTEM.md`, under "Sound".
- **The library:** 202 sounds in `art/sounds/sfx-*` (OGG + MP3), each with its original in `art/originals/` and a row in `art/CATALOG.md`.
- **Listen to all of them:** the sound board at https://claude.ai/artifact/1Jj1NoQ3bdaDa2vbyWeEGW (private to the HoS's account until shared).

## How to use it in a screen
```js
try{ if(window.TLK&&TLK.sfx) TLK.sfx('unlock'); }catch(e){}
```
- `TLK.sfx(name, {v, rate, i})` returns `true` when a sound played. To keep an old sound as a fallback, play the old sound only when it returns `false`.
- Kit buttons, tabs, switches, typing and page changes already make sounds by themselves. Do not add a second sound to them.
- Helpers:
  - `TLK.readyGo()` says "Ready? Set? Go!".
  - `TLK.count(n)` says a number from 1 to 10.
  - `TLK.animal('cat')` plays one of the real animals: rooster, cat, horse, elephant, lion, wolf, goats.
- One sound per event. Never play a sound on every animation frame, scroll or hover.

## Built-in rules (the engine does these; do not work around them)
- Silent until the boy's first tap (never autoplay). The volume is quiet by default.
- The corner-menu Sound switch mutes everything, and the device remembers it (`localStorage` `tlk-sfx`).
- Never on staff, teacher, admin or parent screens.
- A solemn lesson (`tlk-dark`) and the quiet time after it play only right and not yet.
- Reduce motion: softer, and no typing clicks.
- Read-aloud "quiet" mode: answer and celebration sounds only, no voice.
- The voice never talks over read-aloud.

## The moments (name, when, how many sounds it picks from)

### Answers, games, places and celebrations
| name | when | sounds |
|---|---|---|
| `flip` | a card flips | 3 |
| `place` | a card is set down | 4 |
| `pick` | picking up a card to drag | 1 |
| `drop` | dropping a card in a slot | 3 |
| `snap` | a piece snaps into place | 1 |
| `pop` | a little pop, a reveal | 4 |
| `thunk` | something heavy lands | 1 |
| `locked` | tapping something not open yet | 1 |
| `right` | right answer | 10 |
| `combo` | 3, 6, 9 right in a row (voice: "Correct!") | 6 |
| `wrong` | not yet (gentle) | 5 |
| `done` | lesson or round done (voice cheer) | 9 |
| `mastered` | skill mastered (voice cheer) | 3 |
| `level` | level up (voice: "Level up!") | 4 |
| `badge` | new badge | 4 |
| `streak` | 5 or 10 in a row (voice: "Power up!") | 5 |
| `coin` | money in | 8 |
| `star` | a star lights up | 3 |
| `welcome` | signed in | 4 |
| `slide` | a card slides | 3 |
| `shuffle` | cards shuffled or mixed | 2 |
| `dice` | a random pick or spin | 2 |
| `warp` | warp into 3D or a new world | 3 |
| `best` | new personal best (voice: "New high score!") | 3 |
| `bell` | time is up | 4 |
| `step` | walking on a map | 4 |
| `zap` | electricity | 3 |
| `unlock` | something new opens | 4 |
| `chest` | a treasure chest or box opens | 2 |
| `swish` | a banner or panel sweeps in | 3 |
| `bump` | a soft bump at an edge | 2 |
| `scan` | the app is thinking (once per screen) | 1 |
| `launch` | a rocket takes off | 1 |
| `arcadeUp` | arcade power-up or bonus | 4 |
| `fanfare` | retro victory at the end of an arcade round | 3 |
| `blip` | arcade menu moves | 5 |
| `jump` | a character jumps | 2 |
| `land` | a character lands | 1 |
| `portal` | moving to another world or land | 2 |
| `boing` | something bounces (fun, K-3) | 3 |
| `paper` | a worksheet, note or letter | 2 |
| `splash` | something drops into water | 2 |
| `bubble` | underwater bubbles | 1 |
| `thunder` | thunder (weather) | 2 |
| `rain` | rain (weather) | 1 |
| `animal` | a real animal (use TLK.animal(name)) | 7 |

### The voice (a man's voice)
| name | when | sounds |
|---|---|---|
| `say` | (the voice after big moments; not called directly) | 10 |
| `ready` | "Ready?" (use TLK.readyGo()) | 1 |
| `go` | "Go!" (use TLK.readyGo()) | 1 |
| `count` | counting 1-10 (use TLK.count(n)) | 10 |
| `set` | "Set" (part of TLK.readyGo()) | 1 |
| `round` | "Round" | 1 |
| `finalRound` | "Final round!" | 1 |
| `hurry` | "Hurry up!" (about 10 seconds left) | 1 |
| `timeOver` | "Time over!" | 1 |
| `tie` | "It's a tie!" | 1 |
| `sayLevel` | "Level" | 1 |

### Buttons and pages
| name | when | sounds |
|---|---|---|
| `tap` | gold main button (automatic) | 1 |
| `quiet` | white quiet button (automatic) | 1 |
| `tool` | round tool button (automatic) | 1 |
| `tile` | a tile that opens a place (automatic) | 1 |
| `select` | picking an answer or choice | 2 |
| `toggleOn` | a switch turned on (automatic) | 1 |
| `toggleOff` | a switch turned off (automatic) | 1 |
| `tab` | changing tabs (automatic) | 2 |
| `tick` | a timer tick, a key, a small step | 3 |
| `open` | a pop-up opens | 2 |
| `close` | a pop-up closes | 2 |
| `back` | house or Back (automatic) | 1 |
| `page` | a new page opens (automatic on the boy page) | 2 |
| `lesson` | a lesson opens | 1 |
| `enter` | entering a place (store, canteen, a land) | 1 |

### Typing
| name | when | sounds |
|---|---|---|
| `type` | typing a letter (automatic) | 4 |

## Adding a sound
1. Use only free sounds whose licence lets us keep the file: **CC0 or public domain**. Not "free for personal use", not CC-BY-NC, and not a site that forbids sharing the raw files.
2. Check it before adding it, with the same rules as pictures (`docs/HANDOFF-PICS.md`):
   - no music or words from another religion;
   - no violent or scary sounds (no weapons, screams or monsters);
   - a voice is a man's or a boy's voice (except Keser Girls 3.0);
   - a "not yet" sound is always gentle, never a buzzer.
3. Make the app-ready file and keep the original:
   - Trim the silence at the start.
   - Set the peak to -1 dB.
   - Convert to mono 44.1 kHz OGG (Vorbis q3) and MP3 (VBR q6), keeping each under about 30 KB.
   - Long nature recordings: keep the loudest 2 to 3.5 seconds.
   - Name both files `sfx-<what>[-n]`.
   - Put the original, as it came, in `art/originals/` under the same name.
4. Run `node tools/art-catalog.js` and fill in the row: what it shows ("sound: ..."), source with link, licence, author.
5. Add the name to a moment's list in the `EV` table in `src/UiKit.html`. A new moment needs a line in this file too.

## Where the sounds came from
| Source | Licence | What we took |
|---|---|---|
| Kenney.nl: Interface Sounds, UI Audio, Impact Sounds, RPG Audio, Digital Audio, Music Jingles, Casino Audio, Sci-fi Sounds, Voiceover Pack (male voice) | CC0 | clicks, chimes, cards, coins, doors, power-ups, short tunes, voice cheers and counting |
| OpenGameArt.org: "The Essential Retro Video Game Sound Effects Collection" by Juhani Junkala; "100 CC0 SFX", "100 CC0 SFX #2" and "40 CC0 water/splash" by rubberduck | CC0 | arcade power-ups, fanfares, coins, jumps, portals, boings, paper, bells, keys, splashes, thunder |
| Wikimedia Commons (single files, each marked public domain or CC0) | public domain / CC0 | rooster, cat, horse, elephant, lion, wolf, goats, rain, rain and thunder |

Left out on purpose:
- Kenney's "fighter" voice pack and the soldier lines;
- the voice saying "Wrong";
- OpenGameArt's monster and "death scream" sounds, and explosions and weapons.

Kenney has no full songs; the app's background music is separate (`src/Music.html`).
