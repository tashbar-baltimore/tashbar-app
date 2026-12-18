/* Level 5 math batch A (g5-math ufr6, mfr6, dfr6, mdec6, vol6): every generated item, worked again from what the boy SEES (seat 2L, PROMPT-V6 section 4, MISTAKES 86).
   Loads each lesson in a vm with a stub engine (the harness of chkl4a.js), runs every screen, the practice ladder and the check set N times,
   and recomputes each answer from the screen text only (the item's `show` and `say`, HTML stripped), never from the lesson's own variables:
   - an equation on the screen 'LEFT = RIGHT' with one '?': LEFT is worked out (fractions a/b, mixed numbers 'w a b', decimals, × ÷ + −, 'of'),
     RIGHT is '?', '?/L', 'w ? L' (a mixed number with the top missing), '1/?' or '? cubes'; the '?' must be a whole number (or the decimal the pad takes);
   - a sum or product with no '=' (a pick): exactly one choice has its value, and it is the marked one (the two-right test);
   - 'bottom for both' picks: exactly one choice is a number both bottoms go into; 'smallest bottom' pads: the least such number;
   - a story (.tstory): the fractions or decimals in its words, 'in all' / 'more' add, 'left' takes away, 'each' / 'of' / 'times' as told.
   Also: every pick has 3+ different choices; every pad answer fits its keypad (max digits).
   Run: node docs/v2-all/program/l6-checks/chkl5a.js [page ...]   (N=400 by default; prints items checked and every bad one; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
const N = +process.env.N || 400;
let items = 0, bad = [], skipped = {};
const seen = new Set(); const fail = (pg, it, msg) => { const key = pg + msg + strip(it.say || '').slice(0, 30); if (seen.has(key)) return; seen.add(key); if (bad.length < 80) bad.push(pg + ': ' + msg + ' | ' + strip(it.show || '') + ' | ' + strip(it.say || '')); else bad.length++; };
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const near = (a, b) => Math.abs(a - b) < 1e-9;
const gcd = (a, b) => b ? gcd(b, a % b) : a;
/* a number on the screen: '1,500', '2.4', '3/4', '2 3 4' (a stacked mixed number reads as three numbers), '2 and 3/4' */
function num(t) { t = t.trim().replace(/,/g, '').replace(/^\$/, ''); let m;
  if ((m = t.match(/^(\d+) and (\d+)\/(\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = t.match(/^(\d+) (\d+) (\d+)$/))) return +m[1] + m[2] / m[3];
  if ((m = t.match(/^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/))) return m[1] / m[2];
  if ((m = t.match(/^\d+(\.\d+)?$/))) return +t;
  return NaN; }
/* work out 'a/b × c/d + 1 2 3 − 4 ÷ 2' (× ÷ first); 'of' is × */
function evalx(e) { e = e.replace(/ of /g, ' × ').trim();
  const parts = e.split(/ ([+−]) /), terms = [];
  for (let i = 0; i < parts.length; i += 2) {
    const f = parts[i].split(/ ([×÷]) /); let v = num(f[0]);
    for (let j = 1; j < f.length; j += 2) { const w = num(f[j + 1]); v = f[j] === '×' ? v * w : v / w; }
    terms.push(v); if (i + 1 < parts.length) terms.push(parts[i + 1]);
  }
  let v = terms[0]; for (let i = 1; i < terms.length; i += 2) v = terms[i] === '+' ? v + terms[i + 1] : v - terms[i + 1];
  return v; }
/* the answer the '?' must be, from 'LEFT = RIGHT' */
function solve(left, right) { const v = evalx(left); right = right.replace(/ (cups?|cubes?|inches|pans?|pieces?|feet|dollars|slices|of a pan)$/, '').trim(); let m;
  if ((m = right.match(/^(\d+) ?\/ ?\?$/))) return m[1] / v;
  if (right === '?') return v;
  if ((m = right.match(/^\? ?\/ ?(\d+)$/))) return v * m[1];
  if ((m = right.match(/^(\d+) \? (\d+)$/))) return (v - m[1]) * m[2];
  if ((m = right.match(/^1 ?\/ ?\?$/))) return 1 / v;
  if ((m = right.match(/^\$ ?\?$/))) return v;
  return NaN; }
/* a story: the numbers in its words, the operation from its words */
function storyVal(t) {
  const nums = (t.match(/\d+ and \d+\/\d+|\d+\/\d+|\$?\d+(?:\.\d+)?/g) || []).map(num);
  if (/ blocks long, /.test(t)) return nums.reduce((a, b) => a * b, 1);   /* 'A crate is 5 blocks long, 3 wide and 2 high.' */
  if (/ together\. They all cost the same\./.test(t)) return nums[1] / nums[0];   /* '3 scarves cost $7.50 together.' */
  if (/ share it\.|Each piece is /.test(t)) return nums[0] / nums[1];   /* '1/2 of a pan. 4 boys share it.', '3 pans. Each piece is 1/4 of a pan.' */
  if (/Each | of it\.| of them\./.test(t)) return nums.reduce((a, b) => a * b, 1);   /* 'Each boy gets 2/3 ... 5 boys', 'eats 1/2 of it' */
  if (/ in all\?| altogether\?| how much now\?/i.test(t)) return nums.reduce((a, b) => a + b, 0);
  if (/ left\?/i.test(t)) return nums[0] - nums.slice(1).reduce((a, b) => a + b, 0);
  return NaN; }
function load(page) {
  const cap = { screens: null, levels: null, check: null, asked: [] };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], fbarH: () => '', show() {}, next(t, f) { if (f) f(); }, go() {}, info() {},
    ladder(sc, L) { cap.levels = L; }, check(sc, mk) { cap.check = mk; }, ask(sc, it, mode, done) { cap.asked.push(it); if (done && /What went wrong/.test(it.say || '')) done(true); }, run(L) { cap.screens = L.screens; }, log: { product: [] }, $: () => null, $$: () => [], big: x => String(x) };
  PV.nextHint = null;
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>', shuf: it => it };
  const win = { addEventListener(e, f) { f(); } };
  const ctx = { window: win, PV, G4, STAGE: { say: s => s, item() {}, speak() {} }, Math, Object, Array, String, JSON, Number, console };
  win.PV = PV; win.G4 = G4;
  vm.runInNewContext(fs.readFileSync(path.join(APP, page + '.js'), 'utf8'), ctx);
  return cap;
}
function checkItem(pg, it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || '');
  if (it.kind === 'who') return;   /* worked by hand in the review notes */
  /* boxes of cubes (vol6): the sizes written under each drawing, '5 long, 3 wide, 2 high' */
  const caps = [...show.matchAll(/(\d+) long, (\d+) wide(?:, (\d+) high)?/g)].map(m => [+m[1], +m[2], m[3] ? +m[3] : 1]);
  if (caps.length && it.kind !== 'who') {
    const V = c => c[0] * c[1] * c[2]; let want = NaN, m;
    if ((m = show.match(/(\d+) × (\d+) × \? = (\d+)/))) want = m[3] / (m[1] * m[2]);
    else if (caps.length === 2 && /joined|in all|in both/.test(say)) want = V(caps[0]) + V(caps[1]);
    else if (caps.length === 2 && /holds more/.test(say)) { const a = V(caps[0]), b = V(caps[1]), w = a === b ? 'They hold the same' : a > b ? 'Crate A' : 'Crate B';
      if (strip(it.opts[it.right]) !== w) fail(pg, it, 'crate pick wants ' + w); items++; return; }
    else if (caps.length === 1) want = V(caps[0]);
    if (isNaN(want)) { skipped[pg + ' box: ' + say.slice(0, 40)] = 1; return; }
    if (it.kind === 'pad') { if (!near(want, it.n)) fail(pg, it, 'box pad wants ' + it.n + ' but the sizes give ' + want); return; }
    if (it.kind === 'pick' && !/went wrong/.test(say)) { const vals = it.opts.map(o => +strip(o)); if (vals[it.right] !== want || vals.filter(v => v === want).length !== 1) fail(pg, it, 'box pick: not exactly one ' + want); return; }
  }
  if (it.kind === 'pick') {
    if (!it.opts || it.opts.length < 3) fail(pg, it, 'pick with fewer than 3 choices');
    const os = it.opts.map(strip);
    if (new Set(os).size !== os.length) fail(pg, it, 'two choices look the same');
    if (it.right == null || it.right < 0 || it.right >= os.length) { fail(pg, it, 'no right choice'); return; }
    let m;
    if (/bottom for both/.test(say) && (m = show.match(/^1\/(\d+) and 1\/(\d+)$/))) {
      const ok = os.map(o => +o % m[1] === 0 && +o % m[2] === 0);
      if (!ok[it.right] || ok.filter(x => x).length !== 1) fail(pg, it, 'not exactly one bottom for both (' + os.join(' / ') + ')');
      return;
    }
    if ((m = say.match(/more or less than (\d+)\?$/))) { const v = evalx(show), w = +m[1], want = near(v, w) ? 'The same as ' + w : v < w ? 'Less than ' + w : 'More than ' + w;
      if (os[it.right] !== want) fail(pg, it, 'size pick wants ' + want); return; }
    if (it.test) { const ok = os.map(it.test); if (!ok[it.right] || ok.filter(x => x).length !== 1) fail(pg, it, 'own test: not exactly one right'); return; }
    const vals = os.map(o => { const t = o.replace(/ (cups?|cubes?|times?|pans?|inches)$/, ''), v = num(t); return isNaN(v) && /^[\d\/., ×÷+−]+$/.test(t) ? evalx(t) : v; });
    const expr = (show.match(/^[\d\/., ×÷+−of]+$/) && /[×÷+−]| of /.test(show) ? show : '').replace(/ = \?$/, '');
    if (expr && vals.every(v => !isNaN(v))) {
      const want = evalx(expr);
      if (!near(vals[it.right], want)) fail(pg, it, 'right choice ' + os[it.right] + ' is not ' + want);
      vals.forEach((v, i) => { if (i !== it.right && near(v, want)) fail(pg, it, 'second right choice ' + os[i]); });
      return;
    }
    skipped[pg + ' pick: ' + say.slice(0, 50)] = 1;
    return;
  }
  if (it.kind === 'pad') {
    if (typeof it.n !== 'number' || !isFinite(it.n) || it.n < 0) fail(pg, it, 'pad answer not a number ' + it.n);
    if (String(it.n).replace('.', '').length > (it.max || 3)) fail(pg, it, 'answer longer than the keypad allows (' + it.n + ', max ' + it.max + ')');
    if (!it.dec && !Number.isInteger(it.n)) fail(pg, it, 'decimal answer on a whole-number pad ' + it.n);
    let want = NaN, m;
    const story = (it.show || '').indexOf('tstory') >= 0;
    if (/smallest bottom for both/.test(say) && (m = show.match(/^1\/(\d+) and 1\/(\d+)$/))) want = m[1] * m[2] / gcd(+m[1], +m[2]);
    else if (it.solve) want = it.solve(show, say);
    else if (story) want = storyVal(show.split('?')[0] + ' ' + say);
    else if ((m = show.match(/^(.*) = (.*)$/)) && (m[2].indexOf('?') >= 0)) want = solve(m[1], m[2]);
    else if (show.match(/^[\d\/., ×÷+−]+$/)) want = evalx(show);
    if (story && !isNaN(want)) { const r = show.match(/(\?\/\d+|\d+ \? \d+|1\/\?|\?)( cups?| cubes?| pans?| slices| pieces| of a pan)?$/); if (r) { const v = want; want = solve(String(v), r[1]); } }
    if (isNaN(want)) { skipped[pg + ' pad: ' + say.slice(0, 50) + ' | ' + show.slice(0, 40)] = 1; return; }
    if (!near(want, it.n)) fail(pg, it, 'pad wants ' + it.n + ' but the screen gives ' + want);
    return;
  }
  skipped[pg + ' ' + it.kind] = 1;
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g5-math/ufr6', 'g5-math/mfr6', 'g5-math/dfr6', 'g5-math/mdec6', 'g5-math/vol6'].filter(p => fs.existsSync(path.join(APP, p + '.js')));
PAGES.forEach(pg => {
  for (let r = 0; r < N; r++) {
    const cap = load(pg);
    cap.screens.forEach(sc => { if (sc.id === 'big') { for (let i = 0; i < 5; i++) { try { sc.run({}); } catch (e) { fail(pg, { say: sc.id }, 'big error ' + e.message); } } } else if (!/^(practice|check|done)$/.test(sc.id)) { try { sc.run({}); } catch (e) { fail(pg, { say: sc.id }, 'screen error ' + e.message); } } });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(it => checkItem(pg, it));
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(pg, L.gen(k)); });
    cap.check().forEach(it => checkItem(pg, it));
  }
});
console.log('pages', PAGES.join(' '), '| items', items, '| bad', bad.length); bad.slice(0, 80).forEach(b => console.log('  BAD', b));
const sk = Object.keys(skipped); if (sk.length) { console.log('not worked by this script (check by hand):'); sk.slice(0, 40).forEach(s => console.log('  ', s)); }
process.exit(bad.length ? 1 : 0);
