/* v2/app/g6-math/gcf7.js: Level 6 Math, primes, the GCF and the LCM (MATH.NUM.L07.02 on the map; 6.NS.B.4).
   I can find the GCF and LCM of two numbers. Builds on g4-math fact5 (factor pairs) and g6-math prop7 (share the ×).
   Story: packing for the Chanukah sefarim sale: the biggest equal bags with nothing left over (the GCF), and packs that come out even (the LCM).
   Kinds: findall (tap every prime, tap every shared factor), pad, pick. Mistakes met head-on: 1 is not prime; the biggest equal bag is the GCF, not the LCM.
   Big moment: a factor tree for 60, grown one split at a time, then the bags it packs. */
(function () {
  var R = PV.rnd, B = G4.big, shuf = G4.shuf, mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };   /* shuf mixes a pick's choices; mix an array */
  var PIC = { scene: '/pics/lang-use7-rain-hall.webp', alt: 'Boys set up chairs at a yeshiva Chanukah sefarim sale, with tables of sefarim and a lit menorah',
    avrumi: '/pics/core-c45-cast-avrumi.webp', binyamin: '/pics/core-c45-cast-binyamin.webp', yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp' };
  var isP = function (n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  var facs = function (n) { var o = []; for (var d = 1; d <= n; d++) if (n % d === 0) o.push(d); return o; };
  var pf = function (n) { var o = [], d = 2; while (n > 1) { if (n % d === 0) { o.push(d); n /= d; } else d++; } return o; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var lcm = function (a, b) { return a / gcd(a, b) * b; };
  var mults = function (n, k) { return Array.from({ length: k }, function (_, i) { return n * (i + 1); }); };
  var PAIRS = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7], [2, 7]];
  var gpair = function () { for (;;) { var g = R(2, 9), p = PAIRS[R(0, PAIRS.length - 1)], a = g * p[0], b = g * p[1]; if (b <= 60) return [a, b, g]; } };
  var I = {
    /* tap every prime (1 is in the pool now and then: it is not prime) */
    primes: function () { var ps = mix([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]).slice(0, R(2, 3)), cs = mix([1, 4, 6, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51]).slice(0, 6 - ps.length), cards = mix(ps.concat(cs));
      return { kind: 'findall', cards: cards.map(String), find: ps.map(String), say: 'Tap every prime number.', short: 'primes in ' + cards.join(', '),
        why: 'A prime has only two factors: 1 and itself. Prime: <b>' + ps.sort(function (x, y) { return x - y; }).join(', ') + '</b>.' + (cs.indexOf(1) >= 0 ? ' 1 is not prime: it has one factor.' : '') }; },
    /* one split of a factor tree */
    split: function () { var a = R(2, 9), b = R(2, 9), n = a * b;
      return { kind: 'pad', n: b, max: 2, say: 'Split ' + n + ' into a pair.', show: B(n + ' = ' + a + ' × <span style="color:#e0452b">?</span>'), short: n + ' = ' + a + ' × ?', why: a + ' × <b>' + b + '</b> = ' + n + '.' }; },
    /* the number as primes only */
    pfac: function () { var n = [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 50, 54, 56, 60, 63, 72][R(0, 15)], f = pf(n), right = f.join(' × ');
      var d = facs(n).filter(function (x) { return x > 1 && x < n && (!isP(x) || !isP(n / x)); })[0], pair = d + ' × ' + n / d;
      var g = f.slice(); g[g.length - 1] = [2, 3, 5, 7, 11, 13][[2, 3, 5, 7, 11].indexOf(g[g.length - 1]) + 1]; var wrong = g.join(' × ');
      return shuf({ kind: 'pick', say: 'Which is ' + n + ' as primes only?', show: B(n), opts: [right, pair, wrong], right: 0, n: right, short: n + ' as primes',
        why: right + ' = ' + n + ', and every factor is prime. (' + pair + ' has a number that splits more. ' + wrong + ' = ' + g.reduce(function (x, y) { return x * y; }, 1) + '.)' }); },
    /* tap every factor both numbers share */
    common: function () { var p = gpair(), fa = facs(p[0]), fb = facs(p[1]), all = fa.concat(fb.filter(function (x) { return fa.indexOf(x) < 0; })).sort(function (x, y) { return x - y; }),
        both = fa.filter(function (x) { return fb.indexOf(x) >= 0; });
      return { kind: 'findall', cards: all.map(String), find: both.map(String), say: 'Tap every factor of both ' + p[0] + ' and ' + p[1] + '.', short: 'common factors of ' + p[0] + ' and ' + p[1],
        why: p[0] + ': ' + fa.join(', ') + '. ' + p[1] + ': ' + fb.join(', ') + '. Both: <b>' + both.join(', ') + '</b>.' }; },
    gcf: function () { var p = gpair();
      return { kind: 'pad', n: p[2], max: 2, say: 'What is the GCF of ' + p[0] + ' and ' + p[1] + '?', show: B('GCF of ' + p[0] + ' and ' + p[1] + ' = <span style="color:#e0452b">?</span>'), short: 'GCF ' + p[0] + ', ' + p[1],
        why: 'The biggest factor they share: <b>' + p[2] + '</b>. ' + p[0] + ' = ' + p[2] + ' × ' + p[0] / p[2] + '. ' + p[1] + ' = ' + p[2] + ' × ' + p[1] / p[2] + '.' }; },
    lcm: function () { for (;;) { var a = R(2, 12), b = R(2, 12); if (a === b || a % b === 0 || b % a === 0) continue; var l = lcm(a, b); if (l > 72) continue; var big = Math.max(a, b), sm = Math.min(a, b);
      return { kind: 'pad', n: l, max: 3, say: 'What is the LCM of ' + a + ' and ' + b + '?', show: B('LCM of ' + a + ' and ' + b + ' = <span style="color:#e0452b">?</span>'), short: 'LCM ' + a + ', ' + b,
        why: 'Count by ' + big + 's: ' + mults(big, l / big).join(', ') + '. The first one ' + sm + ' goes into: <b>' + l + '</b>.' }; } },
    /* a story: does it need the GCF or the LCM? */
    which: function () { var k = R(0, 2);
      if (k === 2) { var r = R(3, 9), c = R(4, 12); return shuf({ kind: 'pick', say: 'Which one do you need?', show: '<div class="tstory">' + r + ' rows of chairs. ' + c + ' chairs in every row. How many chairs in all?</div>',
        opts: ['Multiply them', 'The GCF', 'The LCM'], right: 0, n: 'multiply', short: 'chairs ' + r + ', ' + c, why: 'Equal rows: just multiply. ' + r + ' × ' + c + ' = <b>' + r * c + '</b>. No GCF or LCM needed.' }); }
      if (k === 0) { var p = gpair(); return shuf({ kind: 'pick', say: 'Which one do you need?', show: '<div class="tstory">' + p[0] + ' donuts and ' + p[1] + ' latkes. Make the most bags. Every bag the same. Nothing left over.</div>',
        opts: ['The GCF', 'The LCM', 'Multiply them'], right: 0, n: 'GCF', short: 'bags ' + p[0] + ', ' + p[1], why: 'Split both into the same groups: a factor of both. The most bags: the <b>GCF</b>, ' + p[2] + '.' }); }
      var a = [4, 6, 8][R(0, 2)], b = a === 6 ? [4, 8, 9][R(0, 2)] : [6, 10, 12].filter(function (x) { return x % a; })[0];
      return shuf({ kind: 'pick', say: 'Which one do you need?', show: '<div class="tstory">Plates come in packs of ' + a + '. Cups come in packs of ' + b + '. Buy the fewest so the plates and cups come out even.</div>',
        opts: ['The LCM', 'The GCF', 'Multiply them'], right: 0, n: 'LCM', short: 'packs ' + a + ', ' + b, why: 'Count up both packs until they meet: a multiple of both. The fewest: the <b>LCM</b>, ' + lcm(a, b) + '.' }); }
  };
  /* ---- THE PACKING BOARD ON THE PICTURE (M678-S1 2026-12-22, check S1). Three models he works on, on a board over the hall's windows
     (on a phone the board covers the picture, so every button is big enough for a finger):
     TREE: he grows the factor tree: tap a prime that goes into the number at the end of the branch; it splits; stop when every end is prime.
     BAGS: the GCF is the most equal bags. He taps how many bags; the board shows what goes in each bag, or what is left over.
     PACKS: the LCM is where two counts meet. He hops packs of plates and packs of cups on two lines until they land on the same number. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };
  var BOARD = [40, 3, 97, 72], boxes = function () { BOARD = window.innerWidth < 700 ? [2, 3, 98, 97] : [40, 3, 97, 72]; };
  var onPic = function (inner) { var el = $1('#pvspots'); if (!el) return false; el.innerHTML = '<div style="position:absolute;left:' + BOARD[0] + '%;top:' + BOARD[1] + '%;width:' + (BOARD[2] - BOARD[0]) + '%;height:' + (BOARD[3] - BOARD[1]) + '%;background:rgba(255,250,240,.95);border:3px solid #7a5a2a;border-radius:8px;box-shadow:0 4px 12px rgba(40,25,5,.45)">' + inner + '</div>'; if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); return true; };
  var tap = function (q) { var e = $1(q); if (e) e.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  var TN = [12, 18, 20, 28, 30, 36, 42, 45, 50, 60, 63, 70, 84, 90];
  var ftree = function (n, say) {
    var it = { kind: 'ftree', act: true, drawn: 1, n: pf(n).join(' × '), say: say || ('Grow the factor tree for ' + n + '.'), short: 'tree for ' + n,
      why: 'Split until every end is prime: ' + n + ' = <b>' + pf(n).join(' × ') + '</b>.', pay: n + ' = ' + pf(n).join(' × ') + '!' };
    it.draw = function (sc, head, finish) { var rest = [n], ps = []; boxes();
      PV.show(sc, head + STAGE.say(it.say) + '<div class="runline" id="rl"></div><div class="hopbtns">' + [2, 3, 5, 7].map(function (p) { return '<button class="trade" data-fp="' + p + '">' + p + '</button>'; }).join('') + '<button class="trade brk" id="fun">Undo</button><button class="trade" id="hck">Check</button></div>');
      var show = function () { var h = '<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="a factor tree for ' + n + '">';
        rest.forEach(function (v, j) { var x = 80 + j * 62, y = 34 + j * 58, last = j === rest.length - 1;
          if (j) { h += '<line x1="' + (x - 62) + '" y1="' + (y - 44) + '" x2="' + x + '" y2="' + (y - 14) + '" stroke="#7a5a2a" stroke-width="3"/><line x1="' + (x - 62) + '" y1="' + (y - 44) + '" x2="' + (x - 100) + '" y2="' + (y - 14) + '" stroke="#7a5a2a" stroke-width="3"/>';
            h += '<circle cx="' + (x - 100) + '" cy="' + y + '" r="19" fill="#2e7a3c"/><text x="' + (x - 100) + '" y="' + (y + 7) + '" font-size="21" font-weight="800" text-anchor="middle" fill="#fff">' + ps[j - 1] + '</text>'; }
          var pr = isP(v); h += '<rect x="' + (x - 26) + '" y="' + (y - 19) + '" width="52" height="38" rx="9" fill="' + (last ? (pr ? '#2e7a3c' : '#f2c14e') : '#fffaf0') + '" stroke="#3a2510" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 8) + '" font-size="22" font-weight="800" text-anchor="middle" fill="' + (last && pr ? '#fff' : '#3a2510') + '">' + v + '</text>'; });
        onPic(h + '</svg>'); var v = rest[rest.length - 1];
        $1('#rl').innerHTML = isP(v) ? 'Every end is prime: <b>' + ps.concat([v]).join(' × ') + '</b>' : 'Which prime goes into <b>' + v + '</b>?'; };
      $$1('[data-fp]').forEach(function (b) { b.onclick = function () { var p = +b.dataset.fp, v = rest[rest.length - 1];
        if (isP(v)) { PV.info(v + ' is prime. It does not split.'); return; } if (v % p) { PV.info(p + ' does not go into ' + v + '.'); return; }
        ps.push(p); rest.push(v / p); STAGE.tone([[480 + rest.length * 60, .05, .1, 'triangle']]); show(); }; });
      $1('#fun').onclick = function () { if (ps.length) { ps.pop(); rest.pop(); } show(); };
      $1('#hck').onclick = function () { var v = rest[rest.length - 1]; finish(isP(v), ps.concat([v]).join(' × '), $1('#hck'), (isP(v) ? '' : v + ' is not prime yet. Split it. ') + it.why); };
      show(); };
    it.auto = function (wrong) { var v = n, f = pf(n), k = wrong ? f.length - 2 : f.length - 1; for (var i = 0; i < k; i++) tap('[data-fp="' + f[i] + '"]'); $1('#hck').click(); };
    return it; };
  var bags = function (a, b, g, say) {
    var it = { kind: 'bags', act: true, drawn: 1, n: g, say: say || ('Make the most bags. Nothing left over.'), show: '<div class="tstory">' + a + ' donuts and ' + b + ' latkes.</div>', short: 'bags ' + a + ', ' + b,
      why: g + ' goes into both ' + a + ' and ' + b + ', and no bigger number does. <b>' + g + '</b> bags: ' + a / g + ' donuts and ' + b / g + ' latkes in each. ' + g + ' is the GCF.', pay: g + ' bags!' };
    it.draw = function (sc, head, finish) { var k = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hck">Check</button></div>');
      var show = function () { var h = '<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="12 paper bags">';
        h += '<text x="180" y="26" font-size="17" font-weight="800" text-anchor="middle" fill="#3a2510">Tap how many bags</text>';
        for (var i = 1; i <= 12; i++) { var x = 12 + ((i - 1) % 6) * 57, y = 42 + Math.floor((i - 1) / 6) * 124, on = i <= k, ok = k && a % k === 0 && b % k === 0;
          h += '<g data-bg="' + i + '" style="cursor:pointer"><path d="M' + (x + 4) + ' ' + (y + 18) + ' L' + (x + 48) + ' ' + (y + 18) + ' L' + (x + 44) + ' ' + (y + 108) + ' L' + (x + 8) + ' ' + (y + 108) + ' Z" fill="' + (on ? (ok ? '#d9b27c' : '#e9cfa6') : '#f6ecdc') + '" stroke="' + (on ? '#7a5a2a' : '#c9b48e') + '" stroke-width="2.5"/>' +
            '<text x="' + (x + 26) + '" y="' + (y + 12) + '" font-size="14" font-weight="800" text-anchor="middle" fill="#7a5a2a">' + i + '</text>' +
            (on && ok ? '<circle cx="' + (x + 15) + '" cy="' + (y + 50) + '" r="7" fill="none" stroke="#a0522d" stroke-width="5"/><text x="' + (x + 36) + '" y="' + (y + 56) + '" font-size="16" font-weight="800" text-anchor="middle" fill="#7a3d12">' + a / k + '</text><ellipse cx="' + (x + 15) + '" cy="' + (y + 78) + '" rx="10" ry="6" fill="#d9a441" stroke="#8a5a1a" stroke-width="1.5"/><text x="' + (x + 36) + '" y="' + (y + 84) + '" font-size="16" font-weight="800" text-anchor="middle" fill="#7a5a1a">' + b / k + '</text>' : '') + '</g>'; }
        onPic(h + '</svg>');
        var la = k ? a % k : 0, lb = k ? b % k : 0;
        $1('#rl').innerHTML = !k ? 'Tap a bag number.' : (la || lb) ? k + ' bags: ' + [la ? la + ' donut' + (la > 1 ? 's' : '') : '', lb ? lb + ' latke' + (lb > 1 ? 's' : '') : ''].filter(Boolean).join(' and ') + ' left over.' : k + ' bags: ' + a / k + ' donuts and ' + b / k + ' latkes in each.';
        $$1('[data-bg]').forEach(function (q) { q.onclick = function () { k = +q.dataset.bg; STAGE.tone([[440 + k * 30, .05, .08, 'triangle']]); show(); }; }); };
      $1('#hck').onclick = function () { if (!k) { PV.info('Tap a bag number first.'); return; } finish(k === g, k + ' bags', $1('#hck'), (k < g && a % k === 0 && b % k === 0 ? k + ' bags work, but you can make more. ' : '') + it.why); };
      show(); };
    it.auto = function (wrong) { tap('[data-bg="' + (wrong ? (g > 2 ? g - 1 : g + 1) : g) + '"]'); $1('#hck').click(); };
    return it; };
  var packs = function (a, b, say) {
    var l = lcm(a, b), top = l + Math.max(a, b), it = { kind: 'packs', act: true, drawn: 1, n: l, say: say || ('Hop both until they meet.'), show: '<div class="tstory">Plates come in packs of ' + a + '. Cups come in packs of ' + b + '.</div>', short: 'LCM ' + a + ', ' + b,
      why: 'Plates: ' + mults(a, l / a).join(', ') + '. Cups: ' + mults(b, l / b).join(', ') + '. They first meet at <b>' + l + '</b>. ' + l + ' is the LCM.', pay: l + ' of each!' };
    it.draw = function (sc, head, finish) { var p = 0, c = 0; boxes();
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="runline" id="rl"></div><div class="hopbtns"><button class="trade" id="hpa">+' + a + ' plates</button><button class="trade" id="hpb">+' + b + ' cups</button><button class="trade brk" id="hun">Start over</button><button class="trade" id="hck">Check</button></div>');
      var X = function (v) { return 18 + v * 324 / top; };
      var line = function (y, step, at, col, name) { var h = '<text x="18" y="' + (y - 40) + '" font-size="17" font-weight="800" fill="' + col + '">' + name + '</text><line x1="18" y1="' + y + '" x2="342" y2="' + y + '" stroke="#3a2510" stroke-width="3"/>';
        for (var v = 0; v <= top; v += step) h += '<line x1="' + X(v) + '" y1="' + (y - 8) + '" x2="' + X(v) + '" y2="' + (y + 8) + '" stroke="#3a2510" stroke-width="2"/>' + (v <= at ? '<text x="' + X(v) + '" y="' + (y + 28) + '" font-size="14" font-weight="800" text-anchor="middle" fill="' + col + '">' + v + '</text>' : '');
        for (v = step; v <= at; v += step) h += '<path d="M' + X(v - step) + ' ' + (y - 3) + ' Q' + (X(v - step) + X(v)) / 2 + ' ' + (y - 36) + ' ' + X(v) + ' ' + (y - 3) + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
        return h + '<circle cx="' + X(at) + '" cy="' + y + '" r="7" fill="' + col + '"/>'; };
      var show = function () { onPic('<svg viewBox="0 0 360 300" style="width:100%;height:100%" role="img" aria-label="two number lines, packs of ' + a + ' and packs of ' + b + '">' + line(110, a, p, '#a0522d', 'Plates') + line(240, b, c, '#2c6aad', 'Cups') + (p && p === c ? '<line x1="' + X(p) + '" y1="110" x2="' + X(p) + '" y2="240" stroke="#2e7a3c" stroke-width="3" stroke-dasharray="6 5"/>' : '') + '</svg>');
        $1('#rl').innerHTML = !p && !c ? 'Hop the one that is behind.' : 'Plates <b>' + p + '</b> &nbsp; Cups <b>' + c + '</b>' + (p && p === c ? ' &nbsp; They meet!' : ''); };
      $1('#hpa').onclick = function () { if (p + a > top) { PV.info('That is past the end. Start over.'); return; } p += a; STAGE.tone([[520, .05, .08, 'triangle']]); show(); };
      $1('#hpb').onclick = function () { if (c + b > top) { PV.info('That is past the end. Start over.'); return; } c += b; STAGE.tone([[660, .05, .08, 'triangle']]); show(); };
      $1('#hun').onclick = function () { p = 0; c = 0; show(); };
      $1('#hck').onclick = function () { if (!p || p !== c) { PV.info('Hop until both land on the same number.'); return; } finish(p === l, p, $1('#hck'), it.why); };
      show(); };
    it.auto = function (wrong) { var p = 0, c = 0, n = 0; while ((p !== c || !p) && n++ < 40) { if (p <= c) { tap('#hpa'); p += a; } else { tap('#hpb'); c += b; } }
      if (wrong) { tap('#hpa'); } $1('#hck').click(); };
    return it; };
  I.tree = function () { return ftree(TN[R(0, TN.length - 1)]); };
  I.bags = function () { var p = gpair(); while (p[2] > 12) p = gpair(); return bags(p[0], p[1], p[2]); };
  I.packs = function () { for (;;) { var a = R(2, 12), b = R(2, 12); if (a === b || a % b === 0 || b % a === 0) continue; var l = lcm(a, b); if (l > 48) continue; return packs(a, b); } };
  var LEVELS = [
    { name: 'Level 1: primes and factor trees', n: 6, gen: function (k) { return [I.primes, I.tree, I.pfac, I.primes, I.tree, I.tree][k](); } },
    { name: 'Level 2: the GCF', n: 6, gen: function (k) { return [I.common, I.bags, I.gcf, I.common, I.bags, I.which][k](); } },
    { name: 'Level 3: the LCM', n: 6, gen: function (k) { return [I.packs, I.which, I.packs, I.bags, I.packs, I.packs][k](); } }
  ];
  var checkSet = function () { return [I.primes(), I.tree(), I.common(), I.bags(), I.packs(), I.which()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Packing bags', run: function (sc) {
    PV.show(sc, STAGE.say('Pack the <em>bags</em> for the sale!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>12 donuts. 18 latkes.</p><p>Every bag the same.</p><p>Nothing left over.</p><p>How many bags?</p></div></div>');
    PV.next('Let\'s pack');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Packing bags', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'What is the most bags?', show: B('12 donuts, 18 latkes'), opts: ['2 bags', '6 bags', '36 bags'], right: 1, n: '6 bags',
      why: '6 bags: each gets 2 donuts and 3 latkes. 6 is the biggest number that splits 12 and 18. (36 bags would need 36 of each.)', pay: '6 bags!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 8, max: 2, say: 'Warm-up! A factor pair.', show: B('7 × <span style="color:#e0452b">?</span> = 56'), short: '7 × ? = 56', why: '7 × <b>8</b> = 56.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    var it = { kind: 'mcol', a: 34, b: 6, n: 204, say: 'Warm-up! Multiply in columns.', short: '34 × 6', why: '4 × 6 = 24: write 4, carry 2. 3 × 6 + 2 = 20. <b>204</b>.' }; PV.ask(sc, it, 'learn', PV.go);
  } });
  var steps = function (list) { return list.map(function (s) { return B(s); }); };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: prime numbers', run: function (sc) {
    G4.worked(sc, 'A <em>prime</em> has just two factors.', steps(['7 = 1 × 7', '9 = 1 × 9 = 3 × 3', '1 = 1 × 1']),
      ['7: only 1 and 7. Prime.', '9: also 3 × 3. Not prime.', '1 has one factor. Not prime.'], 'Prime: only 1 and itself.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: a factor tree', run: function (sc) {
    G4.worked(sc, 'A <em>factor tree</em> splits to primes.', steps(['24', '4 × 6', '2 × 2 × 2 × 3']),
      ['Split 24: 4 × 6.', 'Split 4: 2 × 2. Split 6: 2 × 3.', 'Every end is prime. Stop.'], '24 = 2 × 2 × 2 × 3.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: the GCF', run: function (sc) {
    G4.worked(sc, 'The <em>GCF</em>: the biggest shared factor.', steps(['12: 1, 2, 3, 4, 6, 12', '18: 1, 2, 3, 6, 9, 18', 'Both: 1, 2, 3, 6', 'GCF = 6']),
      ['List the factors of 12.', 'List the factors of 18.', 'Find the ones in both.', 'The biggest is 6.'], 'Equal groups, nothing left: the GCF.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: the GCF from primes', run: function (sc) {
    G4.worked(sc, 'Big numbers? The GCF from the <em>primes</em>.', steps(['12 = 2 × 2 × 3<br>18 = 2 × 3 × 3', '12 = <b style="color:#1f7a3a">2</b> × 2 × <b style="color:#1f7a3a">3</b><br>18 = <b style="color:#1f7a3a">2</b> × <b style="color:#1f7a3a">3</b> × 3', 'GCF = 2 × 3 = 6']),
      ['Use the factor trees: 12 and 18 as primes.', 'Find the primes both have: a 2 and a 3.', 'Multiply them: 2 × 3 = 6. The same GCF!'], 'Multiply the primes both have: the GCF.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: the LCM', run: function (sc) {
    G4.worked(sc, 'The <em>LCM</em>: the first shared multiple.', steps(['6: 6, 12, 18, 24', '8: 8, 16, 24', 'LCM = 24']),
      ['Count by 6s.', 'Count by 8s.', '24 is the first in both.'], 'Packs that come out even: the LCM.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['36 is even, so 2 goes into it.', false];
    PV.ask(sc, ftree(36, 'Grow the factor tree for 36.'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The biggest factor of both.', true];
    PV.ask(sc, { kind: 'who', say: 'What is the GCF of 8 and 12? Who\'s right?', show: B('GCF of 8 and 12'),
      opts: [{ name: 'Avrumi', say: '2', pic: PIC.avrumi }, { name: 'Binyamin', say: '4', pic: PIC.binyamin }, { name: 'Yehuda', say: '24', pic: PIC.yehuda }], right: 1,
      why: '8: 1, 2, 4, 8. 12: 1, 2, 3, 4, 6, 12. The biggest in both: <b>4</b>. 2 is shared but not the biggest. 24 is the LCM.', pay: 'Binyamin found the biggest!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Only 1 and itself.', true]; PV.ask(sc, I.primes(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Hop the one that is behind.', true]; PV.ask(sc, packs(6, 8), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: grow the factor tree of 60, then pack 60 donuts and 48 latkes */
  var TREE = ['60', '6 × 10', '2 × 3 × 10', '2 × 3 × 2 × 5'];
  var tree = function (k) { return '<div class="tstory">' + TREE.slice(0, k + 1).map(function (r, i) { return i ? '<div>' + r + '</div>' : '<div><b>' + r + '</b></div>'; }).join('') + '</div>'; };
  var BIG = [
    function () { return { kind: 'pad', n: 10, max: 2, say: 'Split 60 into a pair.', show: tree(0) + B('60 = 6 × <span style="color:#e0452b">?</span>'), short: '60 = 6 × ?', why: '6 × <b>10</b> = 60.' }; },
    function () { return { kind: 'pad', n: 3, max: 2, say: 'Split the 6.', show: tree(1) + B('6 = 2 × <span style="color:#e0452b">?</span>'), short: '6 = 2 × ?', why: '2 × <b>3</b> = 6. Both are prime.' }; },
    function () { return { kind: 'pad', n: 5, max: 2, say: 'Split the 10.', show: tree(2) + B('10 = 2 × <span style="color:#e0452b">?</span>'), short: '10 = 2 × ?', why: '2 × <b>5</b> = 10. Every end is prime now.' }; },
    function () { return { kind: 'pick', say: 'Which is 60 as primes only?', show: tree(3), opts: ['2 × 2 × 3 × 5', '6 × 10', '2 × 3 × 5'], right: 0, n: '2 × 2 × 3 × 5', short: '60 as primes',
      why: 'Read every end of the tree: <b>2 × 2 × 3 × 5</b>. (2 × 3 × 5 is only 30.)' }; },
    function () { return { kind: 'pad', n: 12, max: 2, say: '60 donuts, 48 latkes. Most equal bags? Multiply the primes both have.', show: '<div class="tstory">60 = 2 × 2 × 3 × 5<br>48 = 2 × 2 × 2 × 2 × 3</div>', short: 'GCF 60, 48',
      why: 'Both have 2 × 2 × 3 = <b>12</b>. 12 bags: 5 donuts and 4 latkes in each.' }; }
  ], bi = 0;
  S.push({ id: 'big', sec: 'build', label: 'The factor tree', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Grow the tree for 60. Then pack.'); window.__big = { ask: true }; STAGE.item();
    var it = BIG[bi](); it.pay = ['10!', '3!', '5!', 'All prime!', '12 bags!'][bi];
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } if (bi === 4) PV.log.product.push({ who: 'Factor tree', slip: '60 = 2 × 2 × 3 × 5; 12 bags' }); bi++; if (bi < BIG.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', '12 donuts, 18 latkes. Most equal bags: 36 ?'),
      opts: ['He found the LCM. Bags need the GCF.', 'He added 12 + 18.', 'Nothing. It is right.'], right: 0, n: 'used the LCM',
      why: '36 is the LCM. Bags split the donuts, so we need a factor of both: the GCF, 6.', pay: 'Bags need the GCF!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 6, max: 2, say: 'Fix it. What is the GCF?', show: B('GCF of 12 and 18 = <span style="color:#e0452b">?</span>'), short: 'GCF 12, 18', why: 'Both: 1, 2, 3, 6. The biggest: <b>6</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 864, b: 32, n: 27, r: 0, say: 'Divide 864 ÷ 32.', short: '864 ÷ 32', why: '86 ÷ 32: 2. 86 − 64 = 22. 224 ÷ 32 = 7. <b>27</b>.' },
      { kind: 'expr', t: PV.X('×', 3, PV.X('^', 4, 2)), n: 48, say: 'Power first.', short: '3 × 4²', why: '4<sup>2</sup> = 16. 3 × 16 = <b>48</b>.' },
      { kind: 'mcol', a: 58, b: 7, n: 406, say: 'Multiply in columns.', short: '58 × 7', why: '8 × 7 = 56: write 6, carry 5. 5 × 7 + 5 = 40. <b>406</b>.' },
      { kind: 'mul2', a: 46, b: 23, n: 1058, say: 'Multiply 46 × 23.', short: '46 × 23', why: '46 × 3 = 138. 46 × 20 = 920. Add: <b>1,058</b>.' },
      I.gcf()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'Bags: the <em>GCF</em>. Even packs: the <em>LCM</em>.', pic: PIC.scene, alt: PIC.alt, title: 'Your factor tree', home: 'Split a snack into equal plates for your family. Use the GCF.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: { pic: PIC.scene, alt: PIC.alt, work: true }, photos: [[PIC.scene, PIC.alt]], id: 'g6-gcf7', skill: 'I can find the GCF and LCM of two numbers.', builds: 'Factor pairs, and sharing the ×', grower: { label: 'Bags packed', slots: 40 }, screens: S }); });
})();
