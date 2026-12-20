/* v2/app/g1-math/cback.js: Level 1 Math, Lesson 11: count back 1, 2 or 3 (MATH.OPS.L02.03; her book 1.2: counting back 1, 2 or 3).
   I can count back 1, 2 or 3. Builds on Lesson 2 (adding and taking away within 10).
   TEACH, PRACTICE, DEEPEN (seat L-K1, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges does the practice.
   Story (the Grade 1 facts unit world: the sukkah yard): Eli hops on the stepping stones across the yard to the sukkah. The stones
   are numbered 1 to 20, two rows of ten. The stones ARE the number line: he taps each stone Eli lands on, one hop at a time.
   The mistake taught head-on: do not count the stone he stands on (12 − 3: 11, 10, 9, never 12, 11, 10).
   Teach it again, another way (L.reteach): apples on the grass. He takes them away one at a time and counts back as each goes.
   Stand-in art until the yard kit (order G1-YARD) comes: the rock picture for the stones, Eli's cast picture for Eli. */
(function () {
  var R = G1M.rnd, BG = G1M.big;
  var PIC = { end: '/pics/g1-cake-p8.webp', endAlt: 'Zeidy holds up a piece of the flat cake while he, Shmuli and Abba laugh, with Hop in a flour sack' };
  var STONE = '/pics/kabc-pic-rock.webp', ELI = '/pics/core-f-cast-eli.webp', APPLE = '/pics/kabc-pic-apple.webp';
  var SCENE = { pic: '/pics/g1-sukkah-yard-bg.webp', alt: 'A sunny autumn backyard with a wooden sukkah frame on the right and green grass in front', work: true };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var seq = function (a, k) { var s = []; for (var i = 1; i <= k; i++) s.push(a - i); return s; };
  var why = function (a, k) { return 'Eli is on ' + a + '. Do not count it. Hop ' + seq(a, k).join(', ') + '. He lands on <b>' + (a - k) + '</b>.'; };

  /* ---- the stones on the grass: 1 to 10 in the back row, 11 to 20 in the front row ---- */
  var at = function (v) { var r = v <= 10 ? 0 : 1, c = (v - 1) % 10; return [9 + c * 8.6, r ? 88 : 63]; };
  /* o = { from (Eli's start, gold), eli (where Eli stands now), hits [stones landed on, in order], wrong {v: 1} (a slip, red), tap } */
  var yard = function (o) {
    var h = '';
    for (var v = 1; v <= 20; v++) { var p = at(v), hi = (o.hits || []).indexOf(v), cls = v === o.from ? ' st' : hi >= 0 ? ' hit' : (o.wrong || {})[v] ? ' bad' : '';
      h += '<button class="cb-stone' + cls + '" data-stn="' + v + '"' + (o.tap ? '' : ' tabindex="-1"') + ' aria-label="stone ' + v + '" style="left:' + p[0] + '%;top:' + p[1] + '%">' +
        '<img src="' + STONE + '" alt=""><b>' + v + '</b>' + (hi >= 0 ? '<i>' + (hi + 1) + '</i>' : '') + '</button>'; }
    if (o.eli) { var q = at(o.eli); h += '<img class="cb-eli" src="' + ELI + '" alt="Eli" style="left:' + q[0] + '%;top:' + (q[1] - 9) + '%">'; }
    var host = $('#pvspots'); if (host) host.innerHTML = h;
    if (!o.tap) $$('.cb-stone').forEach(function (b) { b.style.pointerEvents = 'none'; });
  };
  var css = function () { if ($('#cbcss')) return; var s = document.createElement('style'); s.id = 'cbcss'; s.textContent =
    '.cb-stone{position:absolute;width:8.4%;transform:translate(-50%,-50%);background:none;border:0;padding:0;cursor:pointer}' +
    '.cb-stone img{width:88%;margin:0 auto;display:block;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}' +
    '.cb-stone b{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font:900 clamp(12px,2.1vw,24px)/1 system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #222,0 0 2px #222}' +
    '.cb-stone i{position:absolute;right:-8%;top:-18%;font:900 clamp(9px,1.3vw,14px)/1.5 system-ui,sans-serif;font-style:normal;background:#2d6cdf;color:#fff;border-radius:50%;width:1.5em;text-align:center}' +
    '.cb-stone.st img{filter:drop-shadow(0 0 6px #ffd23f) drop-shadow(0 0 3px #ffd23f)}.cb-stone.hit img{filter:drop-shadow(0 0 6px #4fc3ff) drop-shadow(0 0 3px #4fc3ff)}' +
    '.cb-stone.bad img{filter:drop-shadow(0 0 6px #e5484d) drop-shadow(0 0 3px #e5484d)}' +
    '.cb-eli{position:absolute;width:5%;z-index:2;aspect-ratio:1;object-fit:cover;object-position:top;border-radius:50%;border:3px solid #ffd23f;transform:translate(-50%,-50%);transition:left .3s,top .3s;pointer-events:none;box-shadow:0 2px 4px rgba(0,0,0,.4)}';
    document.head.appendChild(s); };

  /* HOP BACK on the stones: Eli is on `a`; he taps the stone of each hop (k hops). Tapping the stone Eli is on, or skipping one, is a miss. */
  var hop = function (a, k, say, qsay) {
    var it = { kind: 'stones', act: true, drawn: 1, from: a, by: -k, n: a - k, say: say || (a + ' − ' + k + '. Eli is on ' + a + '. Hop back ' + k + '.'), qsay: qsay, short: a + ' − ' + k, why: why(a, k) };
    it.draw = function (sc, head, finish, quiet) { var hits = []; css();
      PV.show(sc, head + STAGE.say((quiet && it.qsay) || it.say) + '<div class="runline" id="rl">Tap each stone he lands on.</div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      var draw = function () { yard({ from: a, eli: hits.length ? hits[hits.length - 1] : a, hits: hits, tap: true });
        $$('.cb-stone').forEach(function (b) { b.onclick = function () { var v = +b.dataset.stn, want = a - hits.length - 1;
          if (v !== want) { finish(false, v, b, (v === a ? 'Eli is on ' + a + ' already. Do not count it. ' : '') + it.why); return; }
          hits.push(v); STAGE.tone([[600 + hits.length * 80, .04, .06, 'triangle']]); draw();
          if (!quiet) $('#rl').textContent = hits.join(', ') + (hits.length < k ? '…' : '');
          if (hits.length === k) finish(true, v, $('[data-stn="' + v + '"]'), it.why); }; }); };
      draw(); };
    it.auto = function (wrong) { if (wrong) { $('[data-stn="' + a + '"]').click(); return; } var h = 1, one = function () { $('[data-stn="' + (a - h) + '"]').click(); if (++h <= k) setTimeout(one, 30); }; one(); };
    return it;
  };
  /* ELI'S SLIP on the stones: he counted the stone he stood on. His hops show in red; he taps where Eli should have landed. */
  var slip = function () { var a = R(8, 19), k = R(2, 3), wrongHits = [a].concat(seq(a, k - 1)), land = a - k;
    var it = { kind: 'stones', act: true, drawn: 1, n: land, say: a + ' − ' + k + '. Eli said ' + wrongHits.join(', ') + '. Oops!', short: 'Eli ' + a + ' − ' + k, why: 'Eli counted ' + a + ', the stone he was on. Hop ' + seq(a, k).join(', ') + '. Land on <b>' + land + '</b>.' };
    it.draw = function (sc, head, finish, quiet) { css(); var w = {}; wrongHits.forEach(function (v) { w[v] = 1; });
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl">Tap where Eli should land.</div>');
      if ($('#pvsc')) $('#pvsc').classList.add('asking');
      yard({ from: a, eli: wrongHits[k - 1], wrong: w, tap: true });
      $$('.cb-stone').forEach(function (b) { b.onclick = function () { var v = +b.dataset.stn; finish(v === land, v, b, it.why); }; }); };
    it.auto = function (wrong) { $('[data-stn="' + (wrong ? land + 1 : land) + '"]').click(); };
    return it;
  };
  /* a story: stones Eli hops back on */
  var story = function () { var a = R(9, 17), k = R(2, 3);
    return hop(a, k, 'Eli is on ' + a + '. He hops back ' + k + '. Where is he?', 'Eli is on ' + a + '. He hops back ' + k + '.'); };
  /* "Watch me" on the stones: plays by itself, one line at a time */
  var watch = function (sc, title, a, steps) { css();
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var hits = [], k = 0; yard({ from: a, eli: a, hits: hits }); $('#nav').innerHTML = '';
    var step = function () { if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; if (s.to) { hits.push(s.to); STAGE.tone([[600 + hits.length * 80, .04, .06, 'triangle']]); }
      yard({ from: a, eli: hits.length ? hits[hits.length - 1] : a, hits: hits });
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); setTimeout(step, 1500); };
    setTimeout(step, 600); };

  /* ---- the lesson ---- */
  var LEVELS = [
    { name: 'Hop back to 10', n: 2, gen: function () { var a = R(4, 10); return hop(a, R(1, 3)); } },
    { name: 'Hop back to 20', n: 2, gen: function () { var a = R(11, 20); return hop(a, R(2, 3)); } },
    { name: 'Stories', n: 2, gen: function () { return story(); } }
  ];
  var checkSet = function () { var a = R(5, 10), b = R(12, 20), c = R(13, 19);
    return [hop(a, R(1, 3)), hop(b, R(2, 3)), slip(), story(),
      { kind: 'pad', n: c - 3, max: 2, say: 'Count back. Write the answer.', show: BG(c + ' − 3 = ?'), short: c + ' − 3', why: why(c, 3) },
      hop(R(11, 14), 3)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) { css();
    PV.show(sc, STAGE.say('Today: <em>count back</em> 1, 2 or 3.') + '<p class="hline">Eli hops back on the stones to the sukkah.</p>');
    yard({ eli: 12 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 7, max: 2, say: 'Warm-up. What is 1 less than 8?', show: BG('8 − 1 = ?'), short: '8 − 1', why: '1 less than 8 is <b>7</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me count back', run: function (sc) {
    watch(sc, 'Watch me do <em>12 − 3</em>.', 12, [
      { line: 'Eli is on 12. I do not count 12.' }, { to: 11, line: 'Hop: 11.' }, { to: 10, line: 'Hop: 10.' }, { to: 9, line: 'Hop: 9. That is 3 hops.' },
      { line: 'He lands on 9. So 12 − 3 = <b>9</b>.' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Do not tap 14. Tap 13 first.', false]; PV.ask(sc, hop(14, 3), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me take away', run: function (sc) {
    watch(sc, 'Watch me do <em>10 − 2</em>.', 10, [
      { line: 'Take away 2? Hop back 2.' }, { line: 'Eli is on 10.' }, { to: 9, line: 'Hop: 9.' }, { to: 8, line: 'Hop: 8.' },
      { line: 'So 10 − 2 = <b>8</b>.' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Eli is on 9. Hop 8, 7, 6.', false]; PV.ask(sc, hop(9, 3), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can <em>count back</em>!', pic: PIC.end, alt: PIC.endAlt, title: 'Eli\'s stones', home: 'Count back 3 from 10, from 15 and from 20.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY (F3): apples on the grass. Take them away one at a time and count back as each one goes. */
  var ASLOTS = []; for (var i = 0; i < 10; i++) ASLOTS.push([12 + i * 7.6, 78]); for (var j = 0; j < 10; j++) ASLOTS.push([12 + j * 7.6, 92]);
  var apples = function (o) { o.kind = 'scene'; o.frame = false; o.slots = ASLOTS; o.pieces = [APPLE]; o.size = 6.4; return o; };
  var reteach = function (sc, back) { var keep = window.__pv; window.__pv = { idx: -1, id: 'teach9' };   /* screen names, as PV.reteach gives them */
    PV.sceneDemo(sc, 'Let\'s try it with apples. <em>9 − 3</em>.', apples({ a: 9, end: 'Your turn! I will help' }), [
      { line: '9 apples on the grass.' }, { take: 1, line: 'Take one away. Say 8.' }, { take: 1, line: 'Take one more. Say 7.' },
      { take: 1, line: 'Take one more. Say 6.' }, { line: '6 are left. So 9 − 3 = <b>6</b>.' }], function () {
      window.__pv = { idx: -1, id: 'we9' }; var a = R(10, 15), k = R(2, 3); PV.nextHint = ['Tap an apple. Say the number that is left.', false];
      PV.ask(sc, apples({ op: '-', a: a, b: k, n: a - k, say: a + ' − ' + k + '. Take away ' + k + ' apples.', qsay: 'How many apples are left?', short: a + ' − ' + k, why: why(a, k) }), 'learn', function () { window.__pv = keep; back(); });
    });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g1-cback', skill: 'I can count back 1, 2 or 3.', builds: 'Level 1, Lesson 2: adding and taking away within 10', game: { game: 'sky-bridges', skill: 'MATH.OPS.L02.03' }, grower: { label: 'Hops', slots: 24 }, screens: S }); });
})();
