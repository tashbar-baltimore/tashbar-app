/* v2/app/g4-math/cmp5.js: Grade 4 Math, times as many: compare with the bar model (MATH.OPS.L05.04; 4.OA.A.1-2, the 1.0 ladder).
   I can solve "times as many" with same-size boxes. Builds on g4-math fact12 (facts to 12) and expr5 (expressions).
   TEACH, PRACTICE, DEEPEN (seat L-45, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks; The Sky
   Bridges (level TA) does the practice.
   The Grade 4 times unit world: Tzvi Hirsch's bakery (fact12 rows of rolls, fact5 equal rows). Here: kugel pans for a simcha.
   Two lanes on the tray, Tzvi's and Abba's. Tzvi's pans sit in one box. "Abba has 3 times as many" = Abba's lane gets 3 boxes the
   same size as Tzvi's (he puts them). "Abba has 12, 3 times as many as Tzvi" = he shares 12 pans into 3 boxes, one round at a time.
   "3 more than" = 3 single pans, not boxes. The boxes ARE the bar model, made of real pans.
   PLAIN-WORDS-TAUGHT: times as many (taught first with the boxes).
   The mistake taught head-on (in the check): Eli read "4 more than 6" as 4 times as many and said 24; he builds what Abba really has.
   Teach it again, another way (L.reteach): the same boxes with numbers in them, no pans: 5 | 5 | 5 = 15, and 15 ÷ 3 = 5 back.
   Art: g4-bake-sheet-top (scene: the sheet is the tray), g4-bake-box-top (each box), bake-kugel-pan (each pan); L45-BAKE. */
(function () {
  var R = PV.rnd, B = G4.big;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var PAN = '/pics/bake-kugel-pan.webp';
  var SCENE = { pic: '/pics/g4-bake-sheet-top.webp', alt: 'A big baking sheet on the bakery table, seen from above', work: true };
  var BOX = '/pics/g4-bake-box-top.webp';
  var END = { pic: '/pics/bake-shabbos-street.webp', alt: 'Men and boys walk home on Friday with white bakery boxes and challah while the bakery window glows' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };

  /* THE TRAY: two lanes. o = { t: Tzvi's box (count, or '?'), boxes: [counts] in Abba's lane, loose: single pans in Abba's lane,
     nums: true (numbers in the boxes, no pans: the reteach), tags: show the totals, sum } */
  var css = function () { if ($('#kgcss')) return; var s = document.createElement('style'); s.id = 'kgcss'; s.textContent =
    '.kg-tray{display:none}' +   /* L45-BAKE: the painted baking sheet is the tray */
    '.kg-lane{position:absolute;left:1.5%;font:900 clamp(10px,1.4vw,18px)/1 system-ui,sans-serif;color:#5a3000;background:#ffe6a8;border-radius:8px;padding:3px 6px;transform:translateY(-50%)}' +
    '.kg-box{position:absolute;border-radius:8px;background:url(' + BOX + ') center/100% 100% no-repeat;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3));transform:translateY(-50%);box-sizing:border-box}' +   /* the real open bakery box (L45-BAKE) */
    '.kg-in{position:absolute;left:9%;right:9%;top:30%;bottom:5%;display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:minmax(0,1fr);align-content:center;place-items:center}' +   /* its pans sit inside, below the lid */
    '.kg-box.q{outline:3px solid #e0452b;outline-offset:-2px}.kg-box.new{animation:kgin .35s ease-out}.kg-box img{width:92%;height:100%;object-fit:contain;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}' +
    '.kg-box b{grid-column:1/-1;font:900 clamp(14px,2.4vw,30px)/1 system-ui,sans-serif;color:#1b4fa8}.kg-box.q b{color:#e0452b}' +
    '.kg-one{position:absolute;transform:translateY(-50%);filter:drop-shadow(0 0 3px #ff8a00)}' +
    '.kg-t{position:absolute;transform:translateY(-50%);font:900 clamp(11px,1.5vw,20px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:3px 6px}' +
    '.kg-sum{position:absolute;left:16.5%;bottom:.5%;font:900 clamp(13px,2vw,26px)/1 system-ui,sans-serif;color:#fff;background:rgba(80,40,10,.82);border-radius:10px;padding:5px 10px}' +
    '.kg-pile{position:absolute;right:1%;top:2%;font:900 clamp(12px,1.6vw,20px)/1 system-ui,sans-serif;color:#fff;background:rgba(80,40,10,.82);border-radius:10px;padding:5px 9px;display:flex;align-items:center;gap:6px}.kg-pile img{width:clamp(22px,4vw,48px)}' +
    '.kg-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.kg-btns button{font:800 19px system-ui,sans-serif;padding:10px 14px;border-radius:14px;border:2px solid #c9a46a;background:#fff8e8;cursor:pointer}' +
    '@keyframes kgin{from{transform:translateY(-50%) scale(.6);opacity:0}to{transform:translateY(-50%);opacity:1}}';
    document.head.appendChild(s); };
  var BW = 11.5, PW = 5.2;   /* a box's width and a single pan's width, in % of the scene */
  var boxH = function (o) { var w = '<div class="kg-box' + (o.q ? ' q' : '') + (o.fresh ? ' new' : '') + '" style="left:' + o.x + '%;top:' + o.y + '%;width:' + BW + '%;height:' + o.h + '%">';
    w += '<div class="kg-in">';
    if (o.nums || o.q) return w + '<b>' + (o.q ? '?' : o.c) + '</b></div></div>';
    for (var i = 0; i < o.c; i++) w += '<img src="' + PAN + '" alt="">'; return w + '</div></div>'; };
  var tray = function (o) {
    var host = $('#pvspots'); if (!host) return; css();
    var TY = 31, AY = 68, H = 28, X = 16.5, h = '<div class="kg-tray"></div><span class="kg-lane" style="top:' + TY + '%">Tzvi</span><span class="kg-lane" style="top:' + AY + '%">Abba</span>';
    if (o.t != null) h += boxH({ x: X, y: TY, h: H, c: o.t, q: o.t === '?', nums: o.nums });
    var boxes = o.boxes || [], x = X;
    boxes.forEach(function (c, i) { h += boxH({ x: x, y: AY, h: H, c: c, q: c === '?', nums: o.nums, fresh: i === o.fresh }); x += BW + 1; });
    for (var l = 0; l < (o.loose || 0); l++) { h += '<img class="kg-one" src="' + PAN + '" alt="" style="left:' + x + '%;top:' + AY + '%;width:' + PW + '%">'; x += PW + .6; }
    if (o.tags && (boxes.length || o.loose)) { var tot = boxes.reduce(function (a, c) { return a + (+c || 0); }, 0) + (o.loose || 0); h += '<span class="kg-t" style="left:' + (x + .5) + '%;top:' + AY + '%">' + tot + '</span>'; }
    if ((o.tagT != null ? o.tagT : o.tags) && typeof o.t === 'number') h += '<span class="kg-t" style="left:' + (X + BW + 1.5) + '%;top:' + TY + '%">' + o.t + '</span>';
    if (o.pile != null) h += '<div class="kg-pile"><img src="' + PAN + '" alt="">' + o.pile + ' to share</div>';
    if (o.sum) h += '<div class="kg-sum">' + o.sum + '</div>';
    host.innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };

  /* THE ACT on the tray, then he writes the number.
     ask 'big': Tzvi has v, Abba k times as many: he puts boxes of v (k). Answer k × v.
     ask 'small': Abba has T, k times as many as Tzvi: he shares T into k boxes, one round at a time. Answer v.
     ask 'times': Abba has T, Tzvi v: he puts boxes of v until T. Answer k.
     ask 'build': "k more than" or "k times as many": he chooses: + 1 box of v, or + 1 pan. Answer what Abba has. */
  var tg = function (it) { it.tags = true; return it; };   /* totals on the tray: Together only (unit review MUST 2) */
  var act = function (o) {
    var it = { kind: 'scene', act: true, drawn: 1, say: o.say, show: o.show, short: o.short, why: o.why, pay: o.pay, n: o.n };
    it.draw = function (sc, head, finish, quiet) {
      var boxes = [], loose = 0, left = o.T, padOn = false;
      if (o.ask === 'small') for (var i = 0; i < o.k; i++) boxes.push(0);
      var btns = o.ask === 'small' ? [['sh', 'Put 1 in each box']] : o.ask === 'build' ? [['bx', 'Put a box of ' + o.v], ['pn', 'Put 1 pan'], ['un', 'Take back']] : [['bx', 'Put a box of ' + o.v]];
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<div class="kg-btns" id="kgb">' + btns.map(function (b) { return '<button data-kg="' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div>' +
        '<div class="runline" id="rl"></div><p class="hline" id="kgq" hidden>' + o.q + '</p><div id="kgp" hidden></div>');
      var tot = function () { return boxes.reduce(function (a, c) { return a + c; }, 0) + loose; };
      var ready = function () { return o.ask === 'big' ? boxes.length === o.k : o.ask === 'small' ? left === 0 : o.ask === 'times' ? tot() >= o.T : boxes.length + loose > 0; };
      /* build: what he built counts too (review fix 3): more = one box like Tzvi's and k single pans; times = k boxes */
      var built = function () { return o.ask !== 'build' || (o.more ? (boxes.length === 1 && loose === o.k) || (boxes.length === 0 && loose === o.v + o.k) : boxes.length === o.k && loose === 0); };
      var draw = function (fresh) {
        /* unit review MUST 2: the totals (the answer) show only on Together screens (it.tags); in practice he sees just what the question gives */
        var show = !quiet && !!it.tags;
        tray({ t: o.ask === 'small' ? (left ? '?' : boxes[0]) : o.v, boxes: boxes, loose: loose, tags: show || (!quiet && o.ask === 'times'), tagT: !quiet && (o.ask !== 'small' || show), fresh: fresh, pile: o.ask === 'small' ? left : null });
        $('#rl').innerHTML = quiet ? '' : o.ask === 'small' ? (left < o.T ? (show ? 'Each box has ' + boxes[0] + '.' : 'Pans left: ' + left + '.') : 'Tap to put 1 pan in each box.') :
          o.ask === 'times' || show ? (boxes.length || loose ? 'Abba has ' + tot() + '.' : '') : (boxes.length ? boxes.length + (boxes.length === 1 ? ' box' : ' boxes') : '') + (boxes.length && loose ? ' and ' : '') + (loose ? loose + (loose === 1 ? ' pan' : ' pans') : '') + (boxes.length || loose ? '.' : '');
        if (ready() && !padOn) { padOn = true; $('#kgq').hidden = false; $('#kgp').hidden = false; }
      };
      $$('#kgb button').forEach(function (b) { b.onclick = function () { var k = b.dataset.kg;
        if (k === 'sh') { if (!left) { PV.info('All shared.'); return; } for (var i = 0; i < o.k; i++) boxes[i]++; left -= o.k; }
        else if (k === 'bx') { if (o.ask === 'big' && boxes.length >= o.k) { PV.info('That is ' + o.k + ' boxes already.'); return; } if (o.ask === 'times' && tot() >= o.T) { PV.info('Abba has ' + o.T + ' already.'); return; } if (boxes.length >= 5 || boxes.length + loose >= 6) { PV.info('That is a lot! Take one back.'); return; } boxes.push(o.v); }
        else if (k === 'pn') { if (boxes.length + loose >= 11) { PV.info('That is a lot! Take one back.'); return; } loose++; }
        else if (k === 'un') { if (loose) loose--; else if (boxes.length) boxes.pop(); }
        STAGE.tone([[480 + tot() * 12, .05, .08, 'triangle']]); draw(k === 'bx' ? boxes.length - 1 : -1); }; });
      PV.pad($('#kgp'), function (val, el) { $$('#kgb button').forEach(function (x) { x.style.pointerEvents = 'none'; }); finish(val === it.n && built(), val, el, (val === it.n && !built() ? 'Your tray does not show it yet. ' : '') + it.why); }, 3);
      draw();
    };
    it.auto = function (wrong) {
      var tap = function (k, n) { for (var i = 0; i < n; i++) $('[data-kg="' + k + '"]').click(); };
      if (o.ask === 'big') tap('bx', o.k); else if (o.ask === 'small') tap('sh', o.T / o.k); else if (o.ask === 'times') tap('bx', o.T / o.v);
      else if (o.more) { tap('bx', 1); tap('pn', o.k); } else tap('bx', o.k);
      String(wrong ? it.n + 1 : it.n).split('').forEach(function (d) { $('#kgp [data-k="' + d + '"]').click(); }); $('#kgp [data-k="ck"]').click();
    };
    return it;
  };
  var I = {
    big: function (k, v) { k = k || R(2, 5); v = v || R(2, 6); return act({ ask: 'big', k: k, v: v, n: k * v, say: 'Tzvi has ' + v + ' pans. Abba has ' + k + ' times as many.', q: 'How many pans does Abba have?',
      short: 'Tzvi ' + v + ', Abba ' + k + ' times as many', pay: k * v + ' pans!', why: k + ' boxes of ' + v + ': ' + k + ' × ' + v + ' = <b>' + k * v + '</b>.' }); },
    small: function (k, v) { k = k || R(2, 4); v = v || R(2, 6); var T = k * v; return act({ ask: 'small', k: k, v: v, T: T, n: v, say: 'Abba has ' + T + ' pans. That is ' + k + ' times as many as Tzvi.', q: 'How many pans does Tzvi have?',
      short: 'Abba ' + T + ', ' + k + ' times as many as Tzvi', pay: 'Tzvi has ' + v + '!', why: T + ' in ' + k + ' same boxes: ' + T + ' ÷ ' + k + ' = <b>' + v + '</b> in each. Tzvi has one box.' }); },
    times: function () { var k = R(2, 5), v = R(2, 6), T = k * v; return act({ ask: 'times', k: k, v: v, T: T, n: k, say: 'Abba has ' + T + ' pans. Tzvi has ' + v + '.', q: 'How many times as many?',
      short: 'Abba ' + T + ', Tzvi ' + v + ': how many times?', pay: k + ' times!', why: 'Boxes of ' + v + ' until ' + T + ': ' + k + ' boxes. ' + T + ' ÷ ' + v + ' = <b>' + k + '</b>.' }); },
    build: function (more, k, v, say) { k = k || R(2, 4); v = v || R(3, 6); var n = more ? v + k : k * v;
      return act({ ask: 'build', more: more, k: k, v: v, n: n, say: say || 'Tzvi has ' + v + '. Abba has ' + (more ? k + ' more than Tzvi' : k + ' times as many') + '.', q: 'How many pans does Abba have?',
        short: more ? 'Tzvi ' + v + ', Abba ' + k + ' more than Tzvi' : 'Tzvi ' + v + ', Abba ' + k + ' times as many (build)', pay: n + ' pans!',
        why: more ? k + ' more than Tzvi: a box like his and ' + k + ' single pans. ' + v + ' + ' + k + ' = <b>' + n + '</b>.' : k + ' times as many: ' + k + ' boxes of ' + v + '. ' + k + ' × ' + v + ' = <b>' + n + '</b>.' }); },
    eli: function () { var v = R(5, 6), k = 4; var it = I.build(true, k, v, 'Tzvi has ' + v + '. Abba has 4 more than Tzvi. Eli did 4 × ' + v + '. Build it right.'); it.short = 'Eli did 4 × ' + v + ' for 4 more than ' + v; return it; }
  };

  /* "Watch me" on the tray: each step sets the tray and says one short line */
  var watch = function (sc, title, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0, step = function () {
      if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); STAGE.tone([[560, .05, .08, 'triangle']]);
      s.tags = s.tags !== false; tray(s); setTimeout(step, 1500); };
    $('#nav').innerHTML = ''; setTimeout(step, 400);
  };

  var LEVELS = [
    { name: 'Times as many', n: 2, gen: function (k) { return k ? I.small() : I.big(); } },
    { name: 'How many times?', n: 2, gen: function (k) { return k ? I.build(R(0, 1) === 1) : I.times(); } },
    { name: 'More, or times?', n: 2, gen: function (k) { return k ? I.big(R(3, 5), R(4, 6)) : I.build(R(0, 1) === 1); } }
  ];
  var checkSet = function () { return [I.big(), I.small(), I.times(), I.build(false), I.build(true), I.eli()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>times as many</em>.') + '<p class="hline">Kugel for the simcha! Tzvi and Abba bake.</p>');
    tray({ t: 3, boxes: [3, 3], tags: true }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(3, 5), b = R(4, 8);
    PV.ask(sc, { kind: 'pad', n: a * b, say: 'Warm-up. What is ' + a + ' × ' + b + '?', show: Q(a + ' × ' + b + ' = ?'), short: a + ' × ' + b, why: a + ' × ' + b + ' = <b>' + a * b + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: times as many', run: function (sc) {
    watch(sc, 'Tzvi has 5. Abba has <em>3 times as many</em>.', [
      { t: 5, line: 'Tzvi has 5 pans. One box of 5.' }, { t: 5, boxes: [5], fresh: 0, line: '3 times as many: 3 boxes the same size.' },
      { t: 5, boxes: [5, 5, 5], fresh: 2, line: '5, 10, 15.' }, { t: 5, boxes: [5, 5, 5], line: '3 × 5 = <b>15</b>. Abba has 15.', sum: '3 × 5 = 15' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put one box for each time.', false]; PV.ask(sc, tg(I.big()), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: share', run: function (sc) {
    watch(sc, 'Abba has 12. That is <em>3 times as many</em> as Tzvi.', [
      { t: '?', boxes: [0, 0, 0], pile: 12, line: '3 times as many: 3 same boxes.' }, { t: '?', boxes: [1, 1, 1], pile: 9, line: 'I share: 1 in each box.' },
      { t: '?', boxes: [4, 4, 4], pile: 0, line: 'Again and again. 4 in each box.' }, { t: 4, boxes: [4, 4, 4], line: 'Tzvi has one box: <b>4</b>. 12 ÷ 3 = 4.', sum: '12 ÷ 3 = 4' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Share until no pans are left.', false]; PV.ask(sc, tg(I.small()), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: more, or times?', run: function (sc) {
    watch(sc, 'Tzvi has 5. Abba: <em>3 more</em>, or <em>3 times as many</em>?', [
      { t: 5, boxes: [5], loose: 3, line: '3 more than Tzvi: a box like his, and 3 single pans. 5 + 3 = <b>8</b>.', sum: '3 more: 8' },
      { t: 5, boxes: [5, 5, 5], line: '3 times as many: 3 boxes. 3 × 5 = <b>15</b>.', sum: '3 times: 15' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['More: his box and single pans. Times: whole boxes.', false]; PV.ask(sc, tg(I.build(true)), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can solve <em>times as many</em>!', pic: END.pic, alt: END.alt, title: 'Kugel for the simcha', home: 'Find something at home that is 2 times as long as your hand.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: the boxes with numbers in them, no pans */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Now <em>another way</em>: numbers in boxes.') + '<ol class="demo" id="dmo"></ol>');
    var steps = [{ line: 'Tzvi has 6. Write 6 in his box.', t: 6, nums: true }, { line: 'Abba has 3 times as many: 3 boxes of 6.', t: 6, boxes: [6, 6, 6], nums: true },
      { line: '6 + 6 + 6 = 18. That is 3 × 6 = <b>18</b>.', t: 6, boxes: [6, 6, 6], nums: true, sum: '3 × 6 = 18' },
      { line: 'Back the other way: 18 in 3 boxes. 18 ÷ 3 = <b>6</b>.', t: '?', boxes: [6, 6, 6], nums: true, sum: '18 ÷ 3 = 6' }], k = 0;
    var one = function () { var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); tray(s);
      if (k < steps.length) PV.next('Next', one); else PV.next('Try again', function () { PV.ask(sc, I.small(), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-cmp5', skill: 'I can solve "times as many" with same-size boxes.', builds: 'Facts to 12, and expressions', game: { game: 'sky-bridges', skill: 'MATH.OPS.L05.04', lv: 'TA' }, grower: { label: 'Kugels baked', slots: 40 }, screens: S }); });
})();
