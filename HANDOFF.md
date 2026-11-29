# HANDOFF — kit-3, wishlist line 9: area
Seat: kit-3 (lock claude/seat-kit-3), kind lock claude/kit-area. Session: https://claude.ai/code/session_018i8rBwsWAi9adgUSk9rCZy
Done before: line 3 organizer (PR #734, live), line 7 graph (PR #737, live). Copy their patterns in src/CoreKitActs.html (T.organizer, T.graph),
tests/lib/coreacts.js (fixture + strategy + plans + bad data + unit checks), tests/lib/onebite.js (player step + picture-data walk), tests/lib/obquality.js.

Plan (area): "Covers a shape with unit squares, then counts or multiplies" (MATH.MEAS, MATH.GEO; area and perimeter).
- data: {type:'area', w:5, h:3 (rectangle) or grid rows ['xxx..','xxxxx'] (rectilinear shape), unit:'sq cm', ask:'count'|'multiply'|'perimeter', show:rows prefilled}
- he taps (or drags across) cells inside the outline to tile them; then answers: count (tap the number), or rows × cols (fills an equation), or walks the edge.
- picture: m:{type:'area', ...} draws the tiled shape with its side labels.
- Real lesson: a MATH.MEAS area lesson (find one where the boy only reads a number); show it there.
Next: read MATH.MEAS / MATH.GEO area lessons and the 'rect' model (src/OneBite.html MODELS2), then build T.area.

Done (15:55 UTC): T.area built (rect + shape, count/multiply/none, picture), tests registered, MATH.MEAS.L04.01 watch picture + do[0]; pictures looked at both sizes; wishlist DONE.
Next: full tests, fresh review, docs/screens/kit-area, PR.
