/* v2/app/g7-math/simp8.js: Level 7 Math, the distributive property and like terms (MATH.ALG.L08.03 on the map; 7.EE.A.1, Pre-Algebra ch. 4).
   I can simplify with the sharing rule and like terms. Builds on g6-math prop7 (same value, new look) and expr7 (letters in expressions).
   Story (scene mode, 2026-12-21, seat L-68): packing the bags for the class trip, in the classroom. A paper bag (px-bag) for each boy; a
   closed box with an "n" sticker holds n pretzels (as in expr7); apples (kabc-pic-apple) go in loose. He packs a(n + s) (one bag, then a
   bags the same), the bags are tipped into two piles and he types the apples in all; for like terms he makes two piles from the table
   (boxes with boxes, apples with apples). Lesson shape TEACH-PRACTICE-DEEPEN 1b (a game follows).
   Kinds: bags, sort (acts), pick (three expressions: the right one and two slips), who.
   Two-right test: every pick choice is an expression checked at n = 1, 2, 3 and 7; exactly one has the question's value for every n.
   Mistake met head-on: 3(n + 4) = 3n + 4 (shared with n only): every bag gets the apples too. */
(function () {
  var R = PV.rnd, B = G4.big, sg = PV.signed;
  var PIC = { scene: '/pics/empty-classroom-desks.webp', alt: 'An empty classroom with rows of desks and chairs facing the board',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  /* an expression k·n + c as text and as a value */
  var term = function (k) { return k === 1 ? 'n' : k === -1 ? '−n' : sg(k) + 'n'; };
  var X = function (k, c) { var t = k ? term(k) : ''; if (!c) return t || '0'; if (!t) return sg(c); return t + (c > 0 ? ' + ' + c : ' − ' + (-c)); };
  var E = function (k, c) { return { t: X(k, c), k: k, c: c }; };
  var NS = [1, 2, 3, 7];
  /* the right one first, then the slips; null when two choices read the same or a slip has the right value */
  var three = function (f, right, slips) { var same = function (e) { return NS.every(function (n) { return e.k * n + e.c === f(n); }); };
    if (!same(right)) throw new Error('simp8: the right choice is not the same as the question');
    /* MISTAKES 7c: most of the time try the slips as long as the right one first, so the longest choice is not the answer by habit */
    if (R(0, 9) < 7) slips = slips.map(function (e) { return [Math.abs(e.t.length - right.t.length) + Math.random(), e]; }).sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; });
    var out = [right]; slips.forEach(function (e) { if (out.length < 3 && !same(e) && out.every(function (o) { return o.t !== e.t; })) out.push(e); });
    return out.length === 3 ? out.map(function (e) { return e.t; }) : null; };
  var inner = function (k, s) { return (k === 1 ? 'n' : k + 'n') + (s > 0 ? ' + ' + s : ' − ' + (-s)); };   /* k·n + s inside a bracket */
  var pp = function (v) { return v < 0 ? '(' + sg(v) + ')' : String(v); };
  var lead = function (a) { return a === -1 ? '−' : sg(a); };
  var I = {
    /* share it out: a(kn + s) */
    share: function (neg) { for (;;) { var a = neg ? -R(2, 6) : R(2, 9), k = R(0, 2) ? 1 : R(2, 4), s = R(1, 9) * (neg || R(0, 2) ? (R(0, 1) ? 1 : -1) : 1);
      var f = function (n) { return a * (k * n + s); }, o = three(f, E(a * k, a * s), [E(a * k, s), E(k, a * s), E(a * k, -a * s), E(a + k, s), E(a * k, a + s), E(a + k, a * s)]);
      if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Share it out. Which is the same?', show: B(lead(a) + '(' + inner(k, s) + ')'), opts: o, right: 0, n: o[0], short: lead(a) + '(' + inner(k, s) + ')',
        why: lead(a) + ' times each part: ' + sg(a) + ' × ' + (k === 1 ? 'n' : k + 'n') + ' = ' + term(a * k) + '. ' + sg(a) + ' × ' + pp(s) + ' = ' + sg(a * s) + '. So <b>' + o[0] + '</b>.' }); } },
    /* the missing number: a(n + b) = an + ? */
    miss: function () { var a = R(2, 9), b = R(2, 9);
      return { kind: 'pad', n: a * b, max: 3, neg: true, say: 'Share it out. What is the missing number?', show: B(a + '(n + ' + b + ') = ' + a + 'n + ' + Q), short: a + '(n + ' + b + ')',
        why: a + ' times each part. ' + a + ' × ' + b + ' = <b>' + a * b + '</b>.' }; },
    /* like terms: pn + c + qn, or pn + c − qn */
    like: function (minus, neg) { for (;;) { var p = R(2, 9), q = R(2, 9), c = R(1, 9), sq = minus ? -1 : 1;
      if (neg && p >= q) continue; if (minus && !neg && p <= q) continue;
      var k = p + sq * q, show = p + 'n + ' + c + (minus ? ' − ' : ' + ') + q + 'n', f = function (n) { return k * n + c; };
      var o = three(f, E(k, c), [E(k + c, 0), E(p * q, c), E(p + q, c), E(-k, c), E(k, -c)]); if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Put like terms together. Which is the same?', show: B(show), opts: o, right: 0, n: o[0], short: show,
        why: 'The n terms: ' + p + 'n ' + (minus ? '− ' : '+ ') + q + 'n = ' + term(k) + '. The ' + c + ' has no n, so it stays: <b>' + o[0] + '</b>.' }); } },
    /* both: a(n + b) + qn */
    full: function () { for (;;) { var a = R(2, 6), b = R(1, 9) * (R(0, 1) ? 1 : -1), q = R(2, 8), f = function (n) { return a * (n + b) + q * n; };
      var o = three(f, E(a + q, a * b), [E(a + q, b), E(1 + q, a * b), E(a * q, a * b), E(a + q + a * b, 0), E(a + q, a + b)]); if (!o) continue;
      return G4.shuf({ kind: 'pick', say: 'Share first. Then put like terms together.', show: B(a + '(' + inner(1, b) + ') + ' + q + 'n'), opts: o, right: 0, n: o[0], short: a + '(' + inner(1, b) + ') + ' + q + 'n',
        why: 'Share: ' + X(a, a * b) + '. Then ' + a + 'n + ' + q + 'n = ' + (a + q) + 'n. So <b>' + o[0] + '</b>.' }); } }
  };
  /* ---- packing the trip bags (scene mode, 2026-12-21, seat L-68): a paper bag (px-bag) for each boy. A closed box with an "n" sticker
     holds n pretzels (as in g6 expr7); apples (kabc-pic-apple) go in loose. He packs a(n + s): one bag with a box and s apples, then a
     bags the same; the bags are tipped out into two piles and he types the apples in all (a × s): the a went to both parts. For like
     terms he puts what is on the table into two piles: n boxes with n boxes, apples with apples. ---- */
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var ASP = 620 / 1100, BAG = '/pics/px-bag.webp', BOX = '/pics/g4-bake-box-top.webp', APPLE = '/pics/kabc-pic-apple.webp';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var pic = function (src, x, y, w, ex2) { return '<img src="' + src + '" alt="" style="position:absolute;left:' + (x - w / 2) + '%;top:' + (y - w / 2 / ASP) + '%;width:' + w + '%;pointer-events:none' + (ex2 || '') + '">'; };
  var SH = ';filter:drop-shadow(0 4px 5px rgba(60,30,0,.5)) saturate(1.5)';
  var nbox = function (x, y, w) { return pic(BOX, x, y, w, SH) + '<div class="pv-nbox" style="left:' + x + '%;top:' + (y + w / ASP * .12) + '%">n</div>'; };
  var put = function (h, note) { var el = $('#pvspots'); if (!el) return;
    el.innerHTML = '<div style="position:absolute;left:2%;top:2%;width:96%;height:96%;border-radius:18px;background:rgba(255,250,235,.95);pointer-events:none"></div>' + h +
      (note ? '<div class="pv-vlab big" style="left:50%;top:93%">' + note + '</div>' : ''); };
  /* bags: o = { bags, box (0/1 in each), ap (apples in each) } */
  var bags = function (o, note) { var n = Math.max(o.bags, 1), bw = Math.min(17, 88 / n), h = '', i, j;
    for (i = 0; i < o.bags; i++) { var x = 6 + bw * (i + .5);
      h += pic(BAG, x, 44, bw * .9, ';opacity:.95');
      if (o.box) h += nbox(x, 30, bw * .42);
      for (j = 0; j < o.ap; j++) h += pic(APPLE, x - bw * .25 + (j % 3) * bw * .25, 52 + Math.floor(j / 3) * bw * .22 / ASP, bw * .22); }
    put(h, note); };
  /* two piles: boxes on the left, apples on the right */
  var piles = function (nb, na, note, lab) { var h = '<div style="position:absolute;left:6%;top:8%;width:40%;height:74%;border:3px dashed #b08a4a;border-radius:14px;pointer-events:none"></div><div style="position:absolute;left:54%;top:8%;width:40%;height:74%;border:3px dashed #b08a4a;border-radius:14px;pointer-events:none"></div>', i;
    var bw = Math.min(9, 36 / Math.max(Math.ceil(nb / 2), 1));
    for (i = 0; i < nb; i++) h += nbox(10 + bw * (i % Math.max(Math.ceil(nb / 2), 1) + .5), 25 + Math.floor(i / Math.max(Math.ceil(nb / 2), 1)) * 28, bw * .9);
    var cols = Math.min(8, Math.max(4, Math.ceil(Math.sqrt(na * 1.6)))), aw = Math.min(6, 36 / cols);
    for (i = 0; i < na; i++) h += pic(APPLE, 57 + aw * (i % cols + .5), 16 + Math.floor(i / cols) * aw / ASP * 1.05, aw * .95);
    if (lab) h += '<div class="pv-vlab big" style="left:26%;top:86%">' + lab[0] + '</div><div class="pv-vlab big" style="left:74%;top:86%">' + lab[1] + '</div>';
    put(h, note); };
  /* the act: pack a(n + s), then count the apples in all */
  var packAct = function (big) { var a = big ? R(4, 6) : R(2, 4), s = big ? R(3, 5) : R(2, 5), ex = a + '(n + ' + s + ')';
    var it = { kind: 'bags', act: true, drawn: 1, a: a, s: s, ans: a * s, n: a + 'n + ' + a * s, short: ex, pay: a + 'n + ' + a * s + '!',
      say: 'Pack ' + ex + '. Then count the apples.', show: B(ex) + tell('Fill one bag. Then make ' + a + ' bags.'),
      why: ex + ' is ' + a + ' bags, each with a box and ' + s + ' apples. ' + a + ' boxes: ' + a + 'n. ' + a + ' × ' + s + ' = ' + a * s + ' apples. <b>' + a + 'n + ' + a * s + '</b>.' };
    it.draw = function (sc, head, finish) { var bx = 0, ap = 0, nb = 1, ph = 0, typed = '';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns" id="kbt"><button class="trade" id="kb">+ box</button><button class="trade" id="ka">+ apple</button><button class="trade" id="kx">− apple</button><button class="trade" id="kg">+ bag</button><button class="trade" id="kgm">− bag</button><button class="trade" id="kk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { if (ph) { piles(a, a * s, null, [a + ' boxes: ' + a + 'n', (typed || '?') + ' apples']); $('#rl').textContent = a + 'n + ' + (typed || '?'); return; }
        bags({ bags: nb, box: bx, ap: ap }); $('#rl').textContent = nb + (nb > 1 ? ' bags' : ' bag') + ', each: ' + (bx ? 'n' : '') + (bx && ap ? ' + ' : '') + (ap ? ap : '') + (!bx && !ap ? 'empty' : ''); };
      $('#kb').onclick = function () { bx = bx ? 0 : 1; show(); };
      $('#ka').onclick = function () { if (ap < 6) { ap++; show(); } }; $('#kx').onclick = function () { if (ap) { ap--; show(); } };
      $('#kg').onclick = function () { if (nb < 6) { nb++; show(); } }; $('#kgm').onclick = function () { if (nb > 1) { nb--; show(); } };
      $('#kk').onclick = function () { if (bx !== 1 || ap !== s || nb !== a) { finish(false, nb + ' bags of ' + (bx ? 'n + ' : '') + ap, $('#kk'), 'Each bag: a box and ' + s + ' apples. ' + a + ' bags. ' + it.why); return; }
        ph = 1; STAGE.tone([[523, .08, .1, 'sine'], [784, .1, .12, 'sine']]);
        var keys = ''; for (var d = 1; d <= 10; d++) keys += '<button class="trade pv-key" data-sk="' + (d % 10) + '">' + (d % 10) + '</button>';
        $('#kbt').innerHTML = keys + '<button class="trade pv-key" id="skb">⌫</button><button class="trade" id="skk">Check</button>'; show();
        $$('[data-sk]').forEach(function (b) { b.onclick = function () { if (typed.length < 2) { typed += b.dataset.sk; show(); } }; });
        $('#skb').onclick = function () { typed = typed.slice(0, -1); show(); };
        $('#skk').onclick = function () { if (!typed) { PV.info('Type the apples first.'); return; } var v = +typed; finish(v === a * s, a + 'n + ' + v, $('#skk'), v === a * s ? it.why : a + 'n + ' + v + ' is not it. ' + it.why); }; };
      show(); };
    it.auto = function (wrong) { var i; $('#kb').click(); for (i = 0; i < s; i++) $('#ka').click(); for (i = 1; i < (wrong ? a - 1 : a); i++) $('#kg').click(); $('#kk').click(); if (wrong) return;
      String(a * s).split('').forEach(function (d) { $('[data-sk="' + d + '"]').click(); }); $('#skk').click(); };
    return it; };
  /* the act: like terms. The table has pn, c, qn, d in four spots; he sets the two piles */
  var sortAct = function () { var p = R(2, 4), q = R(1, 3), c = R(1, 5), d = R(1, 4), ex = p + 'n + ' + c + ' + ' + (q === 1 ? '' : q) + 'n + ' + d;
    var it = { kind: 'sort', act: true, drawn: 1, p: p, q: q, c: c, d: d, ans: (p + q) + ',' + (c + d), n: (p + q) + 'n + ' + (c + d), short: ex, pay: (p + q) + 'n + ' + (c + d) + '!',
      say: 'Simplify ' + ex + '. Make two piles.', show: tell('Boxes with boxes. Apples with apples.'),
      why: 'Like terms: ' + p + 'n + ' + q + 'n = ' + (p + q) + 'n. ' + c + ' + ' + d + ' = ' + (c + d) + '. <b>' + (p + q) + 'n + ' + (c + d) + '</b>. An apple never joins a box.' };
    it.draw = function (sc, head, finish) { var nb = 0, na = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="bm">− box</button><button class="trade" id="bp">+ box</button><button class="trade" id="am">− apple</button><button class="trade" id="ap">+ apple</button><button class="trade" id="tk">Check</button></div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var show = function () { var h = '', bw = 6, i;
        var spot = function (x, k, isBox) { var o = ''; for (var j = 0; j < k; j++) o += isBox ? nbox(x + (j % 2) * 5.5, 16 + Math.floor(j / 2) * 11, 5) : pic(APPLE, x + (j % 3) * 4, 14 + Math.floor(j / 3) * 8, 3.6); return o; };
        h += spot(8, p, 1) + spot(30, c, 0) + spot(52, q, 1) + spot(74, d, 0);
        h += '<div class="pv-vlab" style="left:13%;top:7%">' + p + 'n</div><div class="pv-vlab" style="left:34%;top:7%">' + c + '</div><div class="pv-vlab" style="left:57%;top:7%">' + (q === 1 ? '' : q) + 'n</div><div class="pv-vlab" style="left:78%;top:7%">' + d + '</div>';
        h += '<div style="position:absolute;left:6%;top:44%;width:40%;height:42%;border:3px dashed #b08a4a;border-radius:14px;pointer-events:none"></div><div style="position:absolute;left:54%;top:44%;width:40%;height:42%;border:3px dashed #b08a4a;border-radius:14px;pointer-events:none"></div>';
        for (i = 0; i < nb; i++) h += nbox(10 + (i % 4) * 9 + 4, 54 + Math.floor(i / 4) * 16, bw);
        for (i = 0; i < na; i++) h += pic(APPLE, 58 + (i % 7) * 5 + 2, 52 + Math.floor(i / 7) * 9, 4);
        h += '<div class="pv-vlab big" style="left:26%;top:90%">' + nb + 'n</div><div class="pv-vlab big" style="left:74%;top:90%">' + na + '</div>';
        put(h); $('#rl').textContent = nb + 'n + ' + na; };
      $('#bp').onclick = function () { if (nb < 8) { nb++; show(); } }; $('#bm').onclick = function () { if (nb) { nb--; show(); } };
      $('#ap').onclick = function () { if (na < 12) { na++; show(); } }; $('#am').onclick = function () { if (na) { na--; show(); } };
      $('#tk').onclick = function () { var ok = nb === p + q && na === c + d; finish(ok, nb + 'n + ' + na, $('#tk'), ok ? it.why : nb + 'n + ' + na + ' is not it. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var i; for (i = 0; i < p + q; i++) $('#bp').click(); for (i = 0; i < (wrong ? c : c + d); i++) $('#ap').click(); $('#tk').click(); };
    return it; };
  var LEVELS = [
    { name: 'Level 1: share it out', n: 2, gen: function (k) { return [function () { return packAct(); }, sortAct][k](); } },
    { name: 'Level 2: bigger bags, like terms', n: 2, gen: function (k) { return [function () { return packAct(true); }, function () { return I.like(true); }][k](); } },
    { name: 'Level 3: both', n: 2, gen: function (k) { return [sortAct, I.full][k](); } }
  ];
  var checkSet = function () { return [packAct(), sortAct(), packAct(true), sortAct(), I.share(true), I.full()]; };
  var S = [], bx = { stars: 1 };
  var demo = function (sc, title, steps) {
    PV.show(sc, STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); var k = 0; steps[0].draw();
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', steps.done || function () { PV.go(); }); return; } var o = steps[k++]; o.draw();
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + o.line + '</li>'); STAGE.speak(o.line); setTimeout(step, 1900); };
    PV.next('Show me', function () { $('#nav').innerHTML = ''; step(); });
  };
  var again = function (sc, back, title, steps, item, hint) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };
    steps.done = function () { window.__pv = { idx: -1, id: 'we9' }; PV.nextHint = [hint, false]; PV.ask(sc, item(), 'learn', function () { window.__pv = keep; back(); }); };
    demo(sc, title, steps); };
  var reteach = function (sc, back) { again(sc, back, 'Another way: <em>write each bag</em>.', [
      { draw: function () { bags({ bags: 3, box: 1, ap: 2 }, '3(n + 2)'); }, line: '3(n + 2): 3 bags, each n + 2.' },
      { draw: function () { bags({ bags: 3, box: 1, ap: 2 }, '(n + 2) + (n + 2) + (n + 2)'); }, line: 'Write each bag: (n + 2) + (n + 2) + (n + 2).' },
      { draw: function () { piles(3, 6, 'n + n + n + 2 + 2 + 2 = 3n + 6', ['3n', '6']); }, line: 'Three n\'s and three 2\'s: 3n + 6. Not 3n + 2.' }],
    function () { return packAct(); }, 'Every bag gets the apples too.'); };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Pack the bags for the <em>trip</em>!') + '<p class="hline">Each box holds n pretzels. Nobody knows n yet.</p>');
    bags({ bags: 3, box: 1, ap: 4 }, '3(n + 4)'); PV.next('Let\'s pack');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up! What is the missing number?', show: B('6 × 47 = 6 × 40 + 6 × ' + Q), short: '6 × 47', why: '47 is 40 + 7. Share the 6 with both: <b>7</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 17, max: 2, say: 'Warm-up! Put 4 in for n.', show: B('5n − 3, n = 4'), short: '5n − 3', why: '5 × 4 = 20. 20 − 3 = <b>17</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: share it out', run: function (sc) {
    demo(sc, 'A number times a <em>bracket</em>.', [
      { draw: function () { bags({ bags: 1, box: 1, ap: 4 }, 'One bag: n + 4'); }, line: 'One bag: a box of n pretzels and 4 apples.' },
      { draw: function () { bags({ bags: 3, box: 1, ap: 4 }, '3(n + 4): 3 bags'); }, line: '3(n + 4) means 3 bags, all the same.' },
      { draw: function () { piles(3, 12, '3(n + 4) = 3n + 12', ['3 boxes: 3n', '3 × 4 = 12 apples']); }, line: 'Tip them out: 3 boxes and 12 apples. The 3 goes to both parts.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['A box and the apples in one bag. Then more bags.', false]; PV.ask(sc, packAct(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: like terms', run: function (sc) {
    demo(sc, '<em>Like terms</em> have the same letter.', [
      { draw: function () { piles(0, 0, '3n + 2 + 2n + 4'); }, line: 'On the table: 3n + 2 + 2n + 4.' },
      { draw: function () { piles(5, 0, 'Boxes with boxes: 3n + 2n = 5n', ['5n', '']); }, line: 'Boxes go with boxes: 3n + 2n = 5n.' },
      { draw: function () { piles(5, 6, '5n + 6', ['5n', '6']); }, line: 'Apples with apples: 2 + 4 = 6. So 5n + 6.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Join only the n terms.', true];
    PV.ask(sc, { kind: 'who', say: 'Simplify 4n + 3 + 2n. Who\'s right?', show: B('4n + 3 + 2n'),
      opts: [{ name: 'Avrumi', say: '9n. I joined them all.', pic: PIC.avrumi }, { name: 'Binyamin', say: '8n + 3. 4 × 2 is 8.', pic: PIC.binyamin }, { name: 'Dovid', say: '6n + 3. Only n joins n.', pic: PIC.dovid }], right: 2,
      why: '4n + 2n = 6n. The 3 has no n, so it stays: <b>6n + 3</b>. Avrumi joined the 3 too. Binyamin multiplied 4 × 2.', pay: 'Dovid joined like terms!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the boxes. Count the apples. Two piles.', false]; PV.ask(sc, sortAct(), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: both, and a minus', run: function (sc) {
    G4.worked(sc, 'Share first. Then <em>join</em> like terms.', [B('2(n + 3) + 4n'), B('2n + 6 + 4n'), B('6n + 6'), B(sg(-2) + '(n − 3) = ' + sg(-2) + 'n + 6')],
      ['2 times (n + 3), plus 4n.', 'Share the 2: 2n + 6. The 4n stays.', 'Join 2n and 4n: 6n + 6.', 'A minus outside goes to both parts. Minus times minus is plus.'], 'Share, then join like terms.');
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share first. Then join the n terms.', true]; PV.ask(sc, I.full(), 'learn', PV.go); } });
  S.push({ id: 'we5', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['The number outside goes to both parts, with its sign.', true]; PV.ask(sc, I.share(true), 'learn', PV.go); } });
  S.push({ id: 'we6', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['More bags this time. Each bag the same.', false]; PV.ask(sc, packAct(true), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Share with every part. Join like terms.', pic: PIC.scene, alt: PIC.alt, title: 'The bags are packed', home: 'Pack 2 bags for your family the same way. Write it short.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt, work: true }, game: { game: 'sky-bridges', skill: 'MATH.ALG.L08.03' }, shufPicks: true, id: 'g7-simp8', skill: 'I can simplify with the sharing rule and like terms.', builds: 'Same value, new look; letters in expressions', grower: { label: 'Bags packed', slots: 24 }, reteach: reteach, screens: S }); });
})();
