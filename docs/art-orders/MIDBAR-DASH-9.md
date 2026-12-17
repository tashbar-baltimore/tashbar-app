# Midbar Dash 2.0 · picture order 9: animated runners with real depth (2026-12-15)

Status: **ALL 13 RECEIVED (Art Inbox 2026-12-16 13:59-14:40 UTC), checked cell by cell and in `art/` 2026-12-17 by seat ART** (slices: run16 and act `-1..-4` = frames 1-4, 5-8, 9-12, 13-16 at 256 px a cell; turn `-1,-2` = swerve left frames 1-3, 4-6 and `-3,-4` = swerve right; zeidy `-1,-2` = poses 1-2, 3-4 at 512 px; originals are the whole sheets; a 2 px edge halo trimmed on turn, act and zeidy, a faint glow is left on Yehuda's turn sheet). Was: SENT 2026-12-16 by email to the HoS's image account from the 01@ mailbox (thread "Tashbar picture order 9: 13 pictures, Midbar Dash 2.0 animated runners"), with the cast reference attached. Check that thread for replies.

Why (HoS 2026-12-15: "No more this whole like stick figure nonsense ... very plain graphics"; card `docs/v2-all/pieces/midbar-dash.md`, rebuild list 5): the four runners are painted flat cut-outs, one view from behind, 10 frames. In a 3D world that looks flat when he changes lanes, falls, or reaches the camp. This order gives each boy a smooth 16-frame run, real turning views for lane changes, and the moves the 3D game needs. It also re-sends Order 8 (sent 2026-12-01, never arrived: `dash-act-*`).

Earlier orders 1-8 and the cast: branch `claude/stoic-cerf-jtr3ys`, `docs/games/midbar-dash-picture-orders.md`. The cast reference is `art/originals/dash-cast-zoomers` (catalog), and every new picture must match it.

**How each picture comes back:** one PNG per file name below, transparent background, every cell the same size, the boy the same size and standing on the same ground line in every cell, nothing crossing a cell edge. On arrival: check each cell zoomed in against the order and the picture rules, then add it to `art/` (original, app-ready WebP slices at most 1,100 px wide and 200 KB, catalog row) in the same change that first uses it.

## The look for every picture (put at the start of every prompt)
> A soft 3D-rendered character like a high-end animated film: real volume and roundness, soft rim light from a low golden sun on his left, a soft shadow side, fabric folds and hair with depth, glossy friendly eyes. Not flat, not a cut-out, not a sticker, no outline. Golden-hour desert light.

## The line at the end of every prompt (unchanged from orders 1-8)
> Boys and men only. Modest frum clothing: kippah and tzitzis for boys. No words, letters, numbers, symbols or writing anywhere, including signs, clocks, books and banners. No crosses or cross shapes, no domes, arches or symbols of other religions. No animals that are not kosher. No pet dogs. No watermark. Fully transparent background, clean soft edges, nothing behind him.

## The cast (same as orders 1-8)
- **Yehuda** (9): the tallest; dark straight hair, navy kippah, tzitzis, white shirt, dark pants.
- **Ari** (8): sandy-blond hair, freckles, a big grin, sneakers with bright orange laces, kippah, tzitzis.
- **Mendel** (8): round glasses, black curly hair, peyos, kippah, tzitzis.
- **Tzvi** (7): the smallest; reddish-brown hair, gap-toothed smile, tzitzis a little too big for him, kippah.
- **Zeidy Shlomo**: white beard, black hat, kind eyes, long dark coat.

## The list

| # | File | Screen, size | Exact prompt (the look first, the line last) |
|---|---|---|---|
| 1 | `dash-run16-yehuda.png` | The run, every level; 4096×1024, 8 columns × 2 rows of 512 cells, transparent | [the look] Yehuda from the cast, seen from behind and a little above (the camera follows him), running away from us into the picture: 16 frames of ONE smooth running stride, left foot to left foot, read left to right, top row then bottom row. Arms pump, tzitzis strings swing, his body rises and falls a little. Same size, same ground line in every cell. [the line] |
| 2 | `dash-run16-ari.png` | as #1 | The same as #1, for Ari (sandy-blond hair, freckles, big grin, bright orange laces). |
| 3 | `dash-run16-mendel.png` | as #1 | The same as #1, for Mendel (round glasses, black curly hair, peyos). |
| 4 | `dash-run16-tzvi.png` | as #1 | The same as #1, for Tzvi (smallest, reddish-brown hair, gap-toothed smile, tzitzis a little too big). |
| 5 | `dash-turn-yehuda.png` | Changing lanes; 3072×1024, 6 columns × 2 rows of 512 cells, transparent | [the look] Yehuda from the cast, running away from us. Top row: 6 frames of one running stride while he swerves to the LEFT, seen three-quarter from behind so we see the right side of his face and his body leaning into the turn. Bottom row: the same 6 frames swerving to the RIGHT, three-quarter from behind, left side of his face, leaning right. Same size, same ground line in every cell. [the line] |
| 6 | `dash-turn-ari.png` | as #5 | The same as #5, for Ari. |
| 7 | `dash-turn-mendel.png` | as #5 | The same as #5, for Mendel. |
| 8 | `dash-turn-tzvi.png` | as #5 | The same as #5, for Tzvi. |
| 9 | `dash-act-yehuda.png` | Moments, falls and the camp (re-send of Order 8); 4096×1024, 8 × 2 cells of 512, transparent | [the look] Yehuda from the cast, 16 separate full-body poses, one per cell, read left to right, top row then bottom: 1 sliding on his side through sand, seen from behind; 2 knocked back by a wall, arms out, not hurt; 3 sitting on the sand a little dazed, rubbing his head, smiling; 4 getting up; 5 dusting off his pants; 6 pointing ahead, seen from behind; 7 looking back over his shoulder while running; 8 ducking low while running; 9 running toward us, happy; 10 cheering with both arms up, facing us; 11 jumping for joy, facing us; 12 waving, facing us; 13 thumbs up, facing us; 14 catching a glowing ball of light in both hands, seen from behind; 15 balancing with arms out on a narrow plank, seen from behind; 16 landing from a jump, knees bent, seen from behind. [the line] |
| 10 | `dash-act-ari.png` | as #9 | The same as #9, for Ari. |
| 11 | `dash-act-mendel.png` | as #9 | The same as #9, for Mendel. |
| 12 | `dash-act-tzvi.png` | as #9 | The same as #9, for Tzvi. |
| 13 | `dash-act-zeidy.png` | The camp at the end of a run; 2048×512, 4 cells of 512, transparent | [the look] Zeidy Shlomo from the cast (white beard, black hat, kind eyes, long dark coat), 4 full-body poses facing us: 1 holding up a glowing lantern; 2 arms open in welcome; 3 pointing to the side with a smile; 4 clapping, proud. [the line] |

## Where each one goes in the game (for the builder who adds them)
- `dash-run16-*` replace `dash-run-*` in `play.js` setRunner (16 frames instead of 10; the code reads the frame count from the sheet).
- `dash-turn-*`: play.js draw, while `P.lean` is strong (a lane change), top row for left, bottom row for right.
- `dash-act-*`: falls (`P.fall`), the camp end pose, the bridge, the slide; `dash-act-zeidy` stands in the camp (scene.js buildCamp) and greets him at the end.
- Until they arrive, the game keeps the order-2 runners (`dash-run-*`, `dash-moves-*`).
