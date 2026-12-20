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

## Step 3 (REV1 fixes, 2026-12-20)
- REV1 scores (m5-rev1-*.json): Market 4,3,3,4,3,4,4,4,4,3; Bakery 4,3,3,2,3,4,3,4,4,4. One wrong answer (B1 order 8 text), fixed.
- Bakery: 9 orders a morning: own orders, 2 review orders from the level before (B1 none), and the last order is the shul's kiddush in 2 parts (red ticket, "part k of 2"; the order counts once). Tzvi hops on right, droops on wrong. Stars: 3 at 9 first-try. Flip trick never mirrors; phone toss sits below the order. bakery.js 0 fails (updated for 9).
- Market (committed after its test run): walker crosses the street on each right errand; big wagon picture; keypad answers (count, diff, ruler, time read, graph); build-the-sign; Level 2 shops m2-shapes, m2-clock, m2-coins, m2-change, m2-inch, m2-cm, m2-graph (half.js, program.json, mk.py); boss streets k1-final, m2-final; cubes end to end; no rush banner over the question.
- Bakery graphics stays 2 until GAME7-BAKERY.md pictures arrive (HOS QUESTION: image account address; not found in this mailbox).

## Step 4 (REV2, 2026-12-20)
- REV2 (fresh agent; docs/v2-gallery/reviews/m5-rev2-*.json): Market 4,3,3,4,3,4,4,4,4,4; Bakery 4,3,3,2,4,4,3,4,4,4. All math right; word slips listed.
- Fixed from REV2: "1 bananas"; quarter How-to sets (qpay, qcount); Level 2 sign names How (sname2); "in all" How (graphall); change counted UP from the price (countUp); Bakery kiddush = one shul order in 2 parts (KD items at the end of each level's items, l.kid; never ordinary/review orders); "Order N of 9"; end-card stars were only shot mid-animation (tests wait 1.3 s); customer walks behind the buttons; lighter haze.
- Added: Bakery full-size Tzvi Hirsch at the counter (new art bk-tzvi-stand, cut from core-c45-cast-tzvi, catalog row) hops/droops with every order; one rush order each morning (order 3-5) with a golden box on the Sent shelf. Market: the street pans with each errand (not clock shop/boss); tricks also play on the big Shmuli-and-wagon; boss streets: own line from Shmuli, night falls, the tower's hands creep toward four.
- New Market shop m2-cap (g2-math/cap1, M1's ask, LANES M5-ANS-M1): MKT.CAP.L03, kinds jug (keypad), jugfill (pour bottles/pitchers), jugmore, heavy. half.js + program.json + mk.py.

## Step 5 (REV3, 2026-12-20)
- REV3 (fresh agent; m5-rev3-*.json): Market 4,3,4,4,4,4,4,4,4,4; Bakery 4,3,4,2,4,4,4,4,4,4. Bakery math all right (100 items by hand).
- Fixed: heavy errand now 3 choices (+cups/liters; G0b); Level 2 sign help picked by a g2 tag; jug miss "Add 2 for each pint"; milk stall words; "3 cups" line; Bakery "yeshiva lunch" (no early kiddush); B1 kiddush is a pie; top bar 9 slots; payoff/end star shots wait for the pop-in animation (not a game bug).
- Second Tzvi removed: the bakery paintings already show him; the cut-out stands only out front (B3C). Payoff and end card: the painted Shabbos table with two kugel pans (core-math-frac0405-today) instead of the challah photo.
- Suspense: Market boss streets have their own sunset opening (2 scenes), dusk starts at 0.3 and falls to night, a miss rolls the wagon back TWO shops. Bakery: new last level B4 "The Erev Shabbos rush" (BAKE.FINAL.L4, lesson g3-math/frac3d): the gabbai's list mixes 12 orders of every Grade 2-3 kind, rush from the first order, boss music, its own kiddush (cut fourths, box 3 fourths).

## Step 6 (UPGRADE 2026-12-20: F1 ingredient 11, F2 pairs)
- Fresh F1/F2 review: docs/v2-gallery/reviews/m5-f1f2.json (pairs, ingredient 11 a-f, words flags).
- Send-back (both games): the same kind missed twice opens "Let us learn it again" and posts {type:'half-teach'} to the lesson (the full lesson re-teach is shared F4, not ours).
- Pairs fixed: k-long lays cubes (units 3-8 at errands 3,6,8) and has 3 tricks; between on one shelf only; c-graph: he MAKES the picture graph (graph q:'set', taps the top picture); m2-graph: 4 bars 1-9, totals of two and of all, a picture graph first; m2-cap: cups up to 5 and a "The same" choice, heavy = "Which one do we weigh in pounds?" with the lesson's things (pin, leaf, apple, keys / dog, chair, pony, hay); quart->pint 1-4; m2-change by 5 15-90; rulers: trap start 1-4, difference at most 9, inch shop ends with a difference. Bakery: no share orders in B2 (cut halves, box fourths), B3E/B3/B3B numbers match.
- Mixed review: Market errands 3 and 7 come from the shop before (Bakery already mixes 2). Bakery cmp has the bell too (3 choices).
- Words: miss and help lines rewritten plainly (jumps between marks, "Red is 9. Blue is 4. Take 4 away from 9.", "The long hand tells the minutes", no "gabbai", "Not this order. Look again.", B3C miss shows the count).
- MISTAKES 7c: shape names: the longest word is no longer a give-away. game-mistakes: market and bakery clean. bakery.js 0 fails (b11).

## Step 7 (REV4, 2026-12-20)
- REV4 (fresh; m5-rev4.json): no wrong answers (5,440 Market errands, 113 Bakery orders). Market 4,4,3,2,4,4,4,4,4,4 feel 4, ing11 4,4,4,3,3,4; Bakery 4,4,3,2,4,4,4,4,4,4 feel 4, ing11 4,3,3,3,4,4. Pairs all 4-5 except g0-math/long 3.
- Fixed after REV4: k-long asks for the shortest again (k=4); every words flag (cmp whys "Both take 1 piece", HOW.same, sname, diff/rdiff, gap line, rcut jumps); pan miss gives the reason; B1 last "big" -> box 2 quarters; B3B 3/3 -> 1/2 = 3/6; qcount never quarters only. market.js 0 fails (s13, before these small fixes), bakery.js 0 fails (b12, after).

## Next (exact)
0. Market e: one story errand per ordinary shop at k=6 (e.g. "Shul starts at 4:30. Set the clock.", "Eli has 35¢. A plum is 20¢. How much is left?").
1. d (both): key the send-back by the mistake (hour/half swap, quarter counted as a dime, ends not lined up, ruler read from 0, cut off-centre, wrong top/bottom), not the kind. The lesson host listener for half-teach is shared F4 (not ours).
2. Bakery b: the remaining "big" orders get a third choice (the same) or shade first.
3. Graphics: pictures ORDERED 2026-12-20 by email to the image account (address from the HoS in chat; never written here): GAME7-BAKERY lines 1-10 and GAME8-MARKET lines 9-11 (clock face, ruler, sign wood). When they arrive in the Tashbar Art Inbox: check each against its line, put it in art/ with a catalog row, swap it in for the code-drawn piece, look at both sizes.
4. Fresh REV5; then new levels (Bakery dec3...; Market Grade 3).
