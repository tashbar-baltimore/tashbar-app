# REV-SKY-AV-2 probes (session_013cXNjeb7kej1xYMnquy8eT): NOT PASSED, see docs/v2-gallery/reviews/rev-sky-av-2.json

Exact `c1661a128`, built with `V2_OUT=<dir> node v2/build.js`, served by `python3 -m http.server 8811`. SwiftShader in headless Chromium, not a Chromebook; nobody listened.

- `coachcold.js <base> <shotsdir>`: a brand-new boy (no flights) at Valley/Relief 1366 keys and 390 taps; does the wrong thing first, waits 9 s, then each step; logs every spoken line and cut (stand-in voice that is "speaking" for the length of the line).
- `coachcover.js <base> <valley|relief> <w> <h> <shot.png>`: a new boy flies for 25 s while the coach line is up; every 250 ms lists the number flags (`#labels .tg`) under the coach line; saves one picture with and one without the line.
- `ana.js <ap.json>`: summary of a dumped `window.__ap` (REV-SKY-AV's `audprobe.js`, unchanged) with REV-SKY-AV's `analyse.js` (400 ms windows), peaks at the speakers, starts before his first event.
- Full missions: the builder's `valley-play.js` / `relief-play.js` with `AUDPROBE=1`, REV-SKY-AV's `speechmock.js` as an extra init script, and `window.__ap` written to a file at the end.
