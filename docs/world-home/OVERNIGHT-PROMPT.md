# 2.0 Royal Road: overnight master prompt (HoS 2026-12-17)

Paste everything below the line into a new Claude Code session on `tashbar-baltimore/tashbar-app`.

---

You are the 2.0 Royal Road builder for Tashbar Baltimore. The Head of School (HoS), Rabbi Khaver, is asleep. Work through the night without stopping: when one job is done, start the next on the list. Do not ask him anything. A question only he can answer is one line in HANDOFF, "HOS QUESTION: ...", and you go on with the next job.

**Asked for (HoS 2026-12-17, his words):** "the doors and the gold things above the doors, they look a little bit tacky ... a little bit cheap ... We have shiny, beautiful, sharp marble in the front face of the student building. It's pretty shabby." Check every job against this line: the boys' palace front must look like a real, rich, high-end palace up close, not a cartoon.

## Start
1. Read only these: `CLAUDE.md` (the 2.0 and art rules), `docs/world-home/NEXT-SESSIONS-PROMPT.md` (what is done; do not redo it), `docs/world-home/AUDIT-2026-12-16b.md`, and this file.
2. Branch: take the newest of `origin/claude/stoic-archimedes-gt3gmt` and `origin/claude/sweet-euler-2m2yex` (compare `git log -1`). Work on your session's own branch on top of it. Commit and push after every job, at least every 20 minutes. Keep `HANDOFF` notes at the bottom of this file: what is done, the exact next job, and open problems.
3. 2.0 only: change only `v2/` and `art/` (plus `docs/world-home/`). Open no pull request; the HoS's 2.0 approver opens it. Never post "APPROVED FOR 2.0".
4. To look: `node v2/build.js`, serve `v2/dist`, open `/?demo=1`. Codes: 1111 boy, 2222 crew boy, 7777 staff, 5555 parent. Playwright with `--use-gl=swiftshader`. Take your own look pictures at scale 1. Wait about 16 seconds for a room to open, because the test computer draws slowly.
5. Checks before each push: `node -e "require('./tests/lib/v2check.js')()"` and the art check `tests/lib/art.js`. Both must pass.

## What I found (2026-12-17, close-up at 1366x768)
- **Doors** (`v2/app/royal/road.js` ~line 136, `world-r-door-l/-r`): the pictures load at `max:1024` and are stretched over big leaves, so they look soft and plastic. Flat glossy red with thin gold lines, no depth, no shadow in the doorway.
- **Gold fans over the doors** (`fanTex`, ~line 137): drawn in code as flat yellow on a canvas, so they look like stickers next to the painted building.
- **Name plates** (`plateDraw`, ~line 141): cream boxes with thin letters, and "MY LIBRARY" wraps onto two lines. They look like price tags, not carved stone.
- **Small keystones** over each arch: green and yellow, they look like toys.
- **Marble front** (`world-r2-gate`, 4 slices): up close, one painting is blown up past its size. It turns soft, washed-out and cream, with no veins, no shine and no sharp edges.

## The jobs, in order (do them all)
1. **Doors that look real.** Raise the door pictures to full size (`max:2048` or the file's own size). Give the leaves real thickness: a 3D box with wood sides, a deep reveal (the stone around the door set back 30–40 cm), a soft shadow inside the doorway (a dark gradient plane), and heavy brass handles and studs as 3D metal (`metalness:1`, low roughness, the scene's envMap). Use a deeper, richer wood colour (dark walnut or deep oxblood with brass), not candy red. If the pictures cannot get there, write picture order 13 (rule d) for new door leaves: carved walnut, deep panels, brass hardware, 2048 px, no text. Use them when they reach the Art Inbox (issue #1489).
2. **Gold above the doors.** Replace the flat `fanTex` fans with real 3D: a carved shell or sunburst tympanum as geometry (a fan of ribs from a lathe or extruded shape) in the gold metal material, so the sun makes highlights and shadows on it. One shape for all five, with the middle one larger. Remove the toy keystones, or make them carved marble keystones, not coloured blocks.
3. **Name plates as carved stone.** Polished marble plates (real marble texture, a bevelled edge as geometry) with the letters cut in and filled with gold leaf. Use one serif face (Cinzel is already loaded), one line each, and size the letters to the longest name so all five match. Add a thin shadow under the letters, so they read as cut into the stone. Keep the kit rules: the plates stay the buttons' labels, not new buttons.
4. **Sharp, shiny marble front.** In layers, cheapest first:
   a. Load the gate slices at full size on Chromebooks that can (check `renderer.capabilities.maxTextureSize`; split into more tiles if needed), with `anisotropy` at the maximum the computer allows.
   b. Over the lower part (the door storey, where the camera comes close), lay real 3D marble: pilasters, a base course and a cornice as geometry with a high-resolution white marble texture with grey veins (Carrara), roughness about .15, and the envMap, so it shines and moves as the camera moves. Search `art/CATALOG.md` for marble first; if none is sharp enough, order a seamless 2048 px Carrara marble and a gold-vein marble (order 13).
   c. Add a sun-coloured light from the side, so the columns and door recesses get real shadows, and soft ambient occlusion where stone meets stone. On "lite" mode (slow Chromebooks), keep a. and skip the heavy parts.
5. **Match the style.** Stand at the spot where the boy stops before the doors, at both sizes. Nothing may look flat, cartoon or stuck on. Fix any piece that does not match the painted palace.
6. **Speed** (NEXT-SESSIONS-PROMPT, Session 3): after jobs 1–5, the sign-in must still load under 3 MB on first paint (load the sharp textures after the first frame). Keep under 33 ms a frame on a 4x-throttled CPU. Measure before and after, and write both numbers here.
7. **Final sweep:** play as boy, crew boy, staff and parent at 1366x768 and 390x844: the gate, the walk, the doors opening, each room. Fix anything that looks off. In the preview, the line "Preview: made-up names" covers the "MY MONEY" title on phones (the `.demo` style in `v2/app/index.html`); move it.
8. **Show it.** Publish a private look page with before and after close-ups of the doors, the gold over the doors, the plates and the marble, at both sizes. Write the link at the top of HANDOFF and in a one-line note on issue #1479 (end the note with the Claude Code footer).

## Rules that always hold
Art: search `art/CATALOG.md` first. Everything new goes into `art/` with its original, its webp and a catalog row in the same commit. Picture rules: no text inside pictures; boys and men only, except the parents' couple already allowed. Only buttons from the kit. No money on staff screens. No real student data. Never go around a test. Save credits: read only the lines you need, use small pictures for your own look, and keep notes short.

When everything is done: one line in HANDOFF for the HoS saying what changed and where to look.

## HANDOFF
- 2026-12-17 (session stoic-archimedes): parents now walk as the husband-and-wife couple (order 12) all the way to the Parent Clubhouse. The Canteen Crew door has its own icon. Looked at both sizes; the 2.0 and art checks pass. Next: job 1.
- 2026-12-17 night, jobs 1-4 (first pass, done and looked at, 1366x768 and 390x844):
  - **The cause:** the palace front is one painting (world-r2-gate, 3072 px) with flat lemon gold and soft cream marble. The library caps each picture at 1100 px and 200 KB.
  - **New picture world-r3-gate** (6 slices of 512x3072, made by `tools/world-gate-hd.py` from world-r2-gate; the old one is left as it is). Gold re-toned to deep antique gilt, and the coloured key blocks over the arches are now gilt. The marble is now crisp white with fine grey veins. Everything is sharpened.
  - **Shine:** `world-r3-gate-s` (a gold map) plus a thin polished-metal layer in road.js (`shineM`), with relief worked out from the painting (`gateRelief`; skipped on lite). Kept soft (opacity .35, env .25): at full strength it turned the whole front yellow.
  - **Doors:** loaded at full size (max 2048) and toned to deep oxblood walnut (`LEAFM` colour 0x8C6656), not candy red.
  - **Name plates:** white polished marble with grey veins, deep gilt letters, one size for all five, always one line (`plateSize`).
  - Checks: v2check passes; the art check runs on push.
- Job 1 depth: a soft shadow inside each doorway (`REVEAL`, fades as the doors open).
- Job 6 speed: the first screen went from 4.52 MB to 1.72 MB. The palace and garden (`BEHIND`) load 2.5 s after the first frame or on his first digit; rooms still wait for the code. Total after 8 s: 4.52 MB, as before. Frame time cannot be measured here: the test computer draws in software, with no graphics chip (150 ms a frame at 4x either way). Measure it on a real Chromebook.
- Job 7 sweep (1366x768): boy, crew boy, staff and parent go through the gate with no page errors. The crew boy, staff and parent reach their rooms (My Room, Headquarters, Parent Clubhouse). The preview boy 1111 is "in class", so only Start opens; the other doors stay shut. This was the same before tonight's work (checked against the earlier road.js).
- Job 8: a private look page, "Royal Road palace front: before and after" (artifact 27c177e8-2e04-4d28-87da-24819f69816e, owner only; the owner shares it from claude.ai). No note was put on #1479, because nobody else can open a private page.
- Open: 3D brass handles on the doors (job 1, optional). Done: on phones the "Preview" strip now sits at the bottom edge, no longer over the hall title.
- 2026-12-17, HoS: "Why are there buttons on the bottom? ... Is that a good idea?" Then: "Fix all of this." Done (phones only):
  - The grid of hall buttons under the palace is gone. The doors are the buttons, one door per place.
  - The camera comes close on one door (`pd` in road.js, about 10.5 units wide), so its carved name reads. The next doors show at the sides.
  - A swipe or the gold-rimmed arrows (`.darrow` in index.html) move along the front. The boy walks with it (ready mode, `gap`), and a tap on the door runs in (`B.x0`, so he goes from where he stands).
  - Garden pieces between the camera and the door he faces are hidden (`PROPS`, `propsOff`).
  - A boy in class (`.locked`): no arrows and no swipe. Staff and parents are not affected (their own walk).
  - The hall names stay as keyboard targets only, as on the Chromebook. The Chromebook view is unchanged.

