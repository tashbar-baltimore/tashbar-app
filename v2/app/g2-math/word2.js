/* v2/app/g2-math/word2.js: Grade 2 Math, story orders: add or take away? (from 1.0 MATH.OPS Grade 2 story problems within 1,000; game The Builders' Yard W2, MATH.OPS.L03.10).
   I can tell if a story needs add or take away, and solve it. Builds on word1 (stories within 100), add4 and sub2 (within 1,000).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-23 2026-12-21): the lesson teaches and checks; The Builders' Yard (W2)
   does the practice. The world of the unit: Reb Avraham's stone yard (yard2.js). He first picks + Add (bring stones in) or − Take away
   (load the cart), then does it in the yard.
   Two ways, each a Watch me then a Together:
     more came: add; some went away: take away (WM1).
     how many more does one have: take away, even with the word "more" (WM2).
   Deepen: how many more he needs (count up or take away). The mistake taught head-on (check): he added because the story says "more".
   Teach it again another way (L.reteach): act it out: which pile grows, which pile gets smaller.
   Game half: The Builders' Yard (MATH.OPS.L03.10, level W2). */
(function () {
  var R = PV.rnd, BIG = true;
  var SEEN = ['245,138', '452,217', '378,145', '563,248'];
  var nums = function (k) { for (var t = 0; ; t++) { var a, b;
    if (BIG) { a = R(228, 899); b = R(105, 699); if (!(a % 10) || !(b % 10) || (k ? a - b < 100 : a + b > 999)) continue; }
    else { a = R(21, 89); b = R(11, 59); if (k ? b > a - 9 : a + b > 99) continue; }
    if (a % 10 === b % 10 || SEEN.indexOf(a + ',' + b) >= 0 && t < 50) continue; return [a, b]; } };
  var NM = ['Reb Avraham', 'Shimon', 'Yehuda', 'Moshe', 'Levi'];
  var say = function (k, a, b, nm, nm2) { return [nm + ' has ' + a + ' stones. ' + b + ' more come.', nm + ' has ' + a + ' stones. He sends ' + b + ' away.',
    nm + ' has ' + a + ' stones. ' + nm2 + ' has ' + b + '. How many more does ' + nm + ' have?', nm + ' needs ' + a + ' stones. He has ' + b + '. How many more?'][k]; };
  var why = function (k, a, b) { return [b + ' more came: add. ' + a + ' + ' + b + ' = <b>' + (a + b) + '</b>.', b + ' went away: take away. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.',
    'Count up from ' + b + ' to ' + a + ', or take away: <b>' + (a - b) + '</b>.', 'Count up from ' + b + ' to ' + a + ', or take away: <b>' + (a - b) + '</b>.'][k]; };
  var story = function (k, p, o) { o = o || {}; p = p || nums(k); var i = R(0, 3), nm = o.nm || NM[i], nm2 = NM[4 - (i === 4 ? 1 : 0)];
    return Y2.story({ kind: k, a: p[0], b: p[1], big: BIG, names: [nm.split(' ').pop(), nm2], say: say(k, p[0], p[1], nm, nm2), short: k + ':' + p[0] + ',' + p[1], why: why(k, p[0], p[1]) }); };
  var I = {
    came: function () { return story(0); }, went: function () { return story(1); }, more: function () { return story(2); }, need: function () { return story(3); },
    /* the usual mistake: the story says "more", so he added */
    oops: function () { var p = nums(2), a = p[0], b = p[1], nm = ['Dovid', 'Avi', 'Eli'][R(0, 2)];
      return { kind: 'pick', say: 'Shimon has ' + a + '. Levi has ' + b + '. How many more does Shimon have? ' + nm + ' says ' + (a + b) + '. What went wrong?',
        show: '<div class="num" style="text-align:center">' + a + ' + ' + b + ' = ' + (a + b) + ' ?</div>',
        opts: ['He added. It needs ' + a + ' − ' + b + '.', 'He took ' + (b + 10) + ' away from ' + a + '.', 'He took ' + b + ' away from ' + (a + 10) + '.'], right: 0, n: 'he added', short: 'oops ' + a + ',' + b,
        why: 'How many more: count up, or take away. ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>, not ' + (a + b) + '.' }; }
  };
  var LEVELS = [
    { name: 'Came or went?', n: 2, gen: function (k) { return k ? I.went() : I.came(); } },
    { name: 'How many more?', n: 2, gen: function () { return I.more(); } },
    { name: 'He needs more', n: 2, gen: function (k) { return k ? I.more() : I.need(); } }
  ];
  var checkSet = function () { var set, t = 0, ks; do { set = [I.came(), I.more(), I.oops(), I.need(), I.went(), I.more()];
      ks = set.map(function (x) { return x.short.replace(/^oops |^\d:/, ''); }); } while (++t < 60 && ks.some(function (x, i) { return ks.indexOf(x) !== i; })); return set; };
  var S = [], box = { stars: 1 };
  var show = function (v) { if (BIG) Y2.mat({ rows: [[Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10], null], tags: true }); else Y2.show({ yard: [Math.floor(v / 10), v % 10], cart: null, tags: true }); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: add or take away?') + '<p class="hline">Read the story. Then pick.</p>'); show(345); PV.next('Let\'s start');
  } });
  /* warm-up: the last lesson's skill */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var p = nums(1);
    PV.ask(sc, { kind: 'pad', n: p[0] - p[1], max: 3, say: 'Warm-up. ' + p[0] + ' − ' + p[1] + ' = ?', show: '<div class="num" style="text-align:center">' + p[0] + ' − ' + p[1] + ' = ?</div>', short: p[0] + ' − ' + p[1],
      why: p[0] + ' − ' + p[1] + ' = <b>' + (p[0] - p[1]) + '</b>.' }, 'learn', PV.go); } });
  var demo = function (sc, title, k, a, b, lines) { var st = [];
    lines.forEach(function (l, i) { var v = i < 2 ? a : (k === 0 ? a + b : a - b); st.push(BIG ? { rows: [[Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10], null], tags: true, line: l } : { yard: [Math.floor(v / 10), v % 10], cart: null, tags: true, line: l }); });
    Y2.demo(sc, title, st); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me', run: function (sc) {
    demo(sc, 'Watch me: <em>' + 245 + ' stones. ' + 138 + ' more come.</em>', 0, 245, 138, ['Reb Avraham has ' + 245 + ' stones.', 138 + ' more come. The pile grows: add.', 245 + ' + ' + 138 + ' = <b>' + (245 + 138) + '</b>.']);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { var it = story(1, [452, 217], { nm: 'Shimon' }); PV.nextHint = ['He sends stones away. The pile gets smaller.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me', run: function (sc) {
    Y2.demo(sc, 'Watch me: <em>how many more?</em>', [{ rows: [[3, 7, 8], [1, 4, 5]], labels: ['Shimon', 'Levi'], tags: true, line: 'Shimon has 378. Levi has 145.' },
      { rows: [[3, 7, 8], [1, 4, 5]], labels: ['Shimon', 'Levi'], tags: true, line: 'Count up from 145 to 378.' }, { rows: [[3, 7, 8], [3, 7, 8]], labels: ['Shimon', 'Levi'], tags: true, line: 'Now the piles match: 145 + 233 = 378.' },
      { rows: [[3, 7, 8], [1, 4, 5]], labels: ['Shimon', 'Levi'], tags: true, line: 'Shimon has <b>233</b> more. 378 − 145 = 233.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { var it = story(2, [563, 248], { nm: 'Moshe' }); PV.nextHint = ['Count up from the small pile. Or take away.', false]; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can solve <em>stories</em>!', pic: Y2.END.pic, alt: Y2.END.alt, title: 'The stone yard', home: 'Tell a story at home. Does it need add or take away?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY (TEACH-PRACTICE-DEEPEN 1, Y2): act it out: does the pile grow or get smaller? */
  var reteach = function (sc, back) { var k = R(0, 2), p = nums(k), v3 = function (v) { return [Math.floor(v / 100), Math.floor(v / 10) % 10, v % 10]; };
    PV.show(sc, STAGE.say('Let\'s do it <em>another way</em>: act it out!') + '<p class="hline">' + ['Does the pile grow? Add.', 'Does the pile get smaller? Take away.', 'Two piles? Count up from the small one.'][k] + '</p>');
    if (k === 2) Y2.mat({ rows: [v3(p[0]), v3(p[1])], labels: ['Shimon', 'Levi'], tags: true }); else show(p[0]);
    PV.next('Show me', function () { PV.nextHint = [['More come. The pile grows.', 'He sends stones. The pile gets smaller.', 'Count up from the small pile.'][k], false]; PV.ask(sc, story(k, p, { nm: 'Shimon' }), 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: Y2.SCENE, reteach: reteach, grower: { label: 'Stones', slots: 20 }, id: 'g2-word2', game: { game: 'yard', skill: 'MATH.OPS.L03.10' },
    skill: 'I can tell if a story needs add or take away.', builds: 'word1: stories within 100', screens: S }); });
})();
