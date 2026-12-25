/* v2/app/g3-math/frac3b.js: Grade 3 Math, Unit 4, Lesson 13, from 1.0 MATH.FRAC.L04.03 ("Equal fractions cover the same amount").
   I can find equal fractions: the same share with a new name. Builds on frac3a (fractions on a number line).
   Story: pizza trays at the Chanukah party. New kind `fbar` (pv.js): the top tray shows a fraction; his tray is cut in more pieces; he shades until it covers the same.
   Big moment: make five shares fair; a wrong shade says how much he covered. Template: docs/v2-g2-math/LESSON-TEMPLATE.md.
   Scene (S1, seat L23-G3 2026-12-22): the story picture stays; the fraction model he works on sits on a board in it (PV.run board), and each first-try right answer adds a slice of pizza on the shelf. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/core-math-frac0403-today.webp', eli: '/pics/core-f-cast-eli.webp', avi: '/pics/core-f-cast-avi.webp', shmuli: '/pics/core-f-cast-shmuli.webp' };
  var PAIRS = [[1, 2, 4], [1, 2, 6], [1, 2, 8], [1, 3, 6], [2, 3, 6], [1, 4, 8], [3, 4, 8], [2, 4, 8], [1, 2, 10], [2, 5, 10]];
  var turn = 0, NM = { 2: 'half', 3: 'third', 4: 'fourth', 5: 'fifth' };
  document.head.insertAdjacentHTML('beforeend', '<style>.cards.who .card b{font-size:24px;line-height:1.2}.cards.who .card img{width:56px;height:84px}.cards.who .card{padding:6px 10px}</style>');   /* review 8: the Who's right cards fit at 768 */
  var bars = function (d1, a1, d2, a2) { return '<div class="fbars"><div class="fbrow"><span class="fbl">' + a1 + '/' + d1 + '</span><div class="fbar">' + PV.fbarH(d1, a1) + '</div></div>' +
    '<div class="fbrow"><span class="fbl">' + (a2 || '?') + '/' + d2 + '</span><div class="fbar mine">' + PV.fbarH(d2, a2) + '</div></div></div>'; };
  var I = {
    cover: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], n = a * d / b; return { kind: 'fbar', a: a, b: b, d: d, n: n, say: 'Shade the same as ' + a + '/' + b + '.', short: 'cover ' + p.join('/'),
      why: 'Each ' + NM[b] + ' is cut in ' + d / b + '. ' + a + ' × ' + d / b + ' = ' + n + ': <b>' + a + '/' + b + ' = ' + n + '/' + d + '</b>.' }; },
    name: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], n = a * d / b, t = d / b; return { kind: 'pad', n: n, say: a + '/' + b + ' = ?/' + d, short: 'name ' + p.join('/'),
      show: '<div class="num" style="text-align:center">' + a + '/' + b + ' = <span style="color:#e0452b">?</span>/' + d + '</div>', why: b + ' × ' + t + ' = ' + d + ', so ' + a + ' × ' + t + ' = <b>' + n + '</b>.' }; },
    same: function (p) { p = p || PV.pick(PAIRS); var a = p[0], b = p[1], d = p[2], ok = R(0, 1), n = ok ? a * d / b : a * d / b + PV.pick([-1, 1]); if (n < 1) { n = a * d / b; ok = 1; }
      var first = I.cover(p); first.say = 'Shade ' + a + '/' + b + ' in ' + d + ' pieces.';
      first.then = { kind: 'pick', say: 'Are ' + a + '/' + b + ' and ' + n + '/' + d + ' the same share?', show: '<div class="num" style="text-align:center">' + a + '/' + b + ' &nbsp; and &nbsp; ' + n + '/' + d + '</div>',
        opts: ['Yes, the same', 'No, ' + n + '/' + d + ' is more', 'No, ' + n + '/' + d + ' is less'], keep: true, right: ok ? 0 : (n * b > a * d ? 1 : 2), n: ok ? 'yes' : (n * b > a * d ? 'more' : 'less'), short: 'same ' + a + b + n + d,
        why: a + '/' + b + ' = ' + a * d / b + '/' + d + '. ' + (ok ? '<b>Yes</b>, the same.' : '<b>No</b>, ' + n + '/' + d + ' is ' + (n * b > a * d ? 'more' : 'less') + '.') }; return first; }
  };
  var KEPT = PV.keep(I, function (it) { var k = it.kind; return k === 'fline' || k === 'fcut' ? it.a + '/' + it.d : k === 'fbar' ? it.n + '/' + it.d : k === 'trays' ? it.n + '/' + it.b : k === 'fcmp' ? it.a1 + '/' + it.b1 + it.n + it.a2 + '/' + it.b2 : null; });   /* the grower shows the fractions he made (review l23g3-s1-fresh3) */
  var LEVELS = [
    { name: 'Level 1: one piece', n: 2, gen: function (k) { return [function () { return I.cover([[1, 2, 4], [1, 2, 6], [1, 2, 8]][turn++ % 3]); }, function () { return I.cover([1, 3, 6]); }, function () { return I.cover([1, 4, 8]); }, function () { return I.cover([1, 2, 10]); }][k](); } },
    { name: 'Level 2: more than one piece', n: 2, gen: function (k) { return [function () { return I.cover(PV.pick([[2, 3, 6], [3, 4, 8], [2, 5, 10]])); }, I.same, function () { return I.name(); }, function () { return I.cover(); }][k](); } },
    { name: 'Level 3: find the same share', n: 2, gen: function (k) { return [function () { return I.name(); }, function () { return I.cover(); }, function () { return I.name(); }, I.same][k](); } }
  ];
  /* THE CHECK SETS (FIX-FRAC3B-SETB r2, 2026-12-25, REV-FIX-FRAC3B-SETB MUST 1). PV.check may call checkSet up to 12 times for ONE set, so a
     set is made once per round and kept (every call in that round gets the same set); the round moves on only when he has been asked a
     question of it (its items carry ckRound). Set A is fixed (fresh: none of it was shown before). Every later set: no question he was
     asked in an earlier set (same kind and same numbers), no fact twice in a set, none of the facts that ended the set before (that set's
     answers were just shown) as its first question, the facts of the set just done only when nothing else is left, at most 2 halves. */
  var CK_PAIRS = PAIRS.concat([[1, 5, 10], [3, 5, 10], [4, 5, 10]]);   /* the check's own pool: 13 facts, so three sets need no question twice (fifths are in this lesson: 2/5 = 4/10) */
  var we3seen = [];   /* the same-share pairs we3 walked him through (its short does not name the pair) */
  var ckR = -1, ckSet = null, ckAsked = {}, ckPrev = [], ckBusy = false;
  var ckKey = function (k, p) { return k + ' ' + p.join('/'); };
  var ckTag = function (x, r) { x.ckRound = r; if (x.then) x.then.ckRound = r; return x; };
  var ckMake = function (r) {
    if (!r) return [I.cover([1, 4, 8]), I.name([1, 3, 6]), I.same([2, 4, 8]), I.cover([3, 4, 8]), I.name([3, 5, 10]), I.cover([1, 2, 6])];   /* REV-FIX-FRAC3B-SETB-4 SHOULD kept on purpose: 1/2 in 6 is what we2 worked out, but the practice comes in between; giving set A a fresh pair here leaves set C, right after the reteach, short of fresh pairs (probe: reteach questions in C 0 -> 3) */   /* REV-FIX-FRAC3B-SETB-3 SHOULD: not 2/3 = ?/6, which we4 just walked him through (4/6) */   /* FRESH CHECK 2026-12-23: the first was we1 itself (1/2 in 4); 1/4 in 8 is new to him */
    var kinds = ['cover', 'name', 'same', 'cover', 'name', 'cover'], used = [], usedAns = [], nKind = { cover: 0, name: 0, same: 0 }, out = [], halves = 0, tail = ckPrev.slice(-2).map(String);
    try { var ai = window.__ai && /(\d+\/\d+\/\d+)/.exec(window.__ai.short || ''); if (ai) tail.push(ai[1].split('/').map(Number).join()); } catch (e) {}
    var seen = {}; try { Object.keys(PV._shown || {}).forEach(function (q) { var m = /"short":"(cover|name) (\d+\/\d+\/\d+)"/.exec(q); if (m) ['cover', 'name', 'same'].forEach(function (k) { seen[k + ' ' + m[2]] = 1; }); }); } catch (e) {}
    we3seen.forEach(function (p) { ['cover', 'name', 'same'].forEach(function (k) { seen[ckKey(k, p)] = 1; }); });
    var seenA = {}; Object.keys(seen).forEach(function (q) { var x = q.split(' ')[1].split('/').map(Number); seenA[x[0] * x[2] / x[1] + '/' + x[2]] = 1; });   /* the answers he was shown (n of d): 1/2 = 4/8 shown means 2/4 = ?/8 is not new */   /* REV-FIX-FRAC3B-SETB-3: a pair he was walked through (warm-up, I do, we do, and the reteach just before set C) is not asked again in any form (same answer) while a fresh one is left */
    kinds.forEach(function (k, i) {
      var best = null, bs = Infinity, bk = k;
      ['cover', 'name', 'same'].forEach(function (kk) { CK_PAIRS.forEach(function (p) {   /* REV-FIX-FRAC3B-SETB-4: the pool is every equal pair with a bottom up to 10 (13), so when a slot's own kind has no fresh pair left it asks a fresh pair in another kind (a small cost, and a kind used 3 times costs a little more, but less than a pair he was shown) */
        if (used.indexOf(String(p)) >= 0) return;
        var an = p[0] * p[2] / p[1] + '/' + p[2];   /* REV-FIX-FRAC3B-SETB-4: a question of the set just done costs 100; one asked in an older set (set A, before the practice and set B) costs 30, so even with the small costs it stays under a pair he was just shown (50): when nothing fresh is left, set C asks again from set A rather than right after the reteach */
        var sc = (kk !== k ? 5 : 0) + (nKind[kk] >= 3 ? 15 : 0) + (usedAns.indexOf(an) >= 0 ? 300 : 0) + (ckAsked[ckKey(kk, p)] ? (ckAsked[ckKey(kk, p)] === r ? 100 : 30) : 0) + (ckPrev.map(String).indexOf(String(p)) >= 0 ? 10 : 0) + (i === 0 && tail.indexOf(String(p)) >= 0 ? 1000 : 0) + (seen[ckKey(kk, p)] || seenA[p[0] * p[2] / p[1] + '/' + p[2]] ? 50 : 0) + (p[0] * 2 === p[1] && halves >= 2 ? 20 : 0) + Math.random();
        if (sc < bs) { bs = sc; best = p; bk = kk; } }); });
      used.push(String(best)); usedAns.push(best[0] * best[2] / best[1] + '/' + best[2]); nKind[bk]++; if (best[0] * 2 === best[1]) halves++;   /* 2/4 is a half too */
      out.push(bk === 'same' ? I.same(best) : I[bk](best)); });
    return out; };
  var checkSet = function () {
    /* r3 (REV-FIX-FRAC3B-SETB-2 MUST): a new round starts on the first call after PV.check's draw loop (it calls up to 12 times in one go);
       the item last asked is no guide, since 'Learn it again' asks reteach questions between two sets */
    if (!ckBusy) { ckBusy = true; setTimeout(function () { ckBusy = false; }, 0);
      if (ckSet) ckSet.forEach(function (x) { var m = /^(cover|name) (\d+\/\d+\/\d+)/.exec(x.short || ''); if (m) { ckAsked[(x.then ? 'same' : m[1]) + ' ' + m[2]] = ckR + 1; if (m[1] === 'cover') { ckAsked['cover ' + m[2]] = ckR + 1; ckAsked['same ' + m[2]] = ckR + 1; } } });   /* a same-share question shades the bar too: it counts as that cover, and a cover as that same-share */
      if (ckSet) ckPrev = ckSet.map(function (x) { var m = /(\d+)\/(\d+)\/(\d+)/.exec(x.short || ''); return m ? [+m[1], +m[2], +m[3]] : []; });
      ckR++; ckSet = ckMake(ckR).map(function (x) { return ckTag(x, ckR); }); }
    return ckSet.map(function (x) { return x; }); };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Pizza for Chanukah', run: function (sc) {
    PV.show(sc, STAGE.say('Two <em>pizza shares</em>.') + '<img src="' + PIC.scene + '" alt="Two boys hold up pizza pieces to compare them, with one pizza cut in halves and one cut in quarters" style="display:block;max-width:100%;max-height:150px;margin:0 auto 6px;border-radius:12px">' +
      PV.pair([{ text: 'Nachman takes <b>1/2</b>.' }, { text: 'Dovid takes <b>2/4</b>.' }], 'The trays are the same size. Did Nachman get more?', 'The question'));
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Pizza for Chanukah', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Did Nachman get more?', show: bars(2, 1, 4, 2), opts: ['Nachman got more', 'The same', 'Dovid got more'], right: 1, n: 'the same',
      why: '2/4 covers just as much as 1/2: <b>the same</b>.', pay: 'The same! 2/4 = 1/2.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'fline', mode: 'place', d: 4, a: 3, say: 'Warm-up! Tap the mark for 3/4.', why: '4 jumps to 1. Count 3: <b>3/4</b>.', pay: '3/4!' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, say: 'Warm-up! What is 4 × 3?', show: '<div class="num" style="text-align:center">4 × 3 = <span style="color:#e0452b">?</span></div>', why: '4 × 3 = <b>12</b>.', pay: '12!' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, body, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + body + '<ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length - 1) PV.next('Show me', function () { k++; mark(); }); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    mark();
  };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me plays the way on the picture's board (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: the same share', run: function (sc) {
    PV.playDemo(sc, 'Shade the same as <em>1/2</em>.', I.cover([1, 2, 4]), [
      { line: 'My tray is cut in 4.' },
      { line: 'I shade until it covers the half.', sel: ['[data-fb="1"]', '[data-fb="2"]'] },
      { line: '2 of 4 covers the same: <b>1/2 = 2/4</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Shade until the two trays line up.', false]; var it = I.cover([1, 2, 4]); it.pay = '2/4 = 1/2!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: cut every piece', run: function (sc) {
    PV.playDemo(sc, 'Shade the same as <em>2/3</em>.', I.cover([2, 3, 6]), [
      { line: 'Each third is cut in 2. 3 × 2 = 6 pieces.' },
      { line: '2 thirds: 2 × 2 = 4 pieces. I shade 4.', sel: ['[data-fb="1"]', '[data-fb="2"]', '[data-fb="3"]', '[data-fb="4"]'] },
      { line: 'They cover the same: <b>2/3 = 4/6</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { we3seen.push([1, 2, 6]);   /* REV-FIX-FRAC3B-SETB-4 MUST: Who's right? works out 1/2 = 3/6; it has no short, so its pair is named here */ PV.nextHint = ['Each half is cut in 3. Count the pieces.', true];
    PV.ask(sc, { kind: 'who', say: 'Each half is cut in 3 pieces. What is the same as 1/2? Who\'s right?', show: bars(2, 1, 6, 0),
      opts: [{ name: 'Avi', say: '4/5: add 3 to each', pic: PIC.avi }, { name: 'Shmuli', say: '3/6: times 3', pic: PIC.shmuli }, { name: 'Eli', say: '1/6: one piece of 6', pic: PIC.eli }], right: 1,
      why: 'Each half becomes 3 pieces: <b>3/6</b>. 3 times as many pieces. Avi added 3. Eli counted only one piece.', pay: 'Shmuli multiplied!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Shade the same share. Count the small pieces.', true]; var p3 = PV.pick([[1, 2, 8], [1, 2, 10], [2, 5, 10]]); we3seen.push(p3); PV.ask(sc, I.same(p3), 'learn', PV.go); } });   /* REV-FIX-FRAC3B-SETB-3 SHOULD: never a share set A asks (it is fixed) */
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each third is 2 pieces.', true]; PV.ask(sc, I.cover([2, 3, 6]), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('The same share can have a <em>new name</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Two boys hold up pizza pieces to compare them"><div>' + STAGE.finish(stars) + '</div></div>' +
      (PV.log.product.length ? '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your fair shares</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' : '') +   /* no big moment in the lean lesson: no empty report (review 4) */
      '');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'bakery', skill: 'MATH.FRAC.L04.03' }, shufPicks: true, board: [3, 74, 97, 99],   /* every fraction model of the lesson sits on a board in the scene (S1) */
    scene: { pic: PIC.scene, alt: 'Two boys hold up slices of pizza over two pizzas on the table',
    /* every first-try right answer adds a slice of pizza on the shelf (drawn below) */
    grows: { drawn: true },
    draw: function (grew) { var P = KEPT.slice(-18), k = P.length, h = '';
      for (var i = 0; i < k; i++) { var x = 4 + (i % 6) * 5.4, y = 6 + Math.floor(i / 6) * 6.5;   /* labels need room: 6 a row */ h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="' + PV.keepTag + 'left:' + x + '%;top:' + y + '%;transform:translate(-50%,-50%);width:4.8%;height:5%;border-radius:2px 2px 50% 50%/2px 2px 100% 100%;color:#3a2400;text-shadow:none;background:linear-gradient(#c0392b 0 18%,#f5c542 18%)">' + P[i] + '</span>'; }
      return h; } }, photos: [['/pics/cheese-pizza-basil.webp', 'A cheese pizza with basil']], id: 'g3-frac3b', skill: 'I can find equal fractions: the same share with a new name.', builds: 'Fractions on a number line', grower: { label: 'Fair shares', slots: 40 }, screens: S }); });
})();
