/* v2/app/g3-math/div1.js: Grade 3 Math, Unit 1, Lesson 5, from 1.0 MATH.OPS.L04.07 ("Divide: share equally, or make equal groups").
   I can divide by sharing equally or by making equal groups. Builds on times1-4 (rows of the same) and g2-math share0 (fair shares).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Sky Bridges does
   the practice. The world of the unit: Tzvi Hirsch's bakery tray (tray3.js). Two ways, each a Watch me then a Together:
     share: 12 ÷ 3 is 12 rolls shared onto 3 plates; he taps a plate to give it one (no plate may get ahead). 4 on each.
     equal groups: 12 ÷ 4 is rows of 4 until there are 12 rolls. 3 rows.
   The mistake taught head-on (check): the plates are not the same (15 as 6, 5, 4), shown on the tray.
   Teach it again another way (L.reteach): hops on the number line, one hop of the group size for each group (nline with step).
   Game half: The Sky Bridges (MATH.OPS.L04.07). */
(function () {
  var R = PV.rnd, BG = G1M.big, $ = PV.$;
  var kq = function (avoid) { var k, q, t = 0; do { k = R(2, 5); q = R(2, 6); } while ((k === q || k * q > 30 || (avoid && avoid(k, q))) && ++t < 60); return [k, q]; };
  var notShown = function (k, q) { return k * q === 12; };   /* never the Watch me facts (12 ÷ 3, 12 ÷ 4) */
  var share = function (k, q, o) { o = o || {}; var n = k * q; return T3.share({ k: k, n: n, tags: o.tags, say: o.say || n + ' ÷ ' + k + '. Share ' + n + ' rolls on ' + k + ' plates.', short: n + ' ÷ ' + k,
    why: n + ' shared on ' + k + ' plates: <b>' + q + '</b> on each. ' + k + ' × ' + q + ' = ' + n + '.' }); };
  var groups = function (k, q, o) { o = o || {}; var n = k * q; return T3.act({ mode: 'div', b: q, total: n, n: k, tags: o.tags, say: o.say || n + ' ÷ ' + q + '. Put rows of ' + q + '.', short: n + ' ÷ ' + q,
    why: 'Rows of ' + q + ' to ' + n + ': <b>' + k + '</b> rows. ' + k + ' × ' + q + ' = ' + n + '.' }); };
  var I = {
    share: function (t) { var p = kq(notShown); return share(p[0], p[1], { tags: t }); },
    groups: function (t) { var p = kq(notShown); return groups(p[0], p[1], { tags: t }); },
    story: function () { var p = kq(notShown), n = p[0] * p[1], nm = ['Avi', 'Shmuli', 'Dovid'][R(0, 2)];
      return share(p[0], p[1], { say: nm + ' has ' + n + ' rolls. He gives them to ' + p[0] + ' friends. One plate for each friend. Each gets the same. How many each?' }); },
    /* the usual mistake: the plates are not the same */
    oops: function () { var p = kq(function (k, q) { return q < 3 || k < 3; }), k = p[0], q = p[1], n = k * q, nm = ['Dovid', 'Eli', 'Chaim'][R(0, 2)], got = [];
      for (var i = 0; i < k; i++) got.push(q); got[0] = q + 1; got[k - 1] = q - 1;
      return { kind: 'pick', keepDraw: function () { T3.showRows(got); }, k: k, q: q, say: nm + ' shares ' + n + ' rolls on ' + k + ' plates. What went wrong?',
        opts: ['One plate has ' + (q + 1) + ', one has ' + (q - 1) + '.', 'He used ' + (n + 2) + ' rolls, not ' + n + '.', 'He needed ' + (k + 1) + ' plates, not ' + k + '.'], right: 0, n: 'not the same',
        short: 'oops ' + n + ' ÷ ' + k, why: 'Fair means the same on every plate. ' + n + ' ÷ ' + k + ' = <b>' + q + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Share', n: 2, gen: function (k) { return I.share(!k); } },
    { name: 'Equal groups', n: 2, gen: function (k) { return I.groups(!k); } },
    { name: 'Stories', n: 2, gen: function (k) { return k ? I.groups() : I.story(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.share(), I.groups(), I.oops(), I.story(), I.share(), I.groups()];
      ks = set.map(function (x) { var k = x.k || x.n, q = x.q; return x.mode === 'div' ? Math.min(x.n, x.b) + ',' + Math.max(x.n, x.b) : x.mode === 'share' ? Math.min(x.k, x.n) + ',' + Math.max(x.k, x.n) : Math.min(k, q) + ',' + Math.max(k, q); });
    } while (++t < 80 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>divide</em>. 12 ÷ 3.') + '<p class="hline">Share the same, or make equal rows.</p>');
    T3.showRows([4, 4, 4]); PV.next('Let\'s start');
  } });
  /* warm-up: a times fact (times4) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var c = R(3, 6);
    PV.ask(sc, { kind: 'pad', n: 4 * c, max: 2, say: 'Warm-up. What is 4 × ' + c + '?', show: BG('4 × ' + c + ' = ?'), short: '4 × ' + c, why: '2 rows: ' + 2 * c + '. The same again: <b>' + 4 * c + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say('Watch me share <em>12</em> on <em>3</em> plates.') + '<ol class="demo" id="dmo"></ol>');
    $('#nav').innerHTML = ''; var steps = [[[0, 0, 0], '÷ means share the same. 3 plates.'], [[1, 1, 1], 'One for each plate.'], [[2, 2, 2], 'Again. One for each.'], [[4, 4, 4], 'Again and again. The rolls are gone.'], [[4, 4, 4], '4 on each plate. 12 ÷ 3 = <b>4</b>.']], k = 0;
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; T3.showRows(s[0]); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s[1] + '</li>'); STAGE.speak(s[1].replace(/<[^>]+>/g, '')); setTimeout(step, 1300); };
    setTimeout(step, 400);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = share(3, 5, { tags: true }); PV.nextHint = ['One for each plate. Then again.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    T3.demo(sc, 'Watch me do <em>12 ÷ 4</em>.', 4, [{ line: '12 ÷ 4 also means: how many 4s?' }, { line: 'Make rows of 4. Stop at 12.' }, { to: 1, line: '4.' }, { to: 2, line: '8.' }, { to: 3, line: '12. Stop!' },
      { line: '3 rows. 12 ÷ 4 = <b>3</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = groups(4, 5, { tags: true }); PV.nextHint = ['Stop when you have 20.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>divide</em>!', pic: T3.END.pic, alt: T3.END.alt, title: 'Fair plates', home: 'Share 12 grapes on 3 plates. How many on each?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, F3): the tray made the rows; now hops. Each hop is one group. */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: hops!') + '<p class="hline">Each hop is one row.</p>');
    PV.next('Show me', function () { var p = [[2, 3], [2, 4], [2, 5], [3, 2], [4, 2], [5, 2], [3, 3], [2, 6], [3, 4]][R(0, 8)], k = p[0], q = p[1], n = k * q, a = [];
      for (var i = 1; i <= k; i++) a.push(i * q);
      PV.nextHint = ['Tap ' + a.slice(0, 2).join(', then ') + '.', false];
      PV.ask(sc, { kind: 'nline', from: 0, by: n, step: q, max: 20, say: n + ' ÷ ' + q + '. Hop ' + q + ' each time.', short: n + ' by ' + q + ' hops', why: 'Hops of ' + q + ': ' + a.join(', ') + '.',
        then: { kind: 'pad', n: k, max: 2, say: 'How many hops? That is ' + n + ' ÷ ' + q + '.', short: n + ' ÷ ' + q + ' hops', why: '<b>' + k + '</b> hops. ' + n + ' ÷ ' + q + ' = <b>' + k + '</b>.' } }, 'learn', back);
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: T3.SCENE, reteach: reteach, grower: { label: 'Rolls', slots: 20 }, id: 'g3-div1', game: { game: 'sky-bridges', skill: 'MATH.OPS.L04.07' },
    skill: 'I can divide by sharing equally or by making equal groups.', builds: 'times4 and g2 share0', screens: S }); });
})();
