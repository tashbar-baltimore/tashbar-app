/* v2/app/g3-math/rem3.js: Grade 3 Math, divide with remainders (MATH.OPS.L04.16; Harcourt Grade 3 order, sources/math-workbooks.md).
   I can divide and tell what is left over. Builds on g3-math div2 (division facts: think of the times fact).
   Story: packing cookie plates for a kiddush. Deal the cookies (kind `deal` with rem: stop when the plates cannot each get one more),
   then write it: 23 ÷ 4 = 5 R 3. Big moment: five kiddush orders.
   Scene (S1, seat L23-G3 2026-12-22): the cookie table; he deals on the table in the picture (PV.run board), then writes what he sees; cookies grow on the window ledge. Shared pieces: ../g4-math/g4.js. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-ops0402-today.webp', alt: 'Four boys at a table with plates that each hold the same number of cookies', ck: '/pics/chocolate-chip-cookie-one.webp',
    chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var BOYS = ['Ezra', 'Chaim', 'Avi', 'Dovid', 'Shmuel', 'Yosef', 'Moshe', 'Yaakov'];   /* 8: an order can have up to 8 plates */
  var trip = function (kmax) { var k = R(3, kmax || 5), q = R(3, 6), r = R(1, k - 1); return { k: k, q: q, r: r, n: k * q + r }; };
  var whyOf = function (t) { return t.k + ' × ' + t.q + ' = ' + t.k * t.q + '. ' + t.r + ' left over. <b>' + t.n + ' ÷ ' + t.k + ' = ' + t.q + ' R ' + t.r + '</b>.'; };
  var I = {
    deal: function (t) { t = t || trip(); return { kind: 'deal', rem: true, rounds: true, n: t.n, k: t.k, ans: t.q, pic: PIC.ck, who: BOYS.slice(0, t.k),
      say: 'Share ' + t.n + ' cookies on ' + t.k + ' plates.', short: t.n + ' ÷ ' + t.k, why: whyOf(t) }; },
    left: function (t) { t = t || trip(6); return { kind: 'pad', n: t.r, say: 'How many are left over?', show: B(t.n + ' ÷ ' + t.k + ' = ' + t.q + ' R <span style="color:#e0452b">?</span>'), short: t.n + ' ÷ ' + t.k + ' R ?', why: whyOf(t) }; },
    each: function (t) { t = t || trip(6); return { kind: 'pad', n: t.q, say: 'How many on each plate?', show: B(t.n + ' ÷ ' + t.k + ' = <span style="color:#e0452b">?</span> R ' + t.r), short: t.n + ' ÷ ' + t.k + ' = ? R', why: whyOf(t) }; },
    fact: function () { var t = trip(6);
      return G4.shuf({ kind: 'pick', say: 'Which fact helps with ' + t.n + ' ÷ ' + t.k + '?', show: B(t.n + ' ÷ ' + t.k),
        opts: [t.k + ' × ' + t.q + ' = ' + t.k * t.q, t.k + ' × ' + (t.q + 1) + ' = ' + t.k * (t.q + 1), (t.k + 1) + ' × ' + t.q + ' = ' + (t.k + 1) * t.q], right: 0, n: t.k + ' × ' + t.q, short: 'fact for ' + t.n + ' ÷ ' + t.k,
        why: 'We share among ' + t.k + ', so use the ' + t.k + ' times table. ' + t.k * (t.q + 1) + ' is more than ' + t.n + '. ' + t.k * t.q + ' is the closest, not over: <b>' + t.k + ' × ' + t.q + '</b>.' }); },
    which: function () { var t = trip(5);
      return G4.shuf({ kind: 'pick', say: 'Which answer is right for ' + t.n + ' ÷ ' + t.k + '?', show: B(t.n + ' ÷ ' + t.k),
        opts: [t.q + ' R ' + t.r, (t.q - 1) + ' R ' + (t.r + t.k), (t.q + 1) + ' R ' + t.r], right: 0, n: t.q + ' R ' + t.r, short: 'right answer for ' + t.n + ' ÷ ' + t.k,
        why: 'The left over must be less than ' + t.k + '. ' + whyOf(t) }); }
  };
  /* deal first, then write it (S1, L23-G3 2026-12-22): he deals on the table in the picture, then answers from what he sees */
  var dealThen = function (q) { var t = trip(6), d = I.deal(t); d.then = I[q](t);
    /* the table stays dealt while he answers: t.q on each plate, t.r left in the pile */
    var tk = function (m) { var h = ''; for (var i = 0; i < m; i++) h += '<span class="tk" style="background:url(' + PIC.ck + ') center/90% no-repeat #fff8e6;border:2px solid #e3cf9e"></span>'; return h; };
    d.then.sceneHtml = function () { return '<div class="pv-rboard" style="left:3%;bottom:1%;width:94%;min-height:max(var(--rbmin,128px),35%);max-height:100%">' +
      '<div class="pile">' + (t.r ? tk(t.r) : '<span class="pempty">None left</span>') + '</div><div class="plates">' +
      d.who.map(function (w) { return '<span class="plate full"><span class="pname">' + w + '</span><span class="pin">' + tk(t.q) + '</span><b>' + t.q + '</b></span>'; }).join('') + '</div></div>'; };
    return d; };
  var LEVELS = [   /* F6: a short try of 6; The Builders' Yard does the rest */
    { name: 'Deal and see', n: 2, gen: function (k) { return k ? dealThen('left') : I.deal(); } },
    { name: 'How many each', n: 2, gen: function (k) { return k ? dealThen('each') : I.deal(); } },
    { name: 'Deal again', n: 2, gen: function (k) { return k ? dealThen('each') : I.deal(); } }
  ];
  var checkSet = function () { return [dealThen('left'), I.fact(), dealThen('each'), I.which(), I.left(), I.each()]; };   /* review 3: two deals; the rest need the times fact */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Kiddush plates', run: function (sc) {
    PV.show(sc, STAGE.say('Cookies for the <em>kiddush</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>13 cookies.</p><p>4 plates, the same on each.</p><p>Can it come out even?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Kiddush plates', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: '13 cookies, 4 plates. What happens?', show: B('13 ÷ 4'), opts: ['3 on each, 1 left over', '4 on each, none left', '3 on each, none left'], right: 0, n: '3 each, 1 left',
      why: '4 × 3 = 12. One cookie is left over: <b>13 ÷ 4 = 3 R 1</b>.', pay: 'One left over!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 6, say: 'Warm-up! What is 24 ÷ 4?', show: B('24 ÷ 4 = <span style="color:#e0452b">?</span>'), why: '4 × 6 = 24, so 24 ÷ 4 = <b>6</b>.', pay: '6!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35, say: 'Warm-up! What is 5 × 7?', show: B('5 × 7 = <span style="color:#e0452b">?</span>'), why: '5 × 7 = <b>35</b>.', pay: '35!' }, 'learn', PV.go);
  } });
  var plates = function (k, q, r) { var c = function (m) { var h = ''; for (var i = 0; i < m; i++) h += '<span class="tk" style="background:url(' + PIC.ck + ') center/90% no-repeat #fff8e6;border:2px solid #e3cf9e"></span>'; return h; };
    var h = '<div class="plates">'; for (var i = 0; i < k; i++) h += '<div class="plate"><span class="pin">' + c(q) + '</span><b>' + q + '</b></div>'; return h + '</div><div class="pile">' + c(r) + '</div>'; };
  /* TEACH (1b, review l23g3-s1-fresh3): Watch me deals on the kiddush table (PV.playDemo), then Together right after */
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: left over', run: function (sc) {
    var it = I.deal({ k: 4, q: 5, r: 3, n: 23 }); it.say = 'Share 23 cookies on 4 plates.';
    PV.playDemo(sc, 'Share <em>23</em> cookies on 4 plates.', it, [
      { line: 'I give each plate one. Again and again.', sel: '#pile', times: 5 },
      { line: '3 are left. Not enough for 4 plates.' },
      { line: '5 each, <b>3 left over</b>.', wait: 1800 }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Deal one to each plate. Stop when you cannot go round.', false]; var it = I.deal({ k: 3, q: 4, r: 2, n: 14 }); it.pay = '4 each, 2 left!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: write R', run: function (sc) {
    var it = I.deal({ k: 5, q: 3, r: 2, n: 17 }); it.say = 'Share 17 cookies on 5 plates.';
    PV.playDemo(sc, 'Share <em>17</em> cookies on 5 plates.', it, [
      { line: 'I give each plate one, 3 times.', sel: '#pile', times: 3 },
      { line: '3 each. 2 are left.' },
      { line: 'I write it: <b>17 ÷ 5 = 3 R 2</b>. R means left over.', wait: 1800 }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Closest times fact that is not over.', true]; PV.ask(sc, I.fact(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is the left over less than 4?', true];
    PV.ask(sc, { kind: 'who', say: 'What is 22 ÷ 4? Who\'s right?', show: B('22 ÷ 4'),
      opts: [{ name: 'Dovid', say: '4 R 6', pic: PIC.dovid }, { name: 'Chaim', say: '5 R 2', pic: PIC.chaim }, { name: 'Eli', say: '6 R 0', pic: PIC.eli }], right: 1,
      why: '6 left is more than 4: each plate can get one more. 4 × 5 = 20, 2 left: <b>5 R 2</b>. 4 × 6 = 24, more than 22.', pay: 'Chaim kept dealing!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: check it', run: function (sc) {
    var it = I.deal({ k: 4, q: 3, r: 2, n: 14 }); it.say = 'Share 14 cookies on 4 plates.';
    PV.playDemo(sc, 'Share <em>14</em> cookies on 4 plates.', it, [
      { line: 'I give each plate one, 3 times.', sel: '#pile', times: 3 },
      { line: '2 left. 2 is less than 4 plates, so I stop.' },
      { line: 'Check: 4 × 3 = 12. 12 + 2 = <b>14</b>. It is right.', wait: 1800 }]);
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['5 × 5 = 25. How many more to 27?', true]; PV.ask(sc, I.left({ k: 5, q: 5, r: 2, n: 27 }), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Deal, then tell what is <em>left over</em>!', pic: PIC.scene, alt: PIC.alt, title: 'Your kiddush plates', home: '17 grapes for 3 people. How many each? How many left?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ lean: true, game: { game: 'yard', skill: 'MATH.OPS.L04.16' }, shufPicks: true, board: [3, 64, 97, 99],   /* he deals the cookies on the table in the picture (S1) */
    scene: { pic: PIC.scene, alt: PIC.alt, grows: { drawn: true },   /* every first-try right answer puts a cookie on the window ledge (drawn below) */
      draw: function (grew) { var k = Math.min(18, STAGE.state ? STAGE.state().filled : 0), h = '';
        for (var i = 0; i < k; i++) h += '<span class="' + (grew && i === k - 1 ? 'pv-piece new' : 'pv-piece') + '" style="left:' + (40 + i * 1.9) + '%;top:26%;width:1.8%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;' +
          'background:radial-gradient(circle at 30% 40%,#3b2314 0 9%,transparent 10%),radial-gradient(circle at 65% 60%,#3b2314 0 9%,transparent 10%),#d9a05b;border:1px solid #8a5a22"></span>';
        return h; } }, photos: [[PIC.scene, PIC.alt]], id: 'g3-rem3', skill: 'I can divide and tell what is left over.', builds: 'Dividing with a times fact', grower: { label: 'Plates packed', slots: 40 }, screens: S }); });
})();
