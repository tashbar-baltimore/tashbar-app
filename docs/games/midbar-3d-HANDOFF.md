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

## Next (round 5)
- **2026-12-01, first try at Part 1:** the rebbe's take arrived (email "Aleph beis.m4a", 69 s, sent twice, same file). It has 31 names, not 32: Aleph to Fei are all there in order (checked by loudness and vowel sound: every "ah" name lines up), the last word (67.1-68.2 s) is soft and unclear, and either Sav or Sin is missing; the take also starts with a phone tap. Nothing was added to `art/`. The HoS offered to record Part 1 again; use the new take. Tip for him: wait 2 seconds after pressing record, say all 32 at the same loudness, wait 2 seconds before stopping. **Speech check (HoS 2026-12-02: "use the speech program"):** faster-whisper `small` (Hugging Face, on-device; feed it a 16 kHz WAV, its own decoder fails here) heard Aleph to Fei in order (it hears Kaf as "Kuf"/"Cough"; the vowel check says Kaf), and heard nothing in the last word: Sav and Sin are both missing. Use the same check on the new take.
0. **When Rabbi Khaver's Part 1 recording arrives** (he records the 32 letter names on 2026-12-01 night; instructions in the email thread "Midbar Dash: how to record the sounds", reply "Tonight's recording: the 32 letter names"): cut and check the clips (`node tools/midbar-dash-clips.js`, `docs/games/midbar-dash-recordings.md`), add them to `art/sounds/` with catalog rows, set World 1 ready (`CLIPS_READY` in data.js and `TL_DASH_CLIPS` in src/MidbarDash.html), and open the pull request: **HoS 2026-12-01: "we don't pilot, we go live"**, so it goes live when its tests pass.
0b. **Speech recognition, step 1 (the check without boys)**: `docs/games/SKILLS-LIBRARY-PLAN.md` section 9. The HoS said yes to the microphone (no need to tell parents). Hugging Face is now allowed in this repository's environment for downloading a small on-device model to try.
1. Phase 1 of the plan: the general skill engine and skill-pack format, the accommodation card, Siddur fluency pack (after the HoS picks the strand).
2. Picture order 8 (the boys' 16 moves, Zeidy, seamless textures, ground bits, bridge break, night, waterfall, camp gate, light bursts): sent 2026-12-01 to the HoS's image account, followed up; no reply in the inbox as of the end of round 3; when it arrives, add to `art/` with catalog rows (see `docs/games/midbar-dash-picture-orders.md`) and use it.
3. Sounds: the HoS is to download the free Kenney packs (kenney.nl blocks automated downloads) into a Google Drive folder; then build the school sound library in `art/sounds/`.
4. Parked until about 2026-12-08: real 3D models (Meshy) and the 3D rebbe guide (`docs/3d/MODEL-PROFILE.md`).

## Saving credits (HoS asked)
- Keep each chat to one round; start a fresh chat with this file for the next round.
- One builder at a time on the game files; look at a few key screenshots, not every one.
- No hourly check-ins; check when a builder reports.
- Update this file at the end of every round.
