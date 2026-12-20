/* v2/app/g7-math/int8.js: Level 7 Math, simple interest (MATH.ALG.L08.06 on the map; 7.RP.A.3, Pre-Algebra ch. 6).
   I can find simple interest. Builds on g7-math pct8 (percent of change).
   Story: Moshe keeps his bar mitzvah money in a savings account; the bank pays interest each year.
   RIBBIS: framed as a bank paying interest on savings. HoS 2026-12-20 answered the HOS QUESTION: interest may be taught; teach2
   says for a moment that a Jew may not charge a Jew interest (the issur of ribbis) without a heter iska, which a rav sets up.
   Model (traditional, RULES 18): I = P × r × t. P is the money put in, r the rate each year (5% = 0.05), t the time in years
   (6 months = ½ year). The total is P + I. Work backwards: r = I ÷ (P × t), t = I ÷ (P × r).
   Kinds: pad (interest, total, rate, years), pick (which account earns the most), who.
   Two-right test (PROMPT-V6 section 4): P is a multiple of $100, so every answer is whole dollars; the three accounts earn three
   different amounts; every key is worked from the words on the screen by docs/v2-all/program/l8-checks/chkl8e.js.
   Mistake met head-on: finding one year and forgetting the time. Big moment: Moshe's savings, five steps.
   Who's right? turn: Tzvi. Oops: Avrumi. */
(function () {
  var lastR = {}, R = function (a, b) { var v, k = a + ',' + b; do { v = PV.rnd(a, b); } while (b > a && v === lastR[k]); lastR[k] = v; return v; }, B = G4.big;
  var PIC = { scene: '/pics/coin-stacks-and-jar-sprouts.webp', alt: 'Stacks of coins growing taller from left to right with green sprouts, next to a glass jar full of coins',
    tzvi: '/pics/core-c45-cast-tzvi.webp', avrumi: '/pics/core-c45-cast-avrumi.webp', dovid: '/pics/core-c45-cast-dovid.webp', yehuda: '/pics/core-c45-cast-yehuda.webp' };
  var Bs = function (t) { var n = t.replace(/<[^>]*>/g, '').length; return B('<span style="font-size:' + (n > 22 ? '.52' : n > 16 ? '.6' : '.68') + 'em;white-space:nowrap">' + t + '</span>'); };
  var Q = '<span style="color:#e0452b">?</span>';
  var tell = function (t) { return '<div class="tstory">' + t + '</div>'; };
  var bagK = {}, kb = function (n, id) { var b = bagK[id] = bagK[id] || []; if (!b.length) { for (var i = 0; i < n; i++) b.push(i); b.sort(function () { return Math.random() - .5; }); } return b.pop(); };
  var M = function (v) { return '$' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var PS = [100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000], RS = [2, 3, 4, 5, 6, 8, 10];
  var acct = function () { return { p: PS[R(0, PS.length - 1)], r: RS[R(0, RS.length - 1)], t: R(1, 5) }; };
  var yrs = function (t) { return t === 1 ? '1 year' : t + ' years'; };
  var say3 = function (a) { return M(a.p) + ' at ' + a.r + '% a year for ' + yrs(a.t) + '.'; };
  var I = {
    /* the interest */
    int: function () { var a = acct(), i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: i, max: 4, say: 'How much interest?', show: tell(say3(a)) + Bs(kb(2, 'iw') ? 'I = ' + M(a.p) + ' × ' + a.r + '% × ' + a.t + ' = $' + Q : 'I = $' + Q), short: 'I ' + a.p,
        why: a.p + ' × 0.' + (a.r < 10 ? '0' + a.r : '1') + ' = ' + a.p * a.r / 100 + ' a year. × ' + a.t + ' = <b>' + M(i) + '</b>.' }; },
    /* the total */
    tot: function () { var a = acct(), i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: a.p + i, max: 5, say: 'How much is in the account then?', show: tell(say3(a)) + Bs('total = $' + Q), short: 'total ' + a.p,
        why: 'Interest: ' + a.p + ' × ' + a.r + '% × ' + a.t + ' = ' + i + '. ' + a.p + ' + ' + i + ' = <b>' + M(a.p + i) + '</b>.' }; },
    /* the rate */
    rate: function () { var a = acct(), i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: a.r, max: 2, say: 'What rate did the bank pay?', show: tell(M(a.p) + ' earned ' + M(i) + ' in ' + yrs(a.t) + '.') + Bs('r = ' + Q + '% a year'), short: 'rate',
        why: i + ' ÷ ' + a.t + ' = ' + i / a.t + ' a year. ' + i / a.t + ' ÷ ' + a.p + ' = <b>' + a.r + '%</b>.' }; },
    /* the years */
    time: function () { var a = acct(); a.t = R(2, 6); var i = a.p * a.r * a.t / 100;
      return { kind: 'pad', n: a.t, max: 2, say: 'How many years did it take?', show: tell(M(a.p) + ' at ' + a.r + '% a year earned ' + M(i) + '.') + Bs('t = ' + Q + ' years'), short: 'years',
        why: 'One year: ' + a.p * a.r / 100 + '. ' + i + ' ÷ ' + a.p * a.r / 100 + ' = <b>' + a.t + '</b> years.' }; },
    /* months */
    mon: function () { var a, mo; do { a = acct(); mo = PV.pick([6, 18, 30]); } while ((a.p * a.r * mo / 12) % 100);
      var i = a.p * a.r * mo / 1200;
      return { kind: 'pad', n: i, max: 4, say: 'How much interest? Months to years first.', show: tell(M(a.p) + ' at ' + a.r + '% a year for ' + mo + ' months.') + Bs(mo + ' months = ' + mo / 12 + ' years'), short: 'months ' + mo,
        why: mo + ' months = ' + mo / 12 + ' years. ' + a.p + ' × ' + a.r + '% = ' + a.p * a.r / 100 + ' a year. × ' + mo / 12 + ' = <b>' + M(i) + '</b>.' }; },
    /* which account earns the most? */
    best: function () { var A, e; do { A = [acct(), acct(), acct()]; e = A.map(function (a) { return a.p * a.r * a.t; }); } while (new Set(e).size < 3);
      var mx = Math.max.apply(null, e), L = ['Account A', 'Account B', 'Account C'];
      return { kind: 'pick', keep: true, say: 'Which account earns the most interest?', show: A.map(function (a, j) { return tell(L[j] + ': ' + say3(a)); }).join(''), opts: L, right: e.indexOf(mx), n: L[e.indexOf(mx)], short: 'best',
        why: A.map(function (a, j) { return 'ABC'[j] + ': ' + M(e[j] / 100); }).join(', ') + '. <b>' + L[e.indexOf(mx)] + '</b>.' }; }
  };
  var LEVELS = [
    { name: 'Level 1: the interest', n: 6, gen: function (k) { return [I.int, I.int, I.tot, I.int, I.tot, I.best][k](); } },
    { name: 'Level 2: rate and years', n: 6, gen: function (k) { return [I.rate, I.int, I.time, I.tot, I.rate, I.best][k](); } },
    { name: 'Level 3: months', n: 6, gen: function (k) { return [I.mon, I.time, I.best, I.mon, I.rate, I.tot][k](); } }
  ];
  var checkSet = function () { return [I.int(), I.tot(), I.rate(), I.time(), I.mon(), I.best()]; };
  var S = [], bx = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Moshe\'s savings', run: function (sc) {
    PV.show(sc, STAGE.say('Money that <em>grows</em>!') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Moshe puts his bar mitzvah money in the bank.</p><p>It is a savings account.</p><p>Each year, the bank pays him a little more.</p><p>That is called interest.</p></div></div>');
    PV.next('Let\'s see how much');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Moshe\'s savings', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'The bank pays 5% a year. How much?', show: tell('Moshe has $400 in the bank for 1 year.'), opts: ['$20', '$5', '$405'], right: 0, n: '$20',
      why: '5% of 400: 400 ÷ 100 × 5 = <b>$20</b>.', pay: '$20!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 10, max: 2, say: 'Warm-up! Find the percent.', show: Bs('5% of 200 = ' + Q), short: '5% of 200', why: '200 ÷ 100 × 5 = <b>10</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 25, max: 3, say: 'Warm-up! What percent up?', show: Bs('$20 → $25: ' + Q + '% up'), short: '20 to 25', why: 'Up 5. 5 ÷ 20 = <b>25%</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: the words', run: function (sc) {
    G4.worked(sc, 'Interest: the bank <em>pays you</em>.', [Bs('P: money put in'), Bs('r: percent a year'), Bs('t: time in years')],
      ['P is the money you put in: $400.', 'r is the rate each year: 5%.', 't is how many years: 3.'], 'P, r and t.');
  } });
  /* HoS 2026-12-20: "Interest is perfectly acceptable to teach about, but it should be noted that Jews cannot charge interest without doing a heter
     iska ... teach about a heter iska also for a moment in the lesson, and ... the Isser of Ribis for a moment." */
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: the Torah\'s rule', run: function (sc) {
    G4.worked(sc, 'The Torah\'s rule: <em>ribbis</em>.', [Bs('No ribbis'), Bs('Heter iska')],
      ['A Jew may not charge a Jew interest. This is the issur of ribbis. Paying it is forbidden too.',
       'A heter iska makes the loan a partnership. A rav sets it up. Then a profit is allowed. Ask a rav each time.'], 'No ribbis without a heter iska.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: one year', run: function (sc) {
    G4.worked(sc, 'One year: a <em>percent</em> of P.', [Bs('5% of $400'), Bs('400 × 0.05 = 20')],
      ['The bank pays 5% each year.', '5% = 0.05. 400 × 0.05 = $20 a year.'], 'One year: P × r.');
  } });
  S.push({ id: 'teach4', sec: 'learn', label: 'Learn: many years', run: function (sc) {
    G4.worked(sc, '<em>I = P × r × t</em>.', [Bs('I = 400 × 0.05 × 3'), Bs('= 20 × 3 = 60')],
      ['Three years: $20 each year.', '20 × 3 = $60 of interest.'], 'Interest = P × r × t.');
  } });
  S.push({ id: 'teach5', sec: 'learn', label: 'Learn: the total', run: function (sc) {
    G4.worked(sc, 'The total: P <em>plus</em> interest.', [Bs('$400 + $60 = $460')],
      ['After 3 years, Moshe has his $400 and $60 more: $460.'], 'Total = P + I.');
  } });
  S.push({ id: 'teach6', sec: 'learn', label: 'Learn: months', run: function (sc) {
    G4.worked(sc, 'Months? Change to <em>years</em>.', [Bs('6 months = ½ year'), Bs('20 × ½ = 10'), Bs('18 months = 1½ years')],
      ['A year has 12 months. 6 months is half a year.', 'Half of $20 is $10.', '18 months is 1.5 years: 20 × 1.5 = 30.'], 'Months ÷ 12 = years.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['One year first, then times the years.', false]; PV.ask(sc, I.int(), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Interest, then add P.', true];
    PV.ask(sc, { kind: 'who', say: 'How much is in the account? Who\'s right?', show: tell('$500 at 4% a year for 2 years.'),
      opts: [{ name: 'Dovid', say: '$40. 500 × 4% × 2.', pic: PIC.dovid }, { name: 'Yehuda', say: '$520. One year only.', pic: PIC.yehuda }, { name: 'Tzvi', say: '$540. $500 + $40.', pic: PIC.tzvi }], right: 2,
      why: 'Interest: 500 × 0.04 × 2 = 40. Total: 500 + 40 = <b>$540</b>. Dovid stopped at the interest. Yehuda took one year.', pay: 'Tzvi is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Find the interest, then add P.', true]; PV.ask(sc, I.tot(), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Interest for one year, then divide.', true]; PV.ask(sc, I.rate(), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  var MY = [
    { kind: 'pad', n: 36, max: 3, who: 'One year', say: 'Interest for one year?', show: tell('Moshe saves $1,200 at 3% a year.') + Bs('1,200 × 3% = $' + Q), short: 'savings 1', why: '1,200 × 0.03 = <b>$36</b>.', pay: '$36!' },
    { kind: 'pad', n: 144, max: 4, who: 'Four years', say: 'Interest for 4 years?', show: tell('$1,200 at 3% a year for 4 years.') + Bs('I = $' + Q), short: 'savings 2', why: '36 × 4 = <b>$144</b>.', pay: '$144!' },
    { kind: 'pad', n: 1344, max: 5, who: 'The total', say: 'How much after 4 years?', show: tell('$1,200 at 3% a year for 4 years.') + Bs('total = $' + Q), short: 'savings 3', why: '1,200 + 144 = <b>$1,344</b>.', pay: '$1,344!' },
    { kind: 'pad', n: 5, max: 2, who: 'A better rate', say: 'Another bank pays $60 a year. What rate?', show: tell('$1,200 earns $60 in 1 year.') + Bs('r = ' + Q + '% a year'), short: 'savings 4', why: '60 ÷ 1,200 = 0.05 = <b>5%</b>.', pay: '5%!' },
    { kind: 'pad', n: 5, max: 2, who: 'How long', say: 'At 3%, how many years to earn $180?', show: tell('$1,200 at 3% a year earned $180.') + Bs('t = ' + Q + ' years'), short: 'savings 5', why: '$36 a year. 180 ÷ 36 = <b>5</b> years.', pay: '5 years!' }
  ], mi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Moshe\'s savings', run: function bigRun(sc) {
    var hd = G4.bigHead(PIC.scene, PIC.alt, 'Moshe\'s savings, five steps.'); window.__big = { ask: true }; STAGE.item();
    PV.ask(sc, Object.assign({}, MY[mi]), 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: MY[mi].who, slip: MY[mi].pay.replace('!', '') }); mi++; if (mi < MY.length) bigRun(sc); else PV.go(); }, hd);
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, G4.shuf({ kind: 'pick', say: 'Interest for 3 years. What went wrong?', show: tell('$400 at 5% a year for 3 years.') + G4.oopsShow(PIC.avrumi, 'Avrumi', 'I = $20 ?'),
      opts: ['He found one year. Times 3 years: $60.', 'He should add the 5 and 3: 8% of 400.', 'Nothing. 5% of 400 is $20.'], right: 0, n: 'one year',
      why: '$20 is one year. The time is 3 years: 20 × 3.', pay: 'Times the years!' }), 'learn', function () {
      PV.ask(sc, { kind: 'pad', n: 60, max: 3, say: 'Fix it. How much interest?', show: tell('$400 at 5% a year for 3 years.') + Bs('I = $' + Q), short: 'fix', why: '400 × 0.05 × 3 = <b>$60</b>.' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      I.tot(),   /* today's skill in the mixed review (MISTAKES 7) */
      { kind: 'pad', n: 25, max: 3, say: 'What percent up?', show: Bs('$40 → $50: ' + Q + '% up'), short: '40 to 50', why: 'Up 10. 10 ÷ 40 = <b>25%</b>.' },
      { kind: 'pad', n: 9, max: 2, say: 'Area of the circle, in π?', show: Bs('r = 3. A = ' + Q + 'π'), short: 'circle', why: 'π × 3² = <b>9π</b>.' },
      { kind: 'pad', n: 20, max: 2, say: 'Use the map scale. How many metres?', show: tell('On the map, 1 cm stands for 5 m.') + Bs('4 cm = ' + Q + ' m'), short: 'scale', why: '4 × 5 = <b>20</b> m.' },
      { kind: 'pad', n: 5, max: 2, neg: true, say: 'Solve. What is x?', show: Bs('3x − 4 = 11'), short: '3x − 4 = 11', why: '3x = 15. x = <b>5</b>.' }
    ]);
  } });
  G4.checkScreen(S, checkSet, bx);
  G4.done(S, { say: '<em>I = P × r × t</em>. Total = P + I.', pic: PIC.scene, alt: PIC.alt, title: 'Moshe\'s savings', home: 'Ask a parent what rate a bank pays on savings.' }, bx);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ shufPicks: true, photos: [[PIC.scene, PIC.alt]], id: 'g7-int8', skill: 'I can find simple interest.', builds: 'Level 7: percent of change', grower: { label: 'Dollars', slots: 40 }, screens: S }); });
})();
