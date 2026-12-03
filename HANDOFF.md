ROW: G-E5 · WORK BRANCH: claude/work-game-G-E5-1 · GATE REACHED: 1 (design page passed gate 1 on fresh review 9, 2026-12-03). Gate 2 IN PROGRESS: Quarry Wagons sample, reviews 1-6 FAILED (look 2, 2, 2, 3, 3, 3; answers 5 in review 6), every point fixed; review 7 next

DONE
- Claimed G-E5 (lock claude/claim-game-G-E5, 2026-12-03 06:02 UTC).
- Design page docs/games/designs/G-E5.md: The Builders' Yard (game id `yard`, the My Kingdom island already named for G-E5).

- Server side for chapter 1: src/GameYard.js (13 levels B1-B4, E1-E3, C1-C2, J1-J4; 16,075 items) and tests/lib/gameyard.js (every answer worked two ways, 54 lesson examples, ladder order, refusals, masters). Passes locally. NOT yet registered in tests/run.js and NOT on main: a game with masters but no page would put a broken line on boys' lists; register both together with the page (gate 3).

- Gate 2 sample (scene 1, Quarry Wagons): tools/game-yard/sample (three.js 0.160 + esbuild, code-painted seamless textures, one sun upper right, three depths: yard / new quarter / hills and the old city's towers). Five orders; three steppers (slabs/beams/blocks, pips no numerals) and Check; a miss glows the wrong places, shows 'h hundreds / t tens / o ones' pills with the wrong ones marked, says it, then builds the right load in front of him; a right load rolls under the treadwheel hoist and a course stone settles on the gate. Look harness tools/screens/yard.js: 0 errors at 1366x768 and 390x844, 86-162 draw calls, ~14k triangles.

NEXT
1. Fresh reviewer scores the sample (gate 5 art-director + player briefs); fix until every score is 4-5; record APPROVED PICTURES by commit address here.
2. When G-KIT lands: the core inputs build (counting pegs), tag (hook tags), order (tap four in order) as one small core pull request with tests; free pad for the slip.
2. Wait for G-KIT (the director, the world, the voice, gamecheck.js) before gate 2: the 30-second sample is the Quarry Wagons scene (design page, scene 1).

DECIDED
- Name The Builders' Yard; NO mentor (review 3: a mentor taking on a young builder is The Sky Bridges' story). He runs the yard's dispatch office; families move into the new quarter before Pesach; ends with the Beis Midrash's dedication.
- E2 is written on the pad like every slip (a 0 is typed); one gold button (Send) on every screen.
- Mechanic: he builds the number (slabs = hundreds, beams = tens, blocks = ones); the hoist lifts exactly what he built.
- Chapter 1 = the Grade 2 place-value rungs in ladder order: PV.L03.02 (B1-B3), PV.L03.03 (E1-E2), PV.L03.01 (C1-C2), PV.L03.04 (J1-J3); boss The Gate Raising (typed).
- No dock crane (G-E1X has one): a treadwheel hoist.
- New core inputs needed after the kit: build (hundreds/tens/ones stacks with trade) and order (tap four in order). Choices exists.
- target 9000 ms to Grade 3, 7000 after.
- He WRITES the slip (free pad) in B2, E2, E3, J1-J3; then the load is built beside it as the proof. Build with counting pegs (3 taps a load). E1 = choose a part tag per hook.
- Every level has 6+ places (design page section 4 table). 179 + 1 = 180 and every crossing by 1 are in J3 (review 5: the lesson's own check item).
- Gate 2 review 1 (fail) fixes: a miss never lays a gate stone (he sees Order vs Your load by place, the wrong places glow, he fixes it himself, the order comes back 3 loads later); pegs 0-9 per place marked as tallies (one tap a place, as the design says); the wagon faces the way it rolls and rolls off after the lift; the load swings onto the gate; the arch's wooden centering shows it is a gate; the old city is one wall with towers; a dispatch table under the awning; slabs in low stacks of 3 (never a cube that reads as a thousand); one material per piece; singular "1 hundred"; Shift by key code; an end card.
- No people in the yard yet and the voice is the browser's: men at work and the recorded voice come from the kit's cast and voice (G-KIT), never home-made stand-ins.
- Core inputs build and order: own pull request #1323 (on top of #1311).
- Gate 2 review 2 (fail) fixes: the hook lowers on a 4-rope sling and lifts the load off the wagon (never floats), the boom slews over the pier and the course grows in place; the 13-row arch corbels in and closes with a keystone at the end; two drays take turns on a cobbled road (a next order rolls in while the hoist works: about 10 loads a minute); orders are random (one 0 place, tens never equal to ones); on a miss the extra pieces glow orange and the missing ones stand as white outlined ghosts in their places, the slip shows its place labels with the off ones marked, and the help clears on his first tap; ashlar stone on every house (parapets, beams, domes, arched doors), no stickers on the ground, no fog over the city; light iron tyres; kit sounds served from the bundle (0 failed requests); no numeral on hover.
- Gate 2 review 3 (fail, look 2; answers 5) fixes: the load is a picture of the number: slabs stand on edge against a rack with their 10 x 10 face to the boy, fanned so every one shows (more pieces make the load wider, never taller; no cube); beams stand as poles; blocks in one row; each place its own real stone (honey hundreds, cream tens, rose ones) with the same swatch on the controls; on a miss the camera moves in on his wagon (both sizes); a true arch: 13 wedge stones over the centering, walling cut to the ring, keystone last, centering struck at the end with dust; scaffold clear behind the wall; the old city has towers standing out, a great gate and roofs and domes behind; houses in mixed stone with shutters, lintels and outside stairs; sharper stone (2048 slab texture, anisotropy 16); pegs open as the wagon stops and the panel stays readable; order card top left on wide; stocks in the foreground, off the road; a wagon piece tapped on wide is taken back.
- Gate 2 review 4 (fail, look 3) fixes: each wedge stone of the arch is one dressed stone (no wall joints through it); every piece outlined so a count reads from any angle; the phone camera stays on his wagon while he loads; the miss close-up frames the whole wagon above the panel; dust by the clock, small and low; six orders lay the arch's six courses (one 0 place a visit); the end card counts his loads; Check on an empty wagon nudges and says what to do; "hundreds, tens and ones" when all three are off; phone pegs in rows by place, 0-4 over 5-9; the far city weathered, towers into the hill; olive trees and textured grass on the hills; a pulley block and iron hook.
- Gate 2 review 5 (fail, look 3, answers 4) fixes: never two wagons on one spot (three wagons with states: a sent wagon waits on the road past the hoist or stays held, and a new wagon comes only to an empty loading place); the card and pegs clear the moment a load is sent; the voice leads 3 s as B5 says; a striped awning; courses settle a short way, never float; rounder olive trees; the miss voice names his load in words ("You loaded ..."); end card adds "Next time"; phone rows divided by place.
- Gate 2 review 6 (fail, look 3, answers 5) fixes: one stone for all three pieces (a beam IS ten blocks; review 3's colour coding undone, the outlines do the counting); slabs fan a third of a metre apart on a longer dray; a miss lifts the extra pieces out with a bright edge (no flat orange) and the card says "You loaded 470" in words on screen; a right load stays a beat beside the order with a gold edge and a tick on the card; a first-time hint over the panel until his first tap; the panel is opaque; a second miss clears the old outlines; the end card sits at the bottom, clear of the arch; a warm lower sun, haze with distance, a deeper sky, olives of 3-6 lumps and cypresses.
- DECIDED: one stone for slabs, beams and blocks (review 6 over review 3: the base-ten link beats colour coding).
- DECIDED: pegs are the kit's quiet keys with a tally picture (TLK.quiet, no title), warm, not the purple tool; the same in core PR #1323.
- Known gaps by design (come from G-KIT, not this sample): no people or animals yet, the browser voice instead of the recorded one.
- Gate 2 sample built standalone before G-KIT lands (full speed rule): the look and the feel can be judged now; it moves onto the kit's director and world when the kit is on main. Controls: pegs 0-9 per place in a compact panel at the bottom; the picture's centre is lifted above it (camera view offset).
- B4 one right load until a several-answer tile input exists; L03.01 mastered by C1-C2; chapter 8 GEO rungs evidence only.

OPEN
- The answer clock after the voice lead is the kit's voice job (G-KIT part c, another session, active): not built here, to avoid a clash.
- tests/lib/gameyard.js is not yet in tests/run.js: register it in the same pull request as the page (gate 3).
- G-KIT not live: gates 2-3 wait for it.

RUN
- Sample: (cd tools/game-yard && npm ci); node tools/game-yard/sample/build.js <outdir>; open <outdir>/index.html (?auto=1 made-up boy, ?flat=1 no shadows, ?calm=1 short moves).
- Look pictures (kept OUTSIDE the project): NODE_PATH=$(npm root -g) node tools/screens/yard.js <outdir> <shotsdir> 1 [query]
- node -e "require('./tests/lib/games.js')" is not a runner; run the games block with: node tests/run.js (GitHub runs it; locally run only the games part when it exists, see tests/run.js for a filter).
