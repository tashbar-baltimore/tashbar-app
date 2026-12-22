/* v2/app/g5-math/pv6a.js: Grade 5 Math, place value to the billions and powers of ten (MATH.PV.L06.01 on the map; 5.NBT.A.1-2).
   I can read and build numbers to the billions, and multiply and divide by powers of ten. Builds on g4-math pv5a (numbers to a million) and pv5b (each place is 10 times the next).
   Story: Avraham Avinu was told to look at the stars and count them; the boys count the biggest numbers they know: the moon, the sun, light, people.
   The place chart groups 10 places by period (billions, millions, thousands, ones; pv.js). Big moment: five sky numbers built from words. Shared pieces: g4.js. */
(function () {
  var R = PV.rnd, F = PV.fmt, B = G4.big;
  var PIC = { scene: '/pics/big-dipper-and-north-star.webp', alt: 'A night sky full of bright stars above rocky mountains', crowd: '/pics/core-math-pv0502-today.webp', crowdAlt: 'Two boys look out from a balcony at a huge crowd filling a stadium for a siyum',
    chaim: '/pics/core-f-cast-chaim.webp', dovid: '/pics/core-f-cast-dovid.webp', eli: '/pics/core-f-cast-eli.webp' };
  var P = function (k) { return '10<sup>' + k + '</sup>'; };
  var Q = function (t) { return B(t.replace('?', '<span style="color:#e0452b">?</span>')); };
  /* number words to the billions: each period read like a small number, then its name */
  var words = function (n) { var per = ['', ' thousand', ' million', ' billion'], out = [], i = 0;
    while (n > 0) { var g = n % 1000; if (g) out.unshift(PV.words(g) + per[i]); n = Math.floor(n / 1000); i++; } return out.join(', ') || 'zero'; };
  /* a number with some zero places: digits d at random places, the rest 0 */
  var spread = function (len) { for (;;) { var s = ''; for (var i = 0; i < len; i++) s += i === 0 ? R(1, 9) : (Math.random() < .55 ? 0 : R(1, 9)); if (/0/.test(s.slice(1))) return +s; } };
  /* ---- THE PLACE CHART IN THE SKY (L68-REST 2026-12-22, check S1): the chart of ten places hangs in the night sky of the scene.
     He builds a number on it from its words (types each place), or he moves every digit left (× a power of ten) or right (÷) one place
     at a time and counts the moves himself: the answer is never shown before he checks. A first-try right answer lights one more star. ---- */
  var $1 = function (q) { return document.querySelector(q); }, $$1 = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  /* a screen with no scene (the big moment, the mixed review): the act brings the scene picture into the card and draws on it */
  var inl = function (sc) { if (document.querySelector('#pvspots')) return; var d = document.createElement('div'); d.id = 'pvspots';
    d.style.cssText = 'position:relative;width:min(100%,440px);aspect-ratio:960/628;margin:6px auto;border-radius:14px;overflow:hidden;background:url(' + PIC.scene + ') center/cover';
    var say = document.querySelector('.st-cmd'); if (say && say.parentNode) say.parentNode.insertBefore(d, say.nextSibling); };
  var PER = ['ones', 'thousands', 'millions', 'billions'];
  /* d: array of digits ('' for empty), cur: the place being typed (-1 none) */
  var drawChart = function (d, cur, note) { var L = d.length, out = '', i = 0, first = L % 3 || 3;
    var cell = function (i) { var p = L - 1 - i; return '<div data-pc="' + i + '" style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1cqh;cursor:pointer;pointer-events:auto">' +
      '<span style="font-weight:800;font-size:min(2.8cqw,10cqh);line-height:1;color:#cfe0ff">' + ['O', 'T', 'H'][p % 3] + '</span>' +
      '<b style="display:grid;place-items:center;width:100%;height:44cqh;border-radius:1.2cqw;background:' + (i === cur ? '#fff2b8' : '#fff8e6') + ';border:.5cqw solid ' + (i === cur ? '#e0452b' : '#e3cf9e') + ';font-weight:900;font-size:min(6.6cqw,30cqh);line-height:1;color:#2a1a08">' + (d[i] === '' ? '' : d[i]) + '</b></div>'; };
    while (i < L) { var len = i ? 3 : first, cs = ''; for (var j = i; j < i + len; j++) cs += cell(j);
      out += (i ? '<span style="align-self:flex-end;font-weight:900;font-size:min(6cqw,24cqh);line-height:1;color:#ffd970">,</span>' : '') +
        '<div style="flex:' + len + ' 1 0;min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:1.5cqh"><span style="text-align:center;font-weight:800;font-size:min(3.2cqw,11cqh);line-height:1;color:#ffd970;white-space:nowrap">' + PER[Math.floor((L - 1 - i) / 3)] + '</span>' +
        '<div style="display:flex;gap:.7cqw">' + cs + '</div></div>'; i += len; }
    var el = $1('#pvspots'); if (!el) return;
    el.innerHTML = '<div style="position:absolute;left:3%;top:6%;width:94%;height:40%;container-type:size;background:rgba(8,22,58,.86);border:2px solid #ffd970;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.45);pointer-events:none">' +
      '<div style="position:absolute;inset:6cqh 2cqw 17cqh;display:flex;gap:.6cqw;align-items:flex-end">' + out + '</div>' +
      '<div style="position:absolute;left:0;right:0;bottom:3cqh;text-align:center;font-weight:900;font-size:min(4cqw,12cqh);line-height:1.1;color:#fff">' + (note || '') + '</div></div>'; };
  var digits = function (v, L) { var s = String(v), d = []; for (var i = 0; i < L; i++) d.push(i < L - s.length ? '' : s[i - (L - s.length)]); return d; };
  /* build from words: he types each place on the chart */
  var buildAct = function (n, say, why) { var L = String(n).length;
    var it = { kind: 'skychart', act: true, drawn: 1, n: F(n), say: say || 'Build it on the chart.', short: 'build ' + F(n), why: why || words(n) + ' is <b>' + F(n) + '</b>. Each period gets three places: an empty place gets 0.',
      show: '<p class="num" style="text-align:center;font-size:24px;line-height:1.3">' + words(n) + '</p>' };
    it.draw = function (sc, head, finish) { var d = [], cur = 0, i; for (i = 0; i < L; i++) d.push('');
      var keys = ''; for (i = 1; i <= 10; i++) keys += '<button class="trade pv-key" data-pk="' + (i % 10) + '">' + (i % 10) + '</button>';
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns" id="pkb">' + keys + '<button class="trade pv-key" id="pkx" aria-label="erase">⌫</button><button class="trade" id="pkk">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var show = function () { drawChart(d, cur, 'Tap a place to change it.'); $$1('[data-pc]').forEach(function (c) { c.onclick = function () { cur = +c.dataset.pc; d[cur] = ''; show(); }; }); };
      $$1('[data-pk]').forEach(function (k) { k.onclick = function () { if (cur >= L) return; d[cur] = k.dataset.pk; cur = Math.min(cur + 1, L); STAGE.tone([[520 + 30 * cur, .05, .08, 'sine']]); show(); }; });
      $1('#pkx').onclick = function () { if (cur > 0 && (cur >= L || d[cur] === '')) cur--; d[cur] = ''; show(); };
      $1('#pkk').onclick = function () { if (d.some(function (x) { return x === ''; })) { PV.info('Fill every place. An empty place gets 0.'); return; }
        var v = +d.join(''); finish(v === n, F(v), $1('#pkk'), v === n ? it.why : F(v) + ' is not it. ' + it.why); };
      show(); };
    it.auto = function (wrong) { var s = String(n); if (wrong) s = s.slice(0, -1) + ((+s.slice(-1) + 1) % 10); s.split('').forEach(function (c) { $1('[data-pk="' + c + '"]').click(); }); $1('#pkk').click(); };
    return it; };
  /* move the digits: start (a number on the chart), k places, dir 1 = left (×), -1 = right (÷) */
  var moveAct = function (start, k, dir, say, show, short, why) { var L = 10, goal = dir > 0 ? start * Math.pow(10, k) : start / Math.pow(10, k);
    var it = { kind: 'skymove', act: true, drawn: 1, n: F(goal), say: say, show: show, short: short, why: why };
    it.draw = function (sc, head, finish) { var v = start, moved = 0;
      PV.show(sc, head + STAGE.say(it.say) + it.show + '<div class="hopbtns"><button class="trade" id="pml">◀ Move left</button><button class="trade" id="pmr">Move right ▶</button><button class="trade" id="pmk">Check</button></div>'); if ($1('#pvsc')) $1('#pvsc').classList.add('asking'); inl(sc);
      var draw = function () { drawChart(digits(v, L), -1, moved ? 'Moved ' + Math.abs(moved) + (Math.abs(moved) === 1 ? ' place ' : ' places ') + (moved > 0 ? 'left' : 'right') : 'Every digit moves together.'); };
      $1('#pml').onclick = function () { if (v * 10 >= 1e10) { PV.info('No more room on the chart.'); return; } v *= 10; moved++; STAGE.tone([[520 + 40 * Math.abs(moved), .05, .08, 'sine']]); draw(); };
      $1('#pmr').onclick = function () { if (v % 10) { PV.info('The ones digit would fall off. ' + (dir > 0 ? 'Move left.' : 'Look again.')); return; } v /= 10; moved--; STAGE.tone([[520 + 40 * Math.abs(moved), .05, .08, 'sine']]); draw(); };
      $1('#pmk').onclick = function () { finish(v === goal, F(v), $1('#pmk'), v === goal ? it.why : F(v) + ' is not it. ' + it.why); };
      draw(); };
    it.auto = function (wrong) { var m = k + (wrong ? (dir > 0 ? 1 : -1) : 0), i; for (i = 0; i < m; i++) $1(dir > 0 ? '#pml' : '#pmr').click(); $1('#pmk').click(); };
    return it; };
  var I = {
    build: function (len) { len = len || R(8, 10); return buildAct(spread(len)); },
    /* what is the red digit worth (millions and up) */
    worth: function (len) { len = len || R(9, 10); for (;;) { var s = String(spread(len)), i = R(0, len - 7); if (s[i] === '0') continue;
      var d = +s[i], p = len - 1 - i, v = d * Math.pow(10, p), str = F(+s), map = [], c = 0; for (var q = 0; q < str.length; q++) if (str[q] !== ',') map[c++] = q;
      var shown = str.split('').map(function (ch, k) { return k === map[i] ? '<span style="color:#e0452b">' + ch + '</span>' : ch; }).join('');
      return G4.shuf({ kind: 'pick', say: 'What is the red ' + d + ' worth?', show: B(shown), opts: G4.tens3(v, F), right: 0, n: F(v), short: 'the ' + d + ' in ' + str,
        why: 'The red ' + d + ' is in the ' + PV.PLACES10[10 - len + i] + ' place: <b>' + F(v) + '</b>.' }); } },
    pow: function (k) { k = k || R(2, 9); var n = Math.pow(10, k); return moveAct(1, k, 1, 'Make ' + P(k) + '. Start with 1. Move the digits.', Q(P(k) + ' = 1 × ' + P(k)), P(k),
      P(k) + ' is ' + k + ' tens multiplied: the 1 moves ' + k + ' places left. <b>' + F(n) + '</b>.'); },
    zeros: function () { var k = R(3, 9), n = Math.pow(10, k), right = P(k);
      return G4.shuf({ kind: 'pick', say: 'Which is the same as ' + F(n) + '?', show: B(F(n)), opts: G4.near3(k, 2).map(P), right: 0, n: right, short: F(n) + ' as a power',
        why: F(n) + ' has ' + k + ' zeros, so it is <b>' + right + '</b>.' }); },
    mul: function () { var a = PV.pick([R(2, 9), R(12, 99), R(101, 999)]), k = R(2, 6), n = a * Math.pow(10, k); while (n >= 1e10) { k--; n = a * Math.pow(10, k); }
      return moveAct(a, k, 1, F(a) + ' × ' + P(k) + '. Move the digits.', Q(F(a) + ' × ' + P(k) + ' = ?'), F(a) + ' × ' + P(k),
        '× ' + P(k) + ' moves every digit ' + k + ' places left. ' + k + ' zeros fill in: <b>' + F(n) + '</b>.'); },
    div: function () { var a = PV.pick([R(2, 9), R(12, 99), R(101, 999)]), k = R(2, 6), n = a * Math.pow(10, k);
      return moveAct(n, k, -1, F(n) + ' ÷ ' + P(k) + '. Move the digits.', Q(F(n) + ' ÷ ' + P(k) + ' = ?'), F(n) + ' ÷ ' + P(k),
        '÷ ' + P(k) + ' moves every digit ' + k + ' places right. ' + k + ' zeros drop off: <b>' + F(a) + '</b>.'); }
  };
  var LEVELS = [
    { name: 'Level 1: periods', n: 4, gen: function (k) { return [function () { return I.build(7); }, function () { return I.worth(9); }, function () { return I.build(8); }, function () { return I.pow(R(2, 4)); }][k](); } },
    { name: 'Level 2: powers of ten', n: 4, gen: function (k) { return [function () { return I.pow(); }, I.zeros, I.mul, I.div][k](); } },
    { name: 'Level 3: to the billions', n: 4, gen: function (k) { return [function () { return I.build(10); }, I.mul, function () { return I.worth(10); }, I.div][k](); } }
  ];
  var checkSet = function () { return [I.build(9), I.worth(), I.pow(), I.mul(), I.div(), I.build(10)]; };
  var S = [], box = { stars: 1 };
  S.push({ id: 'hook', sec: 'warm', label: 'Count the stars', run: function (sc) {
    PV.show(sc, STAGE.say('Can you <em>count the stars</em>?') + '<div class="scene"><img src="' + PIC.scene + '" alt="' + PIC.alt + '"><div class="side">' +
      '<p>Avraham Avinu looked up at the stars.</p><p>He was told: count them, if you can!</p><p>Our galaxy has billions.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'Count the stars', run: function (sc) {
    PV.ask(sc, { kind: 'pick', keep: true, say: 'Which number is one billion?', show: '', opts: ['1,000,000', '1,000,000,000', '1,000,000,000,000'], right: 1, n: '1,000,000,000',
      why: 'A thousand millions is a billion: a 1 and <b>9 zeros</b>, 1,000,000,000.', pay: 'One billion!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'words', places: 7, n: 4060200, say: 'Warm-up! Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">four million, sixty thousand, two hundred</p>', short: 'build 4,060,200',
      why: 'Four million, sixty thousand, two hundred is <b>4,060,200</b>.' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'pad', n: 35000, max: 7, say: 'Warm-up! What is 10 × 3,500?', show: Q('10 × 3,500 = ?'), why: 'Each digit moves one place left: <b>35,000</b>.' }, 'learn', PV.go);
  } });
  var periods = function (n, lit) { var s = F(n).split(','), names = ['billions', 'millions', 'thousands', 'ones'].slice(4 - s.length);
    return '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:6px 0">' + s.map(function (g, i) { return '<div style="text-align:center;padding:6px 10px;border-radius:12px;border:3px solid ' + (lit === i ? '#e0452b' : '#e3cf9e') + ';background:#fff8e6"><div style="font-size:34px;font-weight:800">' + g + '</div><small style="font-weight:800;color:#7a5a2e;text-transform:uppercase">' + names[i] + '</small></div>'; }).join('') + '</div>'; };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: periods', run: function (sc) {
    G4.worked(sc, 'Every three places make a <em>period</em>.', [periods(8100000000), periods(8100000000, 0), periods(8100000000, 1), periods(8100000000, 3)],
      ['People on Earth: about 8,100,000,000.', 'Read the left period: 8 billion.', 'Then the next: 100 million.', 'Empty periods are not read. Eight billion, one hundred million.'], '8,100,000,000: eight billion, one hundred million.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: powers of ten', run: function (sc) {
    G4.worked(sc, 'A <em>power of ten</em> counts the tens.', [B(P(3)), B(P(3) + ' = 10 × 10 × 10'), B(P(3) + ' = 1,000'), B(P(6) + ' = 1,000,000')],
      [P(3) + ': the small 3 is the exponent.', 'It means three 10s multiplied.', '10 × 10 × 10 = 1,000: three zeros.', 'So ' + P(6) + ' is a 1 and six zeros.'], 'The exponent tells how many zeros.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: times a power of ten', run: function (sc) {
    G4.worked(sc, '× ' + P(3) + ' moves digits <em>three places left</em>.', [B('35 × ' + P(3)), B('35 × 1,000'), B('35 × 1,000 = 35,000'), B('35,000 ÷ ' + P(3) + ' = 35')],
      ['35 × ' + P(3) + '. What is ' + P(3) + '?', P(3) + ' is 1,000.', 'Each digit moves three places left: 35,000.', 'Divide by ' + P(3) + ': three places right, 35.'], '35 × ' + P(3) + ' = 35,000.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Each period gets three places.', false];
    var it = { kind: 'words', places: 9, n: 238900000, say: 'Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">two hundred thirty-eight million, nine hundred thousand</p>', short: 'build 238,900,000',
      why: 'Two hundred thirty-eight million, nine hundred thousand is <b>238,900,000</b>.' }; it.pay = '238,900,000!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['The exponent counts the tens.', true];
    PV.ask(sc, { kind: 'who', say: 'What is ' + P(3) + '? Who\'s right?', show: B(P(3)),
      opts: [{ name: 'Dovid', say: '1,000', pic: PIC.dovid }, { name: 'Chaim', say: '30', pic: PIC.chaim }, { name: 'Eli', say: '100', pic: PIC.eli }], right: 0,
      why: P(3) + ' is 10 × 10 × 10 = <b>1,000</b>. Chaim did 10 × 3. Eli stopped at 10 × 10.', pay: 'Dovid is right!' }, 'learn', PV.go);
  } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Tap Move left four times.', true];
    var it = moveAct(6, 4, 1, '6 × ' + P(4) + '. Move the digits.', Q('6 × ' + P(4) + ' = ?'), '6 × ' + P(4), '× ' + P(4) + ' moves the 6 four places left: <b>60,000</b>.'); it.pay = '60,000!'; PV.ask(sc, it, 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Which period is the red digit in?', true]; PV.ask(sc, I.worth(10), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* five sky numbers: [what, the number] (all real, rounded) */
  var ORD = [['Miles light goes in one second', 186000], ['Miles from Earth to the moon', 238900], ['Miles from Earth to the sun', 93000000], ['Seconds in about 32 years', 1000000000], ['People on Earth, about', 8100000000]], oi = 0;
  S.push({ id: 'big', sec: 'build', label: 'Sky numbers', run: function bigRun(sc) {
    var o = ORD[oi], L = String(o[1]).length; window.__big = { ask: true }; STAGE.item();
    var it = { kind: 'words', places: L, n: o[1], say: o[0] + '. Build it.', show: '<p class="num" style="text-align:center;font-size:26px;line-height:1.3">' + words(o[1]) + '</p>', short: 'build ' + F(o[1]), why: words(o[1]) + ' is <b>' + F(o[1]) + '</b>.' }; it.pay = F(o[1]) + '!';
    PV.ask(sc, it, 'learn', function (ok) { if (!ok) { bigRun(sc); return; } PV.log.product.push({ who: o[0], slip: F(o[1]) }); oi++; if (oi < ORD.length) bigRun(sc); else PV.go(); },
      G4.bigHead(PIC.scene, PIC.alt, 'Five sky numbers. Build each one.'));
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Four billion, six million. What went wrong?', show: '<div class="guide" style="justify-content:center"><img src="' + PIC.dovid + '" alt="Dovid" style="width:84px;height:84px;border-radius:50%;object-fit:cover"></div><div class="num" style="text-align:center;font-size:30px">4,600,000,000 ?</div>',
      opts: ['The 6 is in the wrong place.', 'He needs one more comma.', 'Nothing. It is right.'], right: 0, n: 'wrong place',
      why: '4,600,000,000 is four billion, six hundred million. Six million: 4,006,000,000.', pay: 'Each period has three places!' }, 'learn', function () {
      var it = { kind: 'words', places: 10, n: 4006000000, say: 'Fix it. Build it on the chart.', show: '<p class="num" style="text-align:center;font-size:26px">four billion, six million</p>', short: 'build 4,006,000,000', why: 'Four billion, six million is <b>4,006,000,000</b>.' };
      PV.ask(sc, it, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    G4.mixed(sc, [
      { kind: 'ldiv', a: 852, b: 4, n: 213, r: 0, say: 'Divide 852 ÷ 4. Start on the left.', short: '852 ÷ 4', why: '8 ÷ 4 = 2. 5 ÷ 4 = 1, 1 left. 12 ÷ 4 = 3. <b>213</b>.' },
      { kind: 'mul2', a: 46, b: 23, n: 1058, say: 'Multiply 46 × 23.', short: '46 × 23', why: 'Row 1: 46 × 3 = 138. Row 2: 46 × 20 = 920. Add: <b>1,058</b>.' },
      { kind: 'pad', n: 480000, max: 7, say: 'What is 600 × 800?', show: Q('600 × 800 = ?'), why: '6 × 8 = 48, then four zeros: <b>480,000</b>.' },
      { kind: 'col', a: 70004, b: 2368, op: '-', n: 67636, say: 'Take away in columns.', short: '70,004 − 2,368', why: 'Trade across the zeros: <b>67,636</b>.' },
      I.mul()   /* today's skill in the mixed review (MISTAKES 7) */
    ]);
  } });
  G4.checkScreen(S, checkSet, box);
  G4.done(S, { say: 'You can read numbers to the <em>billions</em>!', pic: PIC.crowd, alt: PIC.crowdAlt, title: 'Your sky numbers', home: 'Ask someone at home how many people live in your city. Write it in periods.' }, box);
  window.addEventListener('DOMContentLoaded', function () { PV.run({ scene: { pic: PIC.scene, alt: PIC.alt,
    grows: { pieces: ['/pics/kabc-pic-star.webp'], size: 3.2, n: 12, at: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return [44 + i * 4.6, 52 + (i % 2) * 4, 0]; }) } },   /* one more star lights in the sky over the mountains */
    shufPicks: true, photos: [[PIC.scene, PIC.alt], [PIC.crowd, PIC.crowdAlt]], id: 'g5-pv6a', skill: 'I can read and build numbers to the billions, and use powers of ten.', builds: 'Numbers to a million, and each place is 10 times the next', grower: { label: 'Stars counted', slots: 40 }, screens: S }); });
})();
