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
/* linear expressions: [a, b] means a·x + b; any one letter is the unknown */
function lin(s) {
  const t = s.replace(/−/g, '-').match(/\d+(?:\.\d+)?|[a-z]|[-+×÷*/()]/g) || []; let i = 0;
  const peek = () => t[i], take = () => t[i++];
  const mul = (p, q) => { if (p[0] && q[0]) throw Error('x times x'); return [p[0] * q[1] + q[0] * p[1], p[1] * q[1]]; };
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') { const o = take(), w = term(); v = o === '+' ? [v[0] + w[0], v[1] + w[1]] : [v[0] - w[0], v[1] - w[1]]; } return v; }
  function term() { let v = fac(); for (;;) { const p = peek(); if (p === '×' || p === '*') { take(); v = mul(v, fac()); } else if (p === '÷' || p === '/') { take(); const w = fac(); if (w[0]) throw Error('÷ x'); v = [v[0] / w[1], v[1] / w[1]]; } else if (p === '(' || /^[a-z]$/.test(p || '')) v = mul(v, fac()); else return v; } }
  function fac() { const p = take(); if (p === '-') { const v = fac(); return [-v[0], -v[1]]; } if (p === '(') { const v = expr(); if (take() !== ')') throw Error('bracket'); return v; } if (/^[a-z]$/.test(p)) return [1, 0]; if (/^\d/.test(p)) return [0, +p]; throw Error('token ' + p); }
  const v = expr(); if (i !== t.length) throw Error('left over ' + t.slice(i).join('')); return v;
}
/* an equation L = R: {kind: one|none|every, x} */
function solve(eq) { const [L, Rr] = eq.split('='), l = lin(L), r = lin(Rr), a = l[0] - r[0], b = r[1] - l[1];
  if (Math.abs(a) < 1e-9) return { kind: Math.abs(b) < 1e-9 ? 'every' : 'none' }; return { kind: 'one', x: b / a }; }
const same = (p, q) => near(p[0], q[0]) && near(p[1], q[1]);
const EQ = /([-−\d(][^=?]*?[a-z][^=?]*=[^=?]*?[\d)a-z])(?=$|[.?] )/;
function checkItem(it) {
  items++;
  const show = strip(it.show || ''), say = strip(it.say || ''); let m;
  const key = v => { if (it.kind === 'pad') { if (!near(+it.n, v)) fail(it, 'key ' + it.n + ' but the screen gives ' + v); } else if (it.kind === 'pick') one(it, it.opts.map(o => near(num(o), v)), 'value pick'); hand.done = 1; };
  if (/What went wrong/.test(say)) return;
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
  if (say === 'What is the slope?' && (m = show.match(/\((−?\d+), (−?\d+)\) and \((−?\d+), (−?\d+)\)/))) return key((num(m[4]) - num(m[2])) / (num(m[3]) - num(m[1])));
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
