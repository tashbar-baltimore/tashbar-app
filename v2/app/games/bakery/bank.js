/* v2/app/games/bakery/bank.js: THE BAKERY (seat GAME7, PROMPT-V6 section 3.5), the fractions game: the orders and THE JUDGE.
   One level per lesson, lowest first, at that lesson's own skill (docs/v2-all/pieces/bakery.md):
     B1  g1-math/half   MATH.GEO.L02.02  halves and quarters: cut a whole into equal parts
     B2  g2-math/frac1  BAKE.FRAC.L02    fair shares: halves, thirds, fourths (the lesson has no skill code, so the level has the game's own)
   The page never decides right or wrong: it sends BAKEBANK.judge(level, order number, what he did) and gets { ok, why, how } back.
   Order kinds (what his hands do):
     ['cut', n, ask, why]             a round pie on the counter: he drags the knife across it until it is n equal pieces.
                                      What he did = { cuts: [angles of the cuts from the middle, in degrees], off: true if a cut missed the middle }
     ['box', n, k, ask, why]          a pie already cut in n equal pieces: he lifts k of them into the box and sends it.  What he did = pieces lifted
     ['big', [a, b], ask, why]        two pies, one cut in a pieces, one in b: he hands over a piece from the one with BIGGER pieces.  What he did = the
                                      number of pieces of the pie he took it from
     ['share', rolls, plates, ask, why]  rolls on a tray: he deals them onto the plates until the tray is empty.  What he did = [rolls on each plate]
   Two-right test (PROMPT-V6 section 4), by hand on every order: a cut is right for every way of making n equal pieces (any angle, either
   cut first); a box is right only for k; a big is right only for the pie with fewer pieces (fewer pieces = bigger pieces, the two pies the
   same size); a share is right only when every plate has the same number. Nothing else on the screen is ever judged right. */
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
      ['cut', 4, 'The big Shabbos order! Cut it in quarters.', 'Quarters are <b>4 parts, the same size</b>. Two cuts through the middle.'],
      ['box', 2, 2, 'The shul wants the whole pie. Box both halves.', '<b>2 halves</b> make one whole.'],
      ['big', [4, 2], 'Avi wants the bigger piece. Give it to him.', 'A half is bigger than a quarter: the pie in <b>2 parts</b> has the big pieces.']
    ] },
    { id: 'B2', skill: 'BAKE.FRAC.L02', lesson: 'g2-math/frac1', name: 'Fair shares', words: NM2, items: [
      ['share', 6, 3, 'Six rolls for three families. Share them fairly.', 'Fair shares are <b>the same</b>: 2 rolls on each plate.'],
      ['cut', 3, 'Three brothers share this pie. Cut it in thirds.', 'Thirds are <b>3 equal parts</b>. Cut from the middle out, 3 times, evenly.'],
      ['box', 3, 1, 'Yaakov wants one third. Box it.', 'The pie is in 3 equal parts. <b>One part</b> is one third.'],
      ['cut', 4, 'Four cousins share this pie. Cut it in fourths.', 'Fourths are <b>4 equal parts</b>. Two cuts through the middle, across each other.'],
      ['big', [3, 4], 'Which piece is bigger? Give Chaim the bigger one.', 'A third is bigger than a fourth. <b>Fewer parts</b> means bigger parts.'],
      ['share', 8, 2, 'Eight rolls for two boys. Share them fairly.', 'Deal them out one at a time: <b>4 rolls each</b>.'],
      ['box', 4, 3, 'The Gold family wants 3 fourths. Box them.', '3 fourths is <b>3 of the 4</b> equal parts.'],
      ['cut', 3, 'The big Shabbos order! Cut it in thirds.', 'Thirds: <b>3 equal parts</b>, each cut from the middle to the edge.'],
      ['box', 3, 3, 'The shul wants the whole pie. Box all the thirds.', '<b>3 thirds</b> make one whole.'],
      ['share', 12, 4, 'Twelve rolls for four families. Share them fairly.', 'Fair shares: <b>3 rolls on each plate</b>.']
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
    share: ['Give one roll to each plate.', 'Go around again and again.', 'Stop when the tray is empty. Every plate has the same.'] };
  var by = {}; L.forEach(function (l, n) { l.n = n; by[l.id] = l; });
  window.BAKEBANK = {
    levels: L, by: by, NM: NM,
    words: function (lv, n) { return (by[lv] || L[0]).words[n]; },
    how: function (d) { return d[0] === 'cut' && d[1] === 3 ? HOW.cut3 : HOW[d[0]]; },
    judge: function (lv, i, did) {
      var l = by[lv], d = l && l.items[i]; if (!d) return { ok: false, why: '' };
      var ok = false;
      if (d[0] === 'cut') ok = cutOk(d[1], did);
      else if (d[0] === 'box') ok = +did === d[2];
      else if (d[0] === 'big') ok = +did === Math.min(d[1][0], d[1][1]);
      else if (d[0] === 'share') ok = Array.isArray(did) && did.length === d[2] && did.reduce(function (a, b) { return a + b; }, 0) === d[1] && did.every(function (x) { return x === d[1] / d[2]; });
      return { ok: ok, why: d[d.length - 1], how: window.BAKEBANK.how(d) };
    }
  };
})();
