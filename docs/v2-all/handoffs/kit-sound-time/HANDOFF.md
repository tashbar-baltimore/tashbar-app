# KIT-SOUND-TIME: shared game kit sounds play at the moment of their event (Meir 885d17ab)

Patch `KIT-SOUND-TIME.patch`: one file, `v2/app/stage/game-kit.js` (`K.sound` only; music, voice and mute unchanged). Isolated: it applies alone to the board and to the candidate's kit. No new sound file, no new provider.

## What was wrong
`GKIT.sound` made a fresh `cloneNode()` of an `Audio` element for every sound. On an idle page that starts in 2–3 ms. On a busy, slow-drawing page (swiftshader 1366, the Chromebook-like case) each clone builds a new media pipeline, and the sound came 0.7–1.1 s after its event. The right-answer sound and the landing sound came about a second late. A zero-delay timer set at the same moment ran after only 150–190 ms, so the page was busy, but the element itself was the slow part.

## The change
- Each named sound is fetched and decoded once into Web Audio, then started as a buffer source with its own gain (the volume).
- Unchanged: the first play of a name (while it decodes), a browser with no Web Audio, a file that fails to decode, and a context the browser has not let start yet all use the element exactly as before. Mute (`S.mute`) is checked first, as before.
- The context resumes on his first tap, key or touch (the browser's gesture rule). No sound plays before a gesture that did not play before.

## Measured (Valley Flight, R3+R4 real-speed play, 1366, same build, same machine; `sndprobe2.js`)
| | sounds | call → start, median | range |
|---|---|---|---|
| before (element `playing` event) | 20 | ~870 ms | 290–1466 ms |
| after (first sample in the Web Audio graph, audio clock) | 14 | ~194 ms | 23–221 ms |
After the patch, 7 more sounds were first plays of a name: they still use the element while the file decodes.
The two columns measure the same moment two ways (the element's own `playing` report against the audio clock's first sound sample). Device output latency (about 42 ms here) is the same for both and left out.

## Checks
- `v2/tests/game-kit.js`: FAILS 0, OK 2. `v2/tests/quiz-show.js`: FAILS 0. Full `v2/tests/flight.js` on the patched kit: FAILS 0, OK 15.
- Tests that stub `HTMLMediaElement.prototype.play` to silence still pass; headless has no speaker.
- Open: confirm by ear on a real Chromebook (sound in time with the landing, no clicks, mute works). Could add `GKIT.preload([...names])` so even the first play is on time; not done (wider than this fix).
