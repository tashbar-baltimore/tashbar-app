/* v2/app/g5-math/mdec6.js: Level 5 Math, multiply and divide decimals (program.json Level 5 "Decimals: multiply and divide"; 5.NBT.A.2, B.7).
   I can multiply and divide decimals and put the point in the right place. Builds on g4-math/adec5 (add and take away decimals) and g5-math/pv6a (powers of ten).
   RULES 18: the standard method: × or ÷ by 10, 100, 1,000 moves the point; multiply as if there were no points, then count the digits after the points
   and put that many in the answer; divide by a whole number with the point straight up. An estimate is only a check.
   Story: the yeshiva chesed sale (prices, boxes, sharing a bill).
   Kinds: pad with a point key (shift, decimal × whole, decimal × decimal, decimal ÷ whole, money stories), pick (where the point goes: 7.44 / 74.4 / 0.744,
   exactly one right; an estimate: about 15 / 1.5 / 150), who. Two-right test: picks worked by value (chkl5a.js), the estimate's other two are 10 times off.
   Mistake met head-on: counting only one point's digits (1.5 × 0.3 = 4.5). Big moment: five bills at the chesed sale. */
(function () {
  var R = PV.rnd;
  var PIC = { scene: '/pics/lang-mech7-chesed-sale.webp', alt: 'A school chesed sale in a yeshiva lobby: boys set out knitted blankets, scarves, hats and boxes of rugelach on a long table',
    end: '/pics/core-math-frac0504-today.webp', ealt: 'A boy counts a row of dimes beside stacks of pennies at a table',
    avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp', dovid: '/pics/core-f-cast-dovid.webp' };
  var box = function (s) { return '<div style="text-align:center">' + s + '</div>'; };
  var big = function (h) { return '<div class="num" style="text-align:center;font-size:34px">' + h + '</div>'; };
  var fx = function (x) { return +x.toFixed(4); };   /* no float tails: 2.4 × 3 = 7.2, not 7.199999 */
  var ds = function (x) { return typeof x === 'string' ? x : String(fx(x)); };   /* the tag acts carry n as text already */
  var places = function (x) { var s = ds(x); return s.indexOf('.') < 0 ? 0 : s.length - s.indexOf('.') - 1; };
  var dec = function (lo, hi, k) { var v; do { v = R(lo, hi) / Math.pow(10, k); } while (places(v) !== k); return fx(v); };   /* exactly k digits after the point */
  /* ---- THE PRICE TAG (L68-REST 2026-12-22, check S1): a price tag lies on the blankets in the scene. He moves the point on it (× or ÷ by
     10, 100, 1,000), or he works the digits as if there were no points (types them), and then taps where the point goes on the tag:
     the tag shows the number his point makes. A first-try right answer adds a dime to the money raised. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  /* a screen with no scene (the big moment, the mixed review): the act brings the scene picture into the card and draws on it */
  var inl = function (sc) { if (document.querySelector('#pvspots')) return; var d = document.createElement('div'); d.id = 'pvspots';
    d.style.cssText = 'position:relative;width:min(100%,440px);aspect-ratio:1100/620;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover';
    var say = document.querySelector('.st-cmd'); if (say && say.parentNode) say.parentNode.insertBefore(d, say.nextSibling); };
  var tag = function (inner, note) { var el = $1('#pvspots'); if (!el) return; el.innerHTML = '<div style="position:absolute;' + (el.clientWidth < 500 ? 'left:2%;top:40%;width:96%;height:57%' : 'left:3%;top:66%;width:50%;height:31%') + ';container-type:size;background:#fffaf0;border:2px solid #8a5a2b;border-radius:12px 40px 40px 12px;box-shadow:0 4px 12px rgba(0,0,0,.4);pointer-events:none">' +
      '<div style="position:absolute;left:4cqw;right:8cqw;top:10cqh;height:56cqh;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:min(13cqw,46cqh);line-height:1;color:#2a1a08">' + inner + '</div>' +
      '<div style="position:absolute;left:0;right:4cqw;bottom:6cqh;text-align:center;font-weight:800;font-size:min(5.4cqw,16cqh);color:#7a4a1c">' + (note || '') + '</div></div>'; };
  var DOT = '<span style="color:#e0452b;font-size:1.3em;line-height:.7">.</span>';
  /* move the point: start a, p = 10, 100 or 1,000, up = × */
  var moveAct = function (a, p, up, n, base) { var k = String(p).length - 1;
    var it = Object.assign({}, base, { kind: 'tagmove', act: true, drawn: 1 });
    it.draw = function (sc, head, finish) { var v = a, m = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns"><button class="trade" id="dml">◀ Point left</button><button class="trade" id="dmr">Point right ▶</button><button class="trade" id="dmk">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function () { tag(ds(v).replace('.', DOT), m ? 'Moved ' + Math.abs(m) + (Math.abs(m) === 1 ? ' place ' : ' places ') + (m > 0 ? 'right' : 'left') : 'Move the point.'); };
      $1('#dml').onclick = function () { if (m <= -4) return; v = fx(v / 10); m--; STAGE.tone([[520 + 40 * Math.abs(m), .05, .08, 'sine']]); draw(); };
      $1('#dmr').onclick = function () { if (m >= 4) return; v = fx(v * 10); m++; STAGE.tone([[520 + 40 * Math.abs(m), .05, .08, 'sine']]); draw(); };
      $1('#dmk').onclick = function () { finish(v === n, ds(v), $1('#dmk'), v === n ? it.why : ds(v) + ' is not it. ' + it.why); };
      draw(); };
    it.auto = function (wrong) { var t = k + (wrong ? 1 : 0); for (var i = 0; i < t; i++) $1(up ? '#dmr' : '#dml').click(); $1('#dmk').click(); };
    return it; };
  /* put the point: the digits D (a whole number) are worked first when ask is set (he types them), then he taps the gap where the point goes */
  var pointAct = function (D, n, base, ask) { var ds0 = String(D);
    var it = Object.assign({}, base, { kind: 'tagpoint', act: true, drawn: 1 });
    it.draw = function (sc, head, finish) { var at = -1;
      var step2 = function () { $1('#dpw').innerHTML = '<p class="runline">Tap where the point goes on the tag.</p><div class="hopbtns"><button class="trade" id="dpk">Check</button></div>';
        var draw = function () { var h = '', L = ds0.length;
          for (var i = 0; i <= L; i++) { h += '<span data-dg="' + i + '" style="display:inline-grid;place-items:center;min-width:7cqw;height:46cqh;margin:0 .2cqw;border-radius:1cqw;pointer-events:auto;cursor:pointer;' + (i === at ? '' : 'border-bottom:1.2cqh solid #e0a040') + '">' + (i === at ? (i === 0 ? '0' + DOT : DOT) : '') + '</span>' + (i < L ? ds0[i] : ''); }
          tag(h, at < 0 ? 'Tap a gap.' : 'It reads ' + ds(D / Math.pow(10, L - at)) + '.');
          $$1('[data-dg]').forEach(function (g) { g.onclick = function () { at = +g.dataset.dg; STAGE.tone([[700, .05, .08, 'sine']]); draw(); }; }); };
        $1('#dpk').onclick = function () { if (at < 0) { PV.info('Tap a gap on the tag first.'); return; } var v = fx(D / Math.pow(10, ds0.length - at)); finish(v === n, ds(v), $1('#dpk'), v === n ? it.why : ds(v) + ' is not it. ' + it.why); };
        draw(); };
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div id="dpw"></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      if (!ask) { step2(); return; }
      tag(ask[0], 'No points yet.');
      $1('#dpw').innerHTML = '<p class="runline">' + ask[1] + '</p><div id="w"></div>';
      PV.pad($1('#w'), function (val, el) { if (val !== D) { finish(false, val, el, it.why); return; } STAGE.tone([[700, .05, .08, 'sine']]); step2(); }, 6); };
    it.auto = function (wrong) { var pk = function (d) { var b = [].slice.call(document.querySelectorAll('#w button')).filter(function (x) { return x.textContent.trim() === d; })[0]; if (b) b.click(); };
      if (ask) { String(D).split('').forEach(pk); var ck = [].slice.call(document.querySelectorAll('#w button')).filter(function (x) { return /Check|Write/.test(x.textContent); })[0]; if (ck) ck.click(); }
      var L = ds0.length, want = -1; for (var i = 0; i <= L; i++) if (fx(D / Math.pow(10, L - i)) === n) want = i;
      $1('[data-dg="' + (wrong ? (want > 0 ? want - 1 : want + 1) : want) + '"]').click(); $1('#dpk').click(); };
    return it; };
  var I = {
    /* × or ÷ by 10, 100, 1,000: the point moves */
    shift: function () { var p = PV.pick([10, 100, 1000]), up = R(0, 1), a, n;
      if (up) { a = dec(101, 9999, R(2, 3)); n = fx(a * p); if (String(n).replace('.', '').length > 5) { a = dec(11, 99, 2); n = fx(a * p); } }
      else { a = dec(11, 999, 1); n = fx(a / p); }
      return moveAct(a, p, up, n, { n: ds(n), say: up ? 'Multiply. Move the point on the tag.' : 'Divide. Move the point on the tag.', show: big(ds(a) + (up ? ' × ' : ' ÷ ') + PV.big(p) + ' = ?'), short: ds(a) + (up ? ' × ' : ' ÷ ') + p,
        why: PV.big(p) + ' has ' + (String(p).length - 1) + ' zeros. Move the point ' + (String(p).length - 1) + ' places ' + (up ? 'right' : 'left') + ': <b>' + ds(n) + '</b>.' }); },
    /* a decimal times a whole number */
    mulw: function () { var k, a, w, n; do { k = R(1, 2); a = dec(k === 1 ? 11 : 101, k === 1 ? 99 : 999, k); w = R(2, 9); n = fx(a * w); } while (Math.round(n * Math.pow(10, k)) % 10 === 0);   /* no product ending in 0 (2.5 × 4 = 10.0) */
      var A = Math.round(a * Math.pow(10, k)), D = Math.round(n * Math.pow(10, k));
      return pointAct(D, n, { n: ds(n), say: 'Multiply ' + ds(a) + ' × ' + w + '.', show: big(ds(a) + ' × ' + w + ' = ?'), short: ds(a) + ' × ' + w,
        why: A + ' × ' + w + ' = ' + D + '. ' + ds(a) + ' has ' + k + ' after the point: <b>' + ds(n) + '</b>.' }, [A + ' × ' + w, 'First, no points: ' + A + ' × ' + w + ' = ?']); },
    /* a decimal times a decimal */
    muld: function () { var a, b, n; do { a = dec(2, 39, 1); b = dec(2, 9, 1); n = fx(a * b); } while (Math.round(n * 100) % 10 === 0 || n < .1);   /* at least 0.1: the tag has no zero to put in front (0.08) */   /* no product ending in 0 (2.5 × 0.4 = 1.00) */
      var A = Math.round(a * 10), Bb = Math.round(b * 10), D = Math.round(n * 100);
      return pointAct(D, n, { n: ds(n), say: 'Multiply ' + ds(a) + ' × ' + ds(b) + '.', show: big(ds(a) + ' × ' + ds(b) + ' = ?'), short: ds(a) + ' × ' + ds(b),
        why: A + ' × ' + Bb + ' = ' + D + '. 1 + 1 = 2 digits after the point: <b>' + ds(n) + '</b>.' }, [A + ' × ' + Bb, 'First, no points: ' + A + ' × ' + Bb + ' = ?']); },
    /* where the point goes: one layout right */
    place: function () { var a = dec(11, 99, 1), b = dec(11, 99, 1), n = fx(a * b), whole = Math.round(n * 100);
      if (whole % 10 === 0) return I.place();
      return pointAct(whole, n, { n: ds(n), say: Math.round(a * 10) + ' × ' + Math.round(b * 10) + ' = ' + whole + '. Where does the point go?', show: big(ds(a) + ' × ' + ds(b)), short: 'point in ' + ds(a) + ' × ' + ds(b),
        why: 'One digit after each point: 1 + 1 = 2. <b>' + ds(n) + '</b>. Check: about ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + Math.round(a) * Math.round(b) + '.' }); },
    /* a decimal divided by a whole number: the point straight up */
    divw: function () { var k, q, w, a; do { k = R(1, 2); q = dec(k === 1 ? 11 : 101, k === 1 ? 99 : 999, k); w = R(2, 9); a = fx(q * w); } while (Math.round(a * Math.pow(10, k)) % 10 === 0);
      var A = Math.round(a * Math.pow(10, k)), D = Math.round(q * Math.pow(10, k));
      return pointAct(D, q, { n: ds(q), say: 'Divide ' + ds(a) + ' ÷ ' + w + '.', show: big(ds(a) + ' ÷ ' + w + ' = ?'), short: ds(a) + ' ÷ ' + w,
        why: 'Divide as if there is no point: ' + A + ' ÷ ' + w + ' = ' + D + '. The point goes straight up: <b>' + ds(q) + '</b>. Check: ' + ds(q) + ' × ' + w + ' = ' + ds(a) + '.' }, [A + ' ÷ ' + w, 'First, no point: ' + A + ' ÷ ' + w + ' = ?']); },
    /* an estimate first */
    est: function () { var a = R(2, 9), b = R(2, 9), x = fx(a + (R(0, 1) ? 1 : -1) * R(1, 3) / 10), y = fx(b + (R(0, 1) ? 1 : -1) * R(1, 3) / 10), e = a * b;
      return { kind: 'pick', say: 'About how much is it?', show: big(ds(x) + ' × ' + ds(y)), opts: ['About ' + e, 'About ' + ds(e / 10), 'About ' + e * 10], right: 0, n: 'about ' + e, short: 'about ' + ds(x) + ' × ' + ds(y),
        why: ds(x) + ' is about ' + a + '. ' + ds(y) + ' is about ' + b + '. ' + a + ' × ' + b + ' = <b>' + e + '</b>.' }; },
    /* a money story, worked from its words */
    story: function (k) { k = k == null ? R(0, 1) : k; var p, w, tale;
      if (k === 0) { p = dec(105, 995, 2); w = R(2, 6); tale = 'Each box of rugelach costs $' + p.toFixed(2) + '. Avi buys ' + w + ' boxes.';
        return { kind: 'pad', n: fx(p * w), max: 5, dec: true, say: 'How much does he pay?', show: '<div class="tstory">' + tale + '</div>' + big('$?'), short: '$' + p.toFixed(2) + ' × ' + w, res: '$' + fx(p * w).toFixed(2),
          why: '$' + p.toFixed(2) + ' × ' + w + ' = <b>$' + fx(p * w).toFixed(2) + '</b>.' }; }
      w = R(2, 5); p = dec(105, 995, 2); tale = w + ' scarves cost $' + fx(p * w).toFixed(2) + ' together. They all cost the same.';
      return { kind: 'pad', n: p, max: 4, dec: true, say: 'How much is one scarf?', show: '<div class="tstory">' + tale + '</div>' + big('$?'), short: '$' + fx(p * w).toFixed(2) + ' ÷ ' + w, res: '$' + p.toFixed(2),
        why: '$' + fx(p * w).toFixed(2) + ' ÷ ' + w + ' = <b>$' + p.toFixed(2) + '</b>. The point goes straight up.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: move the point', n: 6, gen: function (k) { return [I.shift, I.mulw, I.shift, I.place, I.mulw, I.est][k](); } },
    { name: 'Level 2: two decimals, and divide', n: 6, gen: function (k) { return [I.muld, I.divw, I.place, I.muld, I.divw, I.shift][k](); } },
    { name: 'Level 3: the chesed sale', n: 6, gen: function (k) { return [I.story, I.est, I.muld, I.story, I.divw, I.story][k](); } }
  ];
  var checkSet = function () { return [I.shift(), I.mulw(), I.muld(), I.place(), I.divw(), I.story()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'The chesed sale', run: function (sc) {
    PV.show(sc, STAGE.say('The yeshiva <em>chesed sale</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Every price has a point.</p><p>We multiply and share.</p><p>Where does the point go?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The chesed sale', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'A hat costs $2.50. About how much are 3 hats?', show: big('$2.50 × 3'), opts: ['About $7.50', 'About $75', 'About $0.75'], right: 0, n: 'about $7.50',
      why: '$2.50 is a bit more than $2, and 3 × $2 = $6. So <b>about $7.50</b>. $75 is far too much!', pay: '$7.50!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 5.75, max: 4, dec: true, say: 'Warm-up! Line up the points. Add.', show: big('3.25 + 2.5 = ?'), short: '3.25 + 2.5', why: '3.25 + 2.50 = <b>5.75</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 3400, max: 4, say: 'Warm-up! Multiply.', show: big('34 × 100 = ?'), short: '34 × 100', why: 'Two zeros: <b>3,400</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: move the point', run: function (sc) {
    G4.worked(sc, 'Times and divide by <em>10 and 100</em>.', [box(big('3.45 × 10 = 34.5')), box(big('3.45 × 100 = 345')), box(big('3.45 ÷ 10 = 0.345'))],
      ['× 10: the point moves 1 place right.', '× 100: 2 places right.', '÷ 10: 1 place left.'], 'One zero, one place. <b>× moves right, ÷ moves left.</b>');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: times a whole number', run: function (sc) {
    G4.worked(sc, 'Multiply <em>2.4 × 3</em>.', [box(big('24 × 3 = 72')), box(big('2.4 has 1 digit after the point')), box(big('2.4 × 3 = 7.2'))],
      ['Multiply as if there is no point: 24 × 3 = 72.', 'Count the digits after the point: 1.', 'Put 1 digit after the point: 7.2. About 2 × 3 = 6: close.'], 'Multiply. <b>Then count the digits after the point.</b>');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: two decimals', run: function (sc) {
    G4.worked(sc, 'Multiply <em>1.2 × 0.4</em>.', [box(big('12 × 4 = 48')), box(big('1.2 → 1 &nbsp; 0.4 → 1')), box(big('1.2 × 0.4 = 0.48'))],
      ['Multiply with no points: 12 × 4 = 48.', 'Count the digits after both points: 1 + 1 = 2.', 'Put 2 digits after the point: 0.48.'], 'Count the digits after <b>both</b> points.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: divide', run: function (sc) {
    G4.worked(sc, 'Divide <em>7.2 ÷ 3</em>.', [box(big('7.2 ÷ 3')), box(big('72 ÷ 3 = 24')), box(big('7.2 ÷ 3 = 2.4'))],
      ['Divide by a whole number.', 'Divide as if there is no point: 72 ÷ 3 = 24.', 'Put the point straight up, in the same place: 2.4.'], 'Divide. <b>Put the point straight up.</b>');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['How many zeros? Move the point that many places.', true]; PV.ask(sc, I.shift(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Count the digits after both points.', true];
    PV.ask(sc, { kind: 'who', say: '0.3 × 0.2 = ? Who\'s right?', show: big('0.3 × 0.2'),
      opts: [{ name: 'Naftali', say: '0.6: the point stays where it was.', pic: PIC.naftali }, { name: 'Eli', say: '6: 3 × 2 = 6.', pic: PIC.eli }, { name: 'Avi', say: '0.06: 3 × 2 = 6, and 2 digits after the points.', pic: PIC.avi }], right: 2,
      why: '3 × 2 = 6. 1 + 1 = 2 digits after the point: <b>0.06</b>. Naftali counted one. Eli forgot the point.', pay: 'Avi counted both!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply with no point. Then count.', true]; PV.ask(sc, I.mulw(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Divide with no point. Then put it straight up.', true]; PV.ask(sc, I.divw(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var BILLS = [
    ['Rugelach', function () { return I.story(0); }],
    ['Scarves', function () { return I.story(1); }],
    ['A big order', function () { var it = I.shift(); it.say = 'A big order. Move the point.'; return it; }],
    ['Blankets', function () { var it = I.mulw(); it.say = 'Blankets. Multiply, then count.'; return it; }],
    ['Hats', function () { var it = I.divw(); it.say = 'Hats. Divide. Put the point straight up.'; return it; }]
  ], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Five bills', run: function bigRun(sc) {
    var o = BILLS[bi], it = o[1](), hd = G4.bigHead(PIC.scene, PIC.alt, 'Five bills at the chesed sale.'); window.__big = { ask: true }; STAGE.item(); it.pay = o[0] + ': paid!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: it.short + ' = ' + (it.res || ds(it.n)) }); bi++; if (bi < BILLS.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid says 1.5 × 0.3 = 4.5. What went wrong?', show: G4.oopsShow(PIC.dovid, 'Dovid', '1.5 × 0.3 = 4.5 ?'),
      opts: ['He counted 1 digit. Count 2: 0.45.', 'He should add 1.5 + 0.3.', 'Nothing. It is right.'], right: 0, n: 'counted one',
      why: '15 × 3 = 45. 1 + 1 = 2 digits after the point: 0.45. Check: 1.5 × 0.3 is less than 1.5, so 4.5 is too big.', pay: 'Count both points!' }, 'learn', function () {
      var it = { kind: 'pad', n: 0.45, max: 3, dec: true, say: 'Fix it. What is 1.5 × 0.3?', show: big('1.5 × 0.3 = ?'), short: '1.5 × 0.3', why: '15 × 3 = 45. Two digits after the point: <b>0.45</b>.' }; PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 10, max: 2, say: 'Divide. Flip, then multiply.', show: G4.big('5 ÷ 1/2 = ?'), short: '5 ÷ 1/2', why: '5 × 2 = <b>10</b>.' },
      { kind: 'pad', n: 6, max: 2, say: 'Multiply. Tops times tops.', show: G4.big('2/3 × 3/5 = ?/15'), short: '2/3 × 3/5', why: '2 × 3 = <b>6</b>. 6/15.' },
      I.mulw(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 4.6, max: 3, dec: true, say: 'Line up the points. Take away.', show: G4.big('7.1 − 2.5 = ?'), short: '7.1 − 2.5', why: '7.1 − 2.5 = <b>4.6</b>.' },
      { kind: 'pad', n: 1000, max: 4, say: 'What is 10 × 10 × 10?', show: G4.big('10 × 10 × 10 = ?'), short: '10 × 10 × 10', why: '10 × 10 = 100. 100 × 10 = <b>1,000</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Multiply, then count. <em>Divide, then point straight up.</em>', pic: PIC.end, alt: PIC.ealt, title: 'Your five bills', home: 'Find a price at home. What would 3 of them cost?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/g2m-coin-dime.webp'], size: 2.8, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [58 + (i % 6) * 3.2, 96 - Math.floor(i / 6) * 4.4, 0]; }) } },   /* one more dime for the chesed fund, front of the table */
    shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g5-mdec6', skill: 'I can multiply and divide decimals and put the point in the right place.', builds: 'Adding and taking away decimals (Level 4)', grower: { label: 'Bills paid', slots: 40 }, screens: S }); });
})();
