# G-E1G The Sky Bridges (rebuild 3.1): gate 2 review brief

You did not build this game. Play it as a boy from the pictures and the video, read the code where you need to, and score it.

Read first (only these): docs/games/PROMPTS.md Part 2d (rules D1-D10) and GATE 2 / GATE 5; docs/games/TASTE.md; docs/games/designs/G-E1G-v31.md; docs/games/designs/G-E1G-art-orders.md.
The game: src/GameSkyUI.html (world code is the part after the "world" header). The core it plugs into: src/GameCoreUI.html.
Pictures and video: PICS_DIR (cb-* = Chromebook 1366x768, ph-* = phone 390x844; *-grey = greyscale/blur copy for D7; 6finale = Great Gap finale; 8monkey = after 5 minutes of random tapping; *.webm = video of a Chromebook run). The test browser draws 3D in software at ~10 fps, so motion in the video is slower and jerkier than on a real Chromebook; judge timing from the code (the swing, holds and freezes are in tick(), impact(), answered()).
Stand-ins: art and sounds on the orders page are not here yet; judge whether the stand-ins are good enough to show and whether the finished art would close the gap.

Score with both gate-5 briefs, then the 3.1 additions:
1. THE ART DIRECTOR: "You are the art director of the best game studio in the world. Find every flaw: jagged or flickering edges, blur, clipping, popping, seams, cut-off text, filler with no meaning, anything tacky, cheap or babyish, anything that does not match the approved pictures. Score the look 1-5, where 5 is breathtaking and flawless."
2. THE PLAYER AND TEACHER (only what a 30-second sample can show): the skill IS the mechanic (D1 broccoli test); feel (D2/D3: tap to motion, landing weight, miss feedback); excitement; a struggling Grade 2 can play within 20 seconds without reading; every answer correct (any wrong answer = 1); readability at a glance (D7, use the grey pictures).
3. Fun and feel (3.1): "Would a 10-year-old choose this over free time?" Name the first moment he would stop, and what looks cheaper than the best game he plays at home. "Good for an educational game" is a fail.

Give a 5 only if you cannot name one flaw; otherwise give 4 and name the flaw. For every score under 5 say exactly what to change (file, function, what). Reply with a score table and a numbered fix list, most important first. Do not edit any file.

## Round 2 (2026-12-14)
Round 1 failed (look 2, flat 1, feel 2, excitement 2, fun 2; correctness 5); the fixes are listed in HANDOFF.md ("Gate-2 review round 1"). You are a NEW reviewer: judge what is there now, not the old list.
Out of scope for gate 2 (they are gate 3, already planned in HANDOFF.md NEXT 2): the lesson handoff, first-round teaching, server level order and rung tags. Core screens shared by every game (the question card, the miss card's strike, the end card's star line) are noted as OPEN; mention them only if a boy would be hurt.

## Round 3 (2026-12-14)
New pictures: scratchpad sky/look12 (cb = Chromebook 1366x768, ph = phone; normal = 3D, calm = flat painted version; A2 doubles, A6 all facts; 1question, 2land, 2settle, 3next, 4short, 5long, 6finale, 7end, 0map, -1grey = greyscale copy) plus the video (.webm).
Changed since round 2: long misses prop up past the far cliff and stay until the next question; red glow on the wrong part; ghost of the right beam; phone framing in the free band between card and keys; the chain pulls back every 5 stones; guide follows the boy; light wood planks; mill (sails spin on a landing) and well landmarks; rope glow at 5 in a row; islands grow in; calm (flat) version rebuilt with scrolling chain, props, tilted misses and its own finale crossing; the typed number on the miss card is struck diagonally. Draw calls 239/250.
Ship rule after this round: every score >= 4 and correctness 5 ships, with OPEN items listed. Be as harsh as before.

## Round 4 (2026-12-14)
Round 3 FAILED (look 4, flat 3, D1 4, feel 3, excitement 3, Grade 2 4, correct 5, D7 3, fun 2). New pictures: scratchpad sky/look13 (A6, A2; normal + calm) and look14 (A6 normal, after the banner fix).
Changed: the miss camera moves in so the gap fills the free area; the Chromebook frame clears the keys; every 5 in a row the camera swoops low along the new bridge, a louder stone plays and a painted villager (new art) walks across it; in the finale the four villagers cross the Great Gap; a wrong sum keeps the blue first number so he sees which gold part is off; the long miss stays at 85%; piers are slimmer, in painted cliff rock with a blue-and-gold banner; the island undersides wear the new painted cliff rock and the planks the painted lacquer; a painted cloud sea; flat: the rainbow behind the cast, the wrong piece outlined and hatched, his wrong beam blue and gold; core: the typed number on a miss is big (1.6x) and readable, and the star line matches the round ("18 of 20"). The "0.5 seconds a fact" chip in the finale is the harness answering instantly (a boy cannot be that fast).

## Round 5 (2026-12-14)
Round 4 FAILED (look 3, flat 3, D1 3, feel 3, excitement 3, Grade 2 4, correct 3 (the capped long beam turned all blue), D7 3, fun 2). New pictures: scratchpad sky/look16 (A6, A2; normal + calm).
Changed: a long miss now shows its true length in blue then gold up to twice the gap (past that it is clipped, keeping its colours, and fades), and props up steeply into the air; the miss camera frames the whole beam; the swing is slower (0.5 s, a visible arc); thicker, brighter planks; the camera leans in on a right landing; background islands moved below the band between the cliffs, less haze, no grey boulders; pier caps and bands in painted cliff rock; the finale camera comes down to bridge level and the villagers are bigger; the flat finale has the four villagers crossing; the flat missing piece is gold with a light outline; a world surprise about every 15 s (a villager crosses the bridge he just built, a flock flies past, the mill turns).

## Round 6 (2026-12-14)
Round 5 FAILED (look 3, flat 3, D1 4, feel 3, excitement 3, Grade 2 4, correct 3 (flat missing piece always gold), D7 3, fun 2). New pictures: scratchpad sky/look18 (A6, A2; normal + calm).
Changed: the flat missing (or extra) piece is drawn plank by plank in the colour the card names (blue before the first number, gold after) inside a red frame; the 3D right-beam ghost is lifted above the gap and faint, so a short miss never looks finished; the glow is a solid red piece from 300 ms; a right answer holds 1.6 s with the lit bridge before the next fact; phone framing keeps both cliff edges; a long miss sticks up about 25 degrees; piers end at the cloud line; the swing starts lower so its arc stays under the card; no grey peaks or boulders (lamps instead); every sixth gap is windy: the far island bobs while he thinks. The finale is still capped at 2 s by the shared core (OPEN, core).

## Round 7 (2026-12-14)
Round 6 FAILED (look 4, flat 3, D1 4, feel 3, excitement 3, Grade 2 4, correct 4, D7 3, fun 3). New pictures: scratchpad sky/look19 (A2, A6; normal, calm, slow; both sizes) and sky/look20 (A2 normal, the long miss after its last fix).
Changed: the 3D missing piece is now planks in the card's colours inside a red frame (no solid glow), and a long miss's extra planks get the same frame; a long miss rises less (at most about 17 degrees) and the camera sits lower, so its tail stays under the card; a short beam tips down about 20 degrees and slips into the gorge; the right answer's payoff runs 1.5 s before the next gap; the flat right answer holds 1.6 s with a light wave along the bridge and dust where it lands; the flat long miss uses the same length cap as 3D (twice the gap); drawn rails (posts and a wooden rail) in the flat version; a bigger flat rainbow and villagers spaced apart in the flat finale; every right answer in a row rings the stone a little higher and the boy hops; the first swoop comes at 3 in a row (then every 5); the flat ground sits lower on a phone.
You are a NEW reviewer: judge what is there now.

## Round 8 (2026-12-14)
Round 7 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 4, fun 3). New pictures: scratchpad sky/look22 (full run, both sizes, normal/calm/slow) and sky/look23 (A2 normal, after the last phone-framing fix: these replace look22's A2 normal pictures).
Changed:
- The painted boy and Reb Ezra (art order 8) replace the blocky figures in 3D and flat; the waterfall (art order 9) pours off the market island.
- THE GOAL: the market island with a lit beacon and its waterfall waits on the horizon from the first fact and glides closer after every beam (flat: a small island with a glow above the pad).
- FLOW: three quick right answers in a row (each under 3 s) start a rush: wind streaks, a whoosh, a faster run, a shorter wait.
- The ramp: from stone 12, every third gap is windy; a new best streak above 5 earns the swoop and a villager.
- Misses: no ghost bridge; a long miss fades the far island's landmark, rises less and sits under the card; in the flat version the gap and islands shrink so the whole extra piece fits left of the pad (inside the phone); a short beam slips further down into the gorge.
- Phone framing keeps the boy in view; piers reach down into the cloud sea; the flat rainbow sits on the bridge line; solid plank colours.
You are a NEW reviewer: judge what is there now.

## Round 9 (2026-12-14)
Round 8 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 4, fun 3). New pictures: scratchpad sky/look25 (full run, both sizes, normal/calm/slow) and sky/look26 (A2 normal after the phone-finale fix: ph-normal-6finale replaces look25's).
Changed since round 8: the phone camera bug is fixed (miss/landing framing now runs); on a long miss the far landmark steps out of the way (no see-through ghost) and the beam rests on the far rim with its extra planks lying over the far island, framed; the swing starts lower so its arc stays under the card; the goal is placed for a phone too; the pier is a tapered round rock column; the planks show their lacquer grain (less glow at rest); a rush starts with a swoop; the painted Reb Ezra and boy on the map and story card; painted pine cut-outs replace the faceted pine models (and cut draw calls to ~215); the flat sky is softened to the 3D blue and flat islands are uneven rocks; reduced motion now holds the world's result up to 0.9 s so a calm player sees his bridge land (core); the phone finale sits lower.
Known and not in this round: a first-gap wordless demonstration; flat finale villager scale.
You are a NEW reviewer: judge what is there now.

## Round 10 (2026-12-14)
Round 9 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look28 (full run, both sizes, normal/calm/slow); sky/look27 is the same 3D code before the flat changes.
Changed since round 9: the phone miss camera is centred and pulled back so the boy and the whole miss fit; the red wire frame is gone: missing planks pulse in the card's colours over a soft orange glow, and on a long miss the extra planks themselves glow red-orange inside the beam; a long beam lands heavier than a short one; the middle-depth floating rocks sit lower so none reads as a stepping stone in the gap; a wordless first-gap demonstration (the first gap of his first round, once per device: a faint short beam swings, falls short and slips into the gorge before he answers; not caught in the pictures, read `demo()` in src/GameSkyUI.html); flat planks have wood grain and a side face, and the flat miss has a rounded glow instead of a red box.
Known and not in this round: flat finale market houses (no flat house picture in the library yet); a building beat in the round; surprises about his own bridges.
You are a NEW reviewer: judge what is there now.

## Round 11 (2026-12-14)
Round 10 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look31 (full run, both sizes, normal/calm/slow; all 3D changes) and sky/look32 (Chromebook only, after the flat glow was moved behind the missing planks: use its cb-calm-* in place of look31's).
Changed since round 10 (every item of its fix list):
1. THE STORM: layered dark clouds with rain creep up behind him while a gap is open (0.25 units/s, never closer than 3 units); a right beam pushes it back 1.5 (3 in a rush); when it is close, lightning and low thunder; the finale blows it away. Not drawn in calm/flat.
2. Background islands sit lower and further back, and any that lines up with the gap at bridge height on screen is hidden each frame.
3. Extra planks of a long miss are dark red (#9a2414) with a dark red glow and sit a little loose (small random turn).
4. beam() slab mode keeps the real plank index and splits a slab at the right length, so the extra keeps its marking.
5. Gold planks at rest keep more light (match the card gold).
6. The demo shows for every boy who has never played the game (per boy, from the game's state, not per device): a faint short beam falls, then a faint right-length beam lands, clicks and fades.
7. Every right landing: a 0.05 s freeze, a 0.12 s squash of the beam, and a bigger kick.
8. Pier caps are round rock (no square log caps, no band).
9. Chromebook: the goal is kept in the clear column between the card and the keys.
10. Flat: every island its own outline; the missing piece has a soft orange glow behind it and no outline; smaller lamp glow on the phone finale.
11. A heel-toe rock while the boy runs and the villagers walk; walk-cycle frames are ordered (art order 10).
12. The phone question frames the gap closer.
Known and not in this round: walk-cycle art and the flat market house (ordered 2026-12-14, art orders 10 and 11); the storm is 3D only.
You are a NEW reviewer: judge what is there now.

## Round 12 (2026-12-14)
Round 11 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 4 (flat long miss drew gold past the second number), D7 3, fun 3). New pictures: scratchpad sky/look33 (full run, both sizes, normal/calm/slow). After look33 the loose rock ledges under the islands and the turned rock seam were taken out (the three underside shapes stay); ignore those two in the pictures.
Changed since round 11: every plank past the right length is dark red in both versions and nothing is gold past the second number (parts()); the demo's ghost beams are plain wood slabs with no plank lines (nothing to count); the storm starts closer (6), creeps at 0.4/s, a right beam pushes it back 1 (2 in a rush), and it always peeks in at the screen's left edge on both sizes, taking more of the screen as it nears; the boy shivers when it is right behind him; THE SURGE at bridge 10 (thunder, the storm lunges, the next 3 gaps sway, the banner "The storm is coming! Build fast!"); three island underside shapes; background islands are also hidden behind the bridges already built; darker blue and lighter gold planks for grey contrast; no dashed outline on the flat missing piece; the phone goal sits higher and further back.
Known and not in this round: the flat finale market and walk cycles (art orders 10 and 11); a painted storm-cloud bank (stand-in: layered cloud sprites).
You are a NEW reviewer: judge what is there now.

## Round 13 (2026-12-14)
Round 12 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look34 (full run, both sizes, normal/calm/slow).
Changed since round 12: THE STORM HAS A STAKE: as it nears, the sun and the goal's beacon dim; at its closest, rain falls on the boy; every right beam tears it back (puffs fly off to the left, the beacon flares); the surge at bridge 10 lunges the bank on screen and darkens the light for 1.5 s. Storm look: lit tops on the upper clouds, harder slanted rain. Phone: both rims stay in view (centred framing, wider margin). Demo: the ghost is warm lit wood, hidden until it swings, and the boy leans toward the gap while it plays. A long miss lands with a heavier thunk. The finale pier has a grass top. Flat: a storm at the left with rain, island outlines vary much more, the flat finale lands on the market island picture.
Known and not in this round: painted storm bank and painted pine (art order 12), walk cycles and flat house (orders 10, 11) — all ordered 2026-12-14; a short miss still hangs tipped at the rim (by design: the missing piece glows against the far rim).
You are a NEW reviewer: judge what is there now.

## Round 14 (2026-12-14)
Round 13 FAILED (look 3, flat 2, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look36 (full run, both sizes, normal/calm/slow; look35 is the run before the last three fixes).
Changed since round 13 (its fix list):
1. Flat finale: one island under the rainbow (no stacked picture), with pines and lamps; the floating lamp glows are gone.
2. Flat long miss: his beam stays whole (no fade, no tilt) and the faint right beam on top of it is gone.
3. Grey contrast: extra planks are a lighter red (#d9472b) in both versions; missing planks are stronger (opacity 0.9 in 3D, dark 1.5-px edges in flat).
4. A short miss: after a beat the beam falls away into the gorge with a soft whoosh; only the glowing missing piece is left.
5. Storm: a miss lets it roll 1 closer with a lightning flash.
6. The demo's ghost slab is warmer wood (#c98a4a, warm glow).
7. Finale villagers walk 1.8 apart.
8. Phone: the cloud sea sits lower in the gorge. Chromebook: the goal is lifted clear of the far island's trees and houses.
Known and not in this round: the speed badge ("0.0 seconds a fact" in the scripted run, where answers are instant) is the core's; painted storm bank, painted pine, walk cycles and the flat house are ordered (art orders 10-12).
You are a NEW reviewer: judge what is there now.

## Round 15 (2026-12-14)
Round 14 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look38 (full run, both sizes, normal/calm/slow).
Changed since round 14 (its fix list):
1. missMark(): the missing planks are hollow: a see-through fill (opacity 0.3) with bright orange edges that pulse, so they never read as real planks.
2. demo(): only the short swing that falls away; no slab is left standing.
3. Flat finale rainbow: one soft gradient band with blurred edges, low alpha.
4. The cloud sea far below is tinted sky-blue, so the gorge falls away into distance.
5. pier(): a short rock spur that tapers to a point (no 40-unit trunk).
6. A miss darkens the light for 0.7 s and rolls the storm bank in on screen, with a flash.
7. The hint for a zero part reads "6 and nothing more make 6".
8. New (rule 9, the world changes): from bridge 12 the light warms toward a golden evening over the Great Gap (sun colour, fog, sky tint). It eases in over about a second, so the scripted run may show only part of it.
Not done from round 14's list: shrinking the core's card during the swing (shared core screen), variety events every 15 s, flat props per island. Painted storm bank, pine, walk cycles and the flat house are ordered (art orders 10-12).
You are a NEW reviewer: judge what is there now.

## Round 16 (2026-12-14)
Round 15 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look40 (full run, both sizes, normal/calm/slow).
Changed since round 15:
1. Flat missing planks are hollow (a faint fill, pulsing 2.5-px orange edges), the same as 3D.
2. Hint: a zero first part reads "5 gold and nothing more make 5".
3. pier(): no banner.
4. THE DAY MOVES ON (fixed; it did not show before): a warm evening veil rises from the horizon over the painted sky from bridge 12, the sun warms and the cloud sea catches the light; fully golden by the Great Gap.
5. THE COUNT: the beam grows plank by plank off the cart as it swings, a rising tick for each (the number he typed becomes planks he sees and hears).
Not done: the core's card and keypad layout on the phone (shared by every game), variety events every 15 s, flat props per island. Painted storm bank, pine, walk cycles and the flat house are ordered (art orders 10-12).
You are a NEW reviewer: judge what is there now.

## Round 17 (2026-12-14)
Round 16 FAILED (look 3, flat 3, D1 4, feel 4, excitement 3, Grade 2 4, correct 5, D7 3, fun 3). New pictures: scratchpad sky/look42 (full run, both sizes, normal/calm/slow). The one page error in its cb-normal log (a later beat reading a gap that was already replaced) is fixed after look42; a re-run of cb normal A2+A6 (sky/probe5) has no page errors.
Changed since round 16:
1. The evening reaches the flat version too (a warm gradient from bridge 12, golden at the finale, no motion so calm gets it); the 3D veil is lighter and rosier.
2. The end line no longer names a market the flat version does not draw.
3. Island settings in turn (houses, the mill, the well, a stone gate, lamps), never the same twice in a row.
4. THE COUNT is countable: about 50 ms a plank (at most 0.75 s), one tick each, and the swing, landing, run and next gap all wait for the last plank.
Not done: the core's phone layout, events every 15 s beyond the settings, the core's speed chip at 0.0. Art orders 10-12 not back yet.
You are a NEW reviewer: judge what is there now.
