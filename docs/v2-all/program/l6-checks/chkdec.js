/* run every generator many times; recompute each answer independently */
global.window = global; global.document = { addEventListener(){} }; global.addEventListener = () => {};
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
global.PV = { rnd: R, signed: n => n < 0 ? '−' + -n : String(n), fmt: n => String(n), run(){} , X(){}, };
global.G4 = { big: s => s, shuf: o => o, worked(){}, mixed(){}, checkScreen(){}, done(){}, bigHead(){} };
global.STAGE = { say: s => s };
let I; const src = require('fs').readFileSync(process.argv[2], 'utf8').replace("var LEVELS", "global.__I = I; var LEVELS");
eval(src); I = global.__I; let bad = 0, n = 0;
const num = s => +String(s).replace(/[^0-9.\-]/g, '');
for (let t = 0; t < 4000; t++) for (const k in I) { const it = I[k](); n++;
  const m = (it.show || '').replace(/<[^>]+>/g, ' ').match(/([\d.]+) ([×÷]) ([\d.]+)/);
  if (k === 'mul' || k === 'div') { const v = m[2] === '×' ? m[1] * m[3] : m[1] / m[3]; if (Math.abs(v - it.n) > 1e-9) { bad++; if (bad < 5) console.log('BAD', k, m[0], it.n); } }
  if (k === 'place') { const v = m[1] * m[3]; if (Math.abs(v - num(it.opts[it.right])) > 1e-9 || new Set(it.opts).size < 3) { bad++; if (bad < 5) console.log('BAD place', m[0], it.opts, it.right); } }
  if (k === 'est') { const v = m[1] * m[3], r = num(it.opts[it.right]); const others = it.opts.filter((o, i) => i !== it.right).map(num);
    if (others.some(o => Math.abs(Math.log10(o / v)) < Math.abs(Math.log10(r / v))) || new Set(it.opts).size < 3) { bad++; if (bad < 5) console.log('BAD est', m[0], it.opts, it.right); } }
}
console.log('items', n, 'bad', bad);
