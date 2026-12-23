# Picture order ARENA-ART-1: the Arena room race (3 pieces). FILED, NOT SENT

**Why:** seat ARENA-RACE (2026-12-23): the private Arena proof (`v2/app/arena/`) races 2 to 4 pilots in one teacher-made room on the Hover Run course. Everything on the course is already the library's (race6's art, G-HOVER-FLIGHT). Three things are missing:
- the Skybolt has only a rear view, so in the room it cannot bank or boost like the other three craft (all four must look equal, because a room is a fair race);
- the waiting room has no scene (now: the craft portraits on a plain card);
- the finish has no podium scene (now: a plain table of places).

**Not sent:** this seat may not send external messages. COORD (or the HoS) sends it to Dot's image account by email with the usual order list; pictures arrive in the Tashbar Art Inbox, and are placed by ARENA-RACE or whoever holds the seat.
**Same style as RACE-ART-2, HOVER-ART-3 and HOVER-ART-4:** Dot's original ChatGPT art, grounded and real, never plastic; no text, no letters or numbers anywhere, no people's faces close up, no flags, no other religions' symbols. The pilot inside a craft is a boy in a helmet, seen from behind or far away.

| # | File (art/pics/) | Size | What (the exact prompt) | Where it shows | Status |
|---|---|---|---|---|---|
| 1 | `game-hover-skybolt-left.webp`, `game-hover-skybolt-right.webp`, `game-hover-skybolt-boost.webp` | each 600 x 800, transparent, at most 120 KB | "The same Skybolt hover racer as the attached rear view (game-hover-skybolt-back-r2), seen from directly behind and a little above, on a transparent background. Picture 1: banking LEFT about 20 degrees. Picture 2: banking RIGHT about 20 degrees. Picture 3: level, with a short bright blue-and-gold thrust flame from both rear fans (a boost). Same colours, same scale and the same place in the frame as the rear view, so the three swap with it frame for frame. No text, no shadow on the ground." | `v2/app/arena/hover.html` (CRAFTS.skybolt) and race6's hangar | not sent |
| 2 | `game-arena-hangar.webp` | 1366 x 640, RGB, at most 160 KB | "A wide painted scene of a bright hover-race starting hangar at the edge of a pine valley in the morning: four empty landing pads in a row on a clean stone floor, each with a soft coloured light ring (blue, magenta, gold, cyan), a big open hangar door showing the sky and far mountains, a few tool carts and banners with no writing. Calm, inviting, ready to race. No people, no text, no letters or numbers." | the waiting room behind the four craft portraits (`#wait`) | not sent |
| 3 | `game-arena-podium.webp` | 1366 x 640, RGB, at most 160 KB | "A wide painted scene of a hover-race finish in a small village square at sunset: a low three-step stone podium in the middle (empty), lanterns, a finish gateway of carved wood with no writing, soft gold sparks and streamers in the air. Warm and celebratory. No people, no text, no letters or numbers, no flags." | the end screen behind the places (`#end`) | not sent |

**Checks on arrival:** each against its line here and `docs/HANDOFF-PICS.md` (no text, modest, no other religions' symbols); #1 must match the rear view's colours and frame. Then `node tools/art-catalog.js` and a catalog row for each.
