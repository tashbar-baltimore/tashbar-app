# Seat M5 — The Bakery and Market Street (HANDOFF)

Seat taken 2026-12-20 by session_01RHWB4AFs5HA836FPH2kbsP (lock `claude/claim-math-M5`). Goal (HoS 2026-12-20): every level of both games meets GREAT-GAMES (every score 4+), game-mistakes.js 0 fails, played at 1366 and 390, every picture from art/, money only from the server.

## Where it stood (from bakery-HANDOFF.md, market-HANDOFF.md, 2026-12-18)
- Bakery: 7 levels (B1, B2, B3E, B3, B3B, B3C, B3D). Last score GAME7-1-FIX REV3: all 4 but graphics 2 (pie, trays, babka drawn in code) and new 3 (B3E, B3B one kind only). Picture order GAME7-BAKERY.md written, never sent.
- Market: 7 shops (K long, K where, L1 clock, coins, meas, shp, graph). Last scores: story 3, suspense 4, movement 4, graphics 3, feel 4, mistakes 4, new 3, progress 3, sound 3, skill 4. The 8 ordered pictures (mkt-wagon, mkt-cube, mkt-ribbon, mkt-shopfronts, poses, evening street, Zeidy's door) ARRIVED 12-18 and are in art/, but the game still uses its code stand-ins.

## Plan (weakest first)
1. Market: swap in the arrived pictures (graphics 3 -> 4).
2. Bakery: B3E and B3B a second kind (new 3 -> 4); send the GAME7 picture order.
3. Market: story, progress, sound, new to 4.
4. Fresh re-score of both; then the missing levels (Bakery dec3, dec5, adec5, fdp7, pct7, ratio7; Market Level 2-4 shops), each to 4+.

## 2026-12-20 step 1 done: Market pictures in; Bakery B3E/B3B second kinds
- Market Street: the code-drawn cart is gone: Eli rides in the painted wagon (mkt-eli-wagon) on the road strip, rolls on with a bounce, rocks back on a miss; parcels are the painted gift (kabc-pic-gift, a hue turn each); Shmuli changes pose (think / cheer on right / oops on a miss); the painted shop front (mkt-shopfronts: fruit, ribbons, sign-maker) stands in the street beside the card and hops with a glint on every right errand (3G's note for a 5); ribbons are mkt-ribbon (hue turns for red/green), cubes mkt-cube, signs are the shape cut from the plank picture game-tex-planks; the Shabbos clock is the painted clock with code hands; the opening shows the cast (Shmuli pulling the wagon, Eli with Zeidy's list at Zeidy's door, Eli in the wagon at the tower: "Be home before the clock strikes Shabbos!"); the payoff is the evening street (mkt-street-evening) with Shmuli pulling the full wagon and cheering; the end card is Zeidy at his door (mkt-zeidy-door). 8 single poses cut from the pose sheets (mkt-shmuli-pull/cheer/oops/think, mkt-eli-wagon/clap/list/point), catalog rows. Nothing in play is drawn in code now but light, hands, numbers and the road strip.
- Bakery: B3E has a second kind 'name' (he writes the box's label: top and bottom with − and +, from the cake shown); B3B has 'same' (two pans: give the bigger share or ring "The same!": 1/2 = 2/4); "The big Shabbos order!" taken out of item text (REV3 note).
- Checks: node v2/tests/market.js 0 fails; node v2/tests/bakery.js 0 fails (B3E played name+tray, B3B equal+same, both sizes); game-mistakes.js market and bakery clean; tools/art-catalog.js --check 0 problems. Looked at 1366 and 390: every Market shop's errand, miss, payoff, end; Bakery name and same at both sizes.
- Self-score now: Market 1 story 4, 2 suspense 4, 3 movement 4, 4 graphics 4, 5 feel 4, 6 mistakes 4, 7 new 3, 8 progress 3, 9 sound 3, 10 skill 4. Bakery: graphics 2 (waits on GAME7 order), new 4, rest 4.
- HOS QUESTION: May I have the image account's address for the Bakery picture order (docs/art-orders/GAME7-BAKERY.md)? It is not in this mailbox.

## Step 2 done (Market 7, 8, 9)
- The tower clock keeps the old time (his clock's start) and swings to his time when he rings the bell (REV3 note). Errand 4 of every street is a Rush errand: gold card, Shmuli's line, a bell; right the first time = a golden parcel in the wagon. Parcels he brings are kept between visits and shown on the street map with the gift picture. The streak climbs in sound (sfx-combo-1..5). Test checks a rush in every full run and shoots it. market.js 0 fails.

## Next (exact)
0. Fresh review (agent that built none of it) of Market (all 7 shops) and Bakery (all 7 levels): docs/v2-gallery/reviews/m5-rev1-market.json and m5-rev1-bakery.json.
1. (was) Market 9 sound: a voice line per shop arrival, streak sounds climbing; 8 progress: the street map shows the wagon's loot and lit windows kept; 7 new: a twist every 2-3 shops (a guest shopper, a rush errand).
2. Fresh re-score (REV) of Market and Bakery B3E/B3B.
3. Then new levels: Bakery dec3, dec5, adec5, fdp7, pct7, ratio7; Market Level 2 shops (time1, money1, money2, len1, len2, geo1, data1).
