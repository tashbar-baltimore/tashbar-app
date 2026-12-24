global.window = global; global.addEventListener = () => {};
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const X = (o, a, b, p) => ({ o, a, b, p }), V = t => typeof t === 'number' ? t : ({ '+': (x, y) => x + y, '−': (x, y) => x - y, '×': (x, y) => x * y, '÷': (x, y) => x / y })[t.o](V(t.a), V(t.b));
global.PV = { rnd: R, X, xval: V, xtxt: t => JSON.stringify(t), fmt: String, signed: n => n < 0 ? '−' + -n : String(n), run(){} };
global.G4 = { big: s => s, shuf: o => o, worked(){}, mixed(){}, checkScreen(){}, done(){}, bigHead(){} }; global.STAGE = { say: s => s };
const src = require('fs').readFileSync(process.argv[2], 'utf8').replace("var LEVELS", "global.__I = I; var LEVELS"); eval(src); const I = global.__I;
let bad = 0, n = 0;
for (let t = 0; t < 4000; t++) for (const k in I) { const it = I[k](); n++; const txt = it.show.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (it.opts && new Set(it.opts).size < 3) { bad++; console.log('DUP', k, it.opts); }
  if (k === 'ev') { const m = txt.match(/^(\d+)(?:n ([+−]) (\d+)|\(n \+ (\d+)\)) when n = (\d+)$/); const v = +m[5];
    const want = m[2] ? (m[2] === '+' ? m[1] * v + +m[3] : m[1] * v - m[3]) : m[1] * (v + +m[4]); if (want !== it.n || want < 0) { bad++; console.log('BAD ev', txt, it.n); } }
  if (k === 'root' && it.n * it.n !== +txt.match(/(\d+) =/)[1]) { bad++; console.log('BAD root', txt); }
  if (k === 'like') { const m = txt.match(/^(\d+)([a-z]) ([+−]) (\d+)[a-z]$/); const want = (m[3] === '+' ? +m[1] + +m[4] : m[1] - m[4]) + m[2]; if (it.opts[it.right] !== want || /^[01][a-z]/.test(want)) { bad++; console.log('BAD like', txt, it.opts); } }
  if (k === 'words') { const w = txt.replace(/"/g, ''), m = w.match(/^(\d+) (more than|less than|times) ([a-z])$|^([a-z]) split into (\d+) equal parts$/);
    const want = m[2] === 'more than' ? m[3] + ' + ' + m[1] : m[2] === 'less than' ? m[3] + ' − ' + m[1] : m[2] === 'times' ? m[1] + m[3] : m[4] + ' ÷ ' + m[5]; if (it.opts[it.right] !== want) { bad++; console.log('BAD words', w, it.opts); } } }
console.log('items', n, 'bad', bad);
