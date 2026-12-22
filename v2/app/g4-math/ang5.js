/* v2/app/g4-math/ang5.js: Grade 4 Math, angles in degrees: measure and make them with a protractor, and add angles side by side
   (program.json Level 4 "Lines, rays, angles; measure angles", MATH.GEO.L05.01; 4.MD.C.5-7, 4.G.A.1).
   I can measure and make an angle with a protractor, and find the parts of an angle.
   Builds on g3-math/geo3 (right angles: bigger or smaller than a square corner).
   TEACH, PRACTICE, DEEPEN (seat L-45-DNA, 2026-12-21; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks;
   The Sky Bridges (level AN "Angles": read from the inside or outside 0, two angles side by side, the missing part, a square corner
   or a straight line minus a part) does the practice.
   Story: the boys build the sukkah. They check the corners with the big square and cut the braces at their angles.
   THE PICTURE IS THE MATH: a protractor lies on the ground under the sukkah wall. Every question is a move on it:
     measure - he taps the 0 on the bottom ray (that row of numbers lights up), then types the degrees;
     make    - he swings the ray to the right mark (tap the protractor, then ◀ ▶ by 10) from the 0 he was given.
   Parts (side by side, the missing part) are drawn on the same protractor and typed.
   Two-right test: angles are whole tens from 20 to 160 and never 90 (both rows say 90 there); the other row's number is never right.
   The mistake taught head-on (in the check): Eli read the wrong row (40° read as 140°).
   Teach it again, another way (L.reteach): compare with the square corner first (less or more than 90?), then pick the row that fits.
   Art: core-math-geo0501-today (scene), carpenter-tool-chest (Done), core-f-cast-eli. */
(function () {
  var R = PV.rnd, rad = Math.PI / 180;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var SCENE = { pic: '/pics/core-math-geo0501-today.webp', alt: 'Boys build a sukkah; two of them hold a big metal carpenter square against the corner of a wall', work: true };
  var END = { pic: '/pics/carpenter-tool-chest.webp', alt: 'A wooden tool chest with a saw, a wood plane and a hammer on top' };
  var CX = 160, CY = 152, P = function (a, r) { return [(CX + r * Math.cos(a * rad)).toFixed(1), (CY - r * Math.sin(a * rad)).toFixed(1)]; };

  /* THE PROTRACTOR on the ground. st = { floor: 0 (ray on the right 0) | 180 (on the left 0), ray: direction from the right, or null;
     row: 'in' | 'out' (that row lit), parts: [a, b] (two angles from the floor, labelled), lab: [la, lb], zeros: true (the two 0s are buttons), tap, cap } */
  var css = function () { if ($('#a5css')) return; var s = document.createElement('style'); s.id = 'a5css'; s.textContent =
    '.a5-pr{position:absolute;left:25%;right:21%;top:58%;bottom:1%;background:rgba(255,252,240,.93);border:3px solid #8a6a2a;border-radius:16px;box-shadow:0 4px 10px rgba(0,0,0,.3)}' +
    '.a5-pr svg{width:100%;height:100%;display:block}.a5-pr.tap{cursor:pointer}.a5-z{cursor:pointer}' +
    '.a5-cap{position:absolute;right:21%;bottom:43%;font:900 clamp(13px,1.9vw,24px)/1 system-ui,sans-serif;color:#fff;background:rgba(80,40,10,.85);border-radius:10px;padding:5px 10px}' +
    '.a5-read{display:flex;gap:8px;justify-content:center;align-items:center;margin:8px 0}.a5-read b{font:900 30px system-ui,sans-serif;min-width:90px;text-align:center;color:#1d2b36}' +
    '.a5-read button{font:900 22px system-ui,sans-serif;width:56px;height:48px;border-radius:12px;border:2px solid #c9a46a;background:#fff8e8;cursor:pointer}' +
    '@media (max-width:600px){.a5-pr{left:2%;right:2%;top:30%;bottom:1%}.a5-cap{right:2%;top:2%;bottom:auto}}' +   /* REV-M4: bigger protractor on a phone (was about 190 px wide) */
    '.a5-ok{display:flex;justify-content:center;margin:6px 0}.a5-ok button{font:800 22px system-ui,sans-serif;padding:10px 26px;border-radius:14px;border:2px solid #2d6cdf;background:#2d6cdf;color:#fff;cursor:pointer}';
    document.head.appendChild(s); };
  var prot = function (st) {
    st = st || {}; var h = '<svg viewBox="0 0 320 166" role="img" aria-label="an angle on a protractor">', fl = st.floor || 0;
    h += '<path d="M ' + P(0, 132).join(' ') + ' A 132 132 0 0 0 ' + P(180, 132).join(' ') + ' Z" fill="#fdf3d6" stroke="#8a6a2a" stroke-width="2"/>';
    if (st.parts) { var a = st.parts[0], b = st.parts[1], arc = function (z0, z1, r, c) { var s = P(z0, r), e = P(z1, r); return '<path d="M ' + CX + ' ' + CY + ' L ' + s.join(' ') + ' A ' + r + ' ' + r + ' 0 0 0 ' + e.join(' ') + ' Z" fill="' + c + '" fill-opacity=".3"/>'; };
      h += arc(0, a, 54, '#2c6aad') + arc(a, a + b, 46, '#e07b00');
      [0, a, a + b].forEach(function (z, i) { var t = P(z, 128); h += '<line x1="' + CX + '" y1="' + CY + '" x2="' + t[0] + '" y2="' + t[1] + '" stroke="' + (i === 1 ? '#2c6aad' : '#1d2b36') + '" stroke-width="4.5" stroke-linecap="round"/>'; });
      var la = P(a / 2, 70), lb = P(a + b / 2, 70), L = st.lab || [a + '°', b + '°'];
      h += '<text x="' + la[0] + '" y="' + (+la[1] + 6) + '" text-anchor="middle" font-size="17" font-weight="900" fill="#1f4f86" stroke="#fdf3d6" stroke-width="4" paint-order="stroke">' + L[0] + '</text><text x="' + lb[0] + '" y="' + (+lb[1] + 6) + '" text-anchor="middle" font-size="17" font-weight="900" fill="#a04f00" stroke="#fdf3d6" stroke-width="4" paint-order="stroke">' + L[1] + '</text>';
    } else {
      if (st.ray != null && st.ray !== fl) { var lo = Math.min(fl, st.ray), hi = Math.max(fl, st.ray), s0 = P(lo, 34), e0 = P(hi, 34); h += '<path d="M ' + CX + ' ' + CY + ' L ' + s0.join(' ') + ' A 34 34 0 0 0 ' + e0.join(' ') + ' Z" fill="#e0452b" fill-opacity=".25"/>'; }
      [fl].concat(st.ray != null ? [st.ray] : []).forEach(function (z, i) { var t = P(z, 128); h += '<line x1="' + CX + '" y1="' + CY + '" x2="' + t[0] + '" y2="' + t[1] + '" stroke="' + (i ? '#c0392b' : '#1d2b36') + '" stroke-width="5" stroke-linecap="round"/>'; });
    }
    for (var k = 0; k <= 180; k += 10) { var p1 = P(k, k % 30 === 0 ? 116 : 122), p2 = P(k, 132); h += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#5a4520" stroke-width="' + (k % 30 === 0 ? 2.4 : 1.4) + '"/>'; }
    var T = function (x, y, t, c, op) { return '<text x="' + x + '" y="' + y + '" font-size="16" font-weight="900" text-anchor="middle" fill="' + c + '" stroke="#fdf3d6" stroke-width="4" paint-order="stroke" opacity="' + op + '">' + t + '</text>'; };
    var oi = st.row === 'out' ? .25 : 1, oo = st.row === 'in' ? .25 : 1;
    for (k = 0; k <= 180; k += 30) { var q = P(k, 101), u = P(k, 146), up = k % 180 === 0 ? -10 : 0;
      if (st.zeros && k === 0) h += '<g class="a5-z" data-z="in"><circle cx="' + q[0] + '" cy="' + (+q[1] + up) + '" r="21" fill="#d6e6fa" stroke="#2c6aad" stroke-width="2"/>' + T(q[0], +q[1] + 6 + up, 0, '#2c6aad', 1) + '</g>';
      else h += T(q[0], +q[1] + 6 + up, k, '#2c6aad', oi);
      if (st.zeros && k === 180) h += '<g class="a5-z" data-z="out"><circle cx="' + u[0] + '" cy="' + (+u[1] + up) + '" r="21" fill="#f8dccb" stroke="#8a3a1a" stroke-width="2"/>' + T(u[0], +u[1] + 6 + up, 0, '#8a3a1a', 1) + '</g>';
      else h += T(u[0], +u[1] + 6 + up, 180 - k, '#8a3a1a', oo); }
    h += '<circle cx="' + CX + '" cy="' + CY + '" r="5" fill="#1d2b36"/></svg>';
    var host = $('#pvspots'); if (!host) return; css();
    host.innerHTML = '<div class="a5-pr' + (st.tap ? ' tap' : '') + '" id="a5pr">' + h + '</div>' + (st.cap ? '<div class="a5-cap">' + st.cap + '</div>' : ''); if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  /* the angle he reads: d degrees from the floor ray */
  var dirOf = function (d, fl) { return fl ? 180 - d : d; };
  var tapA = function (cb) { var el = $('#a5pr'); if (!el) return; el.onclick = function (e) { if (e.target.closest && e.target.closest('.a5-z')) return; var svg = el.querySelector('svg'), r = svg.getBoundingClientRect(),
    x = (e.clientX - r.left) / r.width * 320, y = (e.clientY - r.top) / r.height * 166, a = Math.atan2(CY - y, x - CX) / rad; if (a < -90) a = 180; a = Math.max(0, Math.min(180, a)); cb(Math.round(a / 10) * 10); }; };
  var deg = function () { var d; do { d = 10 * R(2, 16); } while (d === 90); return d; };

  var act = function (o) {
    var it = { kind: 'scene', act: true, drawn: 1, tag: Math.random().toString(36).slice(2, 8), say: o.say, short: o.short, why: o.why, pay: o.pay, n: o.ans + '°' };   /* shown on the missed-check screen as 110° (re-review) */
    it.draw = function (sc, head, finish, quiet) {
      var done = false, end = function (ok, ans, el) { if (done) return; done = true; $$('.a5-read button, .a5-ok button').forEach(function (x) { x.style.pointerEvents = 'none'; }); var p = $('#a5pr'); if (p) p.onclick = null; finish(ok, ans, el, it.why); };
      var fl = o.floor;
      if (o.ask === 'measure') {
        var row = null;
        PV.show(sc, head + (o.show || '') + STAGE.say(it.say) + '<div class="runline" id="rl">Tap the 0 on the bottom ray.</div><div id="a5pad" hidden></div>');
        var drawM = function () { prot({ floor: fl, ray: dirOf(o.ans, fl), row: row, zeros: !row });
          $$('.a5-z').forEach(function (g) { g.onclick = function (e) { e.stopPropagation(); var z = g.getAttribute('data-z'), good = z === (fl ? 'out' : 'in');
            if (!good && !quiet && it.hint) { STAGE.tone([[300, .06, .1, 'triangle']]); PV.info('That 0 is not on the bottom ray. Look again.'); return; }
            row = z; STAGE.tone([[620, .05, .08, 'triangle']]); drawM(); $('#a5pad').hidden = false; $('#rl').innerHTML = 'Count up that row to the red ray.'; }; }); };
        drawM(); PV.pad($('#a5pad'), function (v, el) { end(v === o.ans, v, el); }, 3);
        return;
      }
      if (o.ask === 'make') {
        var ray = null;
        PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">Tap the protractor to swing the red ray. ◀ ▶ move it by 10.</div><div class="a5-read"><button data-st="10" aria-label="left 10">◀</button><b id="a5v"></b><button data-st="-10" aria-label="right 10">▶</button></div><div class="a5-ok"><button id="a5ok">That\'s it</button></div>');
        var drawK = function () { prot({ floor: fl, ray: ray, tap: true }); $('#a5v').innerHTML = '';   /* no live number (fresh review MUST): he reads the row himself */
          tapA(function (a) { ray = a; STAGE.tone([[300 + a * 3, .05, .08, 'triangle']]); drawK(); }); };
        $$('[data-st]').forEach(function (b) { b.onclick = function () { ray = Math.max(0, Math.min(180, (ray == null ? 90 : ray) + +b.dataset.st)); STAGE.tone([[300 + ray * 3, .05, .08, 'triangle']]); drawK(); }; });
        $('#a5ok').onclick = function () { if (ray == null) { PV.info('Swing the red ray first.'); return; } end(ray === dirOf(o.ans, fl), fl ? 180 - ray : ray, $('#a5ok')); };
        drawK(); return;
      }
    };
    it.auto = function (wrong) {
      if (o.ask === 'measure') { var z = (o.floor ? 'out' : 'in'); if (wrong && !it.hint) z = z === 'in' ? 'out' : 'in'; $('[data-z="' + z + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));
        String(wrong ? 180 - o.ans : o.ans).split('').forEach(function (ch) { $('[data-k="' + ch + '"]').click(); }); $('[data-k="ck"]').click(); return; }
      if (o.ask === 'make') { var want = dirOf(o.ans, o.floor), a = wrong ? 180 - want : want, el = $('#a5pr svg'), r = el.getBoundingClientRect(), p = P(a, 125);
        $('#a5pr').dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: r.left + p[0] / 320 * r.width, clientY: r.top + p[1] / 166 * r.height })); $('#a5ok').click(); }
    };
    return it;
  };
  var side = function () { return R(0, 1); };
  var I = {
    measure: function (d, fl, show) { d = d || deg(); fl = fl == null ? side() * 180 : fl;
      return act({ ask: 'measure', ans: d, floor: fl, show: show, say: show ? 'Measure it the right way.' : 'How many degrees is the red angle?', short: 'measure ' + d, pay: d + '°!',
        why: 'The bottom ray sits on the ' + (fl ? 'left' : 'right') + ' 0, so read the ' + (fl ? 'outside (brown)' : 'inside (blue)') + ' row: <b>' + d + '°</b>. ' + (d < 90 ? 'Smaller than a square corner, so less than 90.' : 'Wider than a square corner, so more than 90.') }); },
    make: function (d, fl) { d = d || deg(); fl = fl == null ? side() * 180 : fl;
      return act({ ask: 'make', ans: d, floor: fl, say: 'Make a ' + d + '° angle from the ' + (fl ? 'left' : 'right') + ' 0.', short: 'make ' + d, pay: d + '°!',
        why: 'From the ' + (fl ? 'left' : 'right') + ' 0, count up the ' + (fl ? 'outside (brown)' : 'inside (blue)') + ' row to <b>' + d + '</b>. ' + (d < 90 ? 'Less than 90: narrower than a square corner.' : 'More than 90: wider than a square corner.') }); },
    join: function () { var a = 10 * R(2, 7), b = 10 * R(2, 8);
      return { kind: 'pad', n: a + b, max: 3, say: 'Two angles side by side. How big is the whole angle?', sceneHtml: function () { prot({ parts: [a, b] }); return $('#pvspots').innerHTML; }, short: a + '° + ' + b + '°', why: 'Add the parts: ' + a + ' + ' + b + ' = <b>' + (a + b) + '°</b>.' }; },
    part: function () { var w = PV.pick([90, 180, 10 * R(10, 16)]), a = 10 * R(2, w / 10 - 2), b = w - a;
      return { kind: 'pad', n: b, max: 3, say: (w === 90 ? 'A square corner is 90°.' : w === 180 ? 'A straight line is 180°.' : 'The whole angle is ' + w + '°.') + ' How big is the ? part?', sceneHtml: function () { prot({ parts: [a, b], lab: [a + '°', '?'], cap: 'whole: ' + w + '°' }); return $('#pvspots').innerHTML; }, short: w + '° − ' + a + '°',
        why: 'Whole minus the part: ' + w + ' − ' + a + ' = <b>' + b + '°</b>.' }; },
    eli: function () { var d = 10 * R(2, 5); return I.measure(d, 0, G4.oopsShow('/pics/core-f-cast-eli.webp', 'Eli', 'It is ' + (180 - d) + '°?')); }
  };

  var watch = function (sc, title, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0, step = function () {
      if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); STAGE.tone([[560, .05, .08, 'triangle']]); prot(s); setTimeout(step, s.wait || 1800); };
    $('#nav').innerHTML = ''; prot(steps[0]); setTimeout(step, 500);
  };
  var LEVELS = [
    { name: 'Measure it', n: 2, gen: function (k) { return I.measure(null, k ? 180 : 0); } },
    { name: 'Make it', n: 2, gen: function (k) { return I.make(null, k ? 180 : 0); } },
    { name: 'Parts', n: 2, gen: function (k) { return k ? I.part() : I.join(); } }
  ];
  var checkSet = function () { return [I.measure(null, 180), I.make(null, 0), I.eli(), I.part(), I.make(null, 180), I.join()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: measure and make <em>angles</em>.') + '<p class="hline">The sukkah needs braces cut at the right angle.</p>');
    prot({ floor: 0, ray: 50 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var d = PV.pick([40, 60, 130, 150]);
    PV.ask(sc, { kind: 'pick', say: 'Warm-up. Compare it to a square corner.', sceneHtml: function () { prot({ floor: 0, ray: d }); return $('#pvspots').innerHTML; }, opts: ['Smaller than a square corner', 'Bigger than a square corner'], right: d < 90 ? 0 : 1, n: d < 90 ? 'smaller' : 'bigger', short: 'compare ' + d,
      why: d < 90 ? 'It is narrower than a square corner: <b>smaller</b>.' : 'It opens wider than a square corner: <b>bigger</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: measure', run: function (sc) {
    watch(sc, 'Watch me <em>measure</em> it.', [
      { floor: 0, ray: 40, line: 'The bottom ray sits on the right 0.' }, { floor: 0, ray: 40, row: 'in', line: 'That 0 is on the blue row. Read the blue row.' },
      { floor: 0, ray: 40, row: 'in', line: '10, 20, 30, 40. It is <b>40°</b>.', cap: '40°' }, { floor: 180, ray: 140, line: 'Now the bottom ray sits on the left 0.' },
      { floor: 180, ray: 140, row: 'out', line: 'Read the brown row: <b>40°</b> again.', cap: '40°' }, { floor: 180, ray: 140, row: 'out', line: 'Smaller than a square corner? Then less than 90.', cap: 'less than 90°' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the 0 on the bottom ray. Read that row.', false]; PV.ask(sc, I.measure(null, 180), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: make', run: function (sc) {
    watch(sc, 'Watch me <em>make</em> 120° from the left 0.', [
      { floor: 180, line: 'The bottom ray is on the left 0.' }, { floor: 180, row: 'out', line: 'So I count up the brown row.' },
      { floor: 180, row: 'out', ray: 60, line: '30, 60, 90, 120. I swing the ray there.' }, { floor: 180, row: 'out', ray: 60, line: 'Wider than a square corner. <b>120°</b>.', cap: '120°' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Use the row that has 0 on the bottom ray.', false]; PV.ask(sc, I.make(null, 0), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: parts', run: function (sc) {
    watch(sc, 'Two angles <em>side by side</em>.', [
      { parts: [50, 30], line: 'A 50° angle and a 30° angle.' }, { parts: [50, 30], line: 'Together: 50 + 30 = <b>80°</b>.', cap: '50 + 30 = 80' },
      { parts: [50, 40], lab: ['50°', '?'], line: 'A square corner is 90°. One part is 50.', cap: 'whole: 90°' }, { parts: [50, 40], lab: ['50°', '40°'], line: '90 − 50 = <b>40°</b>.', cap: '90 − 50 = 40' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Whole minus the part.', false]; PV.ask(sc, I.part(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Start at the <em>0</em> on the bottom ray. Read <em>that</em> row.', pic: END.pic, alt: END.alt, title: 'The sukkah braces', home: 'Find a corner at home. Is it a square corner, 90°?' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: first the square corner (less or more than 90?), then the row whose number fits */
  var reteach = function (sc, back) {
    var steps = [{ floor: 0, ray: 30, line: 'First look: is it smaller than a square corner?' }, { floor: 0, ray: 30, line: 'Yes. So it is less than 90.' },
      { floor: 0, ray: 30, line: 'The rows say 30 and 150. Less than 90? <b>30°</b>.', cap: '30°' }, { floor: 180, ray: 30, line: 'This one is wider than a square corner.' },
      { floor: 180, ray: 30, line: 'The rows say 30 and 150. More than 90? <b>150°</b>.', cap: '150°' }], k = 0;
    PV.show(sc, STAGE.say('<em>Another way</em>: the square corner first.') + '<ol class="demo" id="dmo"></ol>');
    var one = function () { var s = steps[k++]; prot(s); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      if (k < steps.length) PV.next('Next', one); else PV.next('Try again', function () { PV.ask(sc, I.measure(), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-ang5', skill: 'I can measure and make an angle with a protractor.', builds: 'Right angles and square corners (Level 3)', game: { game: 'sky-bridges', skill: 'MATH.GEO.L05.01', lv: 'AN' }, grower: { label: 'Braces', slots: 40 }, screens: S }); });
})();
