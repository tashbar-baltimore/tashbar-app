# The Harbour Pilot (2.0): the decimals game

**Where:** `v2/app/games/harbour/` (index.html, game.js, bank.js, help.js, harbour.css). Test: `v2/tests/harbour.js`; `game-mistakes.js harbour`.

**Why this game fits the decimals lessons.** A decimal is a height. The boy is the lock keeper's pilot: he fills each lock to the exact mark on its gauge (tenths are big marks, hundredths small marks, thousandths the marks in the "up close" glass), and the gate opens only when the water is right. Filling past 0.7 when he was asked for 0.07 floods the lock to a height he can see, so the mistake shows itself. Where a lesson's check is a typed number (adding money, times and share by a decimal, fraction to decimal), he types it on the pad to pay the dock or set the crane, and a pad lock fills when he is right.

**Chapters, one per lesson (each chapter climbs; earlier passed levels come back at locks 4, 8 and 10):**

| Chapter | Lesson | Levels |
|---|---|---|
| c1 The Low Locks | g3-math/dec3 (tenths, hundredths, money) | T1 Tenths, T2 Hundredths, T3 Pay with a point |
| c2 The Scale House | g4-math/dec5 (thousandths, compare) | K1 Thousandths, K2 Higher or lower |
| c3 The Cargo Quay | g4-math/adec5 (add and take away) | Q1 Load the boat (water rises from where it is), Q2 Pay the dock |
| c4 The Crane Docks | g5-math/mdec6 (times a decimal) | C1 Move the point, C2 Crates at a price |
| c5 The Market Quay | g6-math/dec7 (times and share) | M1 Count the places, M2 Share by a decimal |
| c6 The Snow Locks | g6-math/fdp7 (percent, decimal, fraction) | P1 Out of 100, P2 Back and forth (gauge in percent) |
| c7 The Storm Channel | g7-math/dec8 (fraction to decimal) | N1 Top ÷ bottom, N2 Repeats |

**Rules kept:** a run is 12 locks, 10 first-try right to pass; a miss shows his water (or his number) and one why line ("You filled to 0.7. 0.07 is 0 tenths and 7 hundredths: 7 small marks."); the same mistake twice opens the teaching (and posts `half-teach` to the lesson); no timer; money is the stage's preview only (the server pays). Pictures: the G-E1X harbour paintings in `art/pics/game-harbour-*` (catalog rows), the work boat from the Word Tower; the lock walls, water and planks are library textures.

**Picture to order:** a canal work boat cut-out of its own (the Word Tower's boat is used for now).
