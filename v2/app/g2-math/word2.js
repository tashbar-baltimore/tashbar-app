/* v2/app/g2-math/word2.js: Grade 2 Math, Unit 3 (add and subtract within 1,000), Lesson 3, from 1.0 MATH.OPS (Grade 2 word problems within 1,000).
   I can solve add and take-away stories with big numbers. Builds on Unit 2 Lesson 4 (add or take away?) and Unit 3 Lessons 1-2 (3-digit add and take away).
   Story: the bakery's busy week before Pesach cleaning. Big moment: he makes his own story and solves it. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, P = PV.pick, H = PV.hto;
  var PIC = { scene: '/pics/core-math-ops0502-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var NAMES = ['Dovid', 'Avi', 'Chaim', 'Naftali', 'Shmuli', 'Yossi', 'Moshe', 'Eli'];
  var THINGS = ['rugelach', 'cups', 'napkins', 'plates', 'pretzels', 'stickers'];
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var WHY = { need: 'He has some. Find the rest he needs: <b>take away</b>.', join: 'More came: <b>add</b>.', sep: 'Some went away: <b>take away</b>.', cmp: '"How many more" compares: <b>take away</b>.', tot: '"In all" puts them together: <b>add</b>.' };
  var nums = function (sub) { for (;;) { var a = R(sub ? 312 : 128, sub ? 899 : 589), b = R(105, sub ? a - 100 : 899 - a); if (b < 105 || a % 10 === 0 || b % 10 === 0) continue; if (sub ? a - b >= 100 : a + b <= 999) return [a, b]; } };
  var calc = function (a, b, op) { var A = H(a), B = H(b);
    return op === '+' ? PV.whyAdd(a, b) : PV.whySub(a, b); };
  /* bold: the clue words in bold (Together only; in practice, the mixed review and the check he reads the whole story, MISTAKES 7b) */
  var story = function (kind, bold) {
    var n = P(NAMES), m = P(NAMES.filter(function (x) { return x !== n; })), t = P(THINGS), sub = kind === 'sep' || kind === 'cmp' || kind === 'need', p = nums(sub), a = p[0], b = p[1], it;
    var B = function (w) { return bold ? '<b>' + w + '</b>' : w; };
    if (kind === 'join') it = { lines: [n + ' has ' + a + ' ' + t + '.', P(['He gets ' + b + ' more.', m + ' gives him ' + b + '.']), 'How many ' + B('in all') + '?'], op: '+' };
    if (kind === 'tot') it = { lines: [n + ' has ' + a + ' ' + t + '.', m + ' has ' + b + '.', 'How many do they have ' + B('in all') + '?'], op: '+' };
    if (kind === 'sep') it = { lines: [n + ' has ' + a + ' ' + t + '.', P(['He gives ' + b + ' away.', 'He uses ' + b + ' at the Kiddush.']), 'How many are ' + B('left') + '?'], op: '-' };
    if (kind === 'cmp') it = { lines: [n + ' has ' + a + ' ' + t + '.', m + ' has ' + b + '.', 'How many ' + B('more') + ' does ' + n + ' have?'], op: '-' };
    if (kind === 'need') it = { lines: [n + ' needs ' + a + ' ' + t + '.', 'He has ' + b + '.', 'How many ' + B('more') + ' does he need?'], op: '-' };
    it.kind = 'story'; it.a = a; it.b = b; it.n = it.op === '+' ? a + b : a - b; it.short = it.lines.join(' ').replace(/<[^>]+>/g, '');
    it.whyOp = WHY[kind] + ' ' + a + (it.op === '+' ? ' + ' : ' − ') + b + ' = ' + it.n + '.'; it.why = calc(a, b, it.op);
    return it;
  };
  var LEVELS = [
    { name: 'Level 1: in all or left?', n: 4, gen: function (k) { return story(['join', 'sep', 'sep', 'join'][k]); } },
    { name: 'Level 2: two people', n: 4, gen: function (k) { return story(['tot', 'cmp', 'tot', 'cmp'][k]); } },
    { name: 'Level 3: mixed stories', n: 4, gen: function (k) { return story(['cmp', 'need', 'join', 'need'][k]); } }
  ];
  var checkSet = function () { return [story('join'), story('sep'), story('cmp'), story('tot'), story('need'), story('cmp')]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'A busy week', run: function (sc) {
    PV.show(sc, STAGE.say('A <em>busy</em> week at the bakery!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Zeidy packs rugelach into boxes while the boys watch"><div class="side">' +
      '<p>Zeidy has <b>346</b> rugelach.</p><p>He bakes <b>275</b> more.</p><p>Add or take away?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'A busy week', run: function (sc) {
    PV.ask(sc, { kind: 'story', pic: PIC.zaidy, lines: ['Zeidy has 346 rugelach.', 'He bakes 275 more.', 'How many <b>in all</b>?'], op: '+', a: 346, b: 275, n: 621,
      whyOp: 'He baked more: <b>add</b>. 346 + 275 = 621.', why: '6 + 5 = 11: trade. 1 + 4 + 7 = 12: trade. 1 + 3 + 2 = 6. <b>621</b>.', pay: '621 rugelach!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'story', say: 'Warm-up! Add or take away?', lines: ['Eli has 64 cups.', 'He gives 28 away.', 'How many are <b>left</b>?'], op: '-', a: 64, b: 28, n: 36,
      whyOp: WHY.sep + ' 64 − 28 = 36.', why: '4 take 8? Break a tray: 14 − 8 = 6. 5 − 2 = 3. <b>36</b>.', pay: '36 left.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'diff', n: 245, places: 3, say: 'Warm-up! Take away.', show: big('403 − 158'), why: 'Break a box, then a tray: 13 − 8 = 5, 9 − 5 = 4, 3 − 1 = 2. <b>245</b>.', pay: 'Across the zero: 245.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, lines, words, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="story"><div id="sl"></div></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var lit = words.slice(0, k); PV.$('#sl').innerHTML = lines.map(function (l) { lit.forEach(function (w) { if (w) l = l.replace(w, '<b>' + w + '</b>'); }); return '<p>' + l + '</p>'; }).join(''); };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: two people', run: function (sc) {
    worked(sc, 'Watch me read this story.', ['Dovid has 215 stickers.', 'Avi has 148.', 'How many do they have in all?'], ['in all', '', ''],
      ['"In all" puts both piles together.', 'So we add: 215 + 148.', '5 + 8 = 13: trade. 1 + 1 + 4 = 6. 2 + 1 = 3: <b>363</b>.'], 'Two people, "in all": add.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: how many more', run: function (sc) {
    worked(sc, 'Same people. A new question.', ['Dovid has 215 stickers.', 'Avi has 148.', 'How many more does Dovid have?'], ['How many more', '', ''],
      ['"How many more" compares the two piles.', 'So we take away: 215 − 148.', 'Break twice: 15 − 8 = 7, 10 − 4 = 6, 1 − 1 = 0: <b>67</b>.'], 'Compare: take away.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: does it make sense?', run: function (sc) {
    worked(sc, 'Always ask: does it <em>make sense</em>?', ['Moshe had 500 napkins.', 'He used 236.', 'How many are left?'], ['left', '', ''],
      ['"Left": take away. 500 − 236 = 264.', 'Make sense? Left must be less than 500. Yes!', 'Check: 264 + 236 = 500. <b>264</b>.'], 'Take away gives less. Add back to check.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'story', say: 'Find the clue word first.', lines: ['Yossi has 437 pretzels.', 'Chaim has 285.', 'How many do they have <b>in all</b>?'], op: '+', a: 437, b: 285, n: 722,
      whyOp: WHY.tot + ' 437 + 285 = 722.', why: '7 + 5 = 12: trade. 1 + 3 + 8 = 12: trade. 1 + 4 + 2 = 7. <b>722</b>.', pay: '722 pretzels!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Find the action word first.', true];
    PV.ask(sc, { kind: 'who', say: 'Who\'s right? Does it make sense?', show: '<div class="story"><div><p>Eli had 600 cups.</p><p>He gave 250 away.</p><p>How many are <b>left</b>?</p></div></div>',
      opts: [{ name: 'Avi', say: '350', pic: PIC.avi }, { name: 'Chaim', say: '850', pic: PIC.chaim }, { name: 'Naftali', say: '450', pic: PIC.naftali }], right: 0,
      why: 'Chaim added. But left must be less than 600! 600 − 250 = <b>350</b>. Naftali forgot to break a hundred.', pay: 'Avi took away: 350.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Is it joining or taking away?', true]; var it = story('cmp', true); it.say = '"How many more"? Think!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = story('join', true); it.say = 'Read it. Then tap add or take away.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: he makes his own story (start, what happens, how many), then solves it. Twice: once adding, once taking away. */
  var ROWS = [['Zeidy has', [240, 315, 480], ' rugelach.'], ['', ['bakes', 'gives away'], ''], ['', [125, 160, 208], ' more.']], made = 0, firstOp = null;
  S.push({ id: 'big', sec: 'build', label: 'Make a story', run: function bigRun(sc) {
    var pick = [null, firstOp ? (firstOp === '+' ? 1 : 0) : null, null]; window.__big = { make: true, fixed: !!firstOp }; STAGE.item();
    var row = function (r, i) { return '<div class="mkrow"><b>' + (i === 0 ? 'Start' : i === 1 ? 'Then he' : 'This many') + '</b>' + ROWS[r][1].map(function (v, j) { return '<button class="pk' + (pick[r] === j ? ' pick' : '') + '" data-m' + r + '="' + j + '"' + (r === 1 && firstOp ? ' disabled' : '') + '>' + v + '</button>'; }).join('') + '</div>'; };
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say(made ? 'Now make a story the other way.' : 'Make your own story. Then solve it!') + '</div>' +
      '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Story ' + (made + 1) + ' of 2</p><div id="mk">' + [0, 1, 2].map(function (r) { return row(r, r); }).join('') + '</div><div id="w"></div>');
    var tryDone = function () {
      if (pick.indexOf(null) >= 0) return;
      var a = ROWS[0][1][pick[0]], op = pick[1] === 0 ? '+' : '-', b = ROWS[2][1][pick[2]], n = op === '+' ? a + b : a - b;
      var lines = ['Zeidy has ' + a + ' rugelach.', op === '+' ? 'He bakes ' + b + ' more.' : 'He gives ' + b + ' away.', op === '+' ? 'How many <b>in all</b>?' : 'How many are <b>left</b>?'];
      PV.$$('#mk button').forEach(function (x) { x.disabled = true; });
      PV.$('#w').innerHTML = '<div class="story"><div>' + lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div><div class="num" style="text-align:center">' + a + (op === '+' ? ' + ' : ' − ') + b + ' = ?</div><div id="w2"></div>';
      window.__ai = { kind: 'pad', n: n, story: lines.join(' ') };
      PV.pad(PV.$('#w2'), function (val, el) {
        if (val !== n) { STAGE.wrong(el); PV.fb('no', calc(a, b, op)); PV.lock(); PV.next('Next', after); return; }
        STAGE.right(el); PV.fb('ok', 'Your story works! <b>' + n + '</b>.'); PV.lock(); PV.next('Next', after);
      });
      var after = function () { PV.log.product.push({ who: op === '+' ? 'Add story' : 'Take-away story', slip: lines.slice(0, 2).join(' ') + ' → ' + n }); firstOp = firstOp || op; made++; if (made < 2) bigRun(sc); else PV.go(); };
    };
    [0, 1, 2].forEach(function (r) { PV.$$('[data-m' + r + ']').forEach(function (b) { b.onclick = function () { pick[r] = +b.getAttribute('data-m' + r); PV.$$('[data-m' + r + ']').forEach(function (x) { x.classList.toggle('pick', x === b); }); STAGE.tone([[600 + r * 80, .05, .08, 'sine']]); tryDone(); }; }); });
  } });
  /* big2: solve three stories friends made; one says "more" but is a take-away */
  var FRIEND = [['Dovid', ['Avi needs 500 cups.', 'He has 275.', 'How many more does he need?'], '-', 500, 275, 'need'],
    ['Chaim', ['Moshe has 348 stickers.', 'Eli gives him 165.', 'How many does Moshe have now?'], '+', 348, 165, 'join'],
    ['Yossi', ['There were 712 napkins.', 'The boys used 436.', 'How many are there now?'], '-', 712, 436, 'sep']];
  S.push({ id: 'big2', sec: 'build', label: 'Make a story', run: function (sc) {
    var j = 0, one = function () {
      if (j >= FRIEND.length) { PV.go(); return; }
      var f = FRIEND[j], n = f[2] === '+' ? f[3] + f[4] : f[3] - f[4];
      PV.ask(sc, { kind: 'story', say: 'Solve ' + f[0] + '\'s story.', pic: PIC.zaidy, lines: f[1], op: f[2], a: f[3], b: f[4], n: n,
        whyOp: WHY[f[5]] + ' ' + f[3] + (f[2] === '+' ? ' + ' : ' − ') + f[4] + ' = ' + n + '.', why: calc(f[3], f[4], f[2]) }, 'learn', function () { j++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Story ' + (j + 1) + ' of ' + FRIEND.length + '</p>' });
    };
    one();
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali got 864. What went wrong?',
      show: '<div class="story"><img src="' + PIC.naftali + '" alt="Naftali"><div><p>Shmuli has 572 stickers.</p><p>Moshe has 292.</p><p>How many <b>more</b> does Shmuli have?</p></div></div>',
      opts: ['"How many more" means take away.', 'He added the numbers wrong.', 'He forgot to trade ten ones for a ten.'], right: 0, n: 'should take away',
      why: '572 + 292 = 864 is right, but the story compares: 572 − 292.', pay: 'Compare? Take away!' }, 'learn', function () {
      PV.ask(sc, { kind: 'story', say: 'Fix it.', lines: ['Shmuli has 572 stickers.', 'Moshe has 292.', 'How many <b>more</b> does Shmuli have?'], op: '-', a: 572, b: 292, n: 280,
        whyOp: WHY.cmp + ' 572 − 292 = 280.', why: '2 − 2 = 0. 7 take 9? Break a box: 17 − 9 = 8. 4 − 2 = 2. <b>280</b>.', pay: '280 more!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var c = R(2, 7) * 100 + R(1, 8) * 10 + R(1, 9), lo = R(23, 57); while (lo % 10 === 0) lo++; var hi = (Math.floor(lo / 10) + R(2, 3)) * 10;
    var items = [
      { kind: 'pad', n: hi - lo, say: 'Count up.', show: big(lo + ' + <span style="color:#e0452b">?</span> = ' + hi), why: 'Hop to the next ten, then by tens: <b>' + (hi - lo) + '</b>.' },
      { kind: 'jump', n: c + 10, say: 'What is <em>10 more</em> than ' + c + '?', show: big(c + ' + 10'), why: 'One more tray: only the tens change. <b>' + (c + 10) + '</b>.' },
      { kind: 'sum', n: 71, places: 2, say: 'Find the ten first.', show: big('26 + 31 + 14'), why: '6 + 4 make a ten: 26 + 14 = 40. 40 + 31 = <b>71</b>.' },
      story('tot')
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'On your own', run: function (sc) {
    PV.show(sc, STAGE.say('Now <em>on your own</em>. 6 questions. No hints.') + '<p style="font-size:22px">Get 5 right to pass. Take your time.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can solve <em>big</em> number stories!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Zeidy and the boys with the packed orders"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your own stories</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip">' + o.who + '<b>' + o.slip + '</b></div>'; }).join('') + '</div>' +
      '<div class="home"><b>At home:</b> tell your family one of your stories. Can they solve it?</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-word2', skill: 'I can solve add and take-away stories with big numbers.', builds: 'Add or take away stories, and 3-digit numbers', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
