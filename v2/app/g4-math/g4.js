/* v2/app/g4-math/g4.js: shared pieces of the Grade 4-5 Math lessons (seat 2L). Each lesson page loads stage.js, pv.js, this file, then its own <id>.js.
   G4.worked (I do: step by step), G4.big (a number line of text), G4.mixed (mixed review), G4.checkScreen, G4.done, G4.who, G4.shuf. */
(function () {
  var G4 = window.G4 = {};
  G4.big = function (t) { return '<div class="num" style="text-align:center">' + t + '</div>'; };
  G4.worked = function (sc, title, body, notes, end) {
    var k = 0;
    var pics = Array.isArray(body) ? body : null;   /* body may be one picture per step: it changes as he taps Show me */
    PV.show(sc, STAGE.say(title) + (pics ? '<div id="wkb">' + pics[0] + '</div>' : body) + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { if (pics) PV.$('#wkb').innerHTML = pics[Math.min(k, pics.length - 1)]; var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  /* P3 (M3e): two wrong numbers around a right one, so the right one is sometimes the smallest, the middle or the largest
     (when choices are listed in number order; most pages shuffle them, so this mostly varies the order of sizes). by: 'times' (a place too big or small: ÷10, ×10, ×100, ÷100) or a step to add (10,000). */
  G4.near = function (n, by) {
    var sets = by === 'times' ? [[n / 10, n * 10], [n * 10, n * 100], [n / 100, n / 10]] : [[n - by, n + by], [n + by, n + 2 * by], [n - 2 * by, n - by]];
    sets = sets.filter(function (d) { return d.every(function (x) { return x > 0 && Math.round(x) === x; }); });
    return sets[Math.floor(Math.random() * sets.length)];
  };
  G4.shuf = function (it) { var o = it.opts.map(function (x, i) { return [x, i]; }).sort(function () { return Math.random() - .5; }); it.right = o.map(function (x) { return x[1]; }).indexOf(it.right); it.opts = o.map(function (x) { return x[0]; }); return it; };
  /* G4.tens3(v, show, max): the right number and two decoys a place away (÷ 10, × 10, × 100 ...), with the right one at random the smallest,
     the middle or the biggest of the three, so he cannot pick the middle by habit (MISTAKES 3e). Decoys are whole and at most max. */
  G4.tens3 = function (v, show, max) { max = max || 1e10;
    var ways = [[v / 10, v * 10]];
    if (v * 100 <= max) ways.push([v * 10, v * 100]);
    if (v % 100 === 0 && v / 100 >= 1) ways.push([v / 10, v / 100]);
    var w = ways[Math.floor(Math.random() * ways.length)]; return [show(v), show(w[0]), show(w[1])]; };
  /* G4.near3(q, lo): q and two neighbours, q at random the smallest, middle or biggest (never below lo) */
  G4.near3 = function (q, lo) { lo = lo == null ? 1 : lo; var ways = [[q - 1, q + 1], [q + 1, q + 2]]; if (q - 2 >= lo) ways.push([q - 1, q - 2]);
    ways = ways.filter(function (w) { return w[0] >= lo && w[1] >= lo; }); var w = ways[Math.floor(Math.random() * ways.length)]; return [q, w[0], w[1]]; };
  G4.mixed = function (sc, items) {
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2e7a3c">Mixed review<span class="lvl">' + (i + 1) + ' of ' + items.length + '</span></p>' }); };
    one();
  };
  G4.checkScreen = function (S, checkSet, box) {
    S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
      PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
      PV.next('Start', function () { PV.check(sc, checkSet, function (st) { box.stars = st; PV.go(); }); });
    } });
  };
  G4.done = function (S, o, box) {
    S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
      PV.show(sc, STAGE.say(o.say) + '<div class="donepic"><img src="' + o.pic + '" alt="' + o.alt + '"><div>' + STAGE.finish(box.stars) + '</div></div>' +
        '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>' + o.title + '</b></p><div class="product">' +
        PV.log.product.map(function (p) { return '<div class="slip">' + p.who + '<b>' + p.slip + '</b></div>'; }).join('') + '</div>' +
        '<div class="home"><b>At home:</b> ' + o.home + '</div>');
      window.__pv.done = true;
    } });
  };
  G4.bigHead = function (pic, alt, line) { return { head: '<div class="guide"><img src="' + pic + '" alt="' + alt + '" style="border-radius:12px;width:96px;height:64px;object-fit:cover"><p style="margin:0">' + line + '</p></div>' }; };
  G4.oopsShow = function (pic, name, txt) { return '<div class="guide" style="justify-content:center"><img src="' + pic + '" alt="' + name + '" style="width:84px;height:84px;border-radius:50%;object-fit:cover"><div class="num">' + txt + '</div></div>'; };
})();
