# WSK-GAME handoff (seat WSK-GAME, session_01BjtXCR1YH1d1PoWju9GkT2)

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

## Status
- [ ] props picture cards, sounds, hunts.js
- [ ] u5, u6, u7
- [ ] mk.js g: for r21-r46, half.js lines
- [ ] checks (half.js, mistakes k-read, robot both sizes), looks, fresh review, ledger

## Next step
Build hunts.js and u5.js.
