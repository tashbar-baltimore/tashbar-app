/* v2/app/g4-math/fact5.js: Grade 4 Math, factors, multiples, prime and composite (MATH.OPS.L05.11; Harcourt practice book order).
   I can find the factor pairs of a number and tell prime from composite. Builds on g4-math fact12 (facts to 12) and div5a (divide with a remainder).
   TEACH, PRACTICE, DEEPEN (seat L-45, 2026-12-20; docs/TEACH-PRACTICE-DEEPEN.md 1b): the lesson only teaches and checks; The Sky
   Bridges (level FP) does the practice.
   The Grade 4 times unit world: Tzvi Hirsch's bakery (fact12 puts rows of 11 and 12 on the tray). Here the rolls are already on the
   tray and he picks HOW MANY ROWS: the rolls snap into equal rows, and any that do not fit sit apart, glowing orange. So
   "is 5 a factor of 24?" is "do 24 rolls make 5 equal rows?" (no: 4 left over), a factor pair is a rectangle of rolls,
   and a prime number is one that makes only 1 row. Multiples: he puts rows of k and the totals show at each row's end.
   PLAIN-WORDS-TAUGHT: factor, factor pair, multiple, prime, composite (each taught first on the tray).
   The mistake taught head-on (in the check): Eli found 2 × 12, 3 × 8 and 4 × 6 for 24 and forgot 1 × 24.
   Teach it again, another way (L.reteach): the times facts, not the tray: 1 × 18, 2 × 9, 3 × 6, then 4? 4 × 4 = 16, 4 × 5 = 20,
   so 4 is not one, and once the two numbers meet you have them all.
   Art (L45-BAKE): g4-bake-sheet-top (scene: the sheet is the tray), g4-bake-roll-top (each roll), px-bun (the pile). */
(function () {
  var R = PV.rnd, B = G4.big;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var ROLL = '/pics/g4-bake-roll-top.webp', PILE = '/pics/px-bun.webp';
  var SCENE = { pic: '/pics/g4-bake-sheet-top.webp', alt: 'A big baking sheet on the bakery table, seen from above', work: true };
  var END = { pic: '/pics/bake-shabbos-street.webp', alt: 'Men and boys walk home on Friday with white bakery boxes and challah while the bakery window glows' };
  var pairs = function (n) { var o = []; for (var a = 1; a * a <= n; a++) if (n % a === 0) o.push([a, n / a]); return o; };
  var isPrime = function (n) { return n > 1 && pairs(n).length === 1; };
  var PR = [7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43], CO = [12, 15, 16, 18, 20, 21, 24, 26, 27, 28, 30, 32, 33, 35, 36];
  var plist = function (n) { return pairs(n).map(function (p) { return p[0] + ' × ' + p[1]; }).join(', '); };

  /* THE TRAY: n rolls in r equal rows (the rest apart, orange). o = { n, r, per (rows of `per`, for multiples: r rows of per, with totals) } */
  var css = function () { if ($('#bk5css')) return; var s = document.createElement('style'); s.id = 'bk5css'; s.textContent =
    '.b5-tray{display:none}' +   /* L45-BAKE: the painted baking sheet is the tray */
    '.b5-r{position:absolute;aspect-ratio:1;transform:translate(-50%,-50%);filter:drop-shadow(0 1px 1px rgba(0,0,0,.3));transition:left .35s,top .35s}' +
    '.b5-r.lo{filter:drop-shadow(0 0 4px #ff7a00) drop-shadow(0 0 3px #ff7a00)}' +
    '.b5-t{position:absolute;transform:translateY(-50%);font:900 clamp(10px,1.35vw,18px)/1 system-ui,sans-serif;color:#7a3e00;background:#ffe6a8;border-radius:8px;padding:2px 5px}' +
    '.b5-sum{position:absolute;left:16.5%;bottom:.5%;font:900 clamp(13px,2vw,26px)/1 system-ui,sans-serif;color:#fff;background:rgba(80,40,10,.82);border-radius:10px;padding:5px 10px}' +
    '.b5-pile{position:absolute;right:.5%;top:6%;width:12.5%;background:none;border:0;padding:0;cursor:pointer}.b5-pile img{width:100%;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))}' +
    '.b5-pile span{display:block;font:800 clamp(10px,1.2vw,15px)/1.1 system-ui,sans-serif;color:#fff;text-shadow:0 0 3px #000,0 0 2px #000;text-align:center}' +
    '.b5-rb{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}.b5-rb button{min-width:46px;font:800 20px system-ui,sans-serif;padding:8px 10px;border-radius:12px;border:2px solid #c9a46a;background:#fff8e8;cursor:pointer}' +
    '.b5-rb button.on{background:#2d6cdf;color:#fff;border-color:#2d6cdf}.b5-rb button.no{background:#ffe1c4}.b5-rb button.yes{background:#d6f5d6}' +
    '.b5-found{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0;min-height:30px}.b5-found span{font:800 18px system-ui,sans-serif;padding:4px 10px;border-radius:10px;background:#d6f5d6;color:#145214}' +
    '.b5-yn{display:flex;gap:10px;justify-content:center;margin:10px 0}.b5-yn button{font:800 20px system-ui,sans-serif;padding:10px 18px;border-radius:14px;border:2px solid #c9a46a;background:#fff;cursor:pointer}';
    document.head.appendChild(s); };
  var X0 = 15.5, W = 70, Y0 = 6.5, H = 82, ASP = 0.5627;   /* the sheet's parchment (L45-BAKE), in % of the scene; 1% of height = ASP % of width */
  var tray = function (o) {
    var host = $('#pvspots'); if (!host) return; css();
    var h = '<div class="b5-tray"></div>', n = o.n, r = o.r || 0;
    if (o.per) {   /* rows of `per` for multiples, with the total at each row's end */
      var w = Math.min(W * 0.8 / o.per, H * ASP / Math.max(o.rows || 1, 6)) * 0.9, hh = w / ASP;
      for (var i = 0; i < (o.rows || 0); i++) { for (var j = 0; j < o.per; j++) h += '<img class="b5-r" src="' + ROLL + '" alt="" style="width:' + w + '%;left:' + (X0 + 2 + w * (j + .5)) + '%;top:' + (Y0 + 1 + hh * (i + .5)) + '%">';
        h += '<span class="b5-t" style="left:' + (X0 + 3 + w * o.per) + '%;top:' + (Y0 + 1 + hh * (i + .5)) + '%">' + o.per * (i + 1) + '</span>'; }
      if (o.pile) h += '<button class="b5-pile" id="b5pile" aria-label="put a row of ' + o.per + '"><img src="' + PILE + '" alt=""><span>Tap: a row of ' + o.per + '</span></button>';
    } else if (!r) {   /* not in rows yet: the pile of n rolls */
      h += '<div class="b5-sum" style="left:40%;top:52%;bottom:auto">' + n + ' rolls</div><img src="' + PILE + '" alt="" style="position:absolute;left:30%;top:36%;width:14%"><img src="' + PILE + '" alt="" style="position:absolute;left:54%;top:40%;width:13%">';
    } else {
      var c = Math.floor(n / r), lo = n - r * c, span = c + (lo ? 1.6 : 0), w2 = Math.min(W / span, H * ASP / r) * 0.9, h2 = w2 / ASP,
        left0 = X0 + (W - w2 * span) / 2, top0 = Y0 + (H - h2 * r) / 2;
      for (var a = 0; a < r; a++) for (var b = 0; b < c; b++) h += '<img class="b5-r" src="' + ROLL + '" alt="" style="width:' + w2 + '%;left:' + (left0 + w2 * (b + .5)) + '%;top:' + (top0 + h2 * (a + .5)) + '%">';
      for (var k = 0; k < lo; k++) h += '<img class="b5-r lo" src="' + ROLL + '" alt="" style="width:' + w2 + '%;left:' + (left0 + w2 * (c + 1.1)) + '%;top:' + (top0 + h2 * (k + .5)) + '%">';
    }
    if (o.sum) h += '<div class="b5-sum">' + o.sum + '</div>';
    host.innerHTML = h; if ($('#pvsc')) $('#pvsc').classList.add('asking');
  };
  var says = function (n, r) { var c = Math.floor(n / r), lo = n % r; return r + (r === 1 ? ' row of ' : ' rows of ') + c + (lo ? ', ' + lo + ' left over' : '') + '.'; };

  /* THE ACT on the tray.
     ask 'pairs': he tries row counts; each even one adds its pair; he taps "I have them all". Right = every pair found.
     ask 'factor': is k a factor of n? he puts the rolls in k rows, says how many are left over (a wrong count is the miss), then taps Yes or No.
     ask 'prime': he tries rows, then taps Prime or Composite.
     ask 'mult': is m a multiple of k? he puts rows of k (totals show), then taps Yes or No. */
  var act = function (o) {
    var n = o.n, it = { kind: 'scene', act: true, drawn: 1, say: o.say, show: o.show, short: o.short, why: o.why, pay: o.pay, n: o.ans };
    it.draw = function (sc, head, finish, quiet) {
      var tried = {}, found = {}, r = 0, rows = 0, maxR = Math.min(o.maxR || 12, n);
      (o.start || []).forEach(function (q) { tried[q] = 1; if (n % q === 0) found[Math.min(q, n / q)] = 1; });
      var btns = o.ask === 'factor' ? [o.k] : o.ask === 'mult' ? [] : (function () { var a = []; for (var i = 1; i <= maxR; i++) a.push(i); return a; })();
      var yn = o.ask === 'pairs' ? [['all', 'I have them all']] : o.ask === 'prime' ? [['Prime', 'Prime'], ['Composite', 'Composite']] : [['Yes', 'Yes'], ['No', 'No']];
      PV.show(sc, head + STAGE.say(it.say) + (o.show || '') + (btns.length ? '<p class="hline">' + (o.ask === 'factor' ? 'Put them in rows:' : 'How many rows?') + '</p><div class="b5-rb" id="b5rb"></div>' : '') +
        (o.ask === 'pairs' ? '<div class="b5-found" id="b5f"></div>' : '') + '<div class="runline" id="rl"></div>' + (o.ask === 'factor' ? '<div id="b5lw" hidden><p class="hline">How many are left over?</p><div class="b5-rb" id="b5lo"></div></div>' : '') + '<div class="b5-yn" id="b5yn" hidden></div>');
      var draw = function () {
        if (o.ask === 'mult') tray({ per: o.k, rows: rows, pile: o.k * rows < o.m + o.k && rows < 12 });
        else tray({ n: n, r: r });
        if ($('#b5rb')) $('#b5rb').innerHTML = btns.map(function (b) { return '<button data-rw="' + b + '" class="' + (b === r ? 'on' : tried[b] ? (n % b ? 'no' : 'yes') : '') + '">' + b + '</button>'; }).join('');
        if ($('#b5f')) $('#b5f').innerHTML = Object.keys(found).map(Number).sort(function (a, b) { return a - b; }).map(function (a) { return '<span>' + a + ' × ' + n / a + '</span>'; }).join('');
        $('#rl').innerHTML = o.ask === 'mult' ? (rows ? 'Rows of ' + o.k + ': ' + o.k * rows + '.' : 'Tap the rolls to put a row of ' + o.k + '.') : o.ask === 'factor' ? (r ? r + ' rows of ' + Math.floor(n / r) + '.' : '') : r ? says(n, r) : '';
        $$('#b5rb button').forEach(function (b) { b.onclick = function () { r = +b.dataset.rw; tried[r] = 1; if (n % r === 0) found[Math.min(r, n / r)] = 1;
          STAGE.tone([[n % r ? 330 : 620, .06, .1, 'triangle']]); draw(); open(); }; });
        var pl = $('#b5pile'); if (pl) pl.onclick = function () { rows++; STAGE.tone([[480 + rows * 30, .05, .08, 'triangle']]); draw(); open(); };
      };
      var lo = false;   /* factor (re-review fix 2): he says how many are left over before Yes or No, so Yes or No is his conclusion */
      var open = function () { if (o.ask === 'factor' && r && !lo) { if (!$('#b5lw').hidden) return; $('#b5lw').hidden = false;
          var outs = []; for (var q = 0; q < o.k; q++) outs.push(q);
          $('#b5lo').innerHTML = outs.map(function (q) { return '<button data-lo="' + q + '">' + q + '</button>'; }).join('');
          $$('#b5lo button').forEach(function (b) { b.onclick = function () { $$('#b5lo button').forEach(function (x) { x.style.pointerEvents = 'none'; });
            if (+b.dataset.lo !== n % o.k) { $$('#b5rb button').forEach(function (x) { x.style.pointerEvents = 'none'; }); finish(false, 'left ' + b.dataset.lo, b, it.why); return; }
            b.classList.add('yes'); lo = true; STAGE.tone([[620, .06, .1, 'triangle']]); open(); }; }); return; }
        var ok = o.ask === 'mult' ? rows * o.k >= o.m : o.ask === 'pairs' || o.ask === 'prime' ? Object.keys(tried).length >= 2 : Object.keys(tried).length >= 1;   /* prime: two tries first (review fix 9) */
        if (!ok || !$('#b5yn').hidden) return; $('#b5yn').hidden = false;
        $('#b5yn').innerHTML = yn.map(function (y) { return '<button data-yn="' + y[0] + '">' + y[1] + '</button>'; }).join('');
        $$('#b5yn button').forEach(function (b) { b.onclick = function () { $$('#b5yn button, #b5rb button, #b5pile').forEach(function (x) { x.style.pointerEvents = 'none'; });
          var v = b.dataset.yn, good = o.ask === 'pairs' ? pairs(n).every(function (p) { return found[p[0]]; }) : v === o.ans;
          finish(good, o.ask === 'pairs' ? Object.keys(found).join(',') : v, b, it.why); }; }); };
      draw(); open();
    };
    it.auto = function (wrong) {
      var tap = function (k) { var b = $('[data-rw="' + k + '"]'); if (b) b.click(); };
      if (o.ask === 'mult') { var need = Math.ceil(o.m / o.k); for (var i = 0; i < need; i++) $('#b5pile').click(); }
      else if (o.ask === 'factor') { tap(o.k); var lb = $('[data-lo="' + (n % o.k) + '"]'); if (lb) lb.click(); }
      else if (o.ask === 'pairs') { if (wrong) tap(2 + (n % 2)); else pairs(n).forEach(function (p) { tap(p[0]); }); if (!$('[data-yn]')) tap(n % 5 ? 5 : 7); }
      else { tap(2); tap(3); }
      var pick = o.ask === 'pairs' ? 'all' : wrong ? { Yes: 'No', No: 'Yes', Prime: 'Composite', Composite: 'Prime' }[o.ans] : o.ans;
      $('[data-yn="' + pick + '"]').click();
    };
    return it;
  };
  var I = {
    pairs: function (n) { n = n || PV.pick([12, 16, 18, 20, 24, 30, 36]); return act({ ask: 'pairs', n: n, ans: plist(n), say: 'Put ' + n + ' rolls in equal rows. Find every way.', short: 'Every factor pair of ' + n, pay: 'Every way!',
      why: 'The factor pairs of ' + n + ': <b>' + plist(n) + '</b>.' }); },
    factor: function () { var n = PV.pick([24, 28, 30, 32, 36, 40, 42, 45, 48]), k = R(3, 9); var yes = n % k === 0;
      return act({ ask: 'factor', n: n, k: k, ans: yes ? 'Yes' : 'No', say: 'Is ' + k + ' a factor of ' + n + '?', show: B(n + ' rolls in ' + k + ' rows'), short: 'Is ' + k + ' a factor of ' + n + '?', pay: yes ? n + ' ÷ ' + k + ' = ' + n / k + '!' : 'Not even rows!',
        why: yes ? n + ' rolls make ' + k + ' rows of ' + n / k + ', none left over. <b>Yes</b>.' : n + ' rolls in ' + k + ' rows leave ' + n % k + ' over. <b>No</b>.' }); },
    prime: function (p) { var n = p === undefined ? (R(0, 1) ? PV.pick(PR) : PV.pick(CO)) : p, pr = isPrime(n);
      return act({ ask: 'prime', n: n, ans: pr ? 'Prime' : 'Composite', maxR: 9, say: n + ' rolls. Prime or composite?', short: 'Is ' + n + ' prime or composite?', pay: pr ? 'Only 1 × ' + n + '!' : 'More than 1 way!',
        why: pr ? 'Only 1 × ' + n + ' works. <b>' + n + ' is prime</b>.' : n + ' makes ' + plist(n) + '. <b>' + n + ' is composite</b>.' }); },
    mult: function () { var k = R(3, 9), m = k * R(3, 8) + (R(0, 1) ? 0 : R(1, k - 1)), yes = m % k === 0;
      return act({ ask: 'mult', n: m, m: m, k: k, ans: yes ? 'Yes' : 'No', say: 'Is ' + m + ' a multiple of ' + k + '?', show: '<p class="hline">Do rows of ' + k + ' reach exactly ' + m + '?</p>', short: 'Is ' + m + ' a multiple of ' + k + '?', pay: yes ? 'Yes, ' + m + '!' : 'No, ' + m + ' is not there!',
        why: 'Count by ' + k + ': ' + (function () { var a = []; for (var v = k; v <= m + k - 1; v += k) a.push(v); return a.join(', '); })() + '. ' + (yes ? '<b>Yes</b>, ' + m + ' is there.' : '<b>No</b>, it skips ' + m + '.') }); },
    eli: function () { return act({ ask: 'pairs', n: 24, start: [2, 3, 4], ans: plist(24), say: '24 rolls. Eli found 3 ways. Find the way he missed.', short: 'The pair Eli missed for 24', pay: 'You found it!',
      why: 'Eli forgot <b>1 × 24</b>: 1 row of 24 always works. All of them: ' + plist(24) + '.' }); }
  };

  /* "Watch me" on the tray: each step sets the rows and says one short line */
  var watch = function (sc, title, base, steps) {
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<ol class="demo" id="dmo"></ol>');
    var k = 0, step = function () {
      if (k >= steps.length) { PV.next('Your turn! I will help', function () { PV.go(); }); return; }
      var s = steps[k++], o = {}; for (var p in base) o[p] = base[p]; for (var q in s) o[q] = s[q];
      $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); STAGE.tone([[560, .05, .08, 'triangle']]); tray(o); setTimeout(step, 1500); };
    $('#nav').innerHTML = ''; tray(base); setTimeout(step, 500);
  };

  var LEVELS = [
    { name: 'Every way', n: 2, gen: function (k) { return k ? I.factor() : I.pairs(PV.pick([16, 18, 20])); } },
    { name: 'Prime or composite', n: 2, gen: function () { return I.prime(); } },
    { name: 'Multiples', n: 2, gen: function (k) { return k ? I.pairs(PV.pick([24, 36])) : I.mult(); } }
  ];
  var checkSet = function () { var p1 = I.prime(), p2; do { p2 = I.prime(); } while (p2.short === p1.short); return [I.pairs(PV.pick([12, 18, 30])), I.factor(), p1, I.mult(), p2, I.eli()]; };   /* never the reteach's 16 or 20 first; two different primes (review fix 6) */
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: <em>factor pairs</em>, <em>multiples</em>, <em>prime</em> or <em>composite</em>.') + '<p class="hline">Tzvi Hirsch sets rolls in equal rows.</p>');
    tray({ n: 12, r: 3 }); PV.next('Let\'s start');
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) { var a = R(3, 6), b = R(4, 8);
    PV.ask(sc, { kind: 'pad', n: a * b, say: 'Warm-up. What is ' + a + ' × ' + b + '?', show: B(a + ' × ' + b + ' = ?'), short: a + ' × ' + b, why: a + ' × ' + b + ' = <b>' + a * b + '</b>.' }, 'learn', PV.go); } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: factor pairs', run: function (sc) {
    watch(sc, 'Watch me put <em>12 rolls</em> in equal rows.', { n: 12 }, [
      { r: 1, line: '1 row of 12. So 1 × 12.' }, { r: 2, line: '2 rows of 6. So 2 × 6.' }, { r: 3, line: '3 rows of 4. So 3 × 4.' },
      { r: 5, line: '5 rows? 2 are left over. 5 rows do not work.' },
      { r: 4, line: '4 rows of 3. That is 3 × 4 again. I have them all.', sum: '1 × 12, 2 × 6, 3 × 4' },
      { r: 4, line: 'These are the <b>factor pairs</b> of 12.', sum: '1 × 12, 2 × 6, 3 × 4' },
      { r: 4, line: '1, 2, 3, 4, 6, 12 are its <b>factors</b>.', sum: 'factors: 1, 2, 3, 4, 6, 12' }]);
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Try 1 row, 2 rows, 3 rows, and on.', false]; PV.ask(sc, I.pairs(PV.pick([16, 18, 20])), 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: prime', run: function (sc) {
    watch(sc, 'Watch me try <em>7 rolls</em>.', { n: 7 }, [
      { r: 2, line: '2 rows? 1 left over.' }, { r: 3, line: '3 rows? 1 left over.' }, { r: 1, line: 'Only 1 way works: 1 × 7.' },
      { r: 1, line: 'Only 1 way: 7 is <b>prime</b>.', sum: '7 is prime' }, { n: 12, r: 3, line: '12 has more ways. 12 is <b>composite</b>.', sum: '12 is composite' }]);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Try 2 rows, then 3 rows.', false]; PV.ask(sc, I.prime(PV.pick([15, 21, 13, 17])), 'learn', PV.go); } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Watch me: multiples', run: function (sc) {
    watch(sc, 'Is <em>28</em> a <em>multiple</em> of 4?', { per: 4 }, [
      { rows: 3, line: 'Rows of 4: 4, 8, 12.' }, { rows: 7, line: '16, 20, 24, 28.' }, { rows: 7, line: '28 is there. <b>Yes</b>: 28 is a multiple of 4.', sum: '4 × 7 = 28' }]);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Put rows until you reach it or pass it.', false]; PV.ask(sc, I.mult(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'I can find every <em>factor pair</em>!', pic: END.pic, alt: END.alt, title: 'Rolls in equal rows', home: 'Find every way to put 12 cups in equal rows on the table.' }, box);

  /* TEACH IT AGAIN, ANOTHER WAY: with the times facts, in order, until the two numbers meet */
  var reteach = function (sc, back) {
    PV.show(sc, STAGE.say('Let\'s see it <em>another way</em>: with times facts.') + '<ol class="demo" id="dmo"></ol>');
    var steps = [{ line: '18 rolls. Start with 1: 1 × 18.', r: 1 }, { line: '2? 2 × 9 = 18. Yes.', r: 2 }, { line: '3? 3 × 6 = 18. Yes.', r: 3 },
      { line: '4? 4 × 4 = 16, 4 × 5 = 20. No 18. Not 4.', r: 4 }, { line: '5? 5 × 3 = 15, 5 × 4 = 20. Not 5.', r: 5 },
      { line: '6? We have 3 × 6 already. The numbers met. Done!', r: 3, sum: '1 × 18, 2 × 9, 3 × 6' }], k = 0;
    var one = function () { var s = steps[k++]; $('#dmo').insertAdjacentHTML('beforeend', '<li>' + s.line + '</li>'); STAGE.speak(s.line); tray({ n: 18, r: s.r, sum: s.sum });
      if (k < steps.length) PV.next('Next', one); else PV.next('Try again', function () { PV.ask(sc, I.pairs(PV.pick([16, 20])), 'learn', function () { back(); }); }); };
    one();
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-fact5', skill: 'I can find factor pairs and multiples, and tell prime from composite.', builds: 'Facts to 12, and dividing with a remainder', game: { game: 'sky-bridges', skill: 'MATH.OPS.L05.11', lv: 'FP' }, grower: { label: 'Rolls in rows', slots: 40 }, screens: S }); });
})();
