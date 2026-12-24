/* Level 8 math batch 1 (MATH-L8-A: g8-math fn9, slope9, line9): every generated item worked again from what the boy SEES
   (seat 2L2, PROMPT-V6 section 4, MISTAKES 86). Same stub engine as l7-checks/chkl7c.js; the big moment is played to its end.
   Two-right test: for every pick, the choices are worked one by one and exactly one may be right, the marked one.
   Run: node docs/v2-all/program/l8-checks/chkl8a.js   (N=300 by default; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, "../../../../v2/app");
let PG = '';
const N = +process.env.N || 300;
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/\? ([%/])/g, '?$1').replace(/\/ \?/g, '/?').replace(/: \?/g, ':?');
const fail = (it, msg) => { if (bad.length < 60) bad.push(PG + ': ' + msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 140)); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
function load() {
  const cap = { screens: null, levels: null, check: null, asked: [] }, win = { addEventListener(e, f) { f(); } };
  const PV = { keep: () => [], $$: () => [], playDemo() {}, info() {}, lock() {}, rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, signed: v => v < 0 ? '−' + (-v) : String(v),
    ladder(sc, L) { cap.levels = L; },
    ask(sc, it, mode, done) { cap.asked.push(it); if (!done) return; if (/What went wrong/.test(it.say || '')) return done(true); if (win.__big) { win.__big = null; done(true); } },
    run(L) { cap.screens = L.screens; }, log: { product: [] } };
  const G4 = { big: t => '<div class="num">' + t + '</div>', worked() {}, mixed(sc, its) { its.forEach(i => cap.asked.push(i)); }, checkScreen(S, mk) { S.push({ id: 'check', run() { cap.check = mk; } }); }, done(S) { S.push({ id: 'done', run() {} }); },
    shuf: it => it, bigHead: () => ({}), oopsShow: (p, n, t) => '<div class="num">' + t + '</div>' };
  vm.runInNewContext(fs.readFileSync(path.join(APP, PG + '.js'), 'utf8'), { window: win, PV, G4, STAGE: { say: s => s, item() {} }, Math, Object, Array, String, JSON, Number, Set, console });
  return cap;
}
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const rat = s => { const m = String(s).match(/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/); return m ? +m[1] / +m[2] : NaN; };
const num = s => +String(s).replace(/[$,%]/g, '').replace('−', '-');
/* arithmetic as written on the screen: a op b (op × ÷ + −), powers written ², ³ */
const calc = e => { e = e.replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/(\d+)²/g, '($1*$1)').replace(/(\d+)³/g, '($1*$1*$1)').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  if (!/^[\d.()+\-*/ ]+$/.test(e)) return NaN; return Function('return (' + e + ')')(); };
/* the rows of a table drawn on the screen: [[name, cells...], ...] */
const rows = h => [...String(h).matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => strip(c[1])));
/* "the one right choice" check for a pick: tr[i] says whether choice i is right */
const one = (it, tr, what) => { if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, what + ': right choices ' + tr.map((t, i) => t ? it.opts[i] : '').filter(Boolean).join(' / ') + ', marked ' + it.opts[it.right]); };


function checkItem(it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || ''); let m, q;
  if (it.kind === 'who') { hand['who: ' + say.slice(0, 40)] = 1; return; }
  if (it.kind === 'pick' && new Set(it.opts).size < 3) fail(it, 'pick with fewer than 3 different choices');
  if (it.kind === 'pad' && String(it.n).replace('.', '').replace('-', '').length > it.max) fail(it, 'answer longer than the keypad');
  if (it.kind === 'pad' && it.n % 1 && !it.dec) fail(it, 'decimal answer with no point key');
  if (it.kind === 'pad' && it.n < 0 && !it.neg) fail(it, 'negative answer with no minus key');
  /* a point on the jar chart (fn9 plot items, FIX-FN9 2026-12-23): 'Which jar ...' wants its x, every other its y */
  const key = v => { if (it.kind === 'plot' && it.at) { if (!near(it.at[/^Which jar/.test(say) ? 0 : 1], v)) fail(it, 'point ' + it.n + ' want ' + v); return; }
    if (it.kind !== 'pad' || !near(it.n, v)) fail(it, 'key ' + it.n + ' want ' + v); };
  /* a rule written y = ax + b, y = ax, y = x + b (or − b) */
  const rule = s => { const q = String(s).match(/y = (\d*)x(?: ([+−]) (\d+))?$/); if (!q) return null; const a = q[1] === '' ? 1 : +q[1], b = q[2] ? (q[2] === '+' ? +q[3] : -q[3]) : 0; return x => a * x + b; };
  const T = rows(it.show || '');
  const sn = v => +String(v).replace('−', '-');
  const P2 = [...show.matchAll(/\((−?\d+), (−?\d+)\)/g)].map(q => [sn(q[1]), sn(q[2])]);
  const slopeOf = q => (q[1][1] - q[0][1]) / (q[1][0] - q[0][0]);
  const fr = o => { const q = String(o).replace(/ m$/, '').match(/^(−?)(\d+)\/(\d+)$/); return q ? (q[1] ? -1 : 1) * q[2] / q[3] : sn(String(o).replace(/ m$/, '')); };
  /* line9 ----------------------------------------------------------------------------------------- */
  const eq = o => { const q = String(o).match(/^y = (−?\d*)x(?: ([+−]) (\d+))?$/); if (!q) return null; return [q[1] === '' ? 1 : q[1] === '−' ? -1 : sn(q[1]), q[2] ? (q[2] === '+' ? +q[3] : -q[3]) : 0]; };
  const isEq = (o, mm, bb) => { const e = eq(o); return !!e && e[0] === mm && e[1] === bb; };
  if ((m = show.match(/^(y = [^ ]*x(?: [+−] \d+)?) x = (\d+)\./))) { const e = eq(m[1]); return key(e[0] * m[2] + e[1]); }
  if ((m = show.match(/^(y = [^ ]*x(?: [+−] \d+)?)$/)) && eq(m[1])) { const e = eq(m[1]);
    if (/slope/.test(say)) return key(e[0]); if (/cross the y-axis/.test(say)) return key(e[1]); if ((q = say.match(/x = (\d+)\./))) return key(e[0] * q[1] + e[1]); }
  if ((m = show.match(/^The slope is (−?\d+)\. It crosses the y-axis at (\d+)\.$/))) return one(it, it.opts.map(o => isEq(o, sn(m[1]), +m[2])), 'write eq');
  if (P2.length === 2 && /Which equation is the line/.test(say)) { const mm = slopeOf(P2), bb = P2[0][1] - mm * P2[0][0]; return one(it, it.opts.map(o => isEq(o, mm, bb)), 'graph eq'); }
  if (P2.length === 2 && /Find b in y = mx \+ b/.test(say)) { const mm = slopeOf(P2); return key(P2[0][1] - mm * P2[0][0]); }
  if ((m = show.match(/A ride costs \$(\d+) to start and \$(\d+) a mile\./)) || (m = show.match(/^\$(\d+) to start, \$(\d+) a mile\./))) {
    if (it.kind === 'pick' && /Which equation/.test(say)) return one(it, it.opts.map(o => isEq(o, +m[2], +m[1])), 'ride eq');
    if ((q = say.match(/How much for (\d+) miles\?/))) return key(m[2] * q[1] + +m[1]); }
  /* slope9 ---------------------------------------------------------------------------------------- */
  if (it.kind === 'pad' && T.length === 2 && T[0][0] === 'x' && !T[1].includes('?')) { const xs = T[0].slice(1).map(sn), ys = T[1].slice(1).map(sn), d = ys[1] - ys[0];
    xs.forEach((x, i) => { if (i && (ys[i] - ys[i - 1]) !== d * (x - xs[i - 1])) fail(it, 'table not a line'); }); return key(d / (xs[1] - xs[0])); }
  if (P2.length === 2 && /slope/i.test(say) && !/What went wrong/.test(say)) { const m2 = slopeOf(P2); if (it.kind === 'pick') return one(it, it.opts.map(o => near(fr(o), m2)), 'slope pick'); return key(m2); }
  if ((m = show.match(/At minute (\d+), the tank holds (\d+) liters\. At minute (\d+), it holds (\d+) liters\./))) return key((m[4] - m[2]) / (m[3] - m[1]));
  if ((m = show.match(/When x = (\d+), y = (\d+)\. Find y when x = (\d+)\./))) return key(m[2] / m[1] * m[3]);
  if ((m = show.match(/^(y = \d+x \+ \d+)$/)) && (q = say.match(/x = (\d+)\./))) return key(rule(m[1])(+q[1]));
  if ((m = show.match(/^(\d+) out of (\d+)$/))) return key(m[1] / m[2] * 100);
  /* fn9 ------------------------------------------------------------------------------------------- */
  if (T.length === 2 && T[0][0] === 'x') {
    const xs = T[0].slice(1).map(Number), ys = T[1].slice(1);
    if (it.kind === 'pick') return one(it, it.opts.map(o => { const f = rule(o); return !!f && xs.every((x, i) => f(x) === +ys[i]); }), 'rule fits table');
    const f = rule((show.match(/^(y = [^?]+?) x \d/) || [])[1] || ''); const k = ys.indexOf('?');
    if (!f || k < 0) return fail(it, 'table not read');
    xs.forEach((x, i) => { if (i !== k && f(x) !== +ys[i]) fail(it, 'table cell ' + x + ' shows ' + ys[i] + ' want ' + f(x)); });
    return key(f(xs[k]));
  }
  if ((m = show.match(/^(y = \d+x \+ \d+) x = (\d+)\./))) return key(rule(m[1])(+m[2]));
  if ((m = show.match(/^(y = \d+x \+ \d+) y = (\d+)\./))) { const f = rule(m[1]); const xs = []; for (let x = -50; x <= 200; x++) if (f(x) === +m[2]) xs.push(x); if (xs.length !== 1) return fail(it, 'x not one'); return key(xs[0]); }
  if (/Which one is a function/.test(say)) return one(it, it.opts.map(o => { const P = [...o.matchAll(/\((\d+), (\d+)\)/g)].map(q => [+q[1], +q[2]]); return P.every(p => P.every(q => p[0] !== q[0] || p[1] === q[1])); }), 'function');
  const seq = s => { const L = s.split(', ').map(Number); const d = L[1] - L[0]; for (let i = 2; i < L.length; i++) if (L[i] - L[i - 1] !== d) return null; return { a: L[0], d, L }; };
  if ((m = show.match(/^([\d, ]+), \?$/))) { const q = seq(m[1]); if (!q) return fail(it, 'not a sequence'); return key(q.L[q.L.length - 1] + q.d); }
  if ((m = show.match(/^([\d, ]+), \.\.\. Term 1 is (\d+)\. Find term (\d+)\.$/)) && !/Term 10 = /.test(show)) { const q = seq(m[1]); if (!q || q.a !== +m[2]) return fail(it, 'seq read'); return key(q.a + (m[3] - 1) * q.d); }
  if ((m = show.match(/jar 1 has (\d+) coins\. Each next jar has (\d+) more coins\./)) && (q = say.match(/jar (\d+)\?/))) return key(+m[1] + (q[1] - 1) * m[2]);
  if (/^Step \d: /.test(say)) {
    const way = (show.match(/[?.] ([\d(][^?]*) = \?$/) || [])[1]; hand['big: ' + show.slice(0, 90)] = 1;
    if (it.kind === 'pick') { hand['big pick: ' + show.slice(0, 40) + ' -> ' + it.opts.map(o => o + ' = ' + calc(o)).join(' | ') + ' marked ' + it.opts[it.right]] = 1; return; }
    if (!way || !near(calc(way), it.n)) fail(it, 'big way ' + way + ' not ' + it.n); return;
  }
  if ((m = show.match(/(.+) = \?$/))) { const v = calc(m[1].split('. ').pop().replace(/^.*: /, '')); if (isNaN(v)) return fail(it, 'sum not read'); return key(v); }
  if ((m = show.match(/^(\d+)n ([+−]) (\d+) = (\d+)$/))) return key((m[4] - (m[2] === '+' ? +m[3] : -m[3])) / m[1]);
  if ((m = show.match(/^\$(\d+) → \$(\d+)$/))) return key((m[2] - m[1]) / m[1] * 100);
  hand[it.kind + ': ' + say.slice(0, 50) + ' | ' + show.slice(0, 60)] = 1;
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g8-math/fn9', 'g8-math/slope9', 'g8-math/line9'].filter(p => fs.existsSync(path.join(APP, p + '.js')));
PAGES.forEach(pg => { PG = pg;
  for (let r = 0; r < N; r++) {
    const cap = load();
    cap.screens.forEach(sc => { if (!/^(practice|check|done)$/.test(sc.id)) sc.run({}); });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(checkItem);
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) checkItem(L.gen(k)); });
    cap.check().forEach(checkItem);
  }
});
console.log('pages', PAGES.join(' '), '| items', items, '| bad', bad.length); bad.forEach(b => console.log('  BAD', b));
const hk = Object.keys(hand); if (hk.length) { console.log('worked by hand:'); hk.forEach(s => console.log('  ', s)); }
process.exit(bad.length ? 1 : 0);
