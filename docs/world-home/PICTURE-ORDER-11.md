# The Royal Road: picture order 11, the grown-up walker and a real school canteen (2026-12-14)

Sent by email to the HoS image account (address not written here) on 2026-12-14. Status: **ARRIVED** 2026-12-14, all 4 checked against the order and the picture rules (men only, no text, no people in the canteen), in `art/` and in use: the man walks for staff and parents (road.js), the canteen line view behind the boys' canteen, the behind-the-counter view behind the crew's register. The canteen views are split in halves (`-1`, `-2`) because a library picture may be at most 1100 wide.
Asked for (HoS 2026-12-14): "if someone puts in a staff code or a parent code ... we should have an adult ... be the one that's walking, not a child" and "the store for the canteen for the boys to order from, and the canteen for the canteen crew should look ... as realistic to a real school ... to a real store as possible, so to teach them skills."

Until 1-2 arrive, no one walks for staff and parents: the camera itself walks the walkway to the wing (`v2/app/royal/road.js`, `boy.visible ... !B.role`).

## A. The grown-up (same realistic animated-film style as the boy Ari, attached; seen from directly behind; each sheet one row of frames, all frames the same size, the man the same size in every frame with his feet on the same line; transparent; no ground, no shadow)
A frum man in his forties: dark suit, white shirt, black hat, short neat beard, walking with calm dignity. Boys and men only; no text.

| # | File name | Size | Prompt |
|---|---|---|---|
| 1 | world-r-adult-walk.png | 2048 x 512 (8 frames of 256 x 512) | Walking calmly forward: one full step cycle in eight frames, arms swinging gently, head up. |
| 2 | world-r-adult-stand.png | 1024 x 512 (4 frames) | Standing calmly: still; a small breath; head turned a little left; head turned a little right. |

## B. A real school canteen (same bright, warm, glossy painted style as the attached food court; no people; no text, letters or prices anywhere: the app writes them)
| # | File name | Size | Prompt |
|---|---|---|---|
| 3 | cn-room-counter.png | 2048 x 1152 | A real school canteen seen by a boy in line: a clean wooden service counter with a glass display case of snacks, a tray rail in front, a big blank dark menu board on the wall above (empty, no writing), shelves of drinks in a cooler with plain unlabelled bottles, warm lights. Realistic, like a real school store. |
| 4 | cn-room-register.png | 2048 x 1152 | The same canteen seen from behind the counter, where the crew works: the counter top with a modern touch-screen cash register (blank screen), a receipt printer, a card reader, a cash drawer, a ticket rail with blank order slips, a stack of paper bags, the display case from the back. Realistic. |

When they arrive: check each against this order and the picture rules, put them in `art/` (originals, app files, catalog rows), swap 1-2 into `road.js` (staff and parent walk) and 3-4 into the Canteen (`TOOLS.canteenKid` and `TOOLS.counter` in `v2/app/index.html`).
