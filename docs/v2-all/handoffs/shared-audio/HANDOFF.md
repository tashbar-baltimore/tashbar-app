# SHARED-AUDIO (session_016N866vSEKwa5PjJEundMbN)

**Done:** exact `fdd9384e1` on `claude/claim-shared-audio` (one commit on board `9dfcafeaf`). The catalog and the rules are in `docs/audio/CUES.md` (in that commit).

## What it is
- `GKIT.cue(name)` / `GKIT.loop(name).set(0..1)` in `v2/app/stage/game-kit.js`: 13 cues from Meir's 12:01 list (engine, air, ring, coin, boost, impact, burst, miss, recover, start, victory, mastery, calm). Nine reuse library files.
- Four are **new original** files, made by `tools/game-art/sounds.js` like the rest of `game-*` (no samples, no provider, no spend): `game-loop-engine`, `game-loop-air`, `game-sfx-boost`, `game-sfx-burst`. Each is 13–30 KB, mp3 + ogg, with its catalog row.
- `GKIT.music` sinks while the guide speaks (small change in `K.music`: `tv()`, `duck()`).
- No game changed: each game's owner adopts the cues.

## Proof (build of fdd9384e1, Chromium with the gesture rule on; `probe*.js` here, run with `WTB=<build dir>`)
- **Before a tap:** `cue()` false, no audio context, 0 cue files fetched.
- **After a tap:** context running; the 9 short files and 2 loops decoded; jingles not loaded until used.
- **Decoded loops:** engine 2.0000 s and air 3.0000 s, so MP3 padding is trimmed and the loop is gapless. Seam jump in the WAV: engine 0.0002 (a typical step is 0.004); no clipping in any of the four.
- **coin ×3:** all 3 on buffers, variants rotate. The first jingle goes through the element, the second through a buffer.
- **Engine loop rate and gain:** idle 0.8 / 0.132, `set(0.5)` 1.25 / 0.176, `set(1)` 1.7 / 0.22. Muted 0, unmuted 0.22 again.
- **While the guide speaks:** the bus goes to 0.35, and back to 1 after; the music goes 0.22 → 0.077 → 0.22.
- **Hidden tab:** the context is suspended, then running again when shown. `stop()` fades it out.
- **0 page errors.**
- **Tests:** `game-kit.js` FAILS 0 / OK 2; `market.js` g2 FAILS 0 / OK 5.
- **KIT-SOUND-TIME** (`2a556741a`, reviewed PASSED) and this patch each apply cleanly on top of the other (`git apply --check`, both orders).

## Open
- By ear on a real Chromebook: balance, the engine at full speed, the burst's loudness.
- The SKY-AUDIO-1 flight sounds (Dot) can replace a cue's file in the table once accepted by ear.
- Review seat REV-SHARED-AUDIO: a fresh reviewer, not me.
- Not deployed.
