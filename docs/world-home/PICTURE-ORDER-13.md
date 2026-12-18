# The Royal Road: picture order 13, the gardens and the doves (Lane 2, 2026-12-18)

Status: **ARRIVED 2026-12-18 06:34 UTC and BROUGHT IN** (all 3 match the order and the picture rules). Item 1 is the palace lawn (`garden.js`, repeat 24); item 3 is the doves (`life.js`, the drawn dove stays only until the picture loads); item 2 is in the library but not used: from the palace camera the ground before the doors is about 35 px tall, so a door floor reads as a 10 px strip (kept for a closer view later).

First SENT 2026-12-18 by email to the image account (khaver.meir@gmail.com), with `kk-garden-open` and `kk-courtyard` attached as the style reference. Pictures come back to the Tashbar Art Inbox (about every hour).

Asked for (HoS 2026-12-18): "the learning should be gardens"; the lawns "look cheap" (audit 8); "a living palace ... 100%" (audit 7: doves cross the sky).

What the library already has, and why it is not enough (searched `art/CATALOG.md` first, rule a):
- `world-lawn` (768 px striped lawn): good stripes, but too small; repeated 74 times it reads as a flat lime band. Lane 2 first tries it larger and toned down in code; item 1 is the real fix.
- `world-r-plaza-1` (marble with a navy-and-gold compass star): used in the middle. The side doors have plain white stone in front of them. Item 2.
- `ycw-k-birds` are three eagles, not doves. Lane 2 draws small white doves in code until item 3 arrives.
- The Kriyah Kingdom pictures (`kk-garden-open`, `kk-courtyard`, `kk-gate-open`) are whole scenes, not ground that repeats. They are the **style reference** for this order (bright, sunlit, gold, flowers), attached to the email.

Picture rules: no people, no text, nothing of another religion, no Divine Name.

| # | File name | Size | Prompt |
|---|---|---|---|
| 1 | world-r-lawn-royal.png | 2048 x 2048, seamless both ways | A royal palace lawn seen straight from above: rich deep emerald grass (not lime) cut in wide mown stripes, light and dark, each stripe about a quarter of the picture wide; fine blades visible; soft natural variation, no weeds, no flowers, no shadows of objects. The edges must repeat with no seam. Painted, sunlit, matching the warm style of the attached Kriyah Kingdom gardens. No text. |
| 2 | world-r-forecourt.png | 2048 x 1024 | The marble floor in front of one palace door, seen straight from above: white Carrara marble with soft grey veins, a wide half-circle step pattern, a border of thin polished gold inlay and deep navy-blue stone, a small gold sunburst in the middle of the straight edge (that edge touches the door). The curved edge fades softly to transparent so it lies on a lawn. No text. |
| 3 | world-r-doves.png | 2048 x 512, transparent (4 frames of 512 x 512) | One white dove in flight, seen from the side and a little below, flying to the right, a single wing-beat in four frames (wings up, level, down, level). Pure white with soft grey shading, small pink feet tucked in, a dark eye. Calm and graceful, not cartoony, matching the attached Kriyah Kingdom style. Transparent background, no text. |

When they arrive (issue #1489, Art Inbox): check each against this order, put it in `art/` (original in `art/originals/`, webp in `art/pics/` at most the size limit, a catalog row with source "Royal Road picture order 13"), then in `v2/app/royal/garden.js` (after Lane 1's split):
- item 1 replaces `world-lawn` on the ground (repeat about 18, not 74);
- item 2 lies in front of the four side doors;
- item 3 replaces the code-drawn doves in `royal/life.js`.
