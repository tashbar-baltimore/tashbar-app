/* v2/app/games/bakery/bank.js: THE BAKERY (seat GAME7, PROMPT-V6 section 3.5), the fractions game: the orders and THE JUDGE.
   One level per lesson, lowest first, at that lesson's own skill (docs/v2-all/pieces/bakery.md):
     B1  g1-math/half   MATH.GEO.L02.02  halves and quarters: cut a whole into equal parts
     B2  g2-math/frac1  BAKE.FRAC.L02    fair shares: halves, thirds, fourths (the lesson has no skill code, so the level has the game's own)
     B3E g3-math/frac3e MATH.FRAC.L04.02 name a fraction: the bottom counts equal parts, the top the parts we mean (taught before frac3a)
     B3  g3-math/frac3a MATH.FRAC.L04.01 fractions on a number line: count equal jumps from 0 (the 1.0 code the lesson names)
     B3B g3-math/frac3b MATH.FRAC.L04.03 equal fractions: the same amount from a tray cut in more (or fewer) pieces
     B3C g3-math/frac3c MATH.FRAC.L04.04 whole numbers as fractions: 8/4 = 2 whole trays
     B3D g3-math/frac3d MATH.FRAC.L04.05 compare two fractions with the same top or the same bottom
   The page never decides right or wrong: it sends BAKEBANK.judge(level, order number, what he did) and gets { ok, why, how } back.
   Order kinds (what his hands do):
     ['cut', n, ask, why]             a round pie on the counter: he drags the knife across it until it is n equal pieces.
                                      What he did = { cuts: [angles of the cuts from the middle, in degrees], off: true if a cut missed the middle }
     ['box', n, k, ask, why]          a pie already cut in n equal pieces: he lifts k of them into the box and sends it.  What he did = pieces lifted
     ['big', [a, b], ask, why]        two pies, one cut in a pieces, one in b: he hands over a piece from the one with BIGGER pieces.  What he did = the
                                      number of pieces of the pie he took it from
     ['line', d, a, ask, why]        a long babka over a line from 0 to 1 in d equal jumps: he slides the knife to a/d and cuts.  What he did =
                                      where he cut, 0 to 1 (right within a third of a jump of a/d: his hand is never exact, and the next mark is a whole jump away)
     ['jumps', d, a, ask, why]       the same babka with no marks: he makes the d equal jumps (− and +), then slides and cuts.  What he did = { parts, pos }
     ['tray', d, k, ask, why]         a long honey cake: he sets how many equal pieces (− and +), then lifts k.  What he did = { parts, lifted }
     ['equal', d1, k1, d2, ask, why]  the sold tray shows k1 of d1; his tray is cut in d2: he lifts the same amount.  What he did = pieces lifted
     ['wholes', d, n, ask, why]       trays of challah, each cut in d; the order is n/d: he sends whole trays.  What he did = trays sent
     ['cmp', [k1, d1], [k2, d2], ask, why]  two kugel pans the same size, k of d shaded on each: he hands over the bigger share.
                                      What he did = [k, d] of the pan he chose
     ['name', d, k, ask, why]         a long honey cake in d equal pieces, k of them in the box (shaded): he writes the box's label with − and +,
                                      the top and the bottom.  What he did = { top, bot }
     ['same', [k1, d1], [k2, d2], ask, why]  two kugel pans the same size: he hands over the bigger share, or rings "The same!" when the two
                                      cover the same (1/2 = 2/4).  What he did = 'same' or [k, d] of the pan he chose
     ['share', rolls, plates, ask, why]  rolls on a tray: he deals them onto the plates until the tray is empty.  What he did = [rolls on each plate]
   Two-right test (PROMPT-V6 section 4), by hand on every order: a cut is right for every way of making n equal pieces (any angle, either
   cut first); a box is right only for k; a big is right only for the pie with fewer pieces (fewer pieces = bigger pieces, the two pies the
   same size); a share is right only when every plate has the same number; a line cut is right only near a/d (every other mark is a whole jump away), and a jumps cut only with d jumps made and near a/d; a tray only for d pieces and k lifted; an equal only for
   the one count that covers the same (k1/d1 of d2 is always a whole number here); wholes only for n/d trays (always whole);
   cmp only for the bigger pan (never two equal shares: same top or same bottom, never both); name only for the top and bottom of the box; same only for Same! when the two shares are equal, else only the bigger pan. Nothing else on the screen is ever judged right. */
(function () {
  var NM = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['quarter', 'quarters'] };
  var NM2 = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'] };
  var L = [
    { id: 'B1', skill: 'MATH.GEO.L02.02', lesson: 'g1-math/half', name: 'Halves and quarters', words: NM, items: [
      ['cut', 2, 'Two brothers share this pie. Cut it in halves.', 'One cut right through the middle makes <b>2 equal parts</b>: halves.'],
      ['box', 2, 1, 'Zeidy wants one half. Box it.', 'The pie is in 2 equal parts. <b>One part</b> is one half.'],
      ['cut', 4, 'Four friends share this pie. Cut it in quarters.', 'Two cuts through the middle, across each other, make <b>4 equal parts</b>: quarters.'],
      ['box', 4, 1, 'Moshe wants one quarter. Box it.', 'The pie is in 4 equal parts. <b>One part</b> is one quarter.'],
      ['big', [2, 4], 'Reuven is very hungry. Give him the bigger piece.', 'A half is bigger than a quarter. <b>Fewer parts</b> means bigger parts.'],
      ['cut', 2, 'The Kahn twins want fair pieces. Cut it in halves.', 'Halves are <b>2 parts, the same size</b>. Cut through the middle.'],
      ['box', 4, 3, 'The Levin family wants 3 quarters. Box them.', '3 quarters is <b>3 of the 4</b> equal parts.'],
      ['cut', 4, 'Four cousins want fair pieces. Cut it in quarters.', 'Quarters are <b>4 parts, the same size</b>. Two cuts through the middle.'],
      ['box', 2, 2, 'The shul wants the whole pie. Box it.', 'The whole pie is <b>2 halves</b>. Box them both.'],
      ['box', 4, 2, 'Avi and Eli each want one quarter. Box 2 quarters.', 'The pie is in 4 equal parts. <b>2 parts</b> are 2 quarters.']
    ] },
    { id: 'B2', skill: 'BAKE.FRAC.L02', lesson: 'g2-math/frac1', name: 'Fair shares', words: NM2, items: [
      ['cut', 2, 'Two boys share this pie. Cut it in halves.', 'Halves are <b>2 equal parts</b>. One cut right through the middle.'],
      ['cut', 3, 'Three brothers share this pie. Cut it in thirds.', 'Thirds are <b>3 equal parts</b>. Cut from the middle out, 3 times, evenly.'],
      ['box', 3, 1, 'Yaakov wants one third. Box it.', 'The pie is in 3 equal parts. <b>One part</b> is one third.'],
      ['cut', 4, 'Four cousins share this pie. Cut it in fourths.', 'Fourths are <b>4 equal parts</b>. Two cuts through the middle, across each other.'],
      ['big', [3, 4], 'Which piece is bigger? Give Chaim the bigger one.', 'A third is bigger than a fourth. <b>Fewer parts</b> means bigger parts.'],
      ['box', 2, 1, 'Eli wants one half. Box it.', 'The pie is in 2 equal parts. <b>One part</b> is one half.'],
      ['box', 4, 3, 'The Gold family wants 3 fourths. Box them.', '3 fourths is <b>3 of the 4</b> equal parts.'],
      ['cut', 3, 'Three brothers want fair pieces. Cut it in thirds.', 'Thirds: <b>3 equal parts</b>, each cut from the middle to the edge.'],
      ['box', 3, 3, 'The shul wants the whole pie. Box it.', 'The whole pie is <b>3 thirds</b>. Box all 3.'],
      ['box', 4, 1, 'Moshe wants one fourth. Box it.', 'The pie is in 4 equal parts. <b>One part</b> is one fourth.']
    ] },
    { id: 'B3E', skill: 'MATH.FRAC.L04.02', lesson: 'g3-math/frac3e', name: 'Name the part', items: [
      ['tray', 4, 3, 'The Kahns want 3/4 of the honey cake.', 'The bottom, <b>4</b>: cut 4 equal pieces. The top, <b>3</b>: box 3 of them.'],
      ['tray', 3, 1, 'Zeidy wants 1/3 of the honey cake.', 'The bottom, <b>3</b>: cut 3 equal pieces. The top, <b>1</b>: box 1.'],
      ['tray', 5, 2, 'Moshe wants 2/5 of the honey cake.', 'The bottom, <b>5</b>: cut 5 equal pieces. The top, <b>2</b>: box 2.'],
      ['tray', 6, 5, 'The Levins want 5/6 of the honey cake.', 'The bottom, <b>6</b>: cut 6 equal pieces. The top, <b>5</b>: box 5.'],
      ['tray', 8, 3, 'Avi wants 3/8 of the honey cake.', 'The bottom, <b>8</b>: cut 8 equal pieces. The top, <b>3</b>: box 3.'],
      ['tray', 2, 1, 'Rabbi Stern wants 1/2 of the honey cake.', 'The bottom, <b>2</b>: cut 2 equal pieces. The top, <b>1</b>: box 1.'],
      ['tray', 6, 1, 'Chaim wants 1/6 of the honey cake.', 'The bottom, <b>6</b>: cut 6 equal pieces. The top, <b>1</b>: box 1.'],
      ['tray', 6, 4, 'The Levins want 4/6 of the honey cake.', 'The bottom, <b>6</b>: cut 6 equal pieces. The top, <b>4</b>: box 4 of them.'],
      ['tray', 8, 5, 'The Golds want 5/8 of the honey cake.', 'The bottom, <b>8</b>: cut 8 equal pieces. The top, <b>5</b>: box 5.'],
      ['tray', 3, 2, 'Yaakov wants 2/3 of the honey cake.', 'The bottom, <b>3</b>: cut 3 equal pieces. The top, <b>2</b>: box 2.'],
      ['name', 5, 2, 'The Kahns took 2 pieces. Write their label.', '5 equal pieces, 2 in the box: <b>2/5</b>. Top: in the box. Bottom: all the pieces.'],
      ['name', 8, 3, 'Avi took the dark pieces. Write his label.', '8 equal pieces, 3 in the box: <b>3/8</b>. Top: in the box. Bottom: all the pieces.'],
      ['name', 4, 3, 'Zeidy took the dark pieces. Write his label.', '4 equal pieces, 3 in the box: <b>3/4</b>. Top: in the box. Bottom: all the pieces.'],
      ['name', 6, 1, 'Chaim took one piece. Write his label.', '6 equal pieces, 1 in the box: <b>1/6</b>. Top: in the box. Bottom: all the pieces.'],
      ['name', 3, 2, 'The Golds took the dark pieces. Write their label.', '3 equal pieces, 2 in the box: <b>2/3</b>. Top: in the box. Bottom: all the pieces.'],
      ['name', 6, 5, 'Moshe took the dark pieces. Write his label.', '6 equal pieces, 5 in the box: <b>5/6</b>. Top: in the box. Bottom: all the pieces.']
    ] },
    { id: 'B3', skill: 'MATH.FRAC.L04.01', lesson: 'g3-math/frac3a', name: 'The babka line', items: [
      ['line', 4, 3, 'The Kahns want 3/4 of the babka. Cut there.', 'The line has 4 equal jumps. Count <b>3 jumps</b> from 0.'],
      ['line', 2, 1, 'Zeidy wants 1/2 of the babka. Cut there.', '2 equal jumps from 0 to 1. <b>1 jump</b> is 1/2.'],
      ['line', 3, 2, 'The Levins want 2/3 of the babka. Cut there.', '3 equal jumps. Count <b>2 jumps</b> from 0.'],
      ['line', 6, 5, 'Rabbi Stern wants 5/6 of the babka. Cut there.', '6 equal jumps. Count <b>5 jumps</b> from 0.'],
      ['line', 8, 3, 'Moshe wants 3/8 of the babka. Cut there.', '8 equal jumps. Count <b>3 jumps</b> from 0.'],
      ['line', 3, 1, 'Avi wants 1/3 of the babka. Cut there.', '3 equal jumps. <b>1 jump</b> from 0 is 1/3.'],
      ['line', 6, 5, 'Zeidy wants 5/6 of the babka. Cut there.', 'The line has 6 equal jumps. Count <b>5 jumps</b> from 0.'],
      ['line', 8, 6, 'The Golds want 6/8 of the babka. Cut there.', '8 equal jumps. Count <b>6 jumps</b> from 0.'],
      ['line', 6, 2, 'Chaim wants 2/6 of the babka. Cut there.', '6 equal jumps. Count <b>2 jumps</b> from 0.'],
      ['line', 4, 1, 'Yaakov wants 1/4 of the babka. Cut there.', '4 equal jumps. <b>1 jump</b> from 0 is 1/4.'],
      ['jumps', 3, 2, 'The marks wore off! Zeidy wants 2/3. Cut there.', '2/3: make <b>3 equal jumps</b>, then count 2 from 0.'],
      ['jumps', 4, 3, 'No marks on this one! Avi wants 3/4. Cut there.', '3/4: make <b>4 equal jumps</b>, then count 3 from 0.'],
      ['jumps', 6, 1, 'The marks wore off! Moshe wants 1/6. Cut there.', '1/6: make <b>6 equal jumps</b>, then count 1 from 0.'],
      ['jumps', 8, 5, 'No marks on this one! The Golds want 5/8. Cut there.', '5/8: make <b>8 equal jumps</b>, then count 5 from 0.']
    ] },
    { id: 'B3B', skill: 'MATH.FRAC.L04.03', lesson: 'g3-math/frac3b', name: 'The same amount', items: [
      ['equal', 2, 1, 4, 'Mrs. Kahn got 1/2 of a tray. Box the same amount.', '1/2 = 2/4: <b>2 of the 4</b> pieces cover the same.'],
      ['equal', 3, 1, 6, 'Zeidy got 1/3 of a tray. Box the same amount.', '1/3 = 2/6: <b>2 of the 6</b> pieces cover the same.'],
      ['equal', 4, 3, 8, 'The Levins got 3/4 of a tray. Box the same amount.', '3/4 = 6/8: <b>6 of the 8</b> pieces cover the same.'],
      ['equal', 2, 1, 6, 'Moshe got 1/2 of a tray. Box the same amount.', '1/2 = 3/6: <b>3 of the 6</b> pieces cover the same.'],
      ['equal', 3, 2, 6, 'Avi got 2/3 of a tray. Box the same amount.', '2/3 = 4/6: <b>4 of the 6</b> pieces cover the same.'],
      ['equal', 4, 1, 8, 'Chaim got 1/4 of a tray. Box the same amount.', '1/4 = 2/8: <b>2 of the 8</b> pieces cover the same.'],
      ['equal', 2, 1, 8, 'Rabbi Stern got 1/2 of a tray. Box the same amount.', '1/2 = 4/8: <b>4 of the 8</b> pieces cover the same.'],
      ['equal', 4, 2, 8, 'The Golds got 2/4 of a tray. Box the same amount.', '2/4 = 4/8: <b>4 of the 8</b> pieces cover the same.'],
      ['equal', 2, 1, 6, 'The shul got 1/2 of a tray. Box the same amount.', '1/2 = 3/6: <b>3 of the 6</b> pieces cover the same.'],
      ['same', [1, 2], [2, 4], 'Two pans of kugel. Give the bigger share, or ring Same!', '1/2 = 2/4: <b>the same</b> amount of kugel.'],
      ['same', [2, 3], [4, 6], 'Two pans of kugel. Give the bigger share, or ring Same!', '2/3 = 4/6: <b>the same</b> amount of kugel.'],
      ['same', [2, 4], [3, 8], 'Two pans of kugel. Give the bigger share, or ring Same!', '2/4 = 4/8, more than 3/8: <b>2/4 is bigger</b>.'],
      ['same', [3, 4], [6, 8], 'Two pans of kugel. Give the bigger share, or ring Same!', '3/4 = 6/8: <b>the same</b> amount of kugel.'],
      ['same', [1, 3], [3, 6], 'Two pans of kugel. Give the bigger share, or ring Same!', '1/3 = 2/6, less than 3/6: <b>3/6 is bigger</b>.'],
      ['same', [4, 8], [1, 2], 'Two pans of kugel. Give the bigger share, or ring Same!', '4/8 = 1/2: <b>the same</b> amount of kugel.']
    ] },
    { id: 'B3C', skill: 'MATH.FRAC.L04.04', lesson: 'g3-math/frac3c', name: 'Whole trays', items: [
      ['wholes', 4, 8, 'The shul wants 8/4 of a tray. Send whole trays.', '8/4: 8 fourths, 4 in each tray. <b>2 whole trays</b>.'],
      ['wholes', 4, 4, 'Zeidy wants 4/4 of a tray. Send whole trays.', '4/4: all 4 fourths of one tray. <b>1 whole tray</b>.'],
      ['wholes', 2, 6, 'The Kahns want 6/2 of a tray. Send whole trays.', '6/2: 6 halves, 2 in each tray. <b>3 whole trays</b>.'],
      ['wholes', 3, 6, 'The Levins want 6/3 of a tray. Send whole trays.', '6/3: 6 thirds, 3 in each tray. <b>2 whole trays</b>.'],
      ['wholes', 6, 6, 'Moshe wants 6/6 of a tray. Send whole trays.', '6/6: all 6 sixths of one tray. <b>1 whole tray</b>.'],
      ['wholes', 3, 9, 'The yeshiva wants 9/3 of a tray. Send whole trays.', '9/3: 9 thirds, 3 in each tray. <b>3 whole trays</b>.'],
      ['wholes', 2, 4, 'Avi wants 4/2 of a tray. Send whole trays.', '4/2: 4 halves, 2 in each tray. <b>2 whole trays</b>.'],
      ['wholes', 4, 12, 'The yeshiva lunch wants 12/4 of a tray. Send whole trays.', '12/4: 12 fourths, 4 in each tray. <b>3 whole trays</b>.'],
      ['wholes', 8, 8, 'Chaim wants 8/8 of a tray. Send whole trays.', '8/8: all 8 eighths of one tray. <b>1 whole tray</b>.'],
      ['wholes', 6, 12, 'Rabbi Stern wants 12/6 of a tray. Send whole trays.', '12/6: 12 sixths, 6 in each tray. <b>2 whole trays</b>.']
    ] },
    { id: 'B3D', skill: 'MATH.FRAC.L04.05', lesson: 'g3-math/frac3d', name: 'Which is more?', items: [
      ['cmp', [1, 4], [1, 2], 'Chaim is hungry. Give him the bigger share.', '1/2 is more than 1/4. Both take 1 piece. <b>Fewer cuts make bigger pieces</b>.'],
      ['cmp', [3, 8], [5, 8], 'Avi wants more kugel. Give him the bigger share.', '5/8 is more than 3/8. Same bottom: <b>more pieces is more</b>.'],
      ['cmp', [2, 3], [2, 6], 'Moshe wants the bigger share. Give it to him.', '2/3 is more than 2/6. Both take 2 pieces. <b>Thirds are bigger than sixths</b>.'],
      ['cmp', [1, 6], [4, 6], 'Zeidy wants the bigger share. Give it to him.', '4/6 is more than 1/6. Same bottom: <b>4 pieces beat 1</b>.'],
      ['cmp', [3, 4], [3, 8], 'The Kahns want the bigger share. Give it to them.', '3/4 is more than 3/8. Both take 3 pieces. <b>Fourths are bigger than eighths</b>.'],
      ['cmp', [2, 4], [3, 4], 'Yaakov wants more kugel. Give him the bigger share.', '3/4 is more than 2/4. Same bottom: <b>more pieces is more</b>.'],
      ['cmp', [1, 3], [1, 8], 'The Golds want the bigger share. Give it to them.', '1/3 is more than 1/8. Both take 1 piece. <b>Fewer cuts make bigger pieces</b>.'],
      ['cmp', [5, 6], [2, 6], 'The shul wants the bigger share. Give it to them.', '5/6 is more than 2/6. Same bottom: <b>5 pieces beat 2</b>.'],
      ['cmp', [2, 8], [2, 4], 'Rabbi Stern wants the bigger share. Give it to him.', '2/4 is more than 2/8. Both take 2 pieces. <b>Fourths are bigger than eighths</b>.'],
      ['cmp', [1, 2], [1, 3], 'Eli wants the bigger share. Give it to him.', '1/2 is more than 1/3. Both take 1 piece. <b>Halves are bigger than thirds</b>.']
    ] }
  ];
  /* the cut: n cuts from the middle, the pieces between them all the same size (each within 12% of a fair piece; a cut by hand is never exact) */
  function cutOk(n, did) {
    if (!did || did.off) return false;
    var a = (did.cuts || []).map(function (x) { return ((x % 360) + 360) % 360; }).sort(function (p, q) { return p - q; });
    if (a.length !== n) return false;
    var fair = 360 / n, tol = fair * 0.12;
    for (var i = 0; i < n; i++) { var gap = (i + 1 < n ? a[i + 1] : a[0] + 360) - a[i]; if (Math.abs(gap - fair) > tol) return false; }
    return true;
  }
  var HOW = {
    cut: ['Find the middle of the pie.', 'Cut from edge to edge, right through the middle.', 'Check: are all the pieces the same size?'],
    cut3: ['Start each cut at the middle of the pie.', 'Cut out to the edge, 3 times.', 'Space them out so the 3 pieces match.'],
    box: ['Read the order: how many pieces?', 'Tap that many pieces to lift them.', 'Then send the box.'],
    big: ['Look at both pies. They are the same size.', 'The pie with fewer pieces has bigger pieces.', 'Give a piece from that pie.'],
    line: ['Find 0 and 1 at the ends.', 'The bottom number tells how many equal jumps.', 'Count the top number of jumps from 0. Cut there.'],
    jumps: ['The bottom number: how many equal jumps.', 'Tap + until the babka has that many.', 'Count the top number of jumps from 0. Cut there.'],
    tray: ['The bottom number: how many equal pieces.', 'Cut the cake into that many.', 'The top number: how many to box.'],
    equal: ['Look at the tray that was sold.', 'Lift pieces from your tray.', 'Stop when you cover the same amount.'],
    wholes: ['The bottom number: pieces in one tray.', 'The top number: pieces in the order.', 'How many full trays make that many pieces?'],
    cmp: ['Same bottom? More pieces is more.', 'Same number on top? The pan cut in fewer pieces has bigger pieces.', 'Give the pan with more kugel.'],
    name: ['Count all the pieces: that is the bottom number.', 'Count the dark pieces in the box: that is the top number.', 'Set the top and the bottom, then label the box.'],
    same: ['Look how much of each pan is dark.', 'Cut each piece of the first pan in 2. Do they match?', 'The same amount? Ring Same! If not, give the bigger.'],
    rush: ['Count all the equal pieces: that is the bottom.', 'Count the dark pieces: that is the top.', 'Tap the ticket that says it. Let the others go by.'],
    share: ['Give one roll to each plate.', 'Go around again and again.', 'Stop when the tray is empty. Every plate has the same.'] };
  /* REV3 (suspense): the last level, the Erev Shabbos rush. The gabbai's list mixes every kind of order from Grade 2 and 3; it plays
     as a rush from the first order (the clock is late, boss music) and ends with its own two-part kiddush. */
  var TRAP = { left: 'That counts the light pieces. Count the dark ones.', whole: 'That is the whole cake. Count only the dark pieces.',
    size: 'Count all the pieces. That tells their name.', flip: 'Top: the dark pieces. Bottom: all the pieces.',
    rest: 'The bottom counts all the pieces, dark ones too.', lines: 'Count the pieces, not the cut lines.', other: 'Count the dark pieces, then all the pieces.' };
  var take = function (id, ix) { var l = L.filter(function (x) { return x.id === id; })[0]; return ix.map(function (i) { return l.items[i].slice(); }); };
  L.push({ id: 'B4', skill: 'BAKE.FINAL.L4', lesson: 'g3-math/frac3d', name: 'The Erev Shabbos rush', boss: true, words: NM2,
    items: [].concat(take('B2', [1, 4]), take('B3E', [0, 5]), take('B3', [2, 6]), take('B3B', [3, 11]), take('B3C', [2, 6]), take('B3D', [4, 8])) });
  /* M5-REV2: the kiddush, the last order of every morning, is ONE order for the shul in two parts (never another customer's name).
     Its two items sit at the end of items (l.kid holds their places); they are never used as an ordinary or review order. */
  var KD = {
    B1: [['cut', 4, "The shul's kiddush pie! Cut it in quarters for the tables.", 'Quarters are <b>4 equal parts</b>: one cut down the middle, one across.'],
      ['box', 4, 1, "Now box 1 quarter of the kiddush pie for the Rav's table.", 'The pie is in 4 equal parts. <b>One part</b> is one quarter.']],
    B2: [['cut', 3, "The shul's kiddush pie! Cut it in thirds.", 'Thirds are <b>3 equal parts</b>. Cut from the middle out, 3 times, evenly.'],
      ['box', 3, 1, "Now box 1 third of the kiddush pie for the Rav's table.", 'The pie is in 3 equal parts. <b>One part</b> is one third.']],
    B3E: [['tray', 6, 5, "The shul's kiddush honey cake: box 5/6 of it.", 'The bottom, <b>6</b>: cut 6 equal pieces. The top, <b>5</b>: box 5 of them.'],
      ['name', 6, 1, "The Rav's piece of the kiddush cake is in the box. Write its label.", '6 equal pieces, 1 in the box: <b>1/6</b>. Top: in the box. Bottom: all the pieces.']],
    B3: [['line', 8, 5, "The shul's kiddush babka. Cut it at 5/8.", 'The line has 8 equal jumps. Count <b>5 jumps</b> from 0.'],
      ['jumps', 8, 3, 'A second kiddush babka, with no marks. Cut it at 3/8.', 'Make <b>8 equal jumps</b>. Then count 3 jumps from 0.']],
    B3B: [['equal', 3, 2, 6, 'The shul ordered 2/3 of a tray for the kiddush. Box the same amount.', '2/3 = 4/6: <b>4 of the 6</b> pieces cover the same.'],
      ['same', [4, 6], [2, 3], 'The shul checks two kiddush pans. Give the bigger share, or ring Same!', '4/6 = 2/3: <b>the same</b> amount of kugel.']],
    B3C: [['wholes', 6, 18, "The shul's kiddush wants 18/6 of a tray. Send whole trays.", '18/6: 18 sixths, 6 in each tray. <b>3 whole trays</b>.'],
      ['wholes', 3, 3, "And 3/3 of a tray for the Rav's table. Send whole trays.", '3/3: all 3 thirds of one tray. <b>1 whole tray</b>.']],
    B4: [['cut', 4, "The big Shabbos kiddush! Cut the pie in fourths.", 'Fourths are <b>4 equal parts</b>: one cut down the middle, one across.'],
      ['box', 4, 3, 'Now box 3 fourths of the kiddush pie for the tables.', '3 fourths is <b>3 of the 4</b> equal parts.']],
    B3D: [['cmp', [5, 8], [7, 8], 'Kiddush table 1 needs the bigger share. Give it.', '7/8 is more than 5/8. Same bottom: <b>7 pieces beat 5</b>.'],
      ['cmp', [1, 4], [1, 6], 'Kiddush table 2 needs the bigger share too. Give it.', '1/4 is more than 1/6. Both take 1 piece. <b>Fourths are bigger than sixths</b>.']] };
  L.forEach(function (l) { var k = KD[l.id]; if (k) { l.kid = [l.items.length, l.items.length + 1]; l.items = l.items.concat(k); } });
  var by = {}; L.forEach(function (l, n) { l.n = n; by[l.id] = l; });
  window.BAKEBANK = {
    levels: L, by: by, NM: NM,
    words: function (lv, n) { return (by[lv] || L[0]).words[n]; },
    how: function (d) { return d[0] === 'cut' && d[1] === 3 ? HOW.cut3 : HOW[d[0]]; },
    /* G-BAKE TICKET RUSH (focus training, docs/games/FOCUS-TRAINING.md; only after a morning he did well, on the skill already taught):
       a cake on the counter with some pieces dark (in the box); order tickets slide along the rail; ONE names the dark part. The others
       are the real mistakes for naming a part: counting the pieces left, the whole, a different size of piece, the top and bottom
       swapped, the bottom counting only the pieces left, counting the cut lines. rush(lv) makes a round; judgeRush says right or wrong. */
    rush: function (lv) {
      var l = by[lv] || L[0], W = l.id === 'B1' ? NM : l.id === 'B2' ? NM2 : null, ds = l.id === 'B1' ? [2, 4] : l.id === 'B2' ? [2, 3, 4] : [3, 4, 5, 6, 8],
        rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; }, d = rnd(ds), k = 1 + Math.floor(Math.random() * (d - 1));
      if (l.id === 'B1' && d === 4 && k === 2) k = rnd([1, 3]);   /* 2 quarters is 1 half: no fair look-alike for it in Grade 1 */
      var name = function (t, b) { return W ? t + ' ' + (W[b] ? W[b][t === 1 ? 0 : 1] : '') : t + '/' + b; }, right = name(k, d), looks = [], add = function (t, why) { if (t && t !== right && !looks.some(function (x) { return x.t === t; })) looks.push({ t: t, trap: why }); };
      add(name(d - k, d), 'left');
      if (W) { ds.forEach(function (b) { if (b !== d && k < b) add(name(k, b), 'size'); }); add(name(d, d), 'whole'); }
      else { add(d + '/' + k, 'flip'); if (d - k !== k) add(k + '/' + (d - k), 'rest'); add(k + '/' + (d + 1), 'lines'); add(d + '/' + d, 'whole'); }
      return { lv: l.id, d: d, k: k, model: W ? 'pie' : 'bar', right: right, looks: looks,
        why: W ? 'The cake is in <b>' + d + ' equal parts</b>; <b>' + k + '</b> ' + (k === 1 ? 'is' : 'are') + ' dark: ' + right + '.' : '<b>' + d + '</b> equal pieces in all (the bottom), <b>' + k + '</b> dark (the top): <b>' + right + '</b>.' };
    },
    judgeRush: function (r, t) {
      var ok = !!r && t === r.right, hit = r && r.looks.filter(function (x) { return x.t === t; })[0];
      return { ok: ok, why: r ? r.why : '', trap: ok ? '' : hit ? hit.trap : 'other', how: HOW.rush, coach: ok ? '' : TRAP[hit ? hit.trap : 'other'] };
    },
    judge: function (lv, i, did) {
      var l = by[lv], d = l && l.items[i]; if (!d) return { ok: false, why: '' };
      var ok = false;
      if (d[0] === 'cut') ok = cutOk(d[1], did);
      else if (d[0] === 'box') ok = +did === d[2];
      else if (d[0] === 'big') ok = +did === Math.min(d[1][0], d[1][1]);
      else if (d[0] === 'line') ok = typeof did === 'number' && Math.abs(did - d[2] / d[1]) <= 1 / (3 * d[1]);
      else if (d[0] === 'jumps') ok = !!did && did.parts === d[1] && Math.abs(did.pos - d[2] / d[1]) <= 1 / (3 * d[1]);
      else if (d[0] === 'tray') ok = !!did && did.parts === d[1] && did.lifted === d[2];
      else if (d[0] === 'equal') ok = +did * d[1] === d[2] * d[3];
      else if (d[0] === 'wholes') ok = +did * d[1] === d[2];
      else if (d[0] === 'cmp') { var big = d[1][0] * d[2][1] > d[2][0] * d[1][1] ? d[1] : d[2]; ok = Array.isArray(did) && did[0] === big[0] && did[1] === big[1]; }
      else if (d[0] === 'name') ok = !!did && did.top === d[2] && did.bot === d[1];
      else if (d[0] === 'same') { var c = d[1][0] * d[2][1] - d[2][0] * d[1][1], bg = c > 0 ? d[1] : d[2]; ok = c === 0 ? did === 'same' : Array.isArray(did) && did[0] === bg[0] && did[1] === bg[1]; }
      else if (d[0] === 'share') ok = Array.isArray(did) && did.length === d[2] && did.reduce(function (a, b) { return a + b; }, 0) === d[1] && did.every(function (x) { return x === d[1] / d[2]; });
      return { ok: ok, why: d[d.length - 1], how: window.BAKEBANK.how(d) };
    }
  };
})();
