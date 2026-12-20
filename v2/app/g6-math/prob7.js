/* v2/app/g6-math/prob7.js: Level 6 Math, probability: simple and compound events (MATH.STAT.L08.02 on the map; 7.SP.C.5-8, Harcourt ch. 23).
   I can find the chance of an event as a fraction, and count the outcomes of two events. Builds on g6-math fdp7 (fractions).
   Story: Chanukah night: Zeidy's dreidels (nun, gimmel, hei, shin: four equal sides) and a bag of coloured tiles. We only count
   sides and tiles: no playing for money (no gambling words).
   Model (traditional): chance = the ways it can happen ÷ all the ways, as a fraction; 0 impossible, 1/2 as likely as not, 1 certain;
   two events: every outcome of one goes with every outcome of the other, so multiply (a table shows all of them); about how many
   times = the number of tries × the chance.
   Kinds: pad (top or bottom of a fraction, the number of outcomes, a count in the table, about how many), pick (impossible / as
   likely as not / certain; the chance of a dreidel event), who.
   Two-right test (PROMPT-V6 section 4): every 'likely' story is exactly 0, 1/2 or 1; the dreidel pick offers 1/4, 1/2, 3/4, and each
   event has one of them; the table counts are worked from the drawn table by docs/v2-all/program/l6-checks/chkl6d.js.
   Mistake met head-on: two dreidels give 4 + 4 = 8 outcomes. Big moment: five dreidel questions on Chanukah night.
   Who's right? turn: Yehuda (vol7 Binyamin, quad7 Avrumi). Oops: Dovid. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/wooden-dreidels.webp', alt: 'Three wooden dreidels with Hebrew letters on their sides',
    yehuda: '/pics/core-c45-cast-yehuda.webp', dovid: '/pics/core-c45-cast-dovid.webp', tzvi: '/pics/core-c45-cast-tzvi.webp' };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var LET = ['נ', 'ג', 'ה', 'ש'], NM = ['nun', 'gimmel', 'hei', 'shin'];
  var KEY = '<p style="text-align:center;font-size:17px;margin:2px 0">נ nun · ג gimmel · ה hei · ש shin</p>';
  var COL = { red: '#d9473b', blue: '#2f6fc0', green: '#3a9a4a', yellow: '#e8b52b' };
  /* a bag of tiles: counts drawn as tiles, with the number of each under it */
  var bag = function (c) { var h = '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin:6px 0" data-bag="' + Object.keys(c).map(function (k) { return k + ':' + c[k]; }).join(',') + '">';
    Object.keys(c).forEach(function (k) { if (!c[k]) return; var t = ''; for (var i = 0; i < c[k]; i++) t += '<span style="display:inline-block;width:18px;height:18px;margin:2px;border-radius:4px;background:' + COL[k] + ';border:2px solid rgba(0,0,0,.25)"></span>';
      h += '<div style="text-align:center;max-width:120px"><div>' + t + '</div><b style="font-size:18px">' + c[k] + ' ' + k + '</b></div>'; });
    return h + '</div>'; };
  /* the table of two dreidels: row = the first dreidel, column = the second */
  var td = 'style="border:2px solid #e3cf9e;padding:3px 8px;font-size:20px;text-align:center"';
  var table = function () { var h = '<table data-table="dd" style="margin:6px auto;border-collapse:collapse;background:#fff"><tr><th ' + td + '>1st \\ 2nd</th>' + LET.map(function (l) { return '<th ' + td + '>' + l + '</th>'; }).join('') + '</tr>';
    LET.forEach(function (a) { h += '<tr><th ' + td + '>' + a + '</th>' + LET.map(function (b) { return '<td ' + td + '>' + a + b + '</td>'; }).join('') + '</tr>'; });
    return h + '</table>' + KEY; };
  /* the dreidel-and-coin table (teach) */
  var table2 = function () { var h = '<table style="margin:6px auto;border-collapse:collapse;background:#fff"><tr><th ' + td + '></th><th ' + td + '>heads</th><th ' + td + '>tails</th></tr>';
    LET.forEach(function (a) { h += '<tr><th ' + td + '>' + a + '</th><td ' + td + '>' + a + ' heads</td><td ' + td + '>' + a + ' tails</td></tr>'; }); return h + '</table>' + KEY; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var WORDS = ['Impossible', 'As likely as not', 'Certain'];
  var I = {
    /* the chance of one colour, as a fraction (fill in the top or the bottom) */
    bag: function () { var c = { red: R(1, 6), blue: R(1, 6), green: R(0, 4) }, T = c.red + c.blue + c.green, k = PV.pick(['red', 'blue']), top = kb(2, 'bag');
      return { kind: 'pad', n: top ? c[k] : T, max: 2, say: 'Pick one tile. Chance of ' + k + '?', show: bag(c) + B('<span style="font-size:.8em">' + (top ? Q + '/' + T : c[k] + '/' + Q) + '</span>'), short: 'chance ' + k + ' ' + c[k] + ' of ' + T,
        why: c[k] + ' ' + k + ' tiles out of ' + T + ' in all: <b>' + c[k] + '/' + T + '</b>.' }; },
    /* not this colour */
    not: function () { var c = { red: R(1, 5), blue: R(1, 5), yellow: R(1, 5) }, T = c.red + c.blue + c.yellow, k = PV.pick(['red', 'blue', 'yellow']);
      return { kind: 'pad', n: T - c[k], max: 2, say: 'Chance it is NOT ' + k + '? Fill in the top.', show: bag(c) + B('<span style="font-size:.8em">' + Q + '/' + T + '</span>'), short: 'not ' + k,
        why: T + ' − ' + c[k] + ' = ' + (T - c[k]) + ' tiles are not ' + k + ': <b>' + (T - c[k]) + '/' + T + '</b>.' }; },
    /* a dreidel event: 1/4, 1/2 or 3/4 */
    dreidel: function () { var k = kb(3, 'dr'), s = R(0, 3), o = (s + R(1, 3)) % 4;
      var ev = [NM[s], NM[s] + ' or ' + NM[o], 'not ' + NM[s]][k];
      return { kind: 'pick', say: 'Spin once. Chance of ' + ev + '?', show: B('<span style="font-size:.7em">נ ג ה ש</span>') + KEY, opts: ['1/4', '1/2', '3/4'], right: k, n: ['1/4', '1/2', '3/4'][k], short: 'dreidel ' + ev,
        why: ['1 side of 4: <b>1/4</b>.', '2 sides of 4: 2/4 = <b>1/2</b>.', '3 sides of 4: <b>3/4</b>.'][k] }; },
    /* impossible, as likely as not, certain */
    words: function () { var k = kb(3, 'w'), n = R(2, 6) * 2, c = PV.pick(['red', 'blue', 'green']), o = c === 'red' ? 'blue' : 'red', s;
      if (k === 0) s = 'A bag has ' + n + ' ' + c + ' tiles. Pick one. It is ' + o + '.';
      else if (k === 1) s = 'A bag has ' + n / 2 + ' ' + c + ' and ' + n / 2 + ' ' + o + ' tiles. Pick one. It is ' + c + '.';
      else s = 'A bag has ' + n + ' ' + c + ' tiles. Pick one. It is ' + c + '.';
      return { kind: 'pick', say: 'How likely is it?', show: tell(s), opts: WORDS.slice(), right: k, n: WORDS[k], short: 'likely ' + k + ' ' + n,
        why: ['There are no ' + o + ' tiles: 0, <b>impossible</b>.', 'Half are ' + c + ': 1/2, <b>as likely as not</b>.', 'Every tile is ' + c + ': 1, <b>certain</b>.'][k] }; },
    /* how many outcomes for two events */
    outs: function () { var T = [['a dreidel', 4], ['a coin', 2], ['a number cube (1 to 6)', 6], ['a spinner with 3 equal parts', 3], ['a spinner with 5 equal parts', 5]], a = R(0, 4), b; do { b = R(0, 4); } while (b === a);
      if (R(0, 2) === 0) b = a;
      var n = T[a][1] * T[b][1];
      return { kind: 'pad', n: n, max: 2, say: 'How many outcomes in all?', show: tell('Spin or toss ' + T[a][0] + ' and ' + (b === a ? 'another one' : T[b][0]) + '.'), short: 'outcomes ' + T[a][1] + ' × ' + T[b][1],
        why: 'Each of the ' + T[a][1] + ' goes with each of the ' + T[b][1] + ': ' + T[a][1] + ' × ' + T[b][1] + ' = <b>' + n + '</b>.' }; },
    /* count in the table of two dreidels */
    count: function () { var k = kb(4, 'ct'), s = R(0, 3), L = LET[s];
      var ev = [['both land the same', 4], ['at least one is ' + NM[s], 7], ['neither is ' + NM[s], 9], ['the first is ' + NM[s], 4]][k];
      return { kind: 'pad', n: ev[1], max: 2, say: 'Two dreidels. How many: ' + ev[0] + '?', show: table(), short: 'table ' + ev[0],
        why: ['ננ, גג, הה, שש: <b>4</b>.', 'Its row has 4, its column has 4, and ' + L + L + ' is in both: 4 + 4 − 1 = <b>7</b>.', '3 sides on each: 3 × 3 = <b>9</b>.', 'One row of the table: <b>4</b>.'][k] }; },
    /* chance of two at once: 1/? */
    two: function () { var T = [['dreidel', 4, NM[R(0, 3)]], ['coin', 2, PV.pick(['heads', 'tails'])], ['number cube', 6, String(R(1, 6))]], a = R(0, 2), b = R(0, 2), n = T[a][1] * T[b][1];
      return { kind: 'pad', n: n, max: 2, say: 'Chance of both? Fill in the bottom.', show: tell('Spin or toss a ' + T[a][0] + ' and a ' + (b === a ? 'second ' : '') + T[b][0] + '. You want ' + T[a][2] + ' and ' + T[b][2] + '.') + B('<span style="font-size:.8em">1/' + Q + '</span>'), short: 'both ' + T[a][2] + ' ' + T[b][2],
        why: T[a][1] + ' × ' + T[b][1] + ' = ' + n + ' outcomes, and 1 is the one you want: <b>1/' + n + '</b>.' }; },
    /* about how many times */
    expect: function () { if (R(0, 1)) { var t = R(2, 10) * 4, s = NM[R(0, 3)];
        return { kind: 'pad', n: t / 4, max: 2, say: 'About how many times ' + s + '?', show: tell('Spin a dreidel ' + t + ' times.'), short: 'expect ' + t + ' spins',
          why: 'The chance is 1/4. ' + t + ' ÷ 4 = <b>' + t / 4 + '</b>.' }; }
      var c = { red: R(1, 4), blue: R(1, 4) }, T = c.red + c.blue, g = gcd(c.red, T), m = R(2, 6) * (T / g) * (T / g === 1 ? 2 : 1);
      while (m * c.red / T > 99) m -= T / g;
      return { kind: 'pad', n: m * c.red / T, max: 2, say: 'About how many times red?', show: bag(c) + tell('Pick a tile and put it back, ' + m + ' times.'), short: 'expect red ' + m,
        why: 'The chance is ' + c.red + '/' + T + '. ' + m + ' ÷ ' + T + ' × ' + c.red + ' = <b>' + m * c.red / T + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: one pick', n: 6, gen: function (k) { return [I.bag, I.words, I.dreidel, I.not, I.bag, I.words][k](); } },
    { name: 'Level 2: two at once', n: 6, gen: function (k) { return [I.outs, I.count, I.two, I.dreidel, I.count, I.outs][k](); } },
    { name: 'Level 3: about how many', n: 6, gen: function (k) { return [I.expect, I.count, I.not, I.two, I.expect, I.count][k](); } }
  ];
  var checkSet = function () { return [I.bag(), I.words(), I.dreidel(), I.outs(), I.count(), I.expect()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Chanukah night', run: function (sc) {
    PV.show(sc, STAGE.say('Chanukah: Zeidy\'s <em>dreidels</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Zeidy spins a dreidel.</p><p>It has four sides: nun, gimmel, hei, shin.</p><p>Which side will it land on?</p><p>Nobody knows. But we can find the chance.</p></div></div>');
    PV.next('Let\'s find it');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Chanukah night', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which is more likely?', show: tell('Zeidy spins once.'), opts: ['Gimmel', 'Not gimmel', 'They are the same'], right: 1, n: 'Not gimmel',
      why: 'Gimmel is 1 side. Not gimmel is 3 sides: <b>not gimmel</b>.', pay: '3 sides beat 1!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 1, max: 1, say: 'Warm-up! Make it simple. Fill in the top.', show: B('4/8 = ' + Q + '/2'), short: '4/8', why: '4/8: divide top and bottom by 4: <b>1/2</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 75, max: 2, say: 'Warm-up! Change it to a percent.', show: B('3/4 = ' + Q + '%'), short: '3/4 to %', why: '3/4 = 75/100 = <b>75%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the chance', run: function (sc) {
    G4.worked(sc, 'Chance: <em>ways it happens</em> ÷ all ways.', [bag({ red: 2, blue: 3 }), B('2 red'), B('5 tiles in all'), B('2/5')],
      ['A bag: 2 red and 3 blue tiles.', 'Ways to get red: 2.', 'All the ways: 5.', 'The chance of red is 2/5.'], 'Chance = the ways it can happen ÷ all the ways.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: 0 to 1', run: function (sc) {
    G4.worked(sc, 'Every chance is from <em>0 to 1</em>.', [bag({ blue: 4 }), bag({ red: 2, blue: 2 }), bag({ blue: 4 })],
      ['4 blue tiles. Red? It can\'t happen: 0, impossible.', '2 red, 2 blue. Red? 2/4 = 1/2: as likely as not.', '4 blue tiles. Blue? It must happen: 1, certain.'], '0 impossible · 1/2 as likely as not · 1 certain.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: two at once', run: function (sc) {
    G4.worked(sc, 'Two at once: <em>multiply</em>.', [tell('Spin a dreidel and toss a coin.'), table2(), B('4 × 2 = 8')],
      ['A dreidel has 4 sides. A coin has 2.', 'Each side goes with heads and with tails.', 'All the outcomes: 4 × 2 = 8.'], 'Outcomes of two: multiply.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: about how many', run: function (sc) {
    G4.worked(sc, 'About <em>how many</em> times?', [tell('Spin a dreidel 40 times.'), B('Chance of shin: 1/4'), B('40 ÷ 4 = 10')],
      ['Zeidy spins 40 times.', 'Shin is 1 side of 4.', 'About 10 shins. Not always exactly 10!'], 'Tries × the chance.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count that colour. Count them all.', false]; PV.ask(sc, I.bag(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Out of how many tiles?', true];
    PV.ask(sc, { kind: 'who', say: 'Chance of red? Who\'s right?', show: bag({ red: 3, blue: 5 }),
      opts: [{ name: 'Dovid', say: '3/5. There are 3 red and 5 blue.', pic: PIC.dovid }, { name: 'Tzvi', say: '1/2. It is red or blue.', pic: PIC.tzvi }, { name: 'Yehuda', say: '3/8. 3 red of 8 tiles.', pic: PIC.yehuda }], right: 2,
      why: '3 red of 8 tiles in all: <b>3/8</b>. Dovid compared red to blue. Tzvi counted colours, not tiles.', pay: 'Yehuda is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Multiply the outcomes.', true]; PV.ask(sc, I.outs(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Count the boxes in the table.', true]; PV.ask(sc, I.count(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five dreidel questions on Chanukah night */
  var MY = [
    { kind: 'pad', n: 3, max: 1, say: 'Step 1: chance of not shin? Fill in the top.', show: B('<span style="font-size:.8em">' + Q + '/4</span>'), short: 'not shin', why: 'Nun, gimmel, hei: 3 of 4. <b>3/4</b>.', pay: '3/4!' },
    { kind: 'pad', n: 16, max: 2, say: 'Step 2: two dreidels. How many outcomes?', show: tell('Zeidy and Yehuda each spin a dreidel.'), short: 'outcomes', why: '4 × 4 = <b>16</b>.', pay: '16!' },
    { kind: 'pad', n: 16, max: 2, say: 'Step 3: chance both are nun? Fill in the bottom.', show: B('<span style="font-size:.8em">1/' + Q + '</span>'), short: 'both nun', why: 'ננ is 1 of 16: <b>1/16</b>.', pay: '1/16!' },
    { kind: 'pad', n: 7, max: 1, say: 'Step 4: at least one hei?', show: table(), short: 'one hei', why: '4 in its row, 4 in its column, הה counted once: <b>7</b>.', pay: '7!' },
    { kind: 'pad', n: 20, max: 2, say: 'Step 5: 80 spins. About how many gimmels?', show: tell('Zeidy spins one dreidel 80 times.'), short: '80 spins', why: '80 ÷ 4 = <b>20</b>.', pay: '20!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Chanukah night', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Five dreidel questions.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: 'Step ' + (mi + 1), slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'What went wrong here?', show: G4.oopsShow(PIC.dovid, 'Dovid', 'Two dreidels: 4 + 4 = 8 outcomes ?'),
      opts: ['He added. Each side goes with 4 others: 4 × 4.', 'He should count one dreidel only: 4 outcomes in all.', 'Nothing. Two dreidels have 8 outcomes.'], right: 0, n: 'added, not multiplied',
      why: 'נ goes with נ, ג, ה and ש. So does each side: 4 × 4 = 16.', pay: 'Two at once: multiply!' }, 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 16, max: 2, say: 'Fix it. How many outcomes?', show: table(), short: 'fix', why: '4 × 4 = <b>16</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'pad', n: 40, max: 2, say: 'Change it to a percent.', show: B('2/5 = ' + Q + '%'), short: '2/5 to %', why: '2/5 = 40/100 = <b>40%</b>.' },
      { kind: 'pad', n: 30, max: 2, say: 'Volume in cubic inches?', show: tell('A box is 5 in long, 2 in wide and 3 in high.'), short: 'V 5 2 3', why: '5 × 2 × 3 = <b>30</b>.' },
      I.outs(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 7, max: 2, say: 'What is the median?', show: tell('Chanukah candles sold: 4, 9, 7, 3, 8.'), short: 'median', why: '3, 4, 7, 8, 9. The middle: <b>7</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'What does 1 box cost?', show: tell('4 boxes of Chanukah candles cost $36.'), short: '36 ÷ 4', why: '$36 ÷ 4 = <b>$9</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: 'Chance: <em>ways</em> ÷ all ways. Two at once: multiply.', pic: PIC.scene, alt: PIC.alt, title: 'Your Chanukah night', home: 'Toss a coin 20 times. Count the heads. Is it about 10?' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g6-prob7', skill: 'I can find the chance of an event, and count the outcomes of two events.', builds: 'Level 6: fractions, decimals and percents', grower: { label: 'Spins', slots: 40 }, screens: S }); });
})();
