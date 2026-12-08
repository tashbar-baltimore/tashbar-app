ROW: G-E1X · WORK BRANCH: claude/work-game-G-E1X-1 · GATE REACHED: 1 PASSED (fresh review 3, 2026-12-03; reviews 1-2 rejected and fixed)

DONE:
- Design page docs/games/designs/G-E1X.md in the master prompt 2.0 shape: rungs in ladder order, rungs left out and why, check-question coverage, 9 scenes, each chapter's new thing to DO, one round second by second, every item kind.
- Server src/GameHarbour.js (469cb9953): 10 levels on 3 rungs (D1-D3 MATH.FRAC.L06.02; K1-K5 MATH.PV.L06.01; I1-I2 MATH.NUM.L07.01), 3,613 items; masters only PV and NUM.
- Tests tests/lib/games.js: every answer re-worked in BigInt millionths, typeable on the pad, page and server agree on all items, no How to do it box says his answer, page test harbourPage (Grade 6 boy, minus and point keys, integer round, decimals, lesson door, no Grade 1).
- Working sketch (flat canvas, NOT the final look) src/GameHarbourUI.html, loaded in src/Photos.js and src/Speed.js; Kingdom region 'harbour' in src/GameKingdom.js; lesson door via register({covers}).
- Playtest of the earlier sketch: 15-36 answers a minute, 60 fps (also CPU 4x slow); pictures at commit 3110a2741 (docs/games/shots-G-E1X).

NEXT:
1. Wait for gate 0 (row G-KIT: the kit and the HoS's look). Gate 2 = one finished 30-second scene (suggest the lock steps, chapter 1) in the chosen look, on the kit.
2. Then the new core inputs (slide the load, fill the gauge, step the boat, count the cents) as their own core pull request; then the chapter mechanics of the design page (water level, crane arm, depth channel), the director's scenes, voice, gate 3-6.

DECIDED:
- Its own game: piloting a boat (water level, load, depth), a harbour town, an Erev Shabbos delivery.
- Moves (gate-1 design): fill to the mark (D1, D2), place buoys on a 0-1 ruler (scene 3), cents in dimes and pennies (D3), slide the load of digits along the place-value arm (K1-K5), step the boat on the depth line (I1, I2); the Storm Crossing boss is typed, like the lesson's check.
- Rungs: FRAC.L06.02, PV.L06.01, NUM.L07.01 in that order. Dropped 2026-12-03 (prompt 2.0): the 2-digit mental math chapter (OPS.L05.03's check is 6-digit column work; facts are The Sky Bridges') and percents (MATH.ALG is a LESSON unit).
- FRAC is evidence only (BOTH unit); PV and NUM master.
- No pull request until gate 5; its first pull request carries "hold" until the HoS says yes (gate 6).

OPEN:
- 2026-12-08 11:55: THE KIT IS LIVE (#1322 merged; Look A, real 3D with painted textures; docs/games/ART-KIT.md). Gate 2 can start now. PLAN (do in this order):
  1. DONE 2026-12-08 12:10: main (with the kit) is merged in; the games page and harbour checks pass.
  2. CHANGED 2026-12-08 12:50: no .glb models (nothing in the app loads them); the scene is built straight on the kit's stage (S.box, S.mesh, S.ground; texture ids sand stone brick wood rock granite meadow trail water plaster slate brass snow roof), like The Case Files (G-E4, src/GameCaseUI.html on its branch).
     FIRST PASS DONE (src/GameHarbourUI.html, function W3): the lock steps in 3D: granite locks climbing from the sea, quays, houses with tile roofs, plank gates that swing open,
     water in the boat's lock that follows his fill (world.line), the boat moving up a lock on a right answer, the gauge post with brass marks; the 2D sketch still runs when there is no 3D.
     It renders and plays (pictures: run the scratch script in HANDOFF 'RUN'). DONE 2026-12-08: camera looks down into the lock from behind and above (from the lock top, not the boat), slate caps, granite quays, gauge 1.6x; the boat shows clearly on a Chromebook. Phone camera puts the boat in the gap between the question card and the keys (only its roof shows; a lower panel would help, a core change). #1361 is live and main is merged in (games page passes). Lanterns (brass post, glowing lamp, slate hat) two to a wall; sounds: a quiet water slosh while he fills, rise then gate on a right answer. GATE 2 REVIEW 1 (2026-12-08, fresh reviewer): FAILED. Look 2, skill-is-mechanic 3, own game 2, feel 2, story 2, come back 2, taste 2; answers/min 4, difficulty 4, help 4, correct 4.
       FIXED after review 1: the sea no longer cuts the first lock (stair stands above the sea, walls reach down to it); locks step UP (RISE = 0.85 x DEPTH); a right answer is seen (lock tops up, gates swing, 1.3 s, the next item's fill waits); the tide staff is a big red and white post with a gold arrow beside the boat.
       DONE after review 1 too: a real launch (pointed hull, red stripe, wheelhouse with windows, pitched roof, funnel, 5 crates, the pilot cutout game-boy-flat at the stern); gabled house roofs with two lit windows; iron lanterns; finer granite caps.
       Pilot now stands at the bow (seen clearly). The kit mood "gold" made everything muddy brown and the water dark green: kept "day" (a warm low sun needs its own light tuning, not the mood). Stone fixed: the kit box sizes texture repeat from width x height, so long tops stretched; quays and caps now repeat by their top face; quays paved in "stone", granite copings. Town and shul (lit arched windows, stone stair, houses round it) on a terrace at the top of the stair; a blue pennant on the boat; 3 gulls wheeling. WATCH OUT: an error while building the 3D scene leaves a plain blue screen with no page error (the stage swallows it): after every scene change look at the picture, not only errs. Sun: warms and dims as he climbs (seen at gate 13: warmer, the water still clear); the runner takes cb-5-late with MORE=12. STILL TO DO: (6), (7), (8), (9) below.
       NEXT STEP (review 1 list, in order): (5) a real textured boat (barge or steam launch, CC0 model or a detailed build), no pyramid roof; roof cones show stepped squares: real roof shapes; slate caps look like rubber mats: finer, lighter stone; quay granite blurry: anisotropy, finer repeat, block lines; lanterns as glass and iron, not plain boxes. (6) sky with a low Erev Shabbos sun, the town and shul far off, gulls, flags, shimmer. (7) the pilot boy on deck (cast billboard), the shul crates big and seen, the sun sinking per crate. (8) phone: re-shoot; the top pill is clipped by the sound button. (9) Chromebook: the world's goal between the panels. Player: scene change between locks; the step input also shows 3 + (-7); a miss picture. Then a NEW reviewer (gate 5 briefs).
     in the left half of a Chromebook, above the keys on a phone); the quays read as planks (try 'granite' tops with 'stone' faces, check what 'stone' maps to); the houses are
     tall boxes (add windows, a door frame, chimneys, vary heights); the gauge must be big and readable from the camera; a lantern row on the lock walls; sea and far shore.
     OLD PLAN, kept for reference: Harbour models in code with tools/game-art/models.js (new ids, catalog rows; never rename old ones): lock chamber walls (game-tex-granite / sandstone),
     lock gates (planks), the tide gauge post (planks + painted marks), the boat (planks hull, plaster cabin, rooftile roof), quay houses (plaster/brick/rooftile),
     bollards and rope; water = game-tex-water on a plane, rising with world.line({ k, n }) (the fill input). Reuse game-lantern-2 and game-stone-2 where they fit.
  3. The scene = scene 1 "The lock steps" (design page): camera fixed by the kit's director; the water level follows his fill; a right answer opens the gate
     and the boat rises one lock (game-sfx-water); a miss shows the gauge's right mark (the core's why picture) for 2 s.
  4. Voice and sound: the kit's voice (question spoken 3 s before Check is live), music loop from ART-KIT.md.
  5. Run the kit checks (tests/lib/gamekit.js: B1, B3-B7) and harbourPage; look at it at 1366x768 and 390 px, CPU 4x slow too.
  6. Fresh reviewer with the gate 5 briefs (art director + player/teacher); every score 4-5 -> pictures become the APPROVED PICTURES (link by commit on the design page).
- The four moves are wired (fill, cents, slide, step) and their core pull request is #1361 (branch claude/work-game-core-harbour-inputs, merged into this branch).
- 2026-12-08 11:40: The Harbour's levels use the moves now (src/GameHarbourUI.html inputFor + fill/cents/slide/step; the Storm Crossing and the placement check stay typed). tests/lib/games.js harbourPage plays every round with its own move, and checks every item of every level can be answered with its move. This branch has the core inputs merged in from claude/work-game-core-harbour-inputs (#1361): when #1361 is live, merge main. Next (no kit needed): see the moves in the harbour at both sizes; then gate 2 when the kit #1322 is live.
- 2026-12-08 10:10: the four Harbour inputs (fill, step, slide, cents) are built in the core as their own pull request #1361 (branch claude/work-game-core-harbour-inputs), with tests (tests/lib/games.js 3b5). When it is live, wire GameHarbour's levels to them: inputFor(item) D1/D2 fill, D3 cents, K1-K5 slide, I1-I2 step; the Storm Crossing stays typed. Still waiting for the kit #1322 for gate 2 (the look).
- 2026-12-08 06:30: TAKEN OVER by https://claude.ai/code/session_01F5TiU3fH14MFwm4YvHdszC (lock claude/claim-game-G-E1X). The kit #1322 has no hold since 2026-12-03 13:53 and its tests run now (owner active 06:13). Next: when it is live, gate 2.
- 2026-12-03 12:58: the kit (#1322) is open and waits for the HoS's yes; Look A (painted) is picked. After 3 quiet check-ins this session stopped scheduling them (master prompt 2.0, Part 6c). Whoever comes next (this session or a takeover): when #1322 is live, start NEXT step 1 (gate 2, the lock-steps scene in Look A on the kit).

RUN:
- 3D pictures: a playwright script that serves web/vendor/three/three.module.min.js and art/pics/game-*.webp (route), opens harbour on D1 with a stubbed google.script.run (gcMine from gcView_), launch with --use-gl=swiftshader; fill to the answer with ArrowUp, Enter.
- node -e "const g=require('./tests/lib/games.js').server(); console.log(g.fails)"
- the page test: tests/lib/games.js page(pg) via the kid page (tests/lib/build.js kid() + tools/audit/fake.js), as in tests/run.js
