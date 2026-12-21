/* v2/app/g4-math/neg5.js: Grade 4 Math, temperatures below zero on a thermometer
   (program.json Level 4 "Negative numbers on a thermometer"; 6.NS.C.5-7 begun, from the Harcourt book's thermometer page).
   I can show temperatures below zero, tell which is colder, and find how far they go up or down.
   Builds on the number lines of Level 3 and g4-math/dec5 (compare: line them up); leads to g6-math/int7a.
   TEACH, PRACTICE, DEEPEN (seat L-45-DNA, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The Sky Bridges (level NG "Below zero": up from minus to plus, up from minus to minus, a drop past 0, the colder of two) does the practice.
   Story: a frosty morning at the yeshiva; the boys and their rebbe read the big thermometer on the wall.
   THE PICTURE IS THE MATH: a thermometer from −15° to 15° is drawn over the blank one on the wall. Every question is a move on it:
     set    - he puts the red line on a temperature (after a drop or a rise, from where it was): tap the thermometer, then ▲ ▼ by 1;
     colder - two temperatures are marked; he taps the colder one (the lower one);
     apart  - he taps 0, then the second temperature: the two jumps show (up to 0, then on), and he types how far.
   Two-right test: every temperature is a whole number from −15 to 15; colder pairs are two different numbers; a drop or rise always
   crosses 0 or ends below it, so the sign matters.
   The mistake taught head-on (in the check): Naftali says −8° is warmer than −3°, because 8 is more than 3.
   Teach it again, another way (L.reteach): a number line on its side, steps of 1 to the left of 0.
   Art: core-math-num0701-today (scene), core-c45-p-snow (Done), core-f-cast-naftali. */
(function () {
  var R = PV.rnd, B = G4.big;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var SCENE = { pic: '/pics/core-math-num0701-today.webp', alt: 'Boys in winter coats and their rebbe look at a big thermometer on a brick wall on a frosty morning', work: true };
  var END = { pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses, a father shovels' };
  var sg = function (n) { return n < 0 ? '−' + (-n) : String(n); }, dg = function (n) { return sg(n) + '°'; };
  var LO = -15, HI = 15, Y = function (t) { return 200 - t * 10.4; };

  /* THE THERMOMETER over the blank one on the wall. st = { t: the red line (null: none), marks: [[t, label, cls]], jumps: [[from, to]], lit } */
  var css = function () { if ($('#n5css')) return; var s = document.createElement('style'); s.id = 'n5css'; s.textContent =
    '.n5-th{position:absolute;left:78.5%;right:.8%;top:1.5%;bottom:1.5%;background:rgba(255,252,244,.95);border:3px solid #8a6a2a;border-radius:16px;box-shadow:0 4px 10px rgba(0,0,0,.35)}' +
    '.n5-th svg{width:100%;height:100%;display:block}.n5-th.tap{cursor:pointer}' +
    '.n5-read{display:flex;gap:8px;justify-content:center;align-items:center;margin:8px 0}.n5-read b{font:900 30px system-ui,sans-serif;min-width:90px;text-align:center;color:#c0392b}' +
    '.n5-read button{font:900 22px system-ui,sans-serif;width:56px;height:48px;border-radius:12px;border:2px solid #c9a46a;background:#fff8e8;cursor:pointer}' +
    '.n5-ok{display:flex;justify-content:center;margin:6px 0}.n5-ok button{font:800 22px system-ui,sans-serif;padding:10px 26px;border-radius:14px;border:2px solid #2d6cdf;background:#2d6cdf;color:#fff;cursor:pointer}' +
    '.n5-line{display:flex;justify-content:center;margin:8px 0}.n5-line svg{width:100%;max-width:560px;height:auto}';
    document.head.appendChild(s); };
  var therm = function (st) {
    var host = $('#pvspots'); if (!host) return; css(); st = st || {};
    var h = '<svg viewBox="0 0 120 400" role="img" aria-label="a thermometer from minus 15 to 15 degrees">';
    h += '<rect x="52" y="' + (Y(HI) - 10) + '" width="16" height="' + (Y(LO) - Y(HI) + 20) + '" rx="8" fill="#fff" stroke="#6b5530" stroke-width="2"/><circle cx="60" cy="372" r="16" fill="#d93025" stroke="#6b5530" stroke-width="2"/>';
    for (var t = LO; t <= HI; t++) { var y = Y(t), big = t % 5 === 0;
      h += '<line x1="' + (big ? 36 : 44) + '" y1="' + y + '" x2="52" y2="' + y + '" stroke="' + (t === 0 ? '#1f5fbf' : '#3a2510') + '" stroke-width="' + (t === 0 ? 3 : big ? 2 : 1) + '"/>';
      if (big) h += '<text x="33" y="' + (y + 6) + '" text-anchor="end" font-size="' + (t === 0 ? 20 : 17) + '" font-weight="900" fill="' + (t === 0 ? '#1f5fbf' : '#2a1a08') + '">' + sg(t) + '</text>'; }
    if (st.t != null) h += '<rect x="56" y="' + Y(st.t) + '" width="8" height="' + (372 - Y(st.t)) + '" fill="#d93025"/><line x1="48" y1="' + Y(st.t) + '" x2="72" y2="' + Y(st.t) + '" stroke="#d93025" stroke-width="3"/>';
    (st.jumps || []).forEach(function (j, k) { var a = Y(j[0]), b = Y(j[1]), x = 80 + k * 4, d = Math.abs(j[1] - j[0]);
      h += '<path d="M' + 72 + ' ' + a + ' Q ' + (x + 26) + ' ' + ((a + b) / 2) + ' ' + 72 + ' ' + b + '" fill="none" stroke="#e07b00" stroke-width="3"/><text x="' + (x + 20) + '" y="' + ((a + b) / 2 + 6) + '" font-size="18" font-weight="900" fill="#b35c00">' + d + '</text>'; });
    (st.marks || []).forEach(function (m) { var y = Y(m[0]), on = st.lit === m[0];
      h += '<g data-mk="' + m[0] + '" style="cursor:pointer"><rect x="70" y="' + (y - 13) + '" width="48" height="26" rx="8" fill="' + (on ? '#ffd24a' : '#2d6cdf') + '"/><text x="94" y="' + (y + 6) + '" text-anchor="middle" font-size="16" font-weight="900" fill="' + (on ? '#2a1a08' : '#fff') + '">' + dg(m[0]) + '</text><line x1="56" y1="' + y + '" x2="70" y2="' + y + '" stroke="#2d6cdf" stroke-width="3"/></g>'; });
    if (st.cap) h += '<text x="60" y="' + (Y(HI) - 16) + '" text-anchor="middle" font-size="17" font-weight="900" fill="#7a3e00">' + st.cap + '</text>';
    host.innerHTML = '<div class="n5-th' + (st.tap ? ' tap' : '') + '" id="n5th">' + h + '</svg></div>'; if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  /* a tap on the thermometer: the nearest whole degree */
  var tapT = function (cb) { var el = $('#n5th'); if (!el) return; el.onclick = function (e) { var svg = el.querySelector('svg'), r = svg.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 400;
    var t = Math.round((200 - y) / 10.4); cb(Math.max(LO, Math.min(HI, t))); }; };

  /* THE ACT on the thermometer */
  var act = function (o) {
    var it = { kind: 'scene', act: true, drawn: 1, tag: Math.random().toString(36).slice(2, 8), say: o.say, short: o.short, why: o.why, pay: o.pay, n: o.ask === 'apart' ? o.ans : dg(o.ans) };   /* shown on the missed-check screen as −4° (fresh review) */
    it.draw = function (sc, head, finish, quiet) {
      var done = false, end = function (ok, ans, el) { if (done) return; done = true; $$('.n5-read button, .n5-ok button').forEach(function (x) { x.style.pointerEvents = 'none'; }); var th = $('#n5th'); if (th) th.onclick = null; finish(ok, ans, el, it.why); };
      if (o.ask === 'set') {
        var t = o.from != null ? o.from : null, moved = false;
        PV.show(sc, head + (o.show || '') + STAGE.say(it.say) + '<div class="runline" id="rl">Tap the thermometer. ▲ ▼ move it by 1.</div><div class="n5-read"><button data-st="-1" aria-label="down 1">▼</button><b id="n5v"></b><button data-st="1" aria-label="up 1">▲</button></div><div class="n5-ok"><button id="n5ok">That\'s it</button></div>');
        var drawS = function () { therm({ t: t, tap: true, marks: o.from != null && moved ? [[o.from, '', '']] : [] }); $('#n5v').innerHTML = o.from == null ? '' : t == null ? '?' : dg(t);   /* 'Show −4°' has no live number (fresh review): he counts the marks */ tapT(function (v) { t = v; moved = true; STAGE.tone([[300 + (t + 15) * 15, .05, .08, 'triangle']]); drawS(); }); };
        $$('[data-st]').forEach(function (b) { b.onclick = function () { t = Math.max(LO, Math.min(HI, (t == null ? 0 : t) + +b.dataset.st)); moved = true; STAGE.tone([[300 + (t + 15) * 15, .05, .08, 'triangle']]); drawS(); }; });
        $('#n5ok').onclick = function () { if (t == null || (o.from != null && !moved)) { PV.info('Move the red line first.'); return; } end(t === o.ans, t, $('#n5ok')); };
        drawS(); return;
      }
      if (o.ask === 'colder') {
        PV.show(sc, head + (o.show || '') + STAGE.say(it.say) + '<div class="runline" id="rl">Tap the colder one on the thermometer.</div>');
        therm({ marks: [[o.a], [o.b]] });
        $$('[data-mk]').forEach(function (g) { g.onclick = function () { var v = +g.getAttribute('data-mk'); therm({ marks: [[o.a], [o.b]], lit: v }); end(v === o.ans, v, $('#pvspots')); }; });
        return;
      }
      if (o.ask === 'apart') {
        var stops = [];
        PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">Tap 0 first. Then tap ' + dg(o.b) + '.</div><div id="n5pad" hidden></div>');
        var drawA = function () { var j = [], p = o.a; stops.forEach(function (s) { j.push([p, s]); p = s; });
          therm({ t: o.a, marks: [[o.b]], jumps: j, tap: stops.length < 2 });
          if (stops.length < 2) tapT(function (v) { var want = stops.length ? o.b : 0; if (v !== want) { STAGE.tone([[300, .06, .1, 'triangle']]); if (!quiet) PV.info(stops.length ? 'Now tap ' + dg(o.b) + '.' : 'Tap 0 first.'); return; }
            stops.push(v); STAGE.tone([[620, .05, .08, 'triangle']]); drawA(); if (stops.length === 2) { $('#n5pad').hidden = false; $('#rl').innerHTML = 'How many degrees in all?'; } }); };
        drawA(); PV.pad($('#n5pad'), function (v, el) { end(v === o.ans, v, el); }, 2);
        return;
      }
    };
    it.auto = function (wrong) {
      var th = function (t) { var el = $('#n5th svg'); if (!el) return; var r = el.getBoundingClientRect(); $('#n5th').dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + r.width / 2, clientY: r.top + Y(t) / 400 * r.height })); };
      if (o.ask === 'set') { th(wrong ? o.ans + 1 : o.ans); if (o.from != null && o.ans === o.from) $('[data-st="1"]').click(); $('#n5ok').click(); return; }
      if (o.ask === 'colder') { var v = wrong ? (o.ans === o.a ? o.b : o.a) : o.ans; $('[data-mk="' + v + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
      if (o.ask === 'apart') { th(0); th(o.b); String(wrong ? o.ans + 1 : o.ans).split('').forEach(function (ch) { $('[data-k="' + ch + '"]').click(); }); $('[data-k="ck"]').click(); }
    };
    return it;
  };
  var I = {
    show: function () { var t = -R(2, 14); return act({ ask: 'set', ans: t, say: 'Show ' + dg(t) + ' on the thermometer.', short: 'show ' + dg(t), pay: dg(t) + '!',
      why: 'Count down from 0: ' + (-t) + ' marks below 0 is <b>' + dg(t) + '</b>.' }); },
    drop: function () { var a = R(2, 8), d = a + R(2, 7), n = a - d;
      return act({ ask: 'set', from: a, ans: n, say: 'It was ' + dg(a) + '. It drops ' + d + '°. Show it.', short: dg(a) + ' drops ' + d, pay: 'Now ' + dg(n) + '!',
        why: 'Down ' + a + ' to 0, then ' + (d - a) + ' more: <b>' + dg(n) + '</b>.' }); },
    rise: function () { var a = -R(3, 12), u = R(2, 14), n = a + u; if (n === 0) n = a + ++u;
      return act({ ask: 'set', from: a, ans: n, say: 'It was ' + dg(a) + '. It goes up ' + u + '°. Show it.', short: dg(a) + ' up ' + u, pay: 'Now ' + dg(n) + '!',
        why: n > 0 ? 'Up ' + (-a) + ' to 0, then ' + n + ' more: <b>' + dg(n) + '</b>.' : 'Up ' + u + ' from ' + dg(a) + ', still below 0: <b>' + dg(n) + '</b>.' }); },
    colder: function (both) { var a, b; do { a = both || R(0, 2) ? -R(1, 14) : R(1, 12); b = -R(1, 14); } while (Math.abs(a - b) < 3);   /* the two labels never overlap (fresh review) */ var c = Math.min(a, b);
      return act({ ask: 'colder', a: a, b: b, ans: c, say: 'Which is colder: ' + dg(a) + ' or ' + dg(b) + '?', short: dg(a) + ' or ' + dg(b), pay: dg(c) + ' is colder!',
        why: 'Lower on the thermometer is colder: <b>' + dg(c) + '</b>.' + (a < 0 && b < 0 ? ' ' + dg(c) + ' is further below 0.' : '') }); },
    apart: function () { var a = -R(2, 9), b = R(2, 12);
      return act({ ask: 'apart', a: a, b: b, ans: b - a, say: 'From ' + dg(a) + ' up to ' + dg(b) + '. How many degrees?', short: dg(a) + ' to ' + dg(b), pay: (b - a) + ' degrees!',
        why: 'Up to 0 is ' + (-a) + '. Then up to ' + b + ' is ' + b + '. ' + (-a) + ' + ' + b + ' = <b>' + (b - a) + '</b>.' }); },
    naftali: function () { var a = -R(6, 12), b = -R(1, 3);
      return act({ ask: 'colder', a: b, b: a, ans: a, show: G4.oopsShow('/pics/core-f-cast-naftali.webp', 'Naftali', dg(a) + ' is warmer. ' + (-a) + ' is more!'), say: 'Naftali is wrong. Which is colder?', short: 'Naftali: ' + dg(a) + ' or ' + dg(b), pay: 'Lower is colder!',
        why: dg(a) + ' is further below 0, lower on the thermometer. <b>' + dg(a) + '</b> is colder.' }); }
  };

  /* "Watch me" on the thermometer */
  var watch = function (sc, title, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0, step = function () {
      if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); STAGE.tone([[560, .05, .08, 'triangle']]); therm(s); setTimeout(step, s.wait || 1700); };
    $('#nav').innerHTML = ''; therm(steps[0].pre || {}); setTimeout(step, 500);
  };
  var LEVELS = [
    { name: 'Show it', n: 2, gen: function (k) { return k ? I.drop() : I.show(); } },
    { name: 'Colder', n: 2, gen: function (k) { return k ? I.colder(true) : I.rise(); } },
    { name: 'How far', n: 2, gen: function (k) { return k ? I.drop() : I.apart(); } }
  ];
  var checkSet = function () { return [I.drop(), I.colder(true), I.apart(), I.rise(), I.naftali(), I.show()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: temperatures <em>below zero</em>.') + '<p class="hline">A frosty morning. The red line is low!</p>');
    therm({ t: -6 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(3, 9), b = R(4, 9);
    PV.ask(sc, { kind: 'pad', n: a + b, max: 2, say: 'Warm-up. Up ' + a + ', then up ' + b + '. How far?', show: B(a + ' + ' + b + ' = ?'), short: a + ' + ' + b, why: a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: below zero', run: function (sc) {
    watch(sc, 'Watch me. It is <em>5°</em>. It drops <em>9°</em>.', [
      { t: 5, line: 'The red line is at 5.', pre: { t: 5 } }, { t: 0, line: 'Down 5. Now it is 0.', jumps: [[5, 0]] },
      { t: -4, line: 'Down 4 more. Below 0!', jumps: [[5, 0], [0, -4]] }, { t: -4, line: 'Below 0 we say <b>minus</b>: −4°.', jumps: [[5, 0], [0, -4]], cap: '−4°' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Go down to 0 first. Then go on down.', false]; PV.ask(sc, I.drop(), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: colder', run: function (sc) {
    watch(sc, 'Which is colder: <em>−3°</em> or <em>−8°</em>?', [
      { marks: [[-3], [-8]], line: 'Find both on the thermometer.', pre: { marks: [[-3], [-8]] } }, { marks: [[-3], [-8]], lit: -8, line: '−8 is lower. It is further below 0.' },
      { marks: [[-3], [-8]], lit: -8, line: 'Lower is <b>colder</b>. −8° is colder.', cap: '−8° colder' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the one lower down.', false]; PV.ask(sc, I.colder(true), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: how far', run: function (sc) {
    watch(sc, 'From <em>−5°</em> up to <em>7°</em>. How far?', [
      { t: -5, marks: [[7]], line: 'Start at −5.', pre: { t: -5, marks: [[7]] } }, { t: -5, marks: [[7]], jumps: [[-5, 0]], line: 'Up to 0 is 5.' },
      { t: -5, marks: [[7]], jumps: [[-5, 0], [0, 7]], line: 'Then up to 7 is 7.' }, { t: -5, marks: [[7]], jumps: [[-5, 0], [0, 7]], line: '5 + 7 = <b>12 degrees</b>.', cap: '5 + 7 = 12' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Up to 0 first. Then add the rest.', false]; PV.ask(sc, I.apart(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Below 0, <em>lower</em> is <em>colder</em>.', pic: END.pic, alt: END.alt, title: 'The frosty thermometer', home: 'Look at the weather for this week. Which day is coldest?' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: the thermometer lying on its side, a number line; left of 0 is minus */
  var line = function (o) { var x = function (t) { return 280 + t * 17; }, h = '<svg viewBox="0 0 560 110" role="img" aria-label="a number line from minus 15 to 15">';
    h += '<line x1="20" y1="60" x2="540" y2="60" stroke="#3a2510" stroke-width="3"/>';
    for (var t = -15; t <= 15; t++) { var big = t % 5 === 0; h += '<line x1="' + x(t) + '" y1="' + (big ? 50 : 55) + '" x2="' + x(t) + '" y2="' + (big ? 70 : 65) + '" stroke="' + (t === 0 ? '#1f5fbf' : '#3a2510') + '" stroke-width="' + (t === 0 ? 3 : 1.5) + '"/>' + (big ? '<text x="' + x(t) + '" y="92" text-anchor="middle" font-size="18" font-weight="900" fill="' + (t === 0 ? '#1f5fbf' : '#2a1a08') + '">' + sg(t) + '</text>' : ''); }
    (o.dots || []).forEach(function (d) { h += '<circle cx="' + x(d[0]) + '" cy="60" r="9" fill="' + (d[1] || '#d93025') + '"/><text x="' + x(d[0]) + '" y="34" text-anchor="middle" font-size="18" font-weight="900" fill="' + (d[1] || '#d93025') + '">' + dg(d[0]) + '</text>'; });
    return '<div class="n5-line">' + h + '</svg></div>'; };
  var reteach = function (sc, back) {
    var steps = [{ line: 'Lay the thermometer on its side. 0 is in the middle.', dots: [] }, { line: 'Right of 0: warmer. Left of 0: minus, colder.', dots: [[6, '#e07b00'], [-6]] },
      { line: '−3 is 3 steps left. −8 is 8 steps left.', dots: [[-3, '#e07b00'], [-8]] }, { line: 'Further left is colder: <b>−8° is colder</b>.', dots: [[-8]] }], k = 0;
    css(); PV.show(sc, STAGE.say('Let\'s see it <em>another way</em>: on its side.') + '<div id="n5l"></div><ol class="demo" id="dmo"></ol>');
    var one = function () { var s = steps[k++]; $('#n5l').innerHTML = line(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      if (k < steps.length) PV.next('Next', one); else PV.next('Try again', function () { PV.ask(sc, I.colder(true), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-neg5', skill: 'I can show temperatures below zero and find how far they move.', builds: 'Number lines (Level 3)', game: { game: 'sky-bridges', skill: 'g4-math/neg5', lv: 'NG' }, grower: { label: 'Degrees', slots: 40 }, screens: S }); });
})();
