global.window = global; global.addEventListener = () => {};
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
global.PV = { rnd: R, signed: n => n < 0 ? '−' + -n : String(n), fbarH: () => '', run(){} };
global.G4 = { big: s => s, shuf: o => o, worked(){}, mixed(){}, checkScreen(){}, done(){}, bigHead(){} };
global.STAGE = { say: s => s };
const src = require('fs').readFileSync(process.argv[2], 'utf8').replace("var LEVELS", "global.__I = I; var LEVELS"); eval(src); const I = global.__I;
const fv = s => { s = String(s).trim(); const m = s.match(/^(\d+) (\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3]; const f = s.match(/^(\d+)\/(\d+)$/); return f ? f[1] / f[2] : +s; };
let bad = 0, n = 0;
for (let t = 0; t < 4000; t++) for (const k in I) { const it = I[k](); n++;
  const txt0 = it.show.replace(/<[^>]+>/g, ' ').split('=')[0].trim(); const txt = txt0; if (k === 'imp') { if (Math.abs(fv(txt) - fv(it.opts[it.right])) > 1e-9) bad++; if (new Set(it.opts).size < 3) bad++; continue; } const m = txt.match(/^(.+?) ([×÷]) (.+)$/);
  const v = m[2] === '×' ? fv(m[1]) * fv(m[3]) : fv(m[1]) / fv(m[3]);
  if (k === 'imp') { const w = txt; if (Math.abs(fv(w) - fv(it.opts[it.right])) > 1e-9) bad++; continue; }
  const got = it.kind === 'pad' ? it.n : fv(it.opts[it.right]);
  if (Math.abs(v - got) > 1e-9) { bad++; if (bad < 5) console.log('BAD', k, txt, got); }
  if (it.opts) { const vals = it.opts.map(fv); if (new Set(vals.map(x => x.toFixed(9))).size < 3 || it.right < 0) { bad++; console.log('DUP', k, it.opts); } } }
console.log('items', n, 'bad', bad);
