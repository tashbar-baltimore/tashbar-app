/* v2/app/g2-math/word1.js: Grade 2 Math, Unit 2 (add and subtract within 100), Lesson 4, from 1.0 MATH.OPS (Grade 2 one-step word problems).
   I can tell if a story needs add or take away, and solve it. Builds on Unit 2 Lessons 1-3 (add, take away, count up).
   Story: getting the shul ready for a Kiddush. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var R = PV.rnd, P = PV.pick;
  var PIC = { scene: '/pics/core-f-l0306-today.webp', zaidy: '/pics/core-f-cast-zaidy.webp', dovid: '/pics/core-f-cast-dovid.webp', chaim: '/pics/core-f-cast-chaim.webp', avi: '/pics/core-f-cast-avi.webp', naftali: '/pics/core-f-cast-naftali.webp', eli: '/pics/core-f-cast-eli.webp' };
  var NAMES = ['Dovid', 'Avi', 'Chaim', 'Naftali', 'Shmuli', 'Yossi', 'Moshe', 'Eli'];
  var THINGS = ['rugelach', 'cups', 'chairs', 'napkins', 'plates', 'pretzels'];
  var big = function (s) { return '<div class="num" style="text-align:center;font-size:44px">' + s + '</div>'; };
  var WHY = { join: 'More came: <b>add</b>.', sep: 'Some went away: <b>take away</b>.', cmp: '"How many more" compares: <b>take away</b>.', need: 'He has some. Find the rest he needs: <b>take away</b>.', part: 'Find the part he got: <b>take away</b>.' };
  var nums = function (hard, sub) { for (;;) { var a = R(hard ? 24 : 21, hard ? 68 : 58), b = R(11, hard ? 39 : 30); if (sub && b >= a - 9) continue;
    var carry = sub ? (a % 10) < (b % 10) : (a % 10) + (b % 10) > 9; if (carry === hard && (!sub || a - b >= 10) && a + b < 100) return [a, b]; } };
  /* one story: kind join | sep | cmp | part */
  /* bold: show the clue words in bold (Together only; in practice, the mixed review and the check he must read the whole story) */
  var story = function (kind, hard, bold) {
    var n = P(NAMES), m = P(NAMES.filter(function (x) { return x !== n; })), t = P(THINGS), sub = kind !== 'join', p = nums(hard, sub), a = p[0], b = p[1], it;
    var B = function (w) { return bold ? '<b>' + w + '</b>' : w; };
    if (kind === 'join') it = { lines: [n + ' has ' + a + ' ' + t + '.', P(['He gets ' + b + ' more.', m + ' gives him ' + b + '.', 'He finds ' + b + '.']), 'How many ' + B('in all') + '?'], op: '+', a: a, b: b, n: a + b };
    if (kind === 'sep') it = { lines: [n + ' has ' + a + ' ' + t + '.', P(['He gives ' + b + ' away.', 'He uses ' + b + ' at the Kiddush.', 'He brings ' + b + ' to ' + m + '.']), 'How many are ' + B('left') + '?'], op: '-', a: a, b: b, n: a - b };
    if (kind === 'cmp') it = { lines: [n + ' has ' + a + ' ' + t + '.', m + ' has ' + b + '.', 'How many ' + B('more') + ' does ' + n + ' have?'], op: '-', a: a, b: b, n: a - b };
    if (kind === 'need') it = { lines: [n + ' needs ' + a + ' ' + t + '.', 'He has ' + b + '.', 'How many ' + B('more') + ' does he need?'], op: '-', a: a, b: b, n: a - b };
    if (kind === 'part') it = { lines: [n + ' had ' + b + ' ' + t + '.', 'Then he got some more.', 'Now he has ' + a + '.', 'How many did he ' + B('get') + '?'], op: '-', a: a, b: b, n: a - b };
    it.kind = 'story'; it.short = it.lines.join(' ').replace(/<[^>]+>/g, '');
    it.whyOp = WHY[kind] + ' ' + it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = ' + it.n + '.';
    it.why = it.a + (it.op === '+' ? ' + ' : ' − ') + it.b + ' = <b>' + it.n + '</b>.';
    return it;
  };
  var LEVELS = [
    { name: 'Level 1: add or take away?', n: 4, gen: function (k) { return story(['join', 'sep', 'sep', 'join'][k], false); } },
    { name: 'Level 2: with a trade', n: 4, gen: function (k) { return story(['sep', 'join', 'cmp', 'join'][k], true); } },
    { name: 'Level 3: tricky stories', n: 4, gen: function (k) { return story(['cmp', 'need', 'join', 'need'][k], k > 0); } }
  ];
  var checkSet = function () { return [story('join', true), story('sep', true), story('cmp', false), story('need', false), story('sep', false), story('cmp', true)]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'Kiddush in shul', run: function (sc) {
    PV.show(sc, STAGE.say('Help set up the <em>Kiddush</em>!') +
      '<div class="scene"><img src="' + PIC.scene + '" alt="Dovid and Zeidy take a tray out of the oven"><div class="side">' +
      '<p>Zeidy has <b>36</b> cups.</p><p>The gabbai brings <b>25</b> more.</p><p>Do we add or take away?</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Kiddush in shul', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'How many cups does Zeidy have first?', show: '<div class="story"><img src="' + PIC.zaidy + '" alt="Zeidy"><div><p>Zeidy has 36 cups.</p><p>The gabbai brings 25 more.</p></div></div>',
      opts: ['36 cups', '25 cups', '61 cups'], right: 0, n: '36', why: 'Zeidy has <b>36</b> first. The 25 come later. Add or take away? Let\'s learn!', pay: '36 first. Then 25 more come.' }, 'learn', PV.go);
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
      if (k < notes.length) PV.next('Show me', more); else { var ul = PV.$$('.steps')[0]; if (ul) ul.insertAdjacentHTML('afterend', '<div class="hpoint">' + end + '</div>'); else PV.fb('ok', end, false); PV.next(); var nb = document.getElementById('next'); if (nb && nb.scrollIntoView) nb.scrollIntoView({ block: 'nearest' }); } };   /* rule 14: the end of the worked example in its own box (no label: it is often the answer); Next scrolls into view when the screen is tall (FIX3-C review) */
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: add', run: function (sc) {
    worked(sc, 'Watch me read a story.', ['Dovid has 24 chairs.', 'Avi brings 13 more.', 'How many chairs in all?'], ['in all', 'more', ''],
      ['"In all" puts them together.', '"More" came. So we add.', '24 + 13 = <b>37</b> chairs.'], 'In all, more came: add.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: take away', run: function (sc) {
    worked(sc, 'Now a different story.', ['Zeidy has 50 rugelach.', 'The boys eat 18.', 'How many are left?'], ['left', 'eat 18', ''],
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
      opts: [{ name: 'Dovid', say: '72', pic: PIC.dovid }, { name: 'Eli', say: '30', pic: PIC.eli }, { name: 'Avi', say: '32', pic: PIC.avi }], right: 2,
      why: 'Dovid added. But plates went away! 52 − 20 = <b>32</b>. Eli took away 22.', pay: 'Avi took away: 32.' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the action word.', true]; var it = story('join', true, true); it.say = 'Read it. Then tap add or take away.'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { var it = story('cmp', false, true); it.say = '"How many more"? Think!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: sort 6 story cards into the add pile and the take-away pile */
  /* six cards no single word can sort: "more" is a take-away twice, one take-away says no "away", one add says no "more" */
  var CARDS = [['Moshe has 52 sefarim. Shmuli has 34. How many more does Moshe have?', '-', 'It compares two piles. Find the difference: <b>take away</b>.', 52, 34],
    ['Dovid needs 50 cups. He has 36. How many more does he need?', '-', 'He has some. Find the rest he needs: <b>take away</b>.', 50, 36],
    ['Avi has 18 chairs. Eli brings 12. How many chairs now?', '+', 'Eli brings chairs: the pile grows. <b>Add</b>.', 18, 12],
    ['There were 40 napkins. The boys used 15. How many now?', '-', 'The boys used some: the pile gets smaller. <b>Take away</b>.', 40, 15],
    ['Zeidy baked 24 rugelach. Then he baked 30. How many altogether?', '+', 'Two batches go together. <b>Add</b>.', 24, 30],
    ['Chaim had 25 pretzels. Now he has 17. How many did he eat?', '-', 'The pile got smaller. Find what is gone: <b>take away</b>.', 25, 17]];
  S.push({ id: 'big', sec: 'build', label: 'Sort the stories', run: function (sc) {
    var sel = -1, left = CARDS.length; window.__big = { sort: CARDS.map(function (c) { return c[1]; }) }; STAGE.item();
    PV.show(sc, '<div class="guide"><img src="' + PIC.zaidy + '" alt="Zeidy">' + STAGE.say('Tap a card. Then tap its pile.') + '</div>' +
      '<div class="sortcards">' + CARDS.map(function (c, i) { return '<button class="card" data-s="' + i + '">' + c[0] + '</button>'; }).join('') + '</div>' +
      '<div class="sortbins"><button class="bin" data-b="+"><b>+ Add</b><span></span></button><button class="bin" data-b="-"><b>− Take away</b><span></span></button></div>');
    PV.$$('[data-s]').forEach(function (b) { b.onclick = function () { PV.$$('[data-s]').forEach(function (x) { x.classList.remove('pick'); }); sel = +b.dataset.s; b.classList.add('pick'); }; });
    PV.$$('[data-b]').forEach(function (bin) { bin.onclick = function () {
      if (sel < 0) { PV.info('Tap a card first.'); return; }
      var c = CARDS[sel], card = PV.$('[data-s="' + sel + '"]');
      if (c[1] !== bin.dataset.b) { STAGE.wrong(bin); PV.fb('no', c[2]); return; }
      STAGE.right(bin); bin.querySelector('span').innerHTML += '<i>' + c[0] + '</i>'; card.remove(); sel = -1; left--;
      PV.log.product.push({ who: c[1] === '+' ? 'Add' : 'Take away', slip: c[0] });
      if (!left) { PV.fb('ok', 'All 6 sorted! You read every story, not one word.'); PV.lock(); PV.next(); } else PV.fb('ok', 'Yes! ' + left + ' to go.');
    }; });
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Sort the stories', run: function (sc) {
    var pick = [0, 1, 2, 3, 5], j = 0, one = function () {
      if (j >= pick.length) { PV.go(); return; }
      var c = CARDS[pick[j]], n = c[1] === '+' ? c[3] + c[4] : c[3] - c[4], sents = c[0].match(/[^.?]+[.?]/g).map(function (x) { return x.trim(); });
      PV.ask(sc, { kind: 'story', say: 'Solve card ' + (j + 1) + ' of ' + pick.length + '.', pic: PIC.zaidy, lines: sents, op: c[1], a: c[3], b: c[4], n: n,
        whyOp: c[2] + ' ' + c[3] + (c[1] === '+' ? ' + ' : ' − ') + c[4] + ' = ' + n + '.', why: c[3] + (c[1] === '+' ? ' + ' : ' − ') + c[4] + ' = <b>' + n + '</b>.' }, 'learn', function () { j++; one(); });
    };
    one();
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
      '<div class="donepic"><img src="' + PIC.scene + '" alt="Dovid and Zeidy bake together"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>Your sorted stories</b></p><div class="product">' +
      '<div class="slip">+ Add<b>' + add.map(function (o) { return o.slip; }).join('<br>') + '</b></div><div class="slip">− Take away<b>' + sub.map(function (o) { return o.slip; }).join('<br>') + '</b></div></div>' +
      '<div class="home"><b>At home:</b> make up an add story and a take-away story for your family.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ photos: [['/pics/g2m-rugelach-plate.webp','A plate piled with rugelach','rugelach'],['/pics/cn-food-pretzel.webp','A big soft pretzel','pretzel'], ['/pics/core-f-l0306-today.webp', 'A boy and Zeidy take a tray from the oven']], id: 'g2-word1', skill: 'I can tell if a story needs add or take away.', builds: 'Adding, taking away and counting up to 100', grower: { label: 'Kiddush tray', slots: 40 }, screens: S }); });
})();
