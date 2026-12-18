# Piece: The Builders' Yard 2.0 (place value game; row G-E5)

> **RULES 17 (HoS 2026-12-17): every picture in this game is a real picture: our art library first, then Pixabay, then an order from the HoS's image account (the main cast and story pictures). Code draws only movement, light and effects. List every code-drawn stand-in in the HANDOFF and replace it.**
>
> **RULES 16 (HoS 2026-12-17): this game must be a great game.** It scores 4+ on every ingredient of `docs/v2-all/GREAT-GAMES.md` (story, suspense and a finale, movement, painted graphics, feel, dramatic mistakes, something new, progress, sound and music, the skill as the action). Score it before each review; lift the weakest first.


> **HoS 2026-12-16, binding, before anything else in this card.** In his words: "Can you figure out a way that the student knows right away which thing they push is the hundreds, is the tens, and ones blocks? ... you see the consequence of not getting the right math equation ... the mistake somehow should be visible, not like a whole written text of why the mistake is wrong ... how it's missing and how like the whole thing topples over ... the graphics and the whole design layout needs a big upgrade."
> 1. **He knows each piece at a glance.** Hundreds, tens and ones each have their own shape (a flat 10 x 10 slab, a beam of 10, one block), their own colour, and their value written big on the piece and on its button ("100", "10", "1"), the same in every level. Tapping one says it ("one hundred"). The slab visibly is 10 beams; the beam visibly is 10 blocks.
> 2. **A mistake shows its consequence, not a paragraph.** Too little: the gap shows (a ghost outline where the missing pieces belong), the wall leans and topples, or the crane cannot finish the order. Too much: the wagon is overloaded and tips, or the extra spills off. He sees exactly what was missing or extra. At most one short line of words after it.
> 3. **The look and the layout get a big upgrade:** one clear play area, big pieces, nothing small or crowded, real art. The people, the mule and the title painting were never sent until now: order GAME-E5-3 went to the HoS's image account on 2026-12-16 (Gmail thread 1a27fa6bba53ec2b); check each picture against its line when it arrives.
> 4. This comes before any other Yard work. Then a fresh review (G0-G8) and the HoS's look link.

- **What the HoS asked, in his words (2026-12-15):** "It should be rebuilt with a whole nother level of excitement, of function, of graphics, of upgrades, of purpose ... comparable to something that you would buy." "Games need to be made to be part two of every core skill and complement and review and reinforce."
- **Code:** `v2/app/games/yard/` (`index.html`, `game.js` the game, `world.js` the 3D yard, `bank.js` the levels and THE JUDGE, `help.js` the lesson's words and pictures, `yard.css`). Uses 2.0's three.js and GLTFLoader in `v2/app/lib/` and the shared models and textures in `art/`.
- **Open it:** `/games/yard/` in the 2.0 app; a lesson hands off with `?lv=<level>` or `?skill=<rung>`. **The handoff is in (2026-12-15):** passing SHOW ME in g2-math pv1-pv4 opens the yard over the lesson on the first level of that rung he has not built (`&from=lesson`: one bridge line, then the orders; the end card's gold button is "Back to the lesson"). Card: `docs/v2-all/pieces/handoff.md`.
- **Status:** DRAFT, not reviewed (the checks decide). Fresh review 2026-12-15 (`docs/v2-all/reviews/builders-yard.md`): G0 2, G1 3, G2 4, G3 2, G4 3, G5 2, G6 4, G7 4, G8 2; no wrong items. Not ready: every score must be 5.
- **Since the review (2026-12-15):** the skill is the move in 11 of 13 levels, not 1. Loading the wagon (slabs, beams, blocks): B1, B2, E3, J1-J3, and E2 (the wagon holds the given parts; he loads the missing one). Tapping the wagons themselves: B4 (the load with that digit), C1 (the bigger load, or "The same"), C2 (line them up). B3 answers with the pieces (slab, beam, block). E1 and J4 are still choice tiles. In J1-J3 the wagon starts with the first number; across a 9 or a 0 the pieces trade in front of him ("Ten blocks make one beam!", "One beam breaks into ten blocks!"), which is the skill. Also fixed: the WHY and How-to cards hide the panel under them; the old order hides while the camera is at the gate and the next waits for the camera; a spoken order shows its words when the sound is off; the tally under each button showed stray characters; the lifted wagon's sign shows his load. "How to do it" for these levels speaks of loading, not writing. Excitement: every 5th order is a rush order (a bell bar runs 25 seconds; in time lays a gold stone); every 4 stones a house of the new quarter rises beside the gate as he watches; a halfway moment at stone 10. On a phone, 2-4 wagons stand in two rows.
- **Shared core it uses:** the lesson stage `v2/app/stage/` (preview money, streak, sparks, stars, voice, the gold button).

## The game
Families move into a new quarter of the Golden City before Pesach. He runs the stone yard: each order comes to the dispatch table, he
loads the wagon with slabs (100), beams (10) and blocks (1), and sends it. 2.0's judge checks the load. Right: the crane lifts the load
and lays a stone in the new city gate (20 stones a run). Wrong: his own load stays on the wagon with the wrong places glowing, the WHY
card shows the right load drawn in pieces, and "Remember" gives the lesson's step. 13 sites on the plan (houses, the well, the bakery,
the market, the new Beis Midrash); gear he keeps for the yard (an awning, lanterns, a second treadwheel, golden capstones) when he
finishes each skill; after all 13, The Gate Raising (10 orders from every site, 9 to win).

## Comparable to a game you would buy (G0)
Measured against (never copied): the build-and-deliver loop of a good kids' building game, a crane you watch lift your own load, a
city that visibly grows from your work, kept upgrades. Today: a real 3D yard (cobbles, timber crane with a treadwheel, wagons, the
city wall and dome, golden-hour sky), the pieces as real 3D slabs, beams and blocks. Not yet: the art ordered for 1.0 (GAME-E5-1,
sent 2026-12-08 from another account) has not come back; the shared models stand in.

## Part two of every core skill (G00): coverage
| Skill (rung) | Levels | Its 2.0 lesson |
|---|---|---|
| MATH.PV.L03.02 build and read 3-digit numbers | B1 build, B2 a zero holds the place, B3 which place, B4 find the place | `g2-math/pv1` |
| MATH.PV.L03.03 expanded form | E1 stretch it, E2 the missing part, E3 squeeze it back | `g2-math/pv2` |
| MATH.PV.L03.01 compare and order | C1 compare two loads, C2 line up four loads | `g2-math/pv3` |
| MATH.PV.L03.04 10 and 100 more or less | J1, J2, J3 across a 9 or a 0, J4 which jump was it? | `g2-math/pv4` |
13 levels, 16,606 items (1.0's answer keys, unchanged).
- **Complements:** the order, the WHY and "How to do it" are the lesson's own words and base-ten pictures (`help.js`, from 1.0).
- **Reviews:** 4 of every 20 orders come from sites he already built, the most missed more often.
- **Reinforces:** a miss shows his own load with the wrong places lit, the right load in pieces, and the step; the same order comes back 2 orders later, then a new order of the same job 7 later (at most two). No order repeats in a run.
- **Not covered yet (no game level anywhere):** the rest of the yard's design: trading (carrying and borrowing) in multi-digit add and subtract, fractions, area and volume (CORE-PLAN section 3). They are chapters 2-4, still to build.

## Checks
- **Game MISTAKES check (claude/claim-v2fix-1, 2026-12-18):** `node docs/v2-all/program/game-mistakes.js yard -v` (runs in the kit as `v2/tests/game-mistakes.js`; baseline may only go down). Found: G3f (MISTAKES 3f) the same order twice in one level's pool, so a run can deal it twice: X1 14 pairs (e.g. [1,5,3,4] items 15 and 43: the kind 1 and kind 3 loops make the same expressions), Q2 2 (3333 vs 3333, 7764 vs 7764), Q7 2 ([2,20] style: 20 × 20 from both loops), R2 1 (709 in the range and in the extra list). Drop the repeats when the pool is made. For the owner to fix; the check passes now, a new one fails it.
- `node v2/tests/yard.js`: J3 played with the real buttons (3 loads, 3 trades shown); bank in order, 1,782 items checked (key, judge, help, choices); B1 run at 1366x768 with 2 misses to the end card, C2 at 390x844. 0 FAIL (2026-12-15).
- Played as a boy (2026-12-15): 1366x768 title, plan, B1 run with 2 misses (WHY card), end card, E2 and B4 orders; 390x844 C2 (four wagons, WHY card). Looked at every picture; fixed the wagon framing and the phone wide shot.

## Open questions
- Art: GAME-E5-1 never came back, so it went again as GAME-E5-2 (2026-12-15, Gmail thread 1a27b39219afceb6), with a title painting added (`docs/art-orders/GAME-ART.md`). Until it arrives, the shared models stand in.
- Taken over 2026-12-15 by session_0185JPkxckPduQExa89L85RN (the first builder moved to Snowline; quiet 5 hours).

## Review 2 (REV3, 2026-12-16): Needs work (`docs/v2-gallery/reviews/builders-yard-rev3.json`)
Scores: look 2, correctness 5, excitement 3, fun 3, feel 4. **No wrong answers:** all 16,606 items recomputed from their numbers, 0 differ. Review 1's points 3-6 are fixed (11 of 13 levels make the skill the move; the WHY card, the camera, the phone wagons), point 7 partly (rush orders, gold stone, halfway, the Gate Raising).
The 3 changes that matter most:
1. **Look:** block characters (the boy peeks over the wagon; on a phone he stands inside the wagons), cone pines, black-rimmed wheels. Re-send GAME-E5-1 or use the cast from art/.
2. **E1 and J4** are still tap quizzes; make the move the skill (unload into three piles; load or take off pieces to make the jump).
3. **Reading load:** cut Remember and WHY lines to 6-8 words and lead with the picture.
Not checked: G6 random tapping and slow CPU; sound.

## Review 2 fixes (2G, session_011aBuQrtDwMPFHzC3muQnsj, 2026-12-16): re-review YARD-1-FIX asked
- 2 (fixed): E1 Stretch it: the load stands in three piles; he taps a pile and types its worth (8 slabs: 800); 0 piles take 0. J4 Which jump: he turns the first load into the second with the + and − buttons (trades included); the jump is read from what he did; right: "That was +10!". The skill is now the move in all 13 levels.
- 3 (fixed): every How to do it and Remember sentence is 8 words or fewer; the WHY card shows the right load first, then one short line; 0 places are left out of the miss line.
- 1 (waits): real characters and painted trees wait on art order GAME-E5-2.
- G6 (2026-12-16, by the builder, not a review): 5 minutes of random taps at 1366 with the CPU slowed 4x, and 4 minutes at 390 from E1: 0 page errors, nothing wider than the screen, never stuck. This container draws 3D in software, so only 72 and 40 taps fit; a reviewer on a real Chromebook should still do the full G6.

## Re-review YARD-1-FIX, 2026-12-16, by 3L3 (did not build it) - for 2G
Points 2-3 of review 2 fixed; no wrong answers (2,694 E1/J4 items judged right); `docs/v2-gallery/reviews/builders-yard-fix-3l3.json`.
The 3 changes that matter most:
1. Look (G0, G5): still block figures and a plain world; the only thing between the yard and Pass (waits on GAME-E5-2).
2. J4: the first wagon's sign keeps the start number (781) after the load becomes 681; show the number as the load changes.
3. E1: an empty pile still needs a typed 0 before Send works; say it on the pile ('none: type 0').

## The Little Yard: Level 1 rungs (2G, 2026-12-16; review YARD-2 to be asked after YARD-1-FIX)
| Skill (map code) | Levels | Lessons that open it |
|---|---|---|
| MATH.NUM.L02.01 count to 120, by ones and tens | A1 one more, ten more | `g1-math/count20`, `tens1` |
| MATH.PV.L02.01 tens and ones | A2 build it, A3 load the words, A4 stretch it | `g1-math/tens2`, `tens3`, `tens4`, `pv1` |
| MATH.OPS.L02.10 add tens and ones | A5 30 + 6 | `g1-math/addt` |
