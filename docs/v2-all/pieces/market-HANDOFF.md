# GAME8 Market Street — HANDOFF

## 2026-12-18, session_01T4M7XpjQpivZFWitVuFTd3 (seat claimed 05:5x UTC; rules read at ed4f13be1)
Done: the lesson list (program.json: K long, where; L1 clock, coins, meas, shp, graph; L2 time1, money1, money2, len1, len2, geo1, data1;
L3 time3, meas3a, per3, unit3, geo3; L4 ang5, shp5, unit5, area5, plot5, grid5; L6-8 stat7, area7, circ8, geo8 and the planned ones;
not mine: half = GAME7, vol6/cgrid6/conv6 = Builders' Yard, scale8 = Sky Bridges); the design `market.md`; the picture order
`docs/art-orders/GAME8-MARKET.md` (8 lines, sent 2026-12-18).
Next (exact): build street 1 on the shared kit in `v2/app/games/market/` from library pictures: levels K long, L1 clock, L1 coins first
(then K where, L1 meas, shp, graph), a bank with a judge (MARKETBANK, like TOWERBANK), a test `v2/tests/market.js`, HALF.map lines.
Waits on: the picture order being sent (the image account's address is not in this repository; HOS QUESTION if no session has it:
"May I have the image account's address for GAME8's order?").

## 2026-12-18 06:20 UTC: street 1 plays (3 shops)
Done: `v2/app/games/market/` (index, bank.js MARKETBANK with THE JUDGE, game.js, market.css) on the shared kit: title, opening (3 library
paintings), run of 8 errands, the road of 8 lamps with Eli's wagon, the last 3 "before the clock strikes" (boss music, dusk), payoff
(street, Shmuli and Eli), end card, Back to the lesson (half-done). Shops: K ribbon shop (g0-math/long), L1 tower clock (g1-math/clock:
he points both hands and rings the bell; the painted tower clock shows the same time), L1 fruit stall (g1-math/coins: pay with dimes,
nickels, pennies into the tray; count Eli's coins). Miss (RULES 20): the wagon rolls back one shop, its lamp goes out, a new errand of the
same kind; RULES 15: ribbons slide to line up and the right one glows / the right hands glow / the right time or total glows and the coins
count up. Stars count misses (0 = 3 stars). HALF.map: 3 lines; program.json game for the 3 lessons; mk.py knows 'market street'.
Test: `node v2/tests/market.js` (bank: 400 errands a shop, exactly one right; page: 3 full runs at 1366 with 2 misses, 3 starts at 390):
0 fails. Looked at every screen at 1366 and 390. Library: Shmuli and Eli cut out of their cards (`mkt-cast-*-cut`, catalog rows).
Next (exact): (1) shops K where (g0-math/where), L1 meas, shp, graph, in that order, each with its errands, judge and test lines;
(2) the street map on the Royal Road ring (RULES 19: reuse v2/app/royal/ring.js; today plain floating picture buttons: a stand-in);
(3) self-score on GREAT-GAMES, then ask GDIR and a review (MARKET-1) in LANES.

## 2026-12-18 07:05 UTC: street 1 has 7 shops, zoom and tricks; MARKET-1 asked for review
Done: shops K fruit shelf (g0-math/where: he puts the pear above/below/beside/between; only the 4 cells next to the apple are open, so
"above" never means a corner), L1 ribbon counter (g1-math/meas: lay cubes end to end to the ribbon's end; how many cubes longer), L1
sign-maker (g1-math/shp: find the sign with N sides or corners, turned and stretched; name it; never "rectangle" beside a square), L1 What
we sold (g1-math/graph: picture graph of apples, pears, bananas: how many, most, fewest, how many more, in all). Street order = lesson
order: K long, K where, L1 clock (12), coins (21), meas (22), shp (23), graph (25). HALF.map 7 lines, program.json games, plan.js.
Zoom and tricks (ZOOM-AND-TRICKS.md): first-try right within 4 s = the next errand comes sooner and Eli's wagon does a trick (hop,
spin, wheelie, flip, zoom; never the same twice in a row; every 4th quick one in a row "Super ..." and the street swoops); streak names
(3 in a row, On a roll, Super shopper); no zoom after a miss or How to do it; no money for speed.
Test `node v2/tests/market.js`: bank 7 shops x 400 errands (exactly one right; put: beside takes both sides), 7 full runs at 1366 with
2 misses each (wagon back one shop, a trick played), 7 starts at 390: 0 fails. Looked at every new screen at 1366 and 390.
Self-score (GREAT-GAMES): 1 story 3, 2 suspense 3, 3 movement 3, 4 graphics 3 (stand-ins below), 5 feel 4, 6 mistakes 4, 7 new 3,
8 progress 3, 9 sound 3, 10 skill 4. Weakest first next: the ring map (8, RULES 19), the order's pictures (4), a clock over the street
that moves toward Shabbos with each errand (2), the cut-outs' poses (3).
Next (exact): while MARKET-1 waits (review gate: no new shops): (1) the street map on the Royal Road ring (RULES 19); (2) send or hand
over the picture order; then fix MARKET-1's notes. After it passes: Level 2 shops (time1, money1, money2, len1, len2, geo1, data1).

## Stand-ins (RULES 17)
- Shmuli and Eli: cut out of the library cast cards (`mkt-cast-shmuli-cut`, `mkt-cast-eli-cut`): one pose each, until order 2, 3.
- The ribbons: code-drawn satin bars until `mkt-ribbon` (order 6). The cubes: code-drawn red squares until `mkt-cube` (order 8).
- The signs (Level 1 shapes): code-drawn wooden polygons (the shape is the math model); the shop fronts (order 5) will frame them.
- The wagon on the road: Eli's face in a circle until `mkt-wagon` (order 1).

## 2026-12-18 07:40 UTC (session_01T4M7XpjQpivZFWitVuFTd3)
Done: the street map now floats on the Royal Road ring (RULES 19, `v2/app/royal/ring.js`): each shop is its library icon on the ring,
the front shop shows its name, level and stars, arrows turn it, a tap on the front shop opens it; plain rows if WebGL fails (`.noring`).
`v2/tests/market.js` checks the map. Looked at 1366 and 390. The picture order was emailed to the HoS image account on 2026-12-18
(subject "Picture order GAME8 Market Street"); pictures will arrive in the Art Inbox. Order file marked "sent".
Next (exact): fix MARKET-1's notes when they come; after it passes, Level 2 shops (time1, money1, money2, len1, len2, geo1, data1);
when order pictures arrive (Art Inbox, issue #1489), swap each stand-in above and add catalog rows by hand (not tools/art-catalog.js).

## 2026-12-18 16:36 UTC (session_018i8rBvUyK3ggNF77eCW9yY): TAKEN OVER (no push since 07:40). Doing MARKET-1's notes: 1 the cart rolls down the street, 2 the Shabbos clock, then graphics when pictures arrive. Someone else re-scores (I wrote MARKET-1's review).
- 16:49 UTC: MARKET-1 note 1 done: Zeidy's wagon is a real cart drawn in code (wooden box, two spoked wheels, handle; Eli rides on top), on a cobbled street with a lamp post at each shop; the wheels turn as it rolls on and turn backward when a miss rolls it back. Note 2 done: the Shabbos clock at the end of the street moves from 2 to 6 o'clock with the errands and glows and swings in the last 3 (never in the clock shop, so it is never a second clock beside the one he reads; it never takes money or time). Note 3 (shop fronts) waits on the picture order. v2/tests/market.js 0 fails; looked at 1366 (clock shop, payoff) and 390 (miss). RE-SCORE asked: MARKET-1-FIX (not REV3: I wrote MARKET-1's review and this fix). Next (exact): when MARKET-1-FIX is back, fix its points; then Level 2 shops (time1, money1, money2, len1, len2, geo1, data1).
- 17:16 UTC: MARKET-1-FIX passed (movement 3, suspense 3). Its notes done in MARKET-1-FIX2 (clock 56 px with a pop and 'N more errands!' tag; parcels drop into the wagon). Next: wait for MARKET-1-FIX2; then Level 2 shops (time1, money1, money2, len1, len2, geo1, data1); note 3 waits on the shop-front picture order.
- 17:34 UTC: MARKET-1-FIX2 PASS (suspense 4, movement 3). Parcels made bigger with a bounce: MARKET-1-FIX3 asks a re-score. Next: Level 2 shops (time1, money1, money2, len1, len2, geo1, data1) once it returns.

## G-MARKET / MKT-REV, 2026-12-22 (session_01GJ5WbA9FXJW8r1h6nzc8Bk; took over from M5, quiet since 12-20)
- **MKT-REV adopted:** COORD-ROUTE-6 `MARKET-REVIEW.patch` (sha256 b321d1d3a8ae), applied as is: an earlier shop (e.g. the clock after Coins) comes back as errands 3 and 7 only if its lesson's check was passed on this device or he has stars there, and its card says "Remember the clock lesson?". Otherwise those errands are today's skill again.
- **Varied, true praise (CHIZUK):** a right answer passes `{ what }` to the shared praise (`WHAT` by errand kind: "the right coins", "the time", "the right ribbon" ...), so the line names what he did and never repeats back to back.
- **Humor:** once a run, halfway (the 4th errand, first try, not a quick-zoom, never on the last street), the wagon hits a bump: a fruit hops out and Eli catches it ("Whoops! Eli caught the apple!", 4 lines in turn). It does not delay the next errand. Calm/reduced motion: words only. Phone: the line sits in the open sky, never on Shmuli's bubble.
- Checks: `node v2/tests/market.js` 0 fails (17 shops, a full run with 2 misses at 1366, 3 errands at 390); looked at the bump at 1366 and 390 (simulated).
- NOT yet: a fresh review (another seat), a person look, real Chromebook.
- Play: https://tashbar-learning-v2--board-att1d7su.web.app/games/market/index.html?skill=MATH.MEAS.L02.03&from=lesson
