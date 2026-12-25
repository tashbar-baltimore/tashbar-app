# Order SKI2 (2026-12-24) · status: QUEUED for Dot (not sent; HoS image limit noted on the board)

Seat G-SKI (session_01T4M7Xo8Exz79o3WJfFNBii). For **The Cedar Peak Cup** (`v2/app/games/cedar-peak/`), HoS play-test Dec 23 2:30 PM ET, item 2:
"four distinctive, realistically illustrated selectable racers with different outfits and character poses, same height/scale/perspective and
smooth matched animation ... All four actually race." Today the game has the student's racer (`ski-racer-*`, 4 poses) and one rival
(`ski-rival-back`, 1 pose). The game does NOT wait for these: it plays with the two racers it has; no stand-in is drawn in code.

**Every item:** same style line as SKI1 ("a warm stylized 3D animated-film painting, crisp winter light ..., the same look as
`art/pics/ski-racer-back.webp`"), but **more realistic, older-child, not toy-like** (Meir 00:52: age-neutral, no babyish aesthetic). Boys only,
modestly dressed, kippah under the helmet, tzitzis strings tucked at the waist. No text, letters, numbers or logos anywhere (no bib numbers).
Cut-outs: transparent background, whole figure, nothing cropped, 600x800, WebP, at most 90 KB each. **Every racer the same height, scale,
camera (from behind, a little above) and lighting as `ski-racer-back.webp`**, so they line up on the slope.

Four selectable racers (he picks one on the mountain screen; the other three race against him). Four poses each: back (straight), left
(carving left), right (carving right), air (off a jump, knees tucked).

| # | File names | Racer (reference) |
|---|---|---|
| 1 | `ski-r2-back/left/right/air.webp` | **Dovi**: a boy about 12, green helmet, forest-green racing suit with a grey stripe down the sleeves, green skis |
| 2 | `ski-r3-back/left/right/air.webp` | **Ari**: a boy about 11, yellow helmet with black goggles, black racing suit with yellow shoulders, yellow skis |
| 3 | `ski-r4-back/left/right/air.webp` | **Moshe**: a taller boy about 13, white helmet, silver-grey racing suit with navy cuffs, white skis |
| 4 | `ski-rival-left/right/air.webp` | **the Pine Ridge racer** (existing `ski-rival-back.webp` is the reference): the 3 missing poses, so he turns and jumps like the others |

Also (outfits he earns, HoS item 3; same racer as `ski-racer-back`, back pose only, 600x800):

| # | File | What |
|---|---|---|
| 5 | `ski-racer-suit-gold.webp` | the student's racer in a gold-and-navy racing suit (earned: win the Lodge Run race) |
| 6 | `ski-racer-suit-storm.webp` | the student's racer in a storm-grey suit with a light-blue stripe (earned: 20 clean gates in one run) |

Sounds (HoS item 8): ski carve on packed snow (loop, 2-3 s), powder spray (one shot), skis landing after a jump. Real recordings with a licence
and source; sessions cannot reach pixabay.com from this environment, so these wait for a seat or person who can.

Check each item against `docs/HANDOFF-PICS.md` before it goes into `art/` (catalog row in the same pull request, art rule b).

## SKI2-S2 (G-SKI-5, 2026-12-25): two more ski sounds, exact (for the shared sound library; same rules as `docs/SOUND-LIBRARY.md` "Adding a sound")
Requested by session_012aQwm2dTR6Hmws2oujQJwv for Cedar Peak's Patrol Pick-up and Trail Markers. CC0 / public domain recordings, mono 44.1 kHz, OGG + MP3 under ~30 KB, silence trimmed, peak -1 dB, original in `art/originals/`, catalog row.
1. `sfx-ski-scrape`: skis snowploughing to slow down on packed snow, a short scrape with a little spray, 0.6-0.9 s, one shot (plays as he checks speed before the number line).
2. `sfx-sled-thunk`: a small wooden block set down onto a wooden sled, soft and bright, 0.15-0.3 s, one shot (plays when a base-ten piece lands on his sled). Ideally 3 takes (`-1/-2/-3`), a little lower for bigger pieces.
Already in this order above (still needed): ski carve loop, powder spray, skis landing. Until they arrive the game uses `sfx-blip-1/2/3` (pick-up), `sfx-land` (landing) and the code-made wind; swap in `game.js` SFX (`grab`, `land`) when they land.

**SKI2-S2 ARRIVED 2026-12-25** (Art Inbox `Tashbar_SKY_AUDIO_1_procedural_preview.zip`): `sfx-ski-scrape` and `sfx-sled-thunk` (3 takes), original procedural sounds made in code, not recordings. Checked and placed in Cedar Peak (G-SKI-6, see `docs/v2-all/pieces/G-SKI-HANDOFF.md`). Listening review on a Chromebook still pending.
