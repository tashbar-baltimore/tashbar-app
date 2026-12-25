# SKY-AUDIO-1: original flight sounds for Sky Command (G-HOVER, 2026-12-25)

For the shared audio / art desk. Not emailed by the builder, and not made in code: the desk makes each one as an original recording (no copyrighted melody, no third-party recording, no voice, no child), and checks it against this row. It then adds it to `art/sounds/` (mp3 and ogg, same name) with a catalog row (`node tools/art-catalog.js`).

**Where they go:** `v2/app/lab/sky1/sky-audio.js`, the one sound engine for Valley Post and Island Relief. Every row below already has a hook there: a loop name or an event name. Until a file arrives, the hook plays the library stand-in named in the row, so nothing waits on this order. When a file arrives, only the file map in valley.html and relief.html (the `skyAudio({...})` line) changes.

**Rules for every file:**
- Compressed web format (mp3 about 96 kbps, plus ogg).
- Loops must be seamless (no click at the joint), mono or narrow stereo.
- Peak about -3 dBFS, with no loud start, so the spoken instructions stay clear (the engine lowers loops while a voice speaks).
- Short files for the first load: loops 4-8 s, one-shots under 1.5 s.

| # | File name (art/sounds/...) | Hook in sky-audio.js | Length | What it must sound like | Stand-in now | Status |
|---|---|---|---|---|---|---|
| 1 | game-sky-prop-loop.mp3 | loop `motor` (pitch 0.42-1.3 by speed, throttle and turbo) | 6 s seamless | A small single-engine propeller plane heard from just behind: a steady, warm, mid-low engine hum with a soft propeller buzz. Even and calm, never harsh, at cruise rpm, so speeding the file up sounds like faster and slowing it down sounds like idle. | sfx-launch.mp3, slowed | ORDERED |
| 2 | game-sky-air-loop.mp3 | loop `air` (rises with speed) | 6 s seamless | Air rushing past a plane's open window at speed: smooth broadband wind with a slight whistle, no gusts or bumps, so it can loop under the engine. | game-sfx-wind.mp3 (a gust, not a loop) | ORDERED |
| 3 | game-sky-turbo.mp3 | event `turbo` | 1.2 s | A quick engine rev-up and a whoosh forward, bright and exciting, ending clean (no explosion). | sfx-launch + sfx-whoosh-2 | ORDERED |
| 4 | game-sky-ring.mp3 | event `ring` (he enters the drop circle) | 0.4 s | A short, clear, rising two-note chime: "you are in the circle, drop now". Light and not a reward fanfare. | game-sfx-sparkle | ORDERED |
| 5 | game-sky-touchdown.mp3 | event `touchdown` | 1.0 s | Small plane wheels touching a runway: a soft double tyre chirp and a light thump, then a short rumble. | sfx-land (an arcade jump landing) | ORDERED |
| 6 | game-sky-takeoff.mp3 | event `takeoff` | 1.5 s | The same engine as #1 going from idle to full power for take-off (rising pitch), ending at cruise so the loop can take over. | sfx-launch | ORDERED |
| 7 | game-sky-drop.mp3 | event `drop` | 0.6 s | A sack or crate released from a hatch: a light latch click and a soft cloth whoosh falling away. | sfx-whoosh-2 | ORDERED |
| 8 | game-sky-cloud-in.mp3 | event `cloud` (he flies into the cloud pass) | 1.2 s | Flying into a thick cloud: the outside sound muffles, with a soft damp swish and a low air swell. | sfx-whoosh-2 | ORDERED |

Already in the library and used as they are: game-sfx-sparkle, sfx-thunder-1 (event `storm`), game-sfx-water (event `splash`), game-sfx-horn, sfx-right-5, game-sfx-soft-miss, game-jingle-chapter, game-jingle-summit and game-music-play.
