# REV-SKY-AV probes (Enterprise, done: NOT PASSED, see docs/v2-gallery/reviews/rev-sky-av.json)

Exact `ae93bc9542cdf88b62ed16de47d91fd6f3567d9f`, built with `V2_OUT=<dir> node v2/build.js`, served by `python3 -m http.server`.

- `audprobe.js` (init script): records every real AudioBufferSourceNode.start with its file name, each `__aud.event`, and the level reaching the speakers (an analyser before the destination, every 25 ms).
- `analyse.js`: for each event, the real starts within 60 ms and the loudness lift.
- `speechmock.js`: a stand-in voice (speaking true for the length of the line), to check that the loops get quieter under the voice.
- `f404.js`: lists files the built page cannot load. `plane.js`: opens Valley with an earned plane.
- Runners: the builder's `v2/tests/sky1-input/valley-play.js` and `relief-play.js`, with these two init scripts added and the requires pointed at the tests folder.
