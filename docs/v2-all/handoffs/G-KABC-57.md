# K ABC: the 57 unit games no boy could reach, each matched to its lesson (G-KABC, 2026-12-25)

Owner: G-KABC, session_0185JPkz9NQxTgRGsGV4c2vT (reassigned by the coordinator 12-25). Nothing is deleted, retired or waived;
`RETIRED` in `v2/tests/k-abc-paths.js` stays empty.

## The way in: the returning route (no change to the daily lesson)
- **New boy:** the K reading lesson's gold button opens the lesson's own game, exactly as before (one button, one game).
- **He comes back** to the same lesson's game (plays the lesson again, a review day, the 2- and 4-week return): each time he gets the
  next game on that lesson's `more` list (`v2/app/games/half.js`), in the unit's skill order; after the last one, his own game again.
- No new buttons, menus or choices; Next and Home still go back to the lesson. Kept on the device only (`tl2-more`).
  Money and mastery do not change: the lesson's `D.mark('play')` is the same as before. The game stars and the missed-letter list
  (`kabc-weak`, which Review Day's bingo asks first) stay on the device, as they already did.

## A release bug found and fixed on the way (shared `games/half.js`)
`HALF.pick` (what the lesson's button calls, `pv.js` `PV.half`) did not pass on the lesson's `page`, so every K ABC, K Numbers and
K Shapes lesson button opened `/games/<game>/index.html`, a page that does not exist: a blank game, then "Back to the lesson" after
20 s. The tests did not see it because they opened `HALF.open('<lesson>')` (the map line), not the button's own call. Now `pick`
carries the lesson's own line's page first (lessons can share a skill code, so a skill-only lookup would open the wrong game), and
`k-abc-paths.js` opens every door the way the button does.

## The 57, lesson by lesson (turn = which return visit opens it)

| Lesson (its skill) | Turn | Game (unit:id) | What he does | Distinct? |
|---|---|---|---|---|
| r1 read pictures left to right | 1 | u1:opener Ears On! | Mendy shows each listening skill, he taps along, clapping song | Overlaps the lesson's teaching of r1-r4; kept as a hands-on replay of all four ear skills |
| | 2 | u1:paths Bee Paths | traces line, across, hill, circle, zigzag paths | Distinct: the only pre-writing (hand) practice before letters |
| r4 first sound | 1 | u1:fixit Fix It | Eli says something about two pictures; thumbs up or down, drags the fix | Distinct: finds a mistake |
| | 2 | u1:review Listening Walk | one round of rhyme, claps, first sound, mixed | Distinct: mixed review of Unit 1 |
| | 3 | u1:check Show Me | tap kinds: rhyme, how many claps, first sound | Unit check; overlaps the lesson's SHOW ME, kept (whole-unit, on his return) |
| r5 s | 1 | u2:opener | meets s a t p, the letter chant | Overlaps the lesson's teaching; kept as the unit's sound chant |
| | 2 | u2:s-trace | traces s | Distinct: writing the letter (no lesson game writes) |
| | 3 | u2:s-hunt | drags the sss pictures to the snake's rock | Distinct from s-meet (finds the sound in pictures, not the letter) |
| r6 a | 1, 2 | u2:a-trace, u2:a-hunt | trace a; drag the a pictures into the crate | Distinct (as s) |
| r7 t | 1, 2 | u2:t-trace, u2:t-hunt | trace t; only t pictures stack into the tower | Distinct |
| r8 p | 1, 2 | u2:p-trace, u2:p-hunt | trace p; pop the p bubbles | Distinct |
| r9 blend | 1 | u2:slide2 | word slide with p words | Distinct words (pat, tap, sap ...) from r9's slide |
| | 2 | u2:story | 3-picture story, finds the words he can read | Distinct: reading in a story |
| | 3 | u2:fixit | Ari built a word; thumbs, drags the right tile | Distinct: finds a spelling mistake |
| | 4, 5 | u2:review, u2:check | Units 1-2 mixed; tap-kind check (saves missed letters) | Unit review and check |
| r10 i | 1-3 | u3:opener, i-trace, i-hunt | chant; trace i; the inchworm fork path | Distinct (as Unit 2) |
| r11 n | 1, 2 | u3:n-trace, n-hunt | trace n; basket catch | Distinct |
| r12 m | 1, 2 | u3:m-trace, m-hunt | trace m; memory cards | Distinct |
| r13 d | 1, 2 | u3:d-trace, d-hunt | trace d; drum only on d | Distinct |
| r14 sound boxes | 1, 2 | u3:slide, u3:slide2 | word slide: it, in, sit, pin, tin / nap, man, mat, map, dip, dad | Distinct words; blending with the unit's sounds |
| | 3-5 | u3:fixit, review, check | Dovid reads a word wrong, he taps the letter; review; check | Distinct / unit review and check |
| r15 Review Day | 1-6 | ura:bingo, chalk, catch, bridge, speed, check | sound bingo (his missed letters first); mixed tracing; rhyme catch; word bridge; speed slide; check | Each a different kind; the map's "speed slide for quick boys" |
| r16 g | 1-3 | u4:opener, g-meet, g-trace | chant; meet g; trace g | r16's own game is g-hunt; meet and trace were missing |
| r17 o | 1-3 | u4:o-meet, o-trace, u4:slide | meet o; trace o; slide: on, got, mop, pot, top | Distinct (o words) |
| r18 c | 1, 2 | u4:c-meet, c-trace | meet c; trace c | Distinct |
| r19 k | 1-3 | u4:k-meet, k-trace, ksort | meet k; trace k; the c / k / ck houses | ksort is the only c-k-ck practice |
| r20 e | 1-6 | u4:e-meet, e-trace, slide2, fixit, review, check | meet, trace e; slide: cap, kid, pen, net, peg, sock, neck; Eli's blocks; review; check | Distinct / unit review and check |
| r25 f | 1 | u5:slide | slide: up, sun, hug, rub, fan, hat | Same game as u2's slide with Unit 5's sounds; kept (new words) |

Count: 5 + 14 + 14 + 17 + 1 + 6 = 57, every one reachable.

## Overlaps written down (none removed)
- The five unit openers (u1, u2, u3, u4; ura's opener is r15's own game) overlap the 2.0 lesson's own teaching. Kept as the first
  return visit, so a boy who comes back hears the unit's sounds again before the new games. A later owner may choose to retire them; that
  needs the HoS or K ABC owner's name in `RETIRED`, with the date and where.
- The unit checks overlap the lesson's SHOW ME check for one skill, but check the whole unit and save the letters he missed for Review
  Day's bingo; kept.
- u5:slide is u2's slide with new words; kept for the words.

## Checks
- `v2/tests/k-abc-paths.js`: every door the real way (own game and each more game on its turn) at 1366 and 390; the first door and the
  first more-door of each unit played to the end, then Next back to the lesson; one lesson new then returning, Next by Enter (1366)
  and by a finger tap (390).
- `v2/tests/k-abc-unit1..unitra.js` count a door when `half.js` names the game's page (the more lists are full page paths), so their
  "no way in" lines are now empty; every game still plays to the end in those tests.
