# WSK-GAME handoff (seat WSK-GAME, session_01BjtXCR1YH1d1PoWju9GkT2; taken over 2026-12-22 06:45 UTC by session_01A6aeygSZto6YdcXGwuEEKf, two-hour rule)

Batch WSK-CONNEC: k-read/r21..r46 (26 Kindergarten reading rungs) get a game half in K ABC. Taken over from WS1 (quiet since 2026-12-21 05:06) on 2026-12-22.
Branch: claude/v2-all only (merge, never force). Nothing goes live from this seat.

## Plan (decided)
- One shared factory file `v2/app/k-abc/units/hunts.js`: the five Unit 4 hunts (dig and decide, octopus arm, peek-a-boo, kites, mystery eggs) as factories
  `hunt(kind, spec)` where spec = { ch (sound), key (key picture), yes: [...], no: [...], mode: 'pic' | 'word' | 'let' }. Unit 4 itself is not touched.
- Rotation (neighbours never share): r21 u kites (letters), r22 r dig, r23 h arm, r24 b peek, r25 f eggs, r26 l kites (words), r27 j dig (words),
  r28 v peek (words), r29 w arm, r30 y eggs (words), r31 z kites (words), r32 slide (x, qu).
- Letters with too few clear pictures (u, l, j, v, y, z: kr-unit.js FEW + BAN) play with word cards or letter tiles, never banned cards.
- New pictures in K ABC: props.js draws a picture card from art/pics/kabc-pic-*-cut.webp when it has no 3D model (literal /pics/ paths so build.js copies them).
- New letter sounds made by the device in kit3d.js (u r h b f l j v w y z x qu sh ch th).
- Units: u5.js (r21-r25 + slide), u6.js (r26-r32), u7.js (r33-r46).

## Status (2026-12-22)
- [x] props picture cards (props.js PICS), device sounds (kit3d.js), capital tiles (letters.js), units/hunts.js, units/picks.js
- [x] u5.js (r21-r25 + slide), u6.js (r26-r32), u7.js (r33-r46); robot tests v2/tests/k-abc-unit5/6/7.js (unit1.js got options noMenu, names)
- [x] mk.js g: rows 21-46; `node v2/app/k-read/mk.js`; half.js lines (26) pasted after k-read/r20
- [x] mistakes k-read: 46 lessons, 0 found. half.js: my lines pass; 1 FAIL not mine (switch-yard P2 / grammar g5-17, grammar seats)
- [x] looked at every game at 1366x768 and 390x844 (scratchpad shots); fixed: kite letter size, word-card layouts (kites two rows, long arm grid on phone),
      choice rows clipped at the bottom, train track under the cars, Big and Small houses bigger on phone, capital font redrawn when Andika loads
- [x] warm-ups for r33 r34 r35 r38 r42 r43 r44 (WSK1-VERIFY finding: no warm-up, minPaid 9 failed at 8): mk.js WARM readcvc / names / caps / count4 / sent / nameact / digraph, each reviewing the lesson before; kr-unit.js exposes readPic count nameHear capSort sentOrder nameAct digSort on __KR, count(sm, ws) takes an earlier lesson's words (5ee424ba2, session_01A6aeygSZto6YdcXGwuEEKf)
- [x] robot G2ONLY=k-read/r21..r46 at both sizes on 5ee424ba2: 52 of 52 Done, 0 fails; recorded in play.json (ledger.js --play); mistakes k-read 46 lessons 0 found
- [x] fresh review 1 (docs/v2-all/reviews/wsk-game-rev1.json) and the builder's fixes
- [x] fresh review 2 (docs/v2-all/reviews/wsk-game-rev2.json): wrong answers in r23 r24 r26 r29 r31 (only the first right card counted) and BAN pictures in the r33 warm-up: all 3 must_fix fixed (builder_fixes there); k-abc-unit5/6/7 0 fails, r33 Done at both sizes
- [x] review 3 (docs/v2-all/reviews/wsk-game-rev3.json): the 5 fixed games correct 5, r33 warm-up 5, no must_fix; its should_fix (rhyme decoys on BAN) done in kr-unit.js
- [ ] should_fix list in rev2 (none below 3)
- [x] passes.py, mk.py, ledger.js regenerated after the robot (12-22)
- [ ] a person looks at 1366 and phone size (VERIFY look)

## Game map (lesson -> game)
r21 u5 u-hunt kites (letter tiles) · r22 r-hunt dig · r23 h-hunt long arm · r24 b-hunt peek · r25 f-hunt eggs · r26 u6 l-hunt kites (words) · r27 j-hunt dig (words) ·
r28 v-hunt peek (words) · r29 w-hunt arm (words) · r30 y-hunt eggs · r31 z-hunt kites (words) · r32 slide (x, qu) · r33 u7 abc · r34 caps · r35 mid · r36 read (slide) ·
r37 boxes (4 boxes) · r38 heart (peek, asked word) · r39 heart2 (kites, asked word) · r40 mix (long arm, asked word) · r41 sent (sentence train) · r42 things ·
r43 sh (houses) · r44 story (train, story grows) · r45 story2 (read, tap picture, story grows) · r46 story3 (fix Eli's sentence)

## Next step
The rev2 should_fix items (r22 keepers, r37 screen, r40 repeat, r46 repeats, r32); then a person look at 1366 and phone size. After that: WS1-CONNEC (g1-words/parts, ends need Snowline levels READ.PHON.L02.03/04).

## How to run the checks
- games: `node -e "require('./v2/tests/k-abc-unit7.js')(null).then(r=>console.log(r))"` (also unit5, unit6)
- lessons: `node v2/tests/half.js`; `node docs/v2-all/program/mistakes.js k-read`; `G2ONLY=k-read/r21,... node docs/v2-all/program/run-test.js $PWD/v2/tests/g2-math-pv.js`
