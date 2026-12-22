/* v2/app/g4-math/fact12.js: Grade 4 Math, times and divide facts to 12 (MATH.OPS.L05.12; her Book 7 order, sources/math-workbooks.md).
   I can say the 11 and 12 times facts by heart, and divide with them. Builds on g3-math times4 (every fact to 10 x 10).
   TEACH, PRACTICE, DEEPEN (seat L-45, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b, the model g1-math/frev): the lesson only teaches
   and checks; The Sky Bridges (levels M11, M12, MZ, DZ) does the practice.
   The Grade 4 times unit world: Tzvi Hirsch's bakery (the Bakery game's cast). The rolls go on the big tray in front of the counter,
   one row at a time. A row of 11 is 10 and 1; a row of 12 is 10 and 2 (a small gap after the 10th roll), so 12 x 7 shows as 7 tens
   and 7 twos. The rows he puts ARE the fact: 12 x 7 is 7 rows of 12; 84 ÷ 12 is "put rows of 12 until you have 84".
   RULES 18 (traditional math, 2026-12-17): the facts are memorized; the rows show why, and the count by 12 he says as he puts them.
   The mistake taught head-on (in the check): 11 x 12 is 12 rows of 11; Eli stopped at 11 rows (121).
   Teach it again, another way (L.reteach): the same tray split in two: the tens on the left, the extra column on the right
   (12 x 7 = 70 + 14), then a fresh try.
   Art: bake-counter-wide (the scene), kabc-pic-bun (one roll), px-bun (the pile he taps). The tray under the rows is a plain helper
   panel until the unit kit (order G4-BAKE, docs/art-orders/QUEUE.md) brings a real baking sheet seen from above. */
(function () {
  var R = PV.rnd, B = G4.big;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var ROLL = '/pics/kabc-pic-bun.webp', PILE = '/pics/px-bun.webp';
  var SCENE = { pic: '/pics/bake-counter-wide.webp', alt: 'A warm bakery counter with shelves of challah, a glass case of rugelach and a big tray in front', work: true };
  var END = { pic: '/pics/bake-shabbos-street.webp', alt: 'Men and boys walk home on Friday with white bakery boxes and challah while the bakery window glows' };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  var F = PV.fmt;

  /* THE TRAY: up to 12 rows, two columns of 6. Each row is `per` rolls (11 or 12), with a gap after the 10th.
     o = { per, rows, tags (show the running total at each row's end), tap (rows can be taken back), pile, split (color the tens and the rest) } */
  var css = function () { if ($('#bkcss')) return; var s = document.createElement('style'); s.id = 'bkcss'; s.textContent =
    '.bk-tray{position:absolute;left:3%;right:3%;top:47%;bottom:2.5%;background:rgba(255,248,232,.93);border:3px solid #b98a4e;border-radius:14px;box-shadow:0 4px 10px rgba(0,0,0,.25)}' +
    '.bk-row{position:absolute;width:45%;height:6.4%;display:flex;flex-wrap:nowrap;align-items:center;background:none;border:0;padding:0;cursor:default}' +
    '.bk-row.tap{cursor:pointer}.bk-row img{flex:0 0 6.5%;width:6.5%;aspect-ratio:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}' +
    '.bk-row i{flex:0 0 2.2%}.bk-row.new img{animation:bkin .35s ease-out}' +
    '.bk-row b{margin-left:4px;font:900 clamp(10px,1.35vw,18px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:2px 5px}' +
    '.bk-row.split img.t{filter:drop-shadow(0 0 3px #1f7aff) drop-shadow(0 0 2px #1f7aff)}.bk-row.split img.o{filter:drop-shadow(0 0 3px #ff8a00) drop-shadow(0 0 2px #ff8a00)}' +
    '.bk-pile{position:absolute;right:3%;top:14%;width:14%;background:none;border:0;padding:0;cursor:pointer;animation:bkp 1.4s ease-in-out infinite}' +
    '.bk-pile img{width:100%;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))}.bk-pile span{display:block;font:800 clamp(10px,1.2vw,15px)/1.1 system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 0 2px #000;text-align:center}' +
    '.bk-sum{position:absolute;left:4%;top:31%;font:900 clamp(13px,2vw,26px)/1 system-ui,sans-serif;color:#fff;background:rgba(80,40,10,.82);border-radius:10px;padding:5px 10px}' +
    '@keyframes bkin{from{transform:translateX(-30px);opacity:0}to{transform:none;opacity:1}}@keyframes bkp{50%{transform:scale(1.06)}}';
    document.head.appendChild(s); };
  var rowAt = function (i) { var col = i < 6 ? 0 : 1, r = i % 6; return [col ? 51.5 : 5, 49 + r * 7.7]; };
  var tray = function (o) {
    var host = $('#pvspots'); if (!host) return; css();
    var h = '<div class="bk-tray"></div>';
    for (var i = 0; i < o.rows; i++) { var p = rowAt(i), rolls = '';
      for (var k = 0; k < o.per; k++) rolls += (k === 10 ? '<i></i>' : '') + '<img class="' + (k < 10 ? 't' : 'o') + '" src="' + ROLL + '" alt="">';
      h += '<button class="bk-row' + (o.tap ? ' tap' : '') + (o.split ? ' split' : '') + (i === o.fresh ? ' new' : '') + '" data-bkr="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%"' + (o.tap ? '' : ' tabindex="-1"') + ' aria-label="row ' + (i + 1) + ' of ' + o.per + ' rolls">' + rolls + (o.tags ? '<b>' + F(o.per * (i + 1)) + '</b>' : '') + '</button>'; }
    if (o.pile) h += '<button class="bk-pile" id="bkpile" aria-label="put a row of ' + o.per + ' rolls"><img src="' + PILE + '" alt=""><span>Tap: a row of ' + o.per + '</span></button>';
    if (o.sum) h += '<div class="bk-sum">' + o.sum + '</div>';
    host.innerHTML = h;
    if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };

  /* THE ACT. mode 'times': a × b, he puts b rows of a, then writes a × b.
     mode 'div': n ÷ a, he puts rows of a until there are n rolls, then writes how many rows.
     mode 'fix': Eli put `start` rows for a × b; he puts the rows Eli missed, then writes a × b.
     In the check (quiet) the running totals are hidden; he still puts the rows himself. */
  var act = function (o) {
    var a = o.a, it = { kind: 'scene', act: true, drawn: 1, short: o.short, say: o.say, why: o.why, n: o.n, pay: o.pay };
    var goal = o.mode === 'div' ? o.n : o.b;   /* how many rows make it right */
    it.draw = function (sc, head, finish, quiet) {
      var rows = o.start || 0, padOn = false, over = false;
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + '<div class="runline" id="rl"></div><p class="hline" id="bkq" hidden>' + (o.mode === 'div' ? 'How many rows?' : 'How many rolls?') + '</p><div id="bkp" hidden></div>');
      var line = function () { if (quiet) return '';
        if (o.mode === 'div') return rows ? rows + (rows === 1 ? ' row' : ' rows') + (it.tags ? ': ' + F(rows * a) + ' rolls.' : '. Count by ' + a + '.') : 'Tap the rolls. Stop at ' + F(o.total) + '.';
        return rows ? rows + (rows === 1 ? ' row of ' : ' rows of ') + a + '.' : 'Tap the rolls to put a row.'; };
      var ready = function () { return o.mode === 'div' ? rows * a >= o.total : rows >= goal; };
      var draw = function (fresh) {
        tray({ per: a, rows: rows, tags: !quiet && it.tags, tap: true, pile: rows < 12, fresh: fresh });
        $('#rl').innerHTML = line();
        var pl = $('#bkpile'); if (pl) pl.onclick = function () {
          if (o.mode !== 'div' && rows >= goal) { PV.info('That is ' + goal + ' rows already.'); return; }
          if (o.mode === 'div' && rows * a >= o.total) { PV.info('You have ' + F(o.total) + ' already. Do not put more.'); return; }
          rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); draw(rows - 1); up(); };
        $$('.bk-row.tap').forEach(function (b) { b.onclick = function () { if (rows <= (o.start || 0)) return; rows--; draw(); up(); }; });
      };
      var up = function () { if (padOn || !ready()) return; padOn = true; $('#bkp').hidden = false; $('#bkq').hidden = false; };
      PV.pad($('#bkp'), function (val, el) { $$('.bk-row, #bkpile').forEach(function (b) { b.style.pointerEvents = 'none'; }); finish(val === it.n, val, el, it.why); }, 3);
      draw(); up();
    };
    it.auto = function (wrong) { for (var k = (o.start || 0); k < goal; k++) $('#bkpile').click();
      String(wrong ? it.n + 1 : it.n).split('').forEach(function (d) { $('#bkp [data-k="' + d + '"]').click(); }); $('#bkp [data-k="ck"]').click(); };
    return it;
  };
  var tg = function (it) { it.tags = true; return it; };   /* running totals on the tray: watch me, together and the first try only (fresh review l45 fix 11) */
  var big = function () { return R(11, 12); };
  var tens = function (a, b) { return a === 11 ? b + ' rows of 10 make ' + 10 * b + '. ' + b + ' more make <b>' + a * b + '</b>.' : b + ' rows of 10 make ' + 10 * b + '. ' + b + ' twos make ' + 2 * b + '. ' + 10 * b + ' + ' + 2 * b + ' = <b>' + a * b + '</b>.'; };
  var I = {
    times: function (a, b) { a = a || big(); b = b || R(3, 12); return act({ mode: 'times', a: a, b: b, n: a * b, say: a + ' × ' + b + '. Put ' + b + ' rows of ' + a + '.', show: Q(a + ' × ' + b + ' = ?'),
      short: a + ' × ' + b, pay: F(a * b) + ' rolls!', why: b + ' rows of ' + a + '. ' + tens(a, b) }); },
    div: function (a, b) { a = a || big(); b = b || R(3, 12); var n = a * b; return act({ mode: 'div', a: a, n: b, total: n, say: n + ' ÷ ' + a + '. Put rows of ' + a + ' until ' + n + '.', show: Q(n + ' ÷ ' + a + ' = ?'),
      short: n + ' ÷ ' + a, pay: b + ' rows!', why: a + ' × ' + b + ' = ' + n + '. So ' + n + ' ÷ ' + a + ' = <b>' + b + '</b>.' }); },
    miss: function () { var a = big(), b = R(3, 12); return act({ mode: 'div', a: a, n: b, total: a * b, say: a + ' × ? = ' + a * b + '. Put rows of ' + a + '.', show: Q(a + ' × ? = ' + a * b),
      short: a + ' × ? = ' + a * b, pay: b + ' rows!', why: a + ' × ' + b + ' = ' + a * b + '. The missing number is <b>' + b + '</b>.' }); },
    /* by heart: the fact with no tray (the skill is to know it) */
    heart: function () { var a = big(), b = R(6, 12); return { kind: 'pad', n: a * b, max: 3, say: 'By heart. What is ' + a + ' × ' + b + '?', show: Q(a + ' × ' + b + ' = ?'), short: a + ' × ' + b + ' by heart',
      why: '<b>' + a + ' × ' + b + ' = ' + a * b + '</b>. ' + a + ' × ' + (b - 1) + ' = ' + a * (b - 1) + ', and one more ' + a + '.' }; },
    /* Eli's slip: 11 × 12 with one row missing */
    eli: function () { var a = big(), b = a === 11 ? 12 : 11; return act({ mode: 'fix', a: a, b: b, start: b - 1, n: a * b,
      say: 'Eli says ' + a + ' × ' + b + ' = ' + a * (b - 1) + '. Fix his tray.', show: Q(a + ' × ' + b + ' = ?'), short: 'Eli ' + a + ' × ' + b, pay: 'Fixed!',
      why: 'Eli put ' + (b - 1) + ' rows. ' + a + ' × ' + b + ' needs ' + b + ' rows: ' + a * (b - 1) + ' + ' + a + ' = <b>' + a * b + '</b>.' }); }
  };

  /* "Watch me" on the tray: each step sets the rows (and the split) and says one short line */
  var watch = function (sc, title, per, steps, end) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0, rows = 0, step = function () {
      if (k >= steps.length) { PV.next(end || 'Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      var to = s.rows == null ? rows : s.rows, one = function () {
        if (rows < to) { rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); tray({ per: per, rows: rows, tags: !s.split, fresh: rows - 1, split: s.split, sum: s.sum }); setTimeout(one, 380); return; }
        tray({ per: per, rows: rows, tags: !s.split, split: s.split, sum: s.sum }); setTimeout(step, 1100); };
      setTimeout(one, 500); };
    $('#nav').innerHTML = ''; tray({ per: per, rows: 0 }); setTimeout(step, 500);
  };

  var LEVELS = [
    { name: 'Times 11', n: 2, gen: function (k) { return k ? I.times(11) : tg(I.times(11)); } },
    { name: 'Times 12', n: 2, gen: function () { return I.times(12); } },
    { name: 'Divide', n: 2, gen: function (k) { return k ? I.miss() : I.div(); } }
  ];
  var checkSet = function () { var a = I.times(11), b = I.times(12), h; do { h = I.heart(); } while (h.short.split(' by')[0] === a.short || h.short.split(' by')[0] === b.short); return [a, b, I.div(), h, I.miss(), I.eli()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>times 11</em> and <em>times 12</em>, and dividing.') + '<p class="hline">Tzvi Hirsch puts rolls on the tray in rows.</p>');
    tray({ per: 12, rows: 3, tags: true }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var b = R(4, 9);
    PV.ask(sc, { kind: 'pad', n: 10 * b, max: 3, say: 'Warm-up. What is 10 × ' + b + '?', show: Q('10 × ' + b + ' = ?'), short: '10 × ' + b, why: '10 × ' + b + ' = <b>' + 10 * b + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: times 11', run: function (sc) {
    watch(sc, 'Watch me do <em>11 × 6</em>.', 11, [
      { line: 'A row has 11 rolls: 10 and 1 more.', rows: 1 }, { line: 'I put 6 rows.', rows: 6 },
      { line: '6 rows of 10 make 60.', split: true, sum: '60 + 6' }, { line: '6 more rolls. 60 + 6 = <b>66</b>.', split: true, sum: '11 × 6 = 66' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap the rolls once for each row.', false]; PV.ask(sc, tg(I.times(11, PV.pick([3, 4, 5, 7, 8]))), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: times 12', run: function (sc) {
    watch(sc, 'Watch me do <em>12 × 8</em>.', 12, [
      { line: 'A row has 12 rolls.', rows: 1 }, { line: 'I count by 12: 12, 24, 36, 48.', rows: 4 },
      { line: '60, 72, 84, <b>96</b>.', rows: 8 }, { line: '8 rows of 10 make 80. 8 twos make 16.', split: true, sum: '80 + 16' },
      { line: '80 + 16 = <b>96</b>. So 12 × 8 = 96. Say it till you know it.', split: true, sum: '12 × 8 = 96' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count by 12 as you put each row.', false]; PV.ask(sc, tg(I.times(12, PV.pick([5, 6, 7, 9]))), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: divide', run: function (sc) {
    watch(sc, 'Watch me do <em>84 ÷ 12</em>.', 12, [
      { line: '84 rolls. 12 in each row.', rows: 0 }, { line: 'I put rows: 12, 24, 36, 48.', rows: 4 },
      { line: '60, 72, 84. Stop at 84.', rows: 7 }, { line: '7 rows. So 84 ÷ 12 = <b>7</b>.', sum: '84 ÷ 12 = 7' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put rows until you reach the number.', false]; PV.ask(sc, tg(I.div(11, R(3, 8))), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I know 11 and 12 <em>by heart</em>!', pic: END.pic, alt: END.alt, title: 'Rolls for Shabbos', home: 'A carton holds 12 eggs. How many in 4 cartons?' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: split the tray. The tens on the left, the rest on the right. 12 × 7 = 70 + 14. Then back to a new try. */
  var reteach = function (sc, back) {
    var a = 12, b = 7;
    PV.show(sc, STAGE.say('Let\'s see it <em>another way</em>.') + '<ol class="demo" id="dmo"></ol>');
    var steps = [
      { line: '12 × 7 is 7 rows of 12.', split: false },
      { line: 'Look at the blue part: 7 rows of 10. That is 70.', split: true, sum: '70' },
      { line: 'The orange part: 7 rows of 2. That is 14.', split: true, sum: '70 + 14' },
      { line: '70 + 14 = <b>84</b>. So 12 × 7 = 84.', split: true, sum: '12 × 7 = 84' },
      { line: '11 works the same: 11 × 7 = 70 + 7 = <b>77</b>.', split: true, sum: '11 × 7 = 77', per: 11 }], k = 0;
    var one = function () { var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line);
      tray({ per: s.per || a, rows: b, tags: !s.split, split: s.split, sum: s.sum });
      if (k < steps.length) PV.next('Next', one); else PV.next('Try again', function () { PV.ask(sc, I.times(12, R(6, 9)), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-fact12', skill: 'I can say the 11 and 12 times facts by heart, and divide with them.', builds: 'Every times fact to 10 × 10', game: { game: 'sky-bridges', skill: 'MATH.OPS.L05.12', lv: 'M11,M12,MZ,DZ' }, grower: { label: 'Rows of rolls', slots: 40 }, screens: S }); });
})();
