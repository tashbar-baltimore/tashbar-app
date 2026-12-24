/* v2/app/g4-math/word5.js: Grade 4 Math, stories: what the remainder means (MATH.OPS.L05.05; 4.OA.A.3, the 1.0 ladder).
   I can tell what the left over means in a story. Builds on g4-math div5a (divide with a remainder).
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-45-WE 2026-12-21): the lesson teaches and checks; its game does the practice.
   The world: the class trip (the delivered picture core-math-ops0505-today: the rebbe with his clipboard, boys climbing into vans).
   He loads the boys into vans (or rolls into bags) himself, one van at a time, so he SEES the division: full ones, and the few left over.
   The boys are the Midbar Dash cast (waving cells of dash-act-*-3); the rolls are kabc-pic-bun. The van and bag outlines are the places.
   One move: load them, look at what is left, then answer what the story asks. Two ways, each a Watch me then a Together:
     everyone needs a place: the boys left still need a van, so one more (27 boys, 6 a van: 5 vans);
     only full ones count, or the left over IS the answer (45 rolls, 7 a bag: 6 full bags; 3 not in a bag).
   The mistake taught head-on (check): "4 vans" for 27 boys (the 3 left stay home).
   Teach it again another way (L.reteach): count by the van size on paper (6, 12, 18, 24, 30): which is the first that has room for all?
   Game half: The Builders' Yard (half.js). */
(function () {
  var R = PV.rnd, $ = PV.$, $$ = PV.$$;
  var SCENE = { pic: '/pics/core-math-ops0505-today.webp', alt: 'A rebbe with a clipboard watches boys climb into vans, two boys waving from the last van', work: true };
  var BOYS = ['/pics/dash-act-ari-3.webp', '/pics/dash-act-mendel-3.webp', '/pics/dash-act-tzvi-3.webp', '/pics/dash-act-yehuda-3.webp'], ROLL = '/pics/kabc-pic-bun.webp';
  var NAMES = ['Shimon', 'Yehuda', 'Avrumi', 'Tzvi', 'Naftali', 'Moishe', 'Ari', 'Binyomin'];
  /* story makers: up (one more is needed), down (only full ones), left (the left over is the answer). [story, ask, tokens, unit, units] */
  var T = {
    up: [function (a, b) { return [a + ' boys go on the trip. A van holds ' + b + '.', 'How many vans are needed?', 'boy', 'van', 'vans']; },
         function (a, b) { return [a + ' boys eat lunch. A table seats ' + b + '.', 'How many tables are needed?', 'boy', 'table', 'tables']; }],
    down: [function (a, b) { return ['There are ' + a + ' rolls. A bag holds ' + b + '.', 'How many full bags?', 'roll', 'bag', 'bags']; },
           function (a, b) { return [a + ' boys play ball. A team has ' + b + '.', 'How many full teams?', 'boy', 'team', 'teams']; }],
    left: [function (a, b) { return ['There are ' + a + ' rolls. A bag holds ' + b + '.', 'How many rolls are not in a full bag?', 'roll', 'bag', 'bags']; },
           function (a, b) { return [a + ' boys stand in rows of ' + b + '.', 'How many boys are in the short row?', 'boy', 'row', 'rows']; }]
  };
  var mk = function (kind, a, b, k) { var q = Math.floor(a / b), r = a % b, st = T[kind][k == null ? R(0, 1) : k](a, b), ans = kind === 'up' ? q + 1 : kind === 'down' ? q : r;
    return { a: a, b: b, q: q, r: r, kind: kind, story: st[0], ask: st[1], tok: st[2], unit: st[3], units: st[4], ans: ans,
      why: q + ' ' + st[4] + ' are full. ' + r + ' ' + (st[2] === 'boy' ? 'boys' : 'rolls') + ' are left. ' + (kind === 'up' ? 'They still need a place: ' + q + ' + 1 = <b>' + (q + 1) + '</b>.' : kind === 'down' ? 'Only full ones count: <b>' + q + '</b>.' : 'The question asks what is left: <b>' + r + '</b>.') }; };
  /* q full units and r left, with q, r, q + 1 all different (so a wrong meaning is a wrong number) */
  var draw = function (kind) { var b = R(4, 9), q = R(3, 8), r = R(1, b - 1); while (r === q || r === q + 1) { q = R(3, 8); r = R(1, b - 1); } return mk(kind || PV.pick(['up', 'down', 'left']), q * b + r, b); };

  /* THE LOADING PLACE, drawn on the trip picture: the line of what is waiting (tap it to fill the next unit), and the units in a grid */
  var css = function () { if ($('#w5css')) return; var s = document.createElement('style'); s.id = 'w5css'; s.textContent =
    '.w5-b{position:absolute;left:2%;right:2%;top:30%;bottom:2.5%;background:rgba(255,252,242,.94);border:3px solid #8a6a3a;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,.3);display:grid;grid-template-columns:19% 1fr;gap:1%;padding:1%}' +
    '.w5-pile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#fff1c9;border:2px solid #c9a35a;border-radius:10px;cursor:pointer;padding:2px;font:800 clamp(9px,1.2vw,16px)/1.15 system-ui,sans-serif;color:#5a3e1b;text-align:center}' +
    '.w5-pile.off{cursor:default;opacity:.55}.w5-pile .w5-t{width:46%}' +
    '.w5-units{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:4px;min-height:0}' +
    '.w5-u{border:2px dashed #b9a57a;border-radius:8px;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:1px;padding:2px;min-height:0;position:relative}' +
    '.w5-u.full{border:2px solid #2e9a5a;background:rgba(46,154,90,.10)}.w5-u.part{border:2px solid #e07a1f;background:rgba(224,122,31,.12)}' +
    '.w5-u b{position:absolute;left:2px;top:1px;font:800 clamp(7px,.9vw,12px)/1 system-ui,sans-serif;color:#6b5330}' +
    '.w5-u .w5-t{width:clamp(11px,2.3vw,30px)}.w5-u .w5-t.new{animation:w5in .35s ease-out}' +
    '.w5-t{display:inline-block;aspect-ratio:1;background-repeat:no-repeat;background-size:400% 100%;background-position:100% 0}img.w5-t{object-fit:contain}' +
    '@keyframes w5in{from{transform:translateY(-12px);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  var tok = function (s, i, fresh) { return s.tok === 'boy' ? '<i class="w5-t' + (fresh ? ' new' : '') + '" style="background-image:url(' + BOYS[i % 4] + ')"></i>' : '<img class="w5-t' + (fresh ? ' new' : '') + '" src="' + ROLL + '" alt="">'; };
  var board = function (s, k, fresh) {
    var host = $('#pvspots'); if (!host) return; css(); var left = Math.max(0, s.a - k * s.b), h = '<div class="w5-b"><button class="w5-pile' + (left ? '' : ' off') + '" id="w5pile" aria-label="fill a ' + s.unit + '">' + tok(s, 0) +
      '<span>' + left + ' waiting</span>' + (left ? '<span>Tap: fill a ' + s.unit + '</span>' : '') + '</button><div class="w5-units">', put = 0;
    var shown = Math.min(10, Math.max(k + (left ? 1 : 0), 1));
    for (var u = 0; u < shown; u++) { var n = u < k ? Math.min(s.b, s.a - u * s.b) : 0, t = '';
      for (var j = 0; j < n; j++) t += tok(s, put++, fresh && u === k - 1);
      h += '<div class="w5-u' + (u < k ? (n === s.b ? ' full' : ' part') : '') + '"><b>' + (u + 1) + '</b>' + t + '</div>'; }
    host.innerHTML = h + '</div></div>';
    if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  /* THE ACT: he taps the line to fill one unit at a time until no one is waiting; then he answers what the story asks */
  var load = function (s, o) { o = o || {};
    var it = { kind: 'scene', act: true, drawn: 1, n: s.ans, say: o.say || s.story, short: o.short || s.story + ' ' + s.ask, why: o.why || s.why, pay: o.pay };
    it.draw = function (sc, head, finish, quiet) { var k = 0, padOn = false;
      PV.show(sc, head + STAGE.say(it.say) + '<div class="tstory">' + s.ask + '</div><div class="runline f5-run" id="rl"></div><div id="w5p" hidden></div>');
      var left = function () { return Math.max(0, s.a - k * s.b); };
      var dr = function (fresh) { board(s, k, fresh);
        $('#rl').innerHTML = quiet ? '' : !k ? 'Tap the line to fill a ' + s.unit + '.' : left() ? k + ' ' + (k === 1 ? s.unit : s.units) + ' filled. ' + left() + ' waiting.' : 'All are in. Look at the last ' + s.unit + '.';
        $('#w5pile').onclick = function () { if (!left()) { PV.info('No one is waiting.'); return; } k++; STAGE.tone([[480 + k * 30, .05, .08, 'triangle']]); dr(true); up(); }; };
      var up = function () { if (padOn || left()) return; padOn = true; $('#w5p').hidden = false; };
      PV.pad($('#w5p'), function (val, el) { $('#w5pile').style.pointerEvents = 'none'; finish(val === s.ans, val, el, it.why); }, 3);
      dr(); };
    it.auto = function (wrong) { var g = 0; while (!$('#w5pile').classList.contains('off') && g++ < 20) $('#w5pile').click();
      var v = wrong ? (s.kind === 'up' ? s.q : s.q + 1) : s.ans; String(v).split('').forEach(function (d) { $('#w5p [data-k="' + d + '"]').click(); }); $('#w5p [data-k="ck"]').click(); };
    return it;
  };
  /* Watch me: the units fill by themselves, one line at a time */
  var demo = function (sc, title, s, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = ''; var i = 0;
    var step = function () { if (i >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var st = steps[i++]; board(s, st.k, st.fresh); $('#dmo').insertAdjacentHTML('beforeend', '<li>' + st.line + '</li>'); STAGE.speak(st.line.replace(/<[^>]+>/g, '')); setTimeout(step, st.wait || 1900); };
    setTimeout(step, 400); };
  var I = {
    up: function () { return load(draw('up')); }, down: function () { return load(draw('down')); }, left: function () { return load(draw('left')); }, any: function () { return load(draw()); },
    /* the usual mistake: the boys left over stay home */
    oops: function () { var s = draw('up'), nm = NAMES[R(0, NAMES.length - 1)];
      return load(s, { say: s.story + ' ' + nm + ' says ' + s.q + ' ' + s.units + '.', short: 'oops ' + s.story, why: s.q + ' ' + s.units + ' hold ' + s.q * s.b + '. ' + s.r + ' boys would have no place! One more: <b>' + (s.q + 1) + '</b>.' }); }
  };
  var LEVELS = [
    { name: 'Everyone needs a place', n: 2, gen: function (k) { return k ? I.down() : I.up(); } },
    { name: 'What is left?', n: 2, gen: function (k) { return k ? I.up() : I.left(); } },
    { name: 'Read the question', n: 2, gen: function () { return I.any(); } }
  ];
  var checkSet = function () { return [I.up(), I.down(), I.left(), I.oops(), I.any(), I.down()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: what does the <em>left over</em> mean?') + '<p class="hline">The class goes on a trip. Some boys are left over. Do they stay home?</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: divide with a remainder (div5a) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'qr', a: 38, b: 5, q: 7, r: 3, n: '7 R 3', say: 'Warm-up. Divide 38 ÷ 5.', short: '38 ÷ 5', why: '5 × 7 = 35. 3 left: <b>7 R 3</b>.', pay: '7 R 3!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: one more', run: function (sc) { var s = mk('up', 27, 6, 0);
    demo(sc, '27 boys. A van holds 6. How many vans?', s, [
      { k: 0, line: '27 boys are waiting.' },
      { k: 4, fresh: true, line: '4 vans are full. That is 24 boys.' },
      { k: 4, line: '3 boys are still waiting. Do they stay home? No!' },
      { k: 5, fresh: true, line: 'They need one more van. <b>5 vans</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the vans. Do the boys left need a van too?', false];
    var it = load(mk('up', 38, 8, 0)); it.pay = '5 vans! Nobody stays home.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: only full ones', run: function (sc) { var s = mk('down', 45, 7, 0);
    demo(sc, '45 rolls. A bag holds 7.', s, [
      { k: 0, line: '45 rolls are waiting.' },
      { k: 6, fresh: true, line: '6 bags are full. That is 42 rolls.' },
      { k: 7, fresh: true, line: 'The last bag has only 3. It is not full.' },
      { k: 7, line: 'How many full bags? <b>6</b>. How many rolls not in a full bag? <b>3</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Fill the bags. The question asks for FULL bags only.', false];
    var it = load(mk('down', 34, 8, 0)); it.pay = '4 full bags!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You know what the <em>left over</em> means!', pic: SCENE.pic, alt: SCENE.alt, title: 'The class trip', home: 'Ask at home: 20 people, 6 in a car. How many cars?' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY: no vans. Count by the van size until there is room for everyone. */
  var reteach = function (sc, back) { var b = R(5, 8), q = R(3, 6), r = R(1, b - 1), a = q * b + r, run = [];
    for (var i = 1; i <= q + 1; i++) run.push(i * b);
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Another way: count by ' + b + '.') +
      '<p class="hline">' + a + ' boys. A van holds ' + b + '.</p><div class="num" style="text-align:center;font-size:30px">' + run.map(function (x, i) { return i === q ? '<span style="color:#2e7a3c;text-decoration:underline">' + x + '</span>' : x; }).join(', ') + '</div>' +
      '<p class="hline">' + q * b + ' is not enough for ' + a + '. ' + (q + 1) * b + ' has room for all. That is ' + (q + 1) + ' vans.</p>');
    PV.next('Your turn', function () { var s = draw('up'); PV.nextHint = ['Count by ' + s.b + ' until there is room for all ' + s.a + '.', false];
      PV.ask(sc, { kind: 'pad', n: s.ans, max: 2, say: s.ask, show: '<div class="tstory">' + s.story + '</div>', short: 'count by ' + s.story, why: 'Count by ' + s.b + ': ' + s.q * s.b + ' is not enough. ' + (s.q + 1) * s.b + ' has room: <b>' + (s.q + 1) + '</b>.' }, 'learn', back); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-word5', game: { game: 'yard', skill: 'MATH.OPS.L05.05' }, skill: 'I can tell what the left over means in a story.', builds: 'Divide with a left over',
    grower: { label: 'Trip jobs', slots: 20 }, screens: S }); });
})();
