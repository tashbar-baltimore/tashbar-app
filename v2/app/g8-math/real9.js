/* v2/app/g8-math/real9.js: Level 8 Math, rational and irrational numbers (MATH.NUM.L09.01 on the map; 8.NS.A.1, Pre-Algebra ch. 9).
   I can tell a rational number from an irrational one. Builds on g8-math root9 (square roots).
   Story: in the beis medrash Shmuli and Eli measure the long table, then the slant across a square tile: √2 m, a number
   that never ends and never repeats.
   Model (traditional, RULES 18): a rational number can be written as a fraction of whole numbers (3/4, −2 = −2/1,
   0.25 = 1/4, 0.333... = 1/3): its decimal ends or repeats. An irrational number cannot: its decimal goes on with no
   pattern (√2 = 1.41421356..., π = 3.14159...). √ of a perfect square is whole (√49 = 7); √ of any other whole number is irrational.
   Kinds: pick by kind (whole number, rational but not whole, irrational), pick by value (which is irrational / rational),
   pad (count, write as a fraction), who, sorting cards into piles on the table.
   Shape (TEACH-PRACTICE-DEEPEN 1b, M8-FIX2 2026-12-23): warm-up, each way shown then done together, a short try of 6, the check; the Sky Bridges follows.
   Mistake met head-on: "0.333... goes on forever, so it is irrational" (it repeats: 1/3), in teach2 and the sort why lines.
   Two-right test (PROMPT-V6 section 4): the three kinds never overlap (whole numbers 0, 1, 2 ...; every other rational;
   irrational), and each number shown fits one; the which-is pick has one of its kind and two of the other kind.
   Every key is checked from the screen by docs/v2-all/program/l8-checks/chkl8b.js.
   Who's right? turn: Yehuda (exp9 Dovid, nonlin9 Avrumi, root9 Binyamin). Oops: Binyamin. */
(function () {
  var R = PV.rnd, B = G4.big;
  var PIC = { scene: '/pics/core-math-meas0402-today.webp', alt: 'Two boys stretch a measuring tape along a long table in a beis medrash',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 20 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var KIND = ['A whole number', 'Rational, not whole', 'Irrational'];
  var nsq = function () { var n = R(2, 99); while (Math.sqrt(n) % 1 === 0) n = R(2, 99); return n; };
  /* a number of kind k (0 whole, 1 rational not whole, 2 irrational), as the screen writes it */
  var mk = function (k) { var a = R(2, 9), b;
    if (k === 0) return PV.pick([String(R(0, 30)), '√' + a * a, (a * 4) + '/4', a + '.0']);
    if (k === 1) { b = PV.pick([2, 4, 5]); return PV.pick(['−' + R(1, 20), (a * b + 1) + '/' + b, '0.' + R(1, 9) + '5', '0.' + PV.pick(['333', '666', '1818', '2727', '4545']) + '...', '−' + a + '.5']); }
    return PV.pick(['√' + nsq(), 'π', '√' + nsq(), R(2, 5) + 'π']); };
  var I = {
    /* what kind of number? */
    name: function (t) { var k = t === undefined ? R(0, 2) : t, s = mk(k);
      var w = [(s === '0' ? 'It is zero' : /\./.test(s) ? s + ' = ' + (+s) : 'It is a count') + ': <b>a whole number</b>.', 'It is a fraction of whole numbers, but not whole: <b>rational, not whole</b>.', 'It cannot be a fraction. It never ends or repeats: <b>irrational</b>.'][k];
      if (/^√/.test(s) && k === 0) w = s + ' = ' + Math.sqrt(+s.slice(1)) + ': <b>a whole number</b>.';
      if (/\/4$/.test(s) && k === 0) w = s + ' = ' + (+s.split('/')[0] / 4) + ': <b>a whole number</b>.';
      return onSc(G4.shuf({ kind: 'pick', say: 'What kind of number is it?', show: Bs(s), opts: KIND.slice(), right: k, n: KIND[k], short: 'kind ' + s, why: w })); },
    /* which is irrational? */
    irr: function () { var a = R(2, 12), x = '√' + nsq();
      return onSc(G4.shuf({ kind: 'pick', say: 'Which is irrational?', show: tell('Two of them are rational.'), opts: [x, '√' + a * a, mk(1)], right: 0, n: x, short: 'irr ' + x,
        why: x.slice(1) + ' is not a perfect square, so <b>' + x + '</b> is irrational. √' + a * a + ' = ' + a + '.' })); },
    /* which is rational? */
    rat: function () { var a = R(2, 12), y = PV.pick(['√' + a * a, mk(1)]), z = '√' + nsq(), q = PV.pick(['π', '√' + nsq()]); while (q === z) q = 'π';
      return onSc(G4.shuf({ kind: 'pick', say: 'Which is rational?', show: tell('Two of them are irrational.'), opts: [y, z, q], right: 0, n: y, short: 'rat ' + y,
        why: '<b>' + y + '</b> can be written as a fraction. ' + z + ' and ' + q + ' cannot.' })); },
    /* how many are irrational? */
    count: function () { var ks = [0, 1, 2, 2, R(0, 2)].sort(function () { return Math.random() - 0.5; }).slice(0, 4), L = ks.map(mk);
      var n = ks.filter(function (k) { return k === 2; }).length;
      return onSc({ kind: 'pad', n: n, max: 1, say: 'How many are irrational?', show: Bs(L[0] + ',  ' + L[1] + ',') + Bs(L[2] + ',  ' + L[3]), short: 'count ' + L.join(','), why: 'Irrational: ' + (n ? L.filter(function (s, i) { return ks[i] === 2; }).join(', ') : 'none') + '. That is <b>' + n + '</b>.' }); },
    /* a decimal that ends, as a fraction */
    frac: function () { var c = PV.pick([[0.75, 4, 3, 0], [0.25, 4, 1, 0], [0.2, 5, 1, 0], [0.4, 5, 2, 0], [0.6, 5, 3, 0], [0.8, 5, 4, 0], [0.125, 8, 1, 0], [0.375, 8, 3, 0], [1.5, 2, 3, 0], [2.5, 2, 5, 0], [0.5, 2, 1, 1], [0.2, 5, 1, 1], [0.25, 4, 1, 1], [0.125, 8, 1, 1]]);
      if (c[3]) return onSc({ kind: 'pad', n: c[1], max: 2, say: 'Write it as a fraction. What is missing?', show: Bs(c[0] + ' = ' + c[2] + '/' + Q), short: c[0] + ' = 1/?', why: c[0] + ' = ' + c[2] + ' ÷ <b>' + c[1] + '</b>.' });
      return onSc({ kind: 'pad', n: c[2], max: 2, say: 'Write it as a fraction. What is missing?', show: Bs(c[0] + ' = ' + Q + '/' + c[1]), short: c[0] + ' = ?/' + c[1], why: c[0] + ' × ' + c[1] + ' = <b>' + c[2] + '</b>.' }); }
  };
  /* ---- THE MEASURING SCENE (FIX-REAL9 2026-12-23, COORD look 12:21: "put the numbers on the measuring scene, let the piles fill
     on the scene as he sorts"). Drawn on the picture itself (#pvspots; the picture is never cropped, so % places hold at every size):
     the tape along the table is marked 0, 1 m, 2 m and 2.5 m = 5/2; a 1 m tile lies on the table with its slant √2 m; three piles at
     the front of the table hold every number met so far (the teaching ones, then each pile he sorts right). In the check the piles are
     not shown, and a number on the screen is never shown in a pile, so a pile never gives an answer. ---- */
  var KEPT = [[], [], []], CHK = false;
  var keep = function (k, t) { if (KEPT[k].indexOf(t) < 0) KEPT[k].push(t); };
  var css = function () { if (document.getElementById('r9css')) return; var st0 = document.createElement('style'); st0.id = 'r9css';
    st0.textContent = '.r9l{position:absolute;transform:translate(-50%,-100%);background:#fffaf0;border:2px solid #7a5a2a;border-radius:8px;padding:1px 6px;font:800 clamp(11px,1.25vw,17px)/1.25 inherit;color:#3a2a10;white-space:nowrap;box-shadow:0 2px 6px rgba(40,25,5,.35)}' +
      '.r9l.hot{background:#ffe27a;border-color:#c0392b;color:#8a1c10}.r9tape{position:absolute;left:21%;top:54.6%;width:71.5%;height:2%;transform-origin:0 50%;transform:rotate(-.9deg)}' +
      '.r9tape i{display:block;height:100%;background:rgba(255,210,40,.85);box-shadow:0 0 10px 3px rgba(255,200,0,.75);border-radius:4px}.r9grow i{animation:r9g 1.4s ease-out both}' +
      '@keyframes r9g{from{width:0}to{width:100%}}.r9tile{position:absolute;left:21%;top:63%;width:13%;height:29%;overflow:visible}.r9tile .dg{stroke-dasharray:160;stroke-dashoffset:0}.r9draw .dg{animation:r9d 1.2s ease-out both}' +
      '@keyframes r9d{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}.r9p{position:absolute;top:59%;width:15.5%;height:39%;background:rgba(255,250,240,.9);border:2px dashed #7a5a2a;border-radius:8px;text-align:center;overflow:hidden}' +
      '.r9p.hot{border:3px solid #e0a800;box-shadow:0 0 12px rgba(255,200,0,.8)}.r9p b{display:block;font:800 clamp(9px,1vw,14px)/1.2 inherit;color:#2a5a9a;margin:2px 0}' +
      '.r9p span{display:inline-block;margin:1px;padding:0 4px;border-radius:6px;background:#fff;border:1px solid #c9b48a;font:700 clamp(10px,1.15vw,16px)/1.3 inherit;color:#222;white-space:nowrap}.r9p span.nw{background:#e4f6e4;border-color:#3c9a4a}' +
      '@media (max-width:699px){.r9p b{font-size:9px;white-space:nowrap;letter-spacing:-.2px}.r9p span{font-size:10px;padding:0 2px}}' +
      '@media (prefers-reduced-motion:reduce){.r9grow i,.r9draw .dg{animation:none}}';
    document.head.appendChild(st0); };
  var PSHORT = ['Whole', 'Rational, not whole', 'Irrational'];
  /* o: { grow, half (mark 2.5 m = 5/2), tile, draw, digits, piles, hl: 'tape' | 'tile' | 0-2 | 'all', hide: [numbers on the screen], nw: [just added] } */
  var scene = function (o) { css(); o = o || {}; var ph = window.innerWidth < 700, h = '', X = function (m) { return 21 + 28.6 * m; }, Y = function (m) { return 56.3 - 0.8 * m; };
    h += '<div class="r9tape' + (o.grow ? ' r9grow' : '') + '"><i></i></div>';
    [0, 1, 2].forEach(function (m) { h += '<div class="r9l" style="left:' + X(m) + '%;top:' + (Y(m) - 1.5) + '%">' + (m ? m + ' m' : '0') + '</div>'; });
    if (o.half !== false) h += '<div class="r9l' + (o.hl === 'tape' ? ' hot' : '') + '" style="left:auto;right:1%;transform:translate(0,-100%);top:' + (Y(2.5) - 1.5) + '%">2.5 m = 5/2</div>';
    if (o.tile && !(ph && o.piles)) { h += '<svg class="r9tile' + (o.draw ? ' r9draw' : '') + '" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="a square tile, 1 m on a side, with its slant">' +
        '<polygon points="16,4 86,4 100,96 0,96" fill="#f3ecd8" stroke="#7a5a2a" stroke-width="3" vector-effect="non-scaling-stroke"/>' +
        '<line class="dg" x1="16" y1="4" x2="100" y2="96" stroke="#c0392b" stroke-width="5" vector-effect="non-scaling-stroke" pathLength="160"/></svg>' +
        '<div class="r9l" style="left:27.5%;top:96.5%;transform:translate(-50%,-100%)">1 m</div>' +
        '<div class="r9l' + (o.hl === 'tile' ? ' hot' : '') + '" style="left:35%;top:78%;transform:translate(0,-50%)">√2 m' + (o.digits ? ' = <span id="r9dg">1.4</span>' : '') + '</div>'; }
    if (o.piles) { var hide = o.hide || [], nw = o.nw || [];
      (ph ? [2, 35, 68] : [50, 66.5, 83]).forEach(function (x, k) { var cs = KEPT[k].filter(function (t) { return hide.indexOf(t) < 0; }).slice(ph ? -2 : k === 1 ? -3 : -4);
        h += '<div class="r9p' + (o.hl === k || o.hl === 'all' ? ' hot' : '') + '" style="left:' + x + '%' + (ph ? ';width:30%;top:60%;height:38.5%' : '') + '"><b>' + PSHORT[k] + '</b>' + cs.map(function (t) { return '<span' + (nw.indexOf(t) >= 0 ? ' class="nw"' : '') + '>' + t + '</span>'; }).join('') + '</div>'; }); }
    return h; };
  var DIG = '1.41421356237309504880168872', dgT = null;
  var digits = function () { clearInterval(dgT); var k = 3, still = STAGE.calm && STAGE.calm(), M = window.innerWidth < 700 ? 13 : 24; dgT = setInterval(function () { var e = document.getElementById('r9dg'); if (!e) { clearInterval(dgT); return; }
      k = still ? M : k + 1; e.textContent = DIG.slice(0, Math.min(k, M)) + (k >= M ? '...' : ''); if (k >= M) clearInterval(dgT); }, 220); };
  var draw = function (o) { if (typeof document === 'undefined') return; setTimeout(function () { var el = document.getElementById('pvspots'); if (!el) return; el.innerHTML = scene(o); if (o && o.digits) digits(); }, 0); };
  /* the numbers a question shows, so no pile shows them */
  var onScreen = function (it) { var t = [].concat(it.opts || [], it.cards || [], [String(it.show || '').replace(/<[^>]*>/g, '')]).join(' '); var out = [];
    KEPT.forEach(function (p) { p.forEach(function (c) { if (t.indexOf(c) >= 0) out.push(c); }); }); return out; };
  var onSc = function (it) { it.sceneHtml = function () { return scene({ tile: true, piles: !CHK, hide: onScreen(it) }); }; return it; };
  /* a pile he sorts right stays on the table; the check uses no piles */
  var ask0 = PV.ask; if (ask0) PV.ask = function (sc, it, mode, done) { CHK = mode === 'check'; var a = [].slice.call(arguments);
    if (it && it.kind === 'sort' && !CHK && typeof done === 'function') a[3] = function (ok) { if (ok) it.cards.forEach(function (c, i) { c = [c[0], c[1], i]; keep(it.r9k ? it.r9k[c[2]] : c[1], c[0]); }); return done.apply(this, arguments); };
    return ask0.apply(this, a); };
  /* ---- ON THE TABLE (M678-S1 2026-12-22, check S1). He sorts number cards into piles laid out on the beis medrash table (whole
     number / rational, not whole / irrational; on Level 2 just rational / irrational), and taps every irrational (or every rational)
     number in a row of cards. Each card is one he must think about: √49 is whole, 0.333... repeats so it is rational, √50 is not. ---- */
  var PL3 = [{ x: 17, y: 78, w: 31, h: 38 }, { x: 50, y: 78, w: 31, h: 38 }, { x: 83, y: 78, w: 31, h: 38 }], PL2 = [{ x: 27, y: 78, w: 42, h: 38 }, { x: 73, y: 78, w: 42, h: 38 }];   /* on the table, under the marked tape (FIX-REAL9) */   /* x is the middle of each pile */
  var cardsOf = function (ks) { var out = [], seen = {}; ks.forEach(function (k) { var c, t = 0; do { c = mk(k); } while ((seen[c] || (/\.0$/.test(c) && seen.dot0)) && ++t < 30); if (/\.0$/.test(c)) seen.dot0 = 1; seen[c] = 1; out.push([c, k]); }); return out; };
  var reason = function (c, k) { return k === 2 ? c + ' never ends or repeats' : /^√/.test(c) ? c + ' = ' + Math.sqrt(+c.slice(1)) : /\.\.\.$/.test(c) ? c + ' repeats' : c; };
  var tapeOn = function () { var el = document.getElementById('pvspots'); if (el && !el.querySelector('.r9tape')) el.insertAdjacentHTML('beforeend', scene({}).replace(/<div class="r9tape[^>]*><i><\/i><\/div>/, '')); };
  I.S3 = function () { var ks = [0, 1, 2, R(0, 2), R(0, 2)].sort(function () { return Math.random() - .5; }), cs = cardsOf(ks);
    return { kind: 'sort', act: true, keepDraw: tapeOn, say: 'Put each number in its pile.', bins: KIND.slice(), places: PL3, cards: cs, n: cs.map(function (c) { return c[1]; }).join(''), short: 'sort ' + cs.map(function (c) { return c[0]; }).join(', '),
      why: KIND.map(function (b, j) { var m = cs.filter(function (c) { return c[1] === j; }); return m.length ? b + ': <b>' + m.map(function (c) { return c[0]; }).join(', ') + '</b>' : ''; }).filter(Boolean).join('. ') + '.' }; };
  I.S2 = function () { var ks = [0, 1, 2, 2, R(0, 2)].sort(function () { return Math.random() - .5; }), c0 = cardsOf(ks), cs = c0.map(function (c) { return [c[0], c[1] === 2 ? 1 : 0]; });
    return { kind: 'sort', keepDraw: tapeOn, r9k: c0.map(function (c) { return c[1]; }), act: true, say: 'Rational or irrational? Sort them.', bins: ['Rational', 'Irrational'], places: PL2, cards: cs, n: cs.map(function (c) { return c[1]; }).join(''), short: 'sort2 ' + cs.map(function (c) { return c[0]; }).join(', '),
      why: 'Rational (a fraction): <b>' + cs.filter(function (c) { return !c[1]; }).map(function (c) { return c[0]; }).join(', ') + '</b>. Irrational: <b>' + cs.filter(function (c) { return c[1]; }).map(function (c) { return c[0]; }).join(', ') + '</b>.' }; };
  I.F = function (want) { var ni = R(1, 3), ks = []; for (var i = 0; i < 5; i++) ks.push(i < ni ? 2 : R(0, 1)); var cs = cardsOf(ks.sort(function () { return Math.random() - .5; })),
      hit = cs.filter(function (c) { return want === 'irr' ? c[1] === 2 : c[1] !== 2; }).map(function (c) { return c[0]; });
    return onSc({ kind: 'findall', cards: cs.map(function (c) { return c[0]; }), find: hit, say: want === 'irr' ? 'Tap every irrational number.' : 'Tap every rational number.', short: (want === 'irr' ? 'irr ' : 'rat ') + cs.map(function (c) { return c[0]; }).join(','),
      why: (want === 'irr' ? 'Irrational: <b>' : 'Rational: <b>') + hit.join(', ') + '</b>. ' + cs.map(function (c) { return reason(c[0], c[1]); }).filter(function (t, i) { return /=|repeats/.test(t); }).join('. ') }); };
  /* kinds from a bag: every three draws hold each kind once, and the order changes (MISTAKES 3d: no slot always the same answer) */
  var bagK = [], kb = function () { if (!bagK.length) bagK = [0, 1, 2].sort(function () { return Math.random() - .5; }); return bagK.pop(); };
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): The Sky Bridges follows, so a short try of 6 (5 on the table), then the check */
  var LEVELS = [
    { name: 'Level 1: fraction or not', n: 2, gen: function (k) { return [I.S3, I.frac][k](); } },
    { name: 'Level 2: roots and π', n: 2, gen: function (k) { return [function () { return I.F('irr'); }, I.S2][k](); } },
    { name: 'Level 3: sort them all', n: 2, gen: function (k) { return [function () { return I.F('rat'); }, I.S3][k](); } }
  ];
  var checkSet = function () { return [I.S3(), I.F('irr'), I.F('rat'), I.count(), I.frac(), I.S3()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The tape measure', run: function (sc) {
    /* FIX-REAL9: the two lengths are measured ON the picture: the tape runs out to 2.5 m = 5/2, then the tile's slant is drawn and its digits never stop */
    var L = ['Shmuli pulls the tape along the table.', 'The table is 2.5 m long. That is 5/2: a fraction.', 'Now a square tile, 1 m on each side. Eli measures the slant.', 'The slant is √2 m. Look at the digits. They don\'t stop!'], k = 0;
    PV.show(sc, STAGE.say('A number that <em>never ends</em>!') + '<ul class="steps">' + L.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var mark = function () { var li = PV.$$ && PV.$$('.steps li')[k]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k === 0) draw({ grow: true, half: false }); if (k === 1) draw({ hl: 'tape' }); if (k === 2) draw({ tile: true, draw: true }); if (k === 3) { draw({ tile: true, digits: true, hl: 'tile' }); keep(1, '5/2'); keep(2, '√2'); }
      if (k < L.length - 1) PV.next('Show me', function () { k++; mark(); }); else PV.next('Let\'s find out'); };
    mark();
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The tape measure', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What does √2 do?', show: Bs('√2 = 1.41421356...'), opts: ['It ends after 8 digits', 'It repeats the 41 over and over, forever', 'It never ends and never repeats'], right: 2, n: 'never ends, never repeats',
      why: 'The digits of √2 go on with no pattern. It <b>never ends and never repeats</b>.', pay: 'It goes on!', sceneHtml: function () { setTimeout(digits, 0); return scene({ tile: true, digits: true, hl: 'tile' }); } }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 9, max: 2, say: 'Warm-up! What is the square root?', show: Bs('√81 = ' + Q), short: '√81', why: '9 × 9 = 81. <b>9</b>.', sceneHtml: function () { return scene({ tile: true, piles: true }); } }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 0.75, max: 3, dec: true, say: 'Warm-up! As a decimal. Use the point.', show: Bs('3 ÷ 4 = ' + Q), short: '3 ÷ 4', why: '3 ÷ 4 = <b>0.75</b>.', sceneHtml: function () { return scene({ tile: true, piles: true }); } }, 'learn', PV.go);
  } });
  /* M8-FIX2 (TEACH-PRACTICE-DEEPEN 1b): each way is shown, then done together at once, on the scene where it can be */
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: rational', run: function (sc) {
    G4.worked(sc, 'Rational: <em>a fraction</em> of whole numbers.', [Bs('3/4'), Bs('−2 = −2/1'), Bs('0.5 = 1/2')],
      ['3 over 4: rational.', '−2 is −2 over 1: rational. A minus number is not whole.', 'A decimal that ends is a fraction too.'], 'Rational: it can be a fraction. Whole numbers are 0, 1, 2, 3 ...');
    ['3/4', '−2'].forEach(function (t) { keep(1, t); }); draw({ tile: true, piles: true, hl: 1, nw: ['5/2', '3/4', '−2'] });
  } });
  S.push({ id: 'teach7', sec: 'learn', label: 'Learn: a decimal as a fraction', run: function (sc) {
    G4.worked(sc, 'Write a decimal as a <em>fraction</em>.', [Bs('0.375 = ' + Q + '/8'), Bs('0.375 × 8 = 3'), Bs('0.375 = 3/8')],
      ['The bottom is 8. What goes on top?', 'Times the decimal by the bottom: 3.', 'So 0.375 is 3 over 8. Check: 3 ÷ 8 = 0.375.'], 'Top = the decimal × the bottom.');
    keep(1, '0.375'); draw({ tile: true, piles: true, hl: 1, nw: ['0.375'] });
  } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Times it up to a whole number.', false]; PV.ask(sc, I.frac(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: repeats', run: function (sc) {
    G4.worked(sc, 'A decimal that <em>repeats</em> is rational.', [Bs('1 ÷ 3 = 0.333...'), Bs('0.333... = 1/3'), Bs('0.1818... = 2/11')],
      ['1 ÷ 3 never ends.', 'But the 3 repeats. It is 1/3.', 'A repeating pattern means a fraction.'], 'Ends or repeats: rational.');
    keep(1, '0.333...'); keep(1, '0.1818...'); draw({ tile: true, piles: true, hl: 1, nw: ['0.333...', '0.1818...'] });
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Can it be a fraction? Does it repeat?', true]; PV.ask(sc, I.name(1), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: irrational', run: function (sc) {
    G4.worked(sc, 'Irrational: it <em>can\'t</em> be a fraction.', [Bs('√2 = 1.41421356...'), Bs('π = 3.14159265...'), Bs('2π, 3π: no end, no pattern')],
      ['The slant across a square tile, 1 by 1.', 'π, round a circle. 3.14 is only close.', 'They never end and never repeat. 2π and 3π too.'], 'No end and no pattern: irrational.');
    keep(2, 'π'); draw({ tile: true, digits: true, hl: 'tile' });
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: square roots', run: function (sc) {
    G4.worked(sc, '√ of a <em>perfect square</em> is whole.', [Bs('√49 = 7'), Bs('√50 = 7.0710678...'), Bs('√50: irrational')],
      ['49 = 7 × 7. Whole.', '50 is not a perfect square.', 'So √50 is irrational.'], 'Perfect square: whole. Not: irrational.');
    keep(0, '√49'); keep(2, '√50'); draw({ tile: true, piles: true, hl: 'all', nw: ['√49', '√50'] });
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Is 50 a perfect square?', true];
    PV.ask(sc, { kind: 'who', say: '√50. Rational or not?', show: Bs('√50'),
      opts: [{ name: 'Tzvi', say: 'Rational. √50 = 25.', pic: PIC.tzvi }, { name: 'Yehuda', say: 'Irrational. 50 is not a perfect square.', pic: PIC.yehuda }, { name: 'Avrumi', say: 'Rational. 50 is a whole number.', pic: PIC.avrumi }], right: 1,
      why: '7 × 7 = 49 and 8 × 8 = 64. No whole number makes 50: <b>irrational</b>.', pay: 'Yehuda is right!', sceneHtml: function () { return scene({ tile: true, piles: true, hide: ['√50'] }); } }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Perfect square, or not?', true]; PV.ask(sc, I.irr(), 'learn', PV.go); } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: three kinds', run: function (sc) {
    G4.worked(sc, 'Three kinds: <em>whole</em>, <em>rational</em>, <em>irrational</em>.', [Bs('0, 1, 2, √9, 12/4'), Bs('−5, 3/4, 0.25, 0.666...'), Bs('√2, √10, π')],
      ['Whole numbers: 0, 1, 2 ... (12/4 = 3).', 'Other rational numbers.', 'Irrational: never a fraction.'], 'Every number fits one kind.');
    ['0', '12/4', '√9'].forEach(function (t) { keep(0, t); }); keep(1, '−5'); keep(2, '√10'); draw({ tile: true, piles: true, hl: 'all', nw: ['0', '12/4', '√9', '−5', '√10'] });
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Watch me: the piles', run: function (sc) {
    PV.playDemo(sc, 'Put each number in its pile.', { kind: 'sort', act: true, bins: KIND.slice(), places: PL3, cards: [['√49', 0], ['0.333...', 1], ['√50', 2]], n: '012', short: 'demo sort', why: '' }, [
      { line: '√49: 7 × 7 = 49. So √49 = 7, a whole number.', sel: ['[data-so="0"]', '[data-sb="0"]'], wait: 2000 },
      { line: '0.333... repeats. It is 1/3: rational, not whole.', sel: ['[data-so="1"]', '[data-sb="1"]'], wait: 2000 },
      { line: '50 is not a perfect square. √50 never ends or repeats: irrational.', sel: ['[data-so="2"]', '[data-sb="2"]'], wait: 2200 },
      { line: 'Ask: whole? A fraction? Neither: irrational.', wait: 2200 }]);
  } });
  S.push({ id: 'weS', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Whole? A fraction? Neither is irrational.', true]; PV.ask(sc, I.S3(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Try it', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* no big moment, What went wrong or mixed review: the Sky Bridges does the practice, the mistakes and the mixing (1b) */
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'A fraction? <em>Rational</em>. Never? <em>Irrational</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your lengths', home: 'Find √2 on a calculator. Does it end?' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], game: { game: 'sky-bridges', skill: 'MATH.NUM.L09.01' }, id: 'g8-real9', skill: 'I can tell a rational number from an irrational one.', builds: 'Level 8: square roots and cube roots', grower: { label: 'Lengths', slots: 40 }, screens: S }); });
})();
