# GAME7 The Bakery — HANDOFF

## 2026-12-18, session_01WBvMX3XMUyay7ycvD1dbVJ (seat claimed 05:49 UTC)
Done: the lesson list (program.json: g1 half, g2 frac1, g3 frac3a-e, dec3, g4 dec5, adec5, g6 fdp7, ratio7, pct7 have no game; 11 more say "The Builders' Yard (level to come)": ask seat 2G before taking any of them); the design `bakery.md`; the picture order `docs/art-orders/GAME7-BAKERY.md` (8 lines, to send: the image account's address is on the ART line of the master prompt, not in this repository).
Next (exact): build world 1 on the shared kit in `v2/app/games/bakery/` from library pictures: Level 1 (g1-math/half: cut a round cake in halves and quarters) and Level 2 (g2-math/frac1: fair shares), a bank with a server-side style judge like TOWERBANK, a test `v2/tests/bakery.js`, then HALF.map lines and program.json.
Waits on: the picture order being sent (HOS QUESTION if no session has the address: "May I have the image account's address for GAME7's order?").

## 06:10 UTC: world 1 built (B1 g1-math/half, B2 g2-math/frac1)
Done: `v2/app/games/bakery/` (index.html, bank.js with BAKEBANK.judge, game.js, bakery.css) on the shared kit (GKIT opening, miss, music, payoff); `v2/tests/bakery.js`; HALF.map lines for g1-math/half (MATH.GEO.L02.02) and g2-math/frac1 (BAKE.FRAC.L02: the lesson has no skill code, so the level has the game's own); the game in HALF.games; program.json game text for both; mk.py knows "the bakery".
What the boy does: drags the knife across the pie (through the middle = one cut edge to edge; from the middle out = one cut to the edge; off the middle = a miss); lifts pieces into the box and sends it; hands over the bigger piece of two pies; taps plates to deal rolls (Start over puts them back). A miss costs: crumbs counted, the pie falls, the same order comes back. Last 3 orders of 8 = the big Shabbos orders (music changes).
Checks: `node v2/tests/bakery.js` 0 fails (bank: the judge takes every fair cut at any turn and nothing else; full mornings B1 and B2 at 1366 with misses, first 3 orders at 390). Looked at 1366 and 390: title, opening, cut, box, big, share, miss, How to do it, payoff, end.
Decided: the pie is the math model (as PV.part in the lessons) until the painted top-down pie arrives (order line bake-cake-top); then set PIC.top in game.js. The cheese pizza photo was tried and dropped: it is at an angle, so cut lines would not sit on it.
Next (exact): ask REV4/any reviewer for GAME7-1 (LANES queue row); meanwhile Level 3 (frac3a number-line babka) as B3.
Waits on: picture order (as above); review.

## 06:25 UTC: Level 3 B3 built (g3-math/frac3a, MATH.FRAC.L04.01): the babka line
He slides the knife along a babka over a line from 0 to 1 in equal jumps and taps Cut here; where he cut is judged (within a third of a jump), never snapped. A miss says too short or too long and the same order comes back. `node v2/tests/bakery.js` 0 fails (B1, B2, B3 full mornings at 1366, first 3 orders at 390). Looked at 1366 and 390.
Next (exact): B4 for frac3e (what a fraction means) and frac3b (equal fractions: 1/2 = 2/4, he lifts that part of a tray), then frac3c (wholes), frac3d (compare: slide the bigger part to the front), dec3 (the till). Each: bank lines, game kind if new, test, HALF.map, program.json game text, mk.py.

## 06:27 UTC: Level 3 B3E (frac3e, MATH.FRAC.L04.02) and B3B (frac3b, MATH.FRAC.L04.03) built
B3E Name the part: a long honey cake; he sets how many equal pieces with − and + (the bottom number), then lifts the parts the order means (the top) and sends the box. B3B The same amount: the sold tray shows its part (shaded); his tray is cut in more (or fewer) pieces; he lifts until it covers the same. Level order in the bank follows the lessons: B1, B2, B3E, B3, B3B.
Checks: `node v2/tests/bakery.js` 0 fails (5 levels, 50 orders; every level played at 1366 with misses and at 390). Looked at both new screens at 1366 and 390.
Next (exact): frac3c (wholes: 8/4 = 2, trays of challah) and frac3d (compare: same top or same bottom), then dec3 (the till). Then ZOOM and TRICKS (`docs/v2-all/ZOOM-AND-TRICKS.md`).

## 06:36 UTC: Level 3 B3C (frac3c, MATH.FRAC.L04.04) and B3D (frac3d, MATH.FRAC.L04.05) built
B3C Whole trays: the order is n/d; trays of challah are each cut in d; he taps whole trays and sends the order (8/4 = 2 trays). B3D Which is more?: two kugel pans the same size, each with its share shaded and named; he hands over the bigger (same top or same bottom, never equal).
Checks: `node v2/tests/bakery.js` 0 fails (7 levels, 70 orders, every level played at 1366 with misses and at 390). Looked at both at 1366 and 390.
Next (exact): dec3 (tenths and hundredths, money with a point: the till), then Level 4 dec5/adec5 (the flour scale), Level 6 fdp7/pct7/ratio7. Then ZOOM and TRICKS. Fix whatever GAME7-1 review (1L3) sends back first.

## 13:20 UTC: GAME7-1 fix pass, in progress (review `reviews/game7-1-1l3.json`)
Done (in the code, checked at 1366: `node v2/tests/bakery.js` every level 0 fails there): the order is a small ticket at the top and the work sits over the painted bakery (no full card); hands on the painted wall clock move from 7:00 toward candle lighting with each order, and it glows for the Shabbos orders (the big ticket gets a gold border); steam over the ovens; the family (game-e5-family) walks out with each order; ZOOM (a right first try within 6 s brings the next order sooner, never money) and 6 tricks (Spin, Toss, Flip, Hop, Twirl, Big toss every 4th quick in a row; never the same twice in a row, checked by the test); rotating streak names; the sent orders show as cakes and rolls on the shelf and are kept between visits (map: orders sent, the shop window); B3 mixes 4 "no marks" orders (he makes the equal jumps first) and a morning never has the same kind 3 times in a row; the miss bar no longer covers the order on a phone; "Box both halves" wording fixed.
FIXED 13:31: at 390 a tap on a piece of the two-pies order ("bigger piece", B1/B2) does nothing: elementFromPoint at the piece's centre returns the svg, not the path. Debug script: /tmp scratch dbg.js (not kept). Likely `.bk-half .bk-pie{width:auto;height:100%}` making the svg box and its drawing disagree; fix, run `node v2/tests/bakery.js` (0 fails at both sizes), look at 390, then ask GAME7-1-FIX re-score in LANES.
Waits on: the painted pie and props (order `docs/art-orders/GAME7-BAKERY.md`, not sent: the image account's address is not in this repository). HOS QUESTION: May I have the image account's address for GAME7's picture order?

## 13:31 UTC: GAME7-1 fix pass done, re-score asked (LANES GAME7-1-FIX)
The 390 tap bug: a half piece was one 180-degree arc, and the browser missed taps along its middle line; every piece of a half or more is now two arcs joined off that line (tested on a grid of points). The Shabbos news is said in Tzvi Hirsch's bubble, not a banner (a banner covered the new order's buttons). `node v2/tests/bakery.js`: 15 ok, 0 fails (every level, 1366 with misses and tricks, 390). Looked at 1366 and 390: cut, big, jumps, tray, the first Shabbos order.
Next (exact): fix what the re-score sends back; then dec3 (the till: tenths and hundredths, money with a point), Level 4 dec5/adec5 (the flour scale), Level 6 fdp7/pct7/ratio7.
Waits on: the picture order (HOS QUESTION above) for graphics 2 -> 4.
