Picture order KRIAH-WALK-1: Kriyah Kingdom, the people who walk in the kingdom (22 pictures)
Asked for (HoS 2026-12-16): "making it more immersive to the point that there's just other people walking in and walking around. It's much more like similar to the Royal Road."
Status: sent 2026-12-16 (Gmail thread 1a2805f3fadbe95a) to the HoS image account (same address as KRIAH-GATE-1, not written here), with the two walkers and kk-general-sheet attached.
Guards re-send ARRIVED 2026-12-16 22:19 UTC, in art/ as kk-guard-leftb / kk-guard-rightb (new names; the old kk-guard-left/right stay; the builder swaps them in).

Why: the front door is now a real 3D walk (kriah-site/public/world.js). Boys and fathers already walk up the road with him, wait at the gate and
walk into the courtyard, but we only have two walkers, both seen from behind (the Royal Road's Ari and the man in the hat, attached).
So nobody can walk toward him or across his path, and everyone looks the same. These sheets give the kingdom many different people
who walk in every direction, stand and talk, and two guards at the gate.

HOW TO MAKE THEM
- Same realistic animated-film style as the two attached walkers (world-r-ari-walk.png, world-r-adult-walk.png). Attach them to every item.
- Each sheet is ONE ROW of frames, every frame the same size, the person the same size in every frame, feet on the same bottom line.
- Transparent PNG. If the tool cannot do transparent, a flat pure bright green background (#00FF00), and no green in the person.
- No ground, no shadow, no writing of any kind, no symbols of other faiths, no weapons.
- Boys and men only; modest, frum, Jewish: kippah or hat, tzitzis where it fits, neat and happy.
- The same person must look exactly the same in all of his sheets (make his "front" sheet first, then attach it to his other sheets).

THE PEOPLE (5 people x 4 sheets)
A. Shmuli, a boy of 7: navy kippah, light blue shirt, tzitzis showing, dark pants, small backpack.
B. Dovi, a boy of 11: black velvet kippah, white shirt, navy sweater, dark pants, holding a small siddur.
C. A father of about 40: black hat, dark suit, short brown beard (different from the attached man: a little rounder, glasses).
D. A rebbe of about 60: black hat, long dark coat, full white beard, kind smile, holding a sefer under his arm.
E. Yitzy, a boy of 9: knitted kippah, white polo shirt, dark pants, red sneakers.

For each person (replace X with a, b, c, d, e):
| # | File name | Size | Prompt |
|---|---|---|---|
| 1-5 | kk-walk-X-front.png | 2048 x 512 (8 frames of 256 x 512) | Walking toward us, seen from the front: one full step cycle in eight frames, arms swinging gently, happy face. |
| 6-10 | kk-walk-X-back.png | 2048 x 512 (8 frames) | Walking away from us, seen from directly behind: one full step cycle in eight frames. |
| 11-15 | kk-walk-X-side.png | 2048 x 512 (8 frames) | Walking from left to right, seen from the side: one full step cycle in eight frames. (We mirror it for right to left.) |
| 16-20 | kk-walk-X-talk.png | 1024 x 512 (4 frames of 256 x 512) | Standing, turned three-quarters toward us, talking with a friend: mouth open, a hand gesture, a nod, a smile. |

THE GATE GUARDS
| # | File name | Size | Prompt |
|---|---|---|---|
| 21 | kk-guard-left.png | 1024 x 512 (4 frames) | A royal gate guard of the Kriyah Kingdom, a young man in the same red-and-gold uniform as the General (attach kk-general-sheet.png), a tall blue banner on a gold pole in his right hand (no weapon), standing proudly facing us; frames: still, a breath, a small nod, a smile. |
| 22 | kk-guard-right.png | 1024 x 512 (4 frames) | The same guard's twin, the banner in his left hand, for the other side of the gate. |

When they arrive: check each against this order and the picture rules, put them in art/ (originals, app files cut in halves if wider than 1100, catalog rows),
and add them to world.js: SHEET gets the new people; walkers coming toward him use the front sheet, crossing walkers the side sheet, a few pairs stand and talk
near the fountain, and the two guards stand at the gate.
