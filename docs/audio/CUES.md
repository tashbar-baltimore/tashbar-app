# Shared sound cues for 2.0 games (SHARED-AUDIO, Meir 2026-12-25 12:01)

One name for each moment, the same sound in every game. The code is in `v2/app/stage/game-kit.js` (section "SHARED CUES"); every game that loads the kit has it.

```js
GKIT.cue('coin')                       // a one-shot; GKIT.cue(name, { vol: 0.8, rate: 1.1 })
var eng = GKIT.loop('engine');         // a seamless loop
eng.set(speed / maxSpeed);             // 0..1: plays faster and louder (acceleration and idle are one loop)
eng.stop();                            // fades out
GKIT.music.play(GKIT.CUES.calm.music); // the calm music option
```

## The cues (first 13, from Meir's list)
| cue | moment | file(s) in `art/sounds` | volume |
|---|---|---|---|
| `engine` (loop) | acceleration and idle: engine or propeller | `game-loop-engine` (**new**), rate 0.8 → 1.7 by `set()` | 0.22 |
| `air` (loop) | air rush: flight, ski, a fast slide | `game-loop-air` (**new**), rate 0.85 → 1.3 | 0.18 |
| `ring` | through a ring or a gate, a find | `game-sfx-crystal` | 0.5 |
| `coin` | money, a pick-up | `sfx-coin-1`, `-2`, `-3` (rotated, pitch ±4%) | 0.5 |
| `boost` | a turbo or power-up he earned | `game-sfx-boost` (**new**) | 0.6 |
| `impact` | a soft landing, a bump | `sfx-land`, `sfx-bump-1` (rotated, ±6%) | 0.55 |
| `burst` | the dramatic arcade burst: a combo, a boss beaten | `game-sfx-burst` (**new**) | 0.6 |
| `miss` | defeat, kindly (never "wrong") | `game-sfx-soft-miss` | 0.5 |
| `recover` | he gets it right after a miss | `game-sfx-rise` | 0.45 |
| `start` | a round starts | `game-jingle-start` | 0.5 |
| `victory` | a chapter or race won | `game-jingle-chapter` | 0.6 |
| `mastery` | mastery, the summit | `game-jingle-summit` | 0.6 |
| `calm` (music) | the calm option | `game-music-kingdom` (through `GKIT.music`) | music level |

The four **new** files were made with `tools/game-art/sounds.js`, the same way as the rest of the `game-*` library (original synthesis, owned by the school, no samples, no provider, nothing spent). Catalog rows are in `art/CATALOG.md`. Make them again with: `node tools/game-art/sounds.js <dir> game-loop-engine game-loop-air game-sfx-boost game-sfx-burst`.

## Rules the code keeps (checked in a browser, see the HANDOFF)
- **Nothing before his first tap or key:** before it, `cue()` returns false and nothing is fetched. A loop asked for early waits and starts after the tap.
- **On time:** after his first tap, the short cues and the loops are decoded once (about 200 KB) and play as Web Audio buffers. Jingles load the first time they are used; that first play uses the element.
- **Narration stays clear:** while the guide speaks (`speechSynthesis.speaking`), every cue and loop goes through one bus at 35%, and the game music sinks to 35% too. All of it comes back when he is done.
- **Mute** (the stage's button): `cue()` plays nothing, and a loop goes silent and comes back.
- **A hidden tab sleeps** (the audio context is suspended), which saves the Chromebook's CPU.
- **Seamless loops:** exact cycles plus a crossfade. The decoded MP3 is exactly 2.000 s and 3.000 s long (no gap).
- Small web files: 13–30 KB each.

## Inventory (2026-12-25)
- `art/sounds`: 517 files (272 mp3 + ogg pairs, about 11 MB of mp3).
  - Mostly `sfx-*` (say 54, right 20, done 18, coin 16, combo 12, wrong 10, streak 10 ...).
  - `game-*`: 30, the kit's own set.
  - `royal-*`: the Royal Road.
  - `mus-*`: game-show music.
- Hooks:
  - `stage/game-kit.js` `GKIT.sound` (17 games, element per play; KIT-SOUND-TIME, reviewed, makes it Web Audio and applies cleanly with this).
  - `GKIT.music` (element loops, fades).
  - `stage/stage.js` `STAGE.tone` (lesson right/wrong: oscillator tones, no files).
  - `royal/sound.js` (its own Web Audio, ogg/mp3 pick, 21 royal sounds).
  - `core.js` (the guide's voice: a recorded clip or speech).

## Open
- By ear on a real Chromebook (balance, the engine at full speed, the burst not too loud).
- Games adopt the cues one at a time: each game's owner, no mass edit.
- The 8 SKY-AUDIO-1 flight sounds (Dot, Art Inbox), once accepted by ear, can replace `engine`, `air`, `boost` or `ring` here: change the file in the table, not the games.
