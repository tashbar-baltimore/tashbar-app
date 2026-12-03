# Midbar 3D: handoff to a new chat (2026-12-01)

Start a new Claude Code session on this repository, branch `claude/relaxed-curie-u3gyjn` (round 3; round 2 was on `claude/exciting-mayer-4sdbgr`), and say: "Read docs/games/midbar-3d-HANDOFF.md and continue."

## Where things stand
- **The HoS's direction (2026-12-01):** "Let's sink all of our focus into the 3D games ... be crazy ambitious." The painted 2D Midbar Dash (`web/games/midbar-dash/`, PR #958) is finished for now and stays on **hold**; nothing goes live without the HoS.
- **Midbar 3D, the real game:** `web/games/midbar-3d/` (built), source `tools/midbar-3d/src/`, build `node tools/midbar-3d/build.js` (`--preview <dir>` for a plain-file preview), test `tests/lib/midbar3d.js`, docs `docs/games/midbar-3d.md`. Same Kriah engine as Midbar Dash (`data.js`, `learn.js` copied unchanged; a test checks). Not on the app's menus yet (the HoS chooses where).
- **The design:** `docs/games/midbar-3d-design.md` (story, six 3D worlds, a big moment per level, his camp, reading first).
- **His camp:** wired into the game (round 3): source `tools/midbar-3d/src/camp.js` + `campitems.js`; stand-alone demo in `tools/midbar-3d-camp/`.
- **Look links for the HoS:** the 3D game https://claude.ai/artifact/4PfRfdYEVJtrVMxvXMizga · his camp https://claude.ai/artifact/XNmQpLXaX5yWRsjPT3kXPA · the painted game https://claude.ai/artifact/LTF7UQcTzrzdjEZTwhX9me

## Done
- Round 2 (2026-12-01): big moments, each opened only by reading: W2 canyon chase (boulder, side cave), real W3 gorge walls with waterfalls (bridge collapse kept), W4 dune slide, W5 waterfall leap, W6 night lantern run; finales: the friend runs out of the Great Gate (W1-3), Zeidy's lantern (W4), the jars fill (W5), the camp cheers (W6). Tests check every moment and finale. Left: a real Chromebook check (possible hitch when the slide/leap ground is rebuilt), the night is deep dusk, simple code-made cave/jars/lantern, a fade instead of a climb after a wrong ledge, tight gate camera on phones.

- Round 3 part 1 (2026-12-01): his camp is in the game. ⛺ My camp on the title and end screens; the end screen says when he has light to build; light left = earned (lt) minus spent (ls, shared with the 2D Treasure Tent); what he built saves as `cb` (learn.js keeps it; both copies updated); every camp button is now the kit's (the camp's own button styles are gone); 🔭 Whole camp lifts the camera (made for phones); Go run! starts his level, Back goes to the title. Fixed: the closed build card's buttons caught taps. Test: a made-up boy builds the campfire from the end screen and Go run! starts a run. Looked at 1366x768 and 390x844 (test browser only). Left: the camp's light pill and "My camp" bar are its own drawing, not kit pills; the camp is rebuilt each time it opens (a short wait on a Chromebook).

- **The door (HoS 2026-12-01: "yes do it all"):** `src/MidbarDash.html` now opens the 3D game; a computer that cannot show 3D gets the 2D game; `window.TL_DASH_2D = true` goes back to 2D (the 2D game's own test uses it). Still held: World 1-4 show "Coming soon" to real boys until the rebbe's recordings are in, and this branch is not merged (a pull request goes live by itself, so it waits for the HoS).
- Round 4 (2026-12-01): 🐪 Camel & trail in his camp (glows, blankets, trail of light); the camel wears them; the trail streams behind him; 📜 Zeidy's scroll with badges; new badges on the end screen; the test buys a glow and opens the scroll. Fixed: a run started under an open camp stood still.
- **The big plan:** `docs/games/SKILLS-LIBRARY-PLAN.md` (the 3D skills library, Kodesh first; HoS decisions in section 7).
- **Characters (HoS 2026-12-01: "why not use the last people created by ChatGPT for now"):** yes: the painted boys and Zeidy from the image account are the game's characters until real 3D models; order 8 adds their missing moves.

> **2026-12-03: the HoS asked for a total overhaul. The plan is `docs/games/GAME-KIT-PLAN.md` (PROPOSED). Add no new features to this game until he approves it.**

## Next (round 5)
- **HoS 2026-12-02 (looked at the look link): "This is not at all close to going live yet."** He did not hear the letter names and the boy seemed missing. Found and fixed: (1) a stand-in boy made of 3D shapes showed while the painted boy's picture loaded: removed, the game now waits for the real picture; (2) on a phone the camera was so wide the boy was tiny: portrait view now 68 degrees and closer; (3) iPhone ringer on silent mutes WebAudio: `AU.unlock()` (audioSession 'playback' + a silent looping audio on the first tap). In a test browser all 7 letter names of a run play. **Real cause found later the same day:** the claude.ai viewer shows the look link inside a frame, so the game waited for the app, got no answer and fell into stand-alone mode (no pictures, no sounds). Fixed: `parentOk` is false when the look link's `MD3_FAKE` is present (the real app has none). Checked in the real viewer (connected, 108 pictures and 67 sounds loaded; 3D not drawable in that checker) and in a framed phone run (boy shown, 8 letter names played). NOT yet confirmed on his own phone: ask him to try again (sound up, ringer switch on) and say what he hears. Do not go live until he says it is close.
- **Part 1 is in (2026-12-02):** the rebbe's third take (email "Aleph beis 3.m4a") has all 32 names. Cut with `--th -35` (a fixed loudness line: breaths had joined Reish+Shin and shifted every name after it) after trimming the stop tap at 56 s; every clip checked alone with the speech model (faster-whisper `small`, fed a 16 kHz WAV) and Shin/Sin by their hiss. 32 clips in `art/sounds/md-name-*.mp3` with catalog rows. World 1 is ON (CLIPS_READY, TL_DASH_CLIPS, MD_DAY_READY, DASH_DAY_READY). Fixed: the 3D game never asked the app for clips (now `wantClips` in main.js; the play test checks it). Next recording: Part 2 (nekudos) and the rest of World 2 (66 clips).
0. **DONE 2026-12-02 (see above). Was: when Rabbi Khaver's Part 1 recording arrives** (he records the 32 letter names on 2026-12-01 night; instructions in the email thread "Midbar Dash: how to record the sounds", reply "Tonight's recording: the 32 letter names"): cut and check the clips (`node tools/midbar-dash-clips.js`, `docs/games/midbar-dash-recordings.md`), add them to `art/sounds/` with catalog rows, set World 1 ready (`CLIPS_READY` in data.js and `TL_DASH_CLIPS` in src/MidbarDash.html), and open the pull request: **HoS 2026-12-01: "we don't pilot, we go live"**, so it goes live when its tests pass.
0b. **Speech recognition, step 1 (the check without boys)**: `docs/games/SKILLS-LIBRARY-PLAN.md` section 9. The HoS said yes to the microphone (no need to tell parents). Hugging Face is now allowed in this repository's environment for downloading a small on-device model to try.
1. Phase 1 of the plan: the general skill engine and skill-pack format, the accommodation card, Siddur fluency pack (after the HoS picks the strand).
2. Picture order 8 (the boys' 16 moves, Zeidy, seamless textures, ground bits, bridge break, night, waterfall, camp gate, light bursts): sent 2026-12-01 to the HoS's image account, followed up; no reply in the inbox as of the end of round 3; when it arrives, add to `art/` with catalog rows (see `docs/games/midbar-dash-picture-orders.md`) and use it.
3. **Sounds: DONE 2026-12-02.** The school sound library (91 Kenney CC0 sounds, `art/sounds/sfx-*`, PR #1128 on main) is merged in. The 3D game plays library sounds for right/wrong doors, combos, treasure (coins), level done (+ a voice cheer), stars, badges, the camel ride and buttons (`AU.LIB` / `AU.lib()` in audio.js; handed in by the app like the clips; the code-made sounds are only the fallback, and stay for footsteps, wind, camel, waterfall). The camp keeps its own small sound maker.
- **Waiting (HoS 2026-12-02: "let's wait for the images"):** do not open the pull request until picture order 8 is in and used; then ask the HoS once more before going live. The branch is merged with main as of 2026-12-02.
4. Parked until about 2026-12-08: real 3D models (Meshy) and the 3D rebbe guide (`docs/3d/MODEL-PROFILE.md`).

## Saving credits (HoS asked)
- Keep each chat to one round; start a fresh chat with this file for the next round.
- One builder at a time on the game files; look at a few key screenshots, not every one.
- No hourly check-ins; check when a builder reports.
- Update this file at the end of every round.

## HoS 2026-12-02 (evening): "too fast ... not so obvious what should be happening ... speed up or slow down"
- Speed button (🐢 Slow 6.5 / 🚶 Medium 9.5 / 🐇 Fast 13.5, the old speed) in the tools, on every screen and during a run; saved as `sp` (learn.js load). K-3 start Slow, others Medium. Doors come a little closer at slower speeds (gap x 0.6 + 0.4 x speed/13.5), so there is no long empty run.
- After a miss he runs at 60% until he gets one right ("Let's slow down a little").
- The rebbe's sound plays again just before the doors (play.js `close` hook), and the Find card has a 🔊 "Hear it again" button.
- ⬅️ ➡️ buttons on the run screen; a "How to play" card (move, listen, run through the door) before his first 3 runs (`hp`).
- Not yet: the HoS's own retest; the glitches he saw were not named, so ask which ones if they are still there.
- HoS 2026-12-02: "take the glow away": no door glows and nothing pulls him to the right door (main.js makeWall glow: false, magnet false). The engine still plans its guided first gates and hints; in 3D he finds every door himself.
## HoS 2026-12-03: "doors switch ... voice a little bit double ... water and road look weird ... gates repetitive ... dangers in the road ... different palaces"
- Doors never swap places any more (the shuffle is gone from main.js and play.js).
- One voice at a time: a recorded sound waits for the one playing to end (audio.js `clip`), the gate's sound waits for the English line (`VQ.then`), English never starts over a recording, and the near-the-doors repeat is skipped if he heard it in the last 4 seconds.
- Road: the painted path without its painted rocks and grass (`cleanPath` in scene.js). Water: soft wavy lines, the same size on every water sheet (`waterGeo`); the old ripples were stretched ten times along the path.
- Gates: each gate a different look, stronger as he goes (main.js `LOOKS`/`gateLook`): wooden fence, plain wall, sandstone battlements, fence with towers, red rock, sandstone fortress, red rock fortress, towers; gold walls stay for the Gold Rush. The painted walls are order 7 (`dash-wall-*`), on the wall face (play.js `wallFace`).
- Dangers (main.js `DANGER`, play.js `rock`): rocks, tumbleweeds, desert animals resting on the road (they hop aside, never hurt), a gazelle bounding across, crates and jars; more kinds as he goes, two at once later, one lane always free, a trail of light in a free lane. A bump slows him and lets the storm closer. Hawks and flocks fly past (`flyer`).
- Halfway through a run the land changes to the world's second area (order 5, `areaB`), with its name ("The date grove!").
- Palace (moments.js `palaceGroup`): the order 9 pictures; each world's palace in its own jewel colour (`PAL_HUE`).

