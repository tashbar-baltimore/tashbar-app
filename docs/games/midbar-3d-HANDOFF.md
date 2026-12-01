# Midbar 3D: handoff to a new chat (2026-12-01)

Start a new Claude Code session on this repository, branch `claude/exciting-mayer-4sdbgr`, and say: "Read docs/games/midbar-3d-HANDOFF.md and continue."

## Where things stand
- **The HoS's direction (2026-12-01):** "Let's sink all of our focus into the 3D games ... be crazy ambitious." The painted 2D Midbar Dash (`web/games/midbar-dash/`, PR #958) is finished for now and stays on **hold**; nothing goes live without the HoS.
- **Midbar 3D, the real game:** `web/games/midbar-3d/` (built), source `tools/midbar-3d/src/`, build `node tools/midbar-3d/build.js` (`--preview <dir>` for a plain-file preview), test `tests/lib/midbar3d.js`, docs `docs/games/midbar-3d.md`. Same Kriah engine as Midbar Dash (`data.js`, `learn.js` copied unchanged; a test checks). Not on the app's menus yet (the HoS chooses where).
- **The design:** `docs/games/midbar-3d-design.md` (story, six 3D worlds, a big moment per level, his camp, reading first).
- **His camp:** module `tools/midbar-3d-camp/` (API in its README), not wired in yet.
- **Look links for the HoS:** the 3D game https://claude.ai/artifact/4PfRfdYEVJtrVMxvXMizga · his camp https://claude.ai/artifact/XNmQpLXaX5yWRsjPT3kXPA · the painted game https://claude.ai/artifact/LTF7UQcTzrzdjEZTwhX9me

## Done
- Round 2 (2026-12-01): big moments, each opened only by reading: W2 canyon chase (boulder, side cave), real W3 gorge walls with waterfalls (bridge collapse kept), W4 dune slide, W5 waterfall leap, W6 night lantern run; finales: the friend runs out of the Great Gate (W1-3), Zeidy's lantern (W4), the jars fill (W5), the camp cheers (W6). Tests check every moment and finale. Left: a real Chromebook check (possible hitch when the slide/leap ground is rebuilt), the night is deep dusk, simple code-made cave/jars/lantern, a fade instead of a climb after a wrong ledge, tight gate camera on phones.

## Next (round 3)
1. Wire his camp into the game between runs (light earned → build), with a "look at my whole camp" button on phones.
2. Collect: camel colours and saddle blankets, trails of light, Zeidy's scroll of every sound read; badges for reading milestones.
3. Picture order 8 (the boys' 16 moves, Zeidy, seamless textures, ground bits, bridge break, night, waterfall, camp gate, light bursts): sent 2026-12-01 to the HoS's image account, followed up; when it arrives, add to `art/` with catalog rows (see `docs/games/midbar-dash-picture-orders.md`) and use it.
4. Sounds: the HoS is to download the free Kenney packs (kenney.nl blocks automated downloads) into a Google Drive folder; then build the school sound library in `art/sounds/`.
5. Parked until about 2026-12-08: real 3D models (Meshy) and the 3D rebbe guide (`docs/3d/MODEL-PROFILE.md`).

## Saving credits (HoS asked)
- Keep each chat to one round; start a fresh chat with this file for the next round.
- One builder at a time on the game files; look at a few key screenshots, not every one.
- No hourly check-ins; check when a builder reports.
- Update this file at the end of every round.
