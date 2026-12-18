/* Level 8 math batch 2 (MATH-L8-B: g8-math solve9, sys9, exp9): every generated item worked again from what the boy SEES
   (seat 2L2, PROMPT-V6 section 4, MISTAKES 86). Same stub engine as l7-checks/chkl7c.js; the big moment is played to its end.
   Two-right test: for every pick, the choices are worked one by one and exactly one may be right, the marked one.
   Equations are read off the screen and solved by a small linear solver (both sides as a·x + b).
   Run: node docs/v2-all/program/l8-checks/chkl8b.js g8-math/solve9   (N=300 by default; exit 1 on any bad) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const APP = path.join(__dirname, '../../../../v2/app');
let PG = '';
const N = +process.env.N || 300;
let items = 0, bad = [], hand = {};
const strip = h => String(h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ').trim().replace(/\? ([%/])/g, '?$1').replace(/\/ \?/g, '/?').replace(/: \?/g, ':?');
const fail = (it, msg) => { if (bad.length < 60) bad.push(PG + ': ' + msg + ' | ' + strip(it.say) + ' | ' + strip(it.show || '').slice(0, 140)); };
const near = (a, b) => Math.abs(a - b) < 1e-6;
function load() {
  const cap = { screens: null, levels: null, check: null, asked: [] }, win = { addEventListener(e, f) { f(); } };
  const PV = { rnd: (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick: a => a[Math.floor(Math.random() * a.length)], show() {}, next(t, f) { if (f) f(); }, go() {}, fmt: v => String(v), signed: v => v < 0 ? '−' + (-v) : String(v),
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
/* "the one right choice" check for a pick: tr[i] says whether choice i is right */
const one = (it, tr, what) => { if (tr.filter(Boolean).length !== 1 || !tr[it.right]) fail(it, what + ': right choices ' + tr.map((t, i) => t ? it.opts[i] : '').filter(Boolean).join(' / ') + ', marked ' + it.opts[it.right]); };
/* linear expressions in x and y: [a, b, c] means a·x + b·y + c (n counts as x) */
function lin2(s) {
  const t = s.replace(/−/g, '-').match(/\d+(?:\.\d+)?|[a-z]|[-+×÷*/()]/g) || []; let i = 0;
  const peek = () => t[i], take = () => t[i++];
  const mul = (p, q) => { if ((p[0] || p[1]) && (q[0] || q[1])) throw Error('x times x'); const k = p[0] || p[1] ? q[2] : p[2], v = p[0] || p[1] ? p : q; return [v[0] * k, v[1] * k, p[2] * q[2]]; };
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') { const o = take(), w = term(); v = v.map((a, j) => o === '+' ? a + w[j] : a - w[j]); } return v; }
  function term() { let v = fac(); for (;;) { const p = peek(); if (p === '×' || p === '*') { take(); v = mul(v, fac()); } else if (p === '÷' || p === '/') { take(); const w = fac(); if (w[0] || w[1]) throw Error('÷ x'); v = v.map(a => a / w[2]); } else if (p === '(' || /^[a-z]$/.test(p || '')) v = mul(v, fac()); else return v; } }
  function fac() { const p = take(); if (p === '-') return fac().map(a => -a); if (p === '(') { const v = expr(); if (take() !== ')') throw Error('bracket'); return v; } if (p === 'y') return [0, 1, 0]; if (/^[a-z]$/.test(p)) return [1, 0, 0]; if (/^\d/.test(p)) return [0, 0, +p]; throw Error('token ' + p); }
  const v = expr(); if (i !== t.length) throw Error('left over ' + t.slice(i).join('')); return v;
}
const lin = s => { const v = lin2(s); if (v[1]) throw Error('y in a one-letter equation'); return [v[0], v[2]]; };
/* an equation L = R in x alone: {kind: one|none|every, x} */
function solve(eq) { const [L, Rr] = eq.split('='), l = lin(L), r = lin(Rr), a = l[0] - r[0], b = r[1] - l[1];
  if (Math.abs(a) < 1e-9) return { kind: Math.abs(b) < 1e-9 ? 'every' : 'none' }; return { kind: 'one', x: b / a }; }
/* two equations in x and y: {kind, x, y} */
const row = eq => { const [L, Rr] = eq.split('='), l = lin2(L), r = lin2(Rr); return [l[0] - r[0], l[1] - r[1], r[2] - l[2]]; };
function solve2(e1, e2) { const p = row(e1), q = row(e2), D = p[0] * q[1] - p[1] * q[0];
  if (Math.abs(D) < 1e-9) { const k = Math.abs(p[0]) > 1e-9 ? q[0] / p[0] : q[1] / p[1]; return { kind: near(q[2], k * p[2]) ? 'every' : 'none' }; }
  return { kind: 'one', x: (p[2] * q[1] - p[1] * q[2]) / D, y: (p[0] * q[2] - p[2] * q[0]) / D }; }
const on = (eq, x, y) => { const r = row(eq); return near(r[0] * x + r[1] * y, r[2]); };
const nums = h => [...String(h).matchAll(/<div class="num">([\s\S]*?)<\/div>/g)].map(m => strip(m[1]));
const PT = /^\((−?\d+), (−?\d+)\)$/;
/* the crossing of the two lines drawn on the grid (o = 26, u = 20, y up) */
function drawn(h) { const L = ['#1f6fb2', '#c0392b'].map(c => { const m = String(h).match(new RegExp('<line x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)" stroke="' + c + '"'));
    const P = [[+m[1], +m[2]], [+m[3], +m[4]]].map(p => [(p[0] - 26) / 20, 10 - (p[1] - 26) / 20]); const s = (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]); return [s, P[0][1] - s * P[0][0]]; });
  const x = (L[1][1] - L[0][1]) / (L[0][0] - L[1][0]); return { x, y: L[0][0] * x + L[0][1] }; }
const same = (p, q) => near(p[0], q[0]) && near(p[1], q[1]);
const EQ = /([-−\d(][^=?]*?[a-z][^=?]*=[^=?]*?[\d)a-z])(?=$|[.?] )/;
/* powers as the screen writes them: 2⁵, 10⁻³, 384,000 */
const SUPD = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
const ev = e => { e = String(e).replace(/,/g, '').replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '**(' + [...m].map(c => SUPD[c]).join('') + ')').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').trim();
  if (!/^[\d.()+\-*/ ]+$/.test(e)) return NaN; return Function('return (' + e + ')')(); };
const SUPS = /[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/;
const isSci = o => { const m = String(o).match(/^([\d.]+) × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/); return !!m && +m[1] >= 1 && +m[1] < 10; };
const lg = (v, b) => Math.round(Math.log(v) / Math.log(b) * 1e9) / 1e9;
const rows = h => [...String(h).matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(r => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => strip(c[1])));
/* nonlin9: the kind of a list of y values at x = 1, 2, 3 ... (equal steps up, equal steps down, or changing) */
const KINDS = ['Linear, going up', 'Linear, going down', 'Not linear'];
const kindOf = y => { const d = y.slice(1).map((v, i) => v - y[i]); if (d.every(v => near(v, d[0]))) return d[0] > 0 ? 0 : d[0] < 0 ? 1 : -1; return 2; };
/* the next value of a list: equal steps, equal second steps, or the same ratio */
const extend = y => { const d = y.slice(1).map((v, i) => v - y[i]), d2 = d.slice(1).map((v, i) => v - d[i]), r = y.slice(1).map((v, i) => v / y[i]), n = y.length;
  if (d.every(v => near(v, d[0]))) return y[n - 1] + d[0];
  if (d2.every(v => near(v, d2[0]))) return y[n - 1] + d[n - 2] + d2[0];
  if (r.every(v => near(v, r[0]))) return y[n - 1] * r[0]; return NaN; };
const isLin = e => /^y = −?\d*x(?: [+−] \d+)?$/.test(e);
const polyY = h => { const m = String(h).match(/<polyline[^>]*points="([^"]*)"/); return m ? m[1].trim().split(' ').map(p => p.split(',').map(Number)).map(p => [(p[0] - 26) / 20, 10 - (p[1] - 26) / 20]) : null; };
/* root9: √ and ∛ worked out, then ordinary sums */
const rt = e => String(e).replace(/√(\d+(?:\.\d+)?)/g, (m, a) => String(Math.sqrt(+a))).replace(/∛([−-]?\d+)/g, (m, a) => String(Math.cbrt(num(a))));
const isSq = v => Number.isInteger(v) && Number.isInteger(Math.sqrt(v));
const twoAns = (o, p) => { const m = String(o).match(/^(?:It is )?(\d+) or −(\d+)\b/); return !!m && +m[1] === Math.sqrt(p) && +m[2] === Math.sqrt(p); };
/* real9: the kind of a number as the screen writes it: 0 whole, 1 rational not whole, 2 irrational */
const repv = s => { const m = String(s).match(/^(−?)(\d+)\.(\d+)\.\.\.$/); if (!m) return NaN; const d = m[3];
  for (let p = 1; p <= d.length / 2; p++) { const per = d.slice(0, p); if ((per.repeat(Math.ceil(d.length / p) + 1)).startsWith(d)) return (m[1] ? -1 : 1) * (+m[2] + +per / (Math.pow(10, p) - 1)); } return NaN; };
const RK = ['A whole number', 'Rational, not whole', 'Irrational'];
const cls = s => { s = String(s).trim(); let m;
  if (/^\d*π$/.test(s)) return 2;
  if ((m = s.match(/^√(\d+)$/))) return isSq(+m[1]) ? 0 : 2;
  if (/\.\.\.$/.test(s)) { const v = repv(s); if (isNaN(v)) throw Error('does not repeat: ' + s); return Number.isInteger(v) && v >= 0 ? 0 : 1; }
  if ((m = s.match(/^(−?\d+)\/(\d+)$/))) { const v = num(m[1]) / +m[2]; return Number.isInteger(v) && v >= 0 ? 0 : 1; }
  if (/^−?\d+(\.\d+)?$/.test(s)) { const v = num(s); return Number.isInteger(v) && v >= 0 ? 0 : 1; }
  throw Error('cannot sort ' + s); };
function checkItem(it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || ''); let m;
  const key = v => { if (it.kind === 'pad') { if (!near(+it.n, v)) fail(it, 'key ' + it.n + ' but the screen gives ' + v); } else if (it.kind === 'pick') one(it, it.opts.map(o => near(num(o), v)), 'value pick'); hand.done = 1; };
  if (/What went wrong/.test(say)) return;
  /* rational or not (real9) */
  if (say === 'What kind of number is it?') return one(it, it.opts.map(o => o === RK[cls(show)]), 'kind of number');
  if (say === 'Which is irrational?') return one(it, it.opts.map(o => cls(o) === 2), 'irrational');
  if (say === 'Which is rational?') return one(it, it.opts.map(o => cls(o) < 2), 'rational');
  if (say === 'How many are irrational?') { const L = nums(it.show).join(', ').split(/,\s*/).filter(Boolean); if (L.length !== 4) fail(it, 'not 4 numbers'); return key(L.filter(x => cls(x) === 2).length); }
  if (say === 'What does √2 do?') return one(it, it.opts.map(o => o === 'It never ends and never repeats'), '√2');
  if (it.kind === 'who' && /^√\d+$/.test(show)) { const k = cls(show); return one(it, it.opts.map(o => /^Irrational/.test(o.say) ? k === 2 : /^Rational/.test(o.say) ? k < 2 && !/= \d+\./.test(o.say) : false), 'who rational'); }
  if (/What is missing\?/.test(say)) { const v = x => /\.\.\.$/.test(x) ? repv(x) : num(x);
    if ((m = show.match(/^([\d.]+(?:\.\.\.)?) = \?\/(\d+)$/))) return key(v(m[1]) * m[2]);
    if ((m = show.match(/^([\d.]+(?:\.\.\.)?) = (\d+)\/\?$/))) return key(+m[2] / v(m[1])); }
  if (/which one finds it|work it out/.test(say) && /m\. ([\d.]+) = |is √\d+ m/.test(show)) { const st = show.match(/^[^:]*: (.*?)(?: ([^?=]*?) = \?)?$/) || []; let t = NaN;
    if ((m = show.match(/m\. ([\d.]+) = \?\/(\d+)/))) t = +m[1] * m[2];
    else if ((m = show.match(/m\. ([\d.]+) = (\d+)\/\?/))) t = +m[2] / +m[1];
    else if ((m = show.match(/is √(\d+) m/))) t = Math.sqrt(+m[1]);
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(rt(o)), t)), 'big way');
    const w = show.match(/(?:\?|\/\d+|\/\?) ([^?]*) = \?$/); if (!w || !near(calc(rt(w[1])), t)) fail(it, 'big way does not give the answer'); return key(t); }
  /* roots (root9) */
  if (/[√∛]|x²|x³/.test(show + say) || /perfect square|square board|small cubes|area \d+ square inches|has area \d+\. Side\?/.test(show + say)) {
    if ((m = show.match(/^x² = (\d+)$/))) { const p = +m[1]; if (it.kind === 'who') return one(it, it.opts.map(o => twoAns(o.say, p)), 'who x²'); return one(it, it.opts.map(o => twoAns(o, p)), 'x² two answers'); }
    if ((m = show.match(/^x³ = (−?\d+)$/))) return key(Math.cbrt(num(m[1])));
    if (say === 'Which is a perfect square?') return one(it, it.opts.map(o => isSq(num(o))), 'perfect square');
    if ((m = show.match(/area (\d+) square inches/))) return key(Math.sqrt(+m[1]));
    if ((m = show.match(/^(\d+) small cubes make one big cube\.$/))) return key(Math.cbrt(+m[1]));
    if ((m = show.match(/^(\d+) squares in a square board\.$/))) return key(Math.sqrt(+m[1]));
    if (/which one finds it|work it out/.test(say)) { const st = show.match(/^[^:]*: (.*?\?)(?: ([^?]*) = \?)?$/) || []; let t = NaN;
      if ((m = (st[1] || '').match(/^(\d+) squares in a square board/))) t = Math.sqrt(+m[1]);
      else if ((m = (st[1] || '').match(/^(\d+) small cubes make a big cube/))) t = Math.cbrt(+m[1]);
      else if ((m = (st[1] || '').match(/has area (\d+)\. Side\?$/))) t = Math.sqrt(+m[1]);
      else if ((m = (st[1] || '').match(/^x² = (\d+)\. The minus answer\?$/))) t = -Math.sqrt(+m[1]);
      else return fail(it, 'root big story with no rule');
      if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(rt(o)), t)), 'big way'); if (!st[2] || !near(calc(rt(st[2])), t)) fail(it, 'big way does not give the answer'); return key(t); }
    if ((m = show.match(/^(.*) = \?$/))) return key(calc(rt(m[1])));
  }
  /* linear or not (nonlin9) */
  const T = rows(it.show || ''), ty = T.length === 2 && T[1][0] === 'y' ? T[1].slice(1) : null;
  if (say === 'What kind is it?') { let k;
    if (ty) { const tx = T[0].slice(1).map(Number); if (!tx.every((v, i) => v === i + 1)) fail(it, 'table x is not 1, 2, 3 ...'); k = kindOf(ty.map(num)); }
    else { const P = polyY(it.show); const sl = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0])); k = sl.every(v => near(v, sl[0])) ? (sl[0] > 0 ? 0 : 1) : 2; }
    return one(it, it.opts.map(o => o === KINDS[k]), 'kind'); }
  if (say === 'Which rule is linear?') return one(it, it.opts.map(isLin), 'linear rule');
  if (say === 'Which rule is NOT linear?') return one(it, it.opts.map(o => !isLin(o)), 'not linear rule');
  if (say === 'What is the step each time?' && ty) { const y = ty.map(num); if (kindOf(y) > 1) fail(it, 'step asked of a table that is not linear'); return key(y[1] - y[0]); }
  if (/What is y when x is 5\?/.test(say) && ty) { const y = ty.filter(v => v !== '?').map(num); if (ty[y.length] !== '?' || T[0][y.length + 1] !== '5') fail(it, 'the ? is not at x = 5'); return key(extend(y)); }
  if (say === 'Which grows the same each time?') { const fence = (show.match(/Fence: (\d+), (\d+), (\d+)\./) || []).slice(1).map(Number), tiles = ty.map(num);
    const f = kindOf(fence) === 0, t = kindOf(tiles) === 0; return one(it, it.opts.map(o => o === 'The fence' ? f && !t : o === 'The tiles' ? t && !f : f && t), 'grows the same'); }
  if (it.kind === 'who' && ty) { const k = kindOf(ty.map(num)); return one(it, it.opts.map(o => /^Not linear/.test(o.say) ? k === 2 : /^Linear/.test(o.say) ? k < 2 && (!/step is (\d+)/.test(o.say) || +o.say.match(/step is (\d+)/)[1] === num(ty[1]) - num(ty[0])) : false), 'who linear'); }
  if ((m = show.match(/side (\d+)\. (Fence = 4 × side|Tiles = side × side)\./))) return key(m[2][0] === 'F' ? 4 * m[1] : m[1] * m[1]);
  if (/which one finds it|work it out/.test(say)) { const st = (show.match(/^[^:]*: (.*?\?)(?: ([^?]*) = \?)?$/) || []); let t = NaN;
    if ((m = (st[1] || '').match(/^Side (\d+)\. (Tiles = side × side|Fence = 4 × side)\. How (many|long)\?$/))) t = m[2][0] === 'F' ? 4 * m[1] : m[1] * m[1];
    else if ((m = (st[1] || '').match(/^(?:It doubles each hour: )?((?:\d+, )+\d+)\. Next\?$/))) { const y = m[1].split(', ').map(Number); t = extend(y); if (/doubles/.test(st[1]) && !near(y[1], 2 * y[0])) fail(it, 'does not double'); }
    else if ((m = (st[1] || '').match(/^(y = [^.]*)\. x = (\d+)\. y\?$/))) { const v = lin(m[1].slice(4)); t = v[0] * m[2] + v[1]; }
    if (!isNaN(t)) { if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(o), t)), 'big way'); if (!st[2] || !near(calc(st[2]), t)) fail(it, 'big way does not give the answer'); return key(t); } }
  /* powers and scientific notation (exp9) */
  if (SUPS.test(show + say) || /ⁿ/.test(show) || /scientific|times as big|power of 10|missing power|missing number/.test(say)) {
    const big = show.match(/^[^:]*: (.*?\?)(?: ([^?]*) = \?)?$/);
    if (/which one finds it|work it out/.test(say) && big) { const st = big[1]; let t;
      if ((m = st.match(/^(.*) = 10ⁿ\. n\?$/))) t = lg(ev(m[1]), 10);
      else if ((m = st.match(/^([\d,]+) km = ([\d.]+) × 10ⁿ\. n\?$/))) t = lg(ev(m[1]) / +m[2], 10);
      else if ((m = st.match(/^The moon is ([\d.]+ × 10\S+) km away\. How many thousand km is that\?$/))) t = ev(m[1]) / 1000;
      else if ((m = st.match(/is ([\d.]+ × 10\S+) km away\. The moon is about ([\d.]+ × 10\S+) km\. How many times as far\?$/))) t = ev(m[1]) / ev(m[2]);
      else if ((m = st.match(/A grain is ([\d.]+ × 10\S+) m wide\. How many in a row make 1 m\?$/))) t = 1 / ev(m[1]);
      else return fail(it, 'big story with no rule');
      if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(o), t)), 'big way');
      if (!big[2] || !near(calc(big[2]), t)) fail(it, 'big way does not give the answer'); return key(t); }
    if (say === 'Which is the same?') { const v = ev(show); return one(it, it.opts.map(o => near(ev(o) / v, 1)), 'same power'); }
    if (say === 'Which is in scientific notation?') { const v = ev(show.match(/All three are ([\d,.]+)\./)[1]);
      it.opts.forEach(o => { if (!near(ev(o) / v, 1)) fail(it, o + ' is not ' + v); }); return one(it, it.opts.map(isSci), 'scientific'); }
    if (it.kind === 'who') { const v = ev(show); return one(it, it.opts.map(o => { const x = (o.say.match(/^It is (.*?)\. /) || [])[1]; return !!x && isSci(x) && near(ev(x) / v, 1); }), 'who sci'); }
    if (say === 'How many times as big?') { const n2 = nums(it.show); return key(ev(n2[0]) / ev(n2[1])); }
    if ((m = show.match(/^(.*) = ([\d.]+) × 10 \?$/))) return key(lg(ev(m[1]) / +m[2], 10));
    if ((m = show.match(/^(.*) = (\d+) \?$/))) return key(lg(ev(m[1]), +m[2]));
    if ((m = show.match(/^(.*) = 1 ÷ \?$/))) return key(1 / ev(m[1]));
    if ((m = show.match(/^(.*) = \?$/))) { const parts = m[1].split(' = '); parts.forEach(q => { if (!near(ev(q) / ev(parts[0]), 1)) fail(it, q + ' is not ' + parts[0]); }); return key(ev(parts[0])); }
    if (it.kind === 'pick' && (m = say.match(/^What is (.*)\?$/))) { if (!near(ev(m[1]), ev(show))) fail(it, 'shown is not ' + m[1]); return key(ev(show)); }
  }
  if (it.then) checkItem(it.then);
  /* systems: two equations on the screen, or two lines on the grid */
  const E2 = nums(it.show || '').filter(e => /=/.test(e) && /y/.test(e + nums(it.show || '').join(' ')));
  if (/<svg/.test(it.show || '') && say === 'Where do the lines cross?') { const c = drawn(it.show); return one(it, it.opts.map(o => { const m = o.match(PT); return !!m && near(num(m[1]), c.x) && near(num(m[2]), c.y); }), 'crossing'); }
  if ((m = show.match(/Shop A: \$(\d+) to start, \$(\d+) an hour\. Shop B: \$(\d+) to start, \$(\d+) an hour\./))) return key(solve(m[2] + 'x + ' + m[1] + ' = ' + m[4] + 'x + ' + m[3]).x);
  if (E2.length === 2) { const s = solve2(E2[0], E2[1]);
    if (say === 'How many points are on both?') { const k = { one: 'One point', none: 'No point', every: 'Every point on the line' }[s.kind]; return one(it, it.opts.map(o => o === k), 'how many points'); }
    if (s.kind !== 'one') return fail(it, 'system has ' + s.kind);
    if (say === 'Which point is on both lines?') return one(it, it.opts.map(o => { const m = o.match(PT); return !!m && on(E2[0], num(m[1]), num(m[2])) && on(E2[1], num(m[1]), num(m[2])); }), 'point on both');
    if (it.kind === 'who') return one(it, it.opts.map(o => { const m = o.say.match(/^It is \((−?\d+), (−?\d+)\)/); return !!m && near(num(m[1]), s.x) && near(num(m[2]), s.y); }), 'who point');
    if ((m = show.match(/x = (−?\d+)\.$/))) { if (!near(num(m[1]), s.x)) fail(it, 'shown x ' + m[1] + ' is not ' + s.x); if (/What is y\?/.test(say)) return key(s.y); }
    if (/What is x\?/.test(say)) return key(s.x); return fail(it, 'system item with no rule'); }
  if (/which one finds it|work it out/.test(say) && (m = show.match(/: ([^:]*= [^:]*?)\. ([xy])\?/)) && / and /.test(m[1])) { const [a, b] = m[1].split(' and '), s0 = solve2(a, b), s = { x: s0[m[2]] };
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(o), s.x)), 'big way');
    const w = show.match(/[xy]\? (.*) = \?$/); if (!w || !near(calc(w[1]), s.x)) fail(it, 'big way does not give x'); return key(s.x); }
  /* the bakery story: Shmuli has m boxes and e more, Eli has k boxes and f more */
  if ((m = show.match(/Shmuli has (\d+) boxes and (\d+) more challos\. Eli has (\d+) box(?:es)? and (\d+) more\. They have the same/))) return key(solve(m[1] + 'x + ' + m[2] + ' = ' + m[3] + 'x + ' + m[4]).x);
  /* the big moment: a story with an equation, then the way */
  if (/which one finds it|work it out/.test(say) && (m = show.match(/: ([^:]*= [^:]*?)\. x\?/))) { const s = solve(m[1]);
    if (s.kind !== 'one') return fail(it, 'big story has ' + s.kind);
    if (it.kind === 'pick') return one(it, it.opts.map(o => near(calc(o), s.x)), 'big way');
    const w = show.match(/x\? (.*) = \?$/); if (!w || !near(calc(w[1]), s.x)) fail(it, 'big way does not give x'); return key(s.x); }
  if (say === 'How many answers?') { const s = solve(show); const k = { one: 'One answer', none: 'No answer', every: 'Every number works' }[s.kind];
    return one(it, it.opts.map(o => o === k), 'how many'); }
  if (say === 'Which is the same?') { const v = lin(show); return one(it, it.opts.map(o => same(lin(o), v)), 'same as brackets'); }
  if (it.kind === 'who' && (m = show.match(/^(.*=.*)$/))) { const s = solve(m[1]); return one(it, it.opts.map(o => { const n = (o.say.match(/^It is (−?\d+)/) || [])[1]; return n != null && near(num(n), s.x); }), 'who'); }
  /* put x in */
  if ((m = say.match(/Put in x(?: = (\d+))?\.? What is y\?|Put in x = (\d+)\./))) { const x = +(m[1] || m[2] || (show.match(/x = (\d+)\./) || [])[1]); const e = show.match(/y = ([^.]*?)(?: x = |$)/); const v = lin(e[1].trim()); return key(v[0] * x + v[1]); }
  if (/What is the slope\?$/.test(say) && (m = show.match(/\((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)/))) return key((num(m[4]) - num(m[2])) / (num(m[3]) - num(m[1])));
  if (say === 'What percent is it?' && (m = show.match(/(\d+) out of (\d+)/))) return key(100 * m[1] / m[2]);
  if ((m = say.match(/What is term (\d+)\?/))) { const s = show.match(/(\d+), (\d+), (\d+)/); return key(+s[1] + (m[1] - 1) * (s[2] - s[1])); }
  /* an equation on the screen: solve it */
  if ((m = show.match(EQ)) && /What is [a-z]\?|How many challos/.test(say)) { const s = solve(m[1]); if (s.kind !== 'one') return fail(it, 'pad on an equation with ' + s.kind); return key(s.x); }
  if ((m = show.match(/^(.*) = \?$/))) return key(calc(m[1]));
  fail(it, 'no rule for this item');
}
const PAGES = process.argv.slice(2).length ? process.argv.slice(2) : ['g8-math/solve9'];
PAGES.forEach(pg => { PG = pg;
  for (let r = 0; r < N; r++) {
    const cap = load();
    cap.screens.forEach(sc => { if (!/^(practice|check|done)$/.test(sc.id)) sc.run({}); });
    cap.screens.find(s => s.id === 'practice').run({}); cap.screens.find(s => s.id === 'check').run({});
    cap.asked.forEach(it => { try { checkItem(it); } catch (e) { fail(it, 'error ' + e.message); } });
    cap.levels.forEach(L => { for (let k = 0; k < L.n; k++) { const it = L.gen(k); try { checkItem(it); } catch (e) { fail(it, 'error ' + e.message); } } });
    cap.check().forEach(it => { try { checkItem(it); } catch (e) { fail(it, 'error ' + e.message); } });
  }
});
console.log('pages', PAGES.join(' '), '| items', items, '| bad', bad.length); bad.slice(0, 25).forEach(b => console.log('  BAD', b));
process.exit(bad.length ? 1 : 0);
