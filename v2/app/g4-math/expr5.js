/* v2/app/g4-math/expr5.js: Grade 4 Math, expressions with ( ) (MATH.OPS.L05.13; 4.OA.A.3, the 1.0 ladder).
   I can work out an expression with ( ): the ( ) go first. Builds on g3-math word3 (two-step stories) and g4-math fact12.
   Teach, practice, deepen (docs/TEACH-PRACTICE-DEEPEN.md 1b, seat L-45-WE 2026-12-21): the lesson teaches and checks; its game does the practice.
   The world: Chanukah shopping at the toy store (the delivered picture core-math-frac0504-today). Every order is a receipt on the counter.
   He taps the sign to do first on the receipt, writes what it makes, and the receipt gets one line shorter, until one number is left:
   he SEES that the ( ) part (the cost of the games) has to be known before the rest can be done.
   One move: find the ( ), do it first. Two ways, each a Watch me then a Together:
     ( ) first (20 − (2 × 6): the games cost 12, then 20 − 12 = 8);
     no ( ): go left to right (15 − 5 + 3).
   The mistake taught head-on (check): Dovid goes left to right past the ( ) and gets a wrong total.
   Teach it again another way (L.reteach): two small questions in words: first what is in the ( ), then the whole.
   (The bar model with a letter is taught in cmp5.) Game half: The Builders' Yard (half.js). */
(function () {
  var R = PV.rnd, $ = PV.$, $$ = PV.$$, X = PV.X, T = PV.xtxt, V = PV.xval;
  var SCENE = { pic: '/pics/core-math-frac0504-today.webp', alt: 'A boy counts a row of dimes beside stacks of pennies at a table in a toy store at Chanukah time', work: true };
  var NAMES = ['Shmuel', 'Yossi', 'Eli', 'Chaim', 'Avrumi', 'Naftali', 'Moishe', 'Binyomin'];
  var nm = function () { return NAMES[R(0, NAMES.length - 1)]; };
  /* the orders: { story, t }. Every one is a real shopping story; the ( ) is the part the story needs first */
  var O = {
    cost: function () { var k = R(2, 5), v = R(3, 9), a = k * v + R(4, 25), n = nm();
      return { story: n + ' has $' + a + '. He buys ' + k + ' games at $' + v + ' each. How much is left?', t: X('−', a, X('×', k, v, 1)) }; },
    packs: function () { var m = R(2, 6), b = R(2, 6), c = R(2, 6);
      return { story: 'There are ' + m + ' gift bags. Each has ' + b + ' dreidels and ' + c + ' toy cars. How many toys?', t: X('×', m, X('+', b, c, 1)) }; },
    share: function () { var d = R(2, 5), q = R(3, 8), a = R(Math.ceil(d * q / 3), d * q - 2), n = nm();
      return { story: n + ' has ' + a + ' dreidels. His brother has ' + (d * q - a) + '. They share them all with ' + d + ' boys. How many each?', t: X('÷', X('+', a, d * q - a, 1), d) }; },
    two: function () { var a = R(2, 4), b = R(3, 9), c = R(2, 4), d = R(2, 8);
      return { story: 'Games: ' + a + ' at $' + b + '. Books: ' + c + ' at $' + d + '. What do they cost in all?', t: X('+', X('×', a, b, 1), X('×', c, d, 1)) }; },
    ltr: function () { var a = R(14, 40), b = R(3, 12), c = R(3, 12); while (c === b) c = R(3, 12);
      return { story: 'The store has ' + a + ' tops. It sells ' + b + '. Then ' + c + ' more come in. How many now?', t: X('+', X('−', a, b), c) }; }
  };
  /* the steps in the order he does them: ( ) first, else left to right */
  var seq = function (t0) { var t = JSON.parse(JSON.stringify(t0)), out = [], get = function (u, p) { for (var q = 1; q < p.length; q++) u = u[p[q]]; return u; },
      ok = function (u) { return typeof u === 'object' && typeof u.a === 'number' && typeof u.b === 'number'; },
      first = function (u, p) { if (typeof u !== 'object') return null; if (ok(u)) return p; return first(u.a, p + 'a') || first(u.b, p + 'b'); };
    for (var g = 0; g < 20 && typeof t === 'object'; g++) { var p = first(t, 'r'), u = get(t, p), v = V(u); out.push({ p: p, txt: u.a + ' ' + u.o + ' ' + u.b, v: v, tree: JSON.parse(JSON.stringify(t)) });
      if (p === 'r') t = v; else get(t, p.slice(0, -1))[p.slice(-1)] = v; } return out; };
  var paren = function (t) { return !!(t.a && t.a.p || t.b && t.b.p); };
  var walk = function (t) { var st = seq(t);
    return (paren(t) ? '' : 'No ( ), so left to right. ') + st.map(function (x, i) { return (i ? 'Then ' : 'First ') + x.txt + ' = ' + (i === st.length - 1 ? '<b>' + x.v + '</b>' : x.v) + '.'; }).join(' '); };

  /* THE RECEIPT, drawn on the toy store picture: the order, and the lines he has worked out so far */
  var css = function () { if ($('#e5css')) return; var s = document.createElement('style'); s.id = 'e5css'; s.textContent =
    '.e5-r{position:absolute;left:14%;right:14%;top:16%;bottom:4%;background:rgba(255,253,246,.96);border:3px solid #8a6a3a;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;gap:2%;padding:1.5% 2%;overflow:hidden}' +
    '.e5-h{font:800 clamp(10px,1.3vw,18px)/1 system-ui,sans-serif;color:#8a6a3a;letter-spacing:.08em;border-bottom:2px dashed #c9a35a;width:100%;text-align:center;padding-bottom:1%}' +
    '.e5-x{font:800 clamp(20px,3.4vw,46px)/1.25 system-ui,sans-serif;color:#2b2015;white-space:nowrap}' +
    '.e5-x .xo{font:inherit;min-width:1.3em;border:3px solid #c9a35a;border-radius:10px;background:#fff1c9;color:#7a3d0b;cursor:pointer;margin:0 .12em;padding:0 .1em}' +
    '.e5-x .xo.on{background:#ffd34d;border-color:#e07a1f}.e5-x .xp{color:#2e7a3c}.e5-x .xg.on{background:rgba(255,211,77,.35);border-radius:10px}' +
    '.e5-x.still .xo{border-color:transparent;background:none;cursor:default}' +
    '.e5-s{list-style:none;margin:0;padding:0;font:700 clamp(12px,1.7vw,24px)/1.3 system-ui,sans-serif;color:#4a3a22;text-align:center;overflow:hidden}.e5-s li.new{animation:e5in .35s ease-out}' +
    '@keyframes e5in{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}';
    document.head.appendChild(s); };
  /* draw the tree; sel = the path of the part being worked on */
  var xr = function (t, p, sel) { if (typeof t !== 'object') return '<span class="xn">' + PV.fmt(t) + '</span>'; var on = sel === p;
    return '<span class="xg' + (on ? ' on' : '') + '">' + (t.p ? '<span class="xp">(</span>' : '') + xr(t.a, p + 'a', sel) + '<button class="xo' + (on ? ' on' : '') + '" data-xo="' + p + '">' + t.o + '</button>' + xr(t.b, p + 'b', sel) + (t.p ? '<span class="xp">)</span>' : '') + '</span>'; };
  var receipt = function (tree, lines, sel, still, fresh) { var host = $('#pvspots'); if (!host) return; css();
    host.innerHTML = '<div class="e5-r"><div class="e5-h">TOY STORE ORDER</div><div class="e5-x' + (still ? ' still' : '') + '" id="e5x">' + xr(tree, 'r', sel) + '</div><ol class="e5-s">' +
      lines.map(function (l, i) { return '<li' + (fresh && i === lines.length - 1 ? ' class="new"' : '') + '>' + l + '</li>'; }).join('') + '</ol></div>';
    if ($('#pvsc')) $('#pvsc').classList.add('asking'); };

  /* THE ACT: tap the sign to do first, write what it makes; the receipt gets shorter, until one number is left */
  var order = function (o, x) { x = x || {}; var st = seq(o.t), n = V(o.t);
    var it = { kind: 'scene', act: true, drawn: 1, n: n, say: x.say || o.story, short: x.short || T(o.t), why: x.why || walk(o.t), pay: x.pay, _steps: st };
    it.draw = function (sc, head, finish, quiet) { var t = JSON.parse(JSON.stringify(o.t)), lines = [], sel = null, bad = false, done = false;
      var get = function (u, p) { for (var q = 1; q < p.length; q++) u = u[p[q]]; return u; };
      var ok = function (u) { return typeof u === 'object' && typeof u.a === 'number' && typeof u.b === 'number'; };
      PV.show(sc, head + STAGE.say(it.say) + '<div class="tstory">' + (quiet ? 'Work it out.' : x.ask || 'Work it out. Tap the sign to do first.') + '</div><div class="runline f5-run" id="rl"></div><div id="e5p"></div>');
      var dr = function (fresh) { receipt(t, lines, sel, false, fresh);
        $('#rl').innerHTML = quiet ? '' : sel ? 'Write what this part makes.' : lines.length ? 'Now tap the next sign.' : 'Which sign goes first?';
        $$('#e5x [data-xo]').forEach(function (b) { b.onclick = function () { if (sel || done) return; var p = b.dataset.xo, u = get(t, p);
          if (!ok(u)) { done = true; finish(false, 'sign ' + u.o, b, 'Do the part in ( ) first. With no ( ), go left to right. ' + it.why); return; }
          STAGE.tone([[620, .05, .08, 'sine']]); sel = p; dr();
          PV.pad($('#e5p'), function (val, el) { var u2 = get(t, sel), want = V(u2), last = sel === 'r';
            if (val !== want) { done = true; finish(false, val, el, quiet ? it.why : u2.a + ' ' + u2.o + ' ' + u2.b + ' = ' + want + '. ' + it.why); return; }   /* the check ends quietly: it never writes the right number for him */
            lines.push(u2.a + ' ' + u2.o + ' ' + u2.b + ' = <b>' + want + '</b>');
            if (last) { done = true; sel = null; receipt(want, lines, null, true, true); finish(!bad && val === n, val, el, it.why); return; }
            get(t, sel.slice(0, -1))[sel.slice(-1)] = want; sel = null; $('#e5p').innerHTML = ''; STAGE.tone([[700, .05, .08, 'sine']]); dr(true); }, 4); }; });
      };
      dr(); };
    it.auto = function (wrong) { for (var k = 0; k < st.length; k++) { var s = st[k], b = $('#e5x [data-xo="' + s.p + '"]'); if (!b) return; b.click();
        var v = wrong && k === st.length - 1 ? s.v + 1 : s.v; String(v).split('').forEach(function (d) { $('#e5p [data-k="' + d + '"]').click(); }); $('#e5p [data-k="ck"]').click(); } };
    return it;
  };
  /* Watch me: the receipt works itself out, one line at a time */
  var demo = function (sc, title, o) { var st = seq(o.t), lines = [], i = 0, pa = paren(o.t);
    PV.show(sc, '<p class="demo-mine">My turn. Just watch.</p>' + STAGE.say(title) + '<div class="tstory">' + o.story + '</div><ol class="demo" id="dmo"></ol>'); $('#nav').innerHTML = '';
    var say = function (l) { $('#dmo').insertAdjacentHTML('beforeend', '<li>' + l + '</li>'); STAGE.speak(l.replace(/<[^>]+>/g, '')); };
    var step = function () { if (i >= st.length) { say('One number is left: <b>' + st[st.length - 1].v + '</b>.'); setTimeout(function () { PV.next('Your turn! I will help', function () { PV.go(); }); }, 900); return; }
      var s = st[i]; receipt(s.tree, lines, s.p, true);
      say(i === 0 ? (pa ? 'The ( ) goes first: ' : 'No ( ). Left to right: ') + s.txt + ' = ' + s.v + '.' : 'Then ' + s.txt + ' = ' + s.v + '.');
      setTimeout(function () { lines.push(s.txt + ' = <b>' + s.v + '</b>'); i++; receipt(i < st.length ? st[i].tree : s.v, lines, null, true, true); setTimeout(step, 1300); }, 1500); };
    receipt(o.t, [], null, true); setTimeout(step, 1000); };
  var I = {
    cost: function () { return order(O.cost()); }, packs: function () { return order(O.packs()); }, share: function () { return order(O.share()); },
    two: function () { return order(O.two()); }, ltr: function () { return order(O.ltr(), { ask: 'No ( ). Go left to right.' }); },
    /* which order tells the story? Every choice uses the same numbers, so he must read which part comes first */
    match: function () { var k = R(2, 5), v = R(3, 9), a = k * v + R(5, 25), n = nm(), right = a + ' − (' + k + ' × ' + v + ')';
      return { kind: 'pick', say: 'Which order tells the story?', show: '<div class="tstory">' + n + ' has $' + a + '. He buys ' + k + ' games at $' + v + ' each. How much is left?</div>',
        opts: [right, '(' + a + ' − ' + k + ') × ' + v, '(' + a + ' − ' + v + ') + ' + k], right: 0, n: right, short: 'story: ' + right,
        why: 'First the cost: ' + k + ' × ' + v + ' = ' + k * v + '. Then take it from $' + a + ': <b>' + right + '</b>.' }; },
    /* the usual mistake: left to right past the ( ) */
    oops: function () { var o = O.cost(), a = o.t.a, k = o.t.b.a, v = o.t.b.b, w = (a - k) * v;
      return order(o, { say: 'Dovid went left to right. He got ' + w + '. Work it out right.', short: 'oops ' + T(o.t), why: 'The ( ) go first: ' + k + ' × ' + v + ' = ' + k * v + '. Then ' + a + ' − ' + k * v + ' = <b>' + (a - k * v) + '</b>. Dovid skipped the ( ).' }); }
  };
  var LEVELS = [
    { name: 'The ( ) first', n: 2, gen: function (k) { return k ? I.packs() : I.cost(); } },
    { name: 'Two ( ), or none', n: 2, gen: function (k) { return k ? I.ltr() : I.two(); } },
    { name: 'Read the order', n: 2, gen: function (k) { return k ? I.share() : I.match(); } }
  ];
  var checkSet = function () { return [I.cost(), I.share(), I.two(), I.oops(), I.ltr(), I.match()]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Today', run: function (sc) {
    PV.show(sc, STAGE.say('Today: which part do you <em>do first</em>?') + '<p class="hline">Chanukah shopping! Shmuel has $20. He buys 2 games at $6. How much is left?</p>');
    PV.next('Let\'s start');
  } });
  /* warm-up: one step of a two-step story (word3, fact12) */
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 12, max: 2, say: 'Warm-up. 2 games at $6. What do they cost?', short: '2 × 6', why: '2 × 6 = <b>12</b>.', pay: '$12!' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Watch me: ( ) first', run: function (sc) {
    demo(sc, 'The ( ) part goes first.', { story: 'Shmuel has $20. He buys 2 games at $6. How much is left?', t: X('−', 20, X('×', 2, 6, 1)) });
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the ( ). Tap the sign inside it first.', false];
    var it = order({ story: 'Yossi has $30. He buys 3 tops at $4. How much is left?', t: X('−', 30, X('×', 3, 4, 1)) }); it.pay = '$18 left!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Watch me: left to right', run: function (sc) {
    demo(sc, 'No ( )? Go left to right.', { story: 'The store has 15 tops. It sells 5. Then 3 more come in. How many now?', t: X('+', X('−', 15, 5), 3) });
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['No ( ). Tap the sign on the left first.', false];
    var it = order({ story: 'The store has 24 dreidels. It sells 4. Then 6 more come in. How many now?', t: X('+', X('−', 24, 4), 6) }, { ask: 'No ( ). Go left to right.' }); it.pay = '26 dreidels!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Your turn', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'The <em>( )</em> go first!', pic: SCENE.pic, alt: SCENE.alt, title: 'Your Chanukah orders', home: 'Write 20 − (3 × 4) and (20 − 3) × 4. Ask your family which is bigger.' }, box);
  /* TEACH IT AGAIN, ANOTHER WAY: no signs to tap. Two small questions in words: first what is in the ( ), then the whole. */
  var reteach = function (sc, back) { var o = O.cost(), a = o.t.a, k = o.t.b.a, v = o.t.b.b;
    PV.show(sc, STAGE.say('Let\'s <em>learn it again</em>. Two small questions.') +
      '<div class="tstory">' + o.story + '</div><p class="hline">The ( ) is what the games cost. Find it first. Then take it away.</p><div class="xexp">' + T(o.t) + '</div>');
    PV.next('Your turn', function () { PV.nextHint = ['Only the ( ): ' + k + ' × ' + v + '.', false];
      PV.ask(sc, { kind: 'pad', n: k * v, max: 3, say: 'Question 1: what is in the ( )?', show: '<div class="xexp">(' + k + ' × ' + v + ')</div>', short: 'the ( ) ' + k + ' × ' + v, why: k + ' × ' + v + ' = <b>' + k * v + '</b>.' }, 'learn', function () {
        PV.nextHint = ['Take ' + k * v + ' from ' + a + '.', false];
        PV.ask(sc, { kind: 'pad', n: a - k * v, max: 3, say: 'Question 2: ' + a + ' − ' + k * v + ' = ?', show: '<div class="xexp">' + a + ' − ' + k * v + '</div>', short: a + ' − ' + k * v, why: a + ' − ' + k * v + ' = <b>' + (a - k * v) + '</b>.' }, 'learn', back); }); });
  };
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, scene: SCENE, reteach: reteach, id: 'g4-expr5', game: { game: 'yard', skill: 'MATH.OPS.L05.13' }, skill: 'I can work out an expression with ( ): the ( ) go first.', builds: 'Two-step stories',
    grower: { label: 'Toys sold', slots: 20 }, screens: S }); });
})();
