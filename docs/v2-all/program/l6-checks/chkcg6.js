/* Level 5 math batch B, g5-math/cgrid6 (patterns on the grid) and g5-math/conv6 (change units; a line plot of eighths): every generated item worked again from what the boy SEES (seat 2L, PROMPT-V6 section 4, MISTAKES 86).
   Same stub engine as chkl5a.js. From the screen text only:
   - a table 'Rule: add 2 x 1 2 3 y 3 ? 5': every y shown fits the rule, and the key is the rule on the x under the '?';
   - 'Rule: ... Plot the point for x = 4': the dot he must put is (4, rule of 4), on the grid (10 or less), and the dots shown fit the rule;
   - 'Which rule made these points?': the pairs written by the dots; exactly one choice fits every pair, and it is the marked one;
   - 'What is y when x is 8?': the rule on 8;
   - two rules 'A: add p ... B: add q ...': exactly one statement is true for every pair, and it is the marked one;
   - the pushka story: '$a each week from $0', after week w; a number pattern 'a, b, c, ?': the same step again; 'a × b = ?' and boxes 'L long, W wide, H high'.
   - conv6: under '1 foot = 12 inches', 'k feet = ? inches' is k × 12, 'n inches = ? feet' is n ÷ 12 (whole), 'w 1/2 feet' is (w + 1/2) × 12,
     'n inches = k feet ? inches' is what is left (less than 12); 'What do you do?' tries each choice on 2 feet (or 24 inches): one gives the right count;
     a line plot is read from the X's over each eighth on the screen (count, longest − shortest, all end to end, longer than 4/8);
   - Torah Math: the parim of Sukkos ('13 ... on day 1. Each day had 1 fewer', day d: 13 − (d − 1)); a shaah zmanis ('daylight is h hours', 1/12 of it in minutes);
   - sums and quotients 'a/8 + b/8 = ?/8', '48 ÷ 12 = ?'.
   Run: node docs/v2-all/program/l6-checks/chkcg6.js [g5-math/cgrid6 | g5-math/conv6]   (N=400 by default; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
let PG = 'g5-math/cgrid6';
const N = +process.env.N || 400;
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').replace(/\? \//g, '?/').trim();
const fail = (it, msg) => { if (bad.length < 60) bad.push(msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 120)); };
function load() {
  const cap = { screens: null, levels: null, check: null, asked: [] };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {},
    ladder(sc, L) { cap.levels = L; }, ask(sc, it, mode, done) { cap.asked.push(it); if (done && /What went wrong/.test(it.say || '')) done(true); }, run(L) { cap.screens = L.screens; }, log: { product: [] } };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>' };
  const win = { addEventListener(e, f) { f(); } };
  vm.runInNewContext(fs.readFileSync(path.join(APP, PG + '.js'), 'utf8'), { window: win, PV, G4, STAGE: { say: s => s, item() {} }, Math, Object, Array, String, JSON, Number, console });
  return cap;
}
const rf = (t, a) => t === 'add' ? x => x + a : x => x * a;
const pairs = t => [...t.matchAll(/\((\d+), (\d+)\)/g)].map(m => [+m[1], +m[2]]);
function checkItem(it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || ''), all = say + ' ' + show; let m;
  if (it.kind === 'who') { hand.who = 1; return; }
  if (it.kind === 'pick' && new Set(it.opts).size < 3) fail(it, 'pick with fewer than 3 different choices');
  if (it.kind === 'pad' && String(it.n).replace('.', '').length > it.max) fail(it, 'answer longer than the keypad');
  /* a table under 'Rule: ...' */
  if ((m = show.match(/Rule: (add|times) (\d+) (x|Week) ([\d ]+?) (y|\$) ([\d? ]+)/))) {
    const f = rf(m[1], +m[2]), X = m[4].split(' ').map(Number), Y = m[6].trim().split(' ');
    if (X.length !== Y.length) return fail(it, 'table rows differ in length');
    X.forEach((x, i) => { if (Y[i] !== '?' && +Y[i] !== f(x)) fail(it, 'table y does not fit the rule'); });
    const q = Y.indexOf('?');
    if (/week (\d+)\?/.test(say)) { const w = +say.match(/week (\d+)\?/)[1], a = +show.match(/puts \$(\d+)/)[1]; if (!/starts at \$0/.test(show)) fail(it, 'story has no start'); if (a !== +m[2] || it.n !== a * w) fail(it, 'story key ' + it.n); return; }
    if ((m = say.match(/y when x is (\d+)\?/))) { if (it.n !== f(+m[1])) fail(it, 'far key ' + it.n); return; }
    if (q < 0) return fail(it, 'table with no ? and no question');
    if (it.n !== f(X[q])) fail(it, 'table key ' + it.n + ' want ' + f(X[q]));
    return;
  }
  /* the next point */
  if (it.kind === 'plot' && (m = say.match(/Rule: (add|times) (\d+)\. Plot the point for x = (\d+)\./))) {
    const f = rf(m[1], +m[2]), x = +m[3];
    if (it.at[0] !== x || it.at[1] !== f(x)) fail(it, 'plot key ' + it.at);
    if (f(x) > 10) fail(it, 'point off the grid');
    (it.pts || []).forEach(p => { if (p[1] !== f(p[0])) fail(it, 'shown dot does not fit the rule'); });
    return;
  }
  /* Torah Math: the parim of Sukkos (13 on day 1, 1 fewer each day); a shaah zmanis (1/12 of the daylight) */
  if ((m = show.match(/(\d+) parim \(bulls\) were brought on day 1\. Each day had 1 fewer/)) && (m = [m[1], (say.match(/on day (\d+)\?/) || [])[1]]) && m[1]) { if (it.n !== +m[0] - (+m[1] - 1)) fail(it, 'parim key'); return; }
  if ((m = show.match(/daylight is (\d+) hours\. A shaah zmanis is 1\/12 of the daylight/)) && /1 hour = 60 minutes/.test(show)) { if (it.n !== +m[1] * 60 / 12) fail(it, 'zman key'); return; }
  /* conv6: unit facts '1 foot = 12 inches' */
  if ((m = [...show.matchAll(/(?:^| )1 (\w+) = ([\d,]+) (\w+)/g)].pop())) {
    const big = m[1], r = +m[2].replace(/,/g, ''), small = m[3], bigP = { foot: 'feet', yard: 'yards', pound: 'pounds', gallon: 'gallons', meter: 'meters', kilogram: 'kilograms' }[big];
    let e;
    if ((e = show.match(/^([\d,]+) (\w+) = \? (\w+)/)) && e[2] === bigP && e[3] === small) { if (it.n !== +e[1].replace(/,/g, '') * r) fail(it, 'down key'); return; }
    if ((e = show.match(/^([\d,]+) (\w+) = \? (\w+)/)) && e[2] === small && e[3] === bigP) { const v = +e[1].replace(/,/g, '') / r; if (v % 1 || it.n !== v) fail(it, 'up key ' + it.n + ' want ' + v); return; }
    if ((e = show.match(/^(\d+) 1\/2 (\w+) = \? (\w+)/)) && e[2] === bigP) { if (it.n !== (+e[1] + .5) * r) fail(it, 'half key'); return; }
    if ((e = show.match(/^(\d+) (\w+) = (\d+) (\w+) \? (\w+)/)) && e[2] === small && e[4] === bigP) { const v = +e[1] - +e[3] * r; if (v <= 0 || v >= r || it.n !== v) fail(it, 'left key ' + it.n + ' want ' + v); return; }
    if ((e = say.match(/Change (\w+) to (\w+)\. What do you do\?/))) { const dn = e[1] === bigP, start = dn ? 2 : 2 * r, want = dn ? 2 * r : 2;
      const ok = it.opts.map(o => { const mm = o.replace(/,/g, '').match(/^([×÷+−]) (\d+)$/), k = +mm[2]; return { '×': start * k, '÷': start / k, '+': start + k, '−': start - k }[mm[1]] === want; });
      if (ok.filter(Boolean).length !== 1 || !ok[it.right]) fail(it, 'op pick ' + ok); return; }
    if ((e = say.match(/(\d+) (\w+) wide\. How many (\w+)\?/)) && e[2] === bigP) { const want = +e[1] * r, v = it.opts.map(o => parseInt(o)); if (v.filter(x => x === want).length !== 1 || v[it.right] !== want) fail(it, 'hook pick'); return; }
  }
  /* conv6: a line plot of eighths, read from the X's after each label */
  if (/screw length/.test(show) || /^\d\/8 /.test(show)) {
    const tok = show.split(' '), c = []; tok.forEach(t => { if (/^\d\/8$/.test(t)) c.push(0); else if (t === 'X' && c.length) c[c.length - 1]++; });
    if (c.length === 6) {
      const lo = c.findIndex(k => k > 0), hi = 5 - c.slice().reverse().findIndex(k => k > 0);
      if ((m = say.match(/How many screws are (\d)\/8 inch\?/))) { if (it.n !== c[m[1] - 1]) fail(it, 'count key'); return; }
      if (/Longest take away shortest/.test(say)) { if (it.n !== hi - lo) fail(it, 'diff key'); return; }
      if (/end to end/.test(say)) { if (it.n !== c.reduce((a, k, i) => a + k * (i + 1), 0)) fail(it, 'total key'); return; }
      if (/longer than 4\/8/.test(say)) { if (it.n !== c[4] + c[5]) fail(it, 'more key'); return; }
    }
  }
  /* a rule with no table: 'Rule: add 3. What is y when x is 6?' */
  if ((m = say.match(/Rule: (add|times) (\d+)\. What is y when x is (\d+)\?/)) && !/Rule:/.test(show)) { if (it.n !== rf(m[1], +m[2])(+m[3])) fail(it, 'rule key'); return; }
  /* 'a/8 + b/8 = ?/8', '1/2 + 1/3 = ?/6', '48 ÷ 12 = ?' */
  if ((m = show.match(/^([\d/]+) ([+÷]) ([\d/]+) = \?(?:\/(\d+))?$/))) { const v = t => t.includes('/') ? t.split('/')[0] / t.split('/')[1] : +t, a = v(m[1]), b = v(m[3]);
    let w = m[2] === '+' ? a + b : a / b; if (m[4]) w *= +m[4]; if (Math.abs(w - it.n) > 1e-9) fail(it, 'sum key ' + it.n + ' want ' + w); return; }
  /* which rule */
  if (/Which rule made these points/.test(say)) {
    const P = pairs(show), fits = it.opts.map(o => { const mm = o.match(/^(Add|Times) (\d+)$/); const f = rf(mm[1].toLowerCase(), +mm[2]); return P.every(p => f(p[0]) === p[1]); });
    if (P.length < 2) fail(it, 'fewer than 2 pairs shown');
    if (fits.filter(Boolean).length !== 1 || !fits[it.right]) fail(it, 'rule pick: fits ' + fits);
    return;
  }
  /* two rules */
  if ((m = show.match(/A: add (\d+) ([\d ]+?) B: add (\d+) ([\d ]+?) Both/))) {
    const A = m[2].split(' ').map(Number), Bv = m[4].split(' ').map(Number), p = +m[1], q = +m[3];
    A.forEach((v, i) => { if (v !== i * p || Bv[i] !== i * q) fail(it, 'two-rule table wrong'); });
    const tr = it.opts.map(o => { let mm;
      if ((mm = o.match(/^Each B is (\d+) times A\.$/))) return A.every((a, i) => Bv[i] === +mm[1] * a);
      if ((mm = o.match(/^Each B is (\d+) more than A\.$/))) return A.every((a, i) => Bv[i] === +mm[1] + a);
      if ((mm = o.match(/^Each A is (\d+) times B\.$/))) return A.every((a, i) => a === +mm[1] * Bv[i]);
      fail(it, 'unknown statement ' + o); return false; });
    if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, 'two rules: true ' + tr);
    return;
  }
  /* a number pattern 'a, b, c, ?' */
  if ((m = show.match(/^\$?(\d+), \$?(\d+), \$?(\d+), \?$/))) {
    const d = m[2] - m[1]; if (m[3] - m[2] !== d) return fail(it, 'pattern not steady');
    const want = +m[3] + d; if (it.kind === 'pad' ? it.n !== want : it.opts.map(o => +String(o).replace('$', '')).filter(v => v === want).length !== 1 || +String(it.opts[it.right]).replace('$', '') !== want) fail(it, 'pattern key');
    return;
  }
  if ((m = show.match(/a box (\d+) long, (\d+) wide, (\d+) high/))) { if (it.n !== m[1] * m[2] * m[3]) fail(it, 'volume key'); return; }
  if ((m = show.match(/^([\d./ ×]+) = \?$/))) { const v = m[1].split(' × ').map(t => t.includes('/') ? t.split('/')[0] / t.split('/')[1] : +t).reduce((a, b) => a * b, 1); if (Math.abs(v - it.n) > 1e-9) fail(it, 'product key ' + it.n + ' want ' + v); return; }
  hand[it.kind + ': ' + say.slice(0, 50)] = 1;
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g5-math/cgrid6', 'g5-math/conv6'];
PAGES.forEach(pg => { PG = pg;
for (let r = 0; r < N; r++) {
  const cap = load();
  cap.screens.forEach(sc => { if (sc.id === 'big') { for (let i = 0; i < 5; i++) sc.run({}); } else if (!/^(practice|check|done)$/.test(sc.id)) sc.run({}); });
  cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
  cap.asked.forEach(checkItem);
  cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(L.gen(k)); });
  cap.check().forEach(checkItem);
}
});
console.log('pages', PAGES.join(' '), '| items', items, '| bad', bad.length); bad.forEach(b => console.log('  BAD', b));
const hk = Object.keys(hand); if (hk.length) { console.log('worked by hand:'); hk.forEach(s => console.log('  ', s)); }
process.exit(bad.length ? 1 : 0);
