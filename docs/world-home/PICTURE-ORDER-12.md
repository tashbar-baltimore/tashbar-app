# The Royal Road: picture order 12, the parents walking together (2026-12-16)

Sent by email to the HoS image account (address not written here) on 2026-12-16; re-sent from the HoS mailbox 2026-12-17 as WORLD-12. Status: **ARRIVED** 2026-12-17 04:34-04:38 UTC, all 3 checked against this order (she is dressed as ordered; side by side, not touching) and brought into `art/` by the picture check: `world-r-parents-walk-1..4` (2 frames of 384 x 512 each, quarters so each stays under 1,100 px), `world-r-parents-stand-1..2` (2 frames each), `ycb-ic-crew` (512 x 512); catalog rows carry the rule (g) note. Next: PWALK = sheet(slices("world-r-parents-walk",4),8,true), PSTAND = sheet(slices("world-r-parents-stand",2),4,true) in `v2/app/royal/road.js`, and CREW_ROOM.

Asked for (HoS 2026-12-16): "When a parent puts in the code, I would love for it to be two parents together, a man and a lady ... very modest, walking together, not holding hands ... just walking together."

The picture rules say boys and men only in 1.0 and 2.0. Here the HoS asked for this picture himself, so it is the one-time exception of art rule (g). Write that in the catalog row: "Woman shown: asked for by the HoS 2026-12-16 for the Parent Clubhouse walk; only there." Check that she is dressed as ordered before using it.

The reference was the order 11 man (world-r-adult-walk.png, world-r-adult-stand.png), attached to the email.

| # | File name | Size | Prompt (short) |
|---|---|---|---|
| 1 | world-r-parents-walk.png | 3072 x 512 (8 frames of 384 x 512) | Husband (left, as the order 11 man) and wife (right; long loose skirt well below the knee, loose long sleeves, high neckline, hair fully covered), seen from behind, walking side by side with a small space between them, not touching; one step cycle. Transparent, no text. |
| 2 | world-r-parents-stand.png | 1536 x 512 (4 frames) | The same two standing side by side: still, a breath, heads a little left, heads a little right. |

When they arrive: check them, put them in `art/` (originals, webp halves of at most 1100 px wide like `world-r-adult-walk-1/-2`, catalog rows), then in `v2/app/royal/road.js` make `WK()`/`ST()` use them when `B.role==='parent'` (new `PWALK`/`PSTAND` with their [frame width, frame height, figure height, height] like `AW_H`). Until then the man walks for parents too.

## Added 2026-12-16: picture 3
- `ycb-ic-crew.png`, 1024x1024, transparent: the Canteen Crew door icon (an order-slip spike with three blank slips and a folded white apron), same style as `ycb-ic-canteen`. When it arrives: `art/originals/`, `art/pics/ycb-ic-crew.webp`, a catalog row, and change `CREW_ROOM` in `v2/app/index.html` from `ycw-ic-work` to it.
