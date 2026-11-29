# HANDOFF — kit-3, wishlist line 7: graph
Seat: kit-3 (lock claude/seat-kit-3), kind lock claude/kit-graph. Session: https://claude.ai/code/session_018i8rBwsWAi9adgUSk9rCZy
Line 3 (organizer) is in PR tashbar-baltimore/tashbar-app#734 (branch claude/work-kit-3-1). Copy its patterns: T.organizer in src/CoreKitActs.html,
tests in tests/lib/coreacts.js (fixture + strategy + plans + bad data), tests/lib/onebite.js (player step), tests/lib/obquality.js (R2_MAKE, R2_VISUAL).

Plan (graph): he BUILDS the graph from data, then the graph is the picture.
- data: {type:'graph', kind:'bar'|'picture'|'line', title, cats:['Apples','Pears',...] (bar/picture, 2-5), data:[3,5,...] (counts),
  scale:1|2|5|10 (bar axis step; picture: each picture = scale), pic:'🍎' (picture), max (axis top), values:[...] (line plot: the X's), from,to (line axis),
  table:true (show the data table beside), show:[cat idx prefilled], tell:{} like organizer}
- bar: tap a level on each bar's column (or + / −) to set its height; picture: tap + to add a picture per row (key: each = scale);
  line plot: tap above a number to stack an X. Check compares with data. Miss: only wrong bars reset, 'Look again: count the tally for X'.
- still model m:{type:'graph'} draws it filled (with TLCORE.graphErr walk in onebite.js like orgErr).
- Real lessons: MATH.STAT.L03.01 / L04.01 / L05.01 (src/OneBiteDataMath*.html) — pick one where a do/your item asks him to read a graph he never built.
- 1366x768 + 390 px, 44 px targets, read-aloud, How, bad data refused and named, tests at both sizes; pictures; fresh review; one kind per PR.

Done: T.graph in src/CoreKitActs.html (bar, picture, line plot; table/tally/list source beside the graph; tap the level; tell lines;
still model via TLCORE.graphModel + OneBite.html model hook; TLCORE.graphErr walked in tests/lib/onebite.js). Tests registered (coreacts
fixtures graph/grPic/grLine + bad data + tell/lower unit checks, onebite step, obquality lists). Real lesson MATH.STAT.L03.01: watch picture is a
real bar graph; do[0] builds Rebbe's graph from the table. Pictures looked at both sizes.
Next: full tests (4 parts, one at a time), fresh review, KIT-WISHLIST line 7 DONE + DESIGN make list, docs/screens/kit-graph JPGs, PR.
