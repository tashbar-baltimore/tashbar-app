# The permanent template: one 2.0 math lesson (any grade)

Every 2.0 math lesson is built this way, on the shared engine `v2/app/g2-math/pv.js` + `v2/app/stage/stage.js`. Rules it must meet: `docs/LESSON-STAGE.md` (branch `claude/lesson-stage-rules-2`) and `docs/v2-gallery/STANDARD.md`. Audit of the Grade 2 lessons against them: `SELF-AUDIT.md`.

## 1. Files
- `v2/app/<grade>-math/<id>.html`: copy `num1.html`, change the title and the lesson script name.
- `v2/app/<grade>-math/<id>.js`: one lesson. Copy the skeleton below. Never style a lesson by hand; new looks go in `pv.css`, new answer types in `pv.js` (used by every lesson).
- Test: add `{ page, minPaid, product }` to `LESSONS` in `v2/tests/g2-math-pv.js`, and a handler there for any new kind or act.

## 2. The skeleton (screens in this order; ids are fixed, the test knows them)
| id | sec | What it is |
|---|---|---|
| hook | warm | Story picture from the library + 2-3 short lines. `PV.next('Let's see')` |
| hookb | warm | First taste: one easy item acted on the picture |
| review1, review2 | warm | Warm-up from the lesson before (1 item each) |
| teach1-3 | learn | `worked(...)`: the idea on a model, then 2 worked examples; one step per tap |
| we1-we4 | together | 4 items with fading hints (`PV.nextHint = [text, open]`); one is `kind: 'who'` ("Who's right?") |
| practice | practice | `PV.ladder(sc, LEVELS, PV.go)`: 3 levels x 4 items, easy to hard, more than one form |
| big, big2 | build | The big moment: a hands-on job of 5+ steps; a wrong move shows its result (`PV.resultOf`), then the fix |
| oops | build | "What went wrong?" (a cast boy's mistake), then "Fix it" |
| mixed | mixed | 4 items: today's skill mixed with 1-2 earlier lessons |
| check | check | `PV.check(sc, checkSet, ...)`: 6 items, no hints, pass 5; a fail gives a new set |
| done | done | Skill line, stars, what he made (`PV.log.product`), "At home: ..." |

```js
(function () {
  var R = PV.rnd, PIC = { scene: '/pics/<library picture>.webp' /* cast: core-f-cast-* */ };
  var I = {   /* item makers: each returns { kind, n, say, show, why, short } */
    easy: function () { var n = R(2, 9); return { kind: 'pad', act: '<an act>', n: n, say: '<8 words or fewer>', show: '<model>', why: '<one line: why>' }; }
  };
  var LEVELS = [ { name: 'Level 1: ...', n: 4, gen: function (k) { return I.easy(); } }, /* Level 2, Level 3 */ ];
  var checkSet = function () { return [ /* 6 items, every skill of the lesson */ ]; };
  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: '...', run: function (sc) { PV.show(sc, STAGE.say('...') + '<div class="scene"><img src="' + PIC.scene + '" alt="..."><div class="side"><p>...</p></div></div>'); PV.next('Let\'s see'); } });
  /* ... the rest of the table above ... */
  window.addEventListener('DOMContentLoaded', function () { PV.run({ id: '<grade>-<id>', skill: 'I can ...', grower: { label: '<what grows>', slots: 40 }, photos: [[src, alt, keyword?]], token: '<optional counter picture>', screens: S }); });
})();
```

## 3. Answer by acting on the picture (pick the one that teaches)
- Kinds in `pv.js`: `build` (place-value mat), `pay`/`count` (coins), `tset`/`tread` (clock), `rmeas` (ruler drag: line up 0, tap the end), `rcut` (stretch a ribbon), `arr` (build an array), `shade`/`equal` (fractions), `shapes`/`trace`/`dots` (geometry), `pairs`, `hop`/`jump` (number line), `stretch`, `three`, `rank`, `sign`, `story`, `who`, `pick`, `pad`.
- Acts on a `pad` item (`act:`): `rows`, `addrows`, `onerow`, `gap`, `scale`, `clock5`, `longer`, `pieces`. The keypad is only for warm-ups and quick recall.
- Outside the check only; the check uses the plain form with no hints.

## 4. Pictures
- Story and cast: drawn library pictures only (`art/CATALOG.md`). Real objects: Pixabay photos in `photos` (catalog row: source, "Pixabay Content License", author, alt; check `docs/HANDOFF-PICS.md`).
- Never draw an object in code. Code draws plain helpers only (graphs, number lines, mats, highlights) and moves kit cut-outs. A missing object goes on the grade's world-kit order (`docs/art-orders/G2-MATH-KIT.md` is the example), never one lesson at a time.

## 5. Before anyone sees it
1. `G2ONLY=<id>` with `v2/tests/g2-math-pv.js`: Done at 1366 and at 390 with misses, no page errors, nothing too wide.
2. Look at the screens at 1366x768 and 390 (pictures stay out of the project).
3. Go down STANDARD.md and LESSON-STAGE.md section 0 line by line; say with the link what it still fails.
4. `MATH_ONLY=<page> node v2/tests/math-status.js`: writes its line in docs/v2-math/STATUS.md. Only this script can call a lesson "PREVIEW READY" (test kit 0 FAILs, a fresh reviewer's line in REVIEWS.json on the same version, the right answer not the longest choice in more than a third of the questions; docs/v2-math/REVIEW-HOW.md). Never write "ready" by hand; the look page shows the label from STATUS.json.
5. A tap kind never gives the same task twice in a row on a retry (vary it, e.g. `nextOf`), or the boy sees the same screen again.
6. HANDOFF.md, commit, push. No pull request unless asked; nothing goes live until the HoS has seen it.
