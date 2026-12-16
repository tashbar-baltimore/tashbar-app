/* v2/app/g2-math/word1.js: Grade 2 Math, Unit 2 (add and subtract within 100), Lesson 4, from 1.0 MATH.OPS (Grade 2 one-step word problems).
   I can tell if a story needs add or take away, and solve it. Builds on Unit 2 Lessons 1-3 (add, take away, count up).
   Story: getting the shul ready for a Kiddush. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, P = PV.pick;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp' };
  var NAMES = ['Dovid', 'Avi', 'Chaim', 'Naftali', 'Shmuli', 'Yossi', 'Moshe', 'Eli'];
  var THINGS = ['rugelach', 'cups', 'chairs', 'napkins', 'plates', 'pretzels'];
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var WHY = { join: 'More came: <b>add</b>.', sep: 'Some went away: <b>take away</b>.', cmp: '"How many more" compares: <b>take away</b>.', part: 'Find the part he got: <b>take away</b>.' };
  var nums = function (hard, sub) { for (;;) { var a = R(hard ? 24 : 21, hard ? 68 : 58), b = R(11, hard ? 39 : 30); if (sub && b >= a - 9) continue;
    var carry = sub ? (a % 10) < (b % 10) : (a % 10) + (b % 10) > 9; if (carry === hard && (!sub || a - b >= 10) && a + b < 100) return [a, b]; } };
  /* one story: kind join | sep | cmp | part */
  var story = function (kind, hard) {
    var n = P(NAMES), m = P(NAMES.filter(function (x) { return x !== n; })), t = P(THINGS), sub = kind !== 'join', p = nums(hard, sub), a = p[0], b = p[1], it;
    if (kind === 'join') it = { lines: [n + ' has ' + a + ' ' + t + '.', 'He gets ' + b + ' more.', 'How many <b>in all</b>?'], op: '+', a: a, b: b, n: a + b };
    if (kind === 'sep') it = { lines: [n + ' has ' + a + ' ' + t + '.', 'He gives ' + b + ' away.', 'How many are <b>left</b>?'], op: '-', a: a, b: b, n: a - b };
    if (kind === 'cmp') it = { lines: [n + ' has ' + a + ' ' + t + '.', m + ' has ' + b + '.', 'How many <b>more</b> does ' + n + ' have?'], op: '-', a: a, b: b, n: a - b };
    if (kind === 'part') it = { lines: [n + ' had ' + b + ' ' + t + '.', 'Then he got some more.', 'Now he has ' + a + '.', 'How many did he <b>get</b>?'], op: '-', a: a, b: b, n: a - b };
    it.kind = 'story'; it.short = it.lines.join(' ').replace(/<[^>]+>/g, '');
    it.whyOp = WHY[kind] + ' ' + it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = ' + it.n + '.';
    it.why = it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = <b>' + it.n + '</b>.';
    return it;
  };
  var LEVELS = [
    { name: 'Level 1: add or take away?', n: 4, gen: function (k) { return story(['join', 'sep', 'sep', 'join'][k], false); } },
    { name: 'Level 2: with a trade', n: 4, gen: function (k) { return story(['sep', 'join', 'cmp', 'join'][k], true); } },
    { name: 'Level 3: tricky stories', n: 4, gen: function (k) { return story(['cmp', 'sep', 'cmp', 'join'][k], k > 0); } }
  ];
  var checkSet = function () { return [story('join', true), story('sep', true), story('cmp', false), story('join', false), story('sep', false), story('cmp', true)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Kiddush in shul', run: function (sc) {
    PV.show(sc, STAGE.say('Help set up the <em>Kiddush</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zaidy take a tray out of the oven"><div class="side">' +
      '<p>Zaidy has <b>36</b> cups.</p><p>The gabbai brings <b>25</b> more.</p><p>Do we add or take away?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Kiddush in shul', run: function (sc) {
    PV.ask(sc, { kind: 'story', pic: PIC.zaidy, lines: ['Zaidy has 36 cups.', 'The gabbai brings 25 more.', 'How many cups <b>in all</b>?'], op: '+', a: 36, b: 25, n: 61,
      whyOp: 'More came: <b>add</b>. 36 + 25 = 61.', why: '6 + 5 = 11: trade a tray. 3 + 2 + 1 = 6 tens. <b>61</b>.', pay: '61 cups for the Kiddush!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'diff', n: 26, places: 2, say: 'Warm-up! Take away.', show: big('54 − 28'), why: '4 take 8? Break a tray: 14 − 8 = 6. 4 − 2 = 2 tens. <b>26</b>.', pay: 'You broke a tray: 26.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 22, say: 'Warm-up! Count up.', show: big('48 + <span style="color:#e0452b">?</span> = 70'), why: '48 to 50 is 2. 50 to 70 is 20. <b>22</b>.', pay: '2 + 20 = 22.' }, 'learn', PV.go);
  } });
  var worked = function (sc, title, lines, words, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="story"><div id="sl"></div></div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var draw = function () { var lit = words.slice(0, k); PV.$('#sl').innerHTML = lines.map(function (l) { lit.forEach(function (w) { if (w) l = l.replace(w, '<b>' + w + '</b>'); }); return '<p>' + l + '</p>'; }).join(''); };
    draw();
    var more = function () { k++; draw(); var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { PV.fb('ok', end, false); PV.next(); } };
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: add', run: function (sc) {
    worked(sc, 'Watch me read a story.', ['Dovid has 24 chairs.', 'Avi brings 13 more.', 'How many chairs in all?'], ['in all', 'more', ''],
      ['"In all" puts them together.', '"More" came. So we add.', '24 + 13 = <b>37</b> chairs.'], 'In all, more came: add.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    worked(sc, 'Now a different story.', ['Zaidy has 50 rugelach.', 'The boys eat 18.', 'How many are left?'], ['left', 'eat 18', ''],
      ['"Left" means some went away.', 'The boys ate 18. So take away.', '50 − 18 = <b>32</b> left.'], 'Some went away: take away.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: how many more', run: function (sc) {
    worked(sc, 'This one is tricky.', ['Chaim has 45 napkins.', 'Eli has 30.', 'How many more does Chaim have?'], ['How many more', ''],
      ['"How many more" compares two piles.', 'Take away, or count up from 30: <b>15</b>.'], 'How many more? Take away.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) {
    PV.ask(sc, { kind: 'story', say: 'Find the clue word first.', lines: ['Yossi has 63 pretzels.', 'He gives 21 away.', 'How many are <b>left</b>?'], op: '-', a: 63, b: 21, n: 42,
      whyOp: '"Left" and "gives away": take away. 63 − 21 = 42.', why: '3 − 1 = 2. 6 − 2 = 4 tens. <b>42</b>.', pay: '42 left!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Gave away means take away.', true];
    PV.ask(sc, { kind: 'who', say: 'Chaim had 52 plates. He gave 20 away. Who\'s right?', show: '<div class="story"><div><p>Chaim had 52 plates.</p><p>He gave 20 away.</p><p>How many are <b>left</b>?</p></div></div>',
      opts: [{ name: 'Dovid', say: '72', pic: PIC.dovid }, { name: 'Avi', say: '32', pic: PIC.avi }], right: 1,
      why: 'Dovid added. But plates went away! 52 − 20 = <b>32</b>.', pay: 'Avi took away: 32.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the action word.', true]; var it = story('join', true); it.say = 'Read it. Then tap add or take away.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = story('cmp', false); it.say = '"How many more"? Think!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: sort 6 story cards into the add pile and the take-away pile */
  var CARDS = [['Avi brings 12 more chairs.', '+'], ['The boys eat 15 rugelach.', '-'], ['Eli gives away 20 cups.', '-'], ['Moshe finds 9 more plates.', '+'], ['8 napkins blow away.', '-'], ['Zaidy bakes 24 more.', '+']];
  S.push({ id: 'big', sec: 'build', label: 'Sort the stories', run: function (sc) {
    var sel = -1, left = CARDS.length; window.__big = { sort: CARDS.map(function (c) { return c[1]; }) }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zaidy">' + STAGE.say('Tap a card. Then tap its pile.') + '</div>' +
      '<div class="sortcards">' + CARDS.map(function (c, i) { return '<button class="card" data-s="' + i + '">' + c[0] + '</button>'; }).join('') + '</div>' +
      '<div class="sortbins"><button class="bin" data-b="+"><b>+ Add</b><span></span></button><button class="bin" data-b="-"><b>− Take away</b><span></span></button></div>');
    PV.$$('[data-s]').forEach(function (b) { b.onclick = function () { PV.$$('[data-s]').forEach(function (x) { x.classList.remove('pick'); }); sel = +b.dataset.s; b.classList.add('pick'); }; });
    PV.$$('[data-b]').forEach(function (bin) { bin.onclick = function () {
      if (sel < 0) { PV.info('Tap a card first.'); return; }
      var c = CARDS[sel], card = PV.$('[data-s="' + sel + '"]');
      if (c[1] !== bin.dataset.b) { STAGE.wrong(bin); PV.fb('no', c[1] === '+' ? 'More came: that is <b>add</b>.' : 'Some went away: that is <b>take away</b>.'); return; }
      STAGE.right(bin); bin.querySelector('span').innerHTML += '<i>' + c[0] + '</i>'; card.remove(); sel = -1; left--;
      PV.log.product.push({ who: c[1] === '+' ? 'Add' : 'Take away', slip: c[0] });
      if (!left) { PV.fb('ok', 'All 6 sorted! You read every clue.'); PV.lock(); PV.next(); } else PV.fb('ok', 'Yes! ' + left + ' to go.');
    }; });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Sort the stories', run: function (sc) {
    PV.ask(sc, { kind: 'story', say: 'Now solve one of your cards.', pic: PIC.zaidy, lines: ['Zaidy has 47 rugelach.', 'He bakes 24 more.', 'How many <b>in all</b>?'], op: '+', a: 47, b: 24, n: 71,
      whyOp: 'He baked more: <b>add</b>. 47 + 24 = 71.', why: '7 + 4 = 11: trade a tray. 4 + 2 + 1 = 7 tens. <b>71</b>.', pay: '71 rugelach!' }, 'learn', PV.go);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Naftali wrote 34 + 52 = 86. What went wrong?',
      show: '<div class="story"><img src="' + PIC.naftali + '" alt="Naftali"><div><p>Shmuli has 34 sefarim.</p><p>Moshe has 52.</p><p>How many <b>more</b> does Moshe have?</p></div></div>',
      opts: ['"How many more" means take away.', 'He added wrong. 34 + 52 is 96.', 'He should count by tens, not ones.'], right: 0, n: 'should take away',
      why: '34 + 52 is right, but the story compares: 52 − 34.', pay: 'Compare? Take away!' }, 'learn', function () {
      PV.ask(sc, { kind: 'story', say: 'Fix it.', lines: ['Shmuli has 34 sefarim.', 'Moshe has 52.', 'How many <b>more</b> does Moshe have?'], op: '-', a: 52, b: 34, n: 18,
        whyOp: WHY.cmp + ' 52 − 34 = 18.', why: '34 to 40 is 6. 40 to 52 is 12. <b>18</b>.', pay: '18 more!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var a = R(31, 89), b = R(11, a - 10); while (a % 10 >= b % 10) { a = R(31, 89); b = R(11, a - 10); }
    var p = [R(25, 47), R(15, 49)], c = R(2, 8) * 100 + R(1, 8) * 10 + R(1, 9), lo = R(23, 57); while (lo % 10 === 0) lo++;
    var hi = (Math.floor(lo / 10) + R(2, 3)) * 10;
    var items = [
      { kind: 'sum', n: p[0] + p[1], places: 2, say: 'Add them.', show: big(p[0] + ' + ' + p[1]) },
      { kind: 'diff', n: a - b, places: 2, say: 'Take away.', show: big(a + ' − ' + b) },
      { kind: 'pad', n: hi - lo, say: 'Count up.', show: big(lo + ' + <span style="color:#e0452b">?</span> = ' + hi), why: 'Hop to the next ten, then by tens: <b>' + (hi - lo) + '</b>.' },
      story('cmp', true)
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
    var add = PV.log.product.filter(function (o) { return o.who === 'Add'; }), sub = PV.log.product.filter(function (o) { return o.who !== 'Add'; });
    PV.show(sc, STAGE.say('I can read a story and <em>choose</em>!') +
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zaidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your sorted stories</b></p><div class="product">' +
      '<div class="slip">+ Add<b>' + add.map(function (o) { return o.slip; }).join('<br>') + '</b></div><div class="slip">− Take away<b>' + sub.map(function (o) { return o.slip; }).join('<br>') + '</b></div></div>' +
      '<div class="home"><b>At home:</b> make up an add story and a take-away story for your family.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach'],['/pics/g2m-pinwheel-pastries-tray.webp','Rolled pastries on a baking tray'],['/pics/g2m-croissants-baking-tray.webp','Rows of croissants on a baking tray'],['/pics/g2m-cookies-cooling-rack.webp','Cookies cooling on a wire rack']], id: 'g2-word1', skill: 'I can tell if a story needs add or take away.', builds: 'Adding, taking away and counting up to 100', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
