Picture order KRIAH-HEART-1: Kriyah Kingdom, the secret places (10 pictures)
Status: ARRIVED, 10 of 10 IN (checked, in art/pics/). Before: 3 of 10 IN (fortress 15:37, fortress2 16:36, letters3 19:40; checked, in art/). Written 2026-12-17 by seat HEART (session_015qUdtmsx7hC5pysDhe8XRX). SENT 2026-12-17 13:45 UTC by ROOMS-ART (session_018i8rBuEXdwz9rsSEfYnjD8) from the 1k account to the HoS image account (Gmail thread 1a28436e269f16e9; the ROOMS-1 thread is on the 14 account, so a new thread), asking that each be made after its KRIAH-ROOMS-1 GLORY room. Earlier note: **FOR ROOMS-ART:** please send it with your next batch, in the same Gmail thread as KRIAH-ROOMS-1, after that order's rooms (each picture here is an edit of that room's GLORY picture, so it can only be made once the room exists).
Plan: docs/kriah/WORLD-PLAN.md section 4, item 6 (on branch claude/kriyah-board): "Surprises he earns by reading: after a land, a secret door opens in that land's room to a small hidden place (a balcony, a treasure niche) ... Always earned, never paid for, never random to get."

Why: when a boy passes a whole land, its room glows (GLORY, KRIAH-ROOMS-1). The next time he walks in, something new is there: a door in the wall that was not there before stands open onto a small hidden place made for him. It tells him "you earned this by reading", with no words.

Library check (art/CATALOG.md, 2026-12-17): no secret places, hidden doors or niches in the library; KRIAH-ROOMS-1 (sent) has the rooms in WAITING and GLORY only.

STYLE FOR ALL
- Exactly the style, size and rules of KRIAH-ROOMS-1 (STYLE FOR ALL there): 2048 x 1152 or larger, PNG, the same warm glossy look.
- Each picture is an EDIT of that room's GLORY picture (kk-room-<name>-glory.png): same framing, every object in the same place, every light still glowing. The ONLY change: in one side wall (left or right, never behind or in front of the reading stand, never covering a light), a hidden door now stands open, and through it a small, warm, magical hidden place is seen. The middle of the picture (the stand) stays exactly as it is.
- Never: people or animals (birds only where named); letters, words or numbers in any language; crosses or cross shapes; symbols of other faiths; five-pointed stars; statues of people or animals; anything frightening. Books and seforim show only plain spines. No watermark.

THE PICTURES
1. kk-room-fortress-secret.png (THE LETTER FORTRESS): a stone section of the curved wall beside the hearth has swung inward like a door, showing a tiny round turret room with a window seat full of cushions and a small brass telescope pointing at the hills.
2. kk-room-fortress2-secret.png (THE FORTRESS BRIDGE): a panel in the wall has opened onto a small covered balcony over the moat, with a carved stone rail, flower boxes and the bridge's arches below in evening light.
3. kk-room-letters3-secret.png (THE GOLDEN GATE): a gilded wall panel has opened onto a small treasure niche: a velvet-lined alcove with a carved wooden chest, its lid open, soft gold light rising from inside (no coins with faces, no writing).
4. kk-room-tower-secret.png (THE NEKUDOS TOWER): a curved bookshelf has turned on a pivot, showing a narrow spiral stair going up toward a round skylight full of soft evening light (no star shapes).
5. kk-room-tower2-secret.png (THE TOWER GARDEN): a vine-covered door has opened onto a tiny walled garden with a small fountain, lemon trees in pots and a stone bench, in warm sunset light.
6. kk-room-tower3-secret.png (THE TOWER TOP): a hatch-door in the wall has opened onto a small open lookout high above the clouds, with a brass rail and a wide view of the whole kingdom far below.
7. kk-room-bridge-secret.png (THE BRIDGE OF BEATS): a wooden wall section has swung out onto a tiny boat landing under the bridge: still water, a small wooden rowing boat with a lantern on its bow, tied to a post.
8. kk-room-secrets-secret.png (THE HALL OF SECRETS): one of the little round secret doors in the shelves has opened wide, showing a cozy reading nook inside the wall: a small soft armchair, a lamp and a shelf of plain-spined books.
9. kk-room-siddur-secret.png (THE SIDDUR PALACE): a tall carved wooden panel has opened onto a small quiet room with a window toward the sunrise and a plain wooden bookshelf of seforim with plain spines (no writing, no aron kodesh, no symbols). **For the rebbe to check** (a kodesh room).
10. kk-room-chumash-secret.png (THE CHUMASH HALL): a panel has opened onto a small courtyard under the evening sky with a young fruit tree and a stone well, calm and bright. **For the rebbe to check** (a kodesh room).

CHECK EACH ARRIVAL (seat HEART or ROOMS-ART): against its number here and the picture rules (art rule e and g); the same framing as its GLORY picture (lay one over the other: only the door area may differ); then into `art/` with a catalog row (`node tools/art-catalog.js`) and `tools/site-art.js` (it already copies every `kk-room-*`).
HOW THE GAME USES IT (seat ROOMS-STAGE, `room.js`): when every lesson of the land is passed (`KriahSystem.landGate` or the course's land done) and he walks into that room again, show `-secret` instead of `-glory`; the first time, the guide says `KriahHeart.secret(S, u).line` ("Look! A secret door, just for you!"; null after the first time).
