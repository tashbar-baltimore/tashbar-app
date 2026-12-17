global.window = global; global.addEventListener = () => {};
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
global.PV = { rnd: R, signed: n => n < 0 ? '−' + -n : String(n), run(){} };
global.G4 = { big: s => s, shuf: o => o, worked(){}, mixed(){}, checkScreen(){}, done(){}, bigHead(){} }; global.STAGE = { say: s => s };
const src = require('fs').readFileSync(process.argv[2], 'utf8').replace("var LEVELS", "global.__I = I; global.__EQ = EQ; var LEVELS"); eval(src); const I = global.__I;
const num = s => +String(s).replace('−', '-');
const truth = (eq, n) => { const m = eq.match(/^n ([+−÷]) (\d+) = (−?\d+)$|^(\d+)n = (\d+)$/); if (m[4]) return m[4] * n === +m[5];
  const a = +m[2], b = num(m[3]); return m[1] === '+' ? n + a === b : m[1] === '−' ? n - a === b : n / a === b; };
let bad = 0, n = 0;
for (let t = 0; t < 4000; t++) for (const k in I) { const it = I[k](); n++; const eq = it.show.replace(/<[^>]+>/g, '').trim();
  if (k === 'bar' || k === 'neg') { if (!truth(eq, it.n)) { bad++; console.log('BAD', k, eq, it.n); }
    if (k === 'bar') { const v = ({ '+': (x, y) => x + y, '−': (x, y) => x - y, '×': (x, y) => x * y, '÷': (x, y) => x / y })[it.op](it.a, it.b); if (v !== it.n) { bad++; console.log('BAR op', eq, it.op, it.a, it.b); } } }
  if (k === 'chk') { const vals = it.opts.map(o => +o.split('= ')[1]); if (vals.filter(v => truth(eq, v)).length !== 1 || !truth(eq, vals[it.right])) { bad++; console.log('BAD chk', eq, it.opts); } }
  if (k === 'undo') { const want = { '+': '−', '−': '+', '×': '÷', '÷': '×' }; const m = eq.match(/^n ([+−÷]) (\d+)|^(\d+)n/); const op = m[3] ? '×' : m[1], a = m[3] || m[2];
    if (it.opts[it.right] !== want[op] + ' ' + a + ' on both sides' || new Set(it.opts).size < 3) { bad++; console.log('BAD undo', eq, it.opts); } } }
console.log('items', n, 'bad', bad);
